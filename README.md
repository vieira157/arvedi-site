# Arvedi Metalfer Brasil – Nova página inicial

Fundação técnica e nova home do site da Arvedi Metalfer Brasil: design tokens, componentes globais,
página inicial, cotação técnica **em modo demonstrativo**, SEO básico e testes.

> **Status:** HOME TECNICAMENTE HOMOLOGADA PARA REVISÃO HUMANA FINAL. **NÃO ESTÁ AUTORIZADA PARA
> PUBLICAÇÃO.** Não publicar, não apontar DNS e não substituir o site atual. Nenhum formulário envia
> dados. Páginas internas ainda não existem. Resultados em `docs/RELATORIO-VALIDACAO-HOME.md`.

---

## Requisitos

- Node.js **22.22.2 ou superior na linha 22** (ou 24.15+ / 26+), exigência do jsdom e do Vitest; testado com 22.23.5 (`.nvmrc`)
- npm 10
- Para os testes de interface: Chromium do Playwright 1.63 (`npx playwright install chromium` se ainda não houver)

## Instalação

Instalação reproduzível, exatamente pelas versões do `package-lock.json`:

```bash
npm ci
```

```bash
cp .env.example .env.local
```

## Execução local

```bash
npm run dev
```

Abre em http://localhost:3000.

## Build de produção (local)

```bash
npm run build
```

```bash
npm run start
```

## Qualidade e testes

| Objetivo                                                                                        | Comando                   |
| ----------------------------------------------------------------------------------------------- | ------------------------- |
| Lint (ESLint, regras Next + proibição de `href="#"`)                                            | `npm run lint`            |
| Validação de tipos                                                                              | `npm run typecheck`       |
| Formatação (Prettier)                                                                           | `npm run format:check`    |
| Testes unitários (Vitest + Testing Library)                                                     | `npm test`                |
| Testes de interface (Playwright, desktop 1440 px e mobile Pixel 7) – rode `npm run build` antes | `npm run test:e2e`        |
| Auditoria de acessibilidade (axe-core, WCAG 2.0/2.1/2.2 A e AA)                                 | `npm run test:a11y`       |
| Verificação HTTP dos links de documentos (veja abaixo)                                          | `npm run check:documents` |

Os testes de interface usam o build existente; informe o mesmo modo no build e nos testes:

```bash
NEXT_PUBLIC_SITE_MODE=public npm run build && NEXT_PUBLIC_SITE_MODE=public npm run test:e2e
```

```bash
NEXT_PUBLIC_SITE_MODE=demo npm run build && NEXT_PUBLIC_SITE_MODE=demo npm run test:e2e
```

Em ambientes com proxy HTTP, o `fetch` do Node só usa o proxy com `NODE_USE_ENV_PROXY=1`:

```bash
NODE_USE_ENV_PROXY=1 npm run check:documents
```

---

## Estrutura de pastas

```
src/
  app/                 layout.tsx (fonte local, metadados), page.tsx (home), globals.css, robots.ts
  assets/fonts/        IBM Plex Sans 400/500/600/700 (WOFF2 latino, licença SIL OFL)
  components/
    global/            SkipLink, TopBar, Header, DesktopNav, MobileNav, Logo, Footer, MobileActionBar
    home/              Hero, Credibility, Products, ProductRail, ProductCard, Applications, Differentials,
                       Quality, GroupEsg, DocumentCenter, SocialProof, QuoteSection
    quote/             QuoteForm (2 etapas), fields, validation, ConsentField, QuotePrefillLink, events
    documents/         DocumentItem (estados de documento)
    ui/                Icon, PendingNote, MediaSlot, LoopVideo, SectionHeading
  config/              site.ts (modo, URL, logotipo) · contacts.ts (contatos, WhatsApp, legal) · quote.ts
  content/             products, applications, differentials, certifications, documents,
                       navigation, home, social-proof, quote-options, pending (registro de pendências)
  lib/                 documents.ts (estado dos documentos), format.ts, seo.ts (JSON-LD), cn.ts,
                       typography.tsx (palavras com hífen sem quebra)
  styles/tokens.css    ÚNICO arquivo com valores de cor
  types/               tipos de conteúdo e documentos
public/brand/          logotipo atual (PNG, sem alteração)
public/images/         destino das fotografias oficiais
public/videos/         destino do vídeo curto do hero (opcional)
scripts/               check-documents.mjs
tests/unit/            Vitest
tests/e2e/             Playwright + axe-core (um arquivo por bloco da homologação; helpers/)
docs/                  PENDENCIAS-ARVEDI.md, RELATORIO-VALIDACAO-HOME.md, VERIFICACAO-DOCUMENTOS.md,
                       screenshots/ (capturas finais; sections/ por seção), lighthouse/ (JSON), logs/
```

