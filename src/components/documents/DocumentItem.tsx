import type { DocumentEntry } from "@/types/documents";
import { siteMode, type SiteMode } from "@/config/site";
import { resolveDocumentView } from "@/lib/documents";
import { formatBytes, formatDate } from "@/lib/format";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { keepHyphenatedWords } from "@/lib/typography";

/**
 * Documento reutilizável. Estados: disponível, em atualização, indisponível, arquivo externo,
 * nova versão e validade próxima. Nunca simula download nem leva a erro 404.
 */
export function DocumentItem({
  doc,
  mode = siteMode,
  today,
  headingLevel = "h4",
  compact = false,
  className,
}: {
  doc: DocumentEntry;
  mode?: SiteMode;
  today?: Date;
  headingLevel?: "h3" | "h4";
  /** Versão compacta: sem descrição, espaçamento menor. */
  compact?: boolean;
  className?: string;
}) {
  const view = resolveDocumentView(doc, mode, today);
  if (!view.visible) return null;
  const Heading = headingLevel;

  const isExternalPage = doc.format === "Página" && view.external && view.actionable;
  const meta = [
    // Página externa: o tipo já aparece em "Página externa (site atual)".
    isExternalPage ? null : doc.format,
    doc.sizeBytes ? formatBytes(doc.sizeBytes) : null,
    doc.language,
    doc.publishedAt ? formatDate(doc.publishedAt) : null,
    doc.version ? `Versão ${doc.version}` : null,
    doc.issuer ? `Emissor: ${doc.issuer}` : null,
    doc.validUntil ? `Válido até ${formatDate(doc.validUntil)}` : null,
    view.external && view.actionable
      ? doc.format === "Página"
        ? "Página externa (site atual)"
        : "Arquivo externo (site atual)"
      : null,
  ].filter(Boolean) as string[];

  const accessibleTail = [doc.format, doc.sizeBytes ? formatBytes(doc.sizeBytes) : null]
    .filter(Boolean)
    .join(", ");
  const actionLabel = doc.format === "Página" ? "Acessar" : "Abrir PDF";

  return (
    <article
      className={cn("border-line flex gap-3 border-b", compact ? "py-3" : "py-4", className)}
      data-document-status={doc.status}
      data-testid={`document-${doc.id}`}
    >
      <Icon name="document" size={24} className="text-brand mt-0.5" />
      <div className="min-w-0 flex-1">
        <Heading className="text-brand-strong font-semibold">
          {keepHyphenatedWords(doc.title)}
        </Heading>
        {doc.description && !compact ? (
          <p className="text-small text-ink-muted mt-1">{doc.description}</p>
        ) : null}
        {meta.length > 0 ? (
          // Cada metadado fica inteiro na linha ("Ano-base 2025", "Versão CO-01", "2,0 MB").
          <p className="text-caption text-ink-muted mt-1" data-testid="document-meta">
            {meta.map((item, i) => (
              <span key={item}>
                {i > 0 ? " · " : null}
                <span className="whitespace-nowrap">{item}</span>
              </span>
            ))}
          </p>
        ) : null}

        <div className="mt-1 flex flex-wrap items-center gap-2">
          {doc.isNewVersion ? <span className="tag">Nova versão</span> : null}
          {view.expiringSoon ? (
            <span className="text-caption bg-warning-surface text-warning rounded-[var(--radius-tag)] px-2 py-0.5 font-medium">
              Validade próxima
            </span>
          ) : null}
          {view.actionable && doc.url ? (
            <a href={doc.url} target="_blank" rel="noopener" className="link-arrow">
              <Icon name={view.external ? "external" : "download"} size={18} />
              {actionLabel}{" "}
              {/* Espaço fora do sr-only: o nome acessível não junta "Acessar" ao título. */}
              <span className="sr-only">
                {doc.title}
                {accessibleTail ? ` (${accessibleTail})` : ""}, abre em nova aba
              </span>
            </a>
          ) : null}
          {!view.actionable && view.statusLabel ? (
            <span
              className="text-caption bg-surface-technical text-ink inline-flex items-center gap-1.5 rounded-[var(--radius-tag)] px-2 py-0.5 font-medium"
              data-testid="document-status"
            >
              <Icon name="info" size={16} />
              {view.statusLabel}
            </span>
          ) : null}
        </div>
        {mode === "demo" && doc.pendingNote ? (
          <p className="text-caption text-warning mt-2" data-pending="true">
            [Demo] {doc.pendingNote}
          </p>
        ) : null}
      </div>
    </article>
  );
}
