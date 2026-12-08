import type { MetadataRoute } from "next";
import { company } from "@/content/site";
import { industries } from "@/content/industries";
import { projects } from "@/pf/data/projects";
import { publishedBlogPosts } from "@/pf/data/site";
import { pfServiceSlugs } from "./services/[slug]/PfServiceDetail";
import { asnexaServiceSlugs } from "./services/[slug]/AsnexaServiceDetail";

/**
 * Every public, indexable route, as an absolute URL on the canonical origin.
 * Left out on purpose: /admin/**, /design-system (noindex), and the in-repo
 * blog drafts until BLOG_ENABLED publishes them (publishedBlogPosts is empty
 * while it is off).
 */
const publishedRoutes = [
  "/",
  "/about",
  "/company/about",
  "/company/careers",
  "/contact",
  "/work",
  "/projects",
  ...projects.map((p) => `/projects/${p.slug}`),
  "/case-studies",
  "/skills",
  "/platform/stack",
  "/insights",
  "/blog",
  ...publishedBlogPosts.map((p) => p.href),
  "/services",
  // Bespoke service pages (real files that take precedence over [slug]).
  "/services/enterprise-ai",
  "/services/ai-voice-agents",
  "/services/ai-agent-development",
  "/services/generative-ai-development",
  ...pfServiceSlugs.map((slug) => `/services/${slug}`),
  ...asnexaServiceSlugs.map((slug) => `/services/${slug}`),
  ...industries.map((i) => `/industries/${i.slug}`),
];

const priorityFor = (path: string) =>
  path === "/" ? 1 : path === "/contact" || path === "/services" ? 0.9 : 0.7;

const unique = [...new Set(publishedRoutes)];

export default function sitemap(): MetadataRoute.Sitemap {
  return unique.map((path) => ({
    url: path === "/" ? company.siteUrl : `${company.siteUrl}${path}`,
    changeFrequency: "monthly",
    priority: priorityFor(path),
  }));
}
