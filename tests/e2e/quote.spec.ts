import { expect, test, type Page } from "@playwright/test";

/** Bloco 7 – Cotação demonstrativa. Modo informado pela variável usada no build. */
const mode = process.env.NEXT_PUBLIC_SITE_MODE === "public" ? "public" : "demo";

async function fillContact(page: Page) {
  await page.getByLabel(/^Nome/).fill("Mariana Souza");
  await page.getByLabel(/^Empresa/).fill("Empresa Exemplo");
  await page.getByLabel(/^E-mail corporativo/).fill("compras@example.com");
  await page.getByLabel(/^Telefone ou WhatsApp/).fill("(11) 91234-5678");
  await page.getByLabel(/^Estado/).selectOption("SP");
}

test.describe("Bloco 7 – Cotação demonstrativa", () => {
  for (const viewport of [
    { width: 320, height: 568 },
    { width: 390, height: 844 },
    { width: 1440, height: 900 },
  ]) {
    test(`${viewport.width}×${viewport.height}: primeiro erro focado e visível depois do resumo`, async ({
      page,
      isMobile,
    }) => {
      test.skip(isMobile, "tamanhos definidos no próprio teste");
      await page.setViewportSize(viewport);
      await page.goto("/");
      await page.getByRole("button", { name: "Continuar para dados técnicos" }).click();
      const summary = page.getByTestId("error-summary");
      await expect(summary).toBeVisible();
      await expect(page.getByLabel(/^Nome/)).toBeFocused();
      await expect(page.getByLabel(/^Nome/)).toBeInViewport({ ratio: 1 });
      // Links do resumo: alvo de toque de pelo menos 24 px de altura.
      for (const link of await summary.getByRole("link").all()) {
        const box = (await link.boundingBox())!;
        expect(box.height).toBeGreaterThanOrEqual(24);
      }
      await summary.getByRole("link", { name: /Estado/ }).click();
      await expect(page.getByLabel(/^Estado/)).toBeFocused();
    });
  }

  test("etapa 2: erro específico e foco no Produto", async ({ page }) => {
    await page.goto("/");
    await fillContact(page);
    await page.getByRole("button", { name: "Continuar para dados técnicos" }).click();
    await page.getByRole("button", { name: "Revisar solicitação" }).click();
    await expect(page.getByLabel(/^Produto/)).toBeFocused();
    await expect(page.getByTestId("error-summary")).toContainText(
      "Selecione o produto ou “Ainda não sei”.",
    );
  });

  test("produto do card permanece correto ao voltar e avançar", async ({ page }) => {
    await page.goto("/");
    await page
      .locator("#produto-tubos-soldados-erw")
      .getByRole("link", { name: /Cotar este produto/ })
      .click();
    await fillContact(page);
    await page.getByRole("button", { name: "Continuar para dados técnicos" }).click();
    await expect(page.getByLabel(/^Produto/)).toHaveValue("Tubos soldados ERW");
    await page.getByLabel("Tipo de aço").fill("E355");
    await page.getByRole("button", { name: "Voltar para contato" }).click();
    await expect(page.getByLabel(/^Nome/)).toHaveValue("Mariana Souza");
    await page.getByRole("button", { name: "Continuar para dados técnicos" }).click();
    await expect(page.getByLabel(/^Produto/)).toHaveValue("Tubos soldados ERW");
    await expect(page.getByLabel("Tipo de aço")).toHaveValue("E355");
    await page.getByRole("button", { name: "Revisar solicitação" }).click();
    await page.getByRole("button", { name: "Editar contato" }).click();
    await expect(page.getByLabel(/^Empresa/)).toHaveValue("Empresa Exemplo");
  });

  test("anexos: formato e quantidade validados, sem tamanho máximo inventado", async ({ page }) => {
    await page.goto("/");
    await fillContact(page);
    await page.getByRole("button", { name: "Continuar para dados técnicos" }).click();
    const input = page.locator("#quote-files");
    await input.setInputFiles({
      name: "foto.jpg",
      mimeType: "image/jpeg",
      buffer: Buffer.from("x"),
    });
    await expect(page.locator("#quote-files-error")).toContainText("Formato não aceito");
    const pdf = (n: number) => ({
      name: `desenho-${n}.pdf`,
      mimeType: "application/pdf",
      buffer: Buffer.from("%PDF-"),
    });
    await input.setInputFiles([pdf(1), pdf(2), pdf(3), pdf(4)]);
    await expect(page.locator("#quote-files-error")).toBeVisible();
    await expect(page.getByRole("list", { name: "Arquivos anexados" })).toHaveCount(0);
    const hint = page.locator("#quote-files-hint");
    await expect(hint).not.toContainText(/\d+\s?(MB|KB)/);
    if (mode === "public") await expect(hint).not.toContainText("pendente");
  });

  test("conclusão sem envio, sem gravação e com consentimento pendente", async ({ page }) => {
    const requests: string[] = [];
    page.on("request", (r) => {
      const local = new URL(r.url()).hostname === "localhost";
      if (r.method() !== "GET" || !local) requests.push(`${r.method()} ${r.url()}`);
    });
    await page.goto("/");
    await fillContact(page);
    await page.getByRole("button", { name: "Continuar para dados técnicos" }).click();
    await page.getByLabel(/^Produto/).selectOption("Ainda não sei");
    await page.getByRole("button", { name: "Revisar solicitação" }).click();
    await expect(page.getByTestId("consent-pending")).toBeVisible();
    await page.getByRole("button", { name: "Concluir demonstração" }).click();
    await expect(page.getByTestId("quote-done")).toContainText(
      "Demonstração concluída. Nenhuma cotação foi enviada.",
    );
    await expect(page.getByTestId("quote-step-title")).toBeFocused();
    expect(requests).toEqual([]);
    const stored = await page.evaluate(() => ({
      local: localStorage.length,
      session: sessionStorage.length,
      cookie: document.cookie,
    }));
    expect(stored).toEqual({ local: 0, session: 0, cookie: "" });
  });
});
