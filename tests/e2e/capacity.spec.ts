import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/**
 * Bloco 2 – capacidade e credibilidade, no navegador real.
 * O modo do build é informado pela mesma variável usada no build:
 *   NEXT_PUBLIC_SITE_MODE=public npm run build && NEXT_PUBLIC_SITE_MODE=public npm run test:e2e
 */
const mode = process.env.NEXT_PUBLIC_SITE_MODE === "public" ? "public" : "demo";

const viewports = [
  { width: 1440, height: 900 },
  { width: 1280, height: 800 },
  { width: 768, height: 1024 },
  { width: 720, height: 450 }, // 1440 com zoom de 200%
  { width: 640, height: 400 }, // 1280 com zoom de 200%
  { width: 390, height: 844 },
  { width: 360, height: 740 },
  { width: 320, height: 568 },
];

const protectedExpressions = [
  "90 mil t/ano",
  "30 mil t/ano",
  "60 mil t/ano",
  "Salto (SP)",
  "desde 2012",
  "Grupo Arvedi",
];

/** Para cada ocorrência das expressões no hero e na seção, conta as linhas que ela ocupa na tela. */
async function brokenExpressions(page: Page) {
  return page.evaluate((expressions) => {
    const broken: string[] = [];
    for (const selector of ["#inicio", "#sobre"]) {
      const root = document.querySelector(selector)!;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      const nodes: [Text, number][] = [];
      let text = "";
      while (walker.nextNode()) {
        const node = walker.currentNode as Text;
        nodes.push([node, text.length]);
        text += node.data;
      }
      const normalized = text.replace(/\u00a0/g, " ");
      const locate = (index: number): [Text, number] => {
        for (let j = nodes.length - 1; j >= 0; j--) {
          const [node, offset] = nodes[j]!;
          if (offset <= index) return [node, index - offset];
        }
        throw new Error("posição fora do texto");
      };
      for (const expression of expressions) {
        let i = -1;
        while ((i = normalized.indexOf(expression, i + 1)) >= 0) {
          const [startNode, startOffset] = locate(i);
          const [endNode, endOffset] = locate(i + expression.length - 1);
          const range = document.createRange();
          range.setStart(startNode, startOffset);
          range.setEnd(endNode, endOffset + 1);
          // Retângulos que se sobrepõem verticalmente estão na mesma linha
          // (tamanhos de fonte diferentes na mesma linha não contam como quebra).
          const rects = [...range.getClientRects()]
            .filter((r) => r.width > 0)
            .sort((a, b) => a.top - b.top);
          let lines = 0;
          let lineBottom = -Infinity;
          for (const r of rects) {
            if (r.top >= lineBottom - 1) {
              lines++;
              lineBottom = r.bottom;
            } else lineBottom = Math.max(lineBottom, r.bottom);
          }
          if (lines > 1) broken.push(`${selector}: "${expression}" em ${lines} linhas`);
        }
      }
    }
    return broken;
  }, protectedExpressions);
}

test.describe("Bloco 2 – capacidade e credibilidade", () => {
  test.skip(({ isMobile }) => isMobile, "tamanhos definidos no próprio teste");

  test("número e unidade, origem e ano nunca quebram; sem rolagem horizontal", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    for (const viewport of viewports) {
      await page.setViewportSize(viewport);
      const broken = await brokenExpressions(page);
      expect(broken, `${viewport.width}×${viewport.height}`).toEqual([]);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(overflow, `${viewport.width}×${viewport.height}`).toBe(false);
    }
  });

  test("colchete decorativo só a partir de 768 px", async ({ page }) => {
    await page.goto("/");
    const bracket = page.getByTestId("capacity-breakdown");
    const pseudo = () =>
      bracket.evaluate((el) => ({
        before: getComputedStyle(el, "::before").content,
        after: getComputedStyle(el, "::after").content,
      }));
    for (const width of [390, 320]) {
      await page.setViewportSize({ width, height: 800 });
      expect(await pseudo(), `${width} px`).toEqual({ before: "none", after: "none" });
    }
    await page.setViewportSize({ width: 768, height: 1024 });
    expect((await pseudo()).before).not.toBe("none");
  });

  test("leitura sem CSS: frases contínuas, ordem lógica e relação com o total", async ({
    page,
  }) => {
    await page.goto("/");
    await page.evaluate(() => {
      document.querySelectorAll('link[rel="stylesheet"], style').forEach((el) => el.remove());
    });
    const text = (await page.locator("#sobre").innerText()).replace(/\u00a0/g, " ");
    expect(text).not.toMatch(/t\/anode|9001Sistema|16949Sistema|produtoEscopo/);
    expect(text).toContain("30 mil t/ano de tubos trefilados");
    expect(text).toContain("60 mil t/ano de tubos soldados");
    expect(text).toContain(
      "Capacidade produtiva total de 90 mil t/ano na planta de Salto (SP), sendo 30 mil t/ano de tubos trefilados e 60 mil t/ano de tubos soldados.",
    );
    const order = [
      "90 mil t/ano",
      "Capacidade produtiva total",
      "Por linha de produto",
      "sendo 30 mil",
      "desde 2012",
      "Certificações",
      "ISO 9001",
      "IATF 16949",
    ].map((t) => text.indexOf(t));
    expect(order.every((pos) => pos >= 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });

  test(`certificações no modo ${mode}`, async ({ page }) => {
    await page.goto("/");
    const list = page.getByTestId("credibility-certifications");
    await expect(list.getByText("ISO 9001", { exact: true })).toBeVisible();
    await expect(list.getByText("IATF 16949", { exact: true })).toBeVisible();
    if (mode === "public") {
      await expect(list.getByRole("listitem")).toHaveCount(2);
      await expect(list.getByText(/NBR 55[89]0/)).toHaveCount(0);
      await expect(list.getByText("Escopo pendente de validação")).toHaveCount(0);
    } else {
      await expect(list.getByRole("listitem")).toHaveCount(4);
      for (const name of ["NBR 5580", "NBR 5590"]) {
        const item = list.getByRole("listitem").filter({ hasText: name });
        await expect(item.getByText("Escopo pendente de validação")).toBeVisible();
      }
    }
  });

  test("axe WCAG 2.2 AA na seção em todos os tamanhos", async ({ page }) => {
    await page.goto("/");
    for (const viewport of viewports) {
      await page.setViewportSize(viewport);
      const results = await new AxeBuilder({ page })
        .include("#sobre")
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(
        results.violations.map((v) => `${v.id}: ${v.nodes.length}`),
        `${viewport.width}×${viewport.height}`,
      ).toEqual([]);
    }
  });
});
