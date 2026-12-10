import type { Metadata } from "next";
import { socialMetadata } from "@/pf/lib/seo";
import { company } from "@/content/site";
import { techCategories } from "@/content/technology";
import {
  CTABand,
  GlassNav,
  MotionProvider,
  Section,
  SectionHeader,
  SiteFooter,
  SvgDefs,
} from "@/components/kit";
import { Technology } from "@/components/sections/Technology";
import { LdScript } from "@/pf/components/JsonLd";
import { breadcrumbNode, graph, ORG_ID, WEBSITE_ID } from "@/pf/lib/schema";
import { absoluteUrl } from "@/pf/lib/site-url";

/** The root layout's title template appends the brand to <title>; og/twitter titles need it spelled out. */
const pageTitle = "Technology Stack";
const title = `${pageTitle} | ${company.name}`;
const description =
  "The tools AsNexa Technologies builds with, grouped by job: agent frameworks and LLMs, retrieval and data, web and mobile, and infrastructure.";

export const metadata: Metadata = {
  title: pageTitle,
  description,
  alternates: { canonical: "/platform/stack" },
  ...socialMetadata("/platform/stack", title, description),
};

const total = techCategories.reduce((n, c) => n + c.items.length, 0);

const url = absoluteUrl("/platform/stack");

/**
 * WebPage + the stack as a nested ItemList (discipline → tools) + breadcrumb.
 * Kept to names and descriptions: the tools are examples chosen per project,
 * so nothing here claims a partnership, certification or knowsAbout.
 */
const jsonLd = graph(
  {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    mainEntity: { "@id": `${url}#stack` },
    breadcrumb: breadcrumbNode([
      ["Home", "/"],
      [pageTitle, "/platform/stack"],
    ]),
  },
  {
    "@type": "ItemList",
    "@id": `${url}#stack`,
    name: `${company.name} technology stack`,
    numberOfItems: techCategories.length,
    itemListElement: techCategories.map((category, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "ItemList",
        name: category.name,
        description: category.description,
        numberOfItems: category.items.length,
        itemListElement: category.items.map((tool, j) => ({
          "@type": "ListItem",
          position: j + 1,
          name: tool.name,
        })),
      },
    })),
  }
);

/**
 * Technology Stack.
 *
 * The stack used to sit on the home page between the ROI calculator and the
 * markets grid. It is reference material — the kind of thing a visitor comes
 * looking for rather than something that needs to argue for itself on the way
 * past — so it lives on its own route here, and the home page is shorter for
 * it. <Technology> is the same component, unchanged, and still carries the
 * "right stack for the job, not a logo wall" heading.
 */
export default function StackPage() {
  return (
    <>
      <LdScript data={jsonLd} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="theme-root min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionProvider>
          <main id="main" tabIndex={-1} className="outline-none">
            <Section labelledBy="stack-h" className="pt-32 sm:pt-40">
              <SectionHeader
                as="h1"
                id="stack-h"
                eyebrow="Platform · Technology stack"
                title="What We Build With, and Why Each Piece Is There."
                intro="Every tool below is in the stack because a project needed it to hold up in production. We choose per engagement, against your team and your systems, and we say so when something simpler would do."
              />
              <dl className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  { k: "Disciplines", v: String(techCategories.length) },
                  { k: "Tools listed", v: `${total}+` },
                  { k: "Chosen per project", v: "Always" },
                ].map((s) => (
                  <div key={s.k} className="rounded-[1.4rem] border border-line bg-panel/70 p-5">
                    <dt className="font-mono text-[0.7rem] uppercase tracking-wider text-faint">{s.k}</dt>
                    <dd className="mt-1 font-display text-3xl font-medium text-text">{s.v}</dd>
                  </div>
                ))}
              </dl>
            </Section>

            <Technology />

            <CTABand
              title="Tell us the problem,"
              accent="not the tool list."
              body="Bring the workflow that is costing you time. We will come back with the shortest stack that solves it, and what we would leave out."
              primary={{ label: "Request a Consultancy Session", href: "/contact" }}
              secondary={{ label: "See the services", href: "/services" }}
              footnote="Tool examples are illustrative, not a claim of partnership or certification."
            />
          </main>
        </MotionProvider>
        <SiteFooter />
      </div>
    </>
  );
}
