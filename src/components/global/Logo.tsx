import Image from "next/image";
import { siteConfig } from "@/config/site";

/**
 * Logotipo atual, sem alteração. Sempre sobre fundo claro.
 * Quando os SVGs oficiais existirem (siteConfig.logo.colorSvg / negativeSvg),
 * o componente passa a usá-los; a variante "negative" só é permitida com arquivo oficial.
 */
export function Logo({
  variant = "color",
  linked = true,
  preload = false,
}: {
  variant?: "color" | "negative";
  linked?: boolean;
  /** Pré-carrega o logotipo (acima da dobra). `priority` está obsoleto no Next 16. */
  preload?: boolean;
}) {
  const { colorPng, colorSvg, negativeSvg } = siteConfig.logo;
  const src = variant === "negative" ? negativeSvg : (colorSvg ?? colorPng.src);
  if (!src) return null; // sem versão negativa oficial: não exibir sobre fundo escuro

  const img = (
    <Image
      src={src}
      alt={linked ? "Arvedi Metalfer Brasil – início" : "Arvedi Metalfer Brasil"}
      width={colorPng.width}
      height={colorPng.height}
      preload={preload}
      unoptimized={src.endsWith(".svg")}
      style={{ height: "var(--size-logo-height)", width: "auto" }}
    />
  );
  if (!linked) return img;
  return (
    <a
      href="#inicio"
      className="inline-flex min-h-[var(--size-control-height-compact)] items-center"
    >
      {img}
    </a>
  );
}
