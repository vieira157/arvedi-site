import type { Differential } from "@/types/content";

/**
 * Somente diferenciais confirmados (Fase 4, item 6).
 * Espaços não separáveis (\u00a0) mantêm unidos número e unidade, códigos de certificação,
 * "Salto (SP)", "desde 2012" e "Grupo Arvedi"; o restante do texto quebra normalmente.
 */
export const differentials: Differential[] = [
  {
    id: "duas-rotas",
    icon: "layers",
    title: "Trefilação a frio e solda ERW",
    text: "Tubos trefilados a frio e tubos soldados ERW produzidos na planta de Salto\u00a0(SP).",
  },
  {
    id: "capacidade",
    icon: "gauge",
    title: "Capacidade produtiva total de 90\u00a0mil\u00a0t/ano",
    text: "Sendo 30\u00a0mil\u00a0t/ano de tubos trefilados e 60\u00a0mil\u00a0t/ano de tubos soldados.",
  },
  {
    id: "qualidade",
    icon: "certificate",
    title: "Gestão da qualidade certificada",
    text: "Certificações ISO\u00a09001 e IATF\u00a016949, com certificados disponíveis para consulta.",
  },
  {
    id: "sob-desenho",
    icon: "drawing",
    title: "Peças tubulares sob desenho",
    text: "Peças semiacabadas produzidas conforme o desenho enviado pelo cliente.",
  },
  {
    id: "planta",
    icon: "location",
    title: "Planta em Salto\u00a0(SP) desde\u00a02012",
    text: "Operação industrial no Brasil desde\u00a02012, no estado de São\u00a0Paulo.",
  },
  {
    id: "grupo",
    icon: "group",
    title: "Integração ao Grupo\u00a0Arvedi",
    text: "Empresa integrada ao Grupo\u00a0Arvedi, de origem italiana.",
  },
];

/**
 * Diferenciais citados no site atual, ainda NÃO exibidos.
 * CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI.
 */
export const pendingDifferentials = [
  "Tolerâncias dimensionais restritivas",
  "Fornecimento com ou sem tratamento térmico",
  "Comprimentos, tolerâncias e perfis especiais sob consulta",
  "Laboratório próprio de ensaios",
  "Equipe de técnicos e engenheiros treinados na Itália",
];
