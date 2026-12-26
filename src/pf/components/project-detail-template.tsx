import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Lock, Target, Wrench, Layers, TrendingUp } from "lucide-react";
import { Github } from "@/pf/lib/brand-icons";
import type { Project } from "@/pf/data/site";
import { absoluteProjectImageSrc } from "@/pf/lib/utils";
import { projects } from "@/pf/data/site";
import { profile } from "@/pf/data/site";
import { ProjectGallery } from "@/pf/components/project-gallery";
import { CtaBand } from "@/pf/components/cta-band";
import { Reveal } from "@/pf/components/reveal";
import { SITE_URL } from "@/pf/lib/site-url";
import { serializeJsonLd } from "@/pf/lib/json-ld";

const relatedServices: Record<string, { href: string; label: string }> = {
  "AI Tool": { href: "/services/ai-agent-development", label: "AI agent development" },
  Ecommerce: { href: "/services/cms-ecommerce", label: "CMS and e-commerce development" },
  Platform: { href: "/services/nextjs-saas-development", label: "Next.js and SaaS development" },
  Dashboard: { href: "/services/nextjs-saas-development", label: "Next.js and SaaS development" },
  Website: { href: "/services/nextjs-saas-development", label: "Next.js and SaaS development" },
};

/**
 * Server-rendered case-study layout for /projects/[slug]. Structured so AI
 * engines and crawlers can extract "The Problem", "The Solution", "Tech Stack"
 * and "Results & Impact" from stable, semantic H2 sections.
 */
