import { expect, test } from "@playwright/test";
import { brokenExpressions, viewports } from "./helpers/breaks";

/** Bloco 4 – Aplicações e diferenciais. Modo informado pela variável usada no build. */
const mode = process.env.NEXT_PUBLIC_SITE_MODE === "public" ? "public" : "demo";

const applications = [
  "Automotivo e motopeças",
  "Cilindros hidráulicos e óleo-dinâmica",
  "Máquinas e implementos agrícolas",
  "Sucroenergético, caldeiras e trocadores de calor",
  "Estrutural, andaimes e roletes",
];

const productNames = [
  "Tubos trefilados a frio",
  "Tubos soldados ERW",
  "Tubos para caldeiras",
  "Peças tubulares sob desenho",
];

test.describe("Bloco 4 – Aplicações e diferenciais", () => {
  for (const [index, name] of applications.entries()) {
    test(`"Cotar para esta aplicação" pré-preenche ${name}`, async ({ page }) => {
      await page.goto("/");
      await page
        .locator("#aplicacoes article")
        .nth(index)
        .getByRole("link", { name: /Cotar para esta aplicação/ })
        .click();
      await expect(page.getByTestId("quote-step-title")).toBeFocused();
      await expect(page.getByTestId("quote-live")).toContainText(name);
      await expect(page.getByTestId("quote-preselection")).toContainText(name);
    });
  }

  test("aplicações não recomendam produto nem associam certificação", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#aplicacoes");
    for (const product of productNames) await expect(section).not.toContainText(product);
    await expect(section).not.toContainText(/ISO 9001|IATF 16949|NBR 55[89]0/);
    if (mode === "public") {
      await expect(section.locator("[data-pending]")).toHaveCount(0);
      await expect(section).not.toContainText("[Demo]");
    } else {
      await expect(section.getByText(/nenhum produto é recomendado automaticamente/)).toBeVisible();
    }
  });

  test("diferenciais sem promessas genéricas", async ({ page }) => {
    await page.goto("/");
    const text = await page.locator("main").innerText();
    for (const claim of [
      /excelência/i,
      /incomparável/i,
      /inovação em cada detalhe/i,
      /líder (do|de) mercado/i,
      /melhor qualidade/i,
      /100\s?% renovável/i,
    ]) {
      expect(text).not.toMatch(claim);
    }
    await expect(page.locator("#diferenciais li")).toHaveCount(6);
  });

  test("números, certificações e nomes não quebram", async ({ page, isMobile }) => {
    test.skip(isMobile, "tamanhos definidos no próprio teste");
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    for (const viewport of viewports) {
      await page.setViewportSize(viewport);
      const broken = await brokenExpressions(page, "#aplicacoes, #diferenciais", [
        "90 mil t/ano",
        "30 mil t/ano",
        "60 mil t/ano",
        "ISO 9001",
        "IATF 16949",
        "Salto (SP)",
        "desde 2012",
        "Grupo Arvedi",
        "óleo-dinâmica",
      ]);
      expect(broken, `${viewport.width}×${viewport.height}`).toEqual([]);
    }
  });
});
