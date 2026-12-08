import type { Metadata } from "next";
import { socialMetadata } from "@/pf/lib/seo";
import { company } from "@/content/site";
import { enterpriseFaqs, enterpriseHero } from "@/content/enterprise-ai";
import { photo } from "@/lib/photos";
import { breadcrumbNode, graph, serviceNode } from "@/pf/lib/schema";
import { LdScript } from "@/pf/components/JsonLd";
import { GlassNav, SiteFooter, SvgDefs } from "@/components/kit";
import { GlassDefs } from "@/components/enterprise/GlassDefs";
import { MotionRoot } from "@/components/enterprise/MotionRoot";
import { EnterpriseHero } from "@/components/enterprise/EnterpriseHero";
import { PlatformMarquee } from "@/components/enterprise/PlatformMarquee";
import { StatsRow } from "@/components/enterprise/StatsRow";
import { Principle } from "@/components/enterprise/Principle";
import { Challenges } from "@/components/enterprise/Challenges";
import { Solutions } from "@/components/enterprise/Solutions";
import { Process } from "@/components/enterprise/Process";
import { EnterpriseFaq } from "@/components/enterprise/EnterpriseFaq";
import { EnterpriseCta } from "@/components/enterprise/EnterpriseCta";

/** The root layout's title template appends the brand to <title>; og/twitter titles need it spelled out. */
const pageTitle = "Enterprise AI Development Services";
const title = `${pageTitle} | ${company.name}`;
const PATH = "/services/enterprise-ai";
const description =
  "Enterprise AI from AsNexa Technologies: agents, RAG and automation built for real data, real users and real auditors, with governance in place from day one.";

export const metadata: Metadata = {
  title: pageTitle,
  description,
  alternates: { canonical: PATH },
  ...socialMetadata(PATH, title, description),
};

const serviceJsonLd = graph(
  serviceNode({
    path: PATH,
    name: pageTitle,
    description: enterpriseHero.lead,
    serviceType: "Enterprise AI development",
    audience: "Enterprises and regulated organisations",
  }),
  breadcrumbNode([
    ["Home", "/"],
    ["Services", "/services"],
    [pageTitle, PATH],
  ])
);

function FaqJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: enterpriseFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function EnterpriseAiPage() {
  return (
    <>
      <LdScript data={serviceJsonLd} />
      <FaqJsonLd />
      <GlassDefs />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="theme-root min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionRoot>
          <main id="main" tabIndex={-1} className="ent on-dark theme-dark outline-none">
            <EnterpriseHero photo={photo("service-mcp-integrations") ?? null} />
            <PlatformMarquee />
            <StatsRow />
            <Principle photo={photo("industry-professional-services") ?? null} />
            <Challenges />
            <Solutions photo={photo("service-ai-consulting") ?? null} />
            <Process />
            <EnterpriseFaq />
            <EnterpriseCta />
          </main>
        </MotionRoot>
        <SiteFooter />
      </div>
    </>
  );
}
