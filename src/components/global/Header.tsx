import { mainNavigation } from "@/content/navigation";
import { Logo } from "./Logo";
import { DesktopNav } from "./DesktopNav";
import { MobileNav } from "./MobileNav";

/**
 * Cabeçalho sticky com altura fixa (sem salto de layout).
 * Busca: fora da v1 por decisão de projeto; para incluir no futuro, adicionar
 * o componente entre a navegação e o CTA.
 */
export function Header() {
  return (
    <header className="border-line bg-bg sticky top-0 z-[var(--z-header)] border-b">
      <div className="container-page flex h-[var(--size-header)] items-center gap-4">
        <Logo priority />
        <div className="nav:gap-4 ml-auto flex items-center gap-3">
          <DesktopNav items={mainNavigation} />
          <a href="#cotacao" className="btn btn-primary btn-compact hidden md:inline-flex">
            Solicitar cotação
          </a>
          <MobileNav items={mainNavigation} />
        </div>
      </div>
    </header>
  );
}
