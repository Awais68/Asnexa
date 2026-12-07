import type { Metadata } from "next";
import { DigitalFteHero } from "@/pf/components/sections/digital-fte-hero";
import { DigitalFtePageContent } from "@/pf/components/sections/digital-fte-page";
import { fteFaqs } from "@/pf/data/digital-fte";
import { serviceDetails } from "@/pf/data/site";
import { buildPageMetadata } from "@/pf/lib/seo";
import { SITE_URL } from "@/pf/lib/site-url";
import { serializeJsonLd } from "@/pf/lib/json-ld";

const PATH = "/services/ai-agent-development";

export const metadata: Metadata = buildPageMetadata({
  title: "Digital FTE (AI Employee) Development",
  description:
    "Digital FTEs are AI employees that own a role end to end. They observe, decide, act in your systems, and log every step. Scoped, permissioned, and supervised builds on OpenAI Agents SDK, LangGraph, and n8n.",
  path: PATH,
});

const service = serviceDetails.find((s) => s.slug === "ai-agent-development")!;

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}${PATH}#service`,
  name: "Digital FTE (AI Employee) Development",
  description:
    "Design and build of Digital FTEs: AI employees that own a business role end to end, working inside existing systems with scoped permissions, human approval gates, and a full audit trail.",
  url: `${SITE_URL}${PATH}`,
  serviceType: "AI Agent Development",
  provider: {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: "Awais Niaz",
  },
  author: { "@id": `${SITE_URL}/#person` },
  areaServed: ["Worldwide"],
  offers: service.pricing.map((tier) => ({
    "@type": "Offer",
    name: tier.name,
    price: tier.price.replace(/[^0-9.,]/g, ""),
    priceCurrency: "USD",
    description: tier.features.join(" · "),
  })),
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE_URL}${PATH}#faq`,
  mainEntity: fteFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export default function DigitalFteServicePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />
      <DigitalFteHero />
      <DigitalFtePageContent />
    </>
  );
}
