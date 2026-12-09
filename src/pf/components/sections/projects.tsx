"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { m, AnimatePresence } from "framer-motion";
import { LayoutMotion } from "@/pf/components/motion/layout-motion";
import { ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import { Github } from "@/pf/lib/brand-icons";
import type { ProjectCard as ProjectCardData } from "@/pf/lib/projects-server";
import { SectionHeading } from "@/pf/components/section-heading";
import { Button } from "@/pf/components/ui/button";
import { isOptimizableImage } from "@/pf/lib/image-hosts";
import { cn, projectImageSrc } from "@/pf/lib/utils";

/** Home page teaser size; /projects shows everything, paginated. */
const TEASER_COUNT = 4;
const PAGE_SIZE = 8;

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Pseudo-filter for the long-form case studies (the old /case-studies page,
 * which now 301s here). /projects?filter=case-studies opens with it selected.
 */
const CASE_STUDIES = "Case studies";
const CASE_STUDIES_PARAM = "case-studies";

/** Zero-padded index shown above every title. */
const pad = (n: number) => String(n + 1).padStart(2, "0");

export function Projects({
  projects,
  /** The /projects page: full list with category filter and pagination. */
  full = false,
  caseStudySlugs = [],
}: {
  /** Fetched and merged on the server by getProjectCards(). */
  projects: ProjectCardData[];
  full?: boolean;
  /** Slugs that have a long-form case study; enables the "Case studies" filter. */
  caseStudySlugs?: readonly string[];
}) {
  const [active, setActive] = useState("All");
  const [visible, setVisible] = useState(full ? PAGE_SIZE : TEASER_COUNT);

  const categories = useMemo(() => {
    const seen = new Set<string>();
    for (const p of projects) seen.add(p.category);
    return ["All", ...(caseStudySlugs.length ? [CASE_STUDIES] : []), ...seen];
  }, [projects, caseStudySlugs]);

  const matches = useMemo(() => {
    const caseSet = new Set(caseStudySlugs);
    return (cat: string) => (p: ProjectCardData) =>
      cat === "All" || (cat === CASE_STUDIES ? caseSet.has(p.slug) : p.category === cat);
  }, [caseStudySlugs]);

  const filtered = useMemo(() => projects.filter(matches(active)), [active, projects, matches]);

  const countFor = (cat: string) => projects.filter(matches(cat)).length;

  // The server HTML always renders "All"; a ?filter=case-studies link (the
  // /case-studies redirect lands here) switches to the case studies after
  // hydration.
  useEffect(() => {
    if (!full || !caseStudySlugs.length) return;
    if (new URLSearchParams(window.location.search).get("filter") === CASE_STUDIES_PARAM) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the URL once, after hydration
      setActive(CASE_STUDIES);
    }
  }, [full, caseStudySlugs]);

  const shown = filtered.slice(0, visible);
  const remaining = filtered.length - shown.length;
  const shownSlugs = new Set(shown.map((p) => p.slug));
  // On /projects every card is in the server HTML, so crawlers and no-JS
  // readers get all the links; the filter and "Load more" only toggle which
  // ones are displayed. The home teaser keeps rendering just its slice.
  const rows = full ? projects : shown;

  function selectCategory(cat: string) {
    setActive(cat);
    setVisible(full ? PAGE_SIZE : TEASER_COUNT);
    if (full) {
      // Keep the URL shareable for the case-studies view, clean otherwise.
      const url = new URL(window.location.href);
      if (cat === CASE_STUDIES) url.searchParams.set("filter", CASE_STUDIES_PARAM);
      else url.searchParams.delete("filter");
      window.history.replaceState(window.history.state, "", url);
    }
  }

  return (
    <LayoutMotion>
      <section
        id="projects"
        className="relative overflow-hidden border-y border-[var(--color-border)] bg-[var(--color-bg-soft)] py-20 lg:py-28"
      >
        <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(ellipse_at_top,black_5%,transparent_65%)]" />

        <div className="relative mx-auto max-w-[1320px] px-6 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Portfolio"
            title="Selected work"
            description="AI agents, systems of record, client platforms and e-commerce builds. Open any entry for the problem, the architecture and the outcome."
            align="center"
          />

          {full && (
            <div className="mt-12 flex flex-wrap justify-center gap-2">
              {categories.map((cat) => {
                const isActive = active === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => selectCategory(cat)}
                    aria-pressed={isActive}
                    className={cn(
                      "relative flex min-h-11 items-center rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors",
                      isActive
                        ? "border-[var(--color-accent)] text-[var(--color-on-accent)]"
                        : "border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]",
                    )}
                  >
                    {isActive && (
                      <m.span
                        layoutId="project-filter-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[var(--color-accent)]"
                      />
                    )}
                    <span className="relative">{cat}</span>
                    <span
                      className={cn(
                        "relative ml-2 tabular-nums",
                        isActive ? "opacity-70" : "text-[var(--color-text-faint)]",
                      )}
                    >
                      {String(countFor(cat)).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="mt-16 flex flex-col gap-24 lg:mt-20 lg:gap-32">
            <AnimatePresence mode="popLayout" initial={false}>
              {rows.map((project) => (
                <ShowcaseRow
                  key={project.slug}
                  project={project}
                  index={Math.max(filtered.indexOf(project), 0)}
                  hidden={!shownSlugs.has(project.slug)}
                />
              ))}
            </AnimatePresence>
          </div>

          <div className="mt-20 flex flex-wrap items-center justify-center gap-4">
            {full && remaining > 0 && (
              <Button
                variant="outline"
                size="lg"
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
              >
                Load {Math.min(PAGE_SIZE, remaining)} more
              </Button>
            )}
            {!full && (
              <Link
                href="/projects"
                className="group inline-flex min-h-11 items-center gap-3 rounded-full border border-[var(--color-border)] py-2 pl-6 pr-2 font-mono text-xs uppercase tracking-wider transition-colors hover:border-[var(--color-accent)]"
              >
                View full portfolio · {projects.length}
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--color-accent-fill)] text-[var(--color-on-accent)] transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            )}
          </div>
        </div>
      </section>
    </LayoutMotion>
  );
}

/** Three "What it does" cells: curated highlights, else facts from the record. */
function highlightsFor(project: ProjectCardData) {
  if (project.highlights?.length) return project.highlights.slice(0, 3);
  const stack = project.stack?.length ? project.stack : project.tags;
  return [
    { value: stack[0] ?? project.category, label: "Core technology" },
    { value: project.category, label: "Category" },
    project.year
      ? { value: project.year, label: "Shipped" }
      : { value: stack[1] ?? "Custom", label: "Also built with" },
  ];
}

/* ------------------------------------------------------------------ *
 * One zig-zag row: copy on one side, a large image on the other,
 * swapping sides on every row.
 * ------------------------------------------------------------------ */
function ShowcaseRow({
  project,
  index,
  hidden = false,
}: {
  project: ProjectCardData;
  index: number;
  /** In the HTML but not displayed (filtered out, or past "Load more"). */
  hidden?: boolean;
}) {
  const flip = index % 2 === 1;
  const hasLive = !!project.href && project.href !== "#" && !project.isPrivate;
  const hasGithub =
    !!project.github &&
    project.github !== "#" &&
    !project.isPrivate &&
    // A bare profile link is not this project's source.
    project.github.replace(/\/+$/, "").split("/").length > 4;
  // Admin-panel projects have no case-study page; send those to the live site.
  const caseStudy = project.hasCaseStudy
    ? `/projects/${project.slug}`
    : hasLive
      ? (project.href as string)
      : "/projects";
  const subtitle = project.subtitle ?? project.tags.slice(0, 3).join(" · ");
  const cover = project.images?.[0];
  const highlights = highlightsFor(project);

  return (
    <m.article
      layout="position"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      hidden={hidden}
      className={cn(
        "grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16",
        hidden && "!hidden",
      )}
    >
      {/* Copy */}
      <m.div
        initial={{ opacity: 0, x: flip ? 48 : -48 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: EASE }}
        className={cn("min-w-0", flip && "lg:order-2")}
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs tabular-nums text-[var(--color-text-faint)]">
            {pad(index)}
          </span>
          <span className="rounded-full border border-[var(--color-accent)]/40 bg-[var(--color-accent)]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--color-accent)]">
            {project.category}
          </span>
          {project.isPrivate && (
            <span className="flex items-center gap-1 rounded-full border border-[var(--color-border)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--color-text-faint)]">
              <Lock className="h-3 w-3" /> Private client
            </span>
          )}
        </div>

        <h3 className="mt-5 font-display text-3xl font-semibold tracking-tight text-[var(--color-text)] sm:text-4xl">
          <Link href={caseStudy} className="hover:text-[var(--color-accent)] transition-colors">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 font-display text-lg text-[var(--color-highlight)]">
          {subtitle}
        </p>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--color-text-muted)]">
          {project.description}
        </p>

        <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-faint)]">
          What it does
        </p>
        <dl className="mt-3 grid grid-cols-3 divide-x divide-[var(--color-border)] overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">
          {highlights.map((h, i) => (
            <m.div
              key={h.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 + i * 0.08, ease: EASE }}
              className="flex min-w-0 flex-col-reverse justify-end px-3 py-4 sm:px-5 sm:py-5"
            >
              <dt className="mt-1.5 text-xs leading-snug text-[var(--color-text-muted)]">
                {h.label}
              </dt>
              <dd className="break-words font-display text-base font-semibold leading-tight text-[var(--color-text)] sm:text-xl">
                {h.value}
              </dd>
            </m.div>
          ))}
        </dl>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href={caseStudy}
            className="group inline-flex min-h-11 items-center gap-3 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] py-1.5 pl-5 pr-1.5 text-sm font-medium transition-colors hover:border-[var(--color-accent)]"
          >
            {project.hasCaseStudy ? "Read case study" : "Visit project"}
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--color-accent-fill)] text-[var(--color-on-accent)] transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
          {hasLive && project.hasCaseStudy && (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 font-mono text-xs uppercase tracking-wider text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-accent)]"
            >
              Visit live <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {hasGithub && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source on GitHub`}
              className="grid h-11 w-11 place-items-center rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
        </div>
      </m.div>

      {/* Image */}
      <m.div
        initial={{ opacity: 0, x: flip ? -60 : 60, scale: 0.96 }}
        whileInView={{ opacity: 1, x: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
        className={cn("min-w-0", flip && "lg:order-1")}
      >
        <Link
          href={caseStudy}
          aria-label={`Read the ${project.title} case study`}
          className="group relative block aspect-[16/10] overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)]"
        >
          {cover ? (
            <Image
              src={projectImageSrc(cover)}
              alt={`${project.title} preview`}
              fill
              // Two columns of a 1320px container (px-12, gap-16) on lg+,
              // full container width below.
              sizes="(min-width: 1320px) 580px, (min-width: 1024px) calc(50vw - 80px), (min-width: 640px) calc(100vw - 64px), calc(100vw - 48px)"
              // Below the fold on both / and /projects at every viewport.
              loading="lazy"
              unoptimized={!isOptimizableImage(projectImageSrc(cover))}
              className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
            />
          ) : (
            <span className="absolute inset-0 grid place-items-center font-display text-2xl font-semibold text-[var(--color-text-faint)]">
              {project.title}
            </span>
          )}
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="absolute bottom-4 right-4 grid h-11 w-11 translate-y-3 place-items-center rounded-full bg-[var(--color-accent-fill)] text-[var(--color-on-accent)] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </Link>
      </m.div>
    </m.article>
  );
}
