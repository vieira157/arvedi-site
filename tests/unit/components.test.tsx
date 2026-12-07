import { render, screen, within } from "@testing-library/react";
import { DocumentItem } from "@/components/documents/DocumentItem";
import { TopBar } from "@/components/global/TopBar";
import { SocialProof } from "@/components/home/SocialProof";
import { whatsappLink } from "@/config/contacts";
import { getDocument } from "@/content/documents";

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
