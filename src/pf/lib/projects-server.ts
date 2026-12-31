import "server-only";

import { projects as staticProjects, type Project } from "@/pf/data/site";
import { projectSlugRedirects } from "@/pf/lib/project-redirects";
import { resolveApiUrl } from "@/pf/lib/backend-url";

/**
 * What a project card needs, and nothing more. The Projects section is a
 * client component, so every field here is serialized into the page's RSC
 * payload; the long case-study text (problem/solution/results) stays on the
 * server.
 */
export type ProjectCard = Pick<
  Project,
  | "slug"
  | "title"
  | "subtitle"
  | "category"
  | "tags"
  | "description"
  | "href"
  | "github"
  | "isPrivate"
  | "images"
  | "demoVideo"
  | "year"
  | "stack"
  | "highlights"
  | "problem"
  | "solution"
  | "results"
> & { hasCaseStudy: boolean; index?: number };

/** Hard cap on the backend call: a cold Render instance must never hold up the page. */
const API_TIMEOUT_MS = 3000;
const REVALIDATE_SECONDS = 3600;

/**
 * Slug generator for projects created via the admin panel, which live only in
 * the backend and have no `slug` field. Kept stable per title so the same
 * backend project always maps to the same slug.
 */
export function slugify(title: string): string {
  return (
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || `project-${Math.random().toString(36).slice(2, 8)}`
  );
}

/** Maps a backend project document into the frontend `Project` shape. */
function mapApiProject(p: Record<string, unknown>): Project {
  const slug = slugify(String(p.title ?? "Project"));
  return {
    slug: Object.hasOwn(projectSlugRedirects, slug) ? projectSlugRedirects[slug] : slug,
    title: String(p.title ?? "Untitled Project"),
    category: String(p.category ?? "AI Tool"),
    tags: Array.isArray(p.tags) ? p.tags.map(String) : [],
    description: String(p.description ?? ""),
    href: typeof p.href === "string" && p.href ? p.href : undefined,
    github: typeof p.github === "string" && p.github ? p.github : undefined,
    isPrivate: Boolean(p.isPrivate),
    images: typeof p.image === "string" && p.image ? [p.image] : undefined,
  };
}

async function fetchApiProjects(): Promise<Project[]> {
  try {
    const res = await fetch(`${resolveApiUrl()}/projects`, {
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(API_TIMEOUT_MS),
    });
    if (!res.ok) return [];
    const data = (await res.json()) as { projects?: Record<string, unknown>[] };
    return Array.isArray(data.projects) ? data.projects.map(mapApiProject) : [];
  } catch {
    // Backend cold, down or slow: render the static list.
    return [];
  }
}

function toCard(p: Project, hasCaseStudy: boolean): ProjectCard {
  return {
    slug: p.slug,
    title: p.title,
    subtitle: p.subtitle,
    category: p.category,
    tags: p.tags,
    description: p.description,
    href: p.href,
    github: p.github,
    isPrivate: p.isPrivate,
    images: p.images,
    demoVideo: p.demoVideo,
    year: p.year,
    stack: p.stack,
    highlights: p.highlights,
    problem: p.problem,
    solution: p.solution,
    results: p.results,
    hasCaseStudy,
  };
}

/**
 * All projects shown on the site: the curated static list from `data/site.ts`
 * plus any projects added through the admin panel, fetched server-side and
 * cached for an hour. Static projects take precedence on slug collisions so
 * their case-study data is never overwritten; only a missing live or GitHub
 * link is filled in from the backend.
 */
export async function getProjectCards(): Promise<ProjectCard[]> {
  const apiProjects = await fetchApiProjects();
  const seen = new Set(staticProjects.map((p) => p.slug));

  const cards = staticProjects.map((p) => {
    const apiMatch = apiProjects.find((a) => a.slug === p.slug);
    const merged = apiMatch
      ? {
          ...p,
          href: p.href && p.href !== "#" ? p.href : apiMatch.href,
          github: p.github && p.github !== "#" ? p.github : apiMatch.github,
        }
      : p;
    return toCard(merged, true);
  });
  for (const p of apiProjects) {
    if (!seen.has(p.slug)) {
      cards.push(toCard(p, false));
      seen.add(p.slug);
    }
  }
  return cards;
}
