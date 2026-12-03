import { render, screen, within } from "@testing-library/react";
import { Credibility } from "@/components/home/Credibility";
import { DocumentItem } from "@/components/documents/DocumentItem";
import { TopBar } from "@/components/global/TopBar";
import { SocialProof } from "@/components/home/SocialProof";
import { whatsappLink } from "@/config/contacts";
import { getDocument } from "@/content/documents";

describe("Indicadores de capacidade", () => {
  it("90 mil t/ano com rótulo completo e detalhamento, sem sinal de soma", () => {
    const { container } = render(<Credibility />);
    const total = screen.getByTestId("capacity-total");
    expect(total).toHaveTextContent("90 mil t/ano");
    expect(total).toHaveTextContent("Capacidade produtiva total");
    expect(screen.getByText("Por linha de produto")).toBeInTheDocument();
    expect(container).toHaveTextContent("30 mil t/ano");
    expect(container).toHaveTextContent("60 mil t/ano");
    expect(container.textContent).not.toMatch(/\+|=/);
  });
  it("NBR 5580 e 5590 com escopo pendente", () => {
    render(<Credibility />);
    expect(screen.getAllByText("Escopo pendente de validação")).toHaveLength(2);
  });
});

describe("DocumentItem", () => {
  it("ficha técnica em atualização: sem link e sem simular download", () => {
    const doc = getDocument("ficha-tubos-trefilados")!;
    render(<DocumentItem doc={doc} mode="demo" />);
    const item = screen.getByTestId("document-ficha-tubos-trefilados");
    expect(within(item).getByText("Documento em atualização")).toBeInTheDocument();
    expect(within(item).queryByRole("link")).toBeNull();
  });
  it("ficha técnica em atualização fica oculta no modo público", () => {
    const { container } = render(
      <DocumentItem doc={getDocument("ficha-tubos-erw")!} mode="public" />,
    );
    expect(container).toBeEmptyDOMElement();
  });
  it("documento externo verificado tem link descritivo", () => {
    render(<DocumentItem doc={getDocument("codigo-etica")!} mode="public" />);
    const link = screen.getByRole("link", { name: /Código de Ética/ });
    expect(link).toHaveAccessibleName(/Abrir PDF/);
    expect(link).toHaveAccessibleName(/416 KB/);
    expect(link).toHaveAccessibleName(/abre em nova aba/);
    expect(link).toHaveAttribute("target", "_blank");
  });
});

describe("WhatsApp não configurado", () => {
  it("não gera link wa.me", () => {
    expect(whatsappLink("teste")).toBeNull();
  });
  it("barra superior sem ação de WhatsApp", () => {
    const { container } = render(<TopBar />);
    expect(container.querySelector('a[href*="wa.me"]')).toBeNull();
    expect(screen.queryByTestId("topbar-whatsapp")).toBeNull();
  });
});

describe("Prova social", () => {
  it("não renderiza nada sem conteúdo autorizado", () => {
    const { container } = render(
      <SocialProof items={[{ id: "a", kind: "logo", authorized: false, name: "Cliente" }]} />,
    );
    expect(container).toBeEmptyDOMElement();
  });
});
