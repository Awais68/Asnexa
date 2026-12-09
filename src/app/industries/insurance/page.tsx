import type { Metadata } from "next";
import { socialMetadata } from "@/pf/lib/seo";
import { industries } from "@/content/industries";
import { company } from "@/content/site";
import { Faq, FaqJsonLd, GlassNav, MotionProvider, SiteFooter, SvgDefs } from "@/components/kit";
import { breadcrumbNode, graph, serviceNode } from "@/pf/lib/schema";
import { LdScript } from "@/pf/components/JsonLd";
import {
  insuranceBand,
  insuranceChallenges,
  insuranceCta,
  insuranceFaq,
  insuranceHero,
  insuranceIntro,
  insuranceLines,
  insurancePromise,
  insuranceRoles,
  insuranceServices,
  insuranceSolutions,
} from "@/content/pages/insurance";
import "@/components/insurance/insurance.css";
import { InsuranceHero } from "@/components/insurance/InsuranceHero";
import { InsuranceImage } from "@/components/insurance/InsuranceImage";
import {
  InsuranceChallenges,
  InsuranceFlow,
  InsuranceLines,
  InsurancePromise,
  InsuranceSegments,
  InsuranceStack,
} from "@/components/insurance/InsuranceInteractive";
import {
  InsuranceBand,
  InsuranceBenefits,
  InsuranceCredits,
  InsuranceFinalCta,
  InsuranceIntro,
  InsuranceMidCta,
  InsurancePillars,
  InsuranceRoadmap,
  InsuranceRoles,
  InsuranceServices,
  InsuranceSolutions,
} from "@/components/insurance/InsuranceSections";

/* A static segment wins over /industries/[slug], so insurance gets its own
   bespoke page while other verticals keep the shared template. */

const PATH = "/industries/insurance";
const ind = industries.find((i) => i.slug === "insurance")!;
const TITLE = "Custom AI Insurance Software Development";
const DESC =
  "Custom AI insurance software: claims triage, underwriting intake, fraud scoring and policy platforms, with a reason attached to every automated decision.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  ...socialMetadata(PATH, `${TITLE} | ${company.name}`, DESC),
};

export default function InsurancePage() {
  const jsonLd = graph(
    serviceNode({
      path: PATH,
      name: TITLE,
      description: DESC,
      serviceType: insuranceSolutions.items.map((s) => s.title).join(", "),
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
      <FaqJsonLd items={insuranceFaq} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="theme-root min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionProvider>
          <main id="main" tabIndex={-1} className="outline-none">
            <InsuranceHero
              background={<InsuranceImage media={insuranceHero.media} sizes="100vw" preload />}
              inset={<InsuranceImage media={insuranceHero.inset} sizes="216px" />}
            />
            <InsuranceIntro />
            <InsuranceFlow />
            <InsurancePromise image={<InsuranceImage media={insurancePromise.media} sizes="100vw" />} />
            <InsuranceChallenges
              images={insuranceChallenges.items.map((it) => (
                <InsuranceImage key={it.title} media={it.media} sizes="(min-width:1024px) 58vw, 100vw" />
              ))}
            />
            <InsuranceSolutions />
            <InsuranceMidCta />
            <InsuranceServices />
            <InsuranceBand />
            <InsuranceRoles />
            <InsuranceLines
              images={insuranceLines.items.map((it) => (
                <InsuranceImage key={it.title} media={it.media} sizes="(min-width:1024px) 40vw, 100vw" />
              ))}
            />
            <InsuranceBenefits />
            <InsuranceRoadmap />
            <InsuranceSegments />
            <InsuranceStack />
            <InsurancePillars />
            <Faq id="insurance-faq" eyebrow="Insurance questions" title="Frequently asked questions" items={insuranceFaq} />
            <InsuranceFinalCta />
            <InsuranceCredits
              media={[
                insuranceHero.media,
                insuranceHero.inset,
                insuranceIntro.media,
                insurancePromise.media,
                ...insuranceChallenges.items.map((i) => i.media),
                ...insuranceSolutions.items.map((i) => i.media),
                insuranceCta.mid.media,
                insuranceCta.mid.inset,
                ...insuranceServices.items.map((i) => i.media),
                insuranceBand.media,
                ...insuranceRoles.items.map((i) => i.media),
                ...insuranceLines.items.map((i) => i.media),
                insuranceCta.roadmap.media,
                insuranceCta.final.media,
                insuranceCta.final.inset,
              ]}
            />
          </main>
        </MotionProvider>
        <SiteFooter />
      </div>
    </>
  );
}
