import { Activity, Bot, Boxes, Cable, ChartLine, Compass, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react";
import { solutions } from "@/content/enterprise-ai";
import type { PhotoRecord } from "@/lib/photos";
import { Photo } from "@/components/Photo";

const icons: Record<(typeof solutions)[number]["icon"], LucideIcon> = {
  compass: Compass,
  boxes: Boxes,
  sparkles: Sparkles,
  bot: Bot,
  chart: ChartLine,
  cable: Cable,
  shield: ShieldCheck,
  activity: Activity,
};

export function Solutions({ photo }: { photo: PhotoRecord | null }) {
  const total = String(solutions.length).padStart(2, "0");
  return (
    <section id="solutions" aria-labelledby="ent-solutions" className="relative overflow-hidden bg-[var(--navy-2)] py-20 sm:py-28">
      <div aria-hidden="true" className="ent-grid absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div data-reveal className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent-soft">What we do</p>
          <h2 id="ent-solutions" className="mt-3 font-display text-[2rem] font-medium leading-[1.08] tracking-[-0.02em] sm:text-5xl">
            Enterprise AI <em className="text-accent-soft">service lines</em>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            End-to-end, around one goal: measurable business value. Each line solves a specific operational problem, and
            most programmes combine several.
          </p>
        </div>

        <ul data-stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s, i) => {
            const Ico = icons[s.icon];
            const wide = i === 0;
            return (
              <li
                key={s.title}
                data-stagger-item
                data-glass
                className={`lglass group flex flex-col overflow-hidden rounded-[1.75rem] transition-transform duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1.5 ${
                  wide ? "md:col-span-2 lg:grid lg:grid-cols-2" : ""
                }`}
              >
                {wide && photo && (
                  <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto">
                    <Photo
                      photo={photo}
                      sizes="(min-width:1024px) 33vw, (min-width:768px) 66vw, 100vw"
                      alt="Team members pointing at notes on a wall during a strategy workshop"
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-scrim" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex size-12 items-center justify-center rounded-2xl border border-line bg-raise-2 text-accent-soft transition-colors group-hover:bg-accent-2 group-hover:text-on-accent">
                      <Ico aria-hidden="true" className="size-5" />
                    </span>
                    <span className="font-mono text-xs text-faint">
                      {String(i + 1).padStart(2, "0")} / {total}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-medium leading-tight">{s.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{s.body}</p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Includes">
                    {s.tags.map((t) => (
                      <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
