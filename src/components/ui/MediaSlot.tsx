import Image from "next/image";
import type { ImageAsset } from "@/types/content";
import { isDemo } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * Área de imagem com proporção reservada (sem CLS).
 * - Com `image`: usa next/image (AVIF/WebP, responsiva, lazy por padrão).
 * - Sem `image` no demo: bloco "FOTOGRAFIA REAL DA ARVEDI A SER FORNECIDA" (decorativo).
 * - Sem `image` no público: não renderiza nada; o conteúdo continua completo.
 * Para inserir a foto real, preencha `image` no arquivo de conteúdo – nada mais muda.
 */
export function MediaSlot({
  image,
  brief,
  ratio = "4 / 3",
  preload = false,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  showPlaceholder = isDemo,
  className,
}: {
  image: ImageAsset | null;
  brief: string;
  ratio?: string;
  /** Pré-carrega a imagem (LCP acima da dobra). `priority` está obsoleto no Next 16. */
  preload?: boolean;
  sizes?: string;
  /** Exibir o placeholder quando não houver imagem (padrão: somente no modo demo). */
  showPlaceholder?: boolean;
  className?: string;
}) {
  if (image) {
    return (
      <div className={cn("relative overflow-hidden", className)} style={{ aspectRatio: ratio }}>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          preload={preload}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }
  if (!showPlaceholder) return null;
  return (
    <div
      aria-hidden="true"
      data-placeholder="foto"
      className={cn(
        "media-placeholder relative flex items-center justify-center p-4 text-center",
        className,
      )}
      style={{ aspectRatio: ratio }}
    >
      <span className="corner corner-tl" />
      <span className="corner corner-tr" />
      <span className="corner corner-bl" />
      <span className="corner corner-br" />
      <span className="border-line bg-surface text-caption text-brand-strong max-w-72 border px-3.5 py-2.5 font-semibold tracking-wide">
        FOTOGRAFIA REAL DA ARVEDI A SER FORNECIDA
        <span className="text-ink-muted mt-1 block font-normal tracking-normal">{brief}</span>
      </span>
    </div>
  );
}
