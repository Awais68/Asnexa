import type { IndustryPageContent, ScreenKey } from "./types";
import { construction } from "./construction";
import { education } from "./education";
import { fashion } from "./fashion";
import { finance } from "./finance";
import { healthcare } from "./healthcare";
import { hospitality } from "./hospitality";
import { insurance } from "./insurance";
import { legal } from "./legal";
import { manufacturing } from "./manufacturing";
import { professionalServices } from "./professional-services";
import { realEstate } from "./real-estate";
import { retail } from "./retail";
import { sports } from "./sports";
import { transportation } from "./transportation";
import { travelTourism } from "./travel-tourism";

export type { IndustryBuild, IndustryPageContent, ScreenKey } from "./types";

const all: IndustryPageContent[] = [
  fashion,
  healthcare,
  legal,
  realEstate,
  sports,
  transportation,
  travelTourism,
  retail,
  finance,
  insurance,
  education,
  manufacturing,
  hospitality,
  construction,
  professionalServices,
];

const bySlug = new Map(all.map((p) => [p.slug, p]));

export function industryPage(slug: string): IndustryPageContent | undefined {
  return bySlug.get(slug);
}

/**
 * Product screens for the build tabs. Converted from public/agentic-ai/new
 * (the ChatGPT/Gemini-generated UI renders only; third-party images there
 * are deliberately not used). Each page picks four distinct keys.
 */
export const screens: Record<ScreenKey, { src: string; alt: string }> = {
  storefront: { src: "/industries/screens/storefront.webp", alt: "A storefront catalogue page listing coats with size, colour and price filters" },
  matching: { src: "/industries/screens/matching.webp", alt: "A three-way match screen comparing invoice, purchase order and receipt line by line" },
  inventory: { src: "/industries/screens/inventory.webp", alt: "An inventory sync console listing stock events and mismatches across channels" },
  ledger: { src: "/industries/screens/ledger.webp", alt: "A general ledger with a reconciliation panel showing matched and unmatched lines" },
  dashboard: { src: "/industries/screens/dashboard.webp", alt: "An admin dashboard with order totals, a fulfilment funnel and a claims list" },
  api: { src: "/industries/screens/api.webp", alt: "An API delivery console showing a webhook payload and its delivery log" },
  cms: { src: "/industries/screens/cms.webp", alt: "A CMS entry editor beside a live storefront preview" },
};

/** Photo-manifest keys for a page's slots, by the convention in types.ts. */
export const slotKeys = (slug: string) => ({
  hero: `industry-${slug}`,
  intro: `ind-${slug}-intro`,
  solution: (i: number) => `ind-${slug}-sol-${i + 1}`,
  who: (i: number) => `ind-${slug}-who-${i + 1}`,
});
