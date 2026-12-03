import type { ImageAsset } from "@/types/content";

/**
 * Fotografia oficial do hero. Enquanto for null, o hero usa coluna única no modo
 * público e o placeholder editorial no modo demo. Para ativar, informe um arquivo local
 * em public/images com largura e altura reais, por exemplo:
 * { src: "/images/hero-tubos.jpg", width: 2400, height: 1800, alt: "Descrição objetiva" }
 */
const heroImage: ImageAsset | null = null;

/** Textos da home. Somente dados confirmados (Fase 4, item 6). */
export const homeContent = {
  hero: {
    // Duas partes coerentes; espaços não separáveis evitam "(SP)" e "2012" soltos.
    eyebrow: { group: "Grupo Arvedi", location: "Produção em Salto\u00a0(SP) desde\u00a02012" },
    // Espaço não separável apenas em "a frio" (a expressão nunca é dividida entre linhas).
    title: "Tubos de aço trefilados a\u00a0frio e soldados ERW",
    subtitle:
      "Tubos de aço carbono e peças tubulares sob desenho, fabricados na planta de Salto, São Paulo, para aplicações industriais.",
    proof: ["ISO 9001", "IATF 16949", "90 mil t/ano de capacidade produtiva total"],
    primaryCta: { label: "Solicitar cotação", href: "#cotacao" },
    secondaryCta: { label: "Conhecer os produtos", href: "#produtos" },
    image: heroImage,
    imageBrief: "Close de tubos trefilados ou ERW com marcação de norma · 4:3",
  },
  capacity: {
    total: { value: "90 mil", unit: "t/ano", label: "Capacidade produtiva total" },
    breakdownTitle: "Por linha de produto",
    breakdown: [
      { value: "30 mil", unit: "t/ano", label: "de tubos trefilados" },
      { value: "60 mil", unit: "t/ano", label: "de tubos soldados" },
    ],
    context:
      "Capacidade produtiva total de 90 mil t/ano na planta de Salto (SP), sendo 30 mil t/ano de tubos trefilados e 60 mil t/ano de tubos soldados.",
    origin: "Planta de Salto (SP) · em operação desde 2012 · Grupo Arvedi",
  },
  group: {
    title: "Grupo Arvedi",
    text: "A Arvedi Metalfer Brasil integra o Grupo Arvedi, grupo siderúrgico de origem italiana. A planta brasileira, em Salto (SP), opera desde 2012.",
  },
} as const;
