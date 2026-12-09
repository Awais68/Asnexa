import type { Metadata } from "next";
import { socialMetadata } from "@/pf/lib/seo";
import { industries } from "@/content/industries";
import { company } from "@/content/site";
import { Faq, FaqJsonLd, GlassNav, MotionProvider, SiteFooter, SvgDefs } from "@/components/kit";
import { breadcrumbNode, graph, serviceNode } from "@/pf/lib/schema";
import { LdScript } from "@/pf/components/JsonLd";
import { financeChallenges, financeClients, financeFaq, financeSectors, financeSolutions } from "@/content/pages/finance";
import "@/components/finance/finance.css";
import { FinanceHero } from "@/components/finance/FinanceHero";
import { FinanceImage } from "@/components/finance/FinanceImage";
import { FinanceChallenges, FinanceSectors, FinanceSignal, FinanceStack } from "@/components/finance/FinanceInteractive";
import {
  FinanceBenefits,
  FinanceClients,
  FinanceCredits,
  FinanceFinalCta,
  FinanceIntro,
  FinanceMidCta,
  FinanceSegments,
  FinanceSolutions,
} from "@/components/finance/FinanceSections";

/* A static segment wins over /industries/[slug], so finance gets its own
   bespoke page while the other verticals keep the shared template. */

const PATH = "/industries/finance";
const ind = industries.find((i) => i.slug === "finance")!;
const TITLE = "AI Financial Software Development";
const DESC =
  "Custom AI for banks, fintechs and finance teams: document intelligence, reconciliation, risk scoring and onboarding agents, with human sign-off and a full audit trail.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  ...socialMetadata(PATH, `${TITLE} | ${company.name}`, DESC),
};

export default function FinancePage() {
  const jsonLd = graph(
    serviceNode({
      path: PATH,
      name: TITLE,
      description: DESC,
      serviceType: financeSolutions.items.map((s) => s.title).join(", "),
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
      <FaqJsonLd items={financeFaq} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="theme-root min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionProvider>
          <main id="main" tabIndex={-1} className="outline-none">
            <FinanceHero />
            <FinanceIntro />
            <FinanceSignal />
            <FinanceChallenges
              images={financeChallenges.items.map((it) => (
                <FinanceImage key={it.title} media={it.media} sizes="(min-width:1024px) 45vw, 100vw" />
              ))}
            />
            <FinanceSolutions />
            <FinanceMidCta />
            <FinanceClients />
            <FinanceSectors
              images={financeSectors.items.map((it) => (
                <FinanceImage
                  key={it.title}
                  media={it.media}
                  sizes="(min-width:1024px) 40vw, 100vw"
                  className="transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-105"
                />
              ))}
            />
            <FinanceBenefits />
            <FinanceSegments />
            <FinanceStack />
            <Faq
              id="finance-faq"
              eyebrow="Finance questions"
              title="Frequently asked questions"
              items={financeFaq}
            />
            <FinanceFinalCta />
            <FinanceCredits
              media={[
                ...financeChallenges.items.map((i) => i.media),
                ...financeSolutions.items.map((i) => i.media),
                ...financeClients.items.map((i) => i.media),
                ...financeSectors.items.map((i) => i.media),
              ]}
            />
          </main>
        </MotionProvider>
        <SiteFooter />
      </div>
    </>
  );
}
