/**
 * Content model for the design system. Pages are data: a service or industry
 * page is one of these objects handed to an archetype template, which is how
 * 30+ pages come out of six layouts without duplicated markup.
 *
 * Rules that the types enforce by shape:
 *  - every figure carries its own `note`, so a number never stands alone
 *  - every challenge carries a non-empty `body` AND `answer`
 *  - every image slot carries a `photoKey` + `alt`, so no slot can render empty
 */
import type { LucideIcon } from "lucide-react";

/** A statistic. Keep `value` numeric for the count-up; strings render as-is. */
export interface Stat {
  value: number | string;
  prefix?: string;
  suffix?: string;
  label: string;
  /** One line of context. Required: a bare number is not a claim we can stand behind. */
  note: string;
}

export interface LogoItem {
  name: string;
  /** simple-icons export name, e.g. "siKubernetes". Omit for a monogram. */
  logo?: string;
}

export interface FaqEntry {
  q: string;
  a: string;
}

/** One of 7 named blockers. Both fields are required — no empty descriptions. */
export interface Challenge {
  title: string;
  body: string;
  /** How the blocker is handled, from week one. */
  answer: string;
}

export interface Capability {
  title: string;
  body: string;
  icon: IconKey;
  tags: string[];
}

export interface Phase {
  title: string;
  body: string;
  /** The artefact this phase hands over. */
  output: string;
  /** Rough duration, phrased as a range. */
  duration?: string;
}

export interface ImageSlot {
  /** Key into src/content/photos.json (see scripts/unsplash-queries.json). */
  photoKey: string;
  /** Specific, descriptive alt text. Use "" only for purely decorative art. */
  alt: string;
  caption?: string;
  /**
   * Optional local image served from /public. When set, it is used instead of
   * the Unsplash `photoKey` lookup. Lets a slot carry a curated project image
   * without a manifest entry.
   */
  src?: string;
}

export interface LinkItem {
  label: string;
  href: string;
  hint?: string;
  badge?: string;
}

export interface NavGroup {
  heading: string;
  links: LinkItem[];
}

export interface TimelineItem {
  title: string;
  body: string;
  meta?: string;
}

export interface BentoTile {
  title: string;
  body?: string;
  icon?: IconKey;
  /** Grid span on large screens. */
  span?: "1x1" | "2x1" | "1x2" | "2x2";
  image?: ImageSlot;
  stat?: Stat;
  href?: string;
}

export interface ShowcaseItem {
  index: string;
  title: string;
  body: string;
  image?: ImageSlot;
  tags?: string[];
  href?: string;
}

export interface PullQuote {
  text: string;
  attribution?: string;
}

/** Icon registry key. Keeps content files free of component imports. */
export type IconKey =
  | "activity"
  | "bot"
  | "boxes"
  | "cable"
  | "chart"
  | "compass"
  | "cpu"
  | "database"
  | "gauge"
  | "layers"
  | "lock"
  | "mic"
  | "network"
  | "radar"
  | "shield"
  | "sparkles"
  | "workflow";

export type IconMap = Record<IconKey, LucideIcon>;

/* ────────────────────────────────────────────────────────────────────────────
   Phase-one page types. Added as the first six kit pages landed; each one
   encodes the honesty rule that the page it serves kept getting wrong.
   ──────────────────────────────────────────────────────────────────────────── */

/**
 * A testimonial. `status` is required and has no default, so a quote cannot be
 * added without saying whether it is real: `"placeholder"` renders a visible
 * "example wording" label on the card itself, not just in a page comment.
 */
export interface Testimonial {
  quote: string;
  /** Role and sector only — never an invented person's name. */
  attribution: string;
  status: "placeholder" | "approved";
}

/**
 * One case snapshot. `basis` is required: it says where the numbers come from,
 * which for an illustrative scenario means saying that out loud.
 */
export interface CaseSnapshot {
  index: string;
  sector: string;
  title: string;
  challenge: string;
  approach: string;
  /** Outcome measures. Each still carries its own `note`. */
  measures: Stat[];
  /** e.g. "Illustrative scenario — not a delivered client engagement." */
  basis: string;
  stack: string[];
  image?: ImageSlot;
}

/**
 * An insight article. `status` drives whether the card is a link at all, so a
 * planned piece can be listed without linking into a 404.
 */
export interface Article {
  slug: string;
  title: string;
  dek: string;
  topic: string;
  minutes: number;
  status: "published" | "drafting";
  image?: ImageSlot;
  /** Full article metadata — present once the article has content. */
  author?: string;
  datePublished?: string;
  dateModified?: string;
  relatedService?: { label: string; href: string };
  /** Outline sections for table of contents. */
  sections?: string[];
  /** Body paragraphs — TODO placeholder until real content is written. */
  body?: string;
}

/** An open role. `status` behaves like Article's: no link until it is live. */
export interface Role {
  title: string;
  team: string;
  location: string;
  commitment: string;
  summary: string;
  status: "open" | "pipeline";
}
