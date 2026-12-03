import type { Product } from "@/types/content";
import { isDemo } from "@/config/site";
import { getDocument } from "@/content/documents";
import { resolveDocumentView } from "@/lib/documents";
import { siteMode } from "@/config/site";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { PendingNote } from "@/components/ui/PendingNote";
import { QuotePrefillLink } from "@/components/quote/QuotePrefillLink";
import { Icon } from "@/components/ui/Icon";

/** Card de produto. Só os links/botões internos têm ação; o card não é clicável. */
export function ProductCard({ product }: { product: Product }) {
  const datasheet = getDocument(product.datasheetId);
  const datasheetView = datasheet ? resolveDocumentView(datasheet, siteMode) : null;
  const showStandards =
    product.standards.items.length > 0 && (product.standards.status === "validated" || isDemo);

  return (
    <article
      id={`produto-${product.id}`}
      className="card flex flex-col overflow-hidden"
      aria-labelledby={`produto-${product.id}-titulo`}
    >
      <MediaSlot
        image={product.image}
        brief={product.imageBrief}
        className="border-line border-b max-md:[aspect-ratio:16/9]"
      />
      <div className="card-body flex flex-1 flex-col">
        <h3 id={`produto-${product.id}-titulo`} className="heading-3">
          {product.name}
        </h3>
        <p className="text-small text-ink-muted mt-2">{product.description}</p>

        {showStandards ? (
          <div className="mt-4">
            <p className="text-caption font-semibold">Normas citadas</p>
            <ul
              className="mt-2 flex flex-wrap gap-2"
              aria-label={`Normas citadas para ${product.name}`}
            >
              {product.standards.items.map((s) => (
                <li key={s} className="tag">
                  {s}
                </li>
              ))}
            </ul>
            {product.standards.status === "pending" ? (
              <PendingNote className="mt-2">
                Correspondência produto–norma pendente de validação.
              </PendingNote>
            ) : null}
          </div>
        ) : null}

        <div className="mt-4 space-y-2">
          {product.specifications.published ? (
            <a href={product.specifications.href} className="link-arrow">
              Ver especificações <span className="sr-only">de {product.name}</span>
              <Icon name="arrow-right" size={16} />
            </a>
          ) : isDemo ? (
            <p
              className="text-caption text-ink-muted flex items-center gap-1.5"
              data-pending="true"
            >
              <Icon name="info" size={16} />
              Ver especificações: página ainda não publicada
            </p>
          ) : null}

          {datasheet && datasheetView?.visible ? (
            datasheetView.actionable && datasheet.url ? (
              <a href={datasheet.url} target="_blank" rel="noopener" className="link-arrow">
                <Icon name="download" size={16} /> Ficha técnica (PDF)
                <span className="sr-only"> de {product.name}, abre em nova aba</span>
              </a>
            ) : (
              <p
                className="text-caption text-ink-muted flex items-center gap-1.5"
                data-testid="datasheet-status"
              >
                <Icon name="document" size={16} />
                Ficha técnica: {datasheetView.statusLabel}
              </p>
            )
          ) : null}
        </div>

        <div className="mt-auto pt-5">
          <QuotePrefillLink
            detail={{ product: product.quoteValue }}
            className="btn btn-secondary w-full"
          >
            Cotar este produto<span className="sr-only">: {product.name}</span>
          </QuotePrefillLink>
        </div>
      </div>
    </article>
  );
}
