import type { Page } from "@playwright/test";

/**
 * Para cada ocorrência visível das expressões dentro de `selector`, conta quantas linhas ela
 * ocupa na tela. Retorna as que quebraram. Espaços não separáveis contam como espaço.
 */
export async function brokenExpressions(
  page: Page,
  selector: string,
  expressions: string[],
): Promise<string[]> {
  return page.evaluate(
    ({ selector, expressions }) => {
      const broken: string[] = [];
      for (const root of document.querySelectorAll(selector)) {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
          acceptNode: (node) => {
            const el = node.parentElement;
            if (!el || el.closest(".sr-only")) return NodeFilter.FILTER_REJECT;
            return el.getClientRects().length > 0
              ? NodeFilter.FILTER_ACCEPT
              : NodeFilter.FILTER_REJECT;
          },
        });
        const nodes: [Text, number][] = [];
        let text = "";
        while (walker.nextNode()) {
          const node = walker.currentNode as Text;
          nodes.push([node, text.length]);
          text += node.data;
        }
        const normalized = text.replace(/ /g, " ");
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
            if (lines > 1) broken.push(`${expression} (${lines} linhas)`);
          }
        }
      }
      return broken;
    },
    { selector, expressions },
  );
}

export const viewports = [
  { width: 1440, height: 900 },
  { width: 1280, height: 800 },
  { width: 1024, height: 768 },
  { width: 768, height: 1024 },
  { width: 640, height: 400 }, // 1280 com zoom de 200%
  { width: 390, height: 844 },
  { width: 375, height: 667 },
  { width: 320, height: 568 },
];
