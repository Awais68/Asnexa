import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { serviceDetails } from "@/pf/data/site";
import { getServicePage } from "@/pf/data/service-pages";
import { pfServiceMeta } from "../[slug]/PfServiceDetail";
import { breadcrumbNode, graph, serviceNode } from "@/pf/lib/schema";
import { LdScript } from "@/pf/components/JsonLd";
import { Faq, FaqJsonLd, GlassNav, SiteFooter, SvgDefs } from "@/components/kit";
import { MotionRoot } from "@/components/enterprise/MotionRoot";
import "@/components/agents/agents.css";
import { AgentsHero } from "@/components/agents/AgentsHero";
import {
  BottomCta,
  Capabilities,
  Guardrails,
  Offerings,
  Problem,
  Process,
  Sectors,
  ToolingStrip,
  Work,
} from "@/components/agents/AgentsSections";

/**
 * /services/custom-agents-automation. A static segment, so it wins over
 * /services/[slug]; the slug is listed in PfServiceDetail's BESPOKE_SLUGS so
 * the dynamic route does not prerender the same path.
 *
 * It used to render inside <PfShell> on the portfolio deck. It now uses the
 * same chrome and tokens as the home and industry pages. The copy is unchanged
 * and still comes from src/pf/data/service-pages.ts.
 */
const SLUG = "custom-agents-automation";
const PATH = `/services/${SLUG}`;

export const metadata: Metadata = pfServiceMeta(SLUG) ?? {};

export default function CustomAgentsPage() {
  const service = serviceDetails.find((s) => s.slug === SLUG);
  const c = getServicePage(SLUG);
  if (!service || !c) notFound();

  const jsonLd = graph(
    serviceNode({
      path: PATH,
      name: service.title,
      description: service.seoDescription ?? service.description,
      serviceType: service.title,
    }),
    breadcrumbNode([
      ["Home", "/"],
      ["Services", "/services"],
      [service.title, PATH],
    ])
  );

  return (
    <>
      <LdScript data={jsonLd} />
      {service.faqs.length > 0 && <FaqJsonLd items={service.faqs} />}
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="theme-root min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionRoot>
          <main id="main" tabIndex={-1} className="outline-none">
            <AgentsHero hero={c.hero} />
            <ToolingStrip tooling={c.tooling} />
            <Problem problem={c.problem} />
            <Offerings offerings={c.offerings} />
            <Capabilities capabilities={c.capabilities} midCta={c.midCta} />
            <Guardrails why={c.why} />
            <Process process={c.process} />
            <Work work={c.work} slugs={c.workSlugs} />
            <Sectors industries={c.industries} expertise={c.expertise} />
            {service.faqs.length > 0 && (
              <Faq id="agt-faq" eyebrow="Automation, answered" title="Frequently Asked Questions" items={service.faqs} />
            )}
            <BottomCta cta={c.bottomCta} />
          </main>
        </MotionRoot>
        <SiteFooter />
      </div>
    </>
  );
}

