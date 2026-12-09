import type { Metadata } from "next";
import { socialMetadata } from "@/pf/lib/seo";
import { industries } from "@/content/industries";
import { company } from "@/content/site";
import { Faq, FaqJsonLd, GlassNav, MotionProvider, SiteFooter, SvgDefs } from "@/components/kit";
import { breadcrumbNode, graph, serviceNode } from "@/pf/lib/schema";
import { LdScript } from "@/pf/components/JsonLd";
import {
  legalBand,
  legalCta,
  legalFaq,
  legalHero,
  legalIntro,
  legalSectors,
  legalServices,
  legalSolutions,
} from "@/content/pages/legal";
import "@/components/legal/legal.css";
import { LegalHero } from "@/components/legal/LegalHero";
import { LegalImage } from "@/components/legal/LegalImage";
import { LegalChallenges, LegalPrinciple, LegalSectors, LegalSizes, LegalStack } from "@/components/legal/LegalInteractive";
import {
  LegalBand,
  LegalBenefits,
  LegalCredits,
  LegalFinalCta,
  LegalIntro,
  LegalMidCta,
  LegalServices,
  LegalSolutions,
} from "@/components/legal/LegalSections";

/* A static segment wins over /industries/[slug], so legal gets its own
   bespoke page while most verticals keep the shared template. */

const PATH = "/industries/legal";
const ind = industries.find((i) => i.slug === "legal")!;
const TITLE = "Custom AI Legal Software Development";
const DESC =
  "Custom AI legal software: contract review, matter and case management, eDiscovery, billing and client portals, with a lawyer making every legal call.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  ...socialMetadata(PATH, `${TITLE} | ${company.name}`, DESC),
};

export default function LegalPage() {
  const jsonLd = graph(
    serviceNode({
      path: PATH,
      name: TITLE,
      description: DESC,
      serviceType: legalSolutions.items.map((s) => s.title).join(", "),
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
      <FaqJsonLd items={legalFaq} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="theme-root min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionProvider>
          <main id="main" tabIndex={-1} className="outline-none">
            <LegalHero
              background={<LegalImage media={legalHero.media} sizes="100vw" preload />}
              inset={<LegalImage media={legalHero.inset} sizes="240px" />}
            />
            <LegalIntro />
            <LegalPrinciple />
            <LegalChallenges />
            <LegalSolutions />
            <LegalMidCta />
            <LegalServices />
            <LegalBand />
            <LegalSectors
              images={legalSectors.items.map((it) => (
                <LegalImage
                  key={it.title}
                  media={it.media}
                  sizes="(min-width:1024px) 40vw, 100vw"
                  className="transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-105"
                />
              ))}
            />
            <LegalBenefits />
            <LegalSizes />
            <LegalStack />
            <Faq id="legal-faq" eyebrow="Legal software questions" title="Frequently asked questions" items={legalFaq} />
            <LegalFinalCta />
            <LegalCredits
              media={[
                legalHero.media,
                legalHero.inset,
                legalIntro.media,
                ...legalSolutions.items.map((i) => i.media),
                legalCta.mid.media,
                ...legalServices.items.map((i) => i.media),
                legalBand.media,
                ...legalSectors.items.map((i) => i.media),
                legalCta.final.media,
              ]}
            />
          </main>
        </MotionProvider>
        <SiteFooter />
      </div>
    </>
  );
}
