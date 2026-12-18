// Shared schema.org builders. Every page that emits structured data takes its
// Organization, founder Person and Service shapes from here, so the entity
// graph stays identical across the two catalogues (pf and Asnexa).
//
// Entity model:
//   Organization (#organization) "AsNexa Technologies"
//     └─ founder: Person (#person) "Awais Niaz"
//   Service.provider → the Organization, everywhere.
import { SITE_URL, PERSON_ID, absoluteUrl } from "./site-url.ts";
import { profile } from "../data/site.ts";
import { company } from "../../content/site.ts";

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const ORG_NAME = "AsNexa Technologies";
// Keep Organization contact fields sourced from the same verified values
// rendered on /contact. An unpublished/unknown value is omitted from JSON-LD.
export const ORG_EMAIL = profile.email || null;
export const ORG_PHONE = profile.phone || null;
export const ORG_LOGO = `${SITE_URL}/brand/asnexa-mark-256.png`;
export const ORG_DESCRIPTION =
  "AsNexa Technologies is an applied AI studio founded by Awais Niaz. We build voice agents, chatbots, RAG assistants and workflow automations, plus the web and mobile products that run them.";
/** Verified company profiles only. Founder profiles belong on the Person. */
export const ORG_SAME_AS = company.sameAs;

const FOUNDER_SAME_AS = [
  profile.social.linkedin,
  profile.social.github,
];

/** The founder, in full. Rendered on / and /about. */
export function founderPerson() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: profile.name,
    url: absoluteUrl("/about"),
    image: `${SITE_URL}/shaikh.png`,
    jobTitle: "Founder",
    description:
      "Awais Niaz founded AsNexa Technologies, an applied AI studio. He leads the engineering of its AI agents, voice agents, RAG systems and the Next.js products they run inside.",
    worksFor: { "@id": ORG_ID },
    homeLocation: { "@type": "Place", name: "Pakistan" },
    knowsLanguage: ["English"],
    sameAs: FOUNDER_SAME_AS,
    knowsAbout: [
      "AI agents",
      "Voice AI agents",
      "Retrieval-augmented generation",
      "Workflow automation",
      "OpenAI Agents SDK",
      "LangGraph",
      "Next.js",
      "TypeScript",
      "Python",
    ],
  };
}

/** A short founder node for nesting inside Organization.founder. */
function founderRef() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: profile.name,
    url: absoluteUrl("/about"),
    sameAs: FOUNDER_SAME_AS,
  };
}

/** The full Organization node. */
export function organizationNode() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: ORG_NAME,
    alternateName: "AsNexa",
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: ORG_LOGO, width: 256, height: 256 },
    image: ORG_LOGO,
    description: ORG_DESCRIPTION,
    ...(ORG_EMAIL ? { email: ORG_EMAIL } : {}),
    ...(ORG_PHONE ? { telephone: ORG_PHONE } : {}),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        ...(ORG_EMAIL ? { email: ORG_EMAIL } : {}),
        ...(ORG_PHONE ? { telephone: ORG_PHONE } : {}),
        url: absoluteUrl("/contact"),
        availableLanguage: ["English"],
        areaServed: "Worldwide",
      },
    ],
    founder: founderRef(),
    foundingLocation: { "@type": "Place", name: "Pakistan" },
    areaServed: "Worldwide",
    sameAs: ORG_SAME_AS,
    // TODO: Add PostalAddress only after the owner supplies a verified public
    // business address. The current site states Pakistan/remote, not a street address.
  };
}

/** The WebSite node; its publisher is the Organization. */
export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: ORG_NAME,
    url: SITE_URL,
    description: ORG_DESCRIPTION,
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}

/**
 * The site-wide graph: Organization + WebSite, rendered once by the root
 * layout on every page. Page-level graphs (Service, Person, BreadcrumbList,
 * FAQPage…) point at these by @id instead of repeating them.
 */
export function siteGraph() {
  return graph(organizationNode(), websiteNode());
}

/**
 * Service.provider on every service page: the Organization by @id, with
 * enough inline that the page's graph stands on its own.
 */
export function providerOrganization() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: ORG_NAME,
    url: SITE_URL,
    logo: ORG_LOGO,
    ...(ORG_EMAIL ? { email: ORG_EMAIL } : {}),
    ...(ORG_PHONE ? { telephone: ORG_PHONE } : {}),
    founder: founderRef(),
    sameAs: ORG_SAME_AS,
  };
}

export type PriceTier = { name: string; price: string; unit?: string; features: string[] };

/** "$2,500" → 2500. Null when the string holds no number. */
export function numericPrice(price: string): number | null {
  const n = Number(price.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : null;
}

/**
 * Offers for tiers that are visible on the page. Never call this for a page
 * that does not render the prices: structured data must match the page.
 */
export function offersFromTiers(tiers: PriceTier[], url: string) {
  return tiers.flatMap((tier) => {
    const price = numericPrice(tier.price);
    if (price === null) return [];
    const monthly = /month/i.test(tier.unit ?? "");
    return [
      {
        "@type": "Offer",
        name: tier.name,
        price,
        priceCurrency: "USD",
        url,
        description: tier.features.join(" · "),
        ...(monthly
          ? {
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                price,
                priceCurrency: "USD",
                unitText: "MONTH",
              },
            }
          : {}),
      },
    ];
  });
}

export function serviceNode(input: {
  path: string;
  name: string;
  description: string;
  serviceType?: string;
  audience?: string;
  offers?: unknown[];
  extra?: Record<string, unknown>;
}) {
  const url = absoluteUrl(input.path);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: input.name,
    description: input.description,
    url,
    ...(input.serviceType ? { serviceType: input.serviceType } : {}),
    provider: providerOrganization(),
    areaServed: "Worldwide",
    ...(input.audience
      ? { audience: { "@type": "BusinessAudience", audienceType: input.audience } }
      : {}),
    ...(input.offers && input.offers.length ? { offers: input.offers } : {}),
    ...(input.extra ?? {}),
  };
}

/** Breadcrumb from [name, path] pairs; the last item is the current page. */
export function breadcrumbNode(trail: [string, string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: absoluteUrl(path),
    })),
  };
}

/** A CollectionPage whose main entity is an ordered list of links. */
export function collectionPageNode(input: {
  path: string;
  name: string;
  description: string;
  items: { name: string; url: string }[];
}) {
  const url = absoluteUrl(input.path);
  return {
    "@type": "CollectionPage",
    "@id": `${url}#webpage`,
    url,
    name: input.name,
    description: input.description,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: input.items.length,
      itemListElement: input.items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        url: item.url,
      })),
    },
  };
}

/** Wraps nodes in one @graph document. */
export function graph(...nodes: unknown[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
