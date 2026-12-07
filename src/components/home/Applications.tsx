import { applications } from "@/content/applications";
import { isDemo } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PendingNote } from "@/components/ui/PendingNote";
import { QuotePrefillLink } from "@/components/quote/QuotePrefillLink";
import { Icon } from "@/components/ui/Icon";
import { keepHyphenatedWords } from "@/lib/typography";

/**
 * Áreas atendidas. Sem recomendação automática de produto e sem certificação associada
 * (correspondência pendente). Grade simples – sem carrossel – em todas as larguras.
 */
export function Applications() {
  return (
    <section id="aplicacoes" aria-labelledby="aplicacoes-titulo" className="section bg-bg-alt">
      <div className="container-page">
        <SectionHeading
          id="aplicacoes-titulo"
          title="Aplicações e áreas atendidas"
          intro="Descreva a sua aplicação na cotação: a equipe técnica avalia o produto e a especificação adequados."
        />
        <PendingNote className="mt-4">
          Correspondência entre produtos e aplicações pendente de validação: nenhum produto é
          recomendado automaticamente.
        </PendingNote>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {applications.map((area) => (
            <li key={area.id}>
              <article
                id={`aplicacao-${area.id}`}
                className="card flex h-full flex-col p-4 md:p-6"
                aria-labelledby={`aplicacao-${area.id}-titulo`}
              >
                <p className="eyebrow max-md:sr-only">Área atendida</p>
                <h3
                  id={`aplicacao-${area.id}-titulo`}
                  className="heading-4 text-brand-strong md:mt-2"
                >
                  {keepHyphenatedWords(area.name)}
                </h3>
                {isDemo && area.typicalUses.items.length > 0 ? (
                  <details className="mt-3" data-pending="true">
                    <summary className="text-caption text-warning flex min-h-11 cursor-pointer items-center font-semibold">
                      [Demo] Usos citados no site atual (em validação)
                    </summary>
                    <ul className="text-small text-ink-muted mt-1 list-disc pl-5">
                      {area.typicalUses.items.map((use) => (
                        <li key={use}>{use}</li>
                      ))}
                    </ul>
                  </details>
                ) : null}
                <QuotePrefillLink
                  detail={{ application: area.quoteValue }}
                  className="link-arrow mt-auto pt-2"
                >
                  Cotar para esta aplicação<span className="sr-only">: {area.name}</span>
                  <Icon name="arrow-right" size={16} />
                </QuotePrefillLink>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
