import { render, screen } from "@testing-library/react";
import { Hero } from "@/components/home/Hero";
import { TopBar } from "@/components/global/TopBar";

const officialPhoto = {
  // Somente para o teste de composição: usa o arquivo local do logotipo como imagem de exemplo.
  src: "/brand/logo-arvedi-metalfer-colorido.png",
  width: 350,
  height: 41,
  alt: "Imagem de teste",
};

describe("Hero – estados de composição", () => {
  it("modo público sem fotografia: coluna única, sem placeholder nem moldura", () => {
    const { container } = render(<Hero image={null} mode="public" />);
    const block = container.querySelector("[data-hero-layout]")?.firstElementChild;
    // alinhado à margem do contêiner (sem centralização) e com largura máxima de leitura
    expect(block?.className).toContain("max-w-[52rem]");
    expect(block?.className).not.toContain("mx-auto");
    expect(container.querySelector("[data-hero-layout]")).toHaveAttribute(
      "data-hero-layout",
      "text-only",
    );
    expect(container.querySelector("[data-placeholder]")).toBeNull();
    expect(container.querySelector("img")).toBeNull();
    expect(screen.queryByText(/FOTOGRAFIA REAL DA ARVEDI/)).toBeNull();
  });

  it("modo demo sem fotografia: duas colunas com o placeholder no espaço da foto", () => {
    const { container } = render(<Hero image={null} mode="demo" />);
    expect(container.querySelector("[data-hero-layout]")).toHaveAttribute(
      "data-hero-layout",
      "two-columns",
    );
    expect(container.querySelector("[data-placeholder]")).toHaveTextContent(
      "FOTOGRAFIA REAL DA ARVEDI A SER FORNECIDA",
    );
  });

  it("com fotografia oficial: duas colunas, imagem com dimensões conhecidas (sem CLS)", () => {
    const { container } = render(<Hero image={officialPhoto} mode="public" />);
    expect(container.querySelector("[data-hero-layout]")).toHaveAttribute(
      "data-hero-layout",
      "two-columns",
    );
    const img = screen.getByRole("img", { name: "Imagem de teste" });
    expect(img).toHaveAttribute("width", "350");
    expect(img).toHaveAttribute("height", "41");
    expect(container.querySelector("[data-placeholder]")).toBeNull();
  });

  it("H1 mantém “a frio” unido com espaço não separável e o restante divisível", () => {
    render(<Hero image={null} mode="public" />);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1.textContent).toBe("Tubos de aço trefilados a frio e soldados ERW");
    expect(h1.textContent?.match(/ /g)).toHaveLength(1);
  });

  it("sobretítulo em duas partes, sem informação nova", () => {
    render(<Hero image={null} mode="public" />);
    expect(screen.getByTestId("hero-eyebrow").textContent?.replace(/ /g, " ")).toBe(
      "Grupo Arvedi · Produção em Salto (SP) desde 2012",
    );
  });

  it("dois CTAs: cotação e produtos", () => {
    render(<Hero image={null} mode="public" />);
    expect(screen.getByRole("link", { name: /Solicitar cotação/ })).toHaveAttribute(
      "href",
      "#cotacao",
    );
    expect(screen.getByRole("link", { name: "Conhecer os produtos" })).toHaveAttribute(
      "href",
      "#produtos",
    );
  });
});

describe("Barra superior", () => {
  it("modo público sem contatos validados: não é renderizada", () => {
    const { container } = render(<TopBar mode="public" />);
    expect(container).toBeEmptyDOMElement();
  });

  it("modo demo: mantém o aviso de contatos pendentes", () => {
    render(<TopBar mode="demo" />);
    expect(
      screen.getByText("[Demo] Contatos comerciais pendentes de validação"),
    ).toBeInTheDocument();
  });

  it("não contém chamada para cotação", () => {
    const { container } = render(<TopBar mode="demo" />);
    expect(container.querySelector('a[href="#cotacao"]')).toBeNull();
    expect(container).not.toHaveTextContent(/cotação/i);
  });
});
