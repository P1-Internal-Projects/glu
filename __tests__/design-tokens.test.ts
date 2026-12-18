import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { colors, palette } from "../design-system/tokens";
import { THEMES } from "../components/theme-switcher";

const css = (file: string) => readFileSync(join(__dirname, "..", "design-system", file), "utf8");
const kebab = (name: string) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

/** The declarations inside the first block whose selector matches. */
function block(source: string, selector: string): Record<string, string> {
  const start = source.indexOf(`${selector} {`);
  if (start < 0) throw new Error(`No ${selector} block`);
  const body = source.slice(source.indexOf("{", start) + 1, source.indexOf("}", start));
  return Object.fromEntries(
    [...body.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(([, k, v]) => [k, v.trim().toLowerCase()]),
  );
}

describe("design tokens", () => {
  it("point every colour at its --glu-* variable", () => {
    for (const name of Object.keys(palette) as (keyof typeof palette)[]) {
      expect(colors[name]).toBe(`var(--glu-${kebab(name)})`);
    }
  });

  it("declare the palette at :root with the same values tokens.ts documents", () => {
    const root = block(css("globals.css"), ":root");
    for (const [name, hex] of Object.entries(palette)) {
      expect(root[`--glu-${kebab(name)}`], name).toBe(hex.toLowerCase());
    }
  });

  it("only override variables that exist, in themes the switcher offers", () => {
    const root = block(css("globals.css"), ":root");
    const themes = css("themes.css");
    const declared = [...themes.matchAll(/:root\[data-theme="([\w-]+)"\]/g)].map((m) => m[1]);
    expect(declared.sort()).toEqual(THEMES.map((t) => t.id).filter(Boolean).sort());
    for (const id of declared) {
      for (const key of Object.keys(block(themes, `:root[data-theme="${id}"]`))) {
        if (key.startsWith("--glu-")) expect(root, `${id} overrides ${key}`).toHaveProperty(key);
      }
    }
  });
});
