import { principle as p } from "@/content/enterprise-ai";
import type { PhotoRecord } from "@/lib/photos";
import { Photo } from "@/components/Photo";

export function Principle({ photo }: { photo: PhotoRecord | null }) {
  return (
    <section aria-labelledby="ent-principle" className="relative overflow-hidden bg-[var(--navy-2)] py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_60%_at_15%_40%,rgb(86_50_207/0.25),transparent_70%)]"
      />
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
              <div className="absolute inset-0 bg-gradient-to-br from-violet to-plum" />
            )}
            <div className="absolute inset-0 bg-[linear-gradient(160deg,transparent_40%,rgb(7_11_26/0.75))]" />
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.24em] text-lilac">{p.eyebrow}</p>
          <h2 id="ent-principle" className="mt-3 font-display text-[2.4rem] font-medium leading-[1.02] tracking-[-0.03em] sm:text-6xl">
            {p.title}
            <br />
            <em className="text-lilac">{p.titleAccent}</em>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/80">{p.statement}</p>

          <ol data-stagger className="mt-8 grid gap-3">
            {p.steps.map((s, i) => (
              <li key={s.k} data-stagger-item data-glass className="lglass flex items-start gap-4 rounded-2xl p-4">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-lilac font-mono text-sm font-semibold text-ink">
                  {i + 1}
                </span>
                <span>
                  <span className="block font-semibold">{s.k}</span>
                  <span className="block text-sm leading-relaxed text-white/72">{s.t}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
