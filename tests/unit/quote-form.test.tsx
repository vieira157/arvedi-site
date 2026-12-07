import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QuoteForm as Form } from "@/components/quote/QuoteForm";
import { quoteApplicationOptions, quoteProductOptions } from "@/content/quote-options";

const QuoteForm = () => (
  <Form productOptions={quoteProductOptions} applicationOptions={quoteApplicationOptions} />
);
import { QUOTE_PREFILL_EVENT } from "@/components/quote/events";

beforeAll(() => {
  window.matchMedia =
    window.matchMedia ?? ((() => ({ matches: false })) as unknown as typeof window.matchMedia);
  Element.prototype.scrollIntoView = Element.prototype.scrollIntoView ?? (() => {});
});

async function fillContact(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(/^Nome/), "Mariana Souza");
  await user.type(screen.getByLabelText(/^Empresa/), "Empresa Exemplo");
  await user.type(screen.getByLabelText(/^E-mail corporativo/), "compras@example.com");
  await user.type(screen.getByLabelText(/^Telefone ou WhatsApp/), "(11) 91234-5678");
  await user.selectOptions(screen.getByLabelText(/^Estado/), "SP");
}

describe("Cotação técnica (demonstração)", () => {
  it("mostra mensagens específicas e foca o primeiro erro", async () => {
    const user = userEvent.setup();
    render(<QuoteForm />);
    await user.click(screen.getByRole("button", { name: "Continuar para dados técnicos" }));
    expect(screen.getByLabelText(/^Nome/)).toHaveFocus();
    expect(screen.getByLabelText(/^Nome/)).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText(/^Nome/)).toHaveAccessibleDescription("Informe seu nome.");
    expect(screen.getByTestId("error-summary")).toHaveTextContent("5 campos precisam de correção");
    expect(screen.getByLabelText(/^E-mail corporativo/)).toHaveAccessibleDescription(
      /Informe seu e-mail corporativo/,
    );
  });

  it("e-mail inválido gera mensagem específica", async () => {
    const user = userEvent.setup();
    render(<QuoteForm />);
    await user.type(screen.getByLabelText(/^E-mail corporativo/), "mariana@");
    await user.tab();
    expect(
      screen.getByText("Informe um e-mail válido, por exemplo nome@empresa.com.br."),
    ).toBeInTheDocument();
  });

  it("avança, volta e mantém os dados; Produto é obrigatório na etapa 2", async () => {
    const user = userEvent.setup();
    render(<QuoteForm />);
    await fillContact(user);
    await user.click(screen.getByRole("button", { name: "Continuar para dados técnicos" }));
    expect(screen.getByTestId("quote-step-title")).toHaveTextContent(
      "Etapa 2 de 2 – Necessidade técnica",
    );
    expect(screen.getByTestId("quote-step-title")).toHaveFocus();

    await user.type(screen.getByLabelText("Norma"), "EN 10305-2");
    await user.click(screen.getByRole("button", { name: "Revisar solicitação" }));
    expect(screen.getByLabelText(/^Produto/)).toHaveFocus();
    expect(screen.getByLabelText(/^Produto/)).toHaveAccessibleDescription(
      "Selecione o produto ou “Ainda não sei”.",
    );

    await user.click(screen.getByRole("button", { name: "Voltar para contato" }));
    expect(screen.getByLabelText(/^Nome/)).toHaveValue("Mariana Souza");
    expect(screen.getByLabelText(/^Estado/)).toHaveValue("SP");
    await user.click(screen.getByRole("button", { name: "Continuar para dados técnicos" }));
    expect(screen.getByLabelText("Norma")).toHaveValue("EN 10305-2");
  });

  it("valida extensão do anexo sem enviar arquivos", async () => {
    const user = userEvent.setup({ applyAccept: false });
    render(<QuoteForm />);
    await fillContact(user);
    await user.click(screen.getByRole("button", { name: "Continuar para dados técnicos" }));
    await user.upload(
      screen.getByLabelText("Anexo técnico"),
      new File(["x"], "foto.png", { type: "image/png" }),
    );
    expect(document.getElementById("quote-files-error")).toHaveTextContent(
      "Formato não aceito: “foto.png”",
    );
    await user.upload(screen.getByLabelText("Anexo técnico"), new File(["x"], "desenho.dwg"));
    expect(screen.getByRole("list", { name: "Arquivos anexados" })).toHaveTextContent(
      "desenho.dwg",
    );
    expect(screen.getByRole("button", { name: /Remover\s*desenho\.dwg/ })).toBeInTheDocument();
  });

  it("pré-preenche o produto e conclui a demonstração sem enviar", async () => {
    const user = userEvent.setup();
    render(<QuoteForm />);
    act(() => {
      window.dispatchEvent(
        new CustomEvent(QUOTE_PREFILL_EVENT, { detail: { product: "Tubos soldados ERW" } }),
      );
    });
    expect(screen.getByTestId("quote-step-title")).toHaveFocus();
    expect(screen.getByTestId("quote-live")).toHaveTextContent(
      "Produto “Tubos soldados ERW” selecionado",
    );
    await fillContact(user);
    await user.click(screen.getByRole("button", { name: "Continuar para dados técnicos" }));
    expect(screen.getByLabelText(/^Produto/)).toHaveValue("Tubos soldados ERW");
    await user.click(screen.getByRole("button", { name: "Revisar solicitação" }));
    expect(screen.getByTestId("quote-step-title")).toHaveTextContent("Revise sua solicitação");
    expect(screen.getByTestId("consent-pending")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Concluir demonstração" }));
    expect(screen.getByTestId("quote-done")).toHaveTextContent(
      "Demonstração concluída. Nenhuma cotação foi enviada.",
    );
    expect(screen.queryByText(/recebida/i)).toBeNull();
  });
});
