"use client";

import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Check, FileText } from "lucide-react";
import type { ServicePageContent } from "@/pf/data/service-pages";

/**
 * The offerings as a workbench: pick a piece of work on the left, its scope
 * appears on the right. A shared-layout highlight slides between tabs and the
 * panel swaps with a short cross-fade, so the change reads as one surface.
 */
export function Workbench({ items }: { items: ServicePageContent["offerings"]["items"] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const base = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = items.length;
  const item = items[active];

  const onKey = (e: React.KeyboardEvent) => {
    const map: Record<string, number> = { ArrowDown: active + 1, ArrowUp: active - 1, Home: 0, End: n - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    const next = (map[e.key] + n) % n;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
      <div role="tablist" aria-label="Automation work" aria-orientation="vertical" onKeyDown={onKey} className="space-y-1.5">
        {items.map((it, i) => {
          const on = i === active;
          return (
            <button
              key={it.name}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`${base}-t${i}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`${base}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={`relative isolate flex min-h-13 w-full items-center rounded-2xl px-5 py-3 text-left font-medium transition-colors ${
                on ? "text-on-accent" : "text-muted hover:bg-raise hover:text-text"
              }`}
            >
              {on && (
                <motion.span
                  layoutId="agt-workbench-pill"
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 rounded-2xl bg-accent-2 shadow-[var(--shadow-accent)]"
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              {it.name}
            </button>
          );
        })}
      </div>

      <div
        id={`${base}-panel`}
        role="tabpanel"
        aria-labelledby={`${base}-t${active}`}
        data-glass
        className="lglass relative min-h-[24rem] overflow-hidden rounded-[2rem] p-7 sm:p-10"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={reduce ? { duration: 0 } : { duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="font-display text-3xl font-medium leading-tight text-text sm:text-4xl">{item.name}</h3>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{item.copy}</p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {item.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 rounded-2xl border border-line bg-raise p-4 text-sm text-text">
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                  {b}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/**
 * The delivery process is a real sequence, so it is numbered. On wide screens
 * the steps run left to right and a progress line fills as the section scrolls
 * through the viewport; on narrow screens the same line runs down the side.
 */
export function ProcessRail({ steps }: { steps: ServicePageContent["process"]["steps"] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <ol ref={ref} className="relative mt-14 grid gap-6 lg:grid-cols-7 lg:gap-4">
      <span aria-hidden="true" className="absolute bottom-0 left-[1.2rem] top-0 w-px bg-line lg:bottom-auto lg:left-0 lg:right-0 lg:top-[1.2rem] lg:h-px lg:w-auto" />
      <motion.span
        aria-hidden="true"
        suppressHydrationWarning
        style={reduce ? undefined : { scaleY: progress }}
        className="absolute bottom-0 left-[1.2rem] top-0 w-px origin-top bg-accent-2 lg:hidden"
      />
      <motion.span
        aria-hidden="true"
        suppressHydrationWarning
        style={reduce ? undefined : { scaleX: progress }}
        className="absolute left-0 right-0 top-[1.2rem] hidden h-px origin-left bg-accent-2 lg:block"
      />
      {steps.map((s, i) => (
        <li key={s.title} className="relative pl-14 lg:pl-0 lg:pt-14">
          <span className="absolute left-0 top-0 inline-flex size-10 items-center justify-center rounded-full border border-line bg-panel font-mono text-sm font-semibold text-accent-2-text shadow-[var(--shadow-glass)]">
            {i + 1}
          </span>
          <h3 className="font-display text-xl font-medium leading-snug text-text">{s.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{s.copy}</p>
          <ul className="mt-3 space-y-1" aria-label="Outputs">
            {s.outputs.map((o) => (
              <li key={o} className="flex items-start gap-2 text-xs text-faint">
                <FileText aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-accent" />
                {o}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
