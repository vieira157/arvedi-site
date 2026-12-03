import { contacts, legal, publishable, whatsappLink } from "@/config/contacts";
import { siteMode, type SiteMode } from "@/config/site";
import { Icon } from "@/components/ui/Icon";

export const WHATSAPP_DEFAULT_MESSAGE =
  "Olá, vim pelo site da Arvedi Metalfer Brasil e gostaria de falar com vendas.";

/**
 * Barra superior (visível a partir de 1024 px).
 * Telefone e WhatsApp só aparecem quando validados e configurados (src/config/contacts.ts).
 * Seletor PT/EN omitido até existir a versão em inglês (siteConfig.englishAvailable).
 * Reservada a contatos comerciais e idioma: sem chamada para cotação (já presente no
 * cabeçalho e no hero).
 * Modo público sem nenhum contato validado: não é renderizada (decisão no servidor, sem CLS).
 * "Carreiras" continua disponível na navegação principal.
 */
export function TopBar({ mode = siteMode }: { mode?: SiteMode } = {}) {
  const phone = publishable(contacts.salesPhone);
  const wa = whatsappLink(WHATSAPP_DEFAULT_MESSAGE);
  if (!phone && !wa && mode !== "demo") return null;
  return (
    <div className="on-dark bg-bg-inverse text-caption text-ink-inverse hidden lg:block">
      <div className="container-page flex min-h-[var(--size-topbar)] items-center justify-between gap-6">
        <nav
          aria-label="Contato comercial"
          className="flex flex-wrap items-center gap-x-6 gap-y-1 py-1"
        >
          {phone || wa ? <span className="font-semibold">Contato comercial</span> : null}
          {phone ? (
            <a
              href={phone.href}
              className="text-ink-inverse inline-flex items-center gap-1.5 hover:underline"
            >
              <Icon name="phone" size={16} />
              {phone.label}: {phone.value}
            </a>
          ) : null}
          {wa ? (
            <a
              href={wa}
              className="text-ink-inverse inline-flex items-center gap-1.5 hover:underline"
              data-testid="topbar-whatsapp"
            >
              <Icon name="whatsapp" size={16} />
              WhatsApp de vendas
            </a>
          ) : null}
          {mode === "demo" && (!phone || !wa) ? (
            <span className="text-ink-inverse-muted" data-pending="true">
              [Demo] Contatos comerciais pendentes de validação
            </span>
          ) : null}
        </nav>
        <a href={legal.careersUrl} className="text-ink-inverse hover:underline">
          Carreiras <span className="sr-only">(página do site atual)</span>
        </a>
      </div>
    </div>
  );
}
