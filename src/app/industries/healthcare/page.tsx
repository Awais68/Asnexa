import type { Metadata } from "next";
import { socialMetadata } from "@/pf/lib/seo";
import { industries } from "@/content/industries";
import { industryPage } from "@/content/industry-pages";
import { company } from "@/content/site";
import { testimonials } from "@/pf/data/site";
import { Faq, FaqJsonLd, GlassNav, MotionProvider, SiteFooter, SvgDefs } from "@/components/kit";
import { breadcrumbNode, graph, serviceNode } from "@/pf/lib/schema";
import { LdScript } from "@/pf/components/JsonLd";
import {
  healthcareBand,
  healthcareChallenges,
  healthcareCta,
  healthcareFaq,
  healthcareHero,
  healthcareIntro,
  healthcareOrgs,
  healthcareRecord,
  healthcareServices,
  healthcareSettings,
  healthcareShift,
  healthcareSolutions,
} from "@/content/pages/healthcare";
import { Voices } from "@/components/industry/Voices";
import { WorkRail } from "@/components/industry/WorkRail";
import "@/components/healthcare/healthcare.css";
import { HealthHero } from "@/components/healthcare/HealthHero";
import { HealthImage } from "@/components/healthcare/HealthImage";
import { HealthChallenges, HealthOrgs, HealthRecord, HealthSettings, HealthStack } from "@/components/healthcare/HealthInteractive";
import {
  HealthBand,
  HealthBenefits,
  HealthCredits,
  HealthFinalCta,
  HealthIntro,
  HealthMidCta,
  HealthServices,
  HealthShift,
  HealthSizes,
  HealthSolutions,
  HealthWhy,
} from "@/components/healthcare/HealthSections";

/* A static segment wins over /industries/[slug], so healthcare gets its own
   bespoke page while most verticals keep the shared template.

   Section order follows how a buyer reads: hero (#5 organic cell, three.js
   helix, GSAP) → why custom → published figures → the record (#4 two-float
   squeeze, GSAP scrub) → challenges → ten solutions → mid CTA (#3 inverted
   clip) → services → organisations → care settings → band (#1 circle)
   → benefits → sizes → stack → reviews → projects → why us → FAQ
   → closing CTA (#2 cross). */

const PATH = "/industries/healthcare";
const ind = industries.find((i) => i.slug === "healthcare")!;
const TITLE = "Custom AI Healthcare Software Development";
const DESC =
  "Custom AI healthcare software: ambient documentation, imaging AI, clinical decision support, telehealth and RCM, HIPAA-ready and integrated with your EHR.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  ...socialMetadata(PATH, `${TITLE} | ${company.name}`, DESC),
};

export default function HealthcarePage() {
  const projects = industryPage("healthcare")?.projects ?? [];
  const jsonLd = graph(
    serviceNode({
      path: PATH,
      name: TITLE,
      description: DESC,
      serviceType: healthcareSolutions.items.map((s) => s.title).join(", "),
      audience: `${ind.name} organisations`,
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
      <FaqJsonLd items={healthcareFaq} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="theme-root min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionProvider>
          <main id="main" tabIndex={-1} className="outline-none">
            <HealthHero
              background={<HealthImage media={healthcareHero.media} sizes="100vw" preload />}
              inset={<HealthImage media={healthcareHero.inset} sizes="240px" />}
            />
            <HealthIntro />
            <HealthShift />
            <HealthRecord capture={<HealthImage media={healthcareRecord.ends.capture.media} sizes="240px" />} />
            <HealthChallenges
              images={healthcareChallenges.items.map((it) => (
                <HealthImage key={it.title} media={it.media} sizes="(min-width:1024px) 60vw, 100vw" />
              ))}
            />
            <HealthSolutions />
            <HealthMidCta />
            <HealthServices />
            <HealthOrgs
              images={healthcareOrgs.items.map((it) => (
                <HealthImage key={it.title} media={it.media} sizes="(min-width:768px) 33vw, 100vw" />
              ))}
            />
            <HealthSettings
              images={healthcareSettings.items.map((it) => (
                <HealthImage key={it.title} media={it.media} sizes="(min-width:1024px) 40vw, 100vw" className="transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-105" />
              ))}
            />
            <HealthBand />
            <HealthBenefits />
            <HealthSizes />
            <HealthStack />
            <Voices reviews={testimonials} />
            {projects.length > 0 && <WorkRail slugs={projects} noun="healthcare" />}
            <HealthWhy />
            <Faq id="health-faq" eyebrow="Healthcare questions" title="Frequently asked questions" items={healthcareFaq} />
            <HealthFinalCta />
            <HealthCredits
              media={[
                healthcareHero.inset,
                healthcareIntro.media,
                ...healthcareChallenges.items.map((i) => i.media),
                ...healthcareSolutions.items.map((i) => i.media),
                healthcareCta.mid.media,
                ...healthcareServices.items.map((i) => i.media),
                ...healthcareOrgs.items.map((i) => i.media),
                ...healthcareSettings.items.map((i) => i.media),
                healthcareBand.media,
                healthcareCta.final.media,
              ]}
            />
          </main>
        </MotionProvider>
        <SiteFooter />
      </div>
    </>
  );
}
