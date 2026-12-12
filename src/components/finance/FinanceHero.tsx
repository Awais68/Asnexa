"use client";

import Link from "next/link";
import Image from "next/image";
import { Fragment, useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { financeHero } from "@/content/pages/finance";
import { FinanceLedger } from "./FinanceLedger";
import { s } from "./shapes";

/**
 * Finance hero. The server HTML is fully visible; GSAP only plays an entrance
 * for visitors with motion on, then hands over to slow floats on the chips.
 */
export function FinanceHero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-fh='eyebrow']", { y: 16, opacity: 0, duration: 0.6 })
          .from("[data-fh='word']", { yPercent: 110, opacity: 0, duration: 0.8, stagger: 0.045 }, "-=0.25")
          .from("[data-fh='shape']", { clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "expo.out" }, "-=0.5")
          .from("[data-fh='lead']", { y: 18, opacity: 0, duration: 0.7 }, "-=0.7")
          .from("[data-fh='cta']", { y: 14, opacity: 0, duration: 0.5, stagger: 0.08 }, "-=0.4")
          .from("[data-fh='chip']", { x: 40, opacity: 0, duration: 0.7, stagger: 0.12 }, "-=0.6");

        gsap.utils.toArray<HTMLElement>("[data-fh='chip']").forEach((el, i) => {
          gsap.to(el, { y: i % 2 ? 10 : -10, duration: 3.2 + i * 0.5, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 1.6 });
        });
        gsap.to("[data-fh='bg']", {
          scale: 1.08,
          ease: "none",
          duration: 18,
          yoyo: true,
          repeat: -1,
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const words = financeHero.title.split(" ");

  return (
    <section
      ref={root}
      aria-labelledby="finance-hero-title"
      className="theme-dark relative isolate overflow-hidden bg-[#070b1a] pt-[calc(var(--header-h)+3.5rem)] pb-20 text-text sm:pb-28"
    >
      {/* Photo + flat scrim (no colour ramps), then the 3D ledger. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div data-fh="bg" className="absolute inset-0 origin-right">
          <Image src={financeHero.media.src} alt="" fill preload sizes="100vw" className="object-cover object-right opacity-20 blur-[3px]" />
        </div>
        <div className="absolute inset-0 bg-[#070b1a]/75" />
        <div className="ent-grid absolute inset-0 opacity-60" />
      </div>
      <div className="absolute inset-0 -z-10 hidden md:block">
        <FinanceLedger />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-center">
        <div>
          <p
            data-fh="eyebrow"
            className="lglass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-accent"
          >
            <span className="size-1.5 rounded-full bg-accent" />
            {financeHero.eyebrow}
          </p>

          <h1
            id="finance-hero-title"
            className="mt-6 max-w-3xl font-display text-[2.4rem] font-medium leading-[1.05] tracking-[-0.025em] sm:text-6xl"
          >
            {words.map((w, i) => (
              <Fragment key={i}>
                <span className="inline-block overflow-hidden pb-1 align-bottom">
                  <span data-fh="word" className={`inline-block ${i >= words.length - 3 ? "text-accent" : ""}`}>
                    {w}
                  </span>
                </span>
                {i < words.length - 1 && " "}
              </Fragment>
            ))}
          </h1>

          {/* Technique 2: a polygon float whose shape-outside and clip-path
              match, so the lead wraps its slanted edge. xl screens only. */}
          <div className="mt-7 max-w-[40rem]">
            <div data-fh="shape" className={s.heroShape} aria-hidden="true">
              <div className={s.heroShapeInner}>
                <Image src={financeHero.inset.src} alt="" fill sizes="232px" className="object-cover object-left" />
              </div>
            </div>
            <p data-fh="lead" className="text-lg leading-relaxed text-muted">
              {financeHero.lead}
            </p>
            <p data-fh="lead" className="mt-4 flex items-start gap-2 text-sm text-faint">
              <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
              {financeHero.shapeNote}
            </p>
          </div>

          <div className="clear-both mt-9 flex flex-wrap gap-3">
            <Link
              data-fh="cta"
              href="/contact"
              className="group inline-flex min-h-13 items-center gap-2 rounded-full bg-accent px-7 font-semibold text-[#03202a] shadow-[0_18px_40px_-18px_rgb(63_224_255/0.7)] transition-transform hover:-translate-y-0.5"
            >
              Book a free consultation
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              data-fh="cta"
              href="#solutions"
              className="lglass inline-flex min-h-13 items-center rounded-full px-7 font-semibold text-text transition-colors hover:border-[var(--border-strong)]"
            >
              See what we build
            </a>
          </div>
        </div>

        {/* Floating glass status chips over the 3D scene. */}
        <ul aria-label="Example system activity" className="relative hidden min-h-[22rem] lg:block">
          {financeHero.chips.map((c, i) => (
            <li
              key={c}
              data-fh="chip"
              className="lglass absolute flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-text"
              style={{ top: `${8 + i * 32}%`, left: `${i === 1 ? 0 : 22}%` }}
            >
              <span className={`size-2 rounded-full ${i === 2 ? "bg-[#b9a4ff]" : "bg-accent"}`} />
              <span className="font-mono text-[0.78rem]">{c}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
