"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check } from "lucide-react";
import { usePrefs } from "@/lib/prefs";
import { RagVisual } from "@/components/three/RagVisual";
import type { RetrievalStage } from "@/content/pages/rag-chatbots";

/**
 * "How retrieval works": the four stages a RAG answer moves through, with the
 * WebGL embedding field and a pipeline trace held beside them.
 *
 * Same contract as CallLoop on the voice page. The figure column is CSS
 * sticky, not a GSAP pin. GSAP owns three things: a ScrollTrigger per stage
 * panel that sets the active stage, a scrubbed progress rail that fills as you
 * read down, and the timeline that types the trace lines in when a stage takes
 * over. All of it is gated on the motion preference. With motion off or before
 * hydration every stage is in the HTML, and the stage buttons still switch the
 * figure.
 */
export function RetrievalLoop({ stages }: { stages: RetrievalStage[] }) {
  const root = useRef<HTMLDivElement>(null);
  const traceRef = useRef<HTMLUListElement>(null);
  const railRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const { ready, motion } = usePrefs();

  useEffect(() => {
    if (!ready || !motion || !root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const panels = gsap.utils.toArray<HTMLElement>("[data-rag-panel]", root.current);
      const triggers = panels.map((panel, i) =>
        ScrollTrigger.create({
          trigger: panel,
          start: "top 60%",
          end: "bottom 60%",
          onToggle: ({ isActive }) => isActive && setActive(i),
        }),
      );
      const list = root.current?.querySelector("[data-rag-list]");
      const rail = railRef.current
        ? gsap.fromTo(
            railRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: { trigger: list, start: "top 60%", end: "bottom 60%", scrub: 0.4 },
            },
          )
        : null;
      return () => {
        triggers.forEach((t) => t.kill());
        rail?.scrollTrigger?.kill();
        rail?.kill();
      };
    });
    return () => mm.revert();
  }, [ready, motion]);

  // Trace lines type in, one after another, whenever the stage changes.
  useEffect(() => {
    if (!ready || !motion) return;
    const lines = traceRef.current?.querySelectorAll("li");
    if (!lines?.length) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      lines.forEach((li) => {
        tl.fromTo(
          li,
          { clipPath: "inset(0 100% 0 0)", opacity: 0.3 },
          { clipPath: "inset(0 0% 0 0)", opacity: 1, duration: 0.42, ease: "steps(18)" },
          "-=0.12",
        );
      });
    }, traceRef);
    return () => ctx.revert();
  }, [active, ready, motion]);

  const stage = stages[active] ?? stages[0];

  return (
    <div ref={root} className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
      {/* ── the stages ─────────────────────────────────────────────────────── */}
      <div className="order-2 lg:order-1">
        <ul className="mb-8 flex flex-wrap gap-2" aria-label="Retrieval stages">
          {stages.map((s, i) => (
            <li key={s.key}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                className={`min-h-11 rounded-full px-4 text-sm font-semibold transition-colors duration-300 ${
                  i === active ? "bg-accent-2 text-on-accent" : "lglass-thin text-muted hover:text-text"
                }`}
              >
                <span className="font-mono text-xs">{String(i + 1).padStart(2, "0")}</span>
                <span className="ml-2">{s.title}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="relative pl-6 sm:pl-8">
          {/* progress rail, filled by a scrubbed ScrollTrigger */}
          <span aria-hidden="true" className="absolute bottom-2 left-1.5 top-2 w-px bg-line sm:left-2.5" />
          <span
            ref={railRef}
            aria-hidden="true"
            className="absolute bottom-2 left-1.5 top-2 w-px origin-top bg-accent sm:left-2.5"
          />
          <ol data-rag-list className="space-y-5">
            {stages.map((s, i) => (
              <li
                key={s.key}
                data-rag-panel
                data-glass
                className={`lglass glass-distort relative rounded-glass p-7 transition-colors duration-500 ${
                  i === active ? "border-line-strong bg-raise-2" : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[1.4rem] top-9 size-3 rounded-full border-2 transition-colors duration-500 sm:-left-[1.9rem] ${
                    i <= active ? "border-accent bg-accent" : "border-line-strong bg-panel"
                  }`}
                />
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
        </div>
      </div>

      {/* ── the figure, held by CSS sticky ─────────────────────────────────── */}
      <div className="order-1 lg:sticky lg:top-[calc(var(--header-h)+5.5rem)] lg:order-2 lg:self-start">
        <div data-glass className="lglass glass-distort relative isolate aspect-square overflow-hidden rounded-glass-lg">
          <RagVisual stage={active} className="absolute inset-0" />
          <p className="absolute left-5 top-5 font-mono text-eyebrow uppercase tracking-[0.18em] text-accent-soft">
            {stage.step} · {stage.title}
          </p>
          <p className="absolute bottom-5 left-5 right-5 font-mono text-xs text-faint">
            Each dot is a passage from your documents. Close together means similar meaning.
          </p>
        </div>

        <div className="lglass-thin mt-4 overflow-hidden rounded-2xl">
          <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
            <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
            <span aria-hidden="true" className="size-2 rounded-full bg-accent-2" />
            <span className="ml-2 font-mono text-eyebrow uppercase tracking-[0.18em] text-faint">Pipeline trace</span>
          </div>
          <ul
            ref={traceRef}
            aria-live="off"
            className="space-y-1.5 px-4 py-4 font-mono text-xs leading-relaxed text-muted"
          >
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
            Illustrative trace. Names and numbers are examples, not client data.
          </p>
        </div>
      </div>
    </div>
  );
}
