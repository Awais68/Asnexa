import { Faq } from "@/components/kit";
import type { Industry } from "@/content/types";
import { screens, type IndustryPageContent, type ScreenKey } from "@/content/industry-pages";
import { testimonials } from "@/pf/data/site";
import { BuildTabs } from "./BuildTabs";
import { IndustryHero } from "./IndustryHero";
import {
  IndustryBenefits,
  IndustryFinalCta,
  IndustryImpact,
  IndustryIntro,
  IndustryMidCta,
  IndustrySizes,
  IndustrySolutions,
  IndustryStack,
  IndustryWho,
  IndustryWhyUs,
} from "./IndustrySections";
import { ScrollFx } from "./ScrollFx";
import { Voices } from "./Voices";
import { WorkRail } from "./WorkRail";
import "./industry.css";

/**
 * The shared /industries/[slug] page. Section order:
 *
 *   hero (#5 organic float, Three.js wave, GSAP) → overview → impact targets
 *   → four solution rows → build tabs (product screens, Framer Motion)
 *   → technology stack (stacking cards) → benefits → mid CTA (#3 inverted
 *   clip) → who benefits → business sizes → client reviews → projects
 *   → why us → FAQ → closing CTA (#4 two-float squeeze)
 *
 * Image rule: every photo slot is a distinct manifest key, and the mid CTA
 * takes a product screen the build tabs did not use, so no image appears
 * twice on one page.
 */
export function IndustryTemplate({ industry, page }: { industry: Industry; page: IndustryPageContent }) {
  const used = new Set(page.builds.map((b) => b.screen));
  const ctaScreen = (Object.keys(screens) as ScreenKey[]).find((k) => !used.has(k)) ?? "dashboard";
  const props = { industry, page };

  return (
    <ScrollFx>
      <IndustryHero {...props} />
      <IndustryIntro {...props} />
      <IndustryImpact {...props} />
      <IndustrySolutions {...props} />
      <BuildTabs builds={page.builds} industryName={industry.name} />
      <IndustryStack {...props} />
      <IndustryBenefits {...props} />
      <IndustryMidCta {...props} screen={ctaScreen} />
      <IndustryWho {...props} />
      <IndustrySizes {...props} />
      <Voices reviews={testimonials} />
      <WorkRail slugs={page.projects} noun={page.noun} />
      <IndustryWhyUs {...props} />
      <Faq id="industry-faq" eyebrow={`${industry.name} questions`} title="Frequently Asked Questions" items={page.faqs} />
      <IndustryFinalCta {...props} />
    </ScrollFx>
  );
}
