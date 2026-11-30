import type { MetadataRoute } from "next";
import { company } from "@/content/site";
import { industries } from "@/content/industries";

/** Only real, published routes. */
const publishedRoutes = ["/", "/services/enterprise-ai", ...industries.map((i) => `/industries/${i.slug}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  if (!company.siteUrl) return [];
  return publishedRoutes.map((path) => ({
    url: new URL(path, company.siteUrl!).toString(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
