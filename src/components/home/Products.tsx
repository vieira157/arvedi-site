import { products } from "@/content/products";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "./ProductCard";
import { ProductRail } from "./ProductRail";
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
        <ProductRail>
          {products.map((product) => (
            <li
              key={product.id}
              data-product-card
              className="flex w-[85%] shrink-0 snap-start md:w-auto"
            >
              <ProductCard product={product} />
            </li>
          ))}
        </ProductRail>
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
