"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { Fragment, useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown } from "lucide-react";
import { Medium } from "@/pf/lib/brand-icons";
import { MEDIUM_URL } from "@/pf/data/blog-external";
import { SceneGate } from "@/components/three/SceneGate";

const NotesScene = dynamic(() => import("./NotesScene"), { ssr: false });

const TITLE = ["Notes", "From", "Production"];

/**
 * Blog hero. Technique: shape-outside circle() with shape-margin; the lead
 * wraps a round photograph. GSAP plays the entrance only with motion on: the
 * title rises, the orb irises open from its centre, the lead and actions follow.
 */
export function BlogHero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-bh='eyebrow']", { y: 12, opacity: 0, duration: 0.5 })
          .from("[data-bh='word']", { yPercent: 110, opacity: 0, duration: 0.85, stagger: 0.07 }, "-=0.2")
          .fromTo("[data-bh='orb']", { clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(50% at 50% 50%)", duration: 1.2, ease: "expo.out" }, "-=0.5")
          .from("[data-bh='ring']", { scale: 0.7, opacity: 0, duration: 1, ease: "expo.out" }, "<0.2")
          .from("[data-bh='lead']", { y: 16, opacity: 0, duration: 0.7 }, "-=0.9")
          .from("[data-bh='cta']", { y: 12, opacity: 0, duration: 0.5, stagger: 0.08 }, "-=0.4");
        gsap.to("[data-bh='orb-img']", { rotate: 6, scale: 1.08, duration: 14, ease: "sine.inOut", yoyo: true, repeat: -1 });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      aria-labelledby="blog-hero-title"
      className="theme-dark relative isolate overflow-hidden bg-[#070b1a] pb-20 pt-[calc(var(--header-h)+4rem)] text-text sm:pb-28"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <Image src="/images/redesign/blog/laptop-code.webp" alt="" fill preload sizes="100vw" className="object-cover opacity-40" />
        <div className="absolute inset-0 bg-[#070b1a]/72" />
        <div className="ent-grid absolute inset-0" />
      </div>
      <SceneGate
        className="pointer-events-none absolute inset-0 -z-10 opacity-50 lg:opacity-100"
        render={(running, onReady) => <NotesScene running={running} onReady={onReady} />}
        fallback={<NotesStill />}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="max-w-3xl">
          <p
            data-bh="eyebrow"
            className="lglass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-accent"
          >
            <span className="size-1.5 rounded-full bg-accent" />
            From the blog
          </p>
          <h1
            id="blog-hero-title"
            className="mt-6 font-display text-[3rem] font-medium leading-[0.98] tracking-[-0.035em] sm:text-7xl xl:text-[5.5rem]"
          >
            {TITLE.map((w, i) => (
              <Fragment key={w}>
                <span className="inline-block overflow-hidden pb-2 align-bottom">
                  <span data-bh="word" className={`inline-block ${i === 2 ? "italic text-accent" : ""}`}>
                    {w}
                  </span>
                </span>
                {i < TITLE.length - 1 && " "}
              </Fragment>
            ))}
          </h1>

          <div className="mt-10 flow-root">
            <div data-bh="orb" aria-hidden="true" className="blog-orb">
              <div data-bh="orb-img" className="absolute inset-0">
                <Image
                  src="/images/redesign/blog/about-future.webp"
                  alt=""
                  fill
                  sizes="(min-width:1280px) 272px, 240px"
                  className="object-cover object-[50%_35%]"
                />
              </div>
              <span data-bh="ring" className="blog-orb-ring" />
            </div>
            <div data-bh="lead" className="space-y-4 text-lg leading-relaxed text-muted sm:text-xl">
              <p>
                What we learn building agents, automations and the systems around them. Each note is written after the
                work ships, so it covers the parts tutorials skip: rate limits, retries, approvals, and what broke on day
                three.
              </p>
              <p className="text-base text-faint">
                We publish on Medium so the notes are easy to share. Every link here opens the article there.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              data-bh="cta"
              href="#latest"
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-accent px-7 font-semibold text-[#03202a] transition-transform hover:-translate-y-0.5"
            >
              Read the latest note <ArrowDown aria-hidden="true" className="size-4" />
            </a>
            <a
              data-bh="cta"
              href={MEDIUM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="lglass inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-7 font-semibold text-text"
            >
              <Medium className="size-4" /> Follow on Medium
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** The flight at rest: a loose stack of sheets, for visitors without the 3D scene. */
function NotesStill() {
  const sheets = [
    { x: 66, y: 22, r: -12, lit: false },
    { x: 74, y: 36, r: 8, lit: true },
    { x: 62, y: 52, r: -4, lit: false },
    { x: 80, y: 58, r: 15, lit: false },
    { x: 70, y: 70, r: -9, lit: false },
  ];
  return (
    <div className="absolute inset-0 hidden lg:block">
      {sheets.map((s, i) => (
        <span
          key={i}
          className={`absolute h-28 w-20 rounded-md border ${s.lit ? "border-[#3fe0ff]/70 bg-[#3fe0ff]/25" : "border-white/20 bg-[#d9d4f0]/15"}`}
          style={{ left: `${s.x}%`, top: `${s.y}%`, transform: `rotate(${s.r}deg)` }}
        />
      ))}
    </div>
  );
}
