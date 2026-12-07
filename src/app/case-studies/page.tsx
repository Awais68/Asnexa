import type { Metadata } from "next";
import { buildPageMetadata } from "@/pf/lib/seo";
import { absoluteProjectImageSrc } from "@/pf/lib/utils";
import { PageHeader } from "@/pf/components/page-header";
import { CaseStudies } from "@/pf/components/sections/case-studies";
import { CtaBand } from "@/pf/components/cta-band";
import { caseStudies } from "@/pf/data/site";
import { profile } from "@/pf/data/site";
import { SITE_URL } from "@/pf/lib/site-url";
import { serializeJsonLd } from "@/pf/lib/json-ld";


/** Spelled-out count so the copy stays in prose, not "7 projects". */
const COUNT_WORDS = [
  "zero", "one", "two", "three", "four", "five", "six",
  "seven", "eight", "nine", "ten", "eleven", "twelve",
];
const studyCount = COUNT_WORDS[caseStudies.length] ?? String(caseStudies.length);

export const metadata: Metadata = buildPageMetadata({
  title: "Case Studies",
  description:
    "Deep-dive case studies of AI agents, Digital FTEs, dashboards, and SaaS builds by Awais Niaz: the problem, the solution, key highlights, and how each one was solved.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Case Studies by Awais Niaz",
    url: `${SITE_URL}/case-studies`,
    author: { "@id": `${SITE_URL}/#person` },
    itemListElement: caseStudies.map((cs, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        "@id": `${SITE_URL}/projects/${cs.slug}#creative-work`,
        name: cs.title,
        headline: `${cs.title} — Case Study`,
        description: cs.description,
        url: `${SITE_URL}/projects/${cs.slug}`,
        ...(cs.image
          ? { image: absoluteProjectImageSrc(cs.image, SITE_URL) }
          : {}),
        ...(cs.year ? { dateCreated: cs.year } : {}),
        creator: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: profile.name,
        },
        author: {
          "@id": `${SITE_URL}/#person`,
        },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <PageHeader
        eyebrow="Deep Dives"
        title={<span className="rainbow-text">Case Studies</span>}
        description={`The problem, the build, and how I solved it, across ${studyCount} projects walked through end to end.`}
      />
      <CaseStudies />
      <CtaBand
        heading="Want a Solution to Your Own Problem?"
        gradientWord="Problem?"
        subtext="Every case study above started with a messy workflow. Let's make yours the next one."
      />
    </>
  );
}
