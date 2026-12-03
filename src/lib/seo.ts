import { address } from "@/config/contacts";
import { siteConfig } from "@/config/site";

export const homeSeo = {
  title: "Arvedi Metalfer Brasil | Tubos de Aço Trefilados e Soldados ERW",
  description:
    "Tubos de aço trefilados a frio, tubos soldados ERW e peças tubulares sob desenho, fabricados em Salto (SP) pela Arvedi Metalfer Brasil, do Grupo Arvedi.",
};

/**
 * JSON-LD somente com dados confirmados. Sem telefone, redes sociais, avaliações,
 * preços, clientes, países atendidos ou certificações aplicadas a produtos.
 */
export function homeJsonLd() {
  const url = `${siteConfig.url}/`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${url}#organizacao`,
      name: siteConfig.name,
      url,
      logo: `${siteConfig.url}${siteConfig.logo.colorPng.src}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: address.city,
        addressRegion: address.state,
        addressCountry: "BR",
      },
      parentOrganization: { "@type": "Organization", name: "Grupo Arvedi" },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${url}#site`,
      name: siteConfig.name,
      url,
      inLanguage: "pt-BR",
      publisher: { "@id": `${url}#organizacao` },
    },
  ];
}
