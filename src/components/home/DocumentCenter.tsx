import { documents } from "@/content/documents";
import { siteMode } from "@/config/site";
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
 * Central de documentos em acordeão nativo (<details>): funciona sem JavaScript,
 * é operável por teclado e evita repetir na página documentos já mostrados nas seções.
 */
export function DocumentCenter() {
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
              .filter((d) => resolveDocumentView(d, siteMode).visible);
            return (
              <details
                key={category}
                className="group border-line border-b"
                data-testid={`doc-category-${category}`}
              >
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-2 [&::-webkit-details-marker]:hidden">
                  <h3 className="heading-4 text-brand-strong">{category}</h3>
                  <span className="text-caption text-ink-muted flex items-center gap-2">
                    {visible.length === 1 ? "1 documento" : `${visible.length} documentos`}
                    <Icon
                      name="chevron-down"
                      className="transition-transform group-open:rotate-180"
                    />
                  </span>
                </summary>
                <div className="pb-4">
                  {visible.length > 0 ? (
                    visible.map((doc) => <DocumentItem key={doc.id} doc={doc} />)
                  ) : (
                    <p className="text-ink-muted py-2">
                      Documentos em revisão.{" "}
                      <a href="#cotacao" className="link-inline">
                        Solicite as especificações na cotação técnica
                      </a>
                      .
                    </p>
                  )}
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
