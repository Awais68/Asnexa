import type { Metadata } from "next";
import { socialMetadata } from "@/pf/lib/seo";
import { Clock, PenLine } from "lucide-react";
import { company } from "@/content/site";
import {
  CTABand,
  Faq,
  FaqJsonLd,
  GlassCard,
  GlassNav,
  KitImage,
  MotionProvider,
  Section,
  SectionHeader,
  SiteFooter,
  StatsStrip,
  SvgDefs,
} from "@/components/kit";
import { icon } from "@/components/kit/icons";
import { ArchetypeF } from "@/components/archetypes";
import type { Article } from "@/content/ds/kit-types";
import {
  articles,
  draftingCount,
  editorialProcess,
  insightsCta,
  insightsFaqs,
  insightsHero,
  insightsStats,
  publishedCount,
  standards,
  topics,
} from "@/content/pages/insights";

/** The root layout's title template appends the brand to <title>; og/twitter titles need it spelled out. */
const pageTitle = "AI Engineering Insights";
const title = `${pageTitle} | ${company.name}`;
const description =
  "Specific writing on evaluation sets, retrieval failures, refusal design, voice handoffs and what a resolved case costs, from the engineers doing the work.";

export const metadata: Metadata = {
  title: pageTitle,
  description,
  alternates: { canonical: "/insights" },
  ...socialMetadata("/insights", title, description),
};

/**
 * An article card. A piece that is still drafting renders as a non-link with
 * a visible status chip — the `status` field decides, so a card can never
 * quietly become a link to a route that does not exist.
 */
