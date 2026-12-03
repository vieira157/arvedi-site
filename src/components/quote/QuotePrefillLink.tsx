"use client";

import { QUOTE_PREFILL_EVENT, type QuotePrefillDetail } from "./events";

/**
 * Link para a cotação que, com JavaScript, pré-preenche produto/aplicação,
 * rola até o formulário e move o foco. Sem JavaScript, é um link comum para #cotacao.
 */
export function QuotePrefillLink({
  detail,
  className,
  children,
}: {
  detail: QuotePrefillDetail;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href="#cotacao"
      className={className}
      onClick={(event) => {
        event.preventDefault();
        window.dispatchEvent(new CustomEvent<QuotePrefillDetail>(QUOTE_PREFILL_EVENT, { detail }));
      }}
    >
      {children}
    </a>
  );
}
