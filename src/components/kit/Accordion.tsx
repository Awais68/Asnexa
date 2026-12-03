"use client";

import { useId, useState } from "react";
import { CornerDownRight, Plus } from "lucide-react";

export interface AccordionItem {
  title: string;
  body: string;
  /** Optional second line, shown with a turn-down arrow. */
  answer?: string;
}

/**
 * Single-open accordion. Built on buttons with aria-expanded/aria-controls
 * rather than <details>, so the open panel can animate and arrow keys move
 * between headers. Panels use CSS grid-template-rows for height animation —
 * no JS measuring, no layout thrash — and are `inert` while closed.
 */
export function Accordion({
  items,
  numbered = true,
  defaultOpen = 0,
  label,
  className = "",
}: {
  items: AccordionItem[];
  numbered?: boolean;
  /** Index to open initially. Pass -1 for all closed. */
  defaultOpen?: number;
  label?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const base = useId();
  const n = items.length;

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const next: Record<string, number> = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: n - 1 };
    if (!(e.key in next)) return;
    e.preventDefault();
    const target = (next[e.key] + n) % n;
    document.getElementById(`${base}-b${target}`)?.focus();
  };

  return (
    <ol data-stagger aria-label={label} className={`space-y-3 ${className}`}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const btn = `${base}-b${i}`;
        const panel = `${base}-p${i}`;
        return (
          <li
            key={item.title}
            data-stagger-item
            data-glass
            className={`lglass rounded-2xl transition-colors duration-300 ${isOpen ? "bg-white/[0.07]" : ""}`}
          >
            <h3>
              <button
                id={btn}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panel}
                onClick={() => setOpen(isOpen ? -1 : i)}
                onKeyDown={(e) => onKey(e, i)}
                className="flex min-h-16 w-full items-center gap-4 px-5 py-4 text-left"
              >
                {numbered && <span className="font-mono text-sm text-cyan">{String(i + 1).padStart(2, "0")}</span>}
                <span className="flex-1 font-display text-lg font-medium leading-snug text-cream sm:text-xl">
                  {item.title}
                </span>
                <span
                  aria-hidden="true"
                  className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-white/15 transition-all duration-300 ${
                    isOpen ? "rotate-45 bg-[linear-gradient(100deg,var(--color-cyan),var(--color-iris))] text-navy" : "text-cream"
                  }`}
                >
                  <Plus className="size-4" />
                </span>
              </button>
            </h3>
            <div id={panel} role="region" aria-labelledby={btn} className="acc-panel" data-open={isOpen} inert={!isOpen}>
              <div>
                <div className={`px-5 pb-5 ${numbered ? "sm:pl-14" : ""}`}>
                  <p className="leading-relaxed text-cream-2">{item.body}</p>
                  {item.answer && (
                    <p className="mt-3 flex items-start gap-2 text-sm font-medium text-cyan-soft">
                      <CornerDownRight aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                      {item.answer}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
