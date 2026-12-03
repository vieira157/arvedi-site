import type { NavItem } from "@/types/content";
import { products } from "./products";
import { applications } from "./applications";
import { legal } from "@/config/contacts";

/**
 * Nesta fase só existe a home: os itens apontam para seções da própria página.
 * Quando as páginas internas forem aprovadas, trocar os href por rotas reais.
 * Busca: deliberadamente ausente na v1 (estrutura preparada em Header).
 */
export const mainNavigation: NavItem[] = [
  {
    label: "Produtos",
    href: "#produtos",
    children: products.map((p) => ({ label: p.name, href: `#produto-${p.id}` })),
  },
  {
    label: "Aplicações",
    href: "#aplicacoes",
    children: applications.map((a) => ({ label: a.name, href: `#aplicacao-${a.id}` })),
  },
  {
    label: "Qualidade",
    href: "#qualidade",
    children: [
      { label: "Certificações", href: "#qualidade" },
      { label: "Central de documentos", href: "#documentos" },
    ],
  },
  {
    label: "ESG",
    href: "#esg",
    children: [
      { label: "Sustentabilidade", href: "#sustentabilidade" },
      { label: "Governança e compliance", href: "#governanca" },
    ],
  },
  { label: "Sobre", href: "#sobre" },
  { label: "Carreiras", href: legal.careersUrl, external: true },
  { label: "Contato", href: "#contato" },
];
