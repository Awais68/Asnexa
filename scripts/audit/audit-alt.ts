#!/usr/bin/env npx tsx
/**
 * Alt-text audit: finds <img> elements with missing or generic alt attributes.
 *
 * Scans .tsx and .ts files in src/ for <img, Image, or media objects with alt.
 * Reports missing alt, empty alt="", and generic patterns like "image", "photo",
 * "screenshot", "placeholder".
 *
 * Usage:
 *   npx tsx scripts/audit/audit-alt.ts
 *
 * Outputs CSV to stdout.
 */

import { readdirSync, readFileSync, statSync } from "fs";
import { join, relative } from "path";

const SRC = "src";
const GENERIC = /^(image|photo|screenshot|placeholder|alt|icon|logo|img|picture|banner|thumbnail)$/i;

type Finding = { file: string; line: number; issue: string; context: string };
const findings: Finding[] = [];

function walk(dir: string): string[] {
  const files: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      if (entry === "node_modules" || entry === ".next") continue;
      files.push(...walk(full));
    } else if (/\.(tsx?|jsx?)$/.test(entry)) {
      files.push(full);
    }
  }
  return files;
}

for (const file of walk(SRC)) {
  const content = readFileSync(file, "utf-8");
  const lines = content.split("\n");
  const relFile = relative(".", file);

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const lineNo = i + 1;

    // Match <img or <Image tags
    if (/<(?:img|Image)\b/i.test(line)) {
      // Check for alt attribute
      const altMatch = line.match(/alt\s*=\s*(?:"([^"]*)"|{`([^`]*)`}|{'([^']*)'})/)
        ?? line.match(/alt\s*=\s*"([^"]*)"/);

      if (!altMatch) {
        // alt might be on the next line
        const nextLine = lines[i + 1] || "";
        const nextAlt = nextLine.match(/alt\s*=\s*(?:"([^"]*)"|{`([^`]*)`}|{'([^']*)'})/)
          ?? nextLine.match(/alt\s*=\s*"([^"]*)"/);
        if (!nextAlt) {
          findings.push({ file: relFile, line: lineNo, issue: "missing alt", context: line.trim().slice(0, 100) });
        } else {
          const val = (nextAlt[1] ?? nextAlt[2] ?? nextAlt[3] ?? "").trim();
          if (GENERIC.test(val)) {
            findings.push({ file: relFile, line: lineNo + 1, issue: `generic alt: "${val}"`, context: nextLine.trim().slice(0, 100) });
          }
        }
      } else {
        const val = (altMatch[1] ?? altMatch[2] ?? altMatch[3] ?? "").trim();
        if (GENERIC.test(val)) {
          findings.push({ file: relFile, line: lineNo, issue: `generic alt: "${val}"`, context: line.trim().slice(0, 100) });
        }
      }
    }

    // Match media objects with alt: ""
    if (/alt:\s*""/.test(line)) {
      findings.push({ file: relFile, line: lineNo, issue: "empty alt in media object", context: line.trim().slice(0, 100) });
    }
  }
}

// Print CSV
const esc = (v: string) => {
  return v.includes(",") || v.includes('"') || v.includes("\n") ? `"${v.replace(/"/g, '""')}"` : v;
};

console.log("file,line,issue,context");
for (const f of findings) {
  console.log([esc(f.file), f.line, esc(f.issue), esc(f.context)].join(","));
}

console.error(`\n--- Summary ---`);
console.error(`Total findings: ${findings.length}`);
console.error(`Missing alt: ${findings.filter((f) => f.issue === "missing alt").length}`);
console.error(`Generic alt: ${findings.filter((f) => f.issue.startsWith("generic")).length}`);
console.error(`Empty alt in media: ${findings.filter((f) => f.issue.includes("empty")).length}`);
