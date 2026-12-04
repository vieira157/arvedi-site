import { expect, test, type Page } from "@playwright/test";

const isMobile = (name: string) => name === "mobile";

async function fillContact(page: Page) {
  await page.getByLabel(/^Nome/).fill("Mariana Souza");
  await page.getByLabel(/^Empresa/).fill("Empresa Exemplo");
  await page.getByLabel(/^E-mail corporativo/).fill("compras@example.com");
  await page.getByLabel(/^Telefone ou WhatsApp/).fill("(11) 91234-5678");
  await page.getByLabel(/^Estado/).selectOption("SP");
}

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("1. navegação por teclado no cabeçalho (submenu, Esc, clique fora)", async ({
  page,
}, info) => {
  test.skip(isMobile(info.project.name), "menu horizontal só ≥1280 px");
  const produtos = page
    .getByRole("navigation", { name: "Principal" })
    .getByRole("button", { name: "Produtos" });
  await produtos.focus();
  await page.keyboard.press("Enter");
  await expect(produtos).toHaveAttribute("aria-expanded", "true");
  const panel = page.locator("#submenu-0");
  await expect(panel).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(panel.getByRole("link").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await expect(produtos).toBeFocused();
  await expect(produtos).toHaveAttribute("aria-expanded", "false");
  await produtos.click();
  await expect(panel).toBeVisible();
  await page.mouse.click(5, 600);
  await expect(panel).toBeHidden();
});

test("2. menu mobile abre e fecha com foco devolvido", async ({ page }, info) => {
  test.skip(!isMobile(info.project.name), "menu em painel só < 1280 px");
  const trigger = page.getByRole("button", { name: "Menu" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Menu principal" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await dialog.getByRole("button", { name: "Fechar" }).click();
  await expect(dialog).toBeHidden();
});

test("3. CTA do hero leva à cotação", async ({ page }) => {
  await page.getByTestId("hero-cta").click();
  await expect(page).toHaveURL(/#cotacao$/);
  await expect(page.locator("#cotacao")).toBeInViewport();
});

test("4. 'Cotar este produto' pré-preenche o produto e foca o formulário", async ({ page }) => {
  await page
    .locator("#produto-tubos-soldados-erw")
    .getByRole("link", { name: /Cotar este produto/ })
    .click();
  await expect(page.getByTestId("quote-step-title")).toBeFocused();
  await expect(page.getByTestId("quote-live")).toContainText("Tubos soldados ERW");
  await expect(page.locator("#cotacao")).toBeInViewport();
  await fillContact(page);
  await page.getByRole("button", { name: "Continuar para dados técnicos" }).click();
  await expect(page.getByLabel(/^Produto/)).toHaveValue("Tubos soldados ERW");
});

test("5. avanço e retorno entre etapas sem perda de dados", async ({ page }) => {
  await fillContact(page);
  await page.getByRole("button", { name: "Continuar para dados técnicos" }).click();
  await expect(page.getByTestId("quote-step-title")).toHaveText(
    "Etapa 2 de 2 – Necessidade técnica",
  );
  await page.getByLabel("Tipo de aço").fill("E355");
  await page.getByRole("button", { name: "Voltar para contato" }).click();
  await expect(page.getByLabel(/^Empresa/)).toHaveValue("Empresa Exemplo");
  await page.getByRole("button", { name: "Continuar para dados técnicos" }).click();
  await expect(page.getByLabel("Tipo de aço")).toHaveValue("E355");
  await page.getByLabel(/^Produto/).selectOption("Ainda não sei");
  await page.getByRole("button", { name: "Revisar solicitação" }).click();
  await page.getByRole("button", { name: "Concluir demonstração" }).click();
  await expect(page.getByTestId("quote-done")).toHaveText(
    /Demonstração concluída\. Nenhuma cotação foi enviada\./,
  );
});

test("6 e 7. mensagens de obrigatórios e foco no primeiro erro", async ({ page }) => {
  await page.getByRole("button", { name: "Continuar para dados técnicos" }).click();
  await expect(page.getByLabel(/^Nome/)).toBeFocused();
  await expect(page.getByText("Informe seu nome.").first()).toBeVisible();
  await expect(page.getByText("Selecione o estado.").first()).toBeVisible();
  await expect(page.getByLabel(/^E-mail corporativo/)).toHaveAttribute("aria-invalid", "true");
  await page.getByLabel(/^Nome/).fill("Mariana");
  await page.getByRole("button", { name: "Continuar para dados técnicos" }).click();
  await expect(page.getByLabel(/^Empresa/)).toBeFocused();
});

test("8. sem WhatsApp configurado não há link wa.me", async ({ page }) => {
  await expect(page.locator('a[href*="wa.me"], a[href*="whatsapp"]')).toHaveCount(0);
  await expect(page.getByTestId("bar-whatsapp")).toHaveCount(0);
});

test("9. ficha técnica indisponível não vira link nem download", async ({ page }) => {
  const card = page.locator("#produto-tubos-trefilados-a-frio");
  if (process.env.NEXT_PUBLIC_SITE_MODE === "public") {
    // Público: estado pendente oculto, sem link.
    await expect(card.getByTestId("datasheet-status")).toHaveCount(0);
  } else {
    await expect(card.getByTestId("datasheet-status")).toContainText("Documento em atualização");
  }
  await expect(card.getByRole("link", { name: /Ficha técnica/ })).toHaveCount(0);
  await expect(page.locator('a[href*="Tabelas-t"]')).toHaveCount(0);
});

test("10. sem rolagem horizontal em 320 px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - 320);
  expect(overflow).toBeLessThanOrEqual(0);
});

test("11. barra mobile não cobre o conteúdo", async ({ page }, info) => {
  test.skip(!isMobile(info.project.name), "barra só < 1024 px");
  const bar = page.getByTestId("mobile-action-bar");
  await expect(bar).toHaveAttribute("data-visible", "false"); // hero visível
  await page.locator("#diferenciais").scrollIntoViewIfNeeded();
  await expect(bar).toHaveAttribute("data-visible", "true");
  const barHeight = await bar.evaluate((el) => el.getBoundingClientRect().height);
  const reserved = await page.evaluate(() =>
    parseFloat(getComputedStyle(document.body).paddingBottom),
  );
  expect(reserved).toBeGreaterThanOrEqual(barHeight - 1);
  await page.locator("#cotacao").scrollIntoViewIfNeeded();
  await expect(bar).toHaveAttribute("data-visible", "false"); // formulário visível
  await page.locator("#contato").scrollIntoViewIfNeeded();
  await expect(bar).toHaveAttribute("data-visible", "false"); // rodapé visível
  await page.locator("#diferenciais").scrollIntoViewIfNeeded();
  await page.getByLabel(/^Nome/).focus();
  await expect(bar).toHaveAttribute("data-visible", "false"); // campo em edição
});

test("13. hierarquia de títulos: um único H1, sem saltos", async ({ page }) => {
  const levels = await page.$$eval("h1, h2, h3, h4, h5, h6", (els) =>
    els
      .filter((e) => (e as HTMLElement).offsetParent !== null || e.closest("details"))
      .map((e) => Number(e.tagName[1])),
  );
  expect(levels.filter((l) => l === 1)).toHaveLength(1);
  for (let i = 1; i < levels.length; i++)
    expect(levels[i]! - levels[i - 1]!).toBeLessThanOrEqual(1);
});

test('14. nenhum link com href="#" ou vazio', async ({ page }) => {
  await expect(page.locator('a[href="#"], a[href=""], a:not([href])')).toHaveCount(0);
});
