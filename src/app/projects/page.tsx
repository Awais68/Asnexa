import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/pf/lib/seo";
import { Projects } from "@/pf/components/sections/projects";
import { getProjectCards } from "@/pf/lib/projects-server";
import { Reveal } from "@/pf/components/reveal";
import { GradientText } from "@/pf/components/gradient-text";
import { CtaBand } from "@/pf/components/cta-band";
import { SignalWaveBackdrop } from "@/pf/components/three/lazy-scenes";
import { projects, projectCategories, profile, caseStudies } from "@/pf/data/site";
import { projectCount } from "@/pf/data/projects";
import { absoluteUrl } from "@/pf/lib/site-url";
import { breadcrumbNode, collectionPageNode, graph } from "@/pf/lib/schema";
import { LdScript } from "@/pf/components/JsonLd";

const description = `${projectCount} projects shipped by AsNexa Technologies: AI agents, Digital FTEs, SaaS platforms, dashboards and e-commerce, each with problem, build and outcome.`;

export const metadata: Metadata = buildPageMetadata({
  title: "Portfolio",
  description,
  path: "/projects",
});

const jsonLd = graph(
  collectionPageNode({
    path: "/projects",
    name: "Portfolio | AsNexa Technologies",
    description,
    items: projects.map((p) => ({ name: p.title, url: absoluteUrl(`/projects/${p.slug}`) })),
  }),
  breadcrumbNode([
    ["Home", "/"],
    ["Portfolio", "/projects"],
  ])
);

/** Headline numbers derived from the real project list, nothing invented. */
const liveCount = projects.filter((p) => p.href && p.href !== "#").length;
const caseStudyCount = projects.filter((p) => p.problem && p.solution).length;

const stats = [
  { value: String(projects.length).padStart(2, "0"), label: "Projects shipped" },
  { value: String(liveCount).padStart(2, "0"), label: "Live deployments" },
  { value: String(caseStudyCount).padStart(2, "0"), label: "Full case studies" },
  {
    // projectCategories leads with the "All" pseudo-filter, not a category.
    value: String(projectCategories.length - 1).padStart(2, "0"),
    label: "Categories",
  },
];

export default async function ProjectsPage() {
  const projectCards = await getProjectCards();

  return (
    <>
      <LdScript data={jsonLd} />
      {/* Hero: a work index, not a brochure header */}
      <section className="bg-dot-grid relative overflow-hidden pt-32 pb-14">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--color-accent)]/10 via-transparent to-transparent" />
        <SignalWaveBackdrop className="opacity-80 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]" />

        <div className="relative mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--color-accent)]">
                Portfolio · {profile.country}
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                Systems that keep <GradientText>running</GradientText>
                <br />
                after everyone logs off.
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-text-muted)]">
                Production SaaS platforms, autonomous agents, internal
                dashboards, and e-commerce builds. Every entry below is a real
                shipped project. Filter by category, or open a case study for
                the problem, architecture, and outcome.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--color-accent-fill)] px-6 font-mono text-xs uppercase tracking-wider text-[var(--color-on-accent)] transition-colors hover:bg-[var(--color-accent-fill-hover)]"
                >
                  Get Your Project Done
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/projects?filter=case-studies"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--color-border)] px-6 font-mono text-xs uppercase tracking-wider transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  Read the case studies
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Stat rail */}
          <Reveal delay={0.2}>
            <dl className="mt-14 grid grid-cols-2 divide-[var(--color-border)] overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] sm:grid-cols-4 sm:divide-x">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="border-b border-[var(--color-border)] px-6 py-6 last:border-b-0 sm:border-b-0"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-faint)]">
                    {stat.label}
                  </dt>
                  <dd className="mt-2 font-display text-3xl font-semibold tabular-nums text-[var(--color-text)]">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <Projects projects={projectCards} full caseStudySlugs={caseStudies.map((c) => c.slug)} />

      <CtaBand
        heading="Want one of these built for you?"
        gradientWord="built for you?"
        subtext="Tell me the workflow. You get a written spec back before any code exists."
      />
    </>
  );
}
