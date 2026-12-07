import { certificationsForMode } from "@/content/certifications";
import { getDocument } from "@/content/documents";
import { siteMode, type SiteMode } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DocumentItem } from "@/components/documents/DocumentItem";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

/**
 * Certificações sem selos desenhados: o nome da norma é o destaque.
 * Público: somente ISO 9001 e IATF 16949 (escopo validado). Demo: também NBR 5580/5590,
 * com um único aviso de escopo pendente. Nenhuma certificação é associada a produtos.
 */
export function Quality({ mode = siteMode }: { mode?: SiteMode } = {}) {
  const isoIatfDoc = getDocument("certificados-iso-iatf");
  const visible = certificationsForMode(mode);
  const hasPending = visible.some((c) => c.scopeStatus === "pending");
  return (
    <section id="qualidade" aria-labelledby="qualidade-titulo" className="section bg-bg-alt">
      <div className="container-page">
        <SectionHeading
          id="qualidade-titulo"
          title="Qualidade e certificações"
          intro={
            hasPending
              ? "Sistema de gestão da qualidade certificado ISO\u00a09001 e IATF\u00a016949. As certificações de produto NBR têm escopo em validação."
              : "Sistema de gestão da qualidade certificado ISO\u00a09001 e IATF\u00a016949."
          }
        />
        <ul
          className={cn(
            "mt-8 grid gap-3 sm:grid-cols-2 md:gap-6",
            visible.length >= 4 ? "lg:grid-cols-4" : "max-w-3xl",
          )}
          data-testid="quality-certifications"
        >
          {visible.map((c) => (
            <li key={c.id}>
              <article className="card h-full p-4 md:p-6" aria-labelledby={`cert-${c.id}`}>
                <p className="eyebrow">{c.category}</p>
                <h3
                  id={`cert-${c.id}`}
                  className="text-brand-strong mt-1 text-xl leading-7 font-bold whitespace-nowrap md:text-2xl md:leading-8"
                >
                  {c.name}
                </h3>
                {c.scopeStatus === "validated" ? (
                  <p className="text-small text-ink-muted mt-2">{c.scope}</p>
                ) : (
                  <p
                    className="text-caption bg-warning-surface text-warning mt-3 inline-flex items-start gap-1.5 px-2 py-1 font-medium"
                    data-pending="true"
                  >
                    <Icon name="warning" size={16} className="mt-0.5" />
                    Escopo e linha de produto pendentes de validação pela Arvedi
                  </p>
                )}
              </article>
            </li>
          ))}
        </ul>
        {isoIatfDoc ? (
          <div className="mt-8 max-w-2xl">
            <h3 className="heading-4">Certificados para download</h3>
            <DocumentItem doc={isoIatfDoc} mode={mode} />
          </div>
        ) : null}
        <a href="#documentos" className="link-arrow mt-4">
          Ver todos os documentos <Icon name="arrow-right" size={16} />
        </a>
      </div>
    </section>
  );
}
