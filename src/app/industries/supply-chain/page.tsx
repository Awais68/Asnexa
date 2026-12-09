import type { Metadata } from "next";
import { socialMetadata } from "@/pf/lib/seo";
import { company } from "@/content/site";
import { Faq, FaqJsonLd, GlassNav, MotionProvider, SiteFooter, SvgDefs } from "@/components/kit";
import { breadcrumbNode, graph, serviceNode } from "@/pf/lib/schema";
import { LdScript } from "@/pf/components/JsonLd";
import {
  scChallenges,
  scCta,
  scFaq,
  scHero,
  scIntro,
  scRole,
  scSectors,
  scServices,
  scSolutions,
  scStakeholders,
  scBenefits,
} from "@/content/pages/supply-chain";
import "@/components/supply-chain/supply-chain.css";
import { ScHero } from "@/components/supply-chain/ScHero";
import { ScImage } from "@/components/supply-chain/ScImage";
import { ScChallenges, ScFlow, ScRange, ScSectors, ScStack } from "@/components/supply-chain/ScInteractive";
import {
  ScBenefits,
  ScConsult,
  ScCredits,
  ScFinalCta,
  ScIntro,
  ScMidCta,
  ScRole,
  ScServices,
  ScSolutions,
  ScStakeholders,
  ScWhy,
} from "@/components/supply-chain/ScSections";

/* A static segment wins over /industries/[slug]: supply chain has its own
   bespoke page and no entry in the shared industries list. */

const PATH = "/industries/supply-chain";
const NAME = "Supply Chain";
const TITLE = "AI Supply Chain Software Development";
const DESC =
  "Custom AI supply chain software: demand forecasting, inventory, WMS, OMS, procurement and document AI, integrated with your ERP, with planners approving every change.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  ...socialMetadata(PATH, `${TITLE} | ${company.name}`, DESC),
};

export default function SupplyChainPage() {
  const jsonLd = graph(
    serviceNode({
      path: PATH,
      name: TITLE,
      description: DESC,
      serviceType: scSolutions.items.map((s) => s.title).join(", "),
      audience: `${NAME} businesses`,
      extra: { category: NAME },
    }),
    breadcrumbNode([
      ["Home", "/"],
      ["Industries", "/#industries"],
      [NAME, PATH],
    ]),
  );

  return (
    <>
      <LdScript data={jsonLd} />
      <FaqJsonLd items={scFaq} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="theme-root sc-page min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionProvider>
          <main id="main" tabIndex={-1} className="outline-none">
            <ScHero
              background={<ScImage media={scHero.media} sizes="100vw" preload />}
              inset={<ScImage media={scHero.inset} sizes="240px" />}
            />
            <ScIntro />
            <ScRole />
            <ScChallenges
              images={scChallenges.items.map((it) => (
                <ScImage key={it.title} media={it.media} sizes="(min-width:1024px) 55vw, 100vw" />
              ))}
            />
            <ScSolutions />
            <ScMidCta />
            <ScServices />
            <ScFlow />
            <ScStakeholders />
            <ScSectors
              images={scSectors.items.map((it) => (
                <ScImage key={it.title} media={it.media} sizes="(min-width:640px) 19rem, 78vw" />
              ))}
            />
            <ScBenefits />
            <ScConsult media={scCta.consult.media} />
            <ScRange />
            <ScStack />
            <ScWhy />
            <Faq id="sc-faq" eyebrow="Supply chain questions" title="Frequently asked questions" items={scFaq} />
            <ScFinalCta />
            <ScCredits
              media={[
                scHero.media,
                scHero.inset,
                scIntro.media,
                scRole.blob,
                ...scChallenges.items.map((i) => i.media),
                ...scSolutions.items.map((i) => i.media),
                scCta.mid.media,
                ...scServices.items.map((i) => i.media),
                ...scStakeholders.items.map((i) => i.media),
                ...scSectors.items.map((i) => i.media),
                scBenefits.band.media,
                scCta.final.media,
              ]}
            />
          </main>
        </MotionProvider>
        <SiteFooter />
      </div>
    </>
  );
}
