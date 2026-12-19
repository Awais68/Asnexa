import type { Metadata } from "next";
import { DigitalFteHero } from "@/pf/components/sections/digital-fte-hero";
import { DigitalFtePageContent } from "@/pf/components/sections/digital-fte-page";
import { AnswerFirst } from "@/components/kit";
import { fteFaqs } from "@/pf/data/digital-fte";
import { serviceDetails } from "@/pf/data/site";
import { buildPageMetadata } from "@/pf/lib/seo";
import { SITE_URL } from "@/pf/lib/site-url";
import { serializeJsonLd } from "@/pf/lib/json-ld";
import { breadcrumbNode, graph, offersFromTiers, serviceNode } from "@/pf/lib/schema";

const PATH = "/services/ai-agent-development";

const service = serviceDetails.find((s) => s.slug === "ai-agent-development")!;

export const metadata: Metadata = buildPageMetadata({
  title: "Digital FTE (AI Employee) Development",
  description: service.seoDescription ?? service.description,
  path: PATH,
});

// The pricing tiers render on this page (DigitalFtePageContent), so the
// offers match what a visitor sees.
const serviceJsonLd = graph(
  serviceNode({
    path: PATH,
    name: "Digital FTE (AI Employee) Development",
    description:
      "Design and build of Digital FTEs: AI employees that own a business role end to end, working inside existing systems with scoped permissions, human approval gates, and a full audit trail.",
    serviceType: "AI Agent Development",
    offers: offersFromTiers(service.pricing, `${SITE_URL}${PATH}`),
  }),
  breadcrumbNode([
    ["Home", "/"],
    ["Services", "/services"],
    ["Digital FTE (AI Employee) Development", PATH],
  ])
);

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
      <AnswerFirst
        question="What does an AI agent development service build?"
        answer="Custom AI agents combine a model with approved data and tools to carry out bounded tasks in business workflows. The project defines what actions the agent may take, what needs human review, how behavior is evaluated and when work is handed to a person."
        relatedLinks={[
          { label: "MCP integrations", href: "/services/mcp-integrations" },
          { label: "AI workflow automation", href: "/services/ai-automation" },
        ]}
      />
      <DigitalFtePageContent />
    </>
  );
}
