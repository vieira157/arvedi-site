"use client";

import { useRef, useState } from "react";
import type { NavItem } from "@/types/content";
import { Icon } from "@/components/ui/Icon";

/**
 * Menu em painel (< 1280 px) com <dialog> nativo:
 * - showModal() torna o resto da página inerte e prende o foco no painel;
 * - Esc fecha nativamente; o foco volta ao botão "Menu".
 * Submenus como <details> nativos (acordeão de um nível).
 * Botão "Menu": área de 48 × 48 px, texto sempre visível e estado em aria-expanded.
 */
export function MobileNav({ items }: { items: NavItem[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const [isOpen, setIsOpen] = useState(false);

  const open = () => {
    dialogRef.current?.showModal();
    setIsOpen(true);
  };
  const close = () => dialogRef.current?.close();

  return (
    <div className="nav:hidden">
      <button
        ref={triggerRef}
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-controls="menu-principal"
        aria-expanded={isOpen}
        data-testid="menu-button"
        className="btn btn-secondary border-line-strong h-12 min-h-12 min-w-12 gap-2 px-3"
      >
        <Icon name="menu" />
        <span>Menu</span>
      </button>
      <dialog
        id="menu-principal"
        ref={dialogRef}
        aria-label="Menu principal"
        onClose={() => {
          setIsOpen(false);
          triggerRef.current?.focus();
        }}
        className="bg-surface text-ink m-0 ml-auto h-dvh max-h-none w-full max-w-md p-0 backdrop:bg-[var(--color-overlay-scrim)]"
      >
        <div className="border-line flex min-h-[var(--size-header)] items-center justify-between border-b px-4">
          <span className="heading-4">Menu</span>
          <button
            type="button"
            onClick={close}
            className="btn btn-tertiary min-h-12 min-w-12 gap-2"
          >
            <Icon name="close" />
            Fechar
          </button>
        </div>
        <nav aria-label="Principal" className="px-4 py-2">
          <ul>
            {items.map((item) => (
              <li key={item.label} className="border-line border-b">
                {item.children ? (
                  <details className="group">
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between text-lg font-semibold [&::-webkit-details-marker]:hidden">
                      {item.label}
                      <Icon
                        name="chevron-down"
                        className="transition-transform group-open:rotate-180"
                      />
                    </summary>
                    <ul className="pb-3">
                      <li>
                        <a
                          href={item.href}
                          onClick={close}
                          className="text-brand-strong flex min-h-12 items-center pl-3 font-semibold"
                        >
                          Visão geral: {item.label}
                        </a>
                      </li>
                      {item.children.map((child) => (
                        <li key={child.href + child.label}>
                          <a
                            href={child.href}
                            onClick={close}
                            className="text-ink flex min-h-12 items-center pl-3"
                          >
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <a
                    href={item.href}
                    onClick={close}
                    className="text-ink flex min-h-14 items-center text-lg font-semibold no-underline"
                  >
                    {item.label}
                    {item.external ? (
                      <span className="sr-only"> (página do site atual)</span>
                    ) : null}
                  </a>
                )}
              </li>
            ))}
          </ul>
          <a href="#cotacao" onClick={close} className="btn btn-primary mt-6 w-full">
            Solicitar cotação
          </a>
        </nav>
      </dialog>
    </div>
  );
}
