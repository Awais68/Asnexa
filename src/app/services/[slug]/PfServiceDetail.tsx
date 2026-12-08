import { notFound } from "next/navigation";
import { serviceDetails } from "@/pf/data/site";
import { buildPageMetadata } from "@/pf/lib/seo";
import { ServiceDetailTemplate } from "@/pf/components/service-detail-template";
import { ServicePageTemplate } from "@/pf/components/sections/service-page-template";
import { getServicePage } from "@/pf/data/service-pages";
import { SITE_URL } from "@/pf/lib/site-url";
import { serializeJsonLd } from "@/pf/lib/json-ld";
import { SERVICE_SLUG_REDIRECTS } from "@/pf/lib/service-redirects";


// These slugs have their own bespoke routes under /services, skip them here so
// no two pages claim the same path at build time.
const BESPOKE_SLUGS = ["generative-ai-development", "ai-agent-development"];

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
    title: service.title,
    description: service.description,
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

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/services/${service.slug}#service`,
    name: service.title,
    description: service.description,
    url: `${SITE_URL}/services/${service.slug}`,
    provider: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Awais Niaz",
    },
    areaServed: ["Worldwide"],
    offers: service.pricing.map((tier) => ({
      "@type": "Offer",
      name: tier.name,
      price: tier.price.replace(/[^0-9.,]/g, ""),
      priceCurrency: "USD",
      description: tier.features.join(" · "),
    })),
  };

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

  // Services with long-form content get the full landing page; anything else
  // still falls back to the compact template.
  const content = getServicePage(service.slug);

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