**Componentes de servidor por padrão.** Só usam JavaScript no cliente: `DesktopNav`, `MobileNav`,
`MobileActionBar`, `ProductRail`, `LoopVideo`, `QuoteForm` (e campos) e `QuotePrefillLink`. O `QuoteForm` recebe as
opções de produto e aplicação prontas do servidor (`content/quote-options.ts`): assim, dados pendentes
(normas por produto, usos por aplicação) não vão para o JavaScript público.

## Documentação do projeto

- `docs/RELATORIO-VALIDACAO-HOME.md` – resultados reproduzíveis (testes, build, Lighthouse, breakpoints)
- `docs/PENDENCIAS-ARVEDI.md` – pendências por área, com bloqueios de homologação e publicação
- `docs/VERIFICACAO-DOCUMENTOS.md` – verificação individual de cada documento e link externo
- `THIRD_PARTY_NOTICES.md` – licenças da fonte e uso do logotipo

## Modo demo × público

`NEXT_PUBLIC_SITE_MODE` em `.env.local`:

- `demo` (padrão): mostra tarjas **[Demo]** e avisos de conteúdo pendente, o bloco
  "FOTOGRAFIA REAL DA ARVEDI A SER FORNECIDA" e o estado "Documento em atualização".
- `public`: oculta tudo o que está pendente (fichas técnicas, normas não validadas, usos por aplicação,
  NBR 5580/5590 com escopo pendente, placeholders de foto, contatos não validados). Nenhum aviso de
  pendência aparece; a única exceção funcional é o consentimento LGPD pendente na revisão da cotação,
  que explica por que o envio real está desabilitado.

Indexação: bloqueada (`noindex` + `robots.txt` com `Disallow: /`) enquanto `ALLOW_INDEXING` não for `true`.

## Design tokens

- `src/styles/tokens.css`: primitivos e **tokens semânticos** (`--color-background-primary`,
  `--color-action-primary`, `--color-action-primary-text`, `--color-border-default`, `--spacing-section`,
  `--radius-card`, `--shadow-header`, z-index, movimento etc.).
- `src/app/globals.css`: liga os tokens às classes do Tailwind (`bg-brand`, `text-ink-muted`…) e define
  os componentes base (`.btn-primary`, `.card`, `.field-input`…). Breakpoints: 480, 768, 1024,
  **1280 (menu horizontal)** e 1440.
- **Cores propostas, pendentes de validação no manual da marca.** Para trocar uma cor, altere apenas o
  primitivo em `tokens.css`.
- Regras: o amarelo `--color-action-primary` é exclusivo do CTA principal e do foco sobre fundo escuro.
  Erros usam `--color-feedback-error`. Um teste (`tests/unit/tokens.test.ts`) falha se aparecer HEX fora
  de `tokens.css`.

## Onde alterar

| O quê                                                       | Onde                                       |
| ----------------------------------------------------------- | ------------------------------------------ |
| Textos da home (hero, capacidade, Grupo)                    | `src/content/home.ts`                      |
| Produtos (descrição, normas, imagem, rota futura, ficha)    | `src/content/products.ts`                  |
| Aplicações / áreas atendidas                                | `src/content/applications.ts`              |
| Diferenciais confirmados e pendentes                        | `src/content/differentials.ts`             |
| Certificações (`scopeStatus: "validated"` publica uma NBR)  | `src/content/certifications.ts`            |
| Documentos                                                  | `src/content/documents.ts`                 |
| Menu                                                        | `src/content/navigation.ts`                |
| Prova social (só com autorização)                           | `src/content/social-proof.ts`              |
| Contatos, endereço, CNPJ, LinkedIn, Política de Privacidade | `src/config/contacts.ts`                   |
| WhatsApp de vendas                                          | `src/config/contacts.ts` → `whatsappSales` |
| Limite de anexos, destinatário, CRM, consentimento          | `src/config/quote.ts`                      |
| URL canônica, modo, indexação                               | `.env.local`                               |

### Contatos e WhatsApp

Cada contato tem `validated`. **Só aparece com `validated: true` e valor preenchido.** Telefones e e-mail
copiados do site atual estão com `validated: false`. O WhatsApp (`whatsappSales.value`) está `null`: com isso
não há nenhum link `wa.me` no site e a barra mobile mostra só "Solicitar cotação". Para ativar, informe
apenas dígitos com DDI (ex.: `55119XXXXXXXX`) e `validated: true`.

