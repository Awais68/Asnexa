import { Globe2, Layers, ShieldCheck } from "lucide-react";
import { company } from "@/content/site";
import { projectCount } from "@/pf/data/projects";
import { Reveal } from "@/pf/components/reveal";

/**
 * The company, in its own voice. /about is about AsNexa as a team, so this
 * block carries no founder biography and no personal social handles.
 */
const facts = [
  { icon: Layers, label: "Projects shipped", value: `${projectCount}+` },
  { icon: ShieldCheck, label: "Years building software", value: "5+" },
  { icon: Globe2, label: "Remote, for clients", value: "Worldwide" },
];

export function AboutBio() {
  return (
    <section className="py-10 lg:py-14">
      <div className="mx-auto max-w-4xl px-6 text-center sm:px-8">
        <Reveal>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
            Who we are
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="text-lg leading-relaxed text-[var(--color-text-muted)] lg:text-xl">
            {company.description} We design, build and operate autonomous agents, Digital FTEs
            and the SaaS products they live inside, with SOPs, tools and defined outputs on every
            engagement, so the systems keep working after everyone logs off.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {facts.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-5"
              >
                <Icon aria-hidden="true" className="mx-auto h-5 w-5 text-[var(--color-accent)]" />
                <dd className="mt-3 font-display text-2xl font-semibold">{value}</dd>
                <dt className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-faint)]">
                  {label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
