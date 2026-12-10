import type { Metadata } from "next";
import { socialMetadata } from "@/pf/lib/seo";
import { Info } from "lucide-react";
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
  StatCounter,
  StatsStrip,
  SvgDefs,
  Timeline,
} from "@/components/kit";
import { ArchetypeB } from "@/components/archetypes";
import type { CaseSnapshot } from "@/content/ds/kit-types";
import {
  heroTiles,
  judgeUsOn,
  measurementRules,
  snapshots,
  workCta,
  workFaqs,
  workHero,
} from "@/content/pages/work";

/** The root layout's title template appends the brand to <title>; og/twitter titles need it spelled out. */
const pageTitle = "Case Snapshots";
const title = `${pageTitle} | ${company.name}`;
const description =
  "Six applied AI workflows worked through end to end: the constraint, our approach, what we'd measure, and what the system may not decide. Illustrative.";

export const metadata: Metadata = {
  title: pageTitle,
  description,
  alternates: { canonical: "/work" },
  ...socialMetadata("/work", title, description),
};

/** One snapshot. The `basis` line is rendered on every card, by construction. */
function Snapshot({ item, flip }: { item: CaseSnapshot; flip: boolean }) {
  return (
    <GlassCard
      as="article"
      padding="lg"
      radius="lg"
      interactive
      data-stagger-item
      aria-labelledby={`snap-${item.index}`}
      className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]"
    >
      <div className={flip ? "lg:order-2" : ""}>
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-sm text-accent">{item.index}</span>
          <span className="rounded-full border border-line-strong px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted">
            {item.sector}
          </span>
        </div>
        <h3 id={`snap-${item.index}`} className="mt-5 font-display text-d3 font-medium leading-tight text-text">
          {item.title}
        </h3>

        <h4 className="mt-7 font-mono text-eyebrow uppercase text-accent-soft">The Constraint</h4>
        <p className="mt-2 leading-relaxed text-muted">{item.challenge}</p>

        <h4 className="mt-6 font-mono text-eyebrow uppercase text-accent-soft">How We Would Approach It</h4>
        <p className="mt-2 leading-relaxed text-muted">{item.approach}</p>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Components involved">
          {item.stack.map((s) => (
            <li key={s} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
              {s}
            </li>
          ))}
        </ul>

        {/* Required by the CaseSnapshot type, rendered on every card: a reader
            never has to work out whether this was delivered. */}
        <p className="mt-7 flex items-start gap-3 rounded-2xl border border-notice/40 bg-notice/10 px-4 py-3 text-sm leading-relaxed text-muted">
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-notice" />
          {item.basis}
        </p>
      </div>

      <div className={flip ? "lg:order-1" : ""}>
        {item.image && (
          <KitImage
            slot={item.image}
            sizes="(min-width: 1024px) 32vw, 100vw"
            className="aspect-[4/3] rounded-glass"
          />
        )}
        <dl className="mt-6 space-y-5">
          {item.measures.map((m) => (
            <div key={m.label} className="rounded-2xl border border-line bg-raise p-5">
              <StatCounter stat={m} size="sm" />
            </div>
          ))}
        </dl>
      </div>
    </GlassCard>
  );
}

/**
 * Case snapshots index — archetype B, the bento grid hero.
 *
 * Eleven sections: bento hero, the standing disclosure, six snapshots, how we
 * turn a target into a measure, what we would want to be judged on, what a
 * real case study will contain, FAQ and the closing CTA.
 *
 * Its nav neighbours in the Resources group are Insights (archetype F) and the
 * design system, so no adjacent page repeats this layout.
 */
