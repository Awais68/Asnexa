import type { MetadataRoute } from "next";
import { company } from "@/content/site";
import { industries } from "@/content/industries";
import { projects } from "@/pf/data/projects";
import { publishedBlogPosts } from "@/pf/data/site";
import { articles, INSIGHTS_ENABLED } from "@/content/pages/insights";
import { pfServiceSlugs } from "./services/[slug]/PfServiceDetail";
import { asnexaServiceSlugs } from "./services/[slug]/AsnexaServiceDetail";

/**
 * Every public, indexable route, as an absolute URL on the canonical origin.
 * Left out on purpose: /admin/**, /design-system (noindex), and the in-repo
 * blog drafts until BLOG_ENABLED publishes them (publishedBlogPosts is empty
 * while it is off).
 *
 * Each entry lists the files its page is built from: the route folder plus
 * the content module that holds its copy. <lastmod> is the newest git commit
 * touching any of them. Site-wide modules (content/site.ts, the shared
 * components) are left out, or every page would move whenever they do.
 *
 * The dates come from next.config.ts, which reads git at build time and
 * inlines them: the worker re-renders this route per request and has no git.
 * The build date is the fallback for a file git has no history for.
 */
type Entry = { path: string; sources: string[] };

const PF_SERVICE = ["src/app/services/[slug]", "src/pf/data/service-pages.ts", "src/pf/data/site.ts"];
const ASNEXA_SERVICE = ["src/app/services/[slug]", "src/content/service-pages.ts", "src/content/services.ts"];

const entries: Entry[] = [
  { path: "/", sources: ["src/app/page.tsx", "src/content/pages/home.ts", "src/content/orbit.ts"] },
  { path: "/about", sources: ["src/app/about"] },
  { path: "/company/careers", sources: ["src/app/company/careers", "src/content/pages/careers.ts"] },
  { path: "/contact", sources: ["src/app/contact", "src/content/pages/contact.ts"] },
  { path: "/work", sources: ["src/app/work", "src/content/pages/work.ts"] },
  { path: "/projects", sources: ["src/app/projects/page.tsx", "src/pf/data/projects.ts"] },
  ...projects.map((p) => ({
    path: `/projects/${p.slug}`,
    sources: ["src/app/projects/[slug]", "src/pf/data/projects.ts"],
  })),
  { path: "/platform/stack", sources: ["src/app/platform/stack", "src/content/technology.ts"] },
  ...(INSIGHTS_ENABLED ? [{ path: "/insights", sources: ["src/app/insights", "src/content/pages/insights.ts"] }] : []),
  { path: "/blog", sources: ["src/app/blog/page.tsx", "src/pf/data/blog-external.ts"] },
  ...publishedBlogPosts.map((p) => ({ path: p.href, sources: ["src/app/blog/[slug]", "src/pf/data/site.ts"] })),
  { path: "/services", sources: ["src/app/services/(pf)/page.tsx", "src/pf/data/site.ts"] },
  // Bespoke service pages (real files that take precedence over [slug]).
  { path: "/services/enterprise-ai", sources: ["src/app/services/enterprise-ai", "src/content/enterprise-ai.ts"] },
  {
    path: "/services/ai-voice-agents",
    sources: ["src/app/services/ai-voice-agents", "src/content/pages/voice-agents.ts"],
  },
  {
    path: "/services/rag-chatbots",
    sources: ["src/app/services/rag-chatbots", "src/content/pages/rag-chatbots.ts"],
  },
  {
    path: "/services/custom-agents-automation",
    sources: ["src/app/services/custom-agents-automation", "src/content/service-pages.ts"],
  },
  {
    path: "/services/ai-agent-development",
    sources: ["src/app/services/(pf)/ai-agent-development", "src/pf/data/digital-fte.ts"],
  },
  {
    path: "/services/generative-ai-development",
    sources: ["src/app/services/(pf)/generative-ai-development", "src/pf/data/service-pages.ts"],
  },
  ...pfServiceSlugs.map((slug) => ({ path: `/services/${slug}`, sources: PF_SERVICE })),
  ...asnexaServiceSlugs.map((slug) => ({ path: `/services/${slug}`, sources: ASNEXA_SERVICE })),
  // Bespoke industry page with no entry in the industries list.
  { path: "/industries/marketing", sources: ["src/app/industries/marketing", "src/content/pages/marketing.ts"] },
  { path: "/industries/supply-chain", sources: ["src/app/industries/supply-chain", "src/content/pages/supply-chain.ts"] },
  ...industries.map((i) => ({
    path: `/industries/${i.slug}`,
    sources: ["src/app/industries/[slug]", "src/content/industries.ts"],
  })),
  ...articles
    .filter((a) => a.status === "published")
    .map((a) => ({
      path: `/insights/${a.slug}`,
      sources: ["src/app/insights/[slug]", "src/content/pages/insights.ts"],
    })),
];

const GIT_DATES: Record<string, number> = JSON.parse(process.env.SITEMAP_GIT_DATES || "{}");
const BUILD_DATE = new Date(process.env.SITEMAP_BUILD_DATE || 0);

/** Newest commit date of any file in `sources` (files or folders). */
function lastModified(sources: string[]): Date {
  let newest = 0;
  for (const [file, date] of Object.entries(GIT_DATES)) {
    if (date > newest && sources.some((s) => file === s || file.startsWith(`${s}/`))) newest = date;
  }
  return newest ? new Date(newest) : BUILD_DATE;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const seen = new Set<string>();
  return entries
    .filter(({ path }) => !seen.has(path) && seen.add(path))
    .map(({ path, sources }) => ({
      url: path === "/" ? company.siteUrl : `${company.siteUrl}${path}`,
      lastModified: lastModified(sources),
    }));
}
