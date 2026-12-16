import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    // The separate Express backend compiles here; generated CommonJS is not source.
    "backend/dist/**",
    "next-env.d.ts",
    // OpenNext / wrangler build output: bundled worker code, not source.
    // Linting it runs ESLint out of memory.
    ".open-next/**",
    ".wrangler/**",
  ]),
]);

export default eslintConfig;
