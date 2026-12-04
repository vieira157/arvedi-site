import type { DocumentEntry } from "@/types/documents";

/**
 * Central de documentos.
 * Regra: `url` só entra depois de `npm run check:documents` confirmar HTTP 200 e PDF real.
 * Os 4 links de ficha técnica do site atual retornam 404 (verificado em 2026-12-02):
 * NÃO reutilizar. Status "updating" até os arquivos serem republicados.
 */
const CURRENT_SITE = "https://arvedi.com.br/cldst";
const VERIFIED = "2026-12-02";

export const documents: DocumentEntry[] = [
  // ---------- Fichas técnicas (links atuais quebrados) ----------
  {
    id: "ficha-tubos-trefilados",
    title: "Ficha técnica – Tubos trefilados a\u00a0frio",
    category: "Fichas técnicas",
    status: "updating",
    format: "PDF",
    pendingNote: "Link do site atual retorna 404; arquivo a ser republicado.",
  },
  {
    id: "ficha-tubos-erw",
    title: "Ficha técnica – Tubos soldados ERW",
    category: "Fichas técnicas",
    status: "updating",
    format: "PDF",
    pendingNote: "Link do site atual retorna 404; arquivo a ser republicado.",
  },
  {
    id: "ficha-tubos-caldeiras",
    title: "Ficha técnica – Tubos para caldeiras e trocadores de calor",
    category: "Fichas técnicas",
    status: "updating",
    format: "PDF",
    pendingNote: "Link do site atual retorna 404; arquivo a ser republicado.",
  },
  {
    id: "ficha-pecas-tubulares",
    title: "Ficha técnica – Peças tubulares",
    category: "Fichas técnicas",
    status: "updating",
    format: "PDF",
    pendingNote: "Link do site atual retorna 404; arquivo a ser republicado.",
  },

  // ---------- Qualidade ----------
  {
    id: "certificados-iso-iatf",
    title: "Certificados ISO\u00a09001 e IATF\u00a016949",
    category: "Qualidade",
    status: "external",
    url: `${CURRENT_SITE}/2025/02/Certificados-Arvedi-9001-e-IATF.pdf`,
    format: "PDF",
    sizeBytes: 2081639,
    issuer: "RINA",
    verifiedAt: VERIFIED,
    pendingNote: "Separar ISO 9001 e IATF 16949 em arquivos próprios e informar a validade.",
  },
  {
    id: "certificado-abnt-produto",
    title: "Certificado de conformidade de produto ABNT – Tubos de aço-carbono para usos comuns",
    category: "Qualidade",
    status: "external",
    url: `${CURRENT_SITE}/2026/09/Cert.-NBR.26.1.pdf`,
    format: "PDF",
    sizeBytes: 2053510,
    issuer: "ABNT",
    validUntil: "2028-04-28",
    verifiedAt: VERIFIED,
    pendingNote:
      "Norma (NBR 5580/5590) e linha de produto cobertas: CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI.",
  },
  {
    id: "manual-fornecedores",
    title: "Manual de requisitos para fornecedores",
    category: "Qualidade",
    status: "external",
    url: `${CURRENT_SITE}/2025/08/MAN-002-Manual-de-Requisitos-para-Fornecedores-R4.pdf`,
    format: "PDF",
    language: "Português",
    sizeBytes: 607869,
    version: "MAN-002 R4",
    verifiedAt: VERIFIED,
  },

  // ---------- Sustentabilidade ----------
  {
    id: "relatorio-sustentabilidade-2025",
    title: "Relatório de Sustentabilidade",
    category: "Sustentabilidade",
    description: "Primeiro relatório de sustentabilidade da empresa.",
    status: "external",
    url: `${CURRENT_SITE}/2026/08/Relatorio-de-sustentabilidade-Ano-base-2025_compressed.pdf`,
    format: "PDF",
    language: "Português",
    sizeBytes: 1046606,
    publishedAt: "Ano-base 2025",
    issuer: "Arvedi Metalfer Brasil",
    verifiedAt: VERIFIED,
  },
  {
    id: "inventario-gee-2025",
    title: "Inventário de emissões de gases de efeito estufa (GEE)",
    category: "Sustentabilidade",
    status: "external",
    url: `${CURRENT_SITE}/2026/08/Relatorio-Inventario-GEE-2025.pdf`,
    format: "PDF",
    language: "Português",
    sizeBytes: 1258976,
    publishedAt: "Ano-base 2025",
    verifiedAt: VERIFIED,
  },
  {
    id: "certificado-energia-renovavel-pt",
    title: "Certificado de energia renovável",
    category: "Sustentabilidade",
    description: "Documento emitido por terceiro.",
    status: "external",
    url: `${CURRENT_SITE}/2026/08/CertificadoEnergiaRenovavel_portugues_2025.pdf`,
    format: "PDF",
    language: "Português",
    sizeBytes: 743208,
    publishedAt: "2025",
    verifiedAt: VERIFIED,
    pendingNote:
      "Escopo do certificado: CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI. Nenhum valor ou percentual é exibido.",
  },
  {
    id: "certificado-energia-renovavel-en",
    title: "Certificado de energia renovável (inglês)",
    category: "Sustentabilidade",
    status: "external",
    url: `${CURRENT_SITE}/2026/08/CertificadoEnergiaRenovavel_ingles_2025.pdf`,
    format: "PDF",
    language: "Inglês",
    sizeBytes: 724986,
    publishedAt: "2025",
    verifiedAt: VERIFIED,
    pendingNote: "Escopo do certificado: CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI.",
  },

  // ---------- Governança e compliance ----------
  {
    id: "codigo-etica",
    title: "Código de Ética",
    category: "Governança e compliance",
    status: "external",
    url: `${CURRENT_SITE}/2026/01/CO-01-Codigo-de-Etica-1.pdf`,
    format: "PDF",
    language: "Português",
    sizeBytes: 425713,
    version: "CO-01",
    verifiedAt: VERIFIED,
  },
  {
    id: "transparencia-salarial",
    title: "Relatório de transparência salarial",
    category: "Governança e compliance",
    status: "external",
    url: `${CURRENT_SITE}/2026/04/Relatorio-de-Igualdade-Salarial.pdf`,
    format: "PDF",
    language: "Português",
    sizeBytes: 205985,
    verifiedAt: VERIFIED,
  },
  {
    id: "canal-denuncias",
    title: "Canal de denúncias",
    category: "Governança e compliance",
    description:
      "Canal para colaboradores, fornecedores, clientes e demais partes interessadas, com envio anônimo opcional.",
    status: "external",
    url: "https://arvedi.com.br/denuncias-e-queixas/",
    format: "Página",
    language: "Português",
    verifiedAt: VERIFIED,
  },
];

export function getDocument(id: string): DocumentEntry | undefined {
  return documents.find((d) => d.id === id);
}
