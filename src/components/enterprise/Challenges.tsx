"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CornerDownRight, Plus } from "lucide-react";
import { challenges } from "@/content/enterprise-ai";

/**
 * Seven blockers. The heading lives on a sticky photograph of a city grid at
 * night (the systems the AI has to plug into); the list beside it is an
 * accordion whose panels open with a measured height spring.
 */
export function Challenges() {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();
  const base = useId();

  return (
    <section aria-labelledby="ent-challenges" className="section relative bg-surface">
      <div className="shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div data-reveal className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:self-start">
          <div className="theme-dark relative isolate overflow-hidden rounded-[2rem] px-7 pb-8 pt-40 text-on-photo sm:px-9 sm:pt-56">
            <Image
              src="/images/redesign/ent/city-grid.webp"
              alt=""
              fill
              sizes="(min-width:1024px) 40vw, 100vw"
              className="-z-10 object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-scrim-strong" />
            <p className="font-mono text-eyebrow font-medium uppercase text-accent-soft">Why enterprise AI stalls</p>
            <h2 id="ent-challenges" className="mt-3 font-display text-d2 font-medium text-balance text-on-photo">
              Seven Blockers We Plan for Before They Bite.
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-on-photo/85">
              Enterprise AI rarely fails on the model. It fails on foundations. Each blocker gets an owner and a control
              in the plan before anyone writes model code.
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
                className={`lglass-thin glass-distort rounded-2xl transition-shadow duration-300 ${isOpen ? "shadow-[var(--shadow-lift)]" : ""}`}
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
                    <span className="font-mono text-sm text-accent-2-text">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1 font-display text-lg font-medium leading-snug text-text sm:text-xl">{c.title}</span>
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 24 }}
                      className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line-strong transition-colors ${
                        isOpen ? "bg-accent-2 text-on-accent" : "text-text"
                      }`}
                    >
                      <Plus className="size-4" />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panel}
                      role="region"
                      aria-labelledby={btn}
                      key="panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 32 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pl-14">
                        <p className="leading-relaxed text-muted">{c.body}</p>
                        <p className="mt-3 flex items-start gap-2 text-sm font-medium text-accent">
                          <CornerDownRight aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                          {c.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
