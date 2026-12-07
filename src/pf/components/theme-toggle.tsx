"use client";

import { AnimatePresence, m } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useMounted } from "@/pf/hooks/use-mounted";
import { cn } from "@/pf/lib/utils";

/**
 * Dark/light theme toggle. The icon swap animates with a small framer-motion
 * rotate/fade transition. Renders a stable placeholder until mounted to avoid
 * a hydration mismatch (next-themes only knows the resolved theme client-side).
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  // Until mounted, assume dark (the SSR default) so aria-label matches the
  // server HTML; next-themes reads localStorage synchronously on the client.
  const isDark = !mounted || resolvedTheme !== "light";

  return (
    <button
      type="button"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]",
        className
      )}
    >
      {/* Placeholder before mount keeps SSR/CSR markup identical */}
      {!mounted ? (
        <Moon className="h-4 w-4 opacity-0" />
      ) : (
        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={isDark ? "moon" : "sun"}
            initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {isDark ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </m.span>
        </AnimatePresence>
      )}
    </button>
  );
}
