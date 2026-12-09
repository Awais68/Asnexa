import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/kit";
import { getProjectBySlug, projects, type Project } from "@/pf/data/projects";
import { projectImageSrc } from "@/pf/lib/utils";

/**
 * Portfolio rail: shipped projects most relevant to the vertical first, then
 * topped up from the lead list so the rail is never short. Native horizontal
 * scroll with snap points: works with touch, trackpad and keyboard, and needs
 * no JavaScript.
 */
export function WorkRail({ slugs, noun }: { slugs: string[]; noun: string }) {
  const picked = slugs.map(getProjectBySlug).filter((p): p is Project => Boolean(p?.images?.length));
  const fill = projects.filter((p) => p.images?.length && !picked.includes(p)).slice(0, Math.max(0, 6 - picked.length));
  const list = [...picked, ...fill];

  return (
    <section aria-labelledby="work-h" className="section bg-surface">
      <div className="shell">
        <div data-reveal className="max-w-5xl">
          <p className="font-mono text-eyebrow font-medium uppercase text-accent-soft">What have we delivered?</p>
          <h2 id="work-h" className="mt-3 font-display text-d2 font-medium text-balance text-text">
            Showcasing our <span className="accent-text">AI development projects</span>
          </h2>
          <p className="mt-5 text-lg text-muted">Work we have shipped, picked for its relevance to {noun}.</p>
        </div>
      </div>
      <ul
        data-stagger
        tabIndex={0}
        aria-label="Projects"
        className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[max(1.25rem,calc((100vw-80rem)/2+2rem))] pb-6 [scrollbar-width:thin]"
      >
        {list.map((p) => (
          <li key={p.slug} data-stagger-item className="w-[19rem] shrink-0 snap-start sm:w-[22rem]">
            <Link
              href={`/projects/${p.slug}`}
              data-glass
              className="lglass glass-distort group flex h-full flex-col overflow-hidden rounded-glass p-2.5 transition-transform duration-500 hover:-translate-y-1.5"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[1.25rem] bg-panel">
                <Image
                  src={projectImageSrc(p.images![0])}
                  alt={`${p.title} screenshot`}
                  fill
                  sizes="352px"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 items-start justify-between gap-3 p-4">
                <div>
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-accent">{p.category}</p>
                  <h3 className="mt-1.5 font-display text-lg font-medium text-text">{p.title}</h3>
                  {p.subtitle && <p className="mt-1 text-sm text-muted">{p.subtitle}</p>}
                </div>
                <span
                  aria-hidden="true"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line-strong text-text transition-all group-hover:rotate-45 group-hover:bg-accent-2 group-hover:text-on-accent"
                >
                  <ArrowUpRight className="size-4" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex justify-center">
        <Button href="/projects">Check out our full portfolio</Button>
      </div>
    </section>
  );
}
