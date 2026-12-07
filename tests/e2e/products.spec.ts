import { expect, test, type Page } from "@playwright/test";

/**
 * Bloco 3 – Produtos. O modo vem da mesma variável usada no build:
 *   NEXT_PUBLIC_SITE_MODE=public npm run build && NEXT_PUBLIC_SITE_MODE=public npm run test:e2e
 */
const mode = process.env.NEXT_PUBLIC_SITE_MODE === "public" ? "public" : "demo";

const products = [
  { id: "tubos-trefilados-a-frio", value: "Tubos trefilados a frio" },
  { id: "tubos-soldados-erw", value: "Tubos soldados ERW" },
  { id: "tubos-caldeiras-trocadores", value: "Tubos para caldeiras e trocadores de calor" },
  { id: "pecas-tubulares-sob-desenho", value: "Peças tubulares sob desenho" },
];

async function fillContact(page: Page) {
  await page.getByLabel(/^Nome/).fill("Mariana Souza");
  await page.getByLabel(/^Empresa/).fill("Empresa Exemplo");
  await page.getByLabel(/^E-mail corporativo/).fill("compras@example.com");
  await page.getByLabel(/^Telefone ou WhatsApp/).fill("(11) 91234-5678");
  await page.getByLabel(/^Estado/).selectOption("SP");
}

test.describe("Bloco 3 – Produtos", () => {
  for (const product of products) {
    test(`"Cotar este produto" pré-preenche ${product.value}`, async ({ page }) => {
      await page.goto("/");
      await page
        .locator(`#produto-${product.id}`)
        .getByRole("link", { name: /Cotar este produto/ })
        .click();
      await expect(page.getByTestId("quote-step-title")).toBeFocused();
      await expect(page.getByTestId("quote-live")).toContainText(product.value);
      await expect(page.getByTestId("quote-preselection")).toContainText(product.value);
      await expect(page.locator("#cotacao")).toBeInViewport();
      await fillContact(page);
      await page.getByRole("button", { name: "Continuar para dados técnicos" }).click();
      await expect(page.getByLabel(/^Produto/)).toHaveValue(product.value);
    });
  }

  test("mobile: card focado pelo teclado fica inteiro na faixa", async ({ page, isMobile }) => {
    test.skip(!isMobile, "faixa horizontal só abaixo de 768 px");
    await page.goto("/");
    await page.evaluate(() => {
      const title = document.getElementById("produtos-titulo")!;
      title.tabIndex = -1;
      title.focus();
    });
    const seen = new Set<string>();
    for (let i = 0; i < 40 && seen.size < products.length; i++) {
      await page.keyboard.press("Tab");
      const card = page.locator("[data-product-card]:has(:focus)");
      if ((await card.count()) === 0) continue;
      const id = (await card.locator("article").getAttribute("id"))!;
      // espera a rolagem suave terminar
      await expect
        .poll(async () =>
          card.evaluate((el) => {
            const rail = el.closest("ul")!.getBoundingClientRect();
            const r = el.getBoundingClientRect();
            return r.left >= rail.left - 1 && r.right <= rail.right + 1;
          }),
        )
        .toBe(true);
      await expect(page.locator(":focus")).toBeInViewport({ ratio: 1 });
      seen.add(id);
    }
    expect(seen.size).toBe(products.length);
  });

  test("grade: 4 colunas a partir de 1280 px e 2 colunas em 1024 px", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "tamanhos definidos no próprio teste");
    const columns = () =>
      page
        .locator("[data-product-card]")
        .evaluateAll((cards) => new Set(cards.map((c) => c.getBoundingClientRect().left)).size);
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");
    expect(await columns()).toBe(4);
    await page.setViewportSize({ width: 1024, height: 768 });
    expect(await columns()).toBe(2);
  });

  test(`especificações e fichas no modo ${mode}`, async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#produtos");
    // Nenhuma página interna existe: nunca há link "Ver especificações".
    await expect(section.getByRole("link", { name: /Ver especificações/ })).toHaveCount(0);
    if (mode === "public") {
      await expect(section.getByText("Especificações em preparação")).toHaveCount(0);
      await expect(section.getByTestId("datasheet-status")).toHaveCount(0);
      await expect(section.locator("[data-pending]")).toHaveCount(0);
    } else {
      await expect(section.getByText("Especificações em preparação")).toHaveCount(4);
      await expect(section.getByTestId("datasheet-status")).toHaveCount(4);
    }
  });
});
