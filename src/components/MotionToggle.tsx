"use client";

import { Pause, Play } from "lucide-react";
import { setMotion, usePrefs } from "@/lib/prefs";

/** Visible control for continuous decorative animation (3D loops, drifting glow). */
export function MotionToggle({
  tone = "token",
  className = "",
}: {
  /** "token" follows the active theme; "light"/"dark" are the fixed legacy tones. */
  tone?: "token" | "light" | "dark";
  className?: string;
}) {
  const prefs = usePrefs();
  const on = prefs.ready && prefs.motion;
  return (
    <button
      type="button"
      onClick={() => setMotion(!on)}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors ${
        tone === "token"
          ? "lglass-thin text-muted hover:text-text"
          : tone === "light"
            ? "clay-chip text-ink hover:text-violet"
            : "border border-white/20 bg-white/10 text-white hover:bg-white/15"
      } ${className}`}
    >
      {on ? <Pause aria-hidden="true" className="size-4" /> : <Play aria-hidden="true" className="size-4" />}
      {on ? "Pause motion" : "Play motion"}
    </button>
  );
}
