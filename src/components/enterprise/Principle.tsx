import { principle as p } from "@/content/enterprise-ai";
import type { PhotoRecord } from "@/lib/photos";
import { Photo } from "@/components/Photo";

export function Principle({ photo }: { photo: PhotoRecord | null }) {
  return (
    <section aria-labelledby="ent-principle" className="relative overflow-hidden bg-[var(--navy-2)] py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[var(--navy-2)]" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div data-reveal className="flow-root">
          <div className="principle-shape">
            {photo ? (
              <Photo
                photo={photo}
                sizes="(min-width:768px) 46vw, 100vw"
                alt="Colleagues around a table with pens in hand, reviewing documents before signing off"
              />
            ) : (
              <div className="absolute inset-0 bg-surface" />
            )}
            <div className="absolute inset-0 bg-scrim" />
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent-soft">{p.eyebrow}</p>
          <h2 id="ent-principle" className="mt-3 font-display text-[2.4rem] font-medium leading-[1.02] tracking-[-0.03em] sm:text-6xl">
            {p.title}
            <br />
            <em className="text-accent-soft">{p.titleAccent}</em>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-text/80">{p.statement}</p>

          <ol data-stagger className="mt-8 grid gap-3">
            {p.steps.map((s, i) => (
              <li key={s.k} data-stagger-item data-glass className="lglass flex items-start gap-4 rounded-2xl p-4">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-accent-2 font-mono text-sm font-semibold text-on-accent">
                  {i + 1}
                </span>
                <span>
                  <span className="block font-semibold">{s.k}</span>
                  <span className="block text-sm leading-relaxed text-muted">{s.t}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
