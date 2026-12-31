import type { Metadata } from "next";
import Image from "next/image";
import { buildPageMetadata } from "@/pf/lib/seo";
import { getProjectCards } from "@/pf/lib/projects-server";
import { projects, caseStudies } from "@/pf/data/site";
import { absoluteUrl } from "@/pf/lib/site-url";
import { breadcrumbNode, collectionPageNode, graph } from "@/pf/lib/schema";
import { LdScript } from "@/pf/components/JsonLd";
import { GlassNav, SiteFooter, SvgDefs } from "@/components/kit";
import { MotionRoot } from "@/components/enterprise/MotionRoot";
import { CtaButton } from "@/components/ui/CtaButton";
import "@/components/portfolio/portfolio.css";
import { PortfolioExperience, type CaseItem } from "@/components/portfolio/PortfolioExperience";

/**
 * The page counts the list it renders — curated projects plus any the admin
 * panel added — so the meta description, the hero stats and the grid filter
 * can never report three different totals for the same page.
 */
const projectDescription = (count: number) =>
  `${count} projects shipped by AsNexa Technologies: AI agents, Digital FTEs, SaaS platforms, dashboards, websites and e-commerce, each with problem, build and outcome.`;

export async function generateMetadata(): Promise<Metadata> {
  const cards = await getProjectCards();
  return buildPageMetadata({
    title: "AI & Software Case Studies",
    description: projectDescription(cards.length),
    path: "/projects",
  });
}

/** Case studies in their ranked order, trimmed to what the list renders. */
const cases: CaseItem[] = caseStudies.map((c) => {
  const p = projects.find((x) => x.slug === c.slug);
  return {
    slug: c.slug,
    title: c.title,
    category: c.category,
    year: c.year,
    image: c.image,
    stack: c.stack,
    description: c.description,
    problem: c.problem,
    solution: c.solution,
    results: c.results,
    conclusion: c.conclusion,
    highlights: c.highlights,
    metrics: c.metrics,
    // Private client work keeps its link off the list.
    href: p?.isPrivate ? undefined : c.href,
  };
});

/**
 * /projects and /projects?filter=case-studies. Reading searchParams makes the
 * route render per request, which is what lets each URL arrive with its own
 * hero in the server HTML instead of switching after hydration.
 */
export default async function ProjectsPage({ searchParams }: { searchParams: Promise<{ filter?: string }> }) {
  const [{ filter }, cards] = await Promise.all([searchParams, getProjectCards()]);
  const initialMode = filter === "case-studies" ? "cases" : "all";

  // One list, one set of numbers: the hero stats, the JSON-LD description and
  // the grid's own count all describe the cards rendered in this HTML.
  const description = projectDescription(cards.length);
  const jsonLd = graph(
    collectionPageNode({
      path: "/projects",
      name: "AI & Software Case Studies | AsNexa Technologies",
      description,
      // Only cards that actually link to a detail page join the ItemList, so
      // the JSON-LD can never enumerate a URL this build does not produce.
      items: cards
        .filter((card) => card.hasCaseStudy)
        .map((card) => ({ name: card.title, url: absoluteUrl(`/projects/${card.slug}`) })),
    }),
    breadcrumbNode([
      ["Home", "/"],
      ["AI & Software Case Studies", "/projects"],
    ])
  );
  const stats = [
    { value: String(cards.length), label: "Projects shipped" },
    { value: String(cards.filter((card) => card.href && card.href !== "#" && !card.isPrivate).length), label: "Live and public" },
    { value: String(cases.length), label: "Full case studies" },
    { value: String(new Set(cards.map((card) => card.category)).size), label: "Kinds of work" },
  ];

  return (
    <>
      <LdScript data={jsonLd} />
      <div className="theme-root min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionRoot>
          <main id="main" tabIndex={-1} className="outline-none">
            <PortfolioExperience cards={cards} cases={cases} initialMode={initialMode} stats={stats} />

            <section aria-labelledby="pf2-cta" className="theme-dark relative isolate overflow-hidden bg-[#070b1a] py-24 text-text sm:py-32">
              <div aria-hidden="true" className="absolute inset-0 -z-10">
                <Image src="/images/redesign/projects/city-streaks.webp" alt="" fill sizes="100vw" className="object-cover" />
                <div className="absolute inset-0 bg-[#070b1a]/70" />
              </div>
              <div className="px-5 sm:px-8 lg:px-12 2xl:px-16">
                <div data-reveal data-glass className="lglass mx-auto max-w-3xl rounded-[2rem] px-6 py-12 text-center sm:px-12">
                  <h2 id="pf2-cta" className="font-display text-[2rem] font-medium leading-[1.08] tracking-[-0.02em] text-balance sm:text-5xl">
                    Want One of These Built for You?
                  </h2>
                  <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted">
                    Tell us the workflow. You get a written spec back before any code exists.
                  </p>
                  <div className="mt-9 flex justify-center">
                    <CtaButton href="/contact" tone="light">
                      Start a project
                    </CtaButton>
                  </div>
                </div>
              </div>
            </section>
          </main>
        </MotionRoot>
        <SiteFooter />
      </div>
    </>
  );
}
