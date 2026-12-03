import { quoteConfig } from "@/config/quote";
import { legal } from "@/config/contacts";
import { Icon } from "@/components/ui/Icon";

/**
 * Consentimento LGPD. Sem texto jurídico aprovado e sem Política de Privacidade,
 * o componente mostra a pendência e o envio real permanece desabilitado.
 * CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI (texto e política).
 */
export function ConsentField() {
  if (quoteConfig.consentText && legal.privacyPolicyUrl) {
    return (
      <label className="mt-6 flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          required
          className="mt-1 size-5 accent-[var(--color-brand-primary)]"
        />
        <span>
          {quoteConfig.consentText}{" "}
          <a href={legal.privacyPolicyUrl} className="link-inline" target="_blank" rel="noopener">
            Política de Privacidade<span className="sr-only"> (abre em nova aba)</span>
          </a>
        </span>
      </label>
    );
  }
  return (
    <div
      className="bg-warning-surface text-warning mt-6 flex items-start gap-2 rounded-[var(--radius-control)] p-3"
      data-testid="consent-pending"
    >
      <Icon name="warning" size={18} className="mt-0.5" />
      <p className="text-small font-medium">
        Consentimento LGPD: texto jurídico e Política de Privacidade pendentes de aprovação. Por
        isso, o envio real está desabilitado.
      </p>
    </div>
  );
}
