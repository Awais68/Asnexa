import type { Metadata } from "next";
import { buildPageMetadata } from "@/pf/lib/seo";
import { SkillsPageContent } from "@/pf/components/sections/skills-page";
import { stackGroups } from "@/pf/data/skills";
import { SITE_URL } from "@/pf/lib/site-url";
import { serializeJsonLd } from "@/pf/lib/json-ld";

const PATH = "/skills";

export const metadata: Metadata = buildPageMetadata({
  title: "Skills & Technologies",
  description:
    "The stack behind every Awais Niaz build: AI agents, Next.js, TypeScript, Python, PostgreSQL, and the infrastructure that keeps it running, with what each tool is actually used for.",
  path: PATH,
});

const knowsAbout = stackGroups.flatMap((g) => g.items.map((i) => i.name));

/**
 * ItemList of the stack, attributed back to the Person entity so AI engines
 * can cite the toolkit against the right author.
 */
const skillsJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${SITE_URL}${PATH}#skills`,
  name: "Awais Niaz skills and technologies",
  url: `${SITE_URL}${PATH}`,
  numberOfItems: knowsAbout.length,
  itemListElement: stackGroups.flatMap((group, gi) =>
    group.items.map((item, ii) => ({
      "@type": "ListItem",
      position: gi * 100 + ii + 1,
      name: item.name,
      description: item.use,
    }))
  ),
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Awais Niaz",
  url: SITE_URL,
  knowsAbout,
};

export default function SkillsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(personJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(skillsJsonLd) }}
      />
      <SkillsPageContent />
    </>
  );
}
