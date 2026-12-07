#!/usr/bin/env node
/**
 * Verificação individual de cada URL de documento/link externo do projeto.
 *
 * - Lê os documentos de src/content/documents.ts e os links externos de src/config/contacts.ts.
 * - Para cada URL: status HTTP, Content-Type, bytes e, para PDFs, assinatura "%PDF-".
 * - Mostra onde o item aparece na home e o estado configurado no projeto.
 * - Confere que os 4 links antigos de fichas técnicas (404) NÃO estão no código.
 *
 * Uso:
 *   npm run check:documents             -> tabela no terminal
 *   npm run check:documents -- --md     -> tabela Markdown (para relatórios)
 * Em ambientes com proxy: NODE_USE_ENV_PROXY=1 npm run check:documents
 * Sai com código 1 se algum link configurado falhar.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const read = (p) => readFileSync(join(root, p), "utf8");
const asMarkdown = process.argv.includes("--md");

function walk(dir) {
  return readdirSync(join(root, dir)).flatMap((name) => {
    const rel = join(dir, name);
    return statSync(join(root, rel)).isDirectory() ? walk(rel) : [rel];
  });
}

// ---------- 1. documentos configurados ----------
const docsSource = read("src/content/documents.ts");
const base = /const CURRENT_SITE = "([^"]+)"/.exec(docsSource)?.[1] ?? "";
const blocks = docsSource.split(/\n\s*\{\s*(?=\n?\s*id:|id:)/).slice(1);
const docs = blocks.map((block) => {
  // Escapes \u00a0 do código-fonte viram espaço comum na saída.
  const field = (name) =>
    new RegExp(`${name}:\\s*(\`[^\`]*\`|"[^"]*")`)
      .exec(block)?.[1]
      ?.slice(1, -1)
      .replace(/\\u00a0/g, " ");
  const url = field("url")?.replace("${CURRENT_SITE}", base);
  return {
    id: field("id"),
    title: field("title"),
    category: field("category"),
    status: field("status"),
    format: field("format"),
    url,
  };
});

// ---------- 2. onde cada documento aparece ----------
const componentFiles = walk("src/components").filter((f) => f.endsWith(".tsx"));
const sectionName = {
  "Quality.tsx": "Qualidade e certificações",
  "GroupEsg.tsx": "Grupo Arvedi e ESG",
  "ProductCard.tsx": "Card de produto",
};
function locationsFor(doc) {
  const where = [];
  for (const file of componentFiles) {
    const name = file.split("/").pop();
    if (sectionName[name] && read(file).includes(`"${doc.id}"`)) where.push(sectionName[name]);
  }
  if (doc.category === "Fichas técnicas") where.push("Card de produto (estado da ficha)");
  where.push(`Central de documentos › ${doc.category}`);
  return where;
}
function projectState(doc) {
  if (doc.status === "updating")
    return "em atualização (sem URL; visível só no modo demo; oculto no público)";
  if (doc.status === "unavailable") return "indisponível (oculto no público)";
  if (doc.status === "external") return "externo (hospedado no site atual)";
  return doc.status ?? "?";
}

// ---------- 3. links externos de configuração ----------
const contactsSource = read("src/config/contacts.ts");
const configLinks = [...contactsSource.matchAll(/(\w+Url):\s*"(https?:[^"]+)"/g)].map((m) => ({
  id: m[1],
  title:
    m[1] === "ethicsChannelUrl"
      ? "Canal de denúncias (link do rodapé)"
      : m[1] === "careersUrl"
        ? "Carreiras (vagas no site atual)"
        : m[1],
  url: m[2],
  format: "Página",
  where:
    m[1] === "careersUrl"
      ? ["Barra superior", "Menu principal", "Rodapé"]
      : ["Rodapé › Institucional"],
  state: "link externo (site atual)",
}));

// ---------- 4. verificação HTTP ----------
async function probe(url) {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "arvedi-site-document-check" },
      redirect: "follow",
    });
    const buf = new Uint8Array(await res.arrayBuffer());
    const head = new TextDecoder().decode(buf.slice(0, 5));
    const type = (res.headers.get("content-type") ?? "").split(";")[0];
    return { status: res.status, type, bytes: buf.length, pdfSignature: head === "%PDF-" };
  } catch (error) {
    return {
      status: "erro de rede",
      type: "-",
      bytes: 0,
      pdfSignature: false,
      error: error.message,
    };
  }
}
function classify(r) {
  if (r.pdfSignature && r.type === "application/pdf") return "PDF";
  if (r.type === "text/html") return "Página HTML";
  return "Outro";
}

const rows = [];
let failures = 0;
for (const doc of docs) {
  if (!doc.url) {
    rows.push({
      title: doc.title,
      url: "— (nenhuma URL configurada)",
      expected: doc.format,
      r: null,
      where: locationsFor(doc),
      state: projectState(doc),
    });
    continue;
  }
  const r = await probe(doc.url);
  const expectedPdf = doc.format === "PDF";
  const ok = r.status === 200 && (expectedPdf ? r.pdfSignature : r.type === "text/html");
  if (!ok) failures++;
  rows.push({
    title: doc.title,
    url: doc.url,
    expected: doc.format,
    r,
    ok,
    where: locationsFor(doc),
    state: projectState(doc),
  });
}
for (const link of configLinks) {
  const r = await probe(link.url);
  const ok = r.status === 200 && r.type === "text/html";
  if (!ok) failures++;
  rows.push({
    title: link.title,
    url: link.url,
    expected: link.format,
    r,
    ok,
    where: link.where,
    state: link.state,
  });
}

// ---------- 5. links antigos 404 das fichas técnicas ----------
const legacy = [
  "https://arvedi.com.br/cldst/2019/08/Tabelas-técnicas-tubos-trefilados-rev.3.pdf",
  "https://arvedi.com.br/cldst/2023/09/Tabelas-tecnicas-tubos-ERW-rev.3.pdf",
  "https://arvedi.com.br/cldst/2019/08/Tabelas-técnicas-pecas-tubulares-rev.3.pdf",
  "https://arvedi.com.br/cldst/2019/08/Tabelas-técnicas-tubos-sucroenergetico-rev.3.pdf",
];
const allSource = walk("src").map(read).join("\n");
const legacyRows = [];
for (const url of legacy) {
  const r = await probe(encodeURI(url));
  const inProject = allSource.includes("Tabelas-t") || allSource.includes(url);
  legacyRows.push({ url, r, inProject });
  if (inProject) failures++;
}

// ---------- 6. saída ----------
// Contagem por URL única (o canal de denúncias aparece como documento e como link do rodapé).
const unique = new Map(rows.filter((x) => x.r).map((x) => [x.url, x.r]));
const pdfCount = [...unique.values()].filter((r) => classify(r) === "PDF").length;
const htmlCount = [...unique.values()].filter((r) => classify(r) === "Página HTML").length;
const checked = unique.size;
const fmt = (n) => n.toLocaleString("pt-BR");

if (asMarkdown) {
  console.log(
    "| # | Documento | URL original | Tipo esperado | Content-Type | HTTP | Bytes | Assinatura PDF | Classificação | Onde aparece na home | Estado no projeto |",
  );
  console.log("| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |");
  rows.forEach((x, i) => {
    const r = x.r;
    console.log(
      `| ${i + 1} | ${x.title} | ${x.url} | ${x.expected ?? "-"} | ${r ? r.type : "não verificado"} | ${r ? r.status : "-"} | ${r ? fmt(r.bytes) : "-"} | ${r ? (x.expected === "PDF" ? (r.pdfSignature ? "válida (%PDF-)" : "INVÁLIDA") : "não se aplica") : "-"} | ${r ? classify(r) : "sem URL"} | ${x.where.join("; ")} | ${x.state} |`,
    );
  });
  console.log("");
  console.log("Links antigos de fichas técnicas (site atual):");
  console.log("");
  console.log("| URL antiga | HTTP | Content-Type | Presente no código? |");
  console.log("| --- | --- | --- | --- |");
  legacyRows.forEach((l) =>
    console.log(
      `| ${l.url} | ${l.r.status} | ${l.r.type} | ${l.inProject ? "SIM (erro)" : "não"} |`,
    ),
  );
  console.log("");
} else {
  rows.forEach((x, i) => {
    const r = x.r;
    console.log(
      `${String(i + 1).padStart(2)}. ${r ? (x.ok ? "OK   " : "FALHA") : "—    "} ${r ? r.status : "-"} ${r ? r.type : "sem URL"} ${r ? fmt(r.bytes) + " bytes" : ""} ${r && x.expected === "PDF" ? (r.pdfSignature ? "[%PDF-]" : "[sem assinatura PDF]") : ""}  ${x.title}\n      ${x.url}\n      onde: ${x.where.join("; ")} | estado: ${x.state}`,
    );
  });
  console.log("\nLinks antigos de fichas técnicas:");
  legacyRows.forEach((l) =>
    console.log(
      `   ${l.r.status} ${l.inProject ? "PRESENTE NO CÓDIGO (erro)" : "ausente do código"}  ${l.url}`,
    ),
  );
}
console.log(
  `Resumo: ${rows.length} itens (${docs.length} documentos + ${configLinks.length} links de configuração); ${rows.filter((x) => x.r).length} itens com URL, ${checked} URLs distintas verificadas = ${pdfCount} PDF + ${htmlCount} página(s) HTML; ${rows.filter((x) => !x.r).length} documentos sem URL; ${failures} falha(s).`,
);
process.exit(failures ? 1 : 0);
