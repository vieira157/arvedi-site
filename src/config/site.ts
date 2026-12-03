/**
 * Configuração geral. Valores vêm de variáveis de ambiente (ver .env.example).
 * NÃO aponte NEXT_PUBLIC_SITE_URL para o domínio de produção antes da aprovação.
 */
export type SiteMode = "demo" | "public";

export const siteMode: SiteMode =
  process.env.NEXT_PUBLIC_SITE_MODE === "public" ? "public" : "demo";
export const isDemo = siteMode === "demo";

export const siteConfig = {
  name: "Arvedi Metalfer Brasil",
  legalName: "Arvedi Metalfer do Brasil S.A.", // CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI (razão social)
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  allowIndexing: process.env.ALLOW_INDEXING === "true",
  locale: "pt-BR",
  /** Versão em inglês ainda não existe. Ao criar, ativar o seletor de idioma. */
  englishAvailable: false,
  logo: {
    /** Logotipo atual (PNG 350×41), sem alteração. */
    colorPng: { src: "/brand/logo-arvedi-metalfer-colorido.png", width: 350, height: 41 },
    /** Arquivos oficiais futuros. Quando existirem, preencher e o componente passa a usá-los. */
    colorSvg: null as string | null,
    negativeSvg: null as string | null,
  },
} as const;
