"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/pf/data/site";
import { SectionHeading } from "@/pf/components/section-heading";
import { RevealStagger, staggerItem } from "@/pf/components/reveal";
import { m } from "framer-motion";

/**
 * Two columns, not three, and every plate is cut rather than rounded.
 *
 * The three-column grid turned each service into a thumbnail: the artwork was
 * a third of a row wide and the bullets wrapped after four words. At two
 * columns the image is big enough to read and the copy sets on a sane measure.
 *
 * The geometry carries the section. Each card is a notched plate whose
 * artwork ends on a diagonal, and the diagonal alternates down the grid so
 * neighbouring cards lean away from each other. On hover an accent wedge
 * lights up behind the plate, which is the only place the cut edge shows
 * colour — the border stays a hairline.
 */
export function Services({
  eyebrow = "What we offer",
  title = "What we build",
  gradientWord = "build",
  description = "Digital FTEs, AI agent systems, and Next.js SaaS products, built spec-first, so you know what you're getting before a line of code exists.",
}: {
  eyebrow?: string;
  title?: string;
  gradientWord?: string;
  description?: string;
} = {}) {
  return (
    <section id="services" className="py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          gradientWord={gradientWord}
          description={description}
          align="center"
          fullGradient
        />

        <RevealStagger className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-2">
          {services.map((service, i) => {
            // Alternate the cut so the column reads as a zigzag. On a
            // two-column grid that means diagonals meet in the gutter.
            const leaning = i % 2 === 0;
            return (
              <m.div key={service.title} variants={staggerItem} className="relative">
                <Link
                  href={service.href}
                  className={`group relative isolate flex h-full flex-col overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/60 ${
                    leaning ? "pf-clip-notch" : "pf-clip-notch-bl"
                  }`}
                >
                  {/* Accent wedge, revealed through the notched corner. */}
                  <span aria-hidden="true" className="pf-wedge" />

                  {/* Artwork, ending on a diagonal. The alt direction mirrors
                      the plate's notch so the two cuts agree. */}
                  <div
                    className={`relative aspect-16/10 overflow-hidden ${
                      leaning ? "pf-clip-diag" : "pf-clip-diag-alt"
                    }`}
                  >
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Keeps the mono tag legible over a bright photo. */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[var(--color-surface)] via-transparent to-transparent"
                    />
                    <span className="absolute left-5 top-5 border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/85 backdrop-blur-sm">
                      {service.slug.replace(/-/g, " ")}
                    </span>
                  </div>

                  {/* Copy sits on a two-column footer on wide cards: title and
                      blurb left, deliverables right, so the card fills out
                      sideways instead of running long. */}
                  <div className="relative flex flex-1 flex-col gap-6 p-7 pt-5 sm:flex-row sm:gap-8">
                    <div className="sm:w-[46%] sm:shrink-0">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-xl font-semibold sm:text-2xl">
                          {service.title}
                        </h3>
                        <ArrowUpRight className="mt-1.5 h-4 w-4 shrink-0 text-[var(--color-text-faint)] transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--color-accent)]" />
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)]">
                        {service.description}
                      </p>
                      <span className="mt-5 inline-block font-mono text-xs uppercase tracking-wider text-[var(--color-accent)]">
                        Learn more →
                      </span>
                    </div>

                    <ul className="flex-1 space-y-2.5 border-[var(--color-border)] sm:border-l sm:pl-8">
                      {service.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm text-[var(--color-text-muted)]"
                        >
                          <span className="relative mt-1.5 flex h-2.5 w-2.5 shrink-0">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-accent)] opacity-40" />
                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--color-accent)]" />
                          </span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Link>
              </m.div>
            );
          })}
        </RevealStagger>
      </div>
    </section>
  );
}
