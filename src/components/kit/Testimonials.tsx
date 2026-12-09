import { Quote } from "lucide-react";
import type { Testimonial } from "@/content/ds/kit-types";
import { GlassCard } from "./GlassCard";

/**
 * Testimonial cards.
 *
 * A `status: "placeholder"` quote renders a visible "example wording" badge on
 * the card and the whole group gets a standing note above it. That is the
 * point of the component: placeholder copy that *looks* like a testimonial is
 * the easiest way for a site to start lying, so the label is not optional and
 * cannot be forgotten in a content file — the type requires `status`.
 *
 * When a real quote is approved, flip its `status` to `"approved"` and the
 * badge disappears on its own.
 */
export function Testimonials({ items, label }: { items: Testimonial[]; label: string }) {
  const anyPlaceholder = items.some((t) => t.status === "placeholder");

  return (
    <div>
      {anyPlaceholder && (
        <p className="mb-8 flex items-start gap-3 rounded-2xl border border-notice/40 bg-notice/10 px-5 py-4 text-sm leading-relaxed text-muted">
          <span aria-hidden="true" className="mt-0.5 font-mono text-eyebrow uppercase text-notice">
            Note
          </span>
          <span>
            The quotes below are <strong className="font-semibold text-text">example wording</strong>, written by us to
            show the kind of feedback this work tends to produce. They are not from named clients. Nothing here is
            published as a client quote until a client has approved it in writing.
          </span>
        </p>
      )}
      <ul data-stagger aria-label={label} className="grid gap-5 md:grid-cols-3">
        {items.map((t) => (
          <GlassCard key={t.quote} as="li" data-stagger-item interactive className="flex flex-col">
            <Quote aria-hidden="true" className="size-7 text-accent" />
            <blockquote className="mt-5 flex-1">
              <p className="leading-relaxed text-pretty text-muted">{t.quote}</p>
            </blockquote>
            <footer className="mt-6 border-t border-line pt-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-faint">{t.attribution}</p>
              {t.status === "placeholder" && (
                <p className="mt-2 inline-flex rounded-full border border-notice/40 px-2.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-notice">
                  Example wording
                </p>
              )}
            </footer>
          </GlassCard>
        ))}
      </ul>
    </div>
  );
}
