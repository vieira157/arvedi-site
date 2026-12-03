import type { Differential } from "@/types/content";

/** Somente diferenciais confirmados (Fase 4, item 6). */
export const differentials: Differential[] = [
  {
    id: "duas-rotas",
    icon: "layers",
    title: "Trefilação a frio e solda ERW",
    text: "Tubos trefilados a frio e tubos soldados ERW produzidos na planta de Salto (SP).",
  },
  {
    id: "capacidade",
    icon: "gauge",
    title: "Capacidade produtiva total de 90 mil t/ano",
    text: "Sendo 30 mil t/ano de tubos trefilados e 60 mil t/ano de tubos soldados.",
  },
  {
    id: "qualidade",
    icon: "certificate",
    title: "Gestão da qualidade certificada",
    text: "Certificações ISO 9001 e IATF 16949, com certificados disponíveis para consulta.",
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
    title: "Planta em Salto (SP) desde 2012",
    text: "Operação industrial no Brasil desde 2012, no estado de São Paulo.",
  },
  {
    id: "grupo",
    icon: "group",
    title: "Integração ao Grupo Arvedi",
    text: "Empresa integrada ao Grupo Arvedi, de origem italiana.",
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
