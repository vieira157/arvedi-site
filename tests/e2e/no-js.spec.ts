import { expect, test } from "@playwright/test";

test.use({ javaScriptEnabled: false });

test("12. informações essenciais sem JavaScript", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Tubos de aço trefilados a frio e soldados ERW",
  );
  await expect(page.getByTestId("capacity-total")).toContainText("90 mil t/ano");
  await expect(page.getByTestId("capacity-total")).toContainText("Capacidade produtiva total");
  for (const name of [
    "Tubos trefilados a frio",
    "Tubos soldados ERW",
    "Tubos para caldeiras e trocadores de calor",
    "Peças tubulares sob desenho",
  ]) {
    await expect(page.locator("#produtos").getByRole("heading", { level: 3, name })).toBeAttached();
  }
  await expect(page.getByText("ISO 9001").first()).toBeVisible();
  await expect(page.locator("#cotacao")).toBeAttached();
  await page.getByTestId("hero-cta").click();
  await expect(page).toHaveURL(/#cotacao$/);
});
