import type { DocumentEntry } from "@/types/documents";
import type { SiteMode } from "@/config/site";

export const EXPIRING_SOON_DAYS = 90;

export interface DocumentView {
  /** Deve ser renderizado neste modo? */
  visible: boolean;
  /** Há um arquivo/página verificado para abrir? */
  actionable: boolean;
  statusLabel: string | null;
  expiringSoon: boolean;
  external: boolean;
}

export function isExpiringSoon(validUntil: string | undefined, today: Date): boolean {
  if (!validUntil) return false;
  const end = new Date(`${validUntil}T23:59:59`);
  const diffDays = (end.getTime() - today.getTime()) / 86_400_000;
  return diffDays >= 0 && diffDays <= EXPIRING_SOON_DAYS;
}

/**
 * Decide como um documento aparece. Nunca expõe erro técnico ao visitante:
 * - público: "updating" e "unavailable" ficam ocultos;
 * - demo: aparecem com o rótulo do estado, sem link e sem simular download.
 */
export function resolveDocumentView(
  doc: DocumentEntry,
  mode: SiteMode,
  today = new Date(),
): DocumentView {
  const hasUrl = Boolean(doc.url) && (doc.status === "available" || doc.status === "external");
  const expiringSoon = isExpiringSoon(doc.validUntil, today);
  const base = { expiringSoon, external: doc.status === "external" };

  if (doc.status === "updating") {
    return {
      ...base,
      visible: mode === "demo",
      actionable: false,
      statusLabel: "Documento em atualização",
    };
  }
  if (doc.status === "unavailable") {
    return {
      ...base,
      visible: mode === "demo",
      actionable: false,
      statusLabel: "Documento indisponível",
    };
  }
  if (!hasUrl) {
    // Estado inconsistente (disponível sem URL): nunca mostrar link quebrado.
    return {
      ...base,
      visible: mode === "demo",
      actionable: false,
      statusLabel: "Documento indisponível",
    };
  }
  return {
    ...base,
    visible: true,
    actionable: true,
    statusLabel: doc.status === "external" ? "Arquivo externo" : null,
  };
}
