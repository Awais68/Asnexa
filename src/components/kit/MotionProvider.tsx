"use client";

import { useEffect, useRef } from "react";
import { usePrefs } from "@/lib/prefs";

/**
 * Single owner of page motion. Everything it drives is declared with data
 * attributes, so section components stay server components and the page's HTML
 * is complete and visible without JavaScript.
 *
 * Declarative hooks
 * -----------------
 *  data-hero-in                 one-shot entrance, staggered in DOM order
 *  data-reveal                  fade/rise when the element scrolls into view
 *  data-reveal-delay="0.2"      extra delay, in seconds
 *  data-stagger                 container; children marked data-stagger-item
 *  data-count="92" data-suffix  count-up on first view (integer)
 *  data-parallax="-14"          yPercent drift, tied to scroll
 *  data-float                   slow continuous bob (decorative motion only)
 *  data-split                   heading whose .split-line > span rows rise in
 *  data-magnetic                element that leans toward the pointer
 *  data-pin                     opt-in GSAP pin (prefer CSS position: sticky)
 *  data-hscroll                 track inside; translated horizontally while pinned
 *  data-glass                   pointer-tracked specular hotspot (--mx/--my)
 *
 * Cost
 * ----
 * This used to import GSAP, ScrollTrigger and Lenis at module scope, which put
 * ~58 KB gzipped (~165 KB to parse) into the first load of every page that
 * renders a section, and ran it during hydration. Nothing above needs a
 * tweening engine: entrances, splits and floats are CSS transitions switched on
 * by one IntersectionObserver, counters are a rAF loop, and parallax is one
 * rAF-coalesced scroll handler writing a transform. GSAP is now imported only
 * when the page actually carries a [data-pin] or [data-hscroll] element, and
 * only once one is near the viewport — so the home page never loads it at all.
 *
 * Entrances follow the same rule as the ported pages: the server HTML renders
 * fully visible, and only elements still below the fold at hydration are reset
 * to their hidden start state. Nothing the visitor can already see flashes out
 * and back in, and the hidden state never delays LCP.
 *
 * Gating: continuous and scroll-driven motion only runs when the visitor's
 * motion preference is on, which defaults to off under prefers-reduced-motion
 * or a data-saver connection. The pointer hotspot is always on; it is cheap
 * and never moves layout.
 */
