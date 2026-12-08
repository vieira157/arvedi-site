import { homeContent } from "@/content/home";
import { siteMode, type SiteMode } from "@/config/site";
import type { ImageAsset, LoopVideo as LoopVideoAsset } from "@/types/content";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

/**
 * Hero orientado ao produto. Completo sem imagem e sem JavaScript.
 *
 * Estados de composição (decididos no servidor, sem troca em tempo de execução → sem CLS):
 * - com fotografia oficial (`hero.image`): duas colunas a partir de 1024 px, texto à esquerda;
 * - com vídeo (`hero.video`): mesma composição; o pôster do vídeo ocupa o lugar da foto e o vídeo
 *   só entra depois da página carregada (ver LoopVideo);
 * - modo demo sem fotografia: mesmas duas colunas, com o placeholder no espaço da foto;
 * - modo público sem fotografia: coluna única alinhada à margem esquerda do contêiner
 *   (a mesma das seções seguintes), largura máxima de 832 px, sem espaço reservado.
 */
export function Hero({
  image = homeContent.hero.image,
  video = homeContent.hero.video,
  mode = siteMode,
}: {
  image?: ImageAsset | null;
  video?: LoopVideoAsset | null;
  mode?: SiteMode;
} = {}) {
  const { hero } = homeContent;
  const hasMedia = image !== null || video !== null || mode === "demo";
  const mediaProps = {
    brief: hero.imageBrief,
    ratio: "4 / 3",
    preload: true,
    sizes: "(min-width: 1024px) 50vw, 100vw",
    showPlaceholder: mode === "demo",
    className: "max-lg:![aspect-ratio:16/9]",
  };

  return (
    <section id="inicio" aria-labelledby="hero-titulo" className="bg-bg">
      <div
        data-hero-layout={hasMedia ? "two-columns" : "text-only"}
        className={cn(
          "container-page short:pt-4 py-5 sm:py-10 lg:py-16",
          hasMedia && "grid items-center gap-8 lg:grid-cols-2 lg:gap-12",
        )}
      >
        <div className={cn(!hasMedia && "max-w-[52rem]")}>
          <p className="eyebrow max-sm:tracking-[0.04em]" data-testid="hero-eyebrow">
            <span className="max-sm:block">{hero.eyebrow.group}</span>
            <span aria-hidden="true" className="max-sm:hidden">
              {" · "}
            </span>
            <span className="max-sm:block">{hero.eyebrow.location}</span>
          </p>
          <h1
            id="hero-titulo"
            className="heading-1 short:mt-2 mt-3 [text-wrap:balance] max-sm:text-[1.875rem] max-sm:leading-[2.25rem] sm:mt-4"
          >
            {hero.title}
          </h1>
          <p className="text-lead short:mt-2 mt-3 max-w-xl max-sm:text-[1.0625rem] max-sm:leading-[1.625rem] sm:mt-4">
            {hero.subtitle}
          </p>
          <ul
            className="short:mt-3 mt-4 flex flex-wrap gap-x-6 gap-y-1 font-medium sm:mt-6 sm:gap-y-2"
            aria-label="Certificações e capacidade"
          >
            {hero.proof.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span aria-hidden="true" className="bg-brand mt-[0.6rem] size-2 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <div className="short:mt-4 short:gap-2.5 mt-5 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-4">
            <a href={hero.primaryCta.href} className="btn btn-primary" data-testid="hero-cta">
              {hero.primaryCta.label}
              <Icon name="arrow-right" />
            </a>{" "}
            {/* Espaço textual: sem CSS os dois links não se juntam. */}
            <a href={hero.secondaryCta.href} className="btn btn-secondary">
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>
        {video ? (
          <LoopVideo sources={video.sources}>
            <MediaSlot image={video.poster} {...mediaProps} />
          </LoopVideo>
        ) : hasMedia ? (
          <MediaSlot image={image} {...mediaProps} />
        ) : null}
      </div>
    </section>
  );
}
