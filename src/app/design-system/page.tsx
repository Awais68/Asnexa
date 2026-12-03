import type { Metadata } from "next";
import { company } from "@/content/site";
import {
  Accordion,
  Button,
  CTABand,
  Faq,
  GlassCard,
  GlassNav,
  KitImage,
  LogoStrip,
  Marquee,
  MotionProvider,
  Section,
  SectionHeader,
  SiteFooter,
  StatCounter,
  StatsStrip,
  SvgDefs,
  Timeline,
} from "@/components/kit";
import {
  ArchetypeA,
  ArchetypeB,
  ArchetypeC,
  ArchetypeD,
  ArchetypeE,
  ArchetypeF,
  archetypes,
} from "@/components/archetypes";
import {
  demoCapabilities,
  demoChallenges,
  demoFaqs,
  demoHeroes,
  demoLogos,
  demoMarquee,
  demoPhases,
  demoQuote,
  demoShowcase,
  demoStats,
  demoTiles,
} from "@/content/ds/demo";
import { icon } from "@/components/kit/icons";
import { Frame, Shelf, Slot } from "./_Shelf";

export const metadata: Metadata = {
  title: `Design system | ${company.name}`,
  description:
    "Internal reference for the ASNEXA liquid-glass UI kit: design tokens, components, clip-path techniques, motion hooks and the six layout archetypes.",
  // Internal reference, never a search result.
  robots: { index: false, follow: false },
};

const swatches = [
  { name: "navy", value: "#060B1A", role: "Page base. Every dark page starts here." },
  { name: "navy-2", value: "#0A1226", role: "Raised sections, alternating bands." },
  { name: "navy-3", value: "#121C3C", role: "Opaque panels and timeline nodes." },
  { name: "navy-4", value: "#1B2854", role: "Borders and chart gridlines." },
  { name: "cyan", value: "#3FE0FF", role: "Accent stop one. Eyebrows, numbers, icons." },
  { name: "iris", value: "#7C5CFF", role: "Accent stop two. Glows and gradient ends." },
  { name: "cream", value: "#F7F3EC", role: "Primary text. Warm, never pure white." },
  { name: "cream-2", value: "#D9D4CC", role: "Body copy on dark surfaces." },
  { name: "cream-3", value: "#A6A2A0", role: "Captions and metadata only." },
];

const typeScale = [
  { token: "text-d1", label: "Display 1 — page headline", cls: "text-d1" },
  { token: "text-d2", label: "Display 2 — section headline", cls: "text-d2" },
  { token: "text-d3", label: "Display 3 — card headline", cls: "text-d3" },
];

const motionHooks = [
  ["data-hero-in", "One-shot entrance, staggered in DOM order."],
  ["data-split", "Heading whose .split-line rows rise into place."],
  ["data-reveal", "Fade and rise on first scroll into view."],
  ["data-stagger / -item", "Container whose children arrive in sequence."],
  ["data-count / -suffix", "Count-up from zero on first view."],
  ["data-parallax", "yPercent drift, scrubbed to scroll."],
  ["data-float", "Slow continuous bob. Decorative only."],
  ["data-pin / -target", "Opt-in GSAP pin. Prefer CSS position: sticky."],
  ["data-hscroll", "Pins a section and translates its .hrail sideways."],
  ["data-magnetic", "Element leans toward the pointer, springs back."],
  ["data-glass", "Pointer-tracked specular hotspot (--mx / --my)."],
];

const index = [
  ["tokens", "Colour tokens"],
  ["type", "Typography"],
  ["materials", "Glass materials"],
  ["buttons", "Buttons"],
  ["cards", "Cards & capabilities"],
  ["stats", "Stats & counters"],
  ["strips", "Marquee & logo strip"],
  ["accordion", "Accordion"],
  ["timeline", "Timeline"],
  ["headers", "Section headers"],
  ["clip", "Clip-path techniques"],
  ["motion", "Motion hooks"],
  ["arch-a", "Archetype A"],
  ["arch-b", "Archetype B"],
  ["arch-c", "Archetype C"],
  ["arch-d", "Archetype D"],
  ["arch-e", "Archetype E"],
  ["arch-f", "Archetype F"],
  ["faq", "FAQ"],
];

