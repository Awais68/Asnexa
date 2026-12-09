import type { Metadata } from "next";
import { socialMetadata } from "@/pf/lib/seo";
import { industries } from "@/content/industries";
import { company } from "@/content/site";
import { Faq, FaqJsonLd, GlassNav, MotionProvider, SiteFooter, SvgDefs } from "@/components/kit";
import { breadcrumbNode, graph, serviceNode } from "@/pf/lib/schema";
import { LdScript } from "@/pf/components/JsonLd";
import { retailAllMedia, retailFaq, retailHero, retailSolutions, retailStakeholders } from "@/content/pages/retail";
import "@/components/retail/retail.css";
import { RetailHero } from "@/components/retail/RetailHero";
import { RetailImage } from "@/components/retail/RetailImage";
import { RetailFormats, RetailImpact, RetailSoftware, RetailStack, RetailStakeholders } from "@/components/retail/RetailInteractive";
import {
  RetailBand,
  RetailCredits,
  RetailFinalCta,
  RetailIntro,
  RetailMidCta,
  RetailOutcomes,
  RetailProblems,
  RetailSolutions,
  RetailTech,
} from "@/components/retail/RetailSections";

/* A static segment wins over /industries/[slug], so retail gets its own
   bespoke page while most verticals keep the shared template. */

const PATH = "/industries/retail";
const ind = industries.find((i) => i.slug === "retail")!;
const TITLE = "AI Retail Software Development";
const DESC =
  "Custom AI retail software: demand forecasting, unified commerce, pricing, loss prevention and shopping assistants, built around your POS, ERP and stores.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  ...socialMetadata(PATH, `${TITLE} | ${company.name}`, DESC),
};

export default function RetailPage() {
  const jsonLd = graph(
    serviceNode({
      path: PATH,
      name: TITLE,
      description: DESC,
      serviceType: retailSolutions.items.map((s) => s.title).join(", "),
      audience: `${ind.name} businesses`,
      extra: { category: ind.name },
    }),
    breadcrumbNode([
      ["Home", "/"],
      ["Industries", "/#industries"],
      [ind.name, PATH],
    ]),
  );

  return (
    <>
      <LdScript data={jsonLd} />
      <FaqJsonLd items={retailFaq} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="theme-root min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionProvider>
          <main id="main" tabIndex={-1} className="outline-none">
            <RetailHero
              background={<RetailImage media={retailHero.media} sizes="100vw" preload />}
              inset={<RetailImage media={retailHero.inset} sizes="240px" />}
            />
            <RetailIntro />
            <RetailImpact />
            <RetailProblems />
            <RetailSolutions />
            <RetailSoftware />
            <RetailTech />
            <RetailOutcomes />
            <RetailMidCta />
            <RetailStakeholders
              images={retailStakeholders.items.map((it) => (
                <RetailImage key={it.title} media={it.media} sizes="(min-width:1024px) 40vw, 100vw" />
              ))}
            />
            <RetailBand />
            <RetailStack />
            <RetailFormats />
            <Faq id="retail-faq" eyebrow="Retail questions" title="Frequently asked questions" items={retailFaq} />
            <RetailFinalCta />
            <RetailCredits media={retailAllMedia} />
          </main>
        </MotionProvider>
        <SiteFooter />
      </div>
    </>
  );
}
