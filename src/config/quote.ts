/**
 * Configuração da cotação técnica (MODO DEMONSTRATIVO).
 * Nada é enviado: não há backend, e-mail, CRM ou armazenamento.
 */
export const quoteConfig = {
  /** Envio real só pode ser ligado com backend, destinatário, política e consentimento aprovados. */
  backendEnabled: false,
  /** E-mail que receberá as cotações. CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI */
  recipientEmail: null as string | null,
  /** Integração com CRM. CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI */
  crm: null as string | null,
  /** Tamanho máximo por anexo em bytes. NÃO DEFINIDO: CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI */
  maxAttachmentBytes: null as number | null,
  maxAttachments: 3,
  acceptedExtensions: [".pdf", ".dwg", ".dxf", ".step", ".stp"],
  /** Texto jurídico do consentimento LGPD. Não aprovado: CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI */
  consentText: null as string | null,
} as const;

export const brazilianStates = [
  "AC",
  "AL",
  "AP",
  "AM",
  "BA",
  "CE",
  "DF",
  "ES",
  "GO",
  "MA",
  "MT",
  "MS",
  "MG",
  "PA",
  "PB",
  "PR",
  "PE",
  "PI",
  "RJ",
  "RN",
  "RS",
  "RO",
  "RR",
  "SC",
  "SP",
  "SE",
  "TO",
] as const;
