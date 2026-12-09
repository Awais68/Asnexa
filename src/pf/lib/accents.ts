import type { CSSProperties } from "react";

/**
 * Per-service accent colors. Each service detail page picks one of these so the
 * six pages don't feel identical. Applied only within that page (icon tile glow,
 * numbered step badges, popular-tier border). Values are plain hex so they read
 * the same on dark and light themes; alpha variants are derived at use sites.
 */
export type AccentKey =
  | "violet"
  | "blue"
  | "amber"
  | "teal"
  | "rose"
  | "indigo"
  | "emerald"
  | "cyan"
  | "orange";

export const accentHex: Record<AccentKey, string> = {
  violet: "#7c6cff",
  blue: "#4a90ff",
  amber: "#6c5ce7",
  teal: "#5a4fcf",
  rose: "#3b4fa0",
  indigo: "#818cf8",
  emerald: "#10b981",
  cyan: "#22d3ee",
  orange: "#ffb454",
};

/**
 * Returns a set of inline CSS custom properties for a given accent, so consumers
 * can reference `var(--svc)` / `var(--svc-soft)` in className strings.
 */
export function accentVars(accent: AccentKey): CSSProperties {
  const hex = accentHex[accent] ?? accentHex.violet;
  // CSS custom properties on a style object; cast once so callers can read
  // var(--svc) etc. from className strings.
  return {
    "--svc": hex,
    "--svc-soft": `${hex}22`,
    "--svc-ring": `${hex}55`,
  } as CSSProperties;
}