export default function DesignSystemPage() {
  return (
    <div className="theme-navy min-h-dvh">
      <SvgDefs />
      <GlassNav />
      <MotionProvider>
        <main id="main" tabIndex={-1} className="outline-none">
          {/* ── Overview ───────────────────────────────────────────── */}
          <Section tone="base" labelledBy="ds-h">
            <SectionHeader
              id="ds-h"
              as="h1"
              eyebrow="Internal reference"
              title="The ASNEXA design system"
              intro="One theme, six layouts. Every token, component, clip-path technique and motion hook on this page is the same code the production pages import — so if it looks right here, it is right there."
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                {
                  k: "One theme everywhere",
                  v: "Navy base, a single cyan→violet accent, warm off-white text, serif display over clean sans. No page invents its own palette.",
                },
                {
                  k: "Structure does the variety",
                  v: "Six layout archetypes carry the difference between pages, and no two neighbouring pages in the nav share one.",
                },
                {
                  k: "Content is data",
                  v: "Pages are typed objects in src/content, handed to a template. Thirty pages, six layouts, no duplicated markup.",
                },
              ].map((item) => (
                <GlassCard key={item.k} interactive>
                  <h2 className="font-display text-xl font-medium text-cream">{item.k}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-cream-2">{item.v}</p>
                </GlassCard>
              ))}
            </div>

            <nav aria-label="On this page" className="mt-10">
              <ul className="flex flex-wrap gap-2">
                {index.map(([id, label]) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className="lglass-thin inline-flex min-h-9 items-center rounded-full px-3.5 text-xs text-cream-2 transition-colors hover:bg-white/10 hover:text-cream"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </Section>

          {/* ── Tokens ─────────────────────────────────────────────── */}
          <Shelf
            id="tokens"
            title="Colour tokens"
            blurb="Defined once in @theme in globals.css, which is what makes them Tailwind utilities (bg-navy-2, text-cream-3) and CSS variables (var(--color-cyan)) at the same time. The accent is one gradient, used sparingly: eyebrows, figures, one button per section."
            usage="src/app/globals.css → @theme"
          >
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {swatches.map((s) => (
                <li key={s.name} className="lglass-thin flex items-center gap-4 rounded-2xl p-4">
                  <span
                    aria-hidden="true"
                    className="size-14 shrink-0 rounded-xl border border-white/15"
                    style={{ background: s.value }}
                  />
                  <div className="min-w-0">
                    <p className="font-mono text-sm text-cream">{s.name}</p>
                    <p className="font-mono text-xs text-cream-3">{s.value}</p>
                    <p className="mt-1 text-xs leading-snug text-cream-3">{s.role}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl p-6 bg-[linear-gradient(100deg,var(--color-cyan),var(--color-iris))]">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-navy">--accent-grad</p>
                <p className="mt-1 font-display text-xl font-semibold text-navy">The only accent on the site</p>
              </div>
              <div className="lglass-thin rounded-2xl p-6">
                <p className="accent-text font-display text-2xl font-semibold">.accent-text</p>
                <p className="mt-1 text-sm text-cream-3">
                  The same gradient clipped to text. Used for one clause per heading, never a whole heading.
                </p>
              </div>
            </div>
          </Shelf>

          {/* ── Type ───────────────────────────────────────────────── */}
          <Shelf
            id="type"
            title="Typography"
            blurb="Fraunces (serif) for display, Manrope for body, JetBrains Mono for eyebrows and figures. The display sizes are fluid clamp() values, so they are already correct at 360px and at 1920px without breakpoint overrides."
            usage="font-display · font-sans · font-mono"
          >
            {typeScale.map((t) => (
              <Slot key={t.token} label={t.token} note={t.label}>
                <p className={`font-display font-medium text-cream ${t.cls}`}>
                  Agents that act inside your actual systems
                </p>
              </Slot>
            ))}
            <Slot label="font-mono text-eyebrow" note="Eyebrow: uppercase, wide tracking, accent colour.">
              <p className="font-mono text-eyebrow uppercase text-cyan-soft">Enterprise AI, engineered</p>
            </Slot>
            <Slot label="Body copy" note="Max measure ~68 characters. text-pretty on every paragraph of prose.">
              <p className="max-w-[68ch] text-lg leading-relaxed text-pretty text-cream-2">
                We design the decision first and the model second: which tools the agent may call, what it may do on its
                own, and the point at which it has to stop and ask a person.
              </p>
            </Slot>
          </Shelf>

          {/* ── Materials ──────────────────────────────────────────── */}
          <Shelf
            id="materials"
            title="Glass materials"
            blurb="One material, four intensities. Hover a card: the specular highlight follows the pointer, and the feTurbulence + feDisplacementMap refraction fades in. The filter is idle-free — it only paints on hover, and it is dropped entirely under prefers-reduced-motion or where backdrop-filter is unsupported."
            usage="<GlassCard material=… interactive />"
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {(["glass", "thin", "solid", "bare"] as const).map((m) => (
                <GlassCard key={m} material={m} interactive className="min-h-40">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">{m}</p>
                  <p className="mt-3 text-sm leading-relaxed text-cream-2">
                    {m === "glass" && "Blur 20px, saturate 160%, 1px border, inner specular highlight."}
                    {m === "thin" && "Hairline variant for list rows and dense grids."}
                    {m === "solid" && "Opaque panel for long reading passages over busy artwork."}
                    {m === "bare" && "Geometry and padding only — no material at all."}
                  </p>
                </GlassCard>
              ))}
            </div>
          </Shelf>

          {/* ── Buttons ────────────────────────────────────────────── */}
          <Shelf
            id="buttons"
            title="Buttons"
            blurb="Three variants and one rule: at most one primary per section, so there is never a competing call to action. Minimum target is 44px on every size. Magnetic buttons lean toward the pointer only while decorative motion is on."
            usage="<Button variant=… magnetic />"
          >
            <Slot label="Variants">
              <div className="flex flex-wrap items-center gap-3">
                <Button href="/#start">Start a project</Button>
                <Button href="/#start" variant="secondary">
                  Book an assessment
                </Button>
                <Button href="/design-system" variant="ghost">
                  Read the architecture note
                </Button>
              </div>
            </Slot>
            <Slot label="Sizes">
              <div className="flex flex-wrap items-center gap-3">
                <Button href="/#start" size="sm">
                  Small
                </Button>
                <Button href="/#start" size="md">
                  Medium
                </Button>
                <Button href="/#start" size="lg">
                  Large
                </Button>
              </div>
            </Slot>
            <Slot label="Magnetic" note="Hover it. Springs back on leave, and resets on blur for keyboard users.">
              <Button href="/#start" size="lg" magnetic>
                Magnetic primary
              </Button>
            </Slot>
          </Shelf>

          {/* ── Cards ──────────────────────────────────────────────── */}
          <Shelf
            id="cards"
            title="Cards & capabilities"
            blurb="The 6–8 card capability grid that every service and industry page uses for its solutions section. Icons are named in the content file and resolved through one registry, so content files never import components."
            usage="<GlassCard interactive lift />"
          >
            <ul data-stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {demoCapabilities.map((c, i) => {
                const Ico = icon(c.icon);
                return (
                  <GlassCard key={c.title} as="li" data-stagger-item interactive lift className="group flex flex-col">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex size-12 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.06] text-cyan transition-colors duration-300 group-hover:bg-[linear-gradient(100deg,var(--color-cyan),var(--color-iris))] group-hover:text-navy">
                        <Ico aria-hidden="true" className="size-5" />
                      </span>
                      <span className="font-mono text-xs text-cream-3">
                        {String(i + 1).padStart(2, "0")} / {String(demoCapabilities.length).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-d3 font-medium text-cream">{c.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-cream-2">{c.body}</p>
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Includes">
                      {c.tags.map((t) => (
                        <li key={t} className="rounded-full border border-white/12 px-3 py-1 text-xs text-cream-2">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                );
              })}
            </ul>
          </Shelf>

          {/* ── Stats ──────────────────────────────────────────────── */}
          <Shelf
            id="stats"
            title="Stats & counters"
            blurb="Figures live in a content file, never in markup, and every one carries the note that qualifies it. The final value is in the server HTML, so the number is correct before — and without — JavaScript. Anything we cannot show the working for is phrased as intent rather than measurement."
            usage="<StatsStrip stats={…} />"
          >
            <StatsStrip stats={demoStats} />
            <Slot label="Single counter" note="Also used inside bento tiles and floated circular badges.">
              <StatCounter stat={demoStats[0]} size="lg" />
            </Slot>
          </Shelf>

          {/* ── Strips ─────────────────────────────────────────────── */}
          <Shelf
            id="strips"
            title="Marquee & logo strip"
            blurb="The marquee duplicates its list once and translates -50% for a seamless loop; the copy is hidden from assistive tech, it pauses on hover, and it does not animate at all unless decorative motion is on. Logo marks are inline SVG from simple-icons (CC0), rendered server-side — no image requests, and a brand without a mark falls back to a legible monogram instead of a broken image."
            usage="<Marquee /> · <LogoStrip />"
          >
            <Slot label="Marquee">
              <Marquee items={demoMarquee} label="Capability keywords" />
            </Slot>
            <Slot label="Logo strip" note="Platforms we build against — stated as integrations, not as customers.">
              <LogoStrip items={demoLogos} label="Example platform integrations" />
            </Slot>
          </Shelf>

          {/* ── Accordion ──────────────────────────────────────────── */}
          <Shelf
            id="accordion"
            title="Accordion"
            blurb="The seven-blocker challenges section. Buttons with aria-expanded and aria-controls rather than <details>, so the panel can animate and arrow keys move between headers; closed panels are inert. Every item carries both a description and the answer — the type will not let one ship empty."
            usage="<Accordion items={…} />"
          >
            <Accordion items={demoChallenges} label="Why enterprise AI programmes stall" />
          </Shelf>

          {/* ── Timeline ───────────────────────────────────────────── */}
          <Shelf
            id="timeline"
            title="Timeline"
            blurb="Five to seven delivery phases, each with one named output. The gradient spine is decorative; the phases are an ordered list, so the sequence survives without colour. The rail variant fits inside a column, the centre variant alternates across the full width."
            usage="<Timeline variant='center' />"
          >
            <Timeline phases={demoPhases.slice(0, 4)} label="Delivery phases" />
          </Shelf>

          {/* ── Headers ────────────────────────────────────────────── */}
          <Shelf
            id="headers"
            title="Section headers"
            blurb="Every section is labelled by its own heading id, which is what makes the page navigable by landmark. Left-aligned by default; centred for FAQ and closing sections only."
            usage="<SectionHeader id=… split />"
          >
            <SectionHeader
              id="demo-header-left"
              eyebrow="What we do"
              title="Enterprise AI service lines"
              intro="End-to-end delivery around one goal: a system your team can operate after we leave."
            />
            <div className="mt-12">
              <SectionHeader
                id="demo-header-center"
                align="center"
                eyebrow="How we deliver"
                title="A production-first framework"
                intro="Each phase has a clear output, a named owner and a checkpoint."
              />
            </div>
          </Shelf>

          {/* ── Clip paths ─────────────────────────────────────────── */}
          <Shelf
            id="clip"
            title="Clip-path techniques"
            blurb="Five techniques, used on hero and decorative figures only — never on a container of body text. Each is wrapped in @supports (shape-outside: circle(50%)) and switched off below 768px, where the figure returns to normal flow. A page uses one or two of them, and a different mix from its neighbours."
            usage="globals.css → .shape-*"
          >
            <Slot
              label="1 — circle(50%) float + shape-margin: 10px"
              note="The stat badge. Copy wraps around the circle, not around its bounding box."
            >
              <div className="flow-root max-w-3xl">
                <div data-glass className="shape-circle lglass glass-distort">
                  <StatCounter stat={{ ...demoStats[0], note: "" }} align="center" size="sm" />
                </div>
                <p className="leading-relaxed text-cream-2">
                  Enterprise AI rarely fails on the model. It fails on the foundations underneath it: who owns the data,
                  how quality is measured, what happens when an answer has to be explained, and who operates the system
                  once the build team has gone. We plan for those seven blockers before anyone writes model code, which
                  is why the first week of an engagement produces a data-ownership map rather than a prompt.
                </p>
              </div>
            </Slot>

            <Slot
              label="2 — polygon() float with an identical clip-path"
              note="The same polygon drives clip-path and shape-outside, so the text follows the visible diagonal."
            >
              <div className="flow-root max-w-3xl">
                <KitImage
                  slot={{ photoKey: "service-ai-consulting", alt: "Consultants reviewing a delivery plan together" }}
                  sizes="(min-width: 768px) 46vw, 100vw"
                  className="shape-poly"
                />
                <p className="leading-relaxed text-cream-2">
                  Discovery is not a workshop we run at you. We sit with the people doing the work, follow one request
                  from arrival to resolution, and write down where it waits. That map is the first thing we hand over,
                  and it is usually the document that decides which half of the original brief is worth building.
                </p>
                <p className="mt-4 leading-relaxed text-cream-2">
                  By the end of it we know the systems involved, who owns each source of data, and what a good outcome
                  looks like in numbers you already track.
                </p>
              </div>
            </Slot>

            <Slot
              label="3 — inverted clip-path (evenodd) and the notch"
              note="A cut-out panel. Decorative geometry on the panel itself; the copy inside stays in normal flow."
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="lglass shape-notch p-7 !rounded-none">
                  <p className="font-mono text-eyebrow uppercase text-cyan">.shape-notch</p>
                  <p className="mt-3 text-sm leading-relaxed text-cream-2">
                    One corner bitten out of the panel. Reads at every width, so it is the variant used in bento grids.
                  </p>
                </div>
                <div className="lglass shape-cutout p-7 !rounded-none">
                  <p className="font-mono text-eyebrow uppercase text-cyan">.shape-cutout</p>
                  <p className="mt-3 text-sm leading-relaxed text-cream-2">
                    An evenodd polygon leaves only a frame: the panel becomes an outline with its middle cut away.
                  </p>
                </div>
              </div>
            </Slot>

            <Slot
              label="4 — two opposing floats squeeze a pull-quote"
              note="Left and right polygon floats with shape-margin: 16px pinch the quote in the middle."
            >
              <div className="flow-root">
                <div aria-hidden="true" className="shape-quote-l lglass" />
                <div aria-hidden="true" className="shape-quote-r lglass" />
                <blockquote className="text-center">
                  <p className="font-display text-d3 font-medium text-balance text-cream">“{demoQuote.text}”</p>
                  <footer className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-cream-3">
                    {demoQuote.attribution}
                  </footer>
                </blockquote>
              </div>
            </Slot>

            <Slot
              label="5 — external SVG shape-outside + inline clipPath"
              note="shape-outside: url(/shapes/hero-organic.svg) for the wrap, #ds-organic for the visible edge."
            >
              <div className="flow-root max-w-4xl">
                <figure className="shape-organic">
                  <div className="shape-organic__clip">
                    <KitImage
                      slot={{ photoKey: "hero-code", alt: "Engineer working through code on a dark display" }}
                      sizes="(min-width: 768px) 44vw, 100vw"
                      fill
                    />
                  </div>
                </figure>
                <p className="leading-relaxed text-cream-2">
                  The wrap and the visible edge are two different mechanisms: the browser reads the alpha channel of an
                  external SVG to decide where text may go, and an inline clipPath cuts the element to the matching
                  shape. They have to be kept in sync by hand, which is why both live next to each other — the path is
                  exported once from SvgDefs and reused by the stylesheet.
                </p>
                <p className="mt-4 leading-relaxed text-cream-2">
                  Below 768px the float is dropped and the figure becomes a square block above the text, because an
                  organic wrap at phone width costs legibility and buys nothing.
                </p>
              </div>
            </Slot>
          </Shelf>

          {/* ── Motion ─────────────────────────────────────────────── */}
          <Shelf
            id="motion"
            title="Motion hooks"
            blurb="One MotionProvider per page owns GSAP, ScrollTrigger and Lenis. Sections stay server components and declare motion with data attributes, so the HTML is complete and readable without JavaScript. Nothing animates when the visitor's motion preference is off — which is the default under prefers-reduced-motion or a data-saver connection — and the footer carries a visible pause control."
            usage="<MotionProvider>"
          >
            <ul className="grid gap-2 sm:grid-cols-2">
              {motionHooks.map(([attr, what]) => (
                <li key={attr} className="lglass-thin flex flex-col gap-1 rounded-xl px-4 py-3">
                  <code className="font-mono text-sm text-cyan-soft">{attr}</code>
                  <span className="text-xs leading-snug text-cream-3">{what}</span>
                </li>
              ))}
            </ul>
          </Shelf>

          {/* ── Archetypes ─────────────────────────────────────────── */}
          <Section tone="raised" labelledBy="arch-intro-h" tight>
            <SectionHeader
              id="arch-intro-h"
              eyebrow="Layout archetypes"
              title="Same theme, six different pages"
              intro="Each page is assigned one archetype, and no two neighbouring pages in the navigation share one. Everything below is the real template, rendered with real copy — only the heading levels are demoted so this page stays one valid document."
            />
          </Section>

          <Frame id="arch-a" letter="A" {...archetypes.A}>
            <ArchetypeA
              idPrefix="a-"
              headingAs="h2"
              hero={demoHeroes.A}
              badge={demoStats[0]}
              story={demoChallenges.slice(0, 4).map((c) => ({ title: c.title, body: c.body }))}
            />
          </Frame>

          <Frame id="arch-b" letter="B" {...archetypes.B}>
            <ArchetypeB idPrefix="b-" headingAs="h2" hero={demoHeroes.B} tiles={demoTiles} />
          </Frame>

          <Frame id="arch-c" letter="C" {...archetypes.C}>
            <ArchetypeC
              idPrefix="c-"
              eyebrow={demoHeroes.C.eyebrow}
              title="Work, in the order it actually happened"
              intro={demoHeroes.C.lead}
              items={demoShowcase}
            />
          </Frame>

          <Frame id="arch-d" letter="D" {...archetypes.D}>
            <ArchetypeD
              idPrefix="d-"
              headingAs="h2"
              hero={demoHeroes.D}
              orbitLabels={["Retrieval", "Tools", "Evaluation", "Observability"]}
            />
          </Frame>

          <Frame id="arch-e" letter="E" {...archetypes.E}>
            <ArchetypeE
              idPrefix="e-"
              headingAs="h2"
              hero={demoHeroes.E}
              figure={{ photoKey: "chat-vs-rag", alt: "Rows of archive boxes on warehouse shelving" }}
              quote={demoQuote}
              body={[
                "The model is a commodity decision with a six-month half-life. The foundations underneath it are not: who owns each source of data, how quality is measured, what gets written down when a design choice is made, and who operates the thing once the build team has gone.",
                "That is why our first week produces a data-ownership map and a graded evaluation set rather than a prompt. Both are cheap to produce and expensive to retrofit, and between them they decide whether the system can be changed safely in a year's time.",
                "None of this is exotic engineering. It is the same discipline any other production system gets, applied to a component whose output happens to be probabilistic — which makes the discipline more necessary, not less.",
              ]}
            />
          </Frame>

          <Frame id="arch-f" letter="F" {...archetypes.F}>
            <ArchetypeF idPrefix="f-" headingAs="h2" hero={demoHeroes.F} phases={demoPhases} />
          </Frame>

          {/* ── FAQ + CTA ──────────────────────────────────────────── */}
          <Faq
            id="faq"
            items={demoFaqs}
            eyebrow="Reference FAQ"
            title="The FAQ component"
            intro="Native <details>, so every answer is in the HTML and open to search engines with JavaScript disabled. Pair it with <FaqJsonLd> on real pages — it is deliberately omitted here, because this page is noindex."
          />

          <CTABand
            title="That is the whole foundation."
            accent="Now the pages."
            body="Tokens, components, archetypes and motion are in place. Each page from here is a typed content object plus one archetype — which is what keeps thirty-odd pages from turning into thirty-odd stylesheets."
            primary={{ label: "Start a project", href: "/#start" }}
            secondary={{ label: "Back to the top", href: "#main" }}
            footnote="Internal reference page — excluded from search indexes."
          />
        </main>
      </MotionProvider>
      <SiteFooter />
    </div>
  );
}
