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
  Testimonials,
  ThemeToggle,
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

/**
 * Swatches read the live token, not a hex literal, so this table is correct in
 * whichever theme is active rather than documenting one of the two.
 */
const swatches = [
  { token: "--bg", utility: "bg-bg", role: "Page base. Every page starts here." },
  { token: "--surface", utility: "bg-surface", role: "Raised sections, alternating bands." },
  { token: "--panel", utility: "bg-panel", role: "Opaque panels, timeline nodes, result columns." },
  { token: "--edge", utility: "border-edge", role: "Heavier dividers and chart gridlines." },
  { token: "--text", utility: "text-text", role: "Primary type. Warm off-white in dark, near-black in light." },
  { token: "--muted", utility: "text-muted", role: "Body copy. The default for a paragraph." },
  { token: "--faint", utility: "text-faint", role: "Captions and metadata only." },
  { token: "--accent", utility: "text-accent", role: "Accent stop one. Figures, icons, mono labels." },
  { token: "--accent-soft", utility: "text-accent-soft", role: "The legible accent step: eyebrows and inline links." },
  { token: "--accent-2", utility: "text-accent-2", role: "Accent stop two. Gradient end, focus outlines." },
  { token: "--on-accent", utility: "text-on-accent", role: "Type on an accent fill. Flips with the theme." },
  { token: "--border", utility: "border-line", role: "Hairline. The default border everywhere." },
  { token: "--border-strong", utility: "border-line-strong", role: "Emphasised border: inputs, chips, icon wells." },
  { token: "--raise", utility: "bg-raise", role: "The lightest lift layer over a surface." },
  { token: "--raise-2", utility: "bg-raise-2", role: "The second lift step: hover and active states." },
  { token: "--danger", utility: "text-danger", role: "Form validation. One of two non-accent hues." },
  { token: "--notice", utility: "text-notice", role: "\"Simulation / sample data\" labelling. The other one." },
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
  ["themes", "Light & dark"],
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
  ["testimonials", "Testimonials"],
  ["faq", "FAQ"],
];

