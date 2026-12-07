import { Plus } from "lucide-react";
import { enterpriseFaqs } from "@/content/enterprise-ai";

export function EnterpriseFaq() {
  return (
    <section aria-labelledby="ent-faq" className="bg-[var(--navy-2)] py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div data-reveal className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent-soft">Enterprise AI, answered</p>
          <h2 id="ent-faq" className="mt-3 font-display text-[2rem] font-medium tracking-[-0.02em] sm:text-5xl">
            Frequently asked questions
          </h2>
        </div>
        <div data-stagger className="mt-12 space-y-3">
          {enterpriseFaqs.map((f, i) => (
            <details key={f.q} data-stagger-item open={i === 0} className="lglass group rounded-2xl">
              <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                <span className="flex-1 font-display text-lg font-medium leading-snug">{f.q}</span>
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-300 group-open:rotate-45 group-open:bg-accent-2 group-open:text-on-accent">
                  <Plus aria-hidden="true" className="size-4" />
                </span>
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
