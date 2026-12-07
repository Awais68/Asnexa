"use client";

import { useId, useState } from "react";
import { Plus, CornerDownRight } from "lucide-react";
import { challenges } from "@/content/enterprise-ai";

export function Challenges() {
  const [open, setOpen] = useState(0);
  const base = useId();

  return (
    <section aria-labelledby="ent-challenges" className="relative py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div data-reveal className="lg:sticky lg:top-10 lg:self-start">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent-soft">Why enterprise AI stalls</p>
          <h2 id="ent-challenges" className="mt-3 font-display text-[2rem] font-medium leading-[1.08] tracking-[-0.02em] sm:text-5xl">
            Seven blockers we plan for <em className="text-accent-soft">before</em> they bite.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
            Enterprise AI rarely fails on the model. It fails on foundations. These are the patterns we see most, and how
            each one is handled from the first week.
          </p>
          <div className="mt-8 flex items-center gap-5">
            <div className="hex flex size-28 flex-col items-center justify-center bg-accent-2 text-on-accent" aria-hidden="true">
              <span className="font-display text-4xl font-semibold leading-none">7</span>
              <span className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.2em]">blockers</span>
            </div>
            <p className="max-w-[14rem] text-sm leading-relaxed text-muted">
              Each one has an owner and a control in the plan before anyone writes model code.
            </p>
          </div>
        </div>

        <ol data-stagger className="space-y-3">
          {challenges.map((c, i) => {
            const isOpen = open === i;
            const btn = `${base}-b${i}`;
            const panel = `${base}-p${i}`;
            return (
              <li
                key={c.title}
                data-stagger-item
                data-glass
                className={`lglass rounded-2xl transition-colors ${isOpen ? "bg-raise-2" : ""}`}
              >
                <h3>
                  <button
                    id={btn}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panel}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex min-h-16 w-full items-center gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-mono text-sm text-accent-soft">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1 font-display text-lg font-medium leading-snug sm:text-xl">{c.title}</span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-300 ${
                        isOpen ? "rotate-45 bg-accent-2 text-on-accent" : "text-text"
                      }`}
                    >
                      <Plus className="size-4" />
                    </span>
                  </button>
                </h3>
                <div id={panel} role="region" aria-labelledby={btn} className="acc-panel" data-open={isOpen} inert={!isOpen}>
                  <div>
                    <div className="px-5 pb-5 pl-14">
                      <p className="leading-relaxed text-muted">{c.body}</p>
                      <p className="mt-3 flex items-start gap-2 text-sm font-medium text-accent-soft">
                        <CornerDownRight aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                        {c.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