function ArticleCard({ article, featured = false }: { article: Article; featured?: boolean }) {
  const drafting = article.status === "drafting";
  return (
    <GlassCard
      as="article"
      data-stagger-item
      interactive
      lift={!drafting}
      padding="none"
      className={`group flex flex-col overflow-hidden ${featured ? "lg:flex-row" : ""}`}
    >
      {article.image && (
        <KitImage
          slot={article.image}
          sizes={featured ? "(min-width: 1024px) 48vw, 100vw" : "(min-width: 1024px) 31vw, 100vw"}
          className={featured ? "aspect-[16/10] lg:w-1/2" : "aspect-[16/9]"}
        />
      )}
      <div className="flex flex-1 flex-col p-7">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-line-strong px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-accent">
            {article.topic}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-faint">
            <Clock aria-hidden="true" className="size-3.5" />
            {article.minutes} min
          </span>
        </div>
        <h3
          className={`mt-4 font-display font-medium leading-tight text-text ${
            featured ? "text-d2" : "text-d3"
          }`}
        >
          {article.title}
        </h3>
        <p className="mt-3 flex-1 leading-relaxed text-muted">{article.dek}</p>
        <p className="mt-6">
          {drafting ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-notice/40 bg-notice/10 px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-notice">
              <PenLine aria-hidden="true" className="size-3.5" />
              In draft — not published yet
            </span>
          ) : (
            <a
              href={`/insights/${article.slug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent-soft"
            >
              Read the piece
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          )}
        </p>
      </div>
    </GlassCard>
  );
}

/**
 * Insights hub — archetype F, the pinned timeline hero.
 *
 * Eleven sections: pinned hero with the editorial process scrolling past it,
 * the standing note counting what is published versus in review, the featured
 * piece, the article grid, topics, editorial standards, the figures, what we
 * will not publish, FAQ and the closing CTA.
 *
 * Its Resources-group neighbour is Case snapshots (archetype B).
 */
export default function InsightsPage() {
  const [featured, ...rest] = articles;
  // The hero chips and the standing note are counted from the same list the
  // grid renders, so publishing a piece can no longer leave them behind.
  const hero = {
    ...insightsHero,
    media: {
      ...insightsHero.media!,
      chips: [
        { value: String(articles.length), label: "Articles" },
        { value: String(topics.length), label: "Themes" },
      ],
    },
  };

  return (
    <>
      <FaqJsonLd items={insightsFaqs} />
      <div className="theme-root min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionProvider>
          <main id="main" tabIndex={-1} className="outline-none">
            {/* 1 + 2 — pinned hero (clip-path technique 2) with the editorial
                   process as the scrolling column */}
            <ArchetypeF hero={hero} phases={editorialProcess} />

            {/* 3 — the standing note */}
            <Section labelledBy="status-h" tone="raised" tight>
              <div className="shell-narrow mx-auto">
                <GlassCard padding="lg" radius="lg">
                  <h2 id="status-h" className="font-display text-d3 font-medium text-text">
                    {publishedCount > 0
                      ? `${publishedCount} Published, ${draftingCount} Still in Review`
                      : "Nothing Here Is Published Yet"}
                  </h2>
                  <p className="mt-4 leading-relaxed text-muted">
                    {draftingCount} pieces are written and in review, and {publishedCount} have been published, so each
                    card below is either a link to its article or an &ldquo;in draft&rdquo; chip. We are listing them
                    because the subjects say more about how we work than another paragraph about our approach would, and
                    because a shelf of &ldquo;coming soon&rdquo; links that return a 404 is the exact failure this site
                    is trying to avoid.
                  </p>
                </GlassCard>
              </div>
            </Section>

            {/* 4 — the featured piece */}
            <Section labelledBy="featured-h">
              <SectionHeader
                id="featured-h"
                eyebrow="In review"
                title="The One We Argued About Most"
                intro="Two engineers disagreed about the conclusion for a fortnight. It is better for it, and a week late because of it."
              />
              <div data-stagger className="mt-12">
                <ArticleCard article={featured} featured />
              </div>
            </Section>

            {/* 5 — the rest */}
            <Section labelledBy="grid-h" tone="raised">
              <SectionHeader
                id="grid-h"
                eyebrow="The shelf"
                title={`${rest.length} More in the Queue`}
                intro="Ordered by how close they are to finished, which is not the same as how useful they are."
              />
              <div data-stagger className="mt-12 grid gap-6 lg:grid-cols-3">
                {rest.map((a) => (
                  <ArticleCard key={a.slug} article={a} />
                ))}
              </div>
            </Section>

            {/* 6 — topics */}
            <Section labelledBy="topics-h">
              <SectionHeader
                id="topics-h"
                eyebrow="Topics"
                title={`${topics.length} Subjects We Keep Returning To`}
                intro="The count beside each one is what exists today, drafts included. We would rather show a one than round it up to a category."
              />
              <ul data-stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {topics.map((t) => (
                  <GlassCard key={t.name} as="li" data-stagger-item material="thin">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-xl font-medium text-text">{t.name}</h3>
                      <span className="font-mono text-sm text-accent">{t.count}</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{t.body}</p>
                  </GlassCard>
                ))}
              </ul>
            </Section>

            {/* 7 — editorial standards */}
            <Section id="standards" labelledBy="standards-h" tone="raised">
              <SectionHeader
                id="standards-h"
                eyebrow="Editorial standards"
                title="Four Commitments, Written Before the First Post"
                intro="Easier to commit to now than after a piece has started doing well."
              />
              <ul data-stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {standards.map((s) => {
                  const Ico = icon(s.icon);
                  return (
                    <GlassCard key={s.title} as="li" data-stagger-item interactive>
                      <Ico aria-hidden="true" className="size-6 text-accent" />
                      <h3 className="mt-4 font-display text-xl font-medium leading-tight text-text">{s.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{s.body}</p>
                    </GlassCard>
                  );
                })}
              </ul>
            </Section>

            {/* 8 — figures */}
            <Section labelledBy="pub-stats-h">
              <SectionHeader
                id="pub-stats-h"
                eyebrow="The shelf, counted"
                title="Where This Actually Stands"
                align="center"
              />
              <div className="mt-12">
                <StatsStrip stats={insightsStats} columns={4} />
              </div>
            </Section>

            {/* 9 — what we will not publish */}
            <Section labelledBy="never-h" tone="raised">
              <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
                <SectionHeader
                  id="never-h"
                  eyebrow="What will never appear here"
                  title="Five Things We Are Not Going to Write"
                  intro="Most of them would get more traffic than the things we are writing. That is rather the point."
                />
                <ol data-stagger className="space-y-3">
                  {[
                    "A benchmark table comparing models, published a week before it stops being true.",
                    "A client's results, however anonymised, without their written sign-off.",
                    "A prediction about where the industry goes next, dressed up as analysis.",
                    "A piece whose actual purpose is to rank for a keyword.",
                    "Anything behind an email gate.",
                  ].map((t, i) => (
                    <li key={t} data-stagger-item className="flex gap-5 rounded-2xl border border-line bg-raise p-5">
                      <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                      <p className="leading-relaxed text-muted">{t}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </Section>

            {/* 10 — FAQ */}
            <Faq
              items={insightsFaqs}
              id="insights-faq"
              eyebrow="About this page"
              title="Reasonable Questions About an Empty Shelf"
              tone="base"
            />

            {/* 11 — closing CTA */}
            <CTABand
              id="insights-cta"
              title={insightsCta.title}
              accent={insightsCta.accent}
              body={insightsCta.body}
              primary={insightsCta.primary}
              secondary={insightsCta.secondary}
            />
          </main>
        </MotionProvider>
        <SiteFooter />
      </div>
    </>
  );
}
