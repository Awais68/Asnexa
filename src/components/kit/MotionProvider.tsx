"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePrefs } from "@/lib/prefs";

/**
 * Single owner of GSAP, ScrollTrigger and Lenis for a page. Everything it
 * drives is declared with data attributes, so section components stay server
 * components and the page's HTML is complete and visible without JavaScript.
 *
 * Declarative hooks
 * -----------------
 *  data-hero-in                 one-shot entrance, staggered in DOM order
 *  data-reveal                  fade/rise when the element scrolls into view
 *  data-reveal-delay="0.2"      extra delay, in seconds
 *  data-stagger                 container; children marked data-stagger-item
 *  data-count="92" data-suffix  count-up on first view (integer)
 *  data-parallax="-14"          yPercent drift, scrubbed to scroll
 *  data-float                   slow continuous bob (decorative motion only)
 *  data-split                   heading whose .split-line > span rows rise in
 *  data-magnetic                element that leans toward the pointer
 *  data-pin                     opt-in GSAP pin (prefer CSS position: sticky)
 *  data-hscroll                 track inside; translated horizontally while pinned
 *  data-glass                   pointer-tracked specular hotspot (--mx/--my)
 *
 * Gating: continuous and scroll-driven motion only runs when the visitor's
 * motion preference is on, which defaults to off under prefers-reduced-motion
 * or a data-saver connection. The pointer hotspot is always on; it is cheap
 * and never moves layout.
 */
export function MotionProvider({
  children,
  smoothScroll = true,
}: {
  children: React.ReactNode;
  smoothScroll?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const { ready, motion } = usePrefs();

  // Specular highlight follows the pointer across any [data-glass] surface.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const card = e.currentTarget as HTMLElement;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
      card.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
    };
    const nodes = Array.from(el.querySelectorAll<HTMLElement>("[data-glass]"));
    nodes.forEach((n) => n.addEventListener("pointermove", onMove, { passive: true }));
    return () => nodes.forEach((n) => n.removeEventListener("pointermove", onMove));
  }, []);

  // Lenis smooth scroll, driven by the GSAP ticker so ScrollTrigger stays in sync.
  useEffect(() => {
    if (!ready || !motion || !smoothScroll) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.05, wheelMultiplier: 0.9, touchMultiplier: 1.5 });
    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    // In-page anchors have to go through Lenis or they fight its rAF loop.
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest?.('a[href^="#"]');
      const hash = link?.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.querySelector<HTMLElement>(hash);
      if (!target) return;
      e.preventDefault();
      history.pushState(null, "", hash);
      lenis.scrollTo(target, { offset: -96 });
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(raf);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.off("scroll", onScroll);
      lenis.destroy();
    };
  }, [ready, motion, smoothScroll]);

  useEffect(() => {
    if (!ready || !motion || !root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-hero-in]", {
          y: 36,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.09,
          delay: 0.1,
        });

        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((h) => {
          const rows = h.querySelectorAll(".split-line > span");
          if (!rows.length) return;
          gsap.from(rows, {
            yPercent: 115,
            duration: 1.05,
            ease: "power4.out",
            stagger: 0.08,
            scrollTrigger: { trigger: h, start: "top 88%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((n) => {
          gsap.from(n, {
            y: 44,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            delay: Number(n.dataset.revealDelay ?? 0),
            scrollTrigger: { trigger: n, start: "top 86%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((wrap) => {
          const items = wrap.querySelectorAll("[data-stagger-item]");
          if (!items.length) return;
          gsap.from(items, {
            y: 36,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
            stagger: 0.1,
            scrollTrigger: { trigger: wrap, start: "top 84%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((n) => {
          const end = Number(n.dataset.count);
          if (!Number.isFinite(end)) return;
          const suffix = n.dataset.suffix ?? "";
          const prefix = n.dataset.prefix ?? "";
          const counter = { v: 0 };
          n.textContent = `${prefix}0${suffix}`;
          gsap.to(counter, {
            v: end,
            duration: 1.8,
            ease: "power2.out",
            scrollTrigger: { trigger: n, start: "top 92%", once: true },
            onUpdate: () => {
              n.textContent = `${prefix}${Math.round(counter.v)}${suffix}`;
            },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((n) => {
          gsap.to(n, {
            yPercent: Number(n.dataset.parallax ?? -12),
            ease: "none",
            scrollTrigger: { trigger: n, start: "top bottom", end: "bottom top", scrub: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-float]").forEach((n, i) => {
          gsap.to(n, {
            y: -12,
            rotation: 3,
            duration: 3.6 + i * 0.4,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });
        });
      }, root);
      return () => ctx.revert();
    });

    // Pinning and horizontal scroll need real pointer input and width.
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // Opt-in only. A sticky column should use CSS `position: sticky`:
        // it is bounded by its own parent, needs no JavaScript and survives
        // motion being switched off. Reach for this when the pinned element
        // has to outlive its own container.
        gsap.utils.toArray<HTMLElement>("[data-pin]").forEach((n) => {
          const target = n.querySelector<HTMLElement>("[data-pin-target]");
          if (!target) return;
          ScrollTrigger.create({
            trigger: n,
            start: "top top",
            end: () => `+=${Math.max(0, n.offsetHeight - target.offsetHeight)}`,
            pin: target,
            pinSpacing: false,
            invalidateOnRefresh: true,
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-hscroll]").forEach((section) => {
          const track = section.querySelector<HTMLElement>(".hrail");
          if (!track) return;
          section.dataset.hscroll = "pinned";
          const distance = () => Math.max(0, track.scrollWidth - section.offsetWidth + 64);
          gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${distance() + window.innerHeight * 0.4}`,
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
              anticipatePin: 1,
            },
          });
        });
      }, root);
      return () => {
        ctx.revert();
        root.current?.querySelectorAll<HTMLElement>("[data-hscroll]").forEach((s) => {
          s.dataset.hscroll = "";
        });
      };
    });

    // Magnetic buttons: lean toward the pointer, snap back on leave.
    const magnets = Array.from(root.current.querySelectorAll<HTMLElement>("[data-magnetic]"));
    const cleanups = magnets.map((el) => {
      const strength = Number(el.dataset.magnetic || 0.25);
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        gsap.to(el, {
          x: (e.clientX - (r.left + r.width / 2)) * strength,
          y: (e.clientY - (r.top + r.height / 2)) * strength,
          duration: 0.5,
          ease: "power3.out",
        });
      };
      const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      el.addEventListener("blur", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
        el.removeEventListener("blur", leave);
        gsap.set(el, { x: 0, y: 0 });
      };
    });

    return () => {
      cleanups.forEach((fn) => fn());
      mm.revert();
    };
  }, [ready, motion]);

  return <div ref={root}>{children}</div>;
}
