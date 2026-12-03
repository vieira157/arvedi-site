"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "@/config/contacts";
import { Icon } from "@/components/ui/Icon";
import { WHATSAPP_DEFAULT_MESSAGE } from "./TopBar";

/**
 * Barra fixa mobile (< 1024 px): WhatsApp (só se configurado) + Cotação.
 * - Espaço inferior sempre reservado no <body> (.reserve-bottom-bar), sem salto de layout.
 * - Respeita a safe area do iOS.
 * - Some enquanto o hero, a cotação ou o rodapé estão visíveis, enquanto um campo
 *   está em edição (teclado virtual) ou quando há alerta/aviso de cookies na tela.
 * - Sem JavaScript: fica sempre visível (o espaço já está reservado).
 */
export function MobileActionBar() {
  const [blockers, setBlockers] = useState<Set<string>>(() => new Set(["init"]));
  const wa = whatsappLink(WHATSAPP_DEFAULT_MESSAGE);

  useEffect(() => {
    const update = (key: string, active: boolean) =>
      setBlockers((prev) => {
        const next = new Set(prev);
        if (active) next.add(key);
        else next.delete(key);
        return next;
      });
    update("init", false);

    const watched = ["#inicio", "#cotacao", "#contato", "[data-cookie-banner]"];
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        update(`io:${(entry.target as HTMLElement).dataset.barWatch}`, entry.isIntersecting);
      }
    });
    for (const selector of watched) {
      document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
        el.dataset.barWatch = selector;
        observer.observe(el);
      });
    }
    const isField = (t: EventTarget | null) =>
      t instanceof HTMLElement &&
      t.matches("input:not([type=checkbox]):not([type=radio]):not([type=file]), textarea, select");
    const onFocusIn = (e: FocusEvent) => update("editing", isField(e.target));
    const onFocusOut = () => update("editing", false);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      observer.disconnect();
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  const visible = blockers.size === 0;

  return (
    <div
      data-testid="mobile-action-bar"
      data-visible={visible}
      aria-hidden={!visible}
      inert={!visible}
      className="mobile-action-bar border-line bg-bg fixed inset-x-0 bottom-0 z-[var(--z-bottom-bar)] border-t px-4 pt-2 shadow-[var(--shadow-bottom-bar)] lg:hidden"
      style={{ paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom, 0px))" }}
    >
      <div className={wa ? "grid grid-cols-2 gap-2" : "grid grid-cols-1"}>
        {wa ? (
          <a href={wa} className="btn btn-secondary px-3" data-testid="bar-whatsapp">
            <Icon name="whatsapp" />
            WhatsApp
          </a>
        ) : null}
        <a href="#cotacao" className="btn btn-primary px-3">
          <Icon name="document" />
          Solicitar cotação
        </a>
      </div>
    </div>
  );
}
