import { documents } from "@/content/documents";
import { siteMode, type SiteMode } from "@/config/site";
import { resolveDocumentView } from "@/lib/documents";
import type { DocumentCategory } from "@/types/documents";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DocumentItem } from "@/components/documents/DocumentItem";
import { Icon } from "@/components/ui/Icon";

const categories: DocumentCategory[] = [
  "Fichas técnicas",
  "Qualidade",
  "Sustentabilidade",
  "Governança e compliance",
];

/**
 * Conta apenas documentos que podem ser abertos. Sem nenhum disponível, a categoria aparece
 * como "Em revisão" (nunca "0 documentos" nem a contagem de itens sem arquivo).
 */
export function documentCountLabel(available: number): string {
  if (available === 0) return "Em revisão";
  return available === 1 ? "1 documento" : `${available} documentos`;
}

/**
 * Central de documentos em acordeão nativo (<details>): funciona sem JavaScript,
 * é operável por teclado e evita repetir na página documentos já mostrados nas seções.
 */
export function DocumentCenter({ mode = siteMode }: { mode?: SiteMode } = {}) {
  return (
    <section id="documentos" aria-labelledby="documentos-titulo" className="section bg-bg-alt">
      <div className="container-page">
        <SectionHeading
          id="documentos-titulo"
          title="Central de documentos"
          intro="Certificados, relatórios e políticas reunidos por categoria. Os arquivos abrem em nova aba e não exigem cadastro."
        />
        <div className="mt-8 grid gap-x-8 lg:grid-cols-2">
          {categories.map((category) => {
            const visible = documents
              .filter((d) => d.category === category)
              .filter((d) => resolveDocumentView(d, mode).visible);
            const available = visible.filter((d) => resolveDocumentView(d, mode).actionable).length;
            return (
              <details
                key={category}
                className="group border-line border-b"
                data-testid={`doc-category-${category}`}
              >
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-2 [&::-webkit-details-marker]:hidden">
                  <h3 className="heading-4 text-brand-strong">{category}</h3>{" "}
                  <span
                    className="text-caption text-ink-muted flex items-center gap-2"
                    data-testid="doc-category-count"
                  >
                    {documentCountLabel(available)}
                    <Icon
                      name="chevron-down"
                      className="transition-transform group-open:rotate-180"
                    />
                  </span>
                </summary>
                <div className="pb-4">
                  {visible.map((doc) => (
                    <DocumentItem key={doc.id} doc={doc} mode={mode} />
                  ))}
                  {available === 0 ? (
                    <p className="text-ink-muted py-2">
                      Documentos em revisão.{" "}
                      <a href="#cotacao" className="link-inline">
                        Solicite as especificações na cotação técnica
                      </a>
                      .
                    </p>
                  ) : null}
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
