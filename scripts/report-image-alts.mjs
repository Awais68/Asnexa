#!/usr/bin/env node
/** Inventory JSX <Image> and <img> alt text, including dynamic alt sources. */
import ts from "typescript";
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";

const root = resolve("src");
const output = resolve("docs/audit/image-alt-audit.md");
const files = [];
function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) walk(path);
    else if (/\.[jt]sx?$/.test(entry.name)) files.push(path);
  }
}
walk(root);

const rows = [];
for (const file of files) {
  const source = readFileSync(file, "utf8");
  const kind = file.endsWith(".tsx") || file.endsWith(".jsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const sf = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, kind);
  function visit(node) {
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      const tag = node.tagName.getText(sf);
      if (tag === "Image" || tag === "img") {
        const alt = node.attributes.properties.find((p) => ts.isJsxAttribute(p) && p.name.getText(sf) === "alt");
        let value = "MISSING";
        let classification = "Needs fix: no alt attribute";
        if (alt?.initializer && ts.isStringLiteral(alt.initializer)) {
          value = alt.initializer.text === "" ? 'alt=""' : alt.initializer.text;
          classification = alt.initializer.text === ""
            ? "Declared decorative; confirm image adds no information"
            : "Descriptive text; review accuracy against rendered image";
        } else if (alt?.initializer) {
          value = `{${alt.initializer.getText(sf)}}`;
          classification = "Dynamic alt; verify the backing content is specific and non-empty";
        }
        const { line } = sf.getLineAndCharacterOfPosition(node.getStart(sf));
        rows.push({ file: relative(resolve("."), file), line: line + 1, tag, value, classification });
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(sf);
}
rows.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line);
const missing = rows.filter((r) => r.value === "MISSING");
const decorative = rows.filter((r) => r.classification.includes("Declared decorative"));
const dynamic = rows.filter((r) => r.classification.includes("Dynamic alt"));
const ambiguous = [...missing, ...dynamic];
const lines = [
  "# JSX Image Alt Inventory",
  "",
  `Generated from \`src/\` on ${new Date().toISOString().slice(0, 10)} using the TypeScript JSX parser. ${rows.length} \`<Image>\` / \`<img>\` usages found.`,
  "",
  `- Missing alt attributes: **${missing.length}**${missing.length ? ` (${missing.map((r) => `\`${r.file}:${r.line}\``).join(", ")})` : ""}`,
  "- Explicitly decorative (`alt=\"\"`): **" + decorative.length + "**; check only if surrounding content does not convey the same information.",
  `- Dynamic alt values requiring content review: **${dynamic.length}**; missing alt attributes: **${missing.length}**.`,
  "- Decorative images use `alt=\"\"` so screen readers skip them; this is correct only when nearby text already conveys any relevant information.",
  "",
  "## Ambiguous or dynamic entries",
  "",
  ...(ambiguous.length ? ambiguous.map((r) => "- `" + r.file + ":" + r.line + "`: " + r.tag + ", " + r.value + "; " + r.classification + ".") : ["None found."]),
  "",
  "## Complete JSX image list",
  "",
  "| Source | Tag | Alt value | Audit note |",
  "|---|---|---|---|",
  ...rows.map((r) => `| \`${r.file}:${r.line}\` | \`<${r.tag}>\` | ${r.value.replaceAll("|", "\\|")} | ${r.classification} |`),
  "",
];
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, lines.join("\n"));
console.log(`Wrote ${output} (${rows.length} images, ${missing.length} missing alt, ${ambiguous.length} ambiguous/dynamic).`);
