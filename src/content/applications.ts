import type { ApplicationArea } from "@/types/content";

/**
 * Áreas atendidas. A correspondência aplicação → produto é
 * CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI: nenhum produto é recomendado automaticamente.
 * `typicalUses` vem do site atual e só aparece no modo demo, com aviso.
 */
export const applications: ApplicationArea[] = [
  {
    id: "automotivo-motopecas",
    quoteValue: "Automotivo e motopeças",
    name: "Automotivo e motopeças",
    typicalUses: {
      items: ["Eixos", "Cardans", "Peças e componentes automotivos", "Motopeças"],
      status: "pending",
      source: "site atual",
    },
  },
  {
    id: "cilindros-oleodinamica",
    quoteValue: "Cilindros hidráulicos e óleo-dinâmica",
    name: "Cilindros hidráulicos e óleo-dinâmica",
    typicalUses: {
      items: ["Cilindros hidráulicos", "Pneumática", "Condução de fluidos"],
      status: "pending",
      source: "site atual",
    },
  },
  {
    id: "maquinas-implementos-agricolas",
    quoteValue: "Máquinas e implementos agrícolas",
    name: "Máquinas e implementos agrícolas",
    typicalUses: {
      items: ["Componentes de máquinas e implementos agrícolas"],
      status: "pending",
      source: "site atual",
    },
  },
  {
    id: "sucroenergetico-caldeiras",
    quoteValue: "Sucroenergético, caldeiras e trocadores de calor",
    name: "Sucroenergético, caldeiras e trocadores de calor",
    typicalUses: {
      items: ["Caldeiras", "Superaquecedores", "Economizadores", "Evaporadores e condensadores"],
      status: "pending",
      source: "site atual",
    },
  },
  {
    id: "estrutural-andaimes-roletes",
    quoteValue: "Estrutural, andaimes e roletes",
    name: "Estrutural, andaimes e roletes",
    typicalUses: {
      items: ["Aplicações estruturais", "Andaimes", "Roletes"],
      status: "pending",
      source: "site atual",
    },
  },
];
