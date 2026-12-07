import { expect, test } from "@playwright/test";
import { brokenExpressions, viewports } from "./helpers/breaks";

/** Bloco 5 – Qualidade, certificações e ESG. Modo informado pela variável usada no build. */
const mode = process.env.NEXT_PUBLIC_SITE_MODE === "public" ? "public" : "demo";

test.describe("Bloco 5 – Qualidade e ESG", () => {
  test(`certificações na seção Qualidade (modo ${mode})`, async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#qualidade");
    await expect(section.getByRole("heading", { name: "ISO 9001", exact: true })).toBeVisible();
    await expect(section.getByRole("heading", { name: "IATF 16949", exact: true })).toBeVisible();
    if (mode === "public") {
      await expect(section.getByText(/NBR 55[89]0/)).toHaveCount(0);
      await expect(section.locator("[data-pending]")).toHaveCount(0);
      await expect(section).not.toContainText("pendente");
    } else {
      await expect(section.getByRole("heading", { name: "NBR 5580", exact: true })).toBeVisible();
      await expect(section.getByRole("heading", { name: "NBR 5590", exact: true })).toBeVisible();
      await expect(
        section.getByTestId("quality-certifications").locator("[data-pending]"),
      ).toHaveCount(2);
    }
  });

  test("ESG: documentos identificados, sem alegações ambientais", async ({ page }) => {
    await page.goto("/");
    const esg = page.locator("#esg");
    for (const group of ["Sustentabilidade", "Governança e compliance"]) {
      await expect(esg.getByText(group, { exact: true })).toBeVisible();
    }
    for (const link of await esg.getByRole("link").all()) {
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAccessibleName(/abre em nova aba/);
    }
    const canal = esg.getByTestId("document-canal-denuncias");
    await expect(canal).toContainText("Página externa (site atual)");
    await expect(canal).not.toContainText("PDF");
    await expect(esg).not.toContainText(/100\s?%|carbono zero|neutro em carbono/i);
    if (mode === "public") await expect(esg.locator("[data-pending]")).toHaveCount(0);
  });

  test("códigos, metadados e nomes não quebram", async ({ page, isMobile }) => {
    test.skip(isMobile, "tamanhos definidos no próprio teste");
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    for (const viewport of viewports) {
      await page.setViewportSize(viewport);
      const broken = await brokenExpressions(page, "#qualidade, #esg", [
        "ISO 9001",
        "IATF 16949",
        "NBR 5580",
        "NBR 5590",
        "Ano-base 2025",
        "Versão CO-01",
        "Salto (SP)",
        "desde 2012",
        "Grupo Arvedi",
        "Arquivo externo (site atual)",
        "Página externa (site atual)",
      ]);
      expect(broken, `${viewport.width}×${viewport.height}`).toEqual([]);
    }
  });
});
