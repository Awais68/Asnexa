import type { MetadataRoute } from "next";
import { company } from "@/content/site";
import { services } from "@/content/services";
import { industries } from "@/content/industries";

const serviceRoutes = services
  .filter((s) => !s.pendingApproval)
  .map((s) => `/services/${s.slug}`);

const publishedRoutes = [
  "/",
  "/contact",
  "/company/about",
  "/company/careers",
  "/work",
  "/platform/stack",
  "/insights",
  "/services",
  ...serviceRoutes,
  "/services/enterprise-ai",
  ...industries.map((i) => `/industries/${i.slug}`),
];

/** Rough priority bands. /design-system is noindex and never listed. */
const priorityFor = (path: string) =>
  path === "/" ? 1 : path === "/contact" || path === "/services" ? 0.9 : 0.7;

const unique = [...new Set(publishedRoutes)];

export default function sitemap(): MetadataRoute.Sitemap {
  if (!company.siteUrl) return [];
  return unique.map((path) => ({
    url: new URL(path, company.siteUrl!).toString(),
    changeFrequency: "monthly",
    priority: priorityFor(path),
  }));
}
