"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { cn } from "@/pf/lib/utils";

const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz@#$%&*<>/";

/**
 * Scramble-in reveal: each letter renders as randomized characters that resolve
 * into the final text, staggered per word, triggered on scroll-into-view.
 * Uses a single requestAnimationFrame loop and time-based per-character reveal,
 * no new dependency. Respects prefers-reduced-motion (renders final text).
 */
export function ScrambleText({
  text,
  className,
  duration = 600,
}: {
  text: string;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  // SSR + first paint render the real text (hydration-safe). All mutations go
  // through requestAnimationFrame so there's no synchronous setState in effect.
  const [display, setDisplay] = useState(text);
  const [done, setDone] = useState(false);

  // Before the reveal fires, blank the text (async) so the scramble is visible.
  useEffect(() => {
    if (done || inView) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;
    const raf = requestAnimationFrame(() =>
      setDisplay(text.replace(/[^ ]/g, " "))
    );
    return () => cancelAnimationFrame(raf);
  }, [done, inView, text]);

  useEffect(() => {
    if (!inView || done) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      const raf = requestAnimationFrame(() => {
        setDisplay(text);
        setDone(true);
      });
      return () => cancelAnimationFrame(raf);
    }

    const words = text.split(" ");
    // Stagger each word's start across the first ~40% of the timeline.
    const perWordDelay = (duration * 0.4) / Math.max(1, words.length);
    const start = performance.now();
    let raf = 0;

    const frame = (now: number) => {
      const elapsed = now - start;
      let out = "";
      let wordStartChar = 0;

      words.forEach((word, wi) => {
        const wordStart = wi * perWordDelay;
        for (let ci = 0; ci < word.length; ci++) {
          // Each char resolves a little after its word starts.
          const charReveal =
            wordStart + duration * 0.6 * ((ci + 1) / word.length);
          if (elapsed >= charReveal) {
            out += word[ci];
          } else if (elapsed >= wordStart) {
            out += CHARSET[(Math.floor(elapsed / 40) + wordStartChar + ci) % CHARSET.length];
          } else {
            out += " ";
          }
        }
        wordStartChar += word.length;
        if (wi < words.length - 1) out += " ";
      });

      setDisplay(out);

      if (elapsed < duration + perWordDelay * words.length) {
        raf = requestAnimationFrame(frame);
      } else {
        setDisplay(text);
        setDone(true);
      }
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [inView, done, text, duration]);

  return (
    <span
      ref={ref}
      className={cn(className)}
      // Prevent layout shift + reflow flicker while scrambling.
      style={{ whiteSpace: "pre-wrap" }}
    >
      <span aria-hidden="true">{display}</span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
