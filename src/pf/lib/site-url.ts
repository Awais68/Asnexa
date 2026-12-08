// The one canonical origin for every absolute URL the site emits: canonical
// tags, Open Graph, sitemap, robots, JSON-LD @ids and llms.txt. Set
// NEXT_PUBLIC_SITE_URL (in .env.production) to the apex domain; mixing hosts
// (www vs apex) splits ranking signals and breaks JSON-LD @id references.

export const DEFAULT_SITE_URL = "https://asnexatech.com";

/** Origin only, no trailing slash; falls back to the default when unusable. */
export function normalizeSiteUrl(raw: string | undefined): string {
  const value = raw?.trim();
  if (!value) return DEFAULT_SITE_URL;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return DEFAULT_SITE_URL;
    return url.origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

/** `/projects/x` → `https://asnexatech.com/projects/x`; `/` → the bare origin. */
export function absoluteUrl(path = "/"): string {
  if (path === "/" || path === "") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** The Person entity every page's structured data links back to. */
export const PERSON_ID = `${SITE_URL}/#person`;
