"use client";

import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/types/content";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

/**
 * Menu horizontal (≥1280 px). Padrão "disclosure": cada item com filhos é um <button>
 * com aria-expanded que abre uma lista de links.
 * - Enter/Espaço abre; Esc fecha e devolve o foco ao botão; clique fora fecha;
 *   foco saindo do item fecha. Apenas um painel aberto por vez.
 */
export function DesktopNav({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (open === null) return;
    const onPointer = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const index = open;
        setOpen(null);
        buttonRefs.current[index]?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <nav ref={navRef} aria-label="Principal" className="nav:block hidden">
      <ul className="flex items-center">
        {items.map((item, index) => {
          const panelId = `submenu-${index}`;
          const isOpen = open === index;
          return (
            <li
              key={item.label}
              className="relative"
              onBlur={(e) => {
                if (isOpen && !e.currentTarget.contains(e.relatedTarget as Node | null))
                  setOpen(null);
              }}
            >
              {item.children ? (
                <>
                  <button
                    ref={(el) => {
                      buttonRefs.current[index] = el;
                    }}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className={cn(
                      "text-ink inline-flex min-h-12 cursor-pointer items-center gap-1 border-b-2 px-2 font-medium",
                      isOpen
                        ? "border-brand font-semibold"
                        : "hover:border-brand border-transparent",
                    )}
                  >
                    {item.label}
                    <Icon
                      name="chevron-down"
                      size={16}
                      className={cn(
                        "transition-transform duration-[var(--motion-duration-base)]",
                        isOpen && "rotate-180",
                      )}
                    />
                  </button>
                  <div
                    id={panelId}
                    hidden={!isOpen}
                    className="border-line bg-surface absolute top-full left-0 z-[var(--z-dropdown)] mt-1 min-w-72 rounded-[var(--radius-card)] border p-3 shadow-[var(--shadow-overlay)]"
                  >
                    <ul>
                      <li>
                        <a
                          href={item.href}
                          onClick={() => setOpen(null)}
                          className="text-brand-strong hover:bg-brand-subtle flex min-h-11 items-center rounded-[var(--radius-control)] px-3 font-semibold no-underline hover:underline"
                        >
                          Visão geral: {item.label}
                        </a>
                      </li>
                      {item.children.map((child) => (
                        <li key={child.href + child.label}>
                          <a
                            href={child.href}
                            onClick={() => setOpen(null)}
                            className="text-ink hover:bg-brand-subtle flex min-h-11 items-center rounded-[var(--radius-control)] px-3 no-underline hover:underline"
                          >
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : (
                <a
                  href={item.href}
                  className="text-ink hover:border-brand inline-flex min-h-12 items-center border-b-2 border-transparent px-2 font-medium no-underline"
                >
                  {item.label}
                  {item.external ? <span className="sr-only"> (página do site atual)</span> : null}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
