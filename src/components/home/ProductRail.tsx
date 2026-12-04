"use client";

/**
 * Faixa de produtos. Abaixo de 768 px é uma rolagem horizontal só com CSS (sem biblioteca,
 * todos os cards no HTML); a partir de 768 px vira grade. Ao receber foco pelo teclado,
 * qualquer elemento de um card traz o card inteiro para a área visível: o navegador não
 * rola sozinho quando o elemento focado está apenas parcialmente visível.
 */
export function ProductRail({ children }: { children: React.ReactNode }) {
  return (
    <ul
      className="nav:grid-cols-4 relative -mx-[var(--spacing-page-margin)] mt-3 flex snap-x snap-mandatory [scroll-padding-inline:var(--spacing-page-margin)] gap-4 overflow-x-auto px-[var(--spacing-page-margin)] pb-4 md:mx-0 md:mt-10 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0"
      aria-describedby="produtos-rolagem"
      data-testid="product-rail"
      onFocus={(event) => {
        const card = (event.target as HTMLElement).closest("[data-product-card]");
        if (!card) return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        card.scrollIntoView({
          block: "nearest",
          inline: "nearest",
          behavior: reduce ? "auto" : "smooth",
        });
      }}
    >
      {children}
    </ul>
  );
}
