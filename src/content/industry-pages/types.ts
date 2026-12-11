import type { FaqEntry } from "@/content/ds/kit-types";

/**
 * Long-form content for one /industries/[slug] page. The shared template in
 * src/components/industry/ renders every vertical from one of these, so a new
 * industry is a content file, not a new page.
 *
 * Photos are not named here: each slot is keyed by convention in
 * scripts/unsplash-queries.json (`ind-<slug>-intro`, `ind-<slug>-sol-1..4`,
 * `ind-<slug>-who-1..3`, hero `industry-<slug>`), so every slot is a distinct
 * licensed photo and no page can show the same image twice.
 *
 * Figures follow the site rule: a number is either a target the system is
 * designed to hit (said so in its `note`) or it is not published.
 */

/** Product screens from public/industries/screens, used by the build tabs. */
export type ScreenKey =
  | "storefront"
  | "matching"
  | "inventory"
  | "ledger"
  | "dashboard"
  | "api"
  | "cms";

export interface IndustryPageStat {
  value: number | string;
  prefix?: string;
  suffix?: string;
  label: string;
  /** Required: what the figure is (a design target, a coverage rule…). */
  note: string;
}

export interface IndustrySolution {
  title: string;
  body: string;
  /** Exactly four short features, rendered as a 2×2 grid of chips. */
  points: { title: string; body: string }[];
  /** Alt text for the row's photo (`ind-<slug>-sol-<n>`). */
  alt: string;
}

export interface IndustryBuild {
  /** Tab label, 1–3 words. */
  label: string;
  title: string;
  body: string;
  bullets: string[];
  screen: ScreenKey;
}

export interface IndustryPageContent {
  slug: string;
  /** Lower-case noun used inside sentences: "fashion", "real estate". */
  noun: string;
  heroEyebrow: string;
  heroLead: string;
  /** Alt text for the hero photo (`industry-<slug>`). */
  heroAlt: string;
  /**
   * Optional curated local images (served from /public), by slot. Any slot set
   * here overrides its Unsplash manifest key; omitted slots fall back to the
   * synced photo. `solutions` and `who` are positional, matching the arrays
   * below; a `null`/`undefined` entry keeps that row's synced photo.
   */
  localPhotos?: {
    hero?: string;
    /** Backdrop image rendered inside the hero organic shape (behind the scrim). */
    organic?: string;
    intro?: string;
    solutions?: (string | null | undefined)[];
    who?: (string | null | undefined)[];
  };
  intro: {
    title: string;
    /** Trailing words of the title painted in the accent colour. */
    highlight: string;
    paragraphs: string[];
    alt: string;
  };
  impact: { title: string; highlight: string; intro: string; stats: IndustryPageStat[] };
  solutions: IndustrySolution[];
  builds: IndustryBuild[];
  benefits: { title: string; body: string }[];
  who: { title: string; body: string; alt: string }[];
  faqs: FaqEntry[];
  /** Slugs from src/pf/data/projects.ts, most relevant first. */
  projects: string[];
  cta: { title: string; body: string };
}
