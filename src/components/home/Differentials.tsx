import { differentials } from "@/content/differentials";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";

/** Somente diferenciais confirmados; os pendentes ficam em content/differentials.ts. */
export function Differentials() {
  return (
    <section id="diferenciais" aria-labelledby="diferenciais-titulo" className="section">
      <div className="container-page grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading
            id="diferenciais-titulo"
            title="Diferenciais técnicos"
            intro="Fatos verificáveis sobre a operação da Arvedi Metalfer Brasil."
          />
          <a href="#cotacao" className="btn btn-secondary mt-6">
            Enviar desenho técnico
          </a>
        </div>
        <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
          {differentials.map((d) => (
            <li
              key={d.id}
              className="rule-technical grid grid-cols-[auto_1fr] gap-x-3 pt-4 lg:block"
            >
              <Icon name={d.icon} size={24} className="text-brand mt-0.5" />
              <div>
                <h3 className="heading-4 text-brand-strong lg:mt-3">{d.title}</h3>
                <p className="text-small text-ink-muted mt-1">{d.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
