import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Cable, Handshake, MessagesSquare, Rocket, Building2, Sprout, TrendingUp } from "lucide-react";
import { Button, GlassCard, KitImage, Section, SectionHeader, StatsStrip } from "@/components/kit";
import { TechLogo } from "@/components/ui/TechLogo";
import type { Industry } from "@/content/types";
import { screens, slotKeys, type IndustryPageContent, type ScreenKey } from "@/content/industry-pages";
import { techCategories } from "@/content/technology";
import { projectCount } from "@/pf/data/projects";
import { testimonials } from "@/pf/data/site";
import { titleCase, titleCaseParts } from "@/lib/title-case";

type Props = { industry: Industry; page: IndustryPageContent };

/** Heading with an accented tail. Both halves are title-cased together, so an
 *  industry name dropped into either one reads in Title Case. */
const Highlight = ({ title, highlight }: { title: string; highlight: string }) => {
  const [head, tail] = titleCaseParts([title, ` ${highlight}`]);
  return (
    <>
      {head} <span className="accent-text">{tail.trimStart()}</span>
    </>
  );
};

const pad = (n: number) => String(n).padStart(2, "0");

/* ── 1. Intro: copy + framed photo ─────────────────────────────────────── */
export function IndustryIntro({ industry, page }: Props) {
  const keys = slotKeys(industry.slug);
  return (
    <Section id="overview" labelledBy="overview-h">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <SectionHeader
            id="overview-h"
            eyebrow={`${industry.name} AI development`}
            title={<Highlight title={page.intro.title} highlight={page.intro.highlight} />}
          />
          <div data-reveal className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-pretty text-muted">
            {page.intro.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <div data-reveal className="mt-9">
            <Button href="/contact">Request a demo</Button>
          </div>
        </div>
        <div data-reveal className="relative">
          <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-glass-lg bg-accent-2/10 blur-2xl" />
          <div className="lglass rounded-glass-lg p-2.5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-glass">
              <div data-drift="-6" className="absolute -inset-y-[8%] inset-x-0">
                <KitImage fill slot={{ photoKey: keys.intro, alt: page.intro.alt, src: page.localPhotos?.intro }} sizes="(min-width:1024px) 40vw, 100vw" treatment="none" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ── 2. Impact: three design targets ────────────────────────────────────── */
export function IndustryImpact({ page }: Props) {
  return (
    <Section id="impact" labelledBy="impact-h" tone="raised">
      <SectionHeader
        id="impact-h"
        eyebrow="Measurable by design"
        title={<Highlight title={page.impact.title} highlight={page.impact.highlight} />}
        intro={page.impact.intro}
      />
      <div className="mt-12">
        <StatsStrip stats={page.impact.stats} />
      </div>
    </Section>
  );
}

/* ── 3. Solutions: four alternating rows ────────────────────────────────── */
export function IndustrySolutions({ industry, page }: Props) {
  const keys = slotKeys(industry.slug);
  return (
    <Section id="solutions" labelledBy="solutions-h">
      <SectionHeader
        id="solutions-h"
        eyebrow={`What ${page.noun} software do we build?`}
        title={<Highlight title="Custom AI-Powered" highlight={`${industry.name} Software Development`} />}
      />
      <ol className="mt-16 space-y-20 lg:space-y-28">
        {page.solutions.map((s, i) => {
          const flip = i % 2 === 1;
          return (
            <li key={s.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className={flip ? "lg:order-2" : ""}>
                <div className="lglass rounded-glass-lg p-2.5">
                  <div data-clip-reveal={flip ? "right" : "left"} className="ind-frame">
                    <KitImage
                      fill
                      slot={{ photoKey: keys.solution(i), alt: s.alt, src: page.localPhotos?.solutions?.[i] ?? undefined }}
                      sizes="(min-width:1024px) 45vw, 100vw"
                      treatment="none"
                    />
                  </div>
                </div>
              </div>
              <div data-reveal>
                <p className="font-mono text-sm font-semibold text-accent">{pad(i + 1)}</p>
                <h3 className="mt-3 font-display text-d3 font-medium text-balance text-text">{s.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-pretty text-muted">{s.body}</p>
                <ul data-stagger className="mt-7 grid gap-3 sm:grid-cols-2">
                  {s.points.map((p) => (
                    <li key={p.title} data-stagger-item data-glass className="lglass-thin glass-distort rounded-2xl p-4">
                      <p className="flex items-center gap-2 font-semibold text-text">
                        <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-accent-2-text" />
                        {p.title}
                      </p>
                      <p className="mt-1 pl-6 text-sm leading-relaxed text-muted">{p.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

/* ── 5. Stack: sticky intro + stacking capability cards ─────────────────── */
const STACK: { id: string; title: string; body: (noun: string) => string }[] = [
  { id: "ai", title: "AI Agents & Language Models", body: (n) => `Agents that read, decide and act inside your ${n} workflows, grounded in your own data and evaluated against real cases before launch.` },
  { id: "voice", title: "Voice & Conversation", body: (n) => `Phone and chat assistants that answer ${n} customers in natural language, and hand over to a person with a summary when they should.` },
  { id: "integration", title: "Automation & Integration", body: () => "Connectors, webhooks and MCP servers that let the AI work inside the CRM, ERP and tools your team already uses." },
  { id: "frontend", title: "Web & Product Engineering", body: (n) => `Fast, accessible web and mobile products that put the AI in front of ${n} customers and staff where they already work.` },
  { id: "cloud", title: "Cloud, Monitoring & Handover", body: () => "Repeatable deployments, traces and dashboards, then source code, runbooks and evaluation sets handed to your team." },
];

export function IndustryStack({ industry, page }: Props) {
  return (
    <Section id="technology" labelledBy="technology-h" tone="raised">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
          <SectionHeader
            id="technology-h"
            eyebrow={`Which technologies do we use for ${page.noun}?`}
            title={<Highlight title="The Technologies We Build on for" highlight={`${industry.name} AI`} />}
            intro="One production toolchain under every build, chosen per project for the job rather than the trend."
          />
          <div data-reveal className="mt-8">
            <Button href="/services" variant="secondary" arrow={false} icon={ArrowUpRight}>
              View all services
            </Button>
          </div>
        </div>
        <ol className="space-y-6">
          {STACK.map((c, i) => {
            const cat = techCategories.find((t) => t.id === c.id);
            return (
              <li
                key={c.id}
                data-stack-card
                className="ind-stack-card lglass-panel rounded-glass p-7 shadow-[var(--shadow-glass)] sm:p-8"
                style={{ "--i": i } as React.CSSProperties}
              >
                <div className="flex items-start justify-between gap-6">
                  <h3 className="font-display text-2xl font-medium text-text">{c.title}</h3>
                  <span aria-hidden="true" className="font-display text-4xl font-semibold text-accent">
                    {pad(i + 1)}
                  </span>
                </div>
                <p className="mt-4 leading-relaxed text-muted">{c.body(page.noun)}</p>
                {cat && (
                  <ul className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5" aria-label={`${c.title} tools`}>
                    {cat.items.slice(0, 7).map((t) => (
                      <li key={t.name} className="inline-flex items-center gap-2 rounded-full border border-line bg-raise px-3 py-1.5 text-sm text-text">
                        <TechLogo name={t.name} logo={t.logo} className="size-4" />
                        {t.name}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}

/* ── 6. Benefits: six numbered glass cards ──────────────────────────────── */
export function IndustryBenefits({ industry, page }: Props) {
  return (
    <Section id="benefits" labelledBy="benefits-h">
      <SectionHeader
        id="benefits-h"
        eyebrow="What can AI improve for you?"
        title={<Highlight title="How AI Can Simplify Your" highlight={`${industry.name} operations`} />}
      />
      <ul data-stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {page.benefits.map((b, i) => (
          <GlassCard key={b.title} as="li" interactive lift padding="md" data-stagger-item>
            <p className="flex items-baseline gap-3">
              <span className="font-display text-xl font-semibold text-accent">{pad(i + 1)}</span>
              <span className="font-display text-lg font-medium text-text">{b.title}</span>
            </p>
            <p className="mt-3 pl-9 leading-relaxed text-muted">{b.body}</p>
          </GlassCard>
        ))}
      </ul>
    </Section>
  );
}

/* ── 7. Mid CTA — technique #3, inverted polygon ────────────────────────── */
export function IndustryMidCta({ page, screen }: Props & { screen: ScreenKey }) {
  const s = screens[screen];
  return (
    <section aria-labelledby="mid-cta-h" className="section-tight">
      <div className="shell">
        <div data-reveal className="ind-cut theme-dark text-text">
          <Image src={s.src} alt="" fill sizes="(min-width:1280px) 1200px, 100vw" className="object-cover object-left-top" />
          <div aria-hidden="true" className="ind-cut__frame" />
          <div aria-hidden="true" className="ind-cut__veil" />
          <div className="ind-cut__copy">
            <h2 id="mid-cta-h" className="font-display text-d3 font-medium text-balance text-text">
              {page.cta.title}
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-muted">{page.cta.body}</p>
            <div className="mt-8">
              <Button href="/contact" magnetic>
                Contact us today
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 8. Who benefits: three photo cards ─────────────────────────────────── */
export function IndustryWho({ industry, page }: Props) {
  const keys = slotKeys(industry.slug);
  return (
    <Section id="who" labelledBy="who-h" tone="raised">
      <SectionHeader
        id="who-h"
        eyebrow="Who benefits"
        align="center"
        title={<Highlight title="Built Around Every" highlight={`Stakeholder in ${page.noun}`} />}
      />
      <ul data-stagger className="mt-12 grid gap-6 md:grid-cols-3">
        {page.who.map((w, i) => (
          <GlassCard key={w.title} as="li" padding="none" lift data-stagger-item className="overflow-hidden">
            <div className="p-2.5 pb-0">
              <div className="group relative aspect-[4/3] overflow-hidden rounded-[1.25rem]">
                <KitImage
                  fill
                  slot={{ photoKey: keys.who(i), alt: w.alt, src: page.localPhotos?.who?.[i] ?? undefined }}
                  sizes="(min-width:768px) 33vw, 100vw"
                  treatment="none"
                  className="[&_img]:group-hover:scale-105"
                />
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-display text-lg font-medium text-text">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{w.body}</p>
            </div>
          </GlassCard>
        ))}
      </ul>
    </Section>
  );
}

/* ── 9. Business sizes: ruled list ──────────────────────────────────────── */
const SIZES = [
  { icon: Sprout, title: "Startups", body: (n: string) => `From idea to a working MVP: we help ${n} startups validate the concept, build the first release and refine it after launch.` },
  { icon: TrendingUp, title: "Scale-Ups", body: (n: string) => `As volume grows, we automate the work that doesn't scale and connect the tools your ${n} team has outgrown.` },
  { icon: Building2, title: "Small and Mid-Sized Businesses", body: () => "Replace spreadsheets and manual follow-up with focused AI tools that pay for themselves, without an internal AI team." },
  { icon: Rocket, title: "Enterprises", body: () => "Production AI inside existing systems of record, with security review, audit trails and a handover your engineers can own." },
];

export function IndustrySizes({ industry, page }: Props) {
  return (
    <Section id="sizes" labelledBy="sizes-h">
      <SectionHeader
        id="sizes-h"
        eyebrow="Who do we work with?"
        title={<Highlight title="The Range of" highlight={`${industry.name} Businesses We Support`} />}
      />
      <ol data-stagger className="mt-12 border-t border-line">
        {SIZES.map((s, i) => (
          <li key={s.title} data-stagger-item>
            <Link
              href="/contact"
              className="group grid items-start gap-4 border-b border-line py-7 transition-colors hover:bg-raise sm:grid-cols-[4rem_minmax(0,16rem)_1fr_auto] sm:gap-8 sm:px-3"
            >
              <span className="font-mono text-sm text-accent">{pad(i + 1)}</span>
              <span className="flex items-center gap-3 font-display text-xl font-medium text-text">
                <s.icon aria-hidden="true" className="size-5 text-accent-2-text" />
                {s.title}
              </span>
              <span className="max-w-xl leading-relaxed text-muted">{s.body(page.noun)}</span>
              <span
                aria-hidden="true"
                className="hidden size-10 items-center justify-center rounded-full border border-line-strong text-text transition-all duration-300 group-hover:rotate-45 group-hover:bg-accent-2 group-hover:text-on-accent sm:inline-flex"
              >
                <ArrowUpRight className="size-4" />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ── 12. Why us: dark band, three pillars + real figures ────────────────── */
export function IndustryWhyUs({ page }: Props) {
  const avg = testimonials.reduce((a, t) => a + t.rating, 0) / Math.max(1, testimonials.length);
  const pillars = [
    { icon: Cable, title: "Integration First", body: "Most of the work is connecting to the systems you already run. We map them first and tell you early if one has no workable path." },
    { icon: Handshake, title: titleCase(`Built for ${page.noun}`), body: `Workflows, guardrails and evaluation sets shaped around how ${page.noun} teams actually work, not a generic chatbot.` },
    { icon: MessagesSquare, title: "A Direct Line to the Engineer", body: "You talk to the person writing the code, from the first call to the handover. No account-manager relay." },
  ];
  const figures = [
    { value: projectCount, suffix: "+", label: "Projects shipped" },
    { value: 5, suffix: "+", label: "Years building software" },
    { value: avg.toFixed(1), label: "Average client rating" },
    { value: 100, suffix: "%", label: "Code handed over" },
  ];
  return (
    <section aria-labelledby="why-h" className="theme-dark section relative overflow-hidden bg-bg text-text">
      <div aria-hidden="true" data-drift="-14" className="absolute left-1/2 top-0 -z-0 size-[36rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
      <div className="shell relative">
        <SectionHeader id="why-h" eyebrow="Why choose us for your next project?" title="Working With Us Is an Investment in Your Future" />
        <ul data-stagger className="mt-12 grid gap-5 md:grid-cols-3">
          {pillars.map((p, i) => (
            <GlassCard key={p.title} as="li" interactive padding="md" data-stagger-item>
              <span className="inline-flex size-11 items-center justify-center rounded-xl border border-line-strong text-accent">
                <p.icon aria-hidden="true" className="size-5" />
              </span>
              <p className="mt-5 font-mono text-xs text-accent">{pad(i + 1)}</p>
              <h3 className="mt-1 font-display text-lg font-medium text-text">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.body}</p>
            </GlassCard>
          ))}
        </ul>
        <dl data-reveal className="lglass mt-8 grid grid-cols-2 gap-y-8 rounded-glass px-6 py-8 lg:grid-cols-4">
          {figures.map((f) => (
            <div key={f.label} className="flex flex-col-reverse text-center">
              <dt className="mt-2 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-faint">{f.label}</dt>
              <dd
                className="font-display text-4xl font-semibold text-text"
                data-count={typeof f.value === "number" ? f.value : undefined}
                data-suffix={f.suffix}
              >
                {f.value}
                {f.suffix}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-center text-xs text-faint">
          Projects counted from our portfolio; rating averaged across published Fiverr and Upwork reviews; handover is a contract term on every build.
        </p>
      </div>
    </section>
  );
}

/* ── 14. Closing CTA — technique #4, two floats squeeze the heading ─────── */
export function IndustryFinalCta({ industry }: Props) {
  return (
    <section aria-labelledby="final-cta-h" className="section relative overflow-hidden">
      <div className="shell">
        <div data-reveal className="lglass flow-root rounded-glass-lg p-6 sm:p-10">
          <div aria-hidden="true" data-drift="-6" className="ind-squeeze__l bg-accent-2" />
          <div aria-hidden="true" data-drift="6" className="ind-squeeze__r bg-accent" />
          <div className="py-6 text-center lg:py-14">
            <h2 id="final-cta-h" className="font-display text-d2 font-medium text-balance text-text">
              Steer Your {titleCase(industry.name)} Business Forward With a Partner You Can Trust
            </h2>
            <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-muted">
              A written spec, a fixed first release and the code in your hands at the end.
            </p>
            <div className="mt-8 flex justify-center">
              <Button href="/contact" size="lg" magnetic>
                Get your project done
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
