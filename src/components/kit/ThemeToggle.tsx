"use client";

import { useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

/** A store that never changes, so the subscription is a no-op. */
const subscribeNever = () => () => {};

const options = [
  { value: "system", label: "System", Icon: Monitor },
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
] as const;

/**
 * Three-state theme control: system, light, dark.
 *
 * Three states rather than a two-way switch, because a visitor who has never
 * touched it is on "system" and a binary switch gives them no way back to it.
 * The buttons are a radio group in behaviour but built from buttons with
 * `aria-pressed`, so the active one is announced without stealing arrow keys
 * from the surrounding nav.
 *
 * Until the component has mounted, `theme` is unknown on the server, so the
 * group renders with nothing pressed and `aria-busy`. That keeps the server
 * HTML and the first client render identical — the alternative (guessing
 * "light") would flash the wrong pressed state on a dark-mode visitor.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  // Returns false on the server and during hydration, true immediately after —
  // the documented useSyncExternalStore idiom for "has this hydrated yet",
  // which avoids a setState inside an effect and the extra render it costs.
  const mounted = useSyncExternalStore(subscribeNever, () => true, () => false);

  return (
    <div
      role="group"
      aria-label="Colour theme"
      aria-busy={!mounted || undefined}
      className={`lglass-thin inline-flex items-center gap-0.5 rounded-full p-1 ${className}`}
    >
      {options.map(({ value, label, Icon }) => {
        const active = mounted && theme === value;
        return (
          <button
            key={value}
            type="button"
            onClick={() => setTheme(value)}
            aria-pressed={active}
            title={`${label} theme`}
            className={`inline-flex size-9 items-center justify-center rounded-full transition-colors duration-300 ${
              active
                ? "bg-accent-2 text-on-accent"
                : "text-faint hover:bg-raise hover:text-text"
            }`}
          >
            <Icon aria-hidden="true" className="size-4" />
            <span className="sr-only">{label} theme</span>
          </button>
        );
      })}
    </div>
  );
}
