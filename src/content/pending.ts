/**
 * Registro central do que está PENDENTE. Usado pelo README e pelo modo demo.
 * Cada item: CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI.
 */
export const pendingRegistry = [
  {
    id: "normas-produtos",
    item: "Correspondência definitiva entre produtos e normas",
    where: "src/content/products.ts",
  },
  {
    id: "aplicacoes-produtos",
    item: "Correspondência entre produtos e aplicações",
    where: "src/content/applications.ts",
  },
  { id: "dimensoes", item: "Dimensões disponíveis por produto", where: "não exibido" },
  { id: "acos", item: "Tipos de aço", where: "não exibido" },
  { id: "estados-fornecimento", item: "Estados de fornecimento", where: "não exibido" },
  {
    id: "nbr",
    item: "Escopo das certificações NBR 5580 e NBR 5590",
    where: "src/content/certifications.ts",
  },
  {
    id: "energia",
    item: "Escopo do certificado de energia renovável",
    where: "src/content/documents.ts",
  },
  { id: "whatsapp", item: "Número oficial do WhatsApp de vendas", where: "src/config/contacts.ts" },
  {
    id: "contatos",
    item: "Telefones e e-mail comercial (copiados do site atual)",
    where: "src/config/contacts.ts",
  },
  {
    id: "email-cotacao",
    item: "Endereço eletrônico que receberá as cotações",
    where: "src/config/quote.ts",
  },
  { id: "crm", item: "Integração com CRM", where: "src/config/quote.ts" },
  { id: "anexos", item: "Tamanho máximo dos anexos", where: "src/config/quote.ts" },
  { id: "privacidade", item: "Política de Privacidade", where: "src/config/contacts.ts (legal)" },
  { id: "lgpd", item: "Texto do consentimento LGPD", where: "src/config/quote.ts" },
  {
    id: "clientes",
    item: "Logos de clientes, depoimentos e casos de sucesso",
    where: "src/content/social-proof.ts",
  },
  {
    id: "fichas",
    item: "Fichas técnicas (links atuais com erro 404)",
    where: "src/content/documents.ts",
  },
  { id: "fotos", item: "Fotografias reais da Arvedi", where: "public/images" },
  { id: "logo", item: "Logotipo vetorial (colorido e negativo)", where: "src/config/site.ts" },
  { id: "endereco", item: "Logradouro completo, CNPJ e LinkedIn", where: "src/config/contacts.ts" },
] as const;
