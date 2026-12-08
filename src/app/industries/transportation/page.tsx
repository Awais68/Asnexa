import type { Metadata } from "next";
import { socialMetadata } from "@/pf/lib/seo";
import { industries } from "@/content/industries";
import { company } from "@/content/site";
import { Faq, FaqJsonLd, GlassNav, MotionProvider, SiteFooter, SvgDefs } from "@/components/kit";
import { breadcrumbNode, graph, serviceNode } from "@/pf/lib/schema";
import { LdScript } from "@/pf/components/JsonLd";
import {
  transportBand,
  transportChallenges,
  transportCta,
  transportFaq,
  transportHero,
  transportIntro,
  transportSectors,
  transportServices,
  transportSolutions,
} from "@/content/pages/transportation";
import "@/components/transportation/transportation.css";
import { TransportHero } from "@/components/transportation/TransportHero";
import { TransportImage } from "@/components/transportation/TransportImage";
import {
  TransportChallenges,
  TransportFlow,
  TransportSectors,
  TransportStack,
} from "@/components/transportation/TransportInteractive";
import {
  TransportBand,
  TransportBenefits,
  TransportCredits,
  TransportFinalCta,
  TransportIntro,
  TransportMidCta,
  TransportServices,
  TransportSolutions,
} from "@/components/transportation/TransportSections";

/* A static segment wins over /industries/[slug], so transportation gets its
   own bespoke page while most verticals keep the shared template. */

const PATH = "/industries/transportation";
const ind = industries.find((i) => i.slug === "transportation")!;
const TITLE = "Custom Transportation Software Development";
const DESC =
  "Custom transportation and logistics software: TMS, dispatch, fleet telematics, freight document AI and shipment updates, with dispatchers approving every change.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  ...socialMetadata(PATH, `${TITLE} | ${company.name}`, DESC),
};

export default function TransportationPage() {
  const jsonLd = graph(
    serviceNode({
      path: PATH,
      name: TITLE,
      description: DESC,
      serviceType: transportSolutions.items.map((s) => s.title).join(", "),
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
      <FaqJsonLd items={transportFaq} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="theme-root min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionProvider>
          <main id="main" tabIndex={-1} className="outline-none">
            <TransportHero
              background={<TransportImage media={transportHero.media} sizes="100vw" preload />}
              inset={<TransportImage media={transportHero.inset} sizes="240px" />}
            />
            <TransportIntro />
            <TransportFlow />
            <TransportChallenges
              images={transportChallenges.items.map((it) => (
                <TransportImage key={it.title} media={it.media} sizes="(min-width:1024px) 50vw, 100vw" />
              ))}
            />
            <TransportSolutions />
            <TransportMidCta />
            <TransportServices />
            <TransportBand />
            <TransportBenefits />
            <TransportSectors
              images={transportSectors.items.map((it) => (
                <TransportImage
                  key={it.title}
                  media={it.media}
                  sizes="(min-width:1024px) 40vw, 100vw"
                  className="transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-105"
                />
              ))}
            />
            <TransportStack />
            <Faq id="transport-faq" eyebrow="Transportation questions" title="Frequently asked questions" items={transportFaq} />
            <TransportFinalCta />
            <TransportCredits
              media={[
                transportHero.media,
                transportHero.inset,
                transportIntro.media,
                ...transportChallenges.items.map((i) => i.media),
                ...transportSolutions.items.map((i) => i.media),
                transportCta.mid.media,
                ...transportServices.items.map((i) => i.media),
                transportBand.media,
                ...transportSectors.items.map((i) => i.media),
                transportCta.final.media,
              ]}
            />
          </main>
        </MotionProvider>
        <SiteFooter />
      </div>
    </>
  );
}
