"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { m } from "framer-motion";
import { products } from "@/pf/data/products";
import { SectionHeading } from "@/pf/components/section-heading";
import { RevealStagger, staggerItem } from "@/pf/components/reveal";

/**
 * The products, as a stack of wide plates.
 *
 * Deliberately not the services grid. A product has a name worth setting
 * large, a status worth stating, and a capability list worth reading, so each
 * one gets a full-width row: artwork on one side, copy on the other, sides
 * swapping down the stack. The diagonal cut on the artwork is the same
 * geometry the services cards use, so the two sections read as one system.
 */
export function Products() {
  return (
    <section
      id="products"
      className="border-t border-[var(--color-border)] bg-[var(--color-bg-soft)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <SectionHeading
          align="center"
          eyebrow="Products"
          title="Systems we already run"
          gradientWord="already run"
          description="Built once, configured per client. These are running products, not proposals — where a service is scoped to your brief, a product starts from something that already works."
        />

        <RevealStagger className="mt-14 flex flex-col gap-7">
          {products.map((product, i) => {
            const flipped = i % 2 === 1;
            return (
              <m.article
                key={product.name}
                variants={staggerItem}
                className={`group relative isolate grid overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] transition-colors duration-300 hover:border-[var(--color-accent)]/50 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] ${
                  flipped ? "pf-clip-notch-bl" : "pf-clip-notch"
                }`}
              >
                <span aria-hidden="true" className="pf-wedge" />

                {/* Artwork. `lg:order-2` moves it right on alternating rows
                    without reordering the DOM, so the heading still precedes
                    its own illustration for a screen reader. */}
                <div
                  className={`relative aspect-16/10 overflow-hidden lg:aspect-auto lg:min-h-[21rem] ${
                    flipped ? "lg:order-2 pf-clip-diag-alt lg:[clip-path:none]" : "pf-clip-diag lg:[clip-path:none]"
                  }`}
                >
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[var(--color-surface)] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[var(--color-surface)]"
                  />
                </div>

                <div className="relative flex flex-col justify-center gap-5 p-7 sm:p-10">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-accent)]">
                      {product.kicker}
                    </span>
                    <span
                      className={`border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                        product.status === "Live"
                          ? "border-[var(--color-online)]/40 text-[var(--color-online)]"
                          : "border-[var(--color-border)] text-[var(--color-text-faint)]"
                      }`}
                    >
                      {product.status}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                    {product.name}
                  </h3>
                  <p className="max-w-xl leading-relaxed text-[var(--color-text-muted)]">
                    {product.summary}
                  </p>

                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {product.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-sm text-[var(--color-text-muted)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-2 w-2 shrink-0 rotate-45 bg-[var(--color-accent)]"
                        />
                        {cap}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={product.href}
                    className="mt-1 inline-flex w-fit items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-hover)]"
                  >
                    See how it is built
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </m.article>
            );
          })}
        </RevealStagger>
      </div>
    </section>
  );
}
