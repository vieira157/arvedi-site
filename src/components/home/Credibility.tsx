import { homeContent } from "@/content/home";
import { certifications } from "@/content/certifications";
import { Icon } from "@/components/ui/Icon";

/**
 * Capacidade como hierarquia: o total é o indicador principal (com rótulo obrigatório);
 * as linhas aparecem como detalhamento, ligadas por um colchete de cota. Sem sinais de soma,
 * sem contadores, sem JavaScript.
 */
export function Credibility() {
  const { capacity } = homeContent;
  return (
    <section
      id="sobre"
      aria-labelledby="capacidade-titulo"
      className="border-line bg-bg-alt border-y"
    >
      <div className="container-page grid gap-10 py-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <h2 id="capacidade-titulo" className="eyebrow">
            Capacidade produtiva
          </h2>
          <div className="mt-4 grid gap-8 md:grid-cols-[auto_1fr] md:items-center md:gap-10">
            <div className="rule-technical pt-3" data-testid="capacity-total">
              <p className="num-display whitespace-nowrap">
                {capacity.total.value}{" "}
                <span className="text-2xl font-semibold">{capacity.total.unit}</span>
              </p>
              <p className="mt-1 font-semibold">{capacity.total.label}</p>
            </div>
            <div>
              <h3 className="eyebrow md:pl-7">{capacity.breakdownTitle}</h3>
              <ul className="capacity-bracket relative mt-2 md:pl-7">
                {capacity.breakdown.map((line) => (
                  <li key={line.label} className="flex flex-wrap items-baseline gap-x-3 py-1">
                    <span className="text-brand text-[1.75rem] leading-9 font-semibold whitespace-nowrap">
                      {line.value} {line.unit}
                    </span>
                    <span>{line.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="text-caption text-ink-muted mt-5 max-w-2xl">{capacity.context}</p>
          <p className="mt-3 flex items-center gap-2 font-medium">
            <Icon name="location" className="text-brand" />
            {capacity.origin}
          </p>
        </div>

        <div className="lg:border-line lg:col-span-5 lg:border-l lg:pl-10">
          <h2 className="eyebrow">Certificações</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-6">
            {certifications.map((c) => (
              <li key={c.id} className="border-line border-t py-3">
                <span className="text-brand-strong block text-xl font-bold">{c.name}</span>
                <span className="text-caption text-ink-muted block">{c.category}</span>
                {c.scopeStatus === "pending" ? (
                  <span className="text-caption bg-warning-surface text-warning mt-1 inline-block px-1.5 font-medium">
                    Escopo pendente de validação
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
          <a href="#qualidade" className="link-arrow mt-2">
            Ver certificações <Icon name="arrow-right" size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
