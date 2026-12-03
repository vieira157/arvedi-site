import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

/** Nenhum valor HEX fora de src/styles/tokens.css (requisito: tokens centralizados). */
function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

describe("design tokens", () => {
  it("não há cores HEX fora de tokens.css", () => {
    const offenders = walk("src")
      .filter((f) => /\.(tsx?|css)$/.test(f) && !f.endsWith("tokens.css"))
      .filter((f) =>
        /#[0-9a-fA-F]{3,8}\b(?![-\w])/.test(
          readFileSync(f, "utf8")
            .replace(/href=["'`]#[^"'`]*["'`]/g, "")
            .replace(/["'`]#[a-z-]+/g, ""),
        ),
      );
    expect(offenders).toEqual([]);
  });

  it("o amarelo de ação não é usado em estados de erro", () => {
    const tokens = readFileSync("src/styles/tokens.css", "utf8");
    expect(tokens).toMatch(/--color-feedback-error: var\(--primitive-red-700\)/);
    const offenders = walk("src")
      .filter((f) => /\.(tsx?|css)$/.test(f))
      .filter((f) =>
        /(error|erro|invalid|destrutiv)[^\n]{0,80}color-action-primary/i.test(
          readFileSync(f, "utf8"),
        ),
      );
    expect(offenders).toEqual([]);
  });
});
