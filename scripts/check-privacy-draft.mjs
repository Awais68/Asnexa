import { readFileSync } from "node:fs";

const page = readFileSync(new URL("../src/app/privacy/page.tsx", import.meta.url), "utf8");
const hasUnresolvedOwnerValue = page.includes("[OWNER TO CONFIRM");
const hasNoindex = /robots:\s*\{\s*index:\s*false\s*,\s*follow:\s*false\s*\}/.test(page);

if (hasUnresolvedOwnerValue && !hasNoindex) {
  console.error("Privacy publication guard: unresolved [OWNER TO CONFIRM] values require robots noindex.");
  process.exit(1);
}

console.log(hasUnresolvedOwnerValue
  ? "Privacy draft guard passed: unresolved owner values remain noindex."
  : "Privacy draft guard passed: no unresolved owner values found.");