### Documentos

1. Coloque o arquivo em `public/documents/` (status `available`, `url: "/documents/arquivo.pdf"`) ou
   use um endereço externo (status `external`).
2. Rode `npm run check:documents`: só publique a URL se o script retornar **OK** (HTTP 200 e PDF real).
3. Preencha `verifiedAt`, tamanho, idioma, versão, validade (`validUntil` ativa "Validade próxima" a
   90 dias do vencimento) e `isNewVersion` quando for o caso.

As 4 fichas técnicas do site atual retornam **404** e **não** foram reutilizadas: estão como `updating`
(visíveis só no modo demo, sem link, como "Documento em atualização").

### Logotipo

Hoje: `public/brand/logo-arvedi-metalfer-colorido.png` (o PNG atual, sem alteração), sempre sobre fundo
claro. Quando a Arvedi fornecer os SVGs oficiais, copie-os para `public/brand/` e preencha
`siteConfig.logo.colorSvg` e `siteConfig.logo.negativeSvg` em `src/config/site.ts`. A variante negativa só
é exibida com arquivo oficial. Não redesenhar nem vetorizar automaticamente.

### Fotografias e vídeo oficiais

Roteiro de produção (cenas, proporções, resoluções, regras e checklist): `docs/ROTEIRO-FOTOS-E-VIDEO.md`.

1. Salve o original em alta resolução no arquivo da empresa e a versão de trabalho (JPEG/PNG grande) em
   `public/images/`.
2. Preencha `image: { src, width, height, alt }` no item de conteúdo (ex.: `products.ts`) ou no
   `MediaSlot` do Hero/Grupo. O `next/image` gera AVIF/WebP responsivos; o placeholder some sozinho.
3. Texto alternativo objetivo, descrevendo o que a foto mostra. Proibido: banco de imagem, IA apresentada
   como registro real, texto dentro da imagem.

---

## Pendências de validação (CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI)

Registro completo em `src/content/pending.ts`:

- Correspondência produto ↔ norma e produto ↔ aplicação
- Dimensões, tipos de aço e estados de fornecimento (não exibidos)
- Escopo e linha de produto das certificações NBR 5580 e NBR 5590
- Escopo do certificado de energia renovável (nenhum valor ou percentual é exibido)
- Número oficial do WhatsApp de vendas; telefones e e-mail por área
- E-mail que receberá as cotações; integração com CRM; tamanho máximo dos anexos
- Política de Privacidade e texto do consentimento LGPD
- Logos de clientes, depoimentos e casos de sucesso
- Fichas técnicas (republicar), fotografias reais, logotipo vetorial, favicon oficial
- Logradouro completo, CNPJ, LinkedIn

## Funcionalidades deliberadamente desabilitadas

- **Busca** (fora da v1; a estrutura do `Header` admite inclusão futura)
- **Seletor PT/EN** (omitido até existir conteúdo em inglês; `siteConfig.englishAvailable`)
- **Envio real da cotação** (`quoteConfig.backendEnabled = false`)
- **Downloads das fichas técnicas** (arquivos inexistentes)
- **Prova social** (lista vazia ⇒ seção não renderizada)
- **Páginas internas** ("Especificações em preparação" aparece só no demo; nenhum link sem destino)
- **Vídeo** no hero: estrutura pronta (`heroVideo` em `src/content/home.ts`, componente `LoopVideo`),
  inativa enquanto não houver vídeo real; abaixo de 768 px e com movimento reduzido fica só o pôster
- **Indexação** por buscadores
- **Cookies/analytics**: nenhum script de terceiros; por isso não há aviso de cookies nesta versão

## Limitações do formulário demonstrativo

- Não envia e-mail, não grava dados, não integra CRM e **não envia arquivos**: os anexos não saem do
  navegador; só a extensão (PDF, DWG, DXF, STEP/STP) e a quantidade (até 3) são validadas.
- O tamanho máximo dos anexos não foi definido (`maxAttachmentBytes: null`).
- O consentimento LGPD aparece como **pendente**; o envio real só pode ser ligado com Política de
  Privacidade publicada, texto de consentimento aprovado, destinatário, backend e proteção contra spam
  carregada apenas no formulário.
- Ao concluir, a tela mostra: **"Demonstração concluída. Nenhuma cotação foi enviada."**
