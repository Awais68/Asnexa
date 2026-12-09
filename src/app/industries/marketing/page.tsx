import type { Metadata } from "next";
import { socialMetadata } from "@/pf/lib/seo";
import { company } from "@/content/site";
import { Faq, FaqJsonLd, GlassNav, MotionProvider, SiteFooter, SvgDefs } from "@/components/kit";
import { breadcrumbNode, graph, serviceNode } from "@/pf/lib/schema";
import { LdScript } from "@/pf/components/JsonLd";
import {
  marketingChallenges,
  marketingCta,
  marketingEngagement,
  marketingFaq,
  marketingIntro,
  marketingManifesto,
  marketingSectors,
  marketingSolutions,
  marketingStakeholders,
} from "@/content/pages/marketing";
import "@/components/marketing/marketing.css";
import { FinanceImage as MediaImage } from "@/components/finance/FinanceImage";
import { FinanceCredits as PhotoCredits } from "@/components/finance/FinanceSections";
import { MarketingHero } from "@/components/marketing/MarketingHero";
import {
  MarketingChallenges,
  MarketingEngagement,
  MarketingManifesto,
  MarketingRole,
  MarketingSectors,
  MarketingStack,
} from "@/components/marketing/MarketingInteractive";
import {
  MarketingBenefits,
  MarketingFinalCta,
  MarketingIntro,
  MarketingMidCta,
  MarketingSegments,
  MarketingSolutions,
  MarketingStakeholders,
} from "@/components/marketing/MarketingSections";

/* A static segment wins over /industries/[slug]: marketing has its own
   bespoke page and no entry in the shared industries list. */

const PATH = "/industries/marketing";
const NAME = "Marketing & Advertising";
const TITLE = "AI Marketing Software Development";
const DESC =
  "Custom AI marketing software for brands and agencies: campaign automation, attribution analytics, personalisation and generative content, built around your stack.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  ...socialMetadata(PATH, `${TITLE} | ${company.name}`, DESC),
};

export default function MarketingPage() {
  const jsonLd = graph(
    serviceNode({
      path: PATH,
      name: TITLE,
      description: DESC,
      serviceType: marketingSolutions.items.map((s) => s.title).join(", "),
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
      <FaqJsonLd items={marketingFaq} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="theme-root min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionProvider>
          <main id="main" tabIndex={-1} className="outline-none">
            <MarketingHero />
            <MarketingIntro />
            <MarketingRole />
            <MarketingChallenges
              images={marketingChallenges.items.map((it) => (
                <MediaImage key={it.title} media={it.media} sizes="(min-width:1024px) 45vw, 100vw" />
              ))}
            />
            <MarketingSolutions />
            <MarketingManifesto image={<MediaImage media={marketingManifesto.media} sizes="(min-width:900px) 26rem, 100vw" />} />
            <MarketingEngagement
              images={marketingEngagement.steps.map((it) => (
                <MediaImage key={it.title} media={it.media} sizes="(min-width:1024px) 45vw, 100vw" />
              ))}
            />
            <MarketingMidCta />
            <MarketingStakeholders />
            <MarketingSectors
              images={marketingSectors.items.map((it) => (
                <MediaImage
                  key={it.title}
                  media={it.media}
                  sizes="(min-width:1024px) 40vw, 100vw"
                  className="transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-105"
                />
              ))}
            />
            <MarketingBenefits />
            <MarketingSegments />
            <MarketingStack />
            <Faq id="marketing-faq" eyebrow="Marketing questions" title="Frequently asked questions" items={marketingFaq} />
            <MarketingFinalCta />
            <PhotoCredits
              media={[
                marketingIntro.media,
                ...marketingChallenges.items.map((i) => i.media),
                ...marketingSolutions.items.map((i) => i.media),
                marketingManifesto.media,
                ...marketingEngagement.steps.map((i) => i.media),
                marketingCta.mid.media,
                ...marketingStakeholders.items.map((i) => i.media),
                ...marketingSectors.items.map((i) => i.media),
                marketingCta.final.media,
              ]}
            />
          </main>
        </MotionProvider>
        <SiteFooter />
      </div>
    </>
  );
}
