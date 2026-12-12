"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ArrowRight, Route } from "lucide-react";
import { transportHero } from "@/content/pages/transportation";
import { RouteNetwork } from "./RouteNetwork";
import { BLOB_PATH, s } from "./shapes";

/**
 * Transportation hero. The server HTML is fully visible; GSAP only plays an
 * entrance for visitors with motion on, then hands over to slow drifts.
 * Photos arrive as server-rendered nodes so the photo manifest stays off the
 * client bundle.
 */
export function TransportHero({ background, inset }: { background: ReactNode; inset: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-th='eyebrow']", { y: 16, opacity: 0, duration: 0.6 })
          .from("[data-th='word']", { yPercent: 110, opacity: 0, duration: 0.8, stagger: 0.04 }, "-=0.25")
          .from("[data-th='road']", { scaleX: 0, duration: 0.9, ease: "expo.out" }, "-=0.6")
          .from("[data-th='blob']", { scale: 0.6, opacity: 0, rotate: -8, duration: 1, ease: "back.out(1.6)" }, "-=0.6")
          .from("[data-th='lead']", { y: 18, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.8")
          .from("[data-th='cta']", { y: 14, opacity: 0, duration: 0.5, stagger: 0.08 }, "-=0.4")
          .from("[data-th='chip']", { x: 48, opacity: 0, duration: 0.7, stagger: 0.14 }, "-=0.6");

        gsap.utils.toArray<HTMLElement>("[data-th='chip']").forEach((el, i) => {
          gsap.to(el, { y: i % 2 ? 9 : -9, duration: 3 + i * 0.6, yoyo: true, repeat: -1, ease: "sine.inOut", delay: 1.6 });
        });
        gsap.to("[data-th='bg']", { scale: 1.08, xPercent: -2, ease: "none", duration: 22, yoyo: true, repeat: -1 });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const words = transportHero.title.split(" ");
  const accentFrom = words.length - 3; // "that never stop"

  return (
    <section
      ref={root}
      aria-labelledby="transport-hero-title"
      className="theme-dark relative isolate overflow-hidden bg-[#060a16] pt-[calc(var(--header-h)+3.5rem)] pb-20 text-text sm:pb-28"
    >
      {/* The inline clipPath that the blob uses; its path matches the external
          SVG that shape-outside reads. */}
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <clipPath id="tr-blob-clip" clipPathUnits="objectBoundingBox">
            <path d={BLOB_PATH} />
          </clipPath>
        </defs>
      </svg>

      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div data-th="bg" className="absolute inset-0 origin-center opacity-25 blur-[2px]">
          {background}
        </div>
        <div className="absolute inset-0 bg-[#060a16]/75" />
        <div className="ent-grid absolute inset-0 opacity-50" />
      </div>
      <div className="absolute inset-0 -z-10 hidden md:block">
        <RouteNetwork />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-center">
        <div>
          <p
            data-th="eyebrow"
            className="lglass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[#ffb547]"
          >
            <Route aria-hidden="true" className="size-3.5" />
            {transportHero.eyebrow}
          </p>

          <h1
            id="transport-hero-title"
            className="mt-6 max-w-3xl font-display text-[2.4rem] font-medium leading-[1.05] tracking-[-0.025em] sm:text-6xl"
          >
            {/* The space sits between the clipping spans: inside an inline-block
                a trailing space collapses and the words run together. */}
            {words.map((w, i) => (
              <Fragment key={i}>
                <span className="inline-block overflow-hidden pb-1 align-bottom">
                  <span data-th="word" className={`inline-block ${i >= accentFrom ? "text-accent" : ""}`}>
                    {w}
                  </span>
                </span>
                {i < words.length - 1 && " "}
              </Fragment>
            ))}
          </h1>

          <div aria-hidden="true" data-th="road" className={`mt-6 h-[2px] w-40 origin-left ${s.road}`} />

          {/* Technique 5: an organic blob. shape-outside reads the external SVG,
              clip-path uses the inline clipPath above, same path, so the lead
              wraps exactly what you see. xl screens only. */}
          <div className="mt-7 max-w-[41rem]">
            <div data-th="blob" className={s.blob} aria-hidden="true">
              <div className={s.blobInner}>{inset}</div>
            </div>
            <p data-th="lead" className="text-lg leading-relaxed text-muted">
              {transportHero.lead}
            </p>
            <p data-th="lead" className="mt-4 text-sm text-faint">
              {transportHero.note}
            </p>
          </div>

          <div className="clear-both mt-9 flex flex-wrap gap-3">
            <Link
              data-th="cta"
              href="/contact"
              className="group inline-flex min-h-13 items-center gap-2 rounded-full bg-accent px-7 font-semibold text-[#03202a] shadow-[0_18px_40px_-18px_rgb(63_224_255/0.7)] transition-transform hover:-translate-y-0.5"
            >
              Book a free consultation
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              data-th="cta"
              href="#solutions"
              className="lglass inline-flex min-h-13 items-center rounded-full px-7 font-semibold text-text transition-colors hover:border-[var(--border-strong)]"
            >
              See what we build
            </a>
          </div>
        </div>

        {/* Glass status chips over the 3D network: one load's story. */}
        <ol aria-label="Example: one delayed load, handled" className="relative hidden min-h-[22rem] lg:block">
          {transportHero.chips.map((c, i) => (
            <li
              key={c}
              data-th="chip"
              className="lglass absolute flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-text"
              style={{ top: `${6 + i * 32}%`, left: `${i === 1 ? 0 : 20}%` }}
            >
              <span className={`size-2 rounded-full ${i === 0 ? "bg-[#ffb547]" : "bg-accent"}`} />
              <span className="font-mono text-[0.78rem]">{c}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
