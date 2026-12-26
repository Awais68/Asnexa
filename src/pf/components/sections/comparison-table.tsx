export const comparisonLabels = {
  human: "Human hire",
  agent: "Digital FTE", // EDIT: rename if you prefer a different label (e.g. "Agent-assisted")
};

export const whatIDo = {
  eyebrow: "WHAT WE DO",
  headlinePrefix: "We Build ",
  headlineHighlight: "AI Employees", // EDIT
  headlineSuffix: " That Never Clock Out.",
  paragraph1:
    "Digital FTEs, agent systems, and automations that own real work, built and operated by our own team, not outsourced.",
  paragraph2:
    "Every engagement includes SOPs, tools, defined outputs, and a self-operating system, not a black box.",
  ctaLabel: "See how an agent takes a job",
  // ThreeActs (id="story") is not rendered on /about; the home demo is the
  // section that walks through an agent taking a job.
  ctaHref: "/#demo",
};














import {
  comparisonRows,
} from "@/pf/data/site";
import { Reveal } from "@/pf/components/reveal";
import { ScrambleText } from "@/pf/components/scramble-text";
import { ArrowRight } from "lucide-react";

export function ComparisonTable() {
  return (
    <section
      id="about"
      className="border-y border-[var(--color-border)] bg-[var(--color-bg-soft)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="grid gap-16 lg:grid-cols-5 lg:items-start">
          {/* Left: agent-status card */}
          <Reveal className="overflow-hidden rounded-2xl border border-[var(--color-border)] lg:col-span-3">
            <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-text-faint)]">
                Agent-status
              </span>
              <span className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--color-success)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-online)]" />
                Online
              </span>
            </div>

            <div className="overflow-x-auto" role="region" aria-label="Service comparison" tabIndex={0}>
              <table className="w-full min-w-[420px] border-collapse text-sm">
                <thead>
                  <tr className="text-left font-mono text-xs uppercase tracking-wider text-[var(--color-text-faint)]">
                    <th scope="col" className="px-6 py-4 font-medium"><span className="sr-only">Comparison factor</span></th>
                    <th className="px-6 py-4 font-medium">
                      {comparisonLabels.human}
                    </th>
                    <th className="px-6 py-4 font-medium text-[var(--color-accent)]">
                      {comparisonLabels.agent}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, i) => (
                    <tr
                      key={row.label}
                      className={
                        i % 2 === 0
                          ? "bg-transparent"
                          : "bg-[var(--color-surface)]/40"
                      }
                    >
                      <td className="px-6 py-4 font-mono text-xs uppercase tracking-wider text-[var(--color-text-faint)]">
                        {row.label}
                      </td>
                      <td className="px-6 py-4 text-[var(--color-text-muted)]">
                        {row.human}
                      </td>
                      <td className="px-6 py-4 text-[var(--color-success)]">
                        {row.agent}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          {/* Right: what-i-do copy */}
          <Reveal delay={0.1} className="lg:col-span-2">
            <p className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--color-accent)]">
              {whatIDo.eyebrow}
            </p>
            <h2 className="font-display text-3xl font-semibold leading-tight text-[var(--color-text)] sm:text-4xl">
              {whatIDo.headlinePrefix}
              <span className="text-[var(--color-accent)]">
                <ScrambleText text={whatIDo.headlineHighlight} />
              </span>
              {whatIDo.headlineSuffix}
            </h2>
            <p className="mt-6 text-justify leading-relaxed text-[var(--color-text-muted)]">
              {whatIDo.paragraph1}
            </p>
            <p className="mt-4 text-justify leading-relaxed text-[var(--color-text-muted)]">
              {whatIDo.paragraph2}
            </p>
            <a
              href={whatIDo.ctaHref}
              className="mt-6 inline-flex min-h-11 items-center gap-1 text-xs font-medium uppercase tracking-wider text-[var(--color-accent)] transition hover:opacity-80"
            >
              [{whatIDo.ctaLabel}]
              <ArrowRight className="h-3 w-3" />
            </a>
          </Reveal>
        </div>

      </div>
    </section>
  );
}

