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
        const rail = event.currentTarget;
        const target = event.target as HTMLElement;
        const card = target.closest<HTMLElement>("[data-product-card]");
        if (!card || rail.scrollWidth <= rail.clientWidth) return;
        // Só a rolagem horizontal da faixa: o card inteiro fica visível. A rolagem vertical
        // continua com o navegador (respeitando a barra mobile), pois o card pode ser mais
        // alto que a tela e alinhar o card esconderia o botão focado.
        const railBox = rail.getBoundingClientRect();
        const cardBox = card.getBoundingClientRect();
        const padding = parseFloat(getComputedStyle(rail).scrollPaddingInlineStart) || 0;
        let delta = 0;
        if (cardBox.left < railBox.left + padding) delta = cardBox.left - railBox.left - padding;
        else if (cardBox.right > railBox.right - padding)
          delta = cardBox.right - railBox.right + padding;
        if (delta === 0) return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        rail.scrollBy({ left: delta, behavior: reduce ? "auto" : "smooth" });
      }}
    >
      {children}
    </ul>
  );
}
