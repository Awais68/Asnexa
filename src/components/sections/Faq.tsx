import { Plus } from "lucide-react";
import { faqs } from "@/content/site";

/** Foldable rows. Native <details>, so answers stay readable without JS and remain in the HTML for search. */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.24em] text-violet">FAQ</p>
            <h2 id="faq-title" className="mt-3 font-display text-[2.1rem] font-medium tracking-[-0.02em] text-ink sm:text-5xl">
              Quick answers
            </h2>
          </div>
          <a href="#start" className="font-semibold text-violet hover:text-violet-700">
            Ask us something else →
          </a>
        </div>
        <div className="mt-10 grid items-start gap-3 md:grid-cols-2">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-ink/10 bg-white transition-colors open:border-violet/30 open:shadow-[0_20px_40px_-30px_rgba(56,30,140,0.45)]"
            >
              <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                <span className="flex-1 font-display text-lg font-medium leading-snug text-ink">{f.q}</span>
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-lav text-violet transition-all duration-300 group-open:rotate-45 group-open:bg-violet group-open:text-white">
                  <Plus aria-hidden="true" className="size-4" />
                </span>
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-ink-2">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
