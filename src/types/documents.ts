/**
 * Estados possíveis de um documento:
 * - available: arquivo hospedado neste site (public/documents), verificado.
 * - updating: arquivo em revisão; só aparece no modo demo como "Documento em atualização".
 * - unavailable: não existe/foi retirado; público vê apenas contato para solicitação.
 * - external: arquivo válido hospedado em outro endereço (ex.: site atual), verificado por HTTP.
 * Marcadores adicionais: `isNewVersion` (nova versão) e `validUntil` (validade próxima).
 */
export type DocumentStatus = "available" | "updating" | "unavailable" | "external";

export type DocumentCategory =
  "Fichas técnicas" | "Qualidade" | "Sustentabilidade" | "Governança e compliance";

export interface DocumentEntry {
  id: string;
  title: string;
  category: DocumentCategory;
  description?: string;
  status: DocumentStatus;
  /** Só preencher depois de `npm run check:documents` confirmar HTTP 200 e PDF real. */
  url?: string;
  format?: "PDF" | "Página";
  language?: string;
  sizeBytes?: number;
  /** Data de publicação ou atualização (AAAA-MM-DD ou ano). */
  publishedAt?: string;
  version?: string;
  issuer?: string;
  validUntil?: string;
  isNewVersion?: boolean;
  /** Data da última verificação HTTP do link. */
  verifiedAt?: string;
  /** Observação de validação exibida no modo demo. */
  pendingNote?: string;
}
