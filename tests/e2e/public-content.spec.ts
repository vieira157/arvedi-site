import { expect, test } from "@playwright/test";

/**
 * Bloco 9 – Varreduras finais. No modo público, nada pendente aparece na tela nem vai para o
 * JavaScript enviado ao navegador; sem CSS, nenhum texto de elementos vizinhos se junta.
 */
const mode = process.env.NEXT_PUBLIC_SITE_MODE === "public" ? "public" : "demo";

test("público: nenhum conteúdo pendente na tela nem no JavaScript", async ({ page }) => {
  test.skip(mode !== "public", "varredura do modo público");
  await page.goto("/");
  const text = await page.locator("body").innerText();
  for (const pending of [
    /pendente/i,
    /\[Demo\]/,
    /CONTEÚDO PENDENTE/,
    /FOTOGRAFIA REAL/,
    /a definir/i,
    /NBR 55[89]0/,
  ]) {
    expect(text).not.toMatch(pending);
  }
  await expect(page.locator("[data-pending], [data-placeholder]")).toHaveCount(0);
  const scripts = await page
    .locator("script[src]")
    .evaluateAll((els) => els.map((el) => (el as HTMLScriptElement).src));
  for (const src of scripts) {
    const body = await (await page.request.get(src)).text();
    for (const data of ["DIN 2393", "ASTM A513", "Cardans", "site atual, página do produto"]) {
      expect(body, `${data} em ${src}`).not.toContain(data);
    }
  }
});

test("sem CSS: textos de elementos vizinhos não se juntam", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() =>
    document.querySelectorAll('link[rel="stylesheet"], style').forEach((el) => el.remove()),
  );
  const text = await page.locator("body").innerText();
  for (const glued of [
    "cotaçãoConhecer",
    "t/anode",
    "9001Sistema",
    "16949Sistema",
    "AcessarCanal",
    "técnicas0",
  ]) {
    expect(text).not.toContain(glued);
  }
});

test("skip link é o primeiro foco e leva ao conteúdo principal", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Pular para o conteúdo" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page.locator("main#conteudo")).toBeFocused();
});
