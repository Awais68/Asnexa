import { services } from "./services";
import { industries } from "./industries";
import type { OrbitItem } from "@/components/sections/Orbit";

/**
 * Nodes for the homepage Orbit diagram, derived from the service and industry
 * content — never hand-listed, so adding a service adds a node to the ring.
 *
 * A service whose copy is still awaiting approval has no detail page yet, so it
 * points at the services index rather than a route that would 404.
 */
export const orbitServices: OrbitItem[] = services.map((s) => ({
  slug: s.slug,
  name: s.name,
  icon: s.icon,
  href: s.pendingApproval ? "/services" : `/services/${s.slug}`,
  summary: s.summary,
}));

export const orbitIndustries: OrbitItem[] = industries.map((i) => ({
  slug: i.slug,
  name: i.name,
  icon: i.icon,
  href: `/industries/${i.slug}`,
  summary: i.useCase.description,
}));
