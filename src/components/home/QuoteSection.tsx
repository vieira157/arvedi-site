import { contacts, publishable, whatsappLink } from "@/config/contacts";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { quoteApplicationOptions, quoteProductOptions } from "@/content/quote-options";
import { PendingNote } from "@/components/ui/PendingNote";
import { Icon } from "@/components/ui/Icon";

export function QuoteSection() {
  const wa = whatsappLink("Olá, gostaria de uma cotação de tubos Arvedi.");
  const phone = publishable(contacts.salesPhone);
  const email = publishable(contacts.salesEmail);
  return (
    <section
      id="cotacao"
      aria-labelledby="cotacao-titulo"
      className="on-dark section bg-bg-inverse text-ink-inverse"
    >
      <div className="container-page grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="cotacao-titulo" className="heading-2">
            Solicite uma cotação técnica
          </h2>
          <p className="text-ink-inverse-muted mt-4">
            Envie os dados técnicos do seu projeto: produto, norma, dimensões, volume e, se houver,
            o desenho.
          </p>
          <ul className="text-ink-inverse-muted mt-6 space-y-2">
            {[
              "Produto e norma",
              "Tipo de aço e estado de fornecimento",
              "Diâmetro ou seção, espessura e comprimento",
              "Volume estimado",
              "Desenho técnico (PDF, DWG, DXF ou STEP)",
            ].map((t) => (
              <li key={t} className="flex gap-2">
                <Icon name="check" size={18} className="mt-1" />
                {t}
              </li>
            ))}
          </ul>
          {wa || phone || email ? (
            <div className="border-ink-inverse-muted/30 mt-8 border-t pt-6">
              <p className="font-semibold">Prefere conversar?</p>
              <div className="mt-3 flex flex-col items-start gap-3">
                {wa ? (
                  <a href={wa} className="btn btn-on-dark">
                    <Icon name="whatsapp" /> Falar com vendas no WhatsApp
                  </a>
                ) : null}
                {phone ? (
                  <a href={phone.href} className="text-ink-inverse underline">
                    {phone.value}
                  </a>
                ) : null}
                {email ? (
                  <a href={email.href} className="text-ink-inverse underline">
                    {email.value}
                  </a>
                ) : null}
              </div>
            </div>
          ) : (
            <PendingNote className="mt-8">
              WhatsApp, telefone e e-mail de vendas pendentes de validação.
            </PendingNote>
          )}
        </div>
        <div className="lg:col-span-7">
          <QuoteForm
            productOptions={quoteProductOptions}
            applicationOptions={quoteApplicationOptions}
          />
        </div>
      </div>
    </section>
  );
}
