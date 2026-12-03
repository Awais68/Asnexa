import { Plus } from "lucide-react";
import type { FaqEntry } from "@/content/ds/kit-types";
import { Section } from "./Section";
import { SectionHeader } from "./SectionHeader";

/**
 * FAQ built on native <details>, so every answer is open to search engines and
 * works with JavaScript disabled. Pair with <FaqJsonLd> for rich results.
 */
export function Faq({
  id = "faq",
  items,
  eyebrow = "Questions, answered",
  title = "Frequently asked questions",
  intro,
  tone = "raised",
}: {
  id?: string;
  items: FaqEntry[];
  eyebrow?: string;
  title?: string;
  intro?: string;
  tone?: "base" | "raised" | "deep";
}) {
  return (
    <Section id={id} labelledBy={`${id}-h`} tone={tone}>
      <div className="shell-narrow mx-auto">
        <SectionHeader id={`${id}-h`} eyebrow={eyebrow} title={title} intro={intro} align="center" />
        <div data-stagger className="mt-12 space-y-3">
          {items.map((f, i) => (
            <details key={f.q} data-stagger-item open={i === 0} className="lglass group rounded-2xl">
              <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                <span className="flex-1 font-display text-lg font-medium leading-snug text-cream">{f.q}</span>
                <span
                  aria-hidden="true"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-cream transition-all duration-300 group-open:rotate-45 group-open:bg-[linear-gradient(100deg,var(--color-cyan),var(--color-iris))] group-open:text-navy"
                >
                  <Plus className="size-4" />
                </span>
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-cream-2">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

/** FAQPage structured data. Render once per page, next to <Faq>. */
export function FaqJsonLd({ items }: { items: FaqEntry[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
