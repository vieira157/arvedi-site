import { address, contacts, legal, publishable } from "@/config/contacts";
import { isDemo, siteConfig } from "@/config/site";
import { mainNavigation } from "@/content/navigation";
import { Logo } from "./Logo";
import { PendingNote } from "@/components/ui/PendingNote";

/**
 * Rodapé claro (o logotipo colorido não pode ficar sobre fundo escuro).
 * Contatos, CNPJ, LinkedIn e Política de Privacidade aparecem só quando validados.
 * Sem crédito da agência anterior.
 */
export function Footer() {
  const areaContacts = [contacts.salesPhone, contacts.adminPhone, contacts.salesEmail]
    .map(publishable)
    .filter((c) => c !== null);
  const year = new Date().getFullYear();

  return (
    <footer
      id="contato"
      className="border-brand bg-bg-alt border-t-2"
      aria-labelledby="rodape-titulo"
    >
      <h2 id="rodape-titulo" className="sr-only">
        Rodapé e contato
      </h2>
      <div className="container-page grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo linked={false} />
          <p className="text-small text-ink-muted mt-4">
            Tubos de aço trefilados a frio, tubos soldados ERW e peças tubulares sob desenho.
            Empresa do Grupo{"\u00a0"}Arvedi.
          </p>
        </div>

        <nav aria-label="Navegação do rodapé">
          <h3 className="heading-4 mb-3">Navegação</h3>
          {/* Mobile: duas colunas (cada link mantém 44 px de altura); ≥768 px: uma coluna. */}
          <ul className="grid grid-cols-2 gap-x-6 md:block md:space-y-1">
            {mainNavigation.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-ink inline-flex min-h-11 items-center hover:underline"
                >
                  {item.label}
                  {item.external ? <span className="sr-only"> (página do site atual)</span> : null}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="heading-4 mb-3">Contato</h3>
          <address className="not-italic">
            {address.street.validated ? <p>{address.street.value}</p> : null}
            <p>
              {address.city}, {address.stateName} – {address.country}
            </p>
          </address>
          {areaContacts.length > 0 ? (
            <ul className="mt-3 space-y-1">
              {areaContacts.map((c) => (
                <li key={c.label}>
                  {c.label}:{" "}
                  <a href={c.href} className="link-inline">
                    {c.value}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3">
              <a href="#cotacao" className="link-inline">
                Solicitar cotação técnica
              </a>
            </p>
          )}
          <PendingNote className="mt-3">
            Telefones, e-mails por área e logradouro completo pendentes de validação.
          </PendingNote>
        </div>

        <div>
          <h3 className="heading-4 mb-3">Institucional</h3>
          <ul className="space-y-1">
            <li>
              <a
                href={legal.ethicsChannelUrl}
                className="text-ink inline-flex min-h-11 items-center hover:underline"
              >
                Canal de denúncias <span className="sr-only">(página do site atual)</span>
              </a>
            </li>
            {legal.privacyPolicyUrl ? (
              <li>
                <a
                  href={legal.privacyPolicyUrl}
                  className="text-ink inline-flex min-h-11 items-center hover:underline"
                >
                  Política de Privacidade
                </a>
              </li>
            ) : null}
            {legal.linkedin.validated && legal.linkedin.url ? (
              <li>
                <a
                  href={legal.linkedin.url}
                  className="text-ink inline-flex min-h-11 items-center hover:underline"
                >
                  LinkedIn
                </a>
              </li>
            ) : null}
          </ul>
          {isDemo && !legal.privacyPolicyUrl ? (
            <PendingNote className="mt-3">
              Política de Privacidade, CNPJ e LinkedIn pendentes.
            </PendingNote>
          ) : null}
        </div>
      </div>
      <div className="border-line border-t">
        <div className="container-page text-caption text-ink-muted flex flex-wrap justify-between gap-2 py-4">
          <p>
            © {year} {siteConfig.name}. Todos os direitos reservados.
          </p>
          {legal.cnpj.validated && legal.cnpj.value ? <p>CNPJ {legal.cnpj.value}</p> : null}
        </div>
      </div>
    </footer>
  );
}
