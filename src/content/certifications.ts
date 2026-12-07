import type { Certification } from "@/types/content";
import type { SiteMode } from "@/config/site";

export const certifications: Certification[] = [
  {
    id: "iso-9001",
    name: "ISO 9001",
    category: "Sistema de gestão",
    scope: "Sistema de gestão da qualidade",
    scopeStatus: "validated",
    documentId: "certificados-iso-iatf",
  },
  {
    id: "iatf-16949",
    name: "IATF 16949",
    category: "Sistema de gestão",
    scope: "Gestão da qualidade para o setor automotivo",
    scopeStatus: "validated",
    documentId: "certificados-iso-iatf",
  },
  {
    // CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI: escopo e linha de produto
    id: "nbr-5580",
    name: "NBR 5580",
    category: "Certificação de produto",
    scope: "Escopo e linha de produto pendentes de validação",
    scopeStatus: "pending",
    documentId: null,
  },
  {
    // CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI: escopo e linha de produto
    id: "nbr-5590",
    name: "NBR 5590",
    category: "Certificação de produto",
    scope: "Escopo e linha de produto pendentes de validação",
    scopeStatus: "pending",
    documentId: null,
  },
];

/**
 * Certificações exibidas em um modo. Público: somente escopo validado. Demo: todas, com aviso
 * nas pendentes. Para publicar NBR 5580/5590, basta mudar `scopeStatus` para "validated".
 */
export function certificationsForMode(mode: SiteMode): Certification[] {
  return certifications.filter((c) => c.scopeStatus === "validated" || mode === "demo");
}
