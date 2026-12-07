"use client";

import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, FileCheck2 } from "lucide-react";
import { processSteps } from "@/content/enterprise-ai";

export function Process() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const base = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = processSteps.length;
  const step = processSteps[active];

  const go = (i: number, focus = false) => {
    const next = (i + n) % n;
    setActive(next);
    if (focus) tabs.current[next]?.focus();
  };

  const onKey = (e: React.KeyboardEvent) => {
    const map: Record<string, number> = { ArrowDown: active + 1, ArrowRight: active + 1, ArrowUp: active - 1, ArrowLeft: active - 1, Home: 0, End: n - 1 };
    if (e.key in map) {
      e.preventDefault();
      go(map[e.key], true);
    }
  };

  return (
    <section aria-labelledby="ent-process" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div data-reveal className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent-soft">How we deliver</p>
          <h2 id="ent-process" className="mt-3 font-display text-[2rem] font-medium leading-[1.08] tracking-[-0.02em] sm:text-5xl">
            A production-first <em className="text-accent-soft">framework</em>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Every phase has a clear output, a named owner and a checkpoint, so leadership always knows where the work stands.
          </p>
        </div>

        <div data-reveal className="mt-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div role="tablist" aria-label="Delivery phases" aria-orientation="vertical" onKeyDown={onKey} className="space-y-1.5">
            {processSteps.map((s, i) => {
              const on = i === active;
              return (
                <button
                  key={s.title}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  id={`${base}-t${i}`}
                  role="tab"
                  type="button"
                  aria-selected={on}
                  aria-controls={`${base}-panel`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => go(i)}
                  className={`flex min-h-12 w-full items-center gap-4 rounded-xl px-4 py-2.5 text-left transition-colors ${
                    on ? "bg-raise-2 text-text" : "text-muted hover:bg-raise hover:text-text"
                  }`}
                >
                  <span
                    className={`inline-flex size-8 shrink-0 items-center justify-center rounded-full border font-mono text-xs transition-colors ${
                      on ? "border-accent-2 bg-accent-2 text-on-accent" : "border-line-strong"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-medium">{s.title}</span>
                </button>
              );
            })}
          </div>

          <div
            id={`${base}-panel`}
            role="tabpanel"
            aria-labelledby={`${base}-t${active}`}
            data-glass
            className="lglass flex min-h-[22rem] flex-col overflow-hidden rounded-[1.75rem] p-7 sm:p-9"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex-1"
              >
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent-soft">
                  Phase {active + 1} of {n}
                </p>
                <h3 className="mt-3 font-display text-3xl font-medium leading-tight">{step.title}</h3>
                <p className="mt-4 leading-relaxed text-muted">{step.body}</p>
                <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-line bg-raise px-4 py-2 text-sm">
                  <FileCheck2 aria-hidden="true" className="size-4 text-accent-soft" />
                  <span className="text-muted">Output:</span> {step.output}
                </p>
              </motion.div>
            </AnimatePresence>
            <div className="mt-8 flex items-center gap-2">
              <button
                type="button"
                onClick={() => go(active - 1)}
                aria-label="Previous phase"
                className="inline-flex size-11 items-center justify-center rounded-full border border-line hover:bg-raise-2"
              >
                <ArrowLeft aria-hidden="true" className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => go(active + 1)}
                aria-label="Next phase"
                className="inline-flex size-11 items-center justify-center rounded-full bg-accent-2 text-on-accent hover:bg-accent-2-2"
              >
                <ArrowRight aria-hidden="true" className="size-4" />
              </button>
              <div className="ml-auto h-1 w-32 overflow-hidden rounded-full bg-raise-2" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-accent-2 transition-[width] duration-500"
                  style={{ width: `${((active + 1) / n) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
