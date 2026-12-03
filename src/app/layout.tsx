import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/config/site";
import { homeSeo } from "@/lib/seo";
import "./globals.css";

/** IBM Plex Sans hospedada localmente (SIL OFL), 4 pesos, só caracteres latinos. */
const plex = localFont({
  src: [
    {
      path: "../assets/fonts/ibm-plex-sans-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/ibm-plex-sans-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../assets/fonts/ibm-plex-sans-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../assets/fonts/ibm-plex-sans-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-plex",
  display: "swap",
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: homeSeo.title,
  description: homeSeo.description,
  alternates: { canonical: "/" },
  // Favicon oficial ainda não fornecido: usa o logotipo atual, sem alteração (pendente).
  icons: { icon: siteConfig.logo.colorPng.src },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: siteConfig.name,
    title: homeSeo.title,
    description: homeSeo.description,
    url: "/",
  },
  twitter: { card: "summary", title: homeSeo.title, description: homeSeo.description },
  robots: siteConfig.allowIndexing
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={plex.variable}>
      <body className="reserve-bottom-bar">
        {/* Marca a presença de JS para melhorias progressivas (ex.: barra mobile). */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
        {children}
      </body>
    </html>
  );
}
