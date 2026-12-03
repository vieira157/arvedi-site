import { homeContent } from "@/content/home";
import { getDocument } from "@/content/documents";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DocumentItem } from "@/components/documents/DocumentItem";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { PendingNote } from "@/components/ui/PendingNote";
import type { DocumentEntry } from "@/types/documents";

const pick = (ids: string[]) => ids.map(getDocument).filter((d): d is DocumentEntry => Boolean(d));

/**
 * Grupo Arvedi · Sustentabilidade · Governança e compliance, separados por rótulo e linha de cota.
 * ESG como evidência documental: nenhuma alegação ou número fora dos documentos.
 */
export function GroupEsg() {
  const sustainability = pick([
    "relatorio-sustentabilidade-2025",
    "inventario-gee-2025",
    "certificado-energia-renovavel-pt",
  ]);
  const governance = pick(["codigo-etica", "canal-denuncias", "transparencia-salarial"]);
  return (
    <section id="esg" aria-labelledby="esg-titulo" className="section">
      <div className="container-page">
        <SectionHeading
          id="esg-titulo"
          title="Grupo Arvedi e ESG"
          intro="Relatórios, inventários e políticas publicados pela empresa, disponíveis para consulta."
        />
        <div className="mt-10 grid gap-10 lg:grid-cols-3">
          <div id="grupo-arvedi" className="rule-technical pt-4">
            <p className="eyebrow">Grupo</p>
            <h3 className="heading-3 mt-2">{homeContent.group.title}</h3>
            <p className="text-ink-muted mt-3">{homeContent.group.text}</p>
            <MediaSlot
              image={null}
              brief="Planta de Salto (SP) · 16:9"
              ratio="16 / 9"
              className="mt-5"
            />
          </div>
          <div id="sustentabilidade" className="border-brand border-t-2 pt-4">
            <p className="eyebrow">Sustentabilidade</p>
            <h3 className="heading-3 mt-2">Relatórios e evidências</h3>
            <PendingNote className="mt-3">
              Escopo do certificado de energia renovável pendente de validação; nenhuma alegação ou
              percentual é exibido.
            </PendingNote>
            <div className="mt-2">
              {sustainability.map((doc) => (
                <DocumentItem key={doc.id} doc={doc} compact />
              ))}
            </div>
          </div>
          <div id="governanca" className="border-brand-secondary border-t-2 pt-4">
            <p className="eyebrow">Governança e compliance</p>
            <h3 className="heading-3 mt-2">Ética e transparência</h3>
            <div className="mt-2">
              {governance.map((doc) => (
                <DocumentItem key={doc.id} doc={doc} compact />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
