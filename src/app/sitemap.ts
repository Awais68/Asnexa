import type { MetadataRoute } from "next";
import { company } from "@/content/site";
import { industries } from "@/content/industries";
import { projects } from "@/pf/data/projects";
import { publishedBlogPosts } from "@/pf/data/site";
import { pfServiceSlugs } from "./services/[slug]/PfServiceDetail";
import { asnexaServiceSlugs } from "./services/[slug]/AsnexaServiceDetail";

// Shared catalogs back many pages. Until they carry per-entry revision dates,
// omit optional lastmod rather than publishing a deployment timestamp.
const paths = [
  "/",
  "/about",
  "/company/careers",
  "/contact",
  "/work",
  "/projects",
  ...projects.map((project) => `/projects/${project.slug}`),
  "/platform/stack",
  "/insights",
  "/insights/enterprise-rag-implementation-guide",
  "/insights/enterprise-voice-ai-deployment-guide",
  "/blog",
  ...publishedBlogPosts.map((post) => post.href),
  "/services",
  "/services/enterprise-ai",
  "/services/ai-voice-agents",
  "/services/rag-chatbots",
  "/services/custom-agents-automation",
  "/services/ai-agent-development",
  "/services/generative-ai-development",
  ...pfServiceSlugs.map((slug) => `/services/${slug}`),
  ...asnexaServiceSlugs.map((slug) => `/services/${slug}`),
  "/industries/marketing",
  "/industries/supply-chain",
  ...industries.map((industry) => `/industries/${industry.slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return Array.from(new Set(paths), (path) => ({
    url: path === "/" ? company.siteUrl : `${company.siteUrl}${path}`,
  }));
}
