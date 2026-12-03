import { homeContent } from "@/content/home";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { Icon } from "@/components/ui/Icon";

/** Hero orientado ao produto. Completo sem imagem e sem JavaScript. */
export function Hero() {
  const { hero } = homeContent;
  return (
    <section id="inicio" aria-labelledby="hero-titulo" className="bg-bg">
      <div className="container-page grid items-center gap-8 py-10 lg:grid-cols-2 lg:gap-12 lg:py-16">
        <div>
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-titulo" className="heading-1 mt-4">
            {hero.title}
          </h1>
          <p className="text-lead mt-4 max-w-xl">{hero.subtitle}</p>
          <ul
            className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-medium"
            aria-label="Certificações e capacidade"
          >
            {hero.proof.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span aria-hidden="true" className="bg-brand mt-[0.6rem] size-2 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a href={hero.primaryCta.href} className="btn btn-primary" data-testid="hero-cta">
              {hero.primaryCta.label}
              <Icon name="arrow-right" />
            </a>
            <a href={hero.secondaryCta.href} className="btn btn-secondary">
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>
        <MediaSlot
          image={null}
          brief={hero.imageBrief}
          ratio="4 / 3"
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="max-lg:[aspect-ratio:16/9] max-lg:max-h-56"
        />
      </div>
    </section>
  );
}
