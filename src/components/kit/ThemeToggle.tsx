"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

/** A store that never changes, so the subscription is a no-op. */
const subscribeNever = () => () => {};

/**
 * One-icon theme switch: light ↔ dark.
 *
 * A visitor who has never touched it follows the OS (next-themes "system");
 * the first click pins the opposite of whatever is currently showing. The icon
 * shows the theme you will switch TO, the usual convention.
 *
 * Until the component has mounted the resolved theme is unknown on the server,
 * so both icons are rendered and CSS picks one from `data-theme` on <html>.
 * That keeps the server HTML and the first client render identical, with no
 * flash of the wrong icon for a dark-mode visitor.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribeNever, () => true, () => false);
  const isDark = mounted && resolvedTheme === "dark";
  const label = mounted ? (isDark ? "Switch to light theme" : "Switch to dark theme") : "Toggle colour theme";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={label}
      title={label}
      className={`lglass-thin inline-flex size-10 items-center justify-center rounded-full text-muted transition-colors duration-300 hover:bg-raise-2 hover:text-text ${className}`}
    >
      <Sun aria-hidden="true" className="theme-icon-sun size-[1.15rem]" />
      <Moon aria-hidden="true" className="theme-icon-moon size-[1.15rem]" />
    </button>
  );
}