export default function DesignSystemPage() {
  return (
    <div className="theme-root min-h-dvh">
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
              intro="Two themes, six layouts, one set of tokens. Every component, clip-path technique and motion hook on this page is the same code the production pages import — so if it looks right here, in both themes, it is right there."
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                {
                  k: "One system, two themes",
                  v: "Every component is written against semantic tokens — bg, surface, text, muted, accent — so light and dark are the same code with a different token block. No page invents its own palette.",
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
                  <h2 className="font-display text-xl font-medium text-text">{item.k}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.v}</p>
                </GlassCard>
              ))}
            </div>

            <nav aria-label="On this page" className="mt-10">
              <ul className="flex flex-wrap gap-2">
                {index.map(([id, label]) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className="lglass-thin inline-flex min-h-9 items-center rounded-full px-3.5 text-xs text-muted transition-colors hover:bg-raise-2 hover:text-text"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </Section>

          {/* ── Light & dark ───────────────────────────────────────── */}
          <Shelf
            id="themes"
            title="Light & dark"
            blurb="The same components, the same markup, two token blocks. The control below is the production ThemeToggle, not a preview widget — it writes data-theme on <html> through next-themes, exactly as the one in the nav does, and everything on this page follows it."
            usage="<ThemeToggle /> · next-themes · data-theme"
          >
            <div className="grid gap-5 lg:grid-cols-[auto_1fr]">
              <GlassCard className="flex flex-col items-start gap-4">
                <p className="font-mono text-eyebrow uppercase text-accent-soft">Try it</p>
                <ThemeToggle />
                <p className="max-w-xs text-sm leading-relaxed text-muted">
                  Three states, because a visitor who has never touched it is on &ldquo;system&rdquo; and a two-way
                  switch gives them no way back to it. The choice persists in localStorage; the attribute is written
                  before first paint, so there is no flash on load.
                </p>
              </GlassCard>
              <GlassCard>
                <h3 className="font-display text-xl font-medium text-text">The rules a component follows</h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="accent-dot mt-2 size-1.5 shrink-0 rounded-full" />
                    Name a role, never a hue: <code className="whitespace-nowrap font-mono text-accent">text-muted</code>, not
                    <code className="whitespace-nowrap font-mono text-accent"> text-cream-2</code>. There are no colour-named utilities
                    left in the kit.
                  </li>
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="accent-dot mt-2 size-1.5 shrink-0 rounded-full" />
                    No raw <code className="whitespace-nowrap font-mono text-accent">white/10</code> borders or fills. Those are
                    <code className="whitespace-nowrap font-mono text-accent"> border-line</code> and
                    <code className="whitespace-nowrap font-mono text-accent"> bg-raise</code>, which invert correctly.
                  </li>
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="accent-dot mt-2 size-1.5 shrink-0 rounded-full" />
                    Glass is a token too. <code className="whitespace-nowrap font-mono text-accent">--glass-bg</code>,
                    <code className="whitespace-nowrap font-mono text-accent"> --glass-border</code> and
                    <code className="whitespace-nowrap font-mono text-accent"> --shadow-glass</code> give the light theme a stronger
                    border and a real shadow, so a translucent panel does not dissolve into a pale page.
                  </li>
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="accent-dot mt-2 size-1.5 shrink-0 rounded-full" />
                    The WebGL scene reads <code className="whitespace-nowrap font-mono text-accent">--three-*</code> and tweens to the
                    new palette over about half a second. It is never remounted, so the context survives the switch.
                  </li>
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="accent-dot mt-2 size-1.5 shrink-0 rounded-full" />
                    Every type-on-surface pair clears WCAG AA in both themes, checked by
                    <code className="whitespace-nowrap font-mono text-accent"> npm run contrast</code>, which fails the run rather than
                    warning.
                  </li>
                </ul>
              </GlassCard>
            </div>
          </Shelf>

          {/* ── Tokens ─────────────────────────────────────────────── */}
          <Shelf
            id="tokens"
            title="Colour tokens"
            blurb="Every colour is a semantic token declared twice — once on :root (light) and once on [data-theme=&quot;dark&quot;] — and exposed to Tailwind through @theme inline, which is what makes bg-surface and text-muted follow the active theme. Components name a role, never a hue. Flip the toggle above: nothing on this page re-renders, the tokens simply resolve differently."
            usage="src/app/globals.css → :root / [data-theme=&quot;dark&quot;] → @theme inline"
          >
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {swatches.map((s) => (
                <li key={s.token} className="lglass-thin flex items-center gap-4 rounded-2xl p-4">
                  <span
                    aria-hidden="true"
                    className="size-14 shrink-0 rounded-xl border border-line-strong"
                    style={{ background: `var(${s.token})` }}
                  />
                  <div className="min-w-0">
                    <p className="font-mono text-sm text-text">{s.token}</p>
                    <p className="font-mono text-xs text-accent">{s.utility}</p>
                    <p className="mt-1 text-xs leading-snug text-faint">{s.role}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl p-6 bg-accent-2">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-on-accent">--accent-2</p>
                <p className="mt-1 font-display text-xl font-semibold text-on-accent">The only accent on the site</p>
              </div>
              <div className="lglass-thin rounded-2xl p-6">
                <p className="accent-text font-display text-2xl font-semibold">.accent-text</p>
                <p className="mt-1 text-sm text-faint">
                  The same accent as solid type. Used for one clause per heading, never a whole heading.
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
                <p className={`font-display font-medium text-text ${t.cls}`}>
                  Agents that act inside your actual systems
                </p>
              </Slot>
            ))}
            <Slot label="font-mono text-eyebrow" note="Eyebrow: uppercase, wide tracking, accent colour.">
              <p className="font-mono text-eyebrow uppercase text-accent-soft">Enterprise AI, engineered</p>
            </Slot>
            <Slot label="Body copy" note="Max measure ~68 characters. text-pretty on every paragraph of prose.">
              <p className="max-w-[68ch] text-lg leading-relaxed text-pretty text-muted">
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
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{m}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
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
                      <span className="inline-flex size-12 items-center justify-center rounded-2xl border border-line-strong bg-raise text-accent transition-colors duration-300 group-hover:bg-accent-2 group-hover:text-on-accent">
                        <Ico aria-hidden="true" className="size-5" />
                      </span>
                      <span className="font-mono text-xs text-faint">
                        {String(i + 1).padStart(2, "0")} / {String(demoCapabilities.length).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-d3 font-medium text-text">{c.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{c.body}</p>
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Includes">
                      {c.tags.map((t) => (
                        <li key={t} className="rounded-full border border-line-strong px-3 py-1 text-xs text-muted">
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
            blurb="Five to seven delivery phases, each with one named output. The hairline spine is decorative; the phases are an ordered list, so the sequence survives without colour. The rail variant fits inside a column, the centre variant alternates across the full width."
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
                <p className="leading-relaxed text-muted">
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
                <p className="leading-relaxed text-muted">
                  Discovery is not a workshop we run at you. We sit with the people doing the work, follow one request
                  from arrival to resolution, and write down where it waits. That map is the first thing we hand over,
                  and it is usually the document that decides which half of the original brief is worth building.
                </p>
                <p className="mt-4 leading-relaxed text-muted">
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
                  <p className="font-mono text-eyebrow uppercase text-accent">.shape-notch</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    One corner bitten out of the panel. Reads at every width, so it is the variant used in bento grids.
                  </p>
                </div>
                <div className="lglass shape-cutout p-7 !rounded-none">
                  <p className="font-mono text-eyebrow uppercase text-accent">.shape-cutout</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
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
                  <p className="font-display text-d3 font-medium text-balance text-text">“{demoQuote.text}”</p>
                  <footer className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-faint">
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
                <p className="leading-relaxed text-muted">
                  The wrap and the visible edge are two different mechanisms: the browser reads the alpha channel of an
                  external SVG to decide where text may go, and an inline clipPath cuts the element to the matching
                  shape. They have to be kept in sync by hand, which is why both live next to each other — the path is
                  exported once from SvgDefs and reused by the stylesheet.
                </p>
                <p className="mt-4 leading-relaxed text-muted">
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
                  <code className="font-mono text-sm text-accent-soft">{attr}</code>
                  <span className="text-xs leading-snug text-faint">{what}</span>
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

          {/* ── Testimonials ───────────────────────────────────────── */}
          <Shelf
            id="testimonials"
            title="Testimonials"
            blurb="The Testimonial type requires a `status`, and a placeholder quote renders its own badge plus a standing note above the group. Placeholder copy that looks like a testimonial is the easiest way for a site to start lying, so the label is enforced by the type rather than left to a content author to remember."
            usage="<Testimonials items={…} />"
          >
            <Testimonials
              items={[
                {
                  quote:
                    "The evaluation set was the uncomfortable part. Writing down the right answer for two hundred cases showed us we disagreed internally about half of them.",
                  attribution: "Operations lead · regulated services",
                  status: "placeholder",
                },
                {
                  quote:
                    "It escalates more than we expected and we have stopped seeing that as a defect.",
                  attribution: "Head of customer service · multi-site retail",
                  status: "placeholder",
                },
                {
                  quote: "The handover was real. Our own engineers changed the retrieval configuration unaided.",
                  attribution: "Engineering manager · logistics",
                  status: "placeholder",
                },
              ]}
              label="Testimonial component example"
            />
          </Shelf>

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