export function ProjectDetailTemplate({ project }: { project: Project }) {
  const stack = project.stack ?? project.tags;
  const cover = project.images?.[0];
  const relatedService = relatedServices[project.category];

  const related = projects
    .filter((p) => p.slug !== project.slug && p.category === project.category)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${SITE_URL}/projects/${project.slug}#creative-work`,
    name: project.title,
    headline: `${project.title} — Case Study`,
    description: project.description,
    about: project.category,
    genre: project.category,
    keywords: project.tags.join(", "),
    url: `${SITE_URL}/projects/${project.slug}`,
    ...(cover
      ? { image: absoluteProjectImageSrc(cover, SITE_URL) }
      : {}),
    // A display year/range is not a full schema.org Date. Keep it in the
    // visible project context; do not invent a creation day for JSON-LD.
    creator: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: profile.name,
    },
    author: {
      "@id": `${SITE_URL}/#person`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "@id": `${SITE_URL}/projects/${project.slug}#breadcrumb`,
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: `${SITE_URL}/`,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Portfolio",
                item: `${SITE_URL}/projects`,
              },
              {
                "@type": "ListItem",
                position: 3,
                name: project.title,
                item: `${SITE_URL}/projects/${project.slug}`,
              },
            ],
          }),
        }}
      />

      {/* Back link */}
      <div className="mx-auto max-w-[1320px] px-6 pt-28 sm:px-8 lg:px-12">
        <Reveal>
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-accent)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Portfolio
          </Link>
        </Reveal>
      </div>

      {/* Header */}
      <section className="mx-auto max-w-[1320px] px-6 pb-12 pt-10 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[var(--color-accent)]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--color-accent)]">
              {project.category}
            </span>
            {project.isPrivate && (
              <span className="flex items-center gap-1 rounded-full border border-[var(--color-border)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--color-text-faint)]">
                <Lock className="h-3 w-3" /> Private client work
              </span>
            )}
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-4 max-w-3xl break-words font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            {project.title}
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-wider text-[var(--color-text-faint)]">
            {project.client && (
              <span>
                Client: <span className="text-[var(--color-text-muted)]">{project.client}</span>
              </span>
            )}
            {project.year && (
              <span>
                Built: <span className="text-[var(--color-text-muted)]">{project.year}</span>
              </span>
            )}
            {project.href && project.href !== "#" && (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-2)]"
              >
                Live site <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.github && project.github !== "#" && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-2)]"
              >
                GitHub <Github className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-6 max-w-2xl leading-relaxed text-[var(--color-text-muted)]">
            {project.description}
          </p>
        </Reveal>
      </section>

      {/* Gallery */}
      <section className="mx-auto max-w-[1320px] px-6 pb-20 sm:px-8 lg:px-12">
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-[var(--color-border)]">
            <ProjectGallery
              images={project.images}
              title={project.title}
              aspect="wide"
              priority
            />
          </div>
        </Reveal>
      </section>

      {/* Case-study body */}
      <div className="border-t border-[var(--color-border)]">
        <div className="mx-auto max-w-3xl px-6 sm:px-8 lg:px-12">
          {/* The Problem */}
          <section className="border-b border-[var(--color-border)] py-16">
            <Reveal>
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
                01 — The Problem
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight">
                The Problem
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 flex gap-3 leading-relaxed text-[var(--color-text-muted)]">
                <Target className="mt-1 h-5 w-5 shrink-0 text-[var(--color-accent)]" />
                <span>{project.problem ?? project.description}</span>
              </p>
            </Reveal>
          </section>

          {/* The Solution */}
          <section className="border-b border-[var(--color-border)] py-16">
            <Reveal>
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
                02 — The Solution
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight">
                The Solution
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 flex gap-3 leading-relaxed text-[var(--color-text-muted)]">
                <Wrench className="mt-1 h-5 w-5 shrink-0 text-[var(--color-accent)]" />
                <span>{project.solution ?? project.description}</span>
              </p>
            </Reveal>
          </section>

          {/* Tech Stack */}
          <section className="border-b border-[var(--color-border)] py-16">
            <Reveal>
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
                03 — Tech Stack
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight">
                Tech Stack
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="mt-6 flex flex-wrap gap-3">
                {stack.map((tech) => (
                  <li
                    key={tech}
                    className="flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 font-mono text-sm text-[var(--color-text-muted)]"
                  >
                    <Layers className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                    {tech}
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>

          {/* Results & Impact */}
          <section className="py-16">
            <Reveal>
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
                04 — Results &amp; Impact
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight">
                Results &amp; Impact
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 flex gap-3 leading-relaxed text-[var(--color-text-muted)]">
                <TrendingUp className="mt-1 h-5 w-5 shrink-0 text-[var(--color-accent)]" />
                <span>{project.results ?? project.description}</span>
              </p>
            </Reveal>
            {project.role && (
              <Reveal delay={0.15}>
                <p className="mt-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                  <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-accent)]">
                    My role&nbsp;&nbsp;
                  </span>
                  {project.role}
                </p>
              </Reveal>
            )}
          </section>
        </div>
      </div>

      {project.verifiedDetails?.length ? (
        <section className="mx-auto max-w-3xl px-6 py-16 sm:px-8 lg:px-12" aria-labelledby="project-walkthrough">
          <h2 id="project-walkthrough" className="font-display text-3xl font-semibold tracking-tight">Project walkthrough</h2>
          {project.verifiedDetails.map((detail) => (
            <div key={detail.heading} className="mt-8">
              <h3 className="font-display text-xl font-semibold">{detail.heading}</h3>
              <p className="mt-3 leading-relaxed text-[var(--color-text-muted)]">{detail.body}</p>
              <a href={detail.source} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center text-sm text-[var(--color-accent)] underline underline-offset-4">{detail.sourceLabel}</a>
            </div>
          ))}
        </section>
      ) : null}

      {relatedService && (
        <nav aria-label="Related service" className="mx-auto max-w-3xl px-6 py-8 sm:px-8 lg:px-12">
          <Link href={relatedService.href} className="inline-flex min-h-11 items-center gap-2 text-[var(--color-accent)] underline underline-offset-4">
            Explore {relatedService.label} <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </nav>
      )}

      {/* More projects */}
      {related.length > 0 && (
        <section className="border-t border-[var(--color-border)] bg-[var(--color-bg-soft)] py-20">
          <div className="mx-auto max-w-[1320px] px-6 sm:px-8 lg:px-12">
            <Reveal>
              <h2 className="font-display text-3xl font-semibold tracking-tight">
                More {project.category} Work
              </h2>
            </Reveal>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.06} className="h-full">
                  <Link
                    href={`/projects/${p.slug}`}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/30"
                  >
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-faint)]">
                        {p.category}
                      </span>
                      <h3 className="mt-2 font-display text-lg font-semibold transition-colors group-hover:text-[var(--color-accent)]">
                        {p.title}
                      </h3>
                    </div>
                    <span className="mt-4 font-mono text-xs uppercase tracking-wider text-[var(--color-accent)]">
                      Read case study →
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
