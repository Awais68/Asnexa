"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { FileSearch, PenLine, ScanText } from "lucide-react";
import { principle as p } from "@/content/enterprise-ai";

const STEP_ICONS = [ScanText, FileSearch, PenLine];

/**
 * "Machine-read. Human-signed." The photograph of a person reviewing a board
 * sits in a slanted panel; the three steps hang off one line that draws itself
 * down as the section comes into view, so the hand-off from model to person
 * reads as a single path.
 */
export function Principle() {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="ent-principle" className="section relative overflow-hidden">
      <div className="shell grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div data-reveal className="relative">
          <div className="ent-slant relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="/images/redesign/ent/team-review.webp"
              alt="A team at their desks in a bright office, reviewing work on their monitors"
              fill
              sizes="(min-width:1024px) 46vw, 100vw"
              className="object-cover"
            />
          </div>
          <div data-glass className="lglass-thin glass-distort absolute bg-[var(--glass-opaque)] bottom-6 left-6 max-w-[15rem] rounded-2xl px-4 py-3 sm:bottom-10 sm:left-10">
            <p className="text-sm font-semibold text-text">Signed by a named person</p>
            <p className="mt-0.5 text-xs text-muted">Approve, edit or reject. Every choice is logged.</p>
          </div>
        </div>

        <div>
          <p className="font-mono text-eyebrow font-medium uppercase text-accent-soft">{p.eyebrow}</p>
          <h2
            id="ent-principle"
            className="mt-3 font-display text-d2 font-medium text-balance text-text"
          >
            {p.title}
            <br />
            {p.titleAccent}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{p.statement}</p>

          <ol data-stagger className="relative mt-10 space-y-4 pl-14">
            <motion.span
              aria-hidden="true"
              className="absolute bottom-6 left-[1.35rem] top-6 w-px origin-top bg-accent-2"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={reduce ? { duration: 0 } : { duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            />
            {p.steps.map((s, i) => {
              const Ico = STEP_ICONS[i];
              return (
                <li
                  key={s.k}
                  data-stagger-item
                  data-glass
                  className="lglass-thin relative rounded-2xl p-5"
                >
                  <span className="absolute -left-14 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-panel text-accent-2-text shadow-[var(--shadow-glass)]">
                    <Ico aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="font-display text-xl font-medium text-text">{s.k}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{s.t}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
