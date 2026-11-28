import type { MetadataRoute } from "next";
import { company } from "@/content/site";

/**
 * Indexing is opt-in: set NEXT_PUBLIC_SITE_URL and NEXT_PUBLIC_ALLOW_INDEXING=true
 * only on the approved production deployment.
 */
export default function robots(): MetadataRoute.Robots {
  if (!company.allowIndexing || !company.siteUrl) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${company.siteUrl}/sitemap.xml`,
  };
}
