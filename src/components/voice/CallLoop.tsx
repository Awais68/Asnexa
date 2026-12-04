"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check } from "lucide-react";
import { usePrefs } from "@/lib/prefs";
import { VoiceVisual } from "@/components/three/VoiceVisual";
import type { CallStage } from "@/content/pages/voice-agents";

/**
 * "Inside one call" — the four stages a voice agent moves through, with the
 * WebGL waveform and the call trace held beside them.
 *
 * The figure column is CSS `position: sticky`, not a GSAP pin: it is bounded
 * by its own section, needs no JavaScript and survives motion being switched
 * off. GSAP owns two things only — a ScrollTrigger per stage panel that sets
 * which stage is active, and the timeline that reveals the trace lines when a
 * stage takes over. Both are gated on the visitor's motion preference.
 *
 * With motion off, with JavaScript off, or before hydration, all four stages
 * are already in the HTML and readable; the stage buttons still switch the
 * figure on click, so nothing here is reachable only by scrolling.
 */
export function CallLoop({ stages }: { stages: CallStage[] }) {
  const root = useRef<HTMLDivElement>(null);
  const traceRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const { ready, motion } = usePrefs();

  // One ScrollTrigger per stage panel: whichever panel owns the middle of the
  // viewport is the active stage, in both scroll directions.
  useEffect(() => {
    if (!ready || !motion || !root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const panels = gsap.utils.toArray<HTMLElement>("[data-stage-panel]", root.current);
      const triggers = panels.map((panel, i) =>
        ScrollTrigger.create({
          trigger: panel,
          start: "top 60%",
          end: "bottom 60%",
          onToggle: ({ isActive }) => isActive && setActive(i),
        }),
      );
      return () => triggers.forEach((t) => t.kill());
    });
    return () => mm.revert();
  }, [ready, motion]);

  // Trace lines rise in when the stage changes. Re-run on `active`, so the
  // panel reads as the agent writing the trace out as it works.
  useEffect(() => {
    if (!ready || !motion) return;
    const lines = traceRef.current?.querySelectorAll("li");
    if (!lines?.length) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lines,
        { opacity: 0, x: -10 },
        { opacity: 1, x: 0, duration: 0.45, ease: "power2.out", stagger: 0.12, overwrite: true },
      );
    }, traceRef);
    return () => ctx.revert();
  }, [active, ready, motion]);

  const stage = stages[active] ?? stages[0];

  return (
    <div ref={root} className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
      {/* ── the figure, held in place by CSS sticky ───────────────────────── */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div
          data-glass
          className="lglass glass-distort relative isolate aspect-square overflow-hidden rounded-glass-lg"
        >
          <VoiceVisual stage={active} className="absolute inset-0" />
          <p className="absolute left-5 top-5 font-mono text-eyebrow uppercase tracking-[0.18em] text-accent-soft">
            {stage.step} · {stage.title}
          </p>
          <p className="absolute bottom-5 left-5 right-5 font-mono text-xs text-faint">
            One loop, four stages. Every pass is logged.
          </p>
        </div>

        {/* the call trace */}
        <div className="lglass-thin mt-4 overflow-hidden rounded-2xl">
          <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
            <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
            <span aria-hidden="true" className="size-2 rounded-full bg-accent-2" />
            <span className="ml-2 font-mono text-eyebrow uppercase tracking-[0.18em] text-faint">
              Call trace
            </span>
          </div>
          <ul ref={traceRef} aria-live="off" className="space-y-1.5 px-4 py-4 font-mono text-xs leading-relaxed text-muted">
            {stage.trace.map((line) => (
              <li key={line} className="whitespace-pre-wrap break-words">
                <span aria-hidden="true" className="mr-2 text-accent">
                  ›
                </span>
                {line}
              </li>
            ))}
          </ul>
          <p className="border-t border-line px-4 py-2.5 text-xs text-faint">
            Illustrative trace. Numbers and identifiers are examples, not real call data.
          </p>
        </div>
      </div>

      {/* ── the four stages ───────────────────────────────────────────────── */}
      <div>
        <ul className="mb-8 flex flex-wrap gap-2" aria-label="Call stages">
          {stages.map((s, i) => (
            <li key={s.key}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                className={`min-h-11 rounded-full px-4 text-sm font-semibold transition-colors duration-300 ${
                  i === active
                    ? "bg-accent-2 text-on-accent"
                    : "lglass-thin text-muted hover:text-text"
                }`}
              >
                <span className="font-mono text-xs">{String(i + 1).padStart(2, "0")}</span>
                <span className="ml-2">{s.title}</span>
              </button>
            </li>
          ))}
        </ul>

        <ol className="space-y-5">
          {stages.map((s, i) => (
            <li
              key={s.key}
              data-stage-panel
              data-glass
              className={`lglass glass-distort rounded-glass p-7 transition-colors duration-500 ${
                i === active ? "border-line-strong bg-raise-2" : ""
              }`}
            >
              <p className="font-mono text-eyebrow uppercase tracking-[0.18em] text-accent-soft">{s.step}</p>
              <h3 className="mt-3 font-display text-d3 font-medium leading-tight text-text">
                {s.title} <span className="text-faint">— {s.lead}</span>
              </h3>
              <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {s.points.map((pt) => (
                  <li key={pt} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <p className="mt-6 rounded-2xl border border-line bg-raise px-5 py-4 leading-relaxed text-muted">
          The loop ends one of two ways: the caller&rsquo;s request is done and confirmed, or the agent reaches a
          boundary you wrote down and hands the call to a person with everything it has learned attached. It does
          not keep talking to avoid the transfer.
        </p>
      </div>
    </div>
  );
}
