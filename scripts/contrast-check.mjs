#!/usr/bin/env node
/**
 * WCAG contrast gate for the design system's colour tokens.
 *
 *   node scripts/contrast-check.mjs
 *
 * Reads the `:root` (light) and `[data-theme="dark"]` token blocks straight out
 * of src/app/globals.css — so it checks the values the site actually ships,
 * not a copy of them — and asserts every type-on-surface pair in BOTH themes
 * against WCAG 2.1 AA:
 *
 *   4.5:1  body-sized text
 *   3.0:1  large text (>= 24px, or 18.66px bold) and UI component boundaries
 *
 * Exits non-zero on any failure, so it can gate a commit or CI run. Add a pair
 * here whenever a component starts painting type on a new surface.
 */
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const css = await readFile(`${root}src/app/globals.css`, "utf8");

/** Pulls `--name: value;` declarations out of one rule block. */
function tokens(selector) {
  const i = css.indexOf(selector);
  if (i < 0) throw new Error(`token block not found: ${selector}`);
  const block = css.slice(css.indexOf("{", i) + 1, css.indexOf("}", i));
  const out = {};
  for (const [, k, v] of block.matchAll(/--([\w-]+):\s*([^;]+);/g)) out[k] = v.trim();
  return out;
}

/** The darkest the photo wash is guaranteed to make an image. Not a shipped
 *  token: a floor the `on-photo` pair is checked against. */
const PHOTO_FLOOR = "#4a4458";

/**
 * Composite `rgb(r g b / a)` over pure white and return an opaque hex.
 *
 * This is the WORST case for a scrim: a photograph can be any luminance, and
 * the brightest it can be is white, so compositing the veil over white gives
 * the lightest background the hero's type will ever sit on. Checking
 * `--on-photo` against that is what proves the hero clears AA over *any*
 * photo rather than over the ones that happen to be in the manifest today.
 */
function overWhite(value) {
  const m = /^rgb\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\/\s*([\d.]+)\s*\)$/.exec(value.trim());
  if (!m) throw new Error(`not an rgb()/alpha colour: ${value}`);
  const [, r, g, b, a] = m.map(Number);
  const mix = (c) => Math.round(c * a + 255 * (1 - a));
  return "#" + [mix(r), mix(g), mix(b)].map((c) => c.toString(16).padStart(2, "0")).join("");
}

const themes = {
  light: tokens(":root,\n[data-theme=\"light\"],\n.theme-light {"),
  dark: tokens("[data-theme=\"dark\"],\n.theme-dark {"),
};

const hex = (s) => {
  const m = /^#([0-9a-f]{6})$/i.exec(s.trim());
  if (!m) throw new Error(`not an opaque hex colour: ${s}`);
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

/** Relative luminance, WCAG 2.1 §relativeluminancedef. */
const lum = (rgb) => {
  const [r, g, b] = rgb.map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const ratio = (a, b) => {
  const [x, y] = [lum(hex(a)), lum(hex(b))].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

/** [foreground token, background token, minimum, what it is used for] */
const pairs = [
  ["text", "bg", 4.5, "body copy on the page"],
  ["text", "surface", 4.5, "body copy on a raised band"],
  ["text", "panel", 4.5, "body copy on an opaque panel"],
  ["muted", "bg", 4.5, "secondary copy on the page"],
  ["muted", "surface", 4.5, "secondary copy on a raised band"],
  ["muted", "panel", 4.5, "secondary copy on an opaque panel"],
  ["faint", "bg", 4.5, "captions and metadata on the page"],
  ["faint", "surface", 4.5, "captions on a raised band"],
  ["faint", "panel", 4.5, "captions on an opaque panel"],
  ["accent", "bg", 4.5, "mono labels, figures and icons on the page"],
  ["accent", "surface", 4.5, "mono labels on a raised band"],
  ["accent", "panel", 4.5, "mono labels on an opaque panel"],
  ["accent-soft", "bg", 4.5, "eyebrows and inline accent text"],
  ["accent-soft", "surface", 4.5, "eyebrows on a raised band"],
  ["accent-soft", "panel", 4.5, "eyebrows on an opaque panel"],
  ["accent-2-text", "bg", 4.5, "accent text on the page"],
  ["accent-2-text", "surface", 4.5, "accent text on a raised band"],
  ["accent-2-text", "panel", 4.5, "accent text on an opaque panel"],
  ["accent-2", "bg", 3.0, "accent rules and focus outlines (non-text)"],
  ["danger", "surface", 4.5, "form validation message on an input panel"],
  ["danger", "panel", 4.5, "form validation message on an opaque panel"],
  // Type over a photograph. The wash darkens the image in both themes, so the
  // worst realistic background is the lighter end of that wash.
  ["on-photo", "photo-floor", 4.5, "a tile title or caption sitting on a photo"],
  ["notice", "bg", 4.5, "\"simulation / sample data\" notice on the page"],
  ["notice", "panel", 4.5, "\"sample source\" step inside a demo panel"],
  // Both accent fills, because a button label can sit on either. They do NOT
  // share a foreground: the dark theme's `--accent` is a bright cyan that only
  // near-black type can clear, so the first fill has its own `--on-accent-1`.
  ["on-accent-1", "accent", 4.5, "button label on the accent fill"],
  ["on-accent", "accent-2", 4.5, "button label on the second accent fill"],
  // Photos: a flat scrim over an image of unknown luminance, so each veil is
  // checked against its own worst case — the veil composited over white.
  //
  // THE RULE the two thresholds encode: `--scrim` is the DECORATIVE veil and
  // carries no type, so it only has to clear the 3:1 non-text minimum; any
  // text over a photograph sits on `--scrim-strong`, which is held to 4.5:1.
  // If you ever put copy on `bg-scrim`, move it to `bg-scrim-strong` instead
  // of relaxing this line.
  ["on-photo", "scrim-over-white", 3.0, "icons/graphics on the decorative veil, over the brightest possible photo"],
  ["on-photo", "scrim-strong-over-white", 4.5, "hero copy on the strong scrim, over the brightest possible photo"],
];

let failed = 0;
for (const [theme, t] of Object.entries(themes)) {
  console.log(`\n${theme.toUpperCase()}`);
  for (const [fg, bg, min, use] of pairs) {
    const resolved =
      bg === "photo-floor"
        ? PHOTO_FLOOR
        : bg === "scrim-over-white"
          ? overWhite(t["scrim"])
          : bg === "scrim-strong-over-white"
            ? overWhite(t["scrim-strong"])
            : t[bg];
    const r = ratio(t[fg], resolved);
    const ok = r >= min;
    if (!ok) failed++;
    console.log(
      `  ${ok ? "pass" : "FAIL"}  ${r.toFixed(2).padStart(5)}:1  (min ${min.toFixed(1)})  ` +
        `--${fg} on --${bg}  — ${use}`,
    );
  }
}

console.log(
  failed
    ? `\n${failed} pair(s) below WCAG AA. Adjust the token values in src/app/globals.css.`
    : "\nAll token pairs meet WCAG AA in both themes.",
);
process.exit(failed ? 1 : 0);
