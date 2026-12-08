/**
 * Shared content model. Each collection is typed so future routes
 * (/services/[slug], /industries/[slug], /technology, …) can reuse the same
 * records without reshaping data.
 */

export type IconName =
  | "globe"
  | "smartphone"
  | "workflow"
  | "phone"
  | "message"
  | "library"
  | "plug"
  | "compass"
  | "sparkle"
  | "stethoscope"
  | "scale"
  | "home"
  | "trophy"
  | "truck"
  | "plane"
  | "cart"
  | "landmark"
  | "graduation"
  | "factory"
  | "bed"
  | "hardhat"
  | "briefcase"
  | "layout"
  | "server"
  | "brain"
  | "mic"
  | "cloud"
  | "flag"
  | "shirt";

export type ServiceGroupId = "build" | "applied-ai" | "integrate-advise";

export interface ServiceGroup {
  id: ServiceGroupId;
  label: string;
  blurb: string;
}

export interface Service {
  slug: string;
  name: string;
  group: ServiceGroupId;
  icon: IconName;
  summary: string;
  /** Short, scannable deliverables. Avoids outcome or performance claims. */
  includes: string[];
  /** Shown in the homepage's top five. */
  top?: boolean;
  /** Set when copy is a placeholder awaiting client approval. */
  pendingApproval?: boolean;
  /** Future dedicated route. Not linked until the page exists. */
  futureRoute: `/services/${string}`;
}

export type IndustryStatus = "featured" | "proposed";

export interface IndustryMetric {
  value: string;
  label: string;
}

export interface IndustryCapability {
  title: string;
  description: string;
  icon: IconName;
}

export interface Industry {
  slug: string;
  name: string;
  icon: IconName;
  status: IndustryStatus;
  useCase: { title: string; description: string };
  /** A sample UI snippet shown on the illustrative card (fictional). */
  sampleChip: string;
  /** Relevant service slugs for routing the visitor to an inquiry. */
  services: string[];
  /** Guardrail note shown where the vertical touches regulated advice. */
  guardrail?: string;
  palette: { from: string; to: string; accent: string };
  futureRoute: `/industries/${string}`;
  /** The page's H1. Must name the industry, e.g. "AI Lead Follow-Up for Real Estate". */
  h1: string;
  /** Page part of <title>; the layout template appends the brand. 8–43 chars. */
  metaTitle: string;
  /** Meta description, 120–160 chars. */
  seoDescription: string;
  /** Rich detail-page content. */
  headline?: string;
  subhead?: string;
  metrics?: IndustryMetric[];
  capabilities?: IndustryCapability[];
  outcomes?: string[];
}

export interface TechItem {
  name: string;
  /** simple-icons export name, e.g. "siReact". Omit to show a monogram. */
  logo?: string;
}

export interface TechCategory {
  id: string;
  name: string;
  description: string;
  /** Illustrative examples only; final stack is chosen per project. */
  items: TechItem[];
}

export interface Region {
  code: string;
  name: string;
  /** Example countries. Not a claim of local offices. */
  countries: string[];
  collaboration: string;
}

export interface FaqItem {
  q: string;
  a: string;
}
