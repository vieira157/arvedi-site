import type { Product } from "@/types/content";

/**
 * Linhas de produto. Descrições baseadas no site atual, sem associar produtos a setores.
 * Normas por produto: CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI (correspondência definitiva).
 * Dimensões, tipos de aço e estados de fornecimento: CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI
 * (não exibidos).
 */
export const products: Product[] = [
  {
    id: "tubos-trefilados-a-frio",
    quoteValue: "Tubos trefilados a frio",
    // Espaços não separáveis (\u00a0) nos nomes evitam palavras soltas no título do card
    // ("a frio", "de calor", "sob desenho"). `quoteValue` continua com espaços comuns.
    name: "Tubos trefilados a\u00a0frio",
    description:
      "Tubos de aço carbono trefilados a\u00a0frio, com ou sem tratamento térmico posterior, para requisitos dimensionais restritivos.",
    image: null,
    imageBrief: "Produto · 4:3",
    standards: {
      items: ["EN 10305-2", "DIN 2393", "NBR 5599", "ASTM A513"],
      status: "pending",
      source: "site atual, página do produto",
    },
    specifications: { href: "/produtos/tubos-trefilados-a-frio", published: false },
    datasheetId: "ficha-tubos-trefilados",
  },
  {
    id: "tubos-soldados-erw",
    quoteValue: "Tubos soldados ERW",
    name: "Tubos soldados ERW",
    description:
      "Tubos de aço carbono soldados por resistência elétrica (ERW), em seções redondas, quadradas e retangulares.",
    image: null,
    imageBrief: "Produto · 4:3",
    standards: {
      items: ["EN 10305-3"],
      status: "pending",
      source: "site atual, página do produto",
    },
    specifications: { href: "/produtos/tubos-soldados-erw", published: false },
    datasheetId: "ficha-tubos-erw",
  },
  {
    id: "tubos-caldeiras-trocadores",
    quoteValue: "Tubos para caldeiras e trocadores de calor",
    name: "Tubos para caldeiras e trocadores de\u00a0calor",
    description:
      "Tubos de aço carbono soldados para caldeiras, superaquecedores, economizadores, evaporadores, condensadores e serpentinas.",
    image: null,
    imageBrief: "Produto · 4:3",
    standards: {
      items: ["ASTM A178", "ASTM A214"],
      status: "pending",
      source: "site atual, página do produto",
    },
    specifications: {
      href: "/produtos/tubos-para-caldeiras-e-trocadores-de-calor",
      published: false,
    },
    datasheetId: "ficha-tubos-caldeiras",
  },
  {
    id: "pecas-tubulares-sob-desenho",
    quoteValue: "Peças tubulares sob desenho",
    name: "Peças tubulares sob\u00a0desenho",
    description:
      "Peças semiacabadas produzidas a partir de tubos soldados ou trefilados, conforme o desenho e as tolerâncias do cliente.",
    image: null,
    imageBrief: "Produto · 4:3",
    standards: { items: [], status: "validated", source: "conforme desenho do cliente" },
    specifications: { href: "/produtos/pecas-tubulares-sob-desenho", published: false },
    datasheetId: "ficha-pecas-tubulares",
  },
];