export default function WorkPage() {
  return (
    <>
      <FaqJsonLd items={workFaqs} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="theme-root min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionProvider>
          <main id="main" tabIndex={-1} className="outline-none">
            {/* 1 — bento hero (clip-path technique 3 on one tile) */}
            <ArchetypeB hero={workHero} tiles={heroTiles} />

            {/* 2 — the standing disclosure, before anything that looks like proof */}
            <Section labelledBy="basis-h" tone="raised" tight>
              <div className="shell-narrow mx-auto">
                <SectionHeader
                  id="basis-h"
                  eyebrow="Read this first"
                  title="None of These Are Client Results"
                  intro="Placed above the snapshots rather than in a footnote under them, because a disclosure that arrives after the evidence is not a disclosure."
                  align="center"
                />
                <GlassCard padding="lg" radius="lg" className="mt-10">
                  <p className="leading-relaxed text-muted">
                    AsNexa has not yet published a client case study. Everything below is a scenario we wrote: a
                    realistic composite of a workflow, the constraints around it, and the measures we would set at the
                    start of an engagement. The figures are design targets, each one carrying a note that says so.
                  </p>
                  <p className="mt-4 leading-relaxed text-muted">
                    We publish them because the shape of the thinking is genuinely useful to someone deciding whether
                    to start — and because the alternative, an empty page or a wall of logos we have no permission to
                    use, is less honest rather than more modest. As clients approve real engagements, each scenario
                    will be replaced by one, and the replacement will be obvious.
                  </p>
                </GlassCard>
              </div>
            </Section>

            {/* 3 — jump index, so six long articles stay navigable */}
            <Section labelledBy="index-h" tight>
              <SectionHeader id="index-h" eyebrow="By sector" title="Jump to a Workflow" />
              <ul data-stagger className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {snapshots.map((s) => (
                  <li key={s.index} data-stagger-item>
                    <a
                      href={`#snap-${s.index}`}
                      className="lglass-thin flex min-h-16 items-center gap-4 rounded-2xl px-5 transition-colors duration-300 hover:bg-raise-2"
                    >
                      <span className="font-mono text-sm text-accent">{s.index}</span>
                      <span>
                        <span className="block text-sm font-semibold text-text">{s.sector}</span>
                        <span className="block text-xs text-faint">{s.title}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </Section>

            {/* 4 — the six snapshots */}
            <Section labelledBy="snaps-h">
              <SectionHeader
                id="snaps-h"
                eyebrow="Six workflows"
                title="What a Scoped Engagement Looks Like"
                intro="Each one names the constraint, the approach, three measures and the decision the system is not allowed to make on its own."
              />
              <div data-stagger className="mt-12 space-y-8">
                {snapshots.map((s, i) => (
                  <Snapshot key={s.index} item={s} flip={i % 2 === 1} />
                ))}
              </div>
            </Section>

            {/* 5 — how a target becomes a measure */}
            <Section id="measures" labelledBy="measures-h" tone="raised">
              <SectionHeader
                id="measures-h"
                eyebrow="Measurement"
                title="How a Number Earns Its Place"
                intro="The five steps between 'it feels better' and a figure anyone should act on. This is the part of an engagement clients are most surprised to be charged for, and the part that saves the most money."
              />
              <div className="mt-12">
                <Timeline phases={measurementRules} label="How we build a measure" variant="center" />
              </div>
            </Section>

            {/* 6 — judge us on these */}
            <Section labelledBy="judge-h">
              <SectionHeader
                id="judge-h"
                eyebrow="If you hire us"
                title="Four Numbers Worth Holding Us To"
                intro="Deliberately not the ones that look best on a slide. Each of these is hard to game without actually doing the work."
                align="center"
              />
              <div className="mt-12">
                <StatsStrip stats={judgeUsOn} columns={4} />
              </div>
            </Section>

            {/* 7 — what a real case study will contain */}
            <Section labelledBy="real-h" tone="raised">
              <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
                <SectionHeader
                  id="real-h"
                  eyebrow="When these become real"
                  title="What a Published Case Study Will Contain"
                  intro="Written down now, while there is nothing to lose by committing to it."
                />
                <ol data-stagger className="space-y-4">
                  {[
                    "The client's name, used with their written permission, or no case study at all.",
                    "The baseline the work was measured against, and how that baseline was established.",
                    "What the system was not allowed to do, and who signed off on the decisions it escalated.",
                    "At least one thing that went wrong, and what it cost to fix.",
                    "The handover: what the client's team can change unaided, and what they still cannot.",
                  ].map((t, i) => (
                    <li key={t} data-stagger-item className="flex gap-5 rounded-2xl border border-line bg-raise p-5">
                      <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                      <p className="leading-relaxed text-muted">{t}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </Section>

            {/* 8 — what the six have in common */}
            <Section labelledBy="thread-h">
              <SectionHeader
                id="thread-h"
                eyebrow="The common thread"
                title="Four Things Every One of These Shares"
                intro="Six different sectors, and the same four structural decisions. That is the argument for scoping by workflow rather than by industry."
              />
              <ul data-stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    t: "A Narrow, High-Volume Job",
                    b: "Each one automates a job that runs hundreds of times a month with a known shape. Breadth comes later, if at all.",
                  },
                  {
                    t: "An Explicit Refusal",
                    b: "Every system has a decision it is forbidden to make alone — the clinical judgement, the refund, the redline, the coverage call.",
                  },
                  {
                    t: "Sources Attached to Answers",
                    b: "Where the system asserts a fact, it carries the passage or the record it came from. Unsourced assertions are suppressed, not shown.",
                  },
                  {
                    t: "A Measure That Can Fail",
                    b: "Each names a number that could come back bad. A target that cannot embarrass anyone is not a measure.",
                  },
                ].map((x) => (
                  <GlassCard key={x.t} as="li" data-stagger-item material="thin">
                    <h3 className="font-display text-xl font-medium leading-tight text-text">{x.t}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{x.b}</p>
                  </GlassCard>
                ))}
              </ul>
            </Section>

            {/* 9 — FAQ */}
            <Faq
              items={workFaqs}
              id="work-faq"
              eyebrow="About these snapshots"
              title="The Questions This Page Should Raise"
              tone="base"
            />

            {/* 10 — closing CTA */}
            <CTABand
              id="work-cta"
              title={workCta.title}
              accent={workCta.accent}
              body={workCta.body}
              primary={workCta.primary}
              secondary={workCta.secondary}
            />
          </main>
        </MotionProvider>
        <SiteFooter />
      </div>
    </>
  );
}
