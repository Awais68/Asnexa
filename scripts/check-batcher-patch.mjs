// Fails the Cloudflare build if Next's ResponseCache batchers in the bundled
// worker can still join a pending render created by another request.
//
// patches/next+*.patch gives every batch() call a unique key. A Next or
// OpenNext upgrade can drop the patch (patch-package fails, the file moves,
// or the bundler pulls in an unpatched runtime) and nothing else would notice
// until production starts hanging. See README "Cloudflare: Next.js batcher patch".
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOTS = [".open-next/server-functions", ".open-next/middleware"];
const MARKER = "__nextNoCrossRequestBatch";
// Matches both the readable source and minified shapes, e.g.
//   this.getBatcher = _batcher.Batcher.create({   /   getBatcher=rT.create({
const CREATE = /\b(getBatcher|revalidateBatcher)\s*=\s*[\w$.]+\.create\(\{/g;

function* files(dir) {
  let entries;
  try {
    entries = readdirSync(dir);
  } catch {
    return;
  }
  for (const name of entries) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) yield* files(p);
    else if (/\.(m|c)?js$/.test(name)) yield p;
  }
}

let checked = 0;
const failures = [];
for (const root of ROOTS) {
  for (const file of files(root)) {
    const src = readFileSync(file, "utf8");
    if (!src.includes("Batcher") && !src.includes("getBatcher")) continue;
    for (const m of src.matchAll(CREATE)) {
      // The batcher's options object ends at its schedulerFn; the patched
      // cacheKeyFn must sit inside it.
      const end = src.indexOf("schedulerFn", m.index);
      const options = src.slice(m.index, end === -1 ? m.index + 1000 : end);
      checked++;
      if (!options.includes(MARKER)) failures.push(`${file}: unpatched ${m[1]}`);
    }
  }
}

if (checked === 0) {
  console.error(
    "[check-batcher-patch] No ResponseCache batchers found in .open-next. Either the " +
      "Cloudflare build did not run or Next restructured response-cache; re-check the patch."
  );
  process.exit(1);
}
if (failures.length) {
  console.error(
    `[check-batcher-patch] ${failures.length} of ${checked} batcher(s) are unpatched:\n  ` +
      failures.join("\n  ") +
      "\nRun `npm install` (postinstall applies patches/), or regenerate the patch for this Next version."
  );
  process.exit(1);
}
console.log(`[check-batcher-patch] OK: ${checked} batcher(s) patched.`);
