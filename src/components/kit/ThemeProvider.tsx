"use client";

import { ThemeProvider as NextThemes } from "next-themes";

/**
 * Theme root. Wraps the whole app in the root layout.
 *
 *  - `attribute="data-theme"` writes `data-theme="light" | "dark"` on <html>,
 *    which is exactly what the token blocks in globals.css are keyed to, and
 *    what the `dark:` variant is declared against (`@custom-variant dark`).
 *  - `defaultTheme="system"` means a first-time visitor gets their OS
 *    preference; the choice is only persisted once they actually pick one.
 *  - next-themes inlines a tiny script in <head> that sets the attribute
 *    *before first paint*, so there is no flash of the wrong theme. That
 *    script is why <html> carries `suppressHydrationWarning` in the layout:
 *    the server cannot know the visitor's theme, so the attribute legitimately
 *    differs between the server HTML and the first client render.
 *  - `disableTransitionOnChange` is deliberately OFF: the cross-fade on
 *    surfaces and type is wanted (see the @layer base rule in globals.css),
 *    and it cannot fire on load because the attribute is already correct
 *    before the first paint.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    // Two attributes, one source of truth. `data-theme` is what the Asnexa
    // token blocks in globals.css are keyed to; `class` is what the portfolio
    // token blocks in pf.css use (`.light [data-pf]`). Writing both keeps the
    // single toggle authoritative across the whole site instead of leaving the
    // ported pages stuck on one theme.
    <NextThemes
      attribute={["data-theme", "class"]}
      defaultTheme="system"
      enableSystem
      enableColorScheme={false}
    >
      {children}
    </NextThemes>
  );
}
