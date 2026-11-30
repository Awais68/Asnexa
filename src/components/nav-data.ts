import { services, serviceGroups } from "@/content/services";
import { featuredIndustries, proposedIndustries } from "@/content/industries";
import { techCategories } from "@/content/technology";

/**
 * Navigation model. Every enabled href resolves to an anchor on the phase-one
 * homepage. Future routes are documented in README, not linked.
 */
export interface NavLink {
  label: string;
  href: string;
  hint?: string;
  badge?: string;
}
export interface NavColumn {
  heading: string;
  links: NavLink[];
}
export interface MegaMenu {
  id: "services" | "industries" | "tech";
  label: string;
  intro: string;
  columns: NavColumn[];
  featured: { eyebrow: string; title: string; text: string; href: string; cta: string };
}

export const megaMenus: MegaMenu[] = [
  {
    id: "services",
    label: "Services",
    intro: "Product engineering and applied AI, grouped by what you need done.",
    columns: serviceGroups.map((g) => ({
      heading: g.label,
      links: services
        .filter((s) => s.group === g.id)
        .map((s) => ({
          label: s.name,
          href: s.pendingApproval ? `#service-${s.slug}` : `/services/${s.slug}`,
          hint: s.pendingApproval ? "Description coming soon" : s.includes.slice(0, 2).join(" · "),
        })),
    })),
    featured: {
      eyebrow: "Enterprise",
      title: "Enterprise AI Development",
      text: "Governance, audit trails, legacy integration and an operating model for after launch.",
      href: "/services/enterprise-ai",
      cta: "Explore Enterprise AI",
    },
  },
  {
    id: "industries",
    label: "Industries",
    intro: "One concrete use case per industry. Proposed verticals are marked.",
    columns: [
      {
        heading: "Featured",
        links: featuredIndustries.map((i) => ({ label: i.name, href: `#industry-${i.slug}`, hint: i.useCase.title })),
      },
      {
        heading: "Also exploring",
        links: proposedIndustries.map((i) => ({
          label: i.name,
          href: `#industry-${i.slug}`,
          hint: i.useCase.title,
          badge: "Proposed",
        })),
      },
    ],
    featured: {
      eyebrow: "Featured",
      title: "Industry use cases",
      text: "Flip through the six featured industries, from appointment routing to shipment updates.",
      href: "#industries",
      cta: "Explore industries",
    },
  },
  {
    id: "tech",
    label: "Our Tech",
    intro: "Stacks chosen per project. Examples are illustrative.",
    columns: [
      {
        heading: "Capabilities",
        links: techCategories.map((t) => ({ label: t.name, href: `#tech-${t.id}`, hint: t.items.slice(0, 3).map((x) => x.name).join(", ") })),
      },
    ],
    featured: {
      eyebrow: "How we work",
      title: "Discover → Prototype → Build → Launch",
      text: "A delivery rhythm with review checkpoints, so you see working software early.",
      href: "#about",
      cta: "See our approach",
    },
  },
];

export const simpleLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "ROI", href: "#roi" },
  { label: "All Services", href: "/services" },
];
