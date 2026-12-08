import type { ImageAsset, LoopVideo } from "@/types/content";

/**
 * Fotografia oficial do hero. Enquanto for null, o hero usa coluna única no modo
 * público e o placeholder editorial no modo demo. Para ativar, informe um arquivo local
 * em public/images com largura e altura reais, por exemplo:
 * { src: "/images/hero-tubos.jpg", width: 2400, height: 1800, alt: "Descrição objetiva" }
 */
const heroImage: ImageAsset | null = null;

/**
 * Vídeo curto do hero (opcional, sem som, em loop), só a partir de 768 px; no celular fica o
 * pôster. Enquanto for null, nada muda na página.
 * Só use imagens reais da Arvedi (roteiro em docs/ROTEIRO-FOTOS-E-VIDEO.md). Exemplo:
 * {
 *   poster: { src: "/videos/hero-poster.jpg", width: 1600, height: 1200, alt: "Descrição objetiva do quadro" },
 *   sources: [
 *     { src: "/videos/hero-960.webm", type: "video/webm", media: "(max-width: 1023px)" },
 *     { src: "/videos/hero-960.mp4", type: "video/mp4", media: "(max-width: 1023px)" },
 *     { src: "/videos/hero-1600.webm", type: "video/webm" },
 *     { src: "/videos/hero-1600.mp4", type: "video/mp4" },
 *   ],
 * }
 */
const heroVideo: LoopVideo | null = null;

/** Textos da home. Somente dados confirmados (Fase 4, item 6). */
export const homeContent = {
  hero: {
    // Duas partes coerentes; espaços não separáveis evitam "(SP)" e "2012" soltos.
    eyebrow: { group: "Grupo Arvedi", location: "Produção em Salto\u00a0(SP) desde\u00a02012" },
    // Espaço não separável apenas em "a frio" (a expressão nunca é dividida entre linhas).
    title: "Tubos de aço trefilados a\u00a0frio e soldados ERW",
    subtitle:
      "Tubos de aço carbono e peças tubulares sob desenho, fabricados na planta de Salto, São\u00a0Paulo, para aplicações industriais.",
    // Número e unidade unidos por espaços não separáveis (\u00a0): "90 mil t/ano" nunca quebra.
    proof: ["ISO 9001", "IATF 16949", "90\u00a0mil\u00a0t/ano de capacidade produtiva total"],
    primaryCta: { label: "Solicitar cotação", href: "#cotacao" },
    secondaryCta: { label: "Conhecer os produtos", href: "#produtos" },
    image: heroImage,
    video: heroVideo,
    imageBrief: "Foto ou vídeo curto sem som (close de tubos com marcação de norma) · 4:3",
  },
  /**
   * Capacidade. Espaços não separáveis (\u00a0) só dentro de "90 mil t/ano", "30 mil t/ano",
   * "60 mil t/ano", "Salto (SP)", "desde 2012" e "Grupo Arvedi"; o restante da frase quebra normalmente.
   */
  capacity: {
    total: { value: "90\u00a0mil", unit: "t/ano", label: "Capacidade produtiva total" },
    breakdownTitle: "Por linha de produto",
    breakdown: [
      { value: "30\u00a0mil", unit: "t/ano", label: "de tubos trefilados" },
      { value: "60\u00a0mil", unit: "t/ano", label: "de tubos soldados" },
    ],
    context:
      "Capacidade produtiva total de 90\u00a0mil\u00a0t/ano na planta de Salto\u00a0(SP), sendo 30\u00a0mil\u00a0t/ano de tubos trefilados e 60\u00a0mil\u00a0t/ano de tubos soldados.",
    origin: "Planta de Salto\u00a0(SP) · em operação desde\u00a02012 · Grupo\u00a0Arvedi",
  },
  group: {
    title: "Grupo Arvedi",
    // Espaços não separáveis em "Grupo Arvedi", "Salto (SP)" e "desde 2012".
    text: "A Arvedi Metalfer Brasil integra o Grupo\u00a0Arvedi, grupo siderúrgico de origem italiana. A planta brasileira, em Salto\u00a0(SP), opera desde\u00a02012.",
  },
} as const;
