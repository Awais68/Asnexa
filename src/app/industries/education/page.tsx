import type { Metadata } from "next";
import { socialMetadata } from "@/pf/lib/seo";
import { industries } from "@/content/industries";
import { company } from "@/content/site";
import { Faq, FaqJsonLd, GlassNav, MotionProvider, SiteFooter, SvgDefs } from "@/components/kit";
import { breadcrumbNode, graph, serviceNode } from "@/pf/lib/schema";
import { LdScript } from "@/pf/components/JsonLd";
import {
  eduChallenges,
  eduCta,
  eduFaq,
  eduHero,
  eduIntro,
  eduProducts,
  eduServices,
  eduStakeholders,
} from "@/content/pages/education";
import "@/components/education/education.css";
import { EduHero } from "@/components/education/EduHero";
import { EduImage } from "@/components/education/EduImage";
import {
  EduChallenges,
  EduImpact,
  EduOrgs,
  EduProducts,
  EduStack,
  EduStakeholders,
  EduTech,
} from "@/components/education/EduInteractive";
import {
  EduBenefits,
  EduCredits,
  EduFinalCta,
  EduIntro,
  EduMidCta,
  EduServices,
} from "@/components/education/EduSections";

/* A static segment wins over /industries/[slug], so education gets its own
   bespoke page while most verticals keep the shared template. */

const PATH = "/industries/education";
const ind = industries.find((i) => i.slug === "education")!;
const TITLE = "AI Education Software Development";
const DESC =
  "Custom EdTech and AI education software: LMS, school management, AI tutors, assessment and analytics for schools, universities and EdTech companies.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  ...socialMetadata(PATH, `${TITLE} | ${company.name}`, DESC),
};

export default function EducationPage() {
  const jsonLd = graph(
    serviceNode({
      path: PATH,
      name: TITLE,
      description: DESC,
      serviceType: eduServices.items.map((s) => s.title).join(", "),
      audience: `${ind.name} institutions and EdTech companies`,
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
      <FaqJsonLd items={eduFaq} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="theme-root ed-page min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionProvider>
          <main id="main" tabIndex={-1} className="outline-none">
            <EduHero
              background={<EduImage media={eduHero.media} sizes="100vw" preload />}
              inset={<EduImage media={eduHero.inset} sizes="200px" />}
            />
            <EduIntro />
            <EduImpact />
            <EduChallenges
              images={eduChallenges.items.map((it) => (
                <EduImage key={it.title} media={it.media} sizes="(min-width:1024px) 30vw, 100vw" />
              ))}
            />
            <EduServices />
            <EduProducts
              images={eduProducts.items.map((it) => (
                <EduImage key={it.label} media={it.media} sizes="(min-width:1024px) 45vw, 100vw" />
              ))}
            />
            <EduTech />
            <EduBenefits />
            <EduStakeholders
              images={eduStakeholders.items.map((it) => (
                <EduImage key={it.title} media={it.media} sizes="(min-width:1024px) 30vw, (min-width:640px) 50vw, 100vw" />
              ))}
            />
            <EduMidCta />
            <EduOrgs />
            <EduStack />
            <Faq id="edu-faq" eyebrow="Education questions" title="Frequently asked questions" items={eduFaq} />
            <EduFinalCta />
            <EduCredits
              media={[
                eduHero.media,
                eduHero.inset,
                eduIntro.media,
                ...eduChallenges.items.map((i) => i.media),
                ...eduServices.items.map((i) => i.media),
                ...eduProducts.items.map((i) => i.media),
                ...eduStakeholders.items.map((i) => i.media),
                eduCta.mid.media,
                eduCta.final.media,
                eduCta.final.inset,
              ]}
            />
          </main>
        </MotionProvider>
        <SiteFooter />
      </div>
    </>
  );
}
