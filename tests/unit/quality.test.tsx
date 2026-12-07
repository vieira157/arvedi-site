import { render, screen, within } from "@testing-library/react";
import { Quality } from "@/components/home/Quality";
import { DocumentItem } from "@/components/documents/DocumentItem";
import { getDocument } from "@/content/documents";

describe("Bloco 5 – Qualidade e certificações", () => {
  it("público: só ISO 9001 e IATF 16949, sem NBR nem aviso de pendência", () => {
    render(<Quality mode="public" />);
    const list = screen.getByTestId("quality-certifications");
    expect(within(list).getAllByRole("listitem")).toHaveLength(2);
    expect(within(list).getByRole("heading", { name: "ISO 9001" })).toBeInTheDocument();
    expect(within(list).getByRole("heading", { name: "IATF 16949" })).toBeInTheDocument();
    expect(screen.queryByText(/NBR/)).toBeNull();
    expect(screen.queryByText(/pendente/)).toBeNull();
  });

  it("demo: NBR 5580 e 5590 com um único aviso cada, sem repetir o escopo", () => {
    render(<Quality mode="demo" />);
    const list = screen.getByTestId("quality-certifications");
    expect(within(list).getAllByRole("listitem")).toHaveLength(4);
    for (const name of ["NBR 5580", "NBR 5590"]) {
      const card = within(list).getByRole("heading", { name }).closest("article")!;
      expect(within(card).getAllByText(/pendentes? de validação/)).toHaveLength(1);
    }
  });

  it("nenhuma certificação é associada a produto específico", () => {
    render(<Quality mode="demo" />);
    const text = screen.getByTestId("quality-certifications").textContent ?? "";
    expect(text).not.toMatch(/Tubos trefilados|Tubos soldados|caldeiras|Peças tubulares/);
  });
});

describe("Bloco 5 – identificação de documentos externos", () => {
  it("canal de denúncias é página externa, não PDF nem arquivo", () => {
    render(<DocumentItem doc={getDocument("canal-denuncias")!} mode="public" />);
    const item = screen.getByTestId("document-canal-denuncias");
    expect(within(item).getByTestId("document-meta")).toHaveTextContent(
      "Página externa (site atual)",
    );
    expect(item.textContent).not.toMatch(/PDF|Arquivo externo/);
    expect(within(item).getByTestId("document-meta").textContent).toBe(
      "Português · Página externa (site atual)",
    );
    expect(within(item).getByRole("link")).toHaveAccessibleName(/Acessar Canal de denúncias/);
  });

  it("PDF externo mostra tipo, tamanho e origem", () => {
    render(<DocumentItem doc={getDocument("relatorio-sustentabilidade-2025")!} mode="public" />);
    const meta = screen.getByTestId("document-meta");
    expect(meta).toHaveTextContent(/PDF · 1\.022 KB · Português · Ano-base 2025/);
    expect(meta).toHaveTextContent("Arquivo externo (site atual)");
    expect(screen.getByRole("link")).toHaveAccessibleName(/Abrir PDF.*abre em nova aba/);
  });
});
