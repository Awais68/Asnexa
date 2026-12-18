import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BellRing,
  Bot,
  ClipboardCopy,
  FileSearch,
  FileStack,
  Hourglass,
  Inbox,
  KeyRound,
  ListChecks,
  RefreshCcw,
  ScrollText,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import type { ServicePageContent } from "@/pf/data/service-pages";
import { getProjectBySlug } from "@/pf/data/site";
import { SectionHeader } from "@/components/kit";
import { CtaButton } from "@/components/ui/CtaButton";
import { Workbench, ProcessRail } from "./AgentsInteractive";

type C = ServicePageContent;

/** Split a title at its highlight so the accent clause can be set in italic. */
function Title({ title, highlight }: { title: string; highlight: string }) {
  const i = title.indexOf(highlight);
  if (i < 0) return <>{title}</>;
  return (
    <>
      {title.slice(0, i)}
      <em className="text-accent-2-text">{highlight}</em>
      {title.slice(i + highlight.length)}
    </>
  );
}

export function ToolingStrip({ tooling }: { tooling: C["tooling"] }) {
  return (
    <section aria-labelledby="agt-tooling" className="border-b border-line bg-surface py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 sm:px-8 lg:flex-row lg:items-center lg:gap-10">
        <h2 id="agt-tooling" className="shrink-0 text-sm text-muted lg:max-w-[16rem]">
          {tooling.label}
        </h2>
        <ul className="flex flex-wrap gap-2">
          {tooling.items.map((t) => (
            <li key={t} className="rounded-full border border-line bg-panel px-4 py-1.5 font-display text-lg text-text">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const PROBLEM_ICONS: LucideIcon[] = [ClipboardCopy, Hourglass, BellRing, FileSearch, UserRound];

export function Problem({ problem }: { problem: C["problem"] }) {
  return (
    <section aria-labelledby="agt-problem" className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <SectionHeader
            id="agt-problem"
            eyebrow={problem.eyebrow}
            title={<Title title={problem.title} highlight={problem.highlight} />}
            intro={problem.intro}
          />
          <p className="mt-10 text-sm font-semibold text-text">{problem.listTitle}</p>
          <ul data-stagger className="mt-4 space-y-3">
            {problem.items.map((it, i) => {
              const Ico = PROBLEM_ICONS[i % PROBLEM_ICONS.length];
              return (
                <li key={it.title} data-stagger-item data-glass className="lglass flex gap-4 rounded-2xl p-5">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-raise-2 text-accent-2-text">
                    <Ico aria-hidden="true" className="size-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-text">{it.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">{it.copy}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:self-start">
          <figure data-reveal className="relative overflow-hidden rounded-[2rem]">
            <div className="relative aspect-[4/5]">
              <Image
                src="/images/redesign/agents/build-desk.webp"
                alt="An operator at a desk late in the evening with several systems open across laptop and monitor"
                fill
                sizes="(min-width:1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="absolute inset-x-4 bottom-4 rounded-2xl bg-scrim-strong p-5 text-on-photo">
              <p className="leading-relaxed">{problem.closing}</p>
            </figcaption>
          </figure>
          <dl className="mt-4 grid grid-cols-3 gap-3">
            {problem.stats.map((s) => (
              <div key={s.label} className="lglass flex flex-col rounded-2xl p-4">
                <dt className="text-xs leading-snug text-muted">{s.label}</dt>
                <dd className="order-first font-display text-3xl font-semibold text-accent-2-text">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Offerings({ offerings }: { offerings: C["offerings"] }) {
  return (
    <section id="offerings" aria-labelledby="agt-offerings" className="relative isolate overflow-hidden py-20 sm:py-28">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image src="/images/redesign/agents/strand.webp" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[var(--orbit-veil)]" />
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          id="agt-offerings"
          eyebrow={offerings.eyebrow}
          title={<Title title={offerings.title} highlight={offerings.highlight} />}
          intro={offerings.intro}
        />
        <div data-reveal className="mt-12">
          <Workbench items={offerings.items} />
        </div>
      </div>
    </section>
  );
}

const CAP_ICONS: LucideIcon[] = [Inbox, RefreshCcw, FileStack, ScrollText, Bot];

export function Capabilities({ capabilities, midCta }: { capabilities: C["capabilities"]; midCta: C["midCta"] }) {
  return (
    <section aria-labelledby="agt-capabilities" className="relative isolate overflow-hidden bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          id="agt-capabilities"
          eyebrow={capabilities.eyebrow}
          title={<Title title={capabilities.title} highlight={capabilities.highlight} />}
          intro={capabilities.intro}
        />
        <ul data-stagger className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {capabilities.items.map((c, i) => {
            const Ico = CAP_ICONS[i % CAP_ICONS.length];
            return (
              <li
                key={c.title}
                data-stagger-item
                data-glass
                className={`lglass flex flex-col rounded-[1.75rem] p-7 ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${i === 4 ? "md:col-span-2 lg:col-span-2" : ""}`}
              >
                <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-accent-2 text-on-accent">
                  <Ico aria-hidden="true" className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-medium leading-tight text-text">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{c.copy}</p>
                <ul className="mt-5 flex-1 space-y-2">
                  {c.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-text">
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                      {b}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-line pt-4 text-sm italic text-faint">{c.caption}</p>
              </li>
            );
          })}
        </ul>

        {/* Mid-page prompt over the scheduling photograph. */}
        <div data-reveal className="relative isolate mt-16 overflow-hidden rounded-[2rem] text-on-photo">
          <Image
            src="/images/redesign/agents/calendar.webp"
            alt=""
            fill
            sizes="(min-width:1280px) 1200px, 100vw"
            className="-z-10 object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-scrim-strong" />
          <div className="grid gap-8 p-8 sm:p-12 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
            <div>
              <h2 className="font-display text-3xl font-medium leading-tight sm:text-4xl">{midCta.title}</h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-on-photo/85">{midCta.copy}</p>
            </div>
            <div className="lg:justify-self-end">
              <CtaButton href="/contact" tone="light">
                {midCta.label}
              </CtaButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const WHY_ICONS: LucideIcon[] = [BellRing, ListChecks, KeyRound, FileStack];

/** Guardrails band: the hand-off photograph, dark, with the four commitments. */
export function Guardrails({ why }: { why: C["why"] }) {
  return (
    <section aria-labelledby="agt-why" className="theme-dark relative isolate overflow-hidden bg-[#070b1a] py-20 text-text sm:py-28">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image src="/images/redesign/agents/handoff.webp" alt="" fill sizes="100vw" className="object-cover object-[50%_40%] opacity-70" />
        <div className="absolute inset-0 bg-[#070b1a]/78" />
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div data-reveal className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent">{why.eyebrow}</p>
          <h2 id="agt-why" className="mt-3 font-display text-[2rem] font-medium leading-[1.08] tracking-[-0.02em] sm:text-5xl">
            {(() => {
              const i = why.title.indexOf(why.highlight);
              return i < 0 ? (
                why.title
              ) : (
                <>
                  {why.title.slice(0, i)}
                  <em className="text-accent">{why.highlight}</em>
                </>
              );
            })()}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">{why.intro}</p>
        </div>
        <ul data-stagger className="mt-12 grid gap-5 md:grid-cols-2">
          {why.points.map((p, i) => {
            const Ico = WHY_ICONS[i % WHY_ICONS.length];
            return (
              <li key={p.title} data-stagger-item data-glass className="lglass flex gap-5 rounded-[1.75rem] p-7">
                <Ico aria-hidden="true" className="mt-1 size-6 shrink-0 text-accent" />
                <div>
                  <h3 className="font-display text-2xl font-medium">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{p.copy}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line sm:grid-cols-4">
          {why.stats.map((s) => (
            <div key={s.label} className="flex flex-col bg-[#0a1226]/85 p-6">
              <dt className="text-sm text-muted">{s.label}</dt>
              <dd className="order-first font-display text-4xl font-semibold text-accent">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Process({ process }: { process: C["process"] }) {
  return (
    <section aria-labelledby="agt-process" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          id="agt-process"
          eyebrow={process.eyebrow}
          title={<Title title={process.title} highlight={process.highlight} />}
          intro={process.intro}
        />
        <ProcessRail steps={process.steps} />
      </div>
    </section>
  );
}

export function Work({ work, slugs }: { work: C["work"]; slugs: string[] }) {
  const items = slugs.map((s) => getProjectBySlug(s)).filter((p) => p !== undefined);
  return (
    <section aria-labelledby="agt-work" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          id="agt-work"
          eyebrow={work.eyebrow}
          title={<Title title={work.title} highlight={work.highlight} />}
          intro={work.intro}
        />
        <ul data-stagger className="mt-12 grid gap-5 md:grid-cols-2">
          {items.map((p) => (
            <li key={p.slug} data-stagger-item>
              <Link
                href={`/projects/${p.slug}`}
                data-glass
                className="lglass group flex h-full flex-col rounded-[1.75rem] p-7 transition-transform duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1.5"
              >
                <span className="flex items-start justify-between gap-4">
                  <span>
                    <span className="text-sm text-accent">{p.category}</span>
                    <span className="mt-1 block font-display text-2xl font-medium text-text">{p.title}</span>
                    {p.subtitle && <span className="mt-1 block text-sm text-muted">{p.subtitle}</span>}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-5 shrink-0 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-2-text"
                  />
                </span>
                <span className="mt-4 block flex-1 text-sm leading-relaxed text-muted">{p.problem ?? p.description}</span>
                {p.stack && (
                  <span className="mt-5 flex flex-wrap gap-2">
                    {p.stack.slice(0, 4).map((t) => (
                      <span key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                        {t}
                      </span>
                    ))}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Sectors({ industries, expertise }: { industries: C["industries"]; expertise: C["expertise"] }) {
  return (
    <section aria-labelledby="agt-sectors" className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <SectionHeader
            id="agt-sectors"
            eyebrow={industries.eyebrow}
            title={<Title title={industries.title} highlight={industries.highlight} />}
            intro={industries.intro}
          />
          <div data-stagger className="mt-10 space-y-3">
            {industries.items.map((it, i) => (
              <details key={it.name} data-stagger-item open={i === 0} className="lglass group rounded-2xl">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-display text-lg font-medium text-text [&::-webkit-details-marker]:hidden">
                  {it.name}
                  <span aria-hidden="true" className="text-2xl leading-none text-accent-2-text transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="px-5 pb-5">
                  <p className="text-sm leading-relaxed text-muted">{it.copy}</p>
                  <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
                    {it.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-text">
                        <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
            ))}
          </div>
        </div>

        <div>
          <SectionHeader
            id="agt-expertise"
            eyebrow={expertise.eyebrow}
            title={<Title title={expertise.title} highlight={expertise.highlight} />}
            intro={expertise.intro}
          />
          <div data-stagger className="mt-10 grid gap-4">
            {expertise.groups.map((g) => (
              <div key={g.name} data-stagger-item className="rounded-2xl border border-line bg-panel p-5">
                <h3 className="font-semibold text-text">{g.name}</h3>
                <p className="mt-1 text-sm text-muted">{g.copy}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {g.chips.map((c) => (
                    <li key={c} className="rounded-full bg-raise-2 px-3 py-1 text-xs text-text">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function BottomCta({ cta }: { cta: C["bottomCta"] }) {
  return (
    <section aria-labelledby="agt-cta" className="theme-dark relative isolate overflow-hidden bg-[#070b1a] py-24 text-text sm:py-36">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image src="/images/redesign/agents/light-streaks.webp" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[#070b1a]/65" />
      </div>
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div data-reveal data-glass className="lglass rounded-[2rem] px-6 py-12 text-center sm:px-12">
          <h2 id="agt-cta" className="font-display text-[2rem] font-medium leading-[1.08] tracking-[-0.02em] text-balance sm:text-5xl">
            {cta.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted">{cta.copy}</p>
          <div className="mt-9 flex justify-center">
            <CtaButton href="/contact" tone="light">
              {cta.label}
            </CtaButton>
          </div>
        </div>
      </div>
    </section>
  );
}
