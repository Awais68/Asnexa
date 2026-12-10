import { notFound } from "next/navigation";
import { serviceDetails } from "@/pf/data/site";
import { buildPageMetadata } from "@/pf/lib/seo";
import { ServiceDetailTemplate } from "@/pf/components/service-detail-template";
import { ServicePageTemplate } from "@/pf/components/sections/service-page-template";
import { getServicePage } from "@/pf/data/service-pages";
import { SITE_URL } from "@/pf/lib/site-url";
import { serializeJsonLd } from "@/pf/lib/json-ld";
import { SERVICE_SLUG_REDIRECTS } from "@/pf/lib/service-redirects";
import { breadcrumbNode, graph, offersFromTiers, serviceNode } from "@/pf/lib/schema";


// These slugs have their own bespoke routes under /services, skip them here so
// no two pages claim the same path at build time.
const BESPOKE_SLUGS = ["generative-ai-development", "ai-agent-development", "custom-agents-automation"];

/**
 * The portfolio service slugs this component can render. Exported so the
 * merged /services/[slug] handler can prerender them and route to the right
 * catalogue.
 */
export const pfServiceSlugs = serviceDetails
  .filter((s) => !BESPOKE_SLUGS.includes(s.slug) && !(s.slug in SERVICE_SLUG_REDIRECTS))
  .map((s) => s.slug);

export function pfServiceMeta(slug: string) {
  const service = serviceDetails.find((s) => s.slug === slug);
  if (!service) return null;
  return buildPageMetadata({
    title: service.metaTitle ?? service.title,
    description: service.seoDescription ?? service.description,
    path: `/services/${service.slug}`,
  });
}

/**
 * A portfolio-authored service page. Carries no chrome of its own — the
 * merged route wraps it in <PfShell>, which supplies the nav, footer and the
 * `data-pf` scope the portfolio tokens need.
 */
export function PfServiceDetail({ slug }: { slug: string }) {
  const service = serviceDetails.find((s) => s.slug === slug);
  if (!service) notFound();

  // Services with long-form content get the full landing page; anything else
  // still falls back to the compact template, which is the only one of the
  // two that renders the pricing tiers. Offers go into the schema only when
  // the prices are on the page.
  const content = getServicePage(service.slug);
  const path = `/services/${service.slug}`;

  const jsonLd = graph(
    serviceNode({
      path,
      name: service.title,
      description: service.seoDescription ?? service.description,
      serviceType: service.title,
      offers: content ? [] : offersFromTiers(service.pricing, `${SITE_URL}${path}`),
    }),
    breadcrumbNode([
      ["Home", "/"],
      ["Services", "/services"],
      [service.title, path],
    ])
  );

  const faqJsonLd = service.faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${SITE_URL}/services/${service.slug}#faq`,
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      }
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
        />
      )}
      {content ? (
        <ServicePageTemplate content={content} />
      ) : (
        <ServiceDetailTemplate service={service} />
      )}
    </>
  );
}
