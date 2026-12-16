"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Check } from "lucide-react";
import type { CallPattern, VoiceUseCase } from "@/content/pages/voice-agents";
import { useMounted } from "@/pf/hooks/use-mounted";

/**
 * The two interactive lists on the voice page, both driven by Framer Motion.
 *
 * Motion here answers the reader rather than announcing itself: the cards
 * arrive once, on first view, and the only continuous interaction is the lean
 * and the "best for" strip that opens under the pointer or keyboard focus.
 * `useReducedMotion` collapses every transform to zero, so the lists are the
 * same lists, just still.
 *
 * Neither list is numbered. Six call patterns are six alternatives you pick
 * between, and six jobs are six jobs — a 01/02/03 rail on either would claim
 * an order the content does not have. The distinguishing line (the pattern's
 * one-sentence summary, the job's outcomes) carries that weight instead.
 */

const deck: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.07 } },
};

function card(reduce: boolean): Variants {
  return {
    hidden: { opacity: 0, y: 22 },
    shown: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 260, damping: 28, y: reduce ? { duration: 0 } : undefined },
    },
  };
}

export function PatternDeck({ patterns }: { patterns: CallPattern[] }) {
  const reduce = useReducedMotion() ?? false;
  const mounted = useMounted();
  const enableInteractionMotion = !mounted || !reduce;
  const item = card(reduce);

  return (
    <motion.ul
      variants={deck}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "-12% 0px" }}
      className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
    >
      {patterns.map((p) => (
        <motion.li
          key={p.title}
          variants={item}
          whileHover={enableInteractionMotion ? { y: -6 } : undefined}
          whileTap={enableInteractionMotion ? { y: -2 } : undefined}
          transition={{ type: "spring", stiffness: 340, damping: 26 }}
          data-glass
          className="lglass glass-distort group relative isolate flex flex-col rounded-glass p-7"
        >
          <p className="font-display text-xl font-medium leading-snug text-text">{p.title}</p>
          <p className="mt-2 text-sm font-semibold leading-relaxed text-accent-soft">{p.summary}</p>
          <p className="mt-4 flex-1 leading-relaxed text-muted">{p.body}</p>

          <p className="mt-6 border-t border-line pt-4 text-sm leading-relaxed text-muted">
            <span className="mb-1 block font-mono text-eyebrow uppercase tracking-[0.18em] text-faint">
              Best for
            </span>
            {p.bestFor}
          </p>

          <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${p.title} characteristics`}>
            {p.tags.map((t) => (
              <li
                key={t}
                className="rounded-full border border-line px-3 py-1 font-mono text-xs uppercase tracking-[0.1em] text-faint transition-colors duration-300 group-hover:border-line-strong group-hover:text-muted"
              >
                {t}
              </li>
            ))}
          </ul>
        </motion.li>
      ))}
    </motion.ul>
  );
}

/**
 * The jobs people actually put an agent on. A hairline-divided reading list,
 * not a card grid: the content is six peers with one shape, and rules read
 * faster than six boxes.
 */
export function UseCaseRows({ cases }: { cases: VoiceUseCase[] }) {
  const reduce = useReducedMotion() ?? false;
  const item = card(reduce);

  return (
    <motion.ul
      variants={deck}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "-12% 0px" }}
      className="mt-12 border-t border-line"
    >
      {cases.map((u) => (
        <motion.li
          key={u.title}
          variants={item}
          className="group grid gap-5 border-b border-line py-8 transition-colors duration-300 hover:bg-raise lg:grid-cols-[1.25fr_1fr] lg:gap-12 lg:px-5"
        >
          <div>
            <h3 className="font-display text-xl font-medium leading-snug text-text">{u.title}</h3>
            <p className="mt-3 max-w-prose leading-relaxed text-muted">{u.body}</p>
          </div>
          <ul className="space-y-2.5 lg:pt-1" aria-label={`${u.title} outcomes`}>
            {u.outcomes.map((o) => (
              <li key={o} className="flex gap-3 text-sm leading-relaxed text-muted">
                <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                {o}
              </li>
            ))}
          </ul>
        </motion.li>
      ))}
    </motion.ul>
  );
}
