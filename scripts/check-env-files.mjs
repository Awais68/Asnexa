// Fails the build if a .env* file that could hold secrets sits in the repo root.
//
// OpenNext compiles every .env* file it finds into the worker bundle
// (.open-next/cloudflare/next-env.mjs), so a stray .env ships its values to
// Cloudflare in plain text, in every worker version built while it existed.
// Secrets belong in .dev.vars (local) and `wrangler secret put` (production).
//
// Allowed:
//   .env.example     documentation, no values
//   .env.production  committed public build values; every key must be NEXT_PUBLIC_*
// Anything else (.env, .env.local, .env.production.local, …) fails the build.
// See README "Where values go".
import { readdirSync, readFileSync } from "node:fs";

const ALLOWED = new Set([".env.example", ".env.production"]);
const PUBLIC_ONLY = new Set([".env.production"]);

const failures = [];
for (const name of readdirSync(".")) {
  if (!name.startsWith(".env")) continue;
  if (!ALLOWED.has(name)) {
    failures.push(`${name}: not allowed in the repo root (move secrets to .dev.vars or wrangler secrets)`);
    continue;
  }
  if (PUBLIC_ONLY.has(name)) {
    const keys = readFileSync(name, "utf8")
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith("#"))
      .map((line) => line.replace(/^export\s+/, "").split("=")[0].trim());
    for (const key of keys) {
      if (!key.startsWith("NEXT_PUBLIC_")) {
        failures.push(`${name}: ${key} is not NEXT_PUBLIC_*; only public build values may live here`);
      }
    }
  }
}

if (failures.length) {
  console.error("[check-env-files] FAILED: .env* files would be bundled into the worker:");
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log("[check-env-files] OK: no secret-bearing .env* files in the repo root");
