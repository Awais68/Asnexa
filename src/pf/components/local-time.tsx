"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { profile } from "@/pf/data/site";

function formatNow() {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: profile.timezone,
  }).format(new Date());
}

/**
 * Live local-time readout for the person's configured timezone. Formats with
 * Intl.DateTimeFormat and ticks every second. The page is prerendered, so a
 * server-computed time would be the build time; the readout is left out of the
 * SSR HTML entirely and appears on the first client tick.
 */
export function LocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    // Async first tick (setTimeout 0) + interval, no synchronous setState in
    // the effect body, so nothing cascades on mount.
    const first = setTimeout(() => setTime(formatNow()), 0);
    const id = setInterval(() => setTime(formatNow()), 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  return (
    <p className="mt-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--color-text-faint)]">
      <Clock className="h-3.5 w-3.5 text-[var(--color-accent)]" />
      {time && `${time} ${profile.tzAbbr}`}
    </p>
  );
}
