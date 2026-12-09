"use client";

import { useEffect, useRef, useState } from "react";
import { onIdle } from "@/pf/lib/idle";

type Phase = "typing" | "pausing" | "deleting";

/**
 * Cycles through `words`, typing each one out character by character, pausing,
 * then deleting it before moving to the next. Pure setTimeout + state, no deps.
 * Returns the currently-visible substring. Starts on the first word fully
 * typed so the server-rendered HTML carries complete text; the animation then
 * takes over on the client as progressive enhancement, but only `startDelay`
 * ms after hydration and once the main thread is idle, so first paint and LCP
 * are settled before the text starts changing size.
 */
export function useTypewriter(
  words: string[],
  {
    typeSpeed = 90,
    deleteSpeed = 45,
    pause = 1400,
    startDelay = 1500,
  }: {
    typeSpeed?: number;
    deleteSpeed?: number;
    pause?: number;
    startDelay?: number;
  } = {}
) {
  const [text, setText] = useState(words[0] ?? "");
  const [started, setStarted] = useState(false);
  const indexRef = useRef(0);
  const phaseRef = useRef<Phase>(words[0] ? "pausing" : "typing");

  useEffect(() => {
    let cancelIdle: (() => void) | undefined;
    const delay = setTimeout(() => {
      cancelIdle = onIdle(() => setStarted(true));
    }, startDelay);
    return () => {
      clearTimeout(delay);
      cancelIdle?.();
    };
  }, [startDelay]);

  useEffect(() => {
    if (!started || words.length === 0) return;

    let timeout: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = words[indexRef.current % words.length];
      const phase = phaseRef.current;

      if (phase === "typing") {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) {
          phaseRef.current = "pausing";
          timeout = setTimeout(tick, pause);
        } else {
          timeout = setTimeout(tick, typeSpeed);
        }
      } else if (phase === "pausing") {
        phaseRef.current = "deleting";
        timeout = setTimeout(tick, deleteSpeed);
      } else {
        const next = current.slice(0, Math.max(0, text.length - 1));
        setText(next);
        if (next === "") {
          phaseRef.current = "typing";
          indexRef.current += 1;
          timeout = setTimeout(tick, typeSpeed);
        } else {
          timeout = setTimeout(tick, deleteSpeed);
        }
      }
    };

    // A full word is on screen while pausing; hold it for `pause` even when
    // this effect re-runs because `text` just changed.
    timeout = setTimeout(tick, phaseRef.current === "pausing" ? pause : typeSpeed);
    return () => clearTimeout(timeout);
    // Re-run the scheduler whenever `text` changes (drives the next character).
  }, [started, text, words, typeSpeed, deleteSpeed, pause]);

  return text;
}
