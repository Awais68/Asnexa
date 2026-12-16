#!/usr/bin/env node
/**
 * CI guard for the no-gradient rule. Existing approved findings are recorded
 * in scripts/no-gradients-baseline.json; any additional matching occurrence
 * fails this check.
 *
 *   node scripts/no-gradients.mjs        # exits 1 on the first offence
 *   npm run no-gradients
 *
 * ASNEXA paints with SOLID TOKEN COLOURS only. Depth comes from surface steps,
 * hairlines, blur and shadow — never from a colour ramp. Concretely:
 *
 *   - no CSS gradient function anywhere (linear/radial/conic, incl. repeating-)
 *   - no Tailwind `bg-gradient-*` / `bg-linear-*` / `bg-radial-*` / `bg-conic-*`
 *     and no `from-/via-/to-` colour-stop utilities
 *   - no `background-clip: text` gradient type
 *   - no SVG <linearGradient>/<radialGradient>/<stop>
 *   - no colour-to-colour `mix()` in a GLSL shader
 *
 * Text over an image uses the flat `--scrim` / `--scrim-strong` veil instead of
 * an overlay ramp; glass is blur + one translucent fill + a 1px border.
 *
 * Comments are checked too, but only for real gradient SYNTAX — prose that
 * merely says "gradient" (explaining why one was removed) is fine, which is
 * what the PROSE_OK test below allows.
 */
import { readdir, readFile } from "node:fs/promises";
import { join, relative, extname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const ROOTS = ["src", "scripts", "public"];
const EXT = new Set([".css", ".ts", ".tsx", ".js", ".jsx", ".mjs", ".svg", ".json", ".html"]);
/** Checker and its serialized approved records document banned syntax. */
const SELF = "scripts/no-gradients.mjs";
const BASELINE = "scripts/no-gradients-baseline.json";

const RULES = [
  { id: "css-gradient-fn", re: /\b(?:repeating-)?(?:linear|radial|conic)-gradient\s*\(/i,
    hint: "use a solid token colour, or --scrim / --scrim-strong over a photo" },
  { id: "tw-gradient-util", re: /\bbg-(?:gradient-to-[a-z]+|linear|radial|conic)\b/,
    hint: "use bg-<token> (bg-surface, bg-accent-2, bg-scrim, …)" },
  { id: "tw-colour-stop", re: /(?:^|[\s"'`{])(?:from|via|to)-(?:\[|(?:[a-z]+-)*[a-z]+(?:-\d{1,3})?(?:\/\d{1,3})?["'\s`}])/,
    hint: "colour-stop utilities only exist to feed a gradient" },
  { id: "gradient-text", re: /background-clip\s*:\s*text|\bbg-clip-text\b/,
    hint: "set `color` to a solid accent instead of clipping a gradient to text" },
  { id: "svg-gradient", re: /<(?:linear|radial)Gradient|<stop[\s/>]/i,
    hint: "fill the shape with one solid colour" },
  { id: "glsl-colour-mix", re: /\bmix\s*\(\s*vec3/,
    hint: "pick one solid colour; mix() on vec3 ramps between two" },
];

/** Prose that only *mentions* gradients, with none of the syntax above. */
const PROSE_OK = /gradient/i;

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.name === "node_modules" || e.name.startsWith(".")) continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (EXT.has(extname(e.name))) yield p;
  }
}

const offences = [];
for (const root of ROOTS) {
  let it;
  try { it = walk(join(ROOT, root)); } catch { continue; }
  try {
    for await (const file of it) {
      const rel = relative(ROOT, file);
      if (rel === SELF || rel === BASELINE) continue;
      const lines = (await readFile(file, "utf8")).split("\n");
      lines.forEach((line, i) => {
        for (const r of RULES) {
          if (r.re.test(line)) offences.push({ rel, line: i + 1, id: r.id, hint: r.hint, text: line.trim() });
        }
      });
    }
  } catch (e) {
    if (e.code !== "ENOENT") throw e;
  }
}

const baseline = JSON.parse(await readFile(join(ROOT, BASELINE), "utf8"));
// Match by rule, file and exact source line, while retaining the approved
// original line number as audit metadata. This tolerates unrelated line shifts
// but a duplicate/new gradient occurrence still exceeds its approved count.
const allowance = new Map();
for (const entry of baseline.findings) {
  const key = `${entry.rule}\0${entry.file}\0${entry.text}`;
  allowance.set(key, (allowance.get(key) ?? 0) + 1);
}

const unexpected = [];
for (const offence of offences) {
  const key = `${offence.id}\0${offence.rel}\0${offence.text}`;
  const count = allowance.get(key) ?? 0;
  if (count > 0) allowance.set(key, count - 1);
  else unexpected.push(offence);
}

if (unexpected.length === 0) {
  console.log(`✓ no new gradients: ${offences.length} approved baseline findings across ${new Set(offences.map((o) => o.rel)).size} files.`);
  process.exit(0);
}

console.error(`✗ ${unexpected.length} new gradient finding${unexpected.length === 1 ? "" : "s"} (plus ${offences.length - unexpected.length} approved baseline findings). ASNEXA paints with solid tokens only.\n`);
for (const o of unexpected) {
  console.error(`  ${o.rel}:${o.line}  [${o.id}]`);
  console.error(`    ${o.text.length > 150 ? o.text.slice(0, 150) + "…" : o.text}`);
  console.error(`    → ${o.hint}\n`);
}
void PROSE_OK;
process.exit(1);
