import { render, screen, within } from "@testing-library/react";
import { DocumentCenter, documentCountLabel } from "@/components/home/DocumentCenter";

const category = (name: string) => screen.getByTestId(`doc-category-${name}`);

describe("Bloco 6 – Central de documentos", () => {
  it("rótulo conta só documentos disponíveis", () => {
    expect(documentCountLabel(0)).toBe("Em revisão");
    expect(documentCountLabel(1)).toBe("1 documento");
    expect(documentCountLabel(3)).toBe("3 documentos");
  });

  it.each(["public", "demo"] as const)(
    "modo %s: fichas técnicas 'Em revisão', sem link e com caminho para a cotação",
    (mode) => {
      render(<DocumentCenter mode={mode} />);
      const fichas = category("Fichas técnicas");
      expect(within(fichas).getByTestId("doc-category-count")).toHaveTextContent("Em revisão");
      expect(within(fichas).queryByRole("link", { name: /PDF/ })).toBeNull();
      expect(within(fichas).getByRole("link", { name: /cotação técnica/ })).toHaveAttribute(
        "href",
        "#cotacao",
      );
      // Público: nenhum item em atualização; demo: os 4 aparecem com o estado.
      expect(within(fichas).queryAllByTestId("document-status")).toHaveLength(
        mode === "public" ? 0 : 4,
      );
    },
  );

  it("contagem de cada categoria = número de links que abrem algo", () => {
    render(<DocumentCenter mode="public" />);
    for (const name of ["Qualidade", "Sustentabilidade", "Governança e compliance"]) {
      const el = category(name);
      const links = within(el).getAllByRole("link");
      expect(within(el).getByTestId("doc-category-count")).toHaveTextContent(
        `${links.length} documentos`,
      );
      for (const link of links) {
        expect(link.getAttribute("href")).toMatch(/^https:\/\//);
        expect(link).toHaveAccessibleName(/abre em nova aba/);
      }
    }
  });

  it("resumo do acordeão é lido com espaço entre categoria e contagem", () => {
    render(<DocumentCenter mode="public" />);
    const summary = category("Qualidade").querySelector("summary")!;
    expect(summary.textContent).toBe("Qualidade 3 documentos");
  });
});
