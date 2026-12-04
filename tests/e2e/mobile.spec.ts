import { expect, test, type Page } from "@playwright/test";

/** Bloco 8 – Rodapé e experiência mobile. */

async function waitScrollEnd(page: Page) {
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        let last = -1;
        let stable = 0;
        const timer = setInterval(() => {
          if (scrollY === last) {
            if (++stable >= 4) {
              clearInterval(timer);
              resolve();
            }
          } else {
            stable = 0;
            last = scrollY;
          }
        }, 40);
      }),
  );
}

test.describe("Bloco 8 – Rodapé e experiência mobile", () => {
  for (const width of [412, 320]) {
    test(`${width} px: nenhum elemento focado fica sob a barra fixa (WCAG 2.4.11)`, async ({
      page,
      isMobile,
    }) => {
      test.skip(!isMobile, "barra fixa só abaixo de 1024 px");
      test.setTimeout(90_000);
      await page.setViewportSize({ width, height: width === 320 ? 568 : 915 });
      await page.goto("/");
      const problems: string[] = [];
      let barSeen = false;
      for (let i = 0; i < 120; i++) {
        await page.keyboard.press("Tab");
        await waitScrollEnd(page);
        const state = await page.evaluate(() => {
          const el = document.activeElement as HTMLElement | null;
          if (!el || el === document.body) return null;
          const bar = document.querySelector<HTMLElement>("[data-testid=mobile-action-bar]")!;
          const visible = bar.dataset.visible === "true";
          const r = el.getBoundingClientRect();
          return {
            label: (el.textContent || el.id).trim().slice(0, 40),
            visible,
            obscured: visible && r.bottom > bar.getBoundingClientRect().top,
            done: Boolean(el.closest("footer")) && el.textContent?.includes("Canal de denúncias"),
          };
        });
        if (!state) continue;
        barSeen ||= state.visible;
        if (state.obscured) problems.push(state.label);
        if (state.done) break;
      }
      expect(barSeen).toBe(true);
      expect(problems).toEqual([]);
    });
  }

  test("barra some sobre a cotação e o rodapé e não oferece WhatsApp", async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "barra fixa só abaixo de 1024 px");
    await page.goto("/");
    const bar = page.getByTestId("mobile-action-bar");
    await page.locator("#produtos").scrollIntoViewIfNeeded();
    await expect(bar).toHaveAttribute("data-visible", "true");
    await expect(bar.getByRole("link")).toHaveCount(1);
    await expect(bar.getByRole("link")).toHaveAttribute("href", "#cotacao");
    await page.locator("#cotacao").scrollIntoViewIfNeeded();
    await expect(bar).toHaveAttribute("data-visible", "false");
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect(bar).toHaveAttribute("data-visible", "false");
    await expect(page.locator("footer")).toBeInViewport();
  });

  test("rodapé: sem contatos inventados, links vazios ou crédito de agência", async ({ page }) => {
    await page.goto("/");
    const footer = page.locator("footer");
    await expect(footer.locator('a[href^="tel:"], a[href^="mailto:"]')).toHaveCount(0);
    await expect(footer.locator('a[href*="wa.me"], a[href*="linkedin"]')).toHaveCount(0);
    await expect(footer.locator('a[href=""], a[href="#"], a:not([href])')).toHaveCount(0);
    // Nenhum número de CNPJ (o demo pode citar a pendência, sem número).
    await expect(footer).not.toContainText(/CNPJ:?\s*\d|desenvolvido por|agência/i);
    await expect(footer).toContainText(`© ${new Date().getFullYear()} Arvedi Metalfer Brasil`);
  });

  test("rodapé em 320 px: navegação em duas colunas com alvos de 44 px", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "tamanho definido no próprio teste");
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto("/");
    const links = page.getByRole("navigation", { name: "Navegação do rodapé" }).getByRole("link");
    const boxes = await links.evaluateAll((els) =>
      els.map((el) => {
        const r = el.getBoundingClientRect();
        return { left: Math.round(r.left), right: r.right, height: r.height };
      }),
    );
    expect(new Set(boxes.map((b) => b.left)).size).toBe(2);
    for (const box of boxes) {
      expect(box.height).toBeGreaterThanOrEqual(44);
      expect(box.right).toBeLessThanOrEqual(320);
    }
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
