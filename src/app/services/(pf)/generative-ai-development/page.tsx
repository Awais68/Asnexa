import type { Metadata } from "next";
import { ServicePageTemplate } from "@/pf/components/sections/service-page-template";
import { getServicePage } from "@/pf/data/service-pages";
import { serviceDetails } from "@/pf/data/site";
import { buildPageMetadata } from "@/pf/lib/seo";
import { SITE_URL } from "@/pf/lib/site-url";
import { serializeJsonLd } from "@/pf/lib/json-ld";
import { breadcrumbNode, graph, serviceNode } from "@/pf/lib/schema";

const PATH = "/services/generative-ai-development";

export const metadata: Metadata = buildPageMetadata({
  title: "Generative AI Development",
  description:
    "Custom LLM applications, RAG systems, and AI-powered products built for production. From fine-tuned models to multi-agent workflows, all spec-driven GenAI development.",
  path: PATH,
});

const service = serviceDetails.find((s) => s.slug === "generative-ai-development")!;
const content = getServicePage("generative-ai-development")!;

// No pricing is rendered on this page, so the schema carries no offers.
const serviceJsonLd = graph(
  serviceNode({
    path: PATH,
    name: service.title,
    description: service.seoDescription ?? service.description,
    serviceType: "Generative AI Development",
  }),
  breadcrumbNode([
    ["Home", "/"],
    ["Services", "/services"],
    [service.title, PATH],
  ])
);

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE_URL}${PATH}#faq`,
  mainEntity: service.faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export default function GenerativeAIServicePage() {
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
      <ServicePageTemplate content={content} />
    </>
  );
}
