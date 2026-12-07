import { render, screen, within } from "@testing-library/react";
import { Credibility } from "@/components/home/Credibility";
import { Hero } from "@/components/home/Hero";
import { homeContent } from "@/content/home";

/**
 * Bloco 2 – capacidade e credibilidade.
 * `textContent` equivale à leitura linear sem CSS (sem quebras visuais nem margens).
 */
const NB = "\u00a0";
/** Versão indivisível de uma expressão: todos os espaços viram não separáveis. */
const joined = (text: string) => text.replace(/ /g, NB);

function sectionText(mode: "public" | "demo" = "public") {
  const { container } = render(<Credibility mode={mode} />);
  return { container, text: container.textContent ?? "" };
}

describe("Capacidade: número e unidade sempre unidos (P1)", () => {
  it.each(["90 mil t/ano", "30 mil t/ano", "60 mil t/ano"])(
    "%s usa espaços não separáveis em todas as ocorrências da seção",
    (expression) => {
      const { text } = sectionText();
      const normal = text.split(expression).length - 1;
      expect(normal).toBe(0); // nenhuma ocorrência com espaço comum
      expect(text.split(joined(expression)).length - 1).toBeGreaterThan(0);
    },
  );
  it("90 mil t/ano aparece unido no destaque, na frase de contexto e no hero", () => {
    sectionText();
    expect(screen.getByTestId("capacity-total").textContent).toContain(joined("90 mil t/ano"));
    expect(screen.getByTestId("capacity-context").textContent).toContain(joined("90 mil t/ano"));
    render(<Hero mode="public" image={null} />);
    const proof = screen.getByRole("list", { name: "Certificações e capacidade" });
    expect(proof.textContent).toContain(joined("90 mil t/ano"));
  });
  it("a frase de contexto continua divisível fora das expressões protegidas", () => {
    const context = homeContent.capacity.context;
    expect(context).toContain("Capacidade produtiva total de ");
    expect(context).toContain(" de tubos trefilados e ");
  });
});

describe("Capacidade: origem sem termos soltos (P2)", () => {
  it("desde 2012, Salto (SP) e Grupo Arvedi são indivisíveis", () => {
    sectionText();
    const origin = screen.getByTestId("capacity-origin").textContent ?? "";
    expect(origin).toContain(joined("desde 2012"));
    expect(origin).toContain(joined("Salto (SP)"));
    expect(origin).toContain(joined("Grupo Arvedi"));
    expect(origin).not.toMatch(/desde 2012/);
    // redação e ordem preservadas
    expect(origin.replace(/\u00a0/g, " ")).toBe(
      "Planta de Salto (SP) · em operação desde 2012 · Grupo Arvedi",
    );
  });
});

describe("Capacidade: leitura linear sem CSS (P3)", () => {
  it.each(["public", "demo"] as const)("modo %s: sem palavras coladas", (mode) => {
    const { text } = sectionText(mode);
    expect(text).not.toMatch(/t\/anode/);
    expect(text).not.toMatch(/9001Sistema/);
    expect(text).not.toMatch(/16949Sistema/);
    expect(text).not.toMatch(/produtoEscopo|558\dCertifica|559\dCertifica/);
  });
  it("cada linha de produto é lida como uma frase contínua", () => {
    sectionText();
    const items = within(screen.getByTestId("capacity-breakdown")).getAllByRole("listitem");
    expect(items.map((li) => li.textContent)).toEqual([
      `${joined("30 mil t/ano")} de tubos trefilados`,
      `${joined("60 mil t/ano")} de tubos soldados`,
    ]);
  });
  it("certificações são lidas com espaço entre nome e categoria", () => {
    sectionText("demo");
    const items = within(screen.getByTestId("credibility-certifications")).getAllByRole("listitem");
    expect(items.map((li) => li.textContent)).toEqual([
      "ISO 9001 Sistema de gestão",
      "IATF 16949 Sistema de gestão",
      "NBR 5580 Certificação de produto Escopo pendente de validação",
      "NBR 5590 Certificação de produto Escopo pendente de validação",
    ]);
  });
});

describe("Capacidade: compreensão do total", () => {
  it("o texto explica que 30 mil e 60 mil compõem o total de 90 mil, sem sinal de soma", () => {
    const { text } = sectionText();
    const plain = text.replace(/\u00a0/g, " ");
    expect(plain).toContain("Capacidade produtiva total");
    expect(plain).toMatch(
      /Capacidade produtiva total de 90 mil t\/ano na planta de Salto \(SP\), sendo 30 mil t\/ano de tubos trefilados e 60 mil t\/ano de tubos soldados\./,
    );
    expect(plain).not.toMatch(/\+|=|180 mil/);
  });
});

describe("Certificações por modo", () => {
  it("público: ISO 9001 e IATF 16949 visíveis; NBR pendentes ocultas, sem aviso", () => {
    sectionText("public");
    const list = screen.getByTestId("credibility-certifications");
    expect(within(list).getByText("ISO 9001")).toBeInTheDocument();
    expect(within(list).getByText("IATF 16949")).toBeInTheDocument();
    expect(within(list).queryByText("NBR 5580")).toBeNull();
    expect(within(list).queryByText("NBR 5590")).toBeNull();
    expect(within(list).getAllByRole("listitem")).toHaveLength(2);
    expect(screen.queryByText("Escopo pendente de validação")).toBeNull();
  });
  it("demo: NBR 5580 e 5590 visíveis, cada uma com aviso de pendência", () => {
    sectionText("demo");
    const list = screen.getByTestId("credibility-certifications");
    for (const name of ["NBR 5580", "NBR 5590"]) {
      const item = within(list).getByText(name).closest("li")!;
      expect(within(item).getByText("Escopo pendente de validação")).toBeInTheDocument();
    }
    expect(within(list).getByText("ISO 9001")).toBeInTheDocument();
    expect(within(list).getByText("IATF 16949")).toBeInTheDocument();
  });
});
