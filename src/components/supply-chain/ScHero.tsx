"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ArrowRight, Boxes } from "lucide-react";
import { scHero } from "@/content/pages/supply-chain";
import { SupplyGraph } from "./SupplyGraph";
import { s } from "./shapes";

/**
 * Supply-chain hero. The server HTML is fully visible; GSAP only plays an
 * entrance for visitors with motion on, then hands over to slow drifts and a
 * looping "one SKU, handled" chip sequence. Photos arrive as server-rendered
 * nodes so the photo manifest stays off the client bundle.
 */
export function ScHero({ background, inset }: { background: ReactNode; inset: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-sh='eyebrow']", { y: 16, opacity: 0, duration: 0.6 })
          .from("[data-sh='word']", { yPercent: 110, rotate: 4, opacity: 0, duration: 0.8, stagger: 0.035 }, "-=0.25")
          .from("[data-sh='belt']", { scaleX: 0, duration: 0.9, ease: "expo.out" }, "-=0.6")
          .from("[data-sh='crate']", { scale: 0.5, opacity: 0, rotate: 30, duration: 1.1, ease: "back.out(1.7)" }, "-=0.7")
          .from("[data-sh='lead']", { y: 18, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.8")
          .from("[data-sh='cta']", { y: 14, opacity: 0, duration: 0.5, stagger: 0.08 }, "-=0.4")
          .from("[data-sh='chip']", { x: 56, opacity: 0, duration: 0.7, stagger: 0.18 }, "-=0.5")
          .from("[data-sh='link']", { scaleY: 0, duration: 0.5, stagger: 0.18 }, "<0.2");

        // After the entrance: the chips replay the SKU's story on a loop.
        const chips = gsap.utils.toArray<HTMLElement>("[data-sh='chip']");
        const loop = gsap.timeline({ repeat: -1, repeatDelay: 2.4, delay: 3 });
        chips.forEach((el, i) => {
          loop.to(el, { scale: 1.04, boxShadow: "0 0 0 1px rgb(94 242 192 / 0.55), 0 18px 40px -20px rgb(94 242 192 / 0.6)", duration: 0.35, ease: "power2.out" }, i * 1.1);
          loop.to(el, { scale: 1, boxShadow: "0 0 0 0px rgb(94 242 192 / 0)", duration: 0.6, ease: "power2.inOut" }, i * 1.1 + 0.7);
        });
        chips.forEach((el, i) => {
          gsap.to(el, { y: i % 2 ? 8 : -8, duration: 3.2 + i * 0.5, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 1.8 });
        });
        gsap.to("[data-sh='crate']", { rotate: 6, duration: 7, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 1.6 });
        gsap.to("[data-sh='bg']", { scale: 1.1, xPercent: 2, ease: "none", duration: 24, yoyo: true, repeat: -1 });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const words = scHero.title.split(" ");
  const accentFrom = words.length - scHero.accentWords;

  return (
    <section
      ref={root}
      aria-labelledby="sc-hero-title"
      className="theme-dark relative isolate overflow-hidden bg-[var(--sc-night)] pt-[calc(var(--header-h)+3.5rem)] pb-20 text-text sm:pb-28"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div data-sh="bg" className="absolute inset-0 origin-center opacity-30">
          {background}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--sc-night)] via-[var(--sc-night)]/85 to-[var(--sc-night)]/55" />
        <div className="ent-grid absolute inset-0 opacity-40" />
        <div className="absolute -left-40 top-10 size-[36rem] rounded-full bg-[var(--sc)]/10 blur-[130px]" />
      </div>
      <div className="absolute inset-0 -z-10 hidden md:block">
        <SupplyGraph />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:items-center">
        <div>
          <p
            data-sh="eyebrow"
            className="lglass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[var(--sc)]"
          >
            <Boxes aria-hidden="true" className="size-3.5" />
            {scHero.eyebrow}
          </p>

          <h1 id="sc-hero-title" className="mt-6 max-w-3xl font-display text-[2.3rem] font-medium leading-[1.05] tracking-[-0.025em] sm:text-6xl">
            {words.map((w, i) => (
              <Fragment key={i}>
                <span className="inline-block overflow-hidden pb-1 align-bottom">
                  <span data-sh="word" className={`inline-block ${i >= accentFrom ? "text-[var(--sc)]" : ""}`}>
                    {w}
                  </span>
                </span>
                {/* The space sits outside the inline-block, which would strip it. */}
                {i < words.length - 1 && " "}
              </Fragment>
            ))}
          </h1>

          <div aria-hidden="true" data-sh="belt" className={`mt-6 h-[2px] w-44 origin-left ${s.conveyor}`} />

          {/* Technique 2: a hexagonal crate whose shape-outside and clip-path
              use the same polygon, so the lead wraps what you see. xl only. */}
          <div className="mt-7 max-w-[42rem]">
            <div data-sh="crate" className={s.crate} aria-hidden="true">
              <div className={s.crateInner}>{inset}</div>
            </div>
            <p data-sh="lead" className="text-lg leading-relaxed text-muted">
              {scHero.lead}
            </p>
            <p data-sh="lead" className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-faint">
              {scHero.note}
            </p>
          </div>

          <div className="clear-both mt-9 flex flex-wrap gap-3">
            <Link
              data-sh="cta"
              href="/#start"
              className="group inline-flex min-h-13 items-center gap-2 rounded-full bg-[var(--sc)] px-7 font-semibold text-[var(--sc-ink)] shadow-[0_18px_40px_-18px_rgb(94_242_192/0.7)] transition-transform hover:-translate-y-0.5"
            >
              Request a free consultation
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              data-sh="cta"
              href="#solutions"
              className="lglass inline-flex min-h-13 items-center rounded-full px-7 font-semibold text-text transition-colors hover:border-[var(--border-strong)]"
            >
              See what we build
            </a>
          </div>
        </div>

        {/* Glass chips over the 3D graph: one SKU's story, low stock to PO. */}
        <ol aria-label="Example: a stockout caught early" className="relative hidden lg:block">
          {scHero.chips.map((c, i) => (
            <li key={c.k} className="relative">
              {i > 0 && <span aria-hidden="true" data-sh="link" className="ml-8 block h-8 w-px origin-top bg-gradient-to-b from-[var(--sc)]/70 to-transparent" />}
              <div
                data-sh="chip"
                className="lglass flex items-center gap-4 rounded-2xl px-5 py-4 text-text"
                style={{ marginLeft: `${[12, 0, 18][i]}%` }}
              >
                <span className={`size-2.5 shrink-0 rounded-full ${i === 0 ? "bg-[#ffb547]" : "bg-[var(--sc)]"}`} />
                <span>
                  <span className="block font-mono text-[0.7rem] uppercase tracking-[0.16em] text-faint">{c.k}</span>
                  <span className="mt-0.5 block text-sm font-medium">{c.v}</span>
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
