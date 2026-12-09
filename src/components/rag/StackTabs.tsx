"use client";

import { useId, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";

type Group = { id: string; label: string; items: { name: string; note: string }[] };

/**
 * The tech stack as tabs. The active pill slides between tabs on a shared
 * `layoutId`, and the grid below swaps with a short staggered cross-fade.
 * It follows the WAI-ARIA tabs pattern: arrow keys move between tabs, and only
 * the selected one is in the tab order.
 */
export function StackTabs({ groups }: { groups: Group[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const base = useId();

  const onKey = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + groups.length) % groups.length;
    setActive(next);
    document.getElementById(`${base}-tab-${next}`)?.focus();
  };

  const g = groups[active];

  return (
    <div>
      <LayoutGroup id={base}>
        <div
          role="tablist"
          aria-label="Technology groups"
          className="lglass-thin mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-full p-1.5"
        >
          {groups.map((grp, i) => (
            <button
              key={grp.id}
              id={`${base}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={i === active}
              aria-controls={`${base}-panel`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={onKey}
              className={`relative min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors duration-200 ${
                i === active ? "text-on-accent" : "text-muted hover:text-text"
              }`}
            >
              {i === active && (
                <motion.span
                  layoutId="stack-pill"
                  className="absolute inset-0 -z-0 rounded-full bg-accent-2"
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 480, damping: 34 }}
                />
              )}
              <span className="relative">{grp.label}</span>
            </button>
          ))}
        </div>
      </LayoutGroup>

      <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${active}`} className="mt-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={g.id}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            initial="hidden"
            animate="show"
            exit="exit"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: reduce ? 0 : 0.05 } },
              exit: { opacity: 0, transition: { duration: 0.15 } },
            }}
          >
            {g.items.map((it) => (
              <motion.li
                key={it.name}
                variants={{
                  hidden: { opacity: 0, y: reduce ? 0 : 14 },
                  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 26 } },
                }}
                whileHover={reduce ? undefined : { y: -4 }}
                data-glass
                className="lglass glass-distort flex items-center gap-4 rounded-2xl px-5 py-4"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-line-strong bg-raise font-display text-sm font-semibold text-accent"
                >
                  {it.name.slice(0, 2)}
                </span>
                <span className="min-w-0">
                  <span className="block font-display font-medium text-text">{it.name}</span>
                  <span className="block text-sm text-muted">{it.note}</span>
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}
