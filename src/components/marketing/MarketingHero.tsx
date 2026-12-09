"use client";

import Link from "next/link";
import Image from "next/image";
import { Fragment, useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, Sparkles } from "lucide-react";
import { marketingHero } from "@/content/pages/marketing";
import { MarketingOrbit } from "./MarketingOrbit";
import { m } from "./shapes";

const TONE: Record<string, string> = { accent: "bg-accent", pink: "bg-[#ff5fa2]", violet: "bg-[#b9a4ff]" };

/**
 * Marketing hero. The server HTML is complete and visible; GSAP only plays an
 * entrance for visitors with motion on, then hands over to slow chip floats.
 */
export function MarketingHero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-mh='eyebrow']", { y: 16, opacity: 0, duration: 0.6 })
          .from("[data-mh='word']", { yPercent: 115, rotate: 4, opacity: 0, duration: 0.85, stagger: 0.04 }, "-=0.25")
          .from("[data-mh='circle']", { clipPath: "circle(0% at 50% 50%)", rotate: -30, duration: 1.1, ease: "expo.out" }, "-=0.55")
          .from("[data-mh='lead']", { y: 18, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.85")
          .from("[data-mh='cta']", { y: 14, opacity: 0, duration: 0.5, stagger: 0.08 }, "-=0.4")
          .from("[data-mh='chip']", { x: 50, opacity: 0, filter: "blur(8px)", duration: 0.8, stagger: 0.14 }, "-=0.6");

        gsap.utils.toArray<HTMLElement>("[data-mh='chip']").forEach((el, i) => {
          gsap.to(el, { y: i % 2 ? 12 : -12, duration: 3 + i * 0.6, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 1.8 });
        });
        gsap.to("[data-mh='circle-img']", { rotate: 360, duration: 60, repeat: -1, ease: "none" });
        gsap.to("[data-mh='bg']", { scale: 1.1, xPercent: -2, duration: 20, yoyo: true, repeat: -1, ease: "sine.inOut" });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const words = marketingHero.title.split(" ");
  const accentFrom = words.length - marketingHero.accentWords;

  return (
    <section
      ref={root}
      aria-labelledby="mkt-hero-title"
      className="theme-dark relative isolate overflow-hidden bg-[#0b0820] pt-[calc(var(--header-h)+3.5rem)] pb-24 text-text sm:pb-32"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div data-mh="bg" className="absolute inset-0 origin-center">
          <Image src={marketingHero.media.src} alt="" fill preload sizes="100vw" className="object-cover opacity-[0.14] blur-[4px]" />
        </div>
        <div className="absolute inset-0 bg-[#0b0820]/70" />
        <div className="ent-grid absolute inset-0 opacity-50" />
        <div className="absolute -left-40 top-1/3 size-[34rem] rounded-full bg-[#ff5fa2]/15 blur-[140px]" />
      </div>
      {/* The orbit sits beside the copy, so it only mounts where there is room. */}
      <div className="absolute inset-0 -z-10 hidden lg:block">
        <MarketingOrbit />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-center">
        <div>
          <p
            data-mh="eyebrow"
            className="lglass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[#ff9cc6]"
          >
            <span className="size-1.5 animate-pulse rounded-full bg-[#ff5fa2]" />
            {marketingHero.eyebrow}
          </p>

          <h1 id="mkt-hero-title" className="mt-6 max-w-3xl font-display text-[2.4rem] font-medium leading-[1.05] tracking-[-0.025em] sm:text-6xl">
            {words.map((w, i) => (
              <Fragment key={i}>
                <span className="inline-block overflow-hidden pb-1 align-bottom">
                  <span data-mh="word" className={`inline-block ${i >= accentFrom ? "bg-gradient-to-r from-[#ff5fa2] to-[#3fe0ff] bg-clip-text text-transparent" : ""}`}>
                    {w}
                  </span>
                </span>
                {i < words.length - 1 && " "}
              </Fragment>
            ))}
          </h1>

          {/* Technique 1: a 200px circle float (shape-outside: circle(50%),
              shape-margin: 10px). The lead wraps its curve. xl screens only. */}
          <div className="mt-7 max-w-[42rem]">
            <div data-mh="circle" className={m.circle} aria-hidden="true">
              <div>
                <div data-mh="circle-img" className="absolute inset-0">
                  <Image src={marketingHero.inset.src} alt="" fill sizes="200px" className="scale-110 object-cover" />
                </div>
              </div>
            </div>
            <p data-mh="lead" className="text-lg leading-relaxed text-muted">
              {marketingHero.lead}
            </p>
            <p data-mh="lead" className="mt-4 flex items-start gap-2 text-sm text-faint">
              <Sparkles aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#ff5fa2]" />
              {marketingHero.note}
            </p>
          </div>

          <div className="clear-both mt-9 flex flex-wrap gap-3">
            <Link
              data-mh="cta"
              href="/#start"
              data-magnetic
              className="group inline-flex min-h-13 items-center gap-2 rounded-full bg-[#ff5fa2] px-7 font-semibold text-[#2a0716] shadow-[0_18px_40px_-18px_rgb(255_95_162/0.8)] transition-transform hover:-translate-y-0.5"
            >
              Request a free consultation
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              data-mh="cta"
              href="#solutions"
              className="lglass inline-flex min-h-13 items-center rounded-full px-7 font-semibold text-text transition-colors hover:border-[var(--border-strong)]"
            >
              See what we build
            </a>
          </div>
        </div>

        {/* Floating liquid-glass activity cards over the 3D orbit. */}
        <ul aria-label="Example campaign activity" className="relative hidden min-h-[24rem] lg:block">
          {marketingHero.chips.map((c, i) => (
            <li
              key={c.label}
              data-mh="chip"
              data-glass
              className="lglass glass-distort absolute flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-text"
              style={{ top: `${6 + i * 30}%`, left: `${i === 1 ? 0 : 20}%` }}
            >
              <span className={`size-2 rounded-full ${TONE[c.tone]}`} />
              <span className="font-mono text-[0.78rem]">{c.label}</span>
            </li>
          ))}
          <li
            data-mh="chip"
            className="lglass absolute bottom-0 right-0 flex items-center gap-3 rounded-full py-1.5 pl-1.5 pr-4 text-xs text-muted"
          >
            <span className="relative size-9 overflow-hidden rounded-full bg-[#2a1450]">
              <Image src={marketingHero.assistant.src} alt="" fill sizes="36px" className="object-cover" />
            </span>
            Assistant drafted 24 ad variants
          </li>
        </ul>
      </div>
    </section>
  );
}
