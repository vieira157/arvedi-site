import { quoteConfig } from "@/config/quote";

export interface QuoteContact {
  name: string;
  company: string;
  email: string;
  phone: string;
  phoneIsWhatsapp: boolean;
  state: string;
}

export interface QuoteTechnical {
  product: string;
  standard: string;
  steelType: string;
  supplyCondition: string;
  shape: "" | "Redondo" | "Quadrado" | "Retangular";
  section: string;
  thickness: string;
  length: string;
  volume: string;
  volumeUnit: "t" | "m" | "peças";
  application: string;
  message: string;
}

export type QuoteErrors = Partial<
  Record<keyof QuoteContact | keyof QuoteTechnical | "files", string>
>;

export const emptyContact: QuoteContact = {
  name: "",
  company: "",
  email: "",
  phone: "",
  phoneIsWhatsapp: false,
  state: "",
};
export const emptyTechnical: QuoteTechnical = {
  product: "",
  standard: "",
  steelType: "",
  supplyCondition: "",
  shape: "",
  section: "",
  thickness: "",
  length: "",
  volume: "",
  volumeUnit: "t",
  application: "",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PERSONAL_DOMAINS = [
  "gmail.com",
  "hotmail.com",
  "outlook.com",
  "yahoo.com",
  "yahoo.com.br",
  "bol.com.br",
  "uol.com.br",
  "live.com",
  "icloud.com",
];

export function validateContactField(
  field: keyof QuoteContact,
  c: QuoteContact,
): string | undefined {
  switch (field) {
    case "name":
      return c.name.trim().length < 2 ? "Informe seu nome." : undefined;
    case "company":
      return c.company.trim().length < 2 ? "Informe o nome da empresa." : undefined;
    case "email":
      if (!c.email.trim()) return "Informe seu e-mail corporativo.";
      return EMAIL_RE.test(c.email.trim())
        ? undefined
        : "Informe um e-mail válido, por exemplo nome@empresa.com.br.";
    case "phone": {
      if (!c.phone.trim()) return "Informe um telefone ou WhatsApp com DDD.";
      const digits = c.phone.replace(/\D/g, "");
      const ok = c.phone.trim().startsWith("+")
        ? digits.length >= 8 && digits.length <= 15
        : digits.length === 10 || digits.length === 11;
      return ok ? undefined : "Informe um telefone com DDD, por exemplo (11) 91234-5678.";
    }
    case "state":
      return c.state ? undefined : "Selecione o estado.";
    default:
      return undefined;
  }
}

export const contactFieldOrder: (keyof QuoteContact)[] = [
  "name",
  "company",
  "email",
  "phone",
  "state",
];

export function validateContact(c: QuoteContact): QuoteErrors {
  const errors: QuoteErrors = {};
  for (const f of contactFieldOrder) {
    const e = validateContactField(f, c);
    if (e) errors[f] = e;
  }
  return errors;
}

/** Aviso (não erro) para e-mail de domínio pessoal. */
export function personalEmailWarning(email: string): string | undefined {
  const domain = email.trim().toLowerCase().split("@")[1];
  return domain && PERSONAL_DOMAINS.includes(domain)
    ? "Se possível, use o e-mail da empresa: isso agiliza a análise."
    : undefined;
}

export function validateFiles(files: File[]): string | undefined {
  if (files.length > quoteConfig.maxAttachments)
    return `Envie no máximo ${quoteConfig.maxAttachments} arquivos.`;
  const invalid = files.find(
    (f) => !quoteConfig.acceptedExtensions.some((ext) => f.name.toLowerCase().endsWith(ext)),
  );
  if (invalid)
    return `Formato não aceito: “${invalid.name}”. Envie arquivos PDF, DWG, DXF ou STEP.`;
  if (quoteConfig.maxAttachmentBytes !== null) {
    const big = files.find((f) => f.size > (quoteConfig.maxAttachmentBytes as number));
    if (big) return `O arquivo “${big.name}” ultrapassa o tamanho máximo permitido.`;
  }
  return undefined;
}

export function validateTechnical(t: QuoteTechnical, files: File[]): QuoteErrors {
  const errors: QuoteErrors = {};
  if (!t.product) errors.product = "Selecione o produto ou “Ainda não sei”.";
  const fileError = validateFiles(files);
  if (fileError) errors.files = fileError;
  return errors;
}

export const technicalFieldOrder: (keyof QuoteTechnical | "files")[] = ["product", "files"];
