import { socialProof } from "@/content/social-proof";
import type { SocialProofItem } from "@/types/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Renderiza somente itens com autorização por escrito. Sem itens: não renderiza nada. */
export function SocialProof({ items = socialProof }: { items?: SocialProofItem[] }) {
  const authorized = items.filter((i) => i.authorized);
  if (authorized.length === 0) return null;
  return (
    <section id="clientes" aria-labelledby="clientes-titulo" className="section">
      <div className="container-page">
        <SectionHeading id="clientes-titulo" title="Empresas que utilizam tubos Arvedi" />
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {authorized.map((item) => (
            <li key={item.id} className="card card-body">
              <h3 className="heading-4">{item.name}</h3>
              {item.text ? <p className="text-ink-muted mt-2">{item.text}</p> : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
