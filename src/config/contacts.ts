/**
 * Contatos. Um contato só é exibido quando `validated: true` E `value` preenchido.
 * Valores marcados como `source: "site atual"` foram copiados do site atual
 * e aguardam revalidação: CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI.
 */
export interface ContactEntry {
  label: string;
  value: string | null;
  /** Para links tel:/mailto:. */
  href: string | null;
  validated: boolean;
  source: string;
}

export const contacts = {
  salesPhone: {
    label: "Vendas",
    value: "(11) 4456-0999",
    href: "tel:+551144560999",
    validated: false, // CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI
    source: "site atual",
  },
  adminPhone: {
    label: "Administrativo",
    value: "(11) 4456-0940",
    href: "tel:+551144560940",
    validated: false, // CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI
    source: "site atual",
  },
  salesEmail: {
    label: "E-mail comercial",
    value: "vendas@arvedimetalfer.com.br",
    href: "mailto:vendas@arvedimetalfer.com.br",
    validated: false, // CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI
    source: "site atual",
  },
  /**
   * WhatsApp de vendas: NÚMERO OFICIAL NÃO CONFIRMADO.
   * Informe somente dígitos com DDI (ex.: "55119XXXXXXXX") depois da validação.
   * Enquanto for null, nenhum link de WhatsApp é exibido.
   */
  whatsappSales: {
    label: "WhatsApp de vendas",
    value: null,
    href: null,
    validated: false, // CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI
    source: "não informado",
  },
} satisfies Record<string, ContactEntry>;

export const address = {
  city: "Salto",
  state: "SP",
  stateName: "São Paulo",
  country: "Brasil",
  /** Logradouro copiado do site atual. CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI */
  street: {
    value: "Rod. Engenheiro Ermenio de Oliveira Penteado, 2435 – Joana Leite – CEP 13329-903",
    validated: false,
  },
};

export const legal = {
  cnpj: { value: null as string | null, validated: false }, // CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI
  linkedin: { url: null as string | null, validated: false }, // CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI
  /** Política de Privacidade ainda não existe. CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI */
  privacyPolicyUrl: null as string | null,
  /** Canal de denúncias existente no site atual (verificado HTTP 200 em 2026-12-02). */
  ethicsChannelUrl: "https://arvedi.com.br/denuncias-e-queixas/",
  /** Página de vagas do site atual (verificada HTTP 200 em 2026-12-02). Temporária. */
  careersUrl: "https://arvedi.com.br/trabalhe-conosco/",
};

/** Helper: retorna o contato somente se puder ser exibido. */
export function publishable(
  entry: ContactEntry,
): (ContactEntry & { value: string; href: string }) | null {
  return entry.validated && entry.value && entry.href
    ? (entry as ContactEntry & { value: string; href: string })
    : null;
}

/** Monta o link de WhatsApp somente com número configurado e validado. */
export function whatsappLink(message: string): string | null {
  const wa = contacts.whatsappSales;
  if (!wa.validated || !wa.value || !/^\d{12,13}$/.test(wa.value)) return null;
  return `https://wa.me/${wa.value}?text=${encodeURIComponent(message)}`;
}
