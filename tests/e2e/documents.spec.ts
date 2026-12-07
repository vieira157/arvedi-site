import { expect, test } from "@playwright/test";
import { brokenExpressions, viewports } from "./helpers/breaks";

/** Bloco 6 – Central de documentos. Modo informado pela variável usada no build. */
const mode = process.env.NEXT_PUBLIC_SITE_MODE === "public" ? "public" : "demo";

test.describe("Bloco 6 – Central de documentos", () => {
  test("acordeão por teclado e links válidos", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#documentos");
    const summaries = section.locator("summary");
    await expect(summaries).toHaveCount(4);
    for (let i = 0; i < 4; i++) {
      await summaries.nth(i).focus();
      await page.keyboard.press("Enter");
      await expect(section.locator("details").nth(i)).toHaveAttribute("open", "");
    }
    for (const link of await section.locator("details a[target=_blank]").all()) {
      await expect(link).toHaveAttribute("href", /^https:\/\/arvedi\.com\.br\//);
      await expect(link).toHaveAttribute("rel", /noopener/);
      await expect(link).toHaveAccessibleName(/abre em nova aba/);
    }
    // Fichas técnicas antigas (404) nunca aparecem.
    await expect(page.locator('a[href*="Tabelas-t"]')).toHaveCount(0);
    await expect(page.locator('a[href="#"], a:not([href])')).toHaveCount(0);
  });

  test(`estados por modo (${mode})`, async ({ page }) => {
    await page.goto("/");
    const fichas = page.getByTestId("doc-category-Fichas técnicas");
    await expect(fichas.getByTestId("doc-category-count")).toHaveText("Em revisão");
    if (mode === "public") {
      await expect(page.locator("#documentos [data-pending]")).toHaveCount(0);
      await expect(page.locator("#documentos").getByTestId("document-status")).toHaveCount(0);
    } else {
      await expect(fichas.getByTestId("document-status")).toHaveCount(4);
    }
    const canal = page.locator("#documentos").getByTestId("document-canal-denuncias");
    await expect(canal).toContainText("Página externa (site atual)");
    await expect(canal).not.toContainText("PDF");
  });

  test("metadados e títulos não quebram", async ({ page, isMobile }) => {
    test.skip(isMobile, "tamanhos definidos no próprio teste");
    await page.goto("/");
    await page.evaluate(() => {
      document.querySelectorAll("#documentos details").forEach((d) => {
        (d as HTMLDetailsElement).open = true;
      });
      return document.fonts.ready;
    });
    for (const viewport of viewports) {
      await page.setViewportSize(viewport);
      const broken = await brokenExpressions(page, "#documentos", [
        "ISO 9001",
        "IATF 16949",
        "Ano-base 2025",
        "Versão CO-01",
        "Versão MAN-002 R4",
        "Arquivo externo (site atual)",
        "Página externa (site atual)",
        "Emissor: Arvedi Metalfer Brasil",
      ]);
      expect(broken, `${viewport.width}×${viewport.height}`).toEqual([]);
    }
  });
});
