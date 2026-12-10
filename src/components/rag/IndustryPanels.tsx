"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { RagIndustry } from "@/content/pages/rag-chatbots";
import { glassBlur } from "./glass";

/**
 * Industries as an expanding panel row: one wide panel and six narrow ones on
 * desktop, a stacked list on small screens. Hover, focus or click widens a
 * panel. Framer Motion's `layout` animates the width change on the GPU, and
 * the detail copy enters with AnimatePresence once the panel is open.
 *
 * Images are rendered on the server and passed in as `images`, so the photo
 * manifest never ships to the client. Every panel's copy is in the HTML; the
 * collapsed panels hide only the detail, and their buttons expose it.
 */
export function IndustryPanels({ industries, images }: { industries: RagIndustry[]; images: ReactNode[] }) {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();
  const spring = reduce ? { duration: 0 } : ({ type: "spring", stiffness: 220, damping: 30 } as const);

  return (
    <LayoutGroup>
      <ul className="flex flex-col gap-3 lg:h-[34rem] lg:flex-row" aria-label="Industries">
        {industries.map((ind, i) => {
          const isOpen = i === open;
          return (
            <motion.li
              key={ind.name}
              layout
              transition={spring}
              onMouseEnter={() => setOpen(i)}
              className={`group relative isolate min-h-24 overflow-hidden rounded-glass border border-line ${
                isOpen ? "min-h-[26rem] lg:min-h-0 lg:flex-[4.2]" : "lg:flex-1"
              }`}
            >
              <motion.div layout transition={spring} className="absolute inset-0 -z-10">
                {images[i]}
                <div aria-hidden="true" className={`absolute inset-0 transition-colors duration-500 ${isOpen ? "bg-scrim/40" : "bg-scrim"}`} />
              </motion.div>

              <button
                type="button"
                onClick={() => setOpen(i)}
                onFocus={() => setOpen(i)}
                aria-expanded={isOpen}
                className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-accent"
              >
                <span className="sr-only">{ind.name}: show details</span>
              </button>

              {/* Liquid-glass caption: a flat dark veil under the type instead of a gradient fade, so
                  contrast is the same at every point and it holds in both themes. */}
              <div
                className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 p-3 sm:p-4 ${isOpen ? "" : "lg:p-5"}`}
              >
                <div
                  className={`rounded-2xl p-3 sm:p-4 ${
                    isOpen
                      ? "border border-white/15 bg-scrim-strong"
                      : ""
                  }`}
                  style={isOpen ? glassBlur : undefined}
                >
                <motion.h3
                  layout="position"
                  transition={spring}
                  className={`font-display font-medium text-on-photo ${
                    isOpen ? "text-d3" : "text-lg lg:rotate-180 lg:whitespace-nowrap lg:[writing-mode:vertical-rl]"
                  }`}
                >
                  {ind.name}
                </motion.h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="detail"
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0, transition: { delay: reduce ? 0 : 0.18, duration: 0.35 } }}
                      exit={{ opacity: 0, transition: { duration: 0.12 } }}
                      className="max-w-lg"
                    >
                      <p className="mt-2 text-sm leading-relaxed text-on-photo/85">{ind.body}</p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {ind.examples.map((e) => (
                          <li
                            key={e}
                            className="lglass-thin inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs text-on-photo"
                          >
                            <ArrowUpRight aria-hidden="true" className="size-3" />
                            {e}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
                </div>
              </div>
            </motion.li>
          );
        })}
      </ul>
    </LayoutGroup>
  );
}
