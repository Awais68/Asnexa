import type { Metadata } from "next";
import { socialMetadata } from "@/pf/lib/seo";
import { industries } from "@/content/industries";
import { company } from "@/content/site";
import { Faq, FaqJsonLd, GlassNav, MotionProvider, SiteFooter, SvgDefs } from "@/components/kit";
import { breadcrumbNode, graph, serviceNode } from "@/pf/lib/schema";
import { LdScript } from "@/pf/components/JsonLd";
import {
  estateAreas,
  estateChallenges,
  estateCta,
  estateFaq,
  estateHero,
  estateIntro,
  estateProducts,
  estateSectors,
  estateStack,
} from "@/content/pages/real-estate";
import "@/components/real-estate/real-estate.css";
import { EstateHero } from "@/components/real-estate/EstateHero";
import { EstateImage } from "@/components/real-estate/EstateImage";
import {
  EstateChallenges,
  EstateFlow,
  EstateProducts,
  EstateSectors,
  EstateStack,
} from "@/components/real-estate/EstateInteractive";
import {
  EstateAreas,
  EstateBenefits,
  EstateCredits,
  EstateFinalCta,
  EstateIntro,
  EstateMidCta,
  EstateVoice,
} from "@/components/real-estate/EstateSections";

/* A static segment wins over /industries/[slug], so real estate gets its own
   bespoke page while most verticals keep the shared template. */

const PATH = "/industries/real-estate";
const ind = industries.find((i) => i.slug === "real-estate")!;
const TITLE = "Real Estate Software Development";
const DESC =
  "Custom AI real estate software: CRM, listings, valuations, lease and property management, with agents signing off every valuation and commitment.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  ...socialMetadata(PATH, `${TITLE} | ${company.name}`, DESC),
};

export default function RealEstatePage() {
  const jsonLd = graph(
    serviceNode({
      path: PATH,
      name: TITLE,
      description: DESC,
      serviceType: estateProducts.items.map((s) => s.title).join(", "),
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
      <FaqJsonLd items={estateFaq} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="theme-root min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionProvider>
          <main id="main" tabIndex={-1} className="outline-none">
            <EstateHero
              background={<EstateImage media={estateHero.media} sizes="100vw" preload />}
              inset={<EstateImage media={estateHero.inset} sizes="240px" />}
            />
            <EstateIntro />
            <EstateFlow />
            <EstateChallenges
              images={estateChallenges.items.map((it) => (
                <EstateImage key={it.title} media={it.media} sizes="(min-width:1024px) 50vw, 100vw" />
              ))}
            />
            <EstateAreas />
            <EstateMidCta />
            <EstateProducts background={<EstateImage media={estateProducts.media} sizes="100vw" />} />
            <EstateVoice />
            <EstateBenefits />
            <EstateSectors
              images={estateSectors.items.map((it) => (
                <EstateImage
                  key={it.title}
                  media={it.media}
                  sizes="(min-width:1024px) 40vw, 100vw"
                  className="transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-105"
                />
              ))}
            />
            <EstateStack image={<EstateImage media={estateStack.media} sizes="(min-width:1024px) 30vw, 0px" />} />
            <Faq id="estate-faq" eyebrow="Real estate questions" title="Frequently asked questions" items={estateFaq} />
            <EstateFinalCta />
            <EstateCredits
              media={[
                estateHero.media,
                estateHero.inset,
                estateIntro.media,
                ...estateChallenges.items.map((i) => i.media),
                ...estateAreas.items.map((i) => i.media),
                estateCta.mid.media,
                ...estateSectors.items.map((i) => i.media),
                estateCta.final.media,
              ]}
            />
          </main>
        </MotionProvider>
        <SiteFooter />
      </div>
    </>
  );
}
