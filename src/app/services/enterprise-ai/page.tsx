import type { Metadata } from "next";
import { socialMetadata } from "@/pf/lib/seo";
import { company } from "@/content/site";
import { enterpriseFaqs, enterpriseHero } from "@/content/enterprise-ai";
import { breadcrumbNode, graph, serviceNode } from "@/pf/lib/schema";
import { LdScript } from "@/pf/components/JsonLd";
import { AnswerFirst, CTABand, Faq, FaqJsonLd, GlassNav, MotionProvider, SiteFooter, SvgDefs } from "@/components/kit";
import "@/components/enterprise/enterprise.css";
import { EnterpriseHero } from "@/components/enterprise/EnterpriseHero";
import { PlatformMarquee } from "@/components/enterprise/PlatformMarquee";
import { StatsRow } from "@/components/enterprise/StatsRow";
import { Principle } from "@/components/enterprise/Principle";
import { Challenges } from "@/components/enterprise/Challenges";
import { Solutions } from "@/components/enterprise/Solutions";
import { Process } from "@/components/enterprise/Process";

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

export default function EnterpriseAiPage() {
  return (
    <>
      <LdScript data={serviceJsonLd} />
      <FaqJsonLd items={enterpriseFaqs} />
      <div className="theme-root min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionProvider>
          <main id="main" tabIndex={-1} className="outline-none">
            <EnterpriseHero />
            <AnswerFirst
              question="What does enterprise AI development include?"
              answer="Enterprise AI development connects AI systems to organizational data, software and workflows, with access rules, evaluation, oversight and a plan for operation. Depending on the use case, the work can include AI agents, RAG assistants, workflow automation or model integration."
              relatedLinks={[
                { label: "AI agent development", href: "/services/ai-agent-development" },
                { label: "RAG chatbot development", href: "/services/rag-chatbots" },
                { label: "AI workflow automation", href: "/services/ai-automation" },
              ]}
            />
            <PlatformMarquee />
            <StatsRow />
            <Principle />
            <Challenges />
            <Solutions />
            <Process />
            <Faq id="ent-faq" eyebrow="Enterprise AI, answered" title="Frequently Asked Questions" items={enterpriseFaqs} />
            <CTABand
              title="Ready to build AI that works in production?"
              body="Tell us the workflow and the outcome you need. We will map where AI returns the most and what it takes to run it safely."
              primary={{ label: "Book an enterprise AI assessment", href: "/contact" }}
              secondary={{ label: "See the service lines", href: "#solutions" }}
              footnote="One call, no pitch deck, and a clear picture of what is possible."
            />
          </main>
        </MotionProvider>
        <SiteFooter />
      </div>
    </>
  );
}
