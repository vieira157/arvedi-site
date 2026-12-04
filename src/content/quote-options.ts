import { products } from "./products";
import { applications } from "./applications";

/**
 * Opções dos selects da cotação. Calculadas no servidor e passadas ao formulário (cliente)
 * por propriedade: assim os dados completos de produtos e aplicações, incluindo normas e
 * usos ainda pendentes de validação, não vão para o JavaScript público.
 */
export const quoteProductOptions: string[] = [
  ...products.map((p) => p.quoteValue),
  "Ainda não sei",
];
export const quoteApplicationOptions: string[] = [
  ...applications.map((a) => a.quoteValue),
  "Outra aplicação",
];
