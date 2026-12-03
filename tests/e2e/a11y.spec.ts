import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

test("axe: home sem violações WCAG A/AA", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).withTags(tags).analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
});

test("axe: formulário com erros", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Continuar para dados técnicos" }).click();
  const results = await new AxeBuilder({ page }).include("#cotacao").withTags(tags).analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
});

test("axe: menu mobile aberto", async ({ page }, info) => {
  test.skip(info.project.name !== "mobile");
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  const results = await new AxeBuilder({ page }).withTags(tags).analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
});

test("redução de movimento: página completa e funcional", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const behavior = await page.evaluate(
    () => getComputedStyle(document.documentElement).scrollBehavior,
  );
  expect(behavior).toBe("auto");
  await page.getByTestId("hero-cta").click();
  await expect(page.locator("#cotacao")).toBeInViewport();
});

test("zoom 200% (viewport 640 px equivalente) sem rolagem horizontal", async ({ page }) => {
  await page.setViewportSize({ width: 640, height: 450 });
  await page.goto("/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(640);
});
