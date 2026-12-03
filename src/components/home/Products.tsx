import { products } from "@/content/products";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "./ProductCard";
import { Icon } from "@/components/ui/Icon";

export function Products() {
  return (
    <section id="produtos" aria-labelledby="produtos-titulo" className="section">
      <div className="container-page">
        <SectionHeading
          id="produtos-titulo"
          title="Linhas de produtos"
          intro="Tubos de aço carbono trefilados a frio e soldados ERW, e peças tubulares produzidas conforme o seu desenho."
        />
        <p
          className="text-caption text-ink-muted mt-6 flex items-center gap-2 font-medium md:hidden"
          id="produtos-rolagem"
        >
          Deslize para o lado para ver as {products.length} linhas{" "}
          <Icon name="arrow-right" size={16} />
        </p>
        {/* Mobile: faixa com rolagem horizontal só com CSS (sem JS, todos os cards no DOM). ≥768 px: grade. */}
        <ul
          className="relative -mx-[var(--spacing-page-margin)] mt-3 flex snap-x snap-mandatory [scroll-padding-inline:var(--spacing-page-margin)] gap-4 overflow-x-auto px-[var(--spacing-page-margin)] pb-4 md:mx-0 md:mt-10 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 xl:grid-cols-4"
          aria-describedby="produtos-rolagem"
        >
          {products.map((product) => (
            <li key={product.id} className="flex w-[85%] shrink-0 snap-start md:w-auto">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
        <p className="mt-8">
          Precisa de outra especificação?{" "}
          <a href="#cotacao" className="link-inline font-semibold">
            Envie seu desenho técnico na cotação
          </a>
          .
        </p>
      </div>
    </section>
  );
}