export function MotionProvider({
  children,
  smoothScroll = false,
}: {
  children: React.ReactNode;
  /**
   * Opt-in Lenis smooth scrolling. Off by default: it replaces the browser's
   * own scroll with a rAF-interpolated one, which adds a frame of latency to
   * every wheel and trackpad event and takes scrolling off the compositor.
   * Native scrolling with `scroll-behavior` for anchors reads as smooth and
   * costs nothing.
   */
  smoothScroll?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const { ready, motion } = usePrefs();

  /* Specular highlight follows the pointer across any [data-glass] surface.
     One delegated listener on the root: a home page carries ~37 of these
     surfaces, and that many individual pointermove listeners is both 37
     registrations at hydration and 37 closures kept alive for the session. */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest?.<HTMLElement>("[data-glass]");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
      card.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
    };
    el.addEventListener("pointermove", onMove, { passive: true });
    return () => el.removeEventListener("pointermove", onMove);
  }, []);

  /* Entrances, splits and counters. */
  useEffect(() => {
    const el = root.current;
    if (!ready || !motion || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const fold = window.innerHeight;
    const observers: IntersectionObserver[] = [];
    const frames: number[] = [];
    const touched: HTMLElement[] = [];

    /**
     * Marks `nodes` with the hidden start state and plays them back in when
     * their trigger reaches the viewport. Anything already on screen is left
     * alone, so the fold never flickers.
     */
    const onView = (
      trigger: HTMLElement,
      nodes: HTMLElement[],
      play: (n: HTMLElement, i: number) => void,
      start = 0.86,
    ) => {
      if (!nodes.length) return;
      if (trigger.getBoundingClientRect().top < fold) {
        nodes.forEach((n, i) => play(n, i));
        return;
      }
      nodes.forEach((n) => {
        n.dataset.fx = "hold";
        touched.push(n);
      });
      const io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          io.disconnect();
          nodes.forEach((n, i) => play(n, i));
        },
        // `start` is the viewport fraction the old ScrollTrigger used; the
        // same line expressed as a bottom inset.
        { rootMargin: `0px 0px -${Math.round((1 - start) * 100)}% 0px` },
      );
      io.observe(trigger);
      observers.push(io);
    };

    const show = (delay = 0) => (n: HTMLElement) => {
      if (delay) n.style.transitionDelay = `${delay}s`;
      n.dataset.fx = "in";
    };

    const stagger = (step: number, delay = 0) => (n: HTMLElement, i: number) => {
      n.style.transitionDelay = `${delay + i * step}s`;
      n.dataset.fx = "in";
    };

    const q = <T extends HTMLElement>(sel: string, scope: ParentNode = el) =>
      Array.from(scope.querySelectorAll<T>(sel));

    // One-shot entrance for the page's first screen: always on screen, so it
    // plays immediately rather than waiting for an observer.
    const heroIn = q("[data-hero-in]");
    heroIn.forEach((n) => {
      n.dataset.fx = "hold";
      touched.push(n);
    });
    if (heroIn.length) {
      frames.push(
        requestAnimationFrame(() => {
          heroIn.forEach((n, i) => {
            n.style.transitionDelay = `${0.1 + i * 0.09}s`;
            n.dataset.fx = "in";
          });
        }),
      );
    }

    q("[data-split]").forEach((h) => {
      onView(h, q(".split-line > span", h), stagger(0.08), 0.88);
    });

    q("[data-reveal]").forEach((n) => {
      onView(n, [n], show(Number(n.dataset.revealDelay ?? 0)));
    });

    q("[data-stagger]").forEach((wrap) => {
      onView(wrap, q("[data-stagger-item]", wrap), stagger(0.1), 0.84);
    });

    /* Counters: one rAF loop per counter, running for 1.8s on first view.
       The element already carries its final value in the server HTML, so a
       counter that never scrolls into view simply stays correct. */
    q("[data-count]").forEach((n) => {
      const end = Number(n.dataset.count);
      if (!Number.isFinite(end)) return;
      const suffix = n.dataset.suffix ?? "";
      const prefix = n.dataset.prefix ?? "";
      const io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          io.disconnect();
          const t0 = performance.now();
          const tick = (t: number) => {
            const p = Math.min(1, (t - t0) / 1800);
            // power2.out, matching the old tween.
            const eased = 1 - (1 - p) * (1 - p);
            n.textContent = `${prefix}${Math.round(end * eased).toLocaleString("en-US")}${suffix}`;
            if (p < 1) frames.push(requestAnimationFrame(tick));
          };
          frames.push(requestAnimationFrame(tick));
        },
        { rootMargin: "0px 0px -8% 0px" },
      );
      io.observe(n);
      observers.push(io);
    });

    return () => {
      observers.forEach((io) => io.disconnect());
      frames.forEach((f) => cancelAnimationFrame(f));
      touched.forEach((n) => {
        n.dataset.fx = "";
        n.style.transitionDelay = "";
      });
    };
  }, [ready, motion]);

  /* Parallax: one passive scroll listener, coalesced into a single rAF, that
     writes a transform per element. Nothing reads layout inside the frame —
     the element's own height is measured once per resize — so this never
     forces a synchronous reflow the way a per-element scroll tween can. */
  useEffect(() => {
    const el = root.current;
    if (!ready || !motion || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nodes = Array.from(el.querySelectorAll<HTMLElement>("[data-parallax]"));
    if (!nodes.length) return;

    let boxes: { n: HTMLElement; top: number; h: number; amount: number }[] = [];
    const measure = () => {
      const y = window.scrollY;
      boxes = nodes.map((n) => {
        const r = n.getBoundingClientRect();
        return { n, top: r.top + y, h: r.height, amount: Number(n.dataset.parallax ?? -12) };
      });
    };

    let frame = 0;
    const paint = () => {
      frame = 0;
      const y = window.scrollY;
      const vh = window.innerHeight;
      for (const b of boxes) {
        // 0 when the element's top edge enters the viewport, 1 when its
        // bottom edge leaves — the span the old scrubbed trigger covered.
        const span = b.h + vh;
        const p = Math.min(1, Math.max(0, (y + vh - b.top) / span));
        b.n.style.transform = `translate3d(0, ${(p - 0.5) * 2 * b.amount}%, 0)`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (frame) cancelAnimationFrame(frame);
      nodes.forEach((n) => {
        n.style.transform = "";
      });
    };
  }, [ready, motion]);

  /* Magnetic buttons: lean toward the pointer, snap back on leave. A CSS
     transition does the easing, so there is no tween engine and no per-frame
     JavaScript — only a transform written on pointermove. */
  useEffect(() => {
    const el = root.current;
    if (!ready || !motion || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const nodes = Array.from(el.querySelectorAll<HTMLElement>("[data-magnetic]"));
    const cleanups = nodes.map((n) => {
      const strength = Number(n.dataset.magnetic || 0.25);
      let frame = 0;
      let next: { x: number; y: number } | null = null;
      const write = () => {
        frame = 0;
        if (!next) return;
        n.style.transform = `translate3d(${next.x}px, ${next.y}px, 0)`;
      };
      const move = (e: PointerEvent) => {
        const r = n.getBoundingClientRect();
        next = {
          x: (e.clientX - (r.left + r.width / 2)) * strength,
          y: (e.clientY - (r.top + r.height / 2)) * strength,
        };
        if (!frame) frame = requestAnimationFrame(write);
      };
      const leave = () => {
        next = null;
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        n.style.transform = "";
      };
      n.dataset.fxMagnetic = "on";
      n.addEventListener("pointermove", move, { passive: true });
      n.addEventListener("pointerleave", leave);
      n.addEventListener("blur", leave);
      return () => {
        n.removeEventListener("pointermove", move);
        n.removeEventListener("pointerleave", leave);
        n.removeEventListener("blur", leave);
        if (frame) cancelAnimationFrame(frame);
        n.dataset.fxMagnetic = "";
        n.style.transform = "";
      };
    });
    return () => cleanups.forEach((fn) => fn());
  }, [ready, motion]);

  /* Pinning and horizontal scroll are the only hooks that genuinely need
     ScrollTrigger, and they need real pointer input and width. GSAP is
     fetched on demand, and only when such an element exists on the page. */
  useEffect(() => {
    const el = root.current;
    if (!ready || !motion || !el) return;
    if (!el.querySelector("[data-pin],[data-hscroll]")) return;
    if (!window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)").matches) {
      return;
    }

    let dispose: (() => void) | undefined;
    let cancelled = false;

    const start = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);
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
      dispose = () => {
        ctx.revert();
        root.current?.querySelectorAll<HTMLElement>("[data-hscroll]").forEach((s) => {
          s.dataset.hscroll = "";
        });
      };
    };

    // Wait until one of them is within a screen of the viewport before paying
    // for the download.
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        void start();
      },
      { rootMargin: "100% 0px" },
    );
    el.querySelectorAll("[data-pin],[data-hscroll]").forEach((n) => io.observe(n));

    return () => {
      cancelled = true;
      io.disconnect();
      dispose?.();
    };
  }, [ready, motion]);

  /* Lenis, only when a page opts in. Dynamically imported so the 15 KB never
     reaches a page that scrolls natively. */
  useEffect(() => {
    if (!ready || !motion || !smoothScroll) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;

    void (async () => {
      const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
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
      dispose = () => {
        document.removeEventListener("click", onClick);
        gsap.ticker.remove(raf);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.off("scroll", onScroll);
        lenis.destroy();
      };
    })();

    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [ready, motion, smoothScroll]);

  return <div ref={root}>{children}</div>;
}
