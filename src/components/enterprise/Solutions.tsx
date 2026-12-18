import Image from "next/image";
import { Activity, Bot, Boxes, Cable, ChartLine, Compass, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react";
import { solutions } from "@/content/enterprise-ai";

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

/**
 * Eight service lines as a bento: strategy leads with the team photograph
 * because every engagement starts there; the rest are equal glass tiles over a
 * network-mesh backdrop held under the page veil.
 */
export function Solutions() {
  const [lead, ...rest] = solutions;
  const LeadIco = icons[lead.icon];
  return (
    <section id="solutions" aria-labelledby="ent-solutions" className="section relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image src="/images/redesign/ent/network-mesh.webp" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[var(--orbit-veil)]" />
      </div>
      <div className="shell">
        <div data-reveal className="max-w-3xl">
          <p className="font-mono text-eyebrow font-medium uppercase text-accent-soft">What we do</p>
          <h2 id="ent-solutions" className="mt-3 font-display text-d2 font-medium text-balance text-text">
            Eight Service Lines, One Accountable Team
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Each line solves a specific operational problem. Most programmes combine three or four, and the same team
            stays with them from strategy to support.
          </p>
        </div>

        <ul data-stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <li
            data-stagger-item
            data-glass
            className="lglass-thin glass-distort group relative flex flex-col overflow-hidden rounded-[1.75rem] md:col-span-2 lg:row-span-2"
          >
            <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:flex-1">
              <Image
                src="/images/redesign/ent/team-screens.webp"
                alt="An engineering team gathered around monitors in an operations room, reviewing a live system"
                fill
                sizes="(min-width:1024px) 46vw, (min-width:768px) 90vw, 100vw"
                className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-105"
              />
            </div>
            <div className="p-7">
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-accent-2 text-on-accent">
                <LeadIco aria-hidden="true" className="size-5" />
              </span>
              <h3 className="mt-5 font-display text-3xl font-medium leading-tight text-text">{lead.title}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-muted">{lead.body}</p>
              <Tags tags={lead.tags} />
            </div>
          </li>
          {rest.map((s, i) => {
            const Ico = icons[s.icon];
            return (
              <li
                key={s.title}
                data-stagger-item
                data-glass
                className={`lglass-thin glass-distort group flex flex-col rounded-[1.75rem] p-6 ${i === rest.length - 1 ? "md:col-span-2" : ""} transition-transform duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1.5`}
              >
                <span className="inline-flex size-11 items-center justify-center rounded-2xl border border-line bg-raise-2 text-accent-2-text transition-colors group-hover:bg-accent-2 group-hover:text-on-accent">
                  <Ico aria-hidden="true" className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-xl font-medium leading-tight text-text">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.body}</p>
                <Tags tags={s.tags} />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Tags({ tags }: { tags: readonly string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Includes">
      {tags.map((t) => (
        <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}
