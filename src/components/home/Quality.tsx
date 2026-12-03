import { certifications } from "@/content/certifications";
import { getDocument } from "@/content/documents";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DocumentItem } from "@/components/documents/DocumentItem";
import { Icon } from "@/components/ui/Icon";

/** Certificações sem selos desenhados: o nome da norma é o destaque. */
export function Quality() {
  const isoIatfDoc = getDocument("certificados-iso-iatf");
  return (
    <section id="qualidade" aria-labelledby="qualidade-titulo" className="section bg-bg-alt">
      <div className="container-page">
        <SectionHeading
          id="qualidade-titulo"
          title="Qualidade e certificações"
          intro="Sistema de gestão da qualidade certificado ISO 9001 e IATF 16949. As certificações de produto NBR têm escopo em validação."
        />
        <ul className="mt-8 grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-4">
          {certifications.map((c) => (
            <li key={c.id}>
              <article className="card h-full p-4 md:p-6" aria-labelledby={`cert-${c.id}`}>
                <p className="eyebrow">{c.category}</p>
                <h3
                  id={`cert-${c.id}`}
                  className="text-brand-strong mt-1 text-xl leading-7 font-bold md:text-2xl md:leading-8"
                >
                  {c.name}
                </h3>
                <p className="text-small text-ink-muted mt-2">{c.scope}</p>
                {c.scopeStatus === "pending" ? (
                  <p className="text-caption bg-warning-surface text-warning mt-3 inline-flex items-start gap-1.5 px-2 py-1 font-medium">
                    <Icon name="warning" size={16} className="mt-0.5" />
                    Escopo e linha de produto pendentes de validação pela Arvedi
                  </p>
                ) : null}
              </article>
            </li>
          ))}
        </ul>
        {isoIatfDoc ? (
          <div className="mt-8 max-w-2xl">
            <h3 className="heading-4">Certificados para download</h3>
            <DocumentItem doc={isoIatfDoc} />
          </div>
        ) : null}
        <a href="#documentos" className="link-arrow mt-4">
          Ver todos os documentos <Icon name="arrow-right" size={16} />
        </a>
      </div>
    </section>
  );
}
