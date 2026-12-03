import { resolveDocumentView } from "@/lib/documents";
import type { DocumentEntry } from "@/types/documents";
import { documents } from "@/content/documents";

const base: DocumentEntry = {
  id: "x",
  title: "Doc",
  category: "Qualidade",
  status: "available",
  url: "/documents/x.pdf",
  format: "PDF",
};
const today = new Date("2026-12-02T12:00:00");

describe("resolveDocumentView", () => {
  it("disponível: visível e com ação", () => {
    expect(resolveDocumentView(base, "public", today)).toMatchObject({
      visible: true,
      actionable: true,
      statusLabel: null,
    });
  });
  it("em atualização: só no demo, sem ação", () => {
    const d = { ...base, status: "updating" as const, url: undefined };
    expect(resolveDocumentView(d, "demo", today)).toMatchObject({
      visible: true,
      actionable: false,
      statusLabel: "Documento em atualização",
    });
    expect(resolveDocumentView(d, "public", today).visible).toBe(false);
  });
  it("indisponível: oculto no público, sem ação no demo", () => {
    const d = { ...base, status: "unavailable" as const };
    expect(resolveDocumentView(d, "public", today).visible).toBe(false);
    expect(resolveDocumentView(d, "demo", today)).toMatchObject({
      actionable: false,
      statusLabel: "Documento indisponível",
    });
  });
  it("arquivo externo: rótulo próprio", () => {
    expect(resolveDocumentView({ ...base, status: "external" }, "public", today)).toMatchObject({
      actionable: true,
      statusLabel: "Arquivo externo",
      external: true,
    });
  });
  it("disponível sem URL nunca gera link", () => {
    expect(resolveDocumentView({ ...base, url: undefined }, "public", today).visible).toBe(false);
  });
  it("validade próxima (≤ 90 dias)", () => {
    expect(
      resolveDocumentView({ ...base, validUntil: "2027-01-15" }, "public", today).expiringSoon,
    ).toBe(true);
    expect(
      resolveDocumentView({ ...base, validUntil: "2028-04-28" }, "public", today).expiringSoon,
    ).toBe(false);
  });
  it("as 4 fichas técnicas não têm URL (links 404 não reutilizados)", () => {
    const sheets = documents.filter((d) => d.category === "Fichas técnicas");
    expect(sheets).toHaveLength(4);
    sheets.forEach((s) => {
      expect(s.status).toBe("updating");
      expect(s.url).toBeUndefined();
    });
  });
  it("todo documento com URL foi verificado", () => {
    documents.filter((d) => d.url).forEach((d) => expect(d.verifiedAt).toBeTruthy());
  });
});
