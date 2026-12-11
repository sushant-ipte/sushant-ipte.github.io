import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { themeIds } from "../data/themes.ts";

/**
 * Reads the real stylesheet and checks WCAG AA text contrast (4.5:1) for every
 * style, so a token tweak that hurts legibility fails CI.
 */
const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");

function tokens(selector: string): Record<string, string> {
  const start = css.indexOf(selector);
  assert.ok(start >= 0, `no block for ${selector}`);
  const body = css.slice(css.indexOf("{", start) + 1, css.indexOf("}", start));
  const out: Record<string, string> = {};
  for (const m of body.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})\s*;/gi)) out[m[1]] = m[2];
  return out;
}

const base = tokens(":root,\n[data-theme] {");

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

test("contrast helper matches known values", () => {
  assert.equal(Math.round(contrast("#000000", "#ffffff")), 21);
  assert.equal(contrast("#777777", "#777777"), 1);
});

const pairs: [string, string][] = [
  ["ink", "paper"],
  ["muted", "paper"],
  ["accent", "paper"],
  ["ink", "paper-raised"],
  ["muted", "paper-raised"],
  ["on-accent", "accent"],
];

for (const id of themeIds) {
  test(`${id}: text meets WCAG AA`, () => {
    const t = id === "paper" ? base : { ...base, ...tokens(`[data-theme="${id}"] {`) };
    for (const [fg, bg] of pairs) {
      const ratio = contrast(t[fg], t[bg]);
      assert.ok(ratio >= 4.5, `${id}: --${fg} on --${bg} is ${ratio.toFixed(2)}:1`);
    }
  });
}
