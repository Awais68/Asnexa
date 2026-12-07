"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { loadGsap, peekGsap, useNearViewport } from "@/pf/lib/gsap-loader";
import { prefersReducedMotion } from "@/pf/lib/reduced-motion";

/** Shared easing so GSAP motion matches the framer-motion curve used site-wide. */
const EASE_OUT = "power3.out";

type Revertible = { revert: () => void };

/**
 * Runs `setup` with GSAP once it has loaded. GSAP is fetched lazily (see
 * lib/gsap-loader), so the effect may resolve after unmount; the returned
 * cleanup handles both orders.
 */
function withGsap(
  setup: (m: Awaited<ReturnType<typeof loadGsap>>) => Revertible | void
): () => void {
  let cancelled = false;
  let ctx: Revertible | void;
  loadGsap().then((m) => {
    if (!cancelled) ctx = setup(m);
  });
  return () => {
    cancelled = true;
    ctx?.revert();
  };
}
import { cn } from "@/pf/lib/utils";

/* ------------------------------------------------------------------ *
 * GsapReveal: scroll-triggered fade/slide for any block of content.
 * ------------------------------------------------------------------ */
export function GsapReveal({
  children,
  className,
  y = 40,
  x = 0,
  delay = 0,
  duration = 0.9,
  scale,
  start = "top 88%",
}: {
  children: ReactNode;
  className?: string;
  y?: number;
  x?: number;
  delay?: number;
  duration?: number;
  scale?: number;
  start?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useNearViewport(ref);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.style.opacity = "1";
      return;
    }
    if (!near) return;
    return withGsap(({ gsap }) => gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y, x, scale: scale ?? 1 },
        {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          duration,
          delay,
          ease: EASE_OUT,
          scrollTrigger: { trigger: el, start, once: true },
        }
      );
    }, el));
  }, [near, y, x, delay, duration, scale, start]);

  return (
    <div ref={ref} className={className} style={{ opacity: 0 }}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * GsapStagger: staggers direct children into view on scroll.
 * ------------------------------------------------------------------ */
export function GsapStagger({
  children,
  className,
  stagger = 0.09,
  y = 32,
  start = "top 85%",
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
  start?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useNearViewport(ref);

  useEffect(() => {
    const el = ref.current;
    if (!el || !near) return;
    const items = Array.from(el.children) as HTMLElement[];
    if (!items.length) return;
    if (prefersReducedMotion()) return;
    return withGsap(({ gsap }) => gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: EASE_OUT,
          stagger,
          scrollTrigger: { trigger: el, start, once: true },
        }
      );
    }, el));
  }, [near, stagger, y, start]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * GsapWords: headline that assembles word by word as it scrolls in.
 * ------------------------------------------------------------------ */
export function GsapWords({
  text,
  className,
  highlight,
  highlightClassName = "gradient-text",
  as: Tag = "h2",
}: {
  text: string;
  className?: string;
  /** Words in this substring get the highlight treatment. */
  highlight?: string;
  highlightClassName?: string;
  as?: "h1" | "h2" | "h3" | "p";
}) {
  const ref = useRef<HTMLElement>(null);
  const near = useNearViewport(ref);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = el.querySelectorAll<HTMLElement>("[data-word]");
    if (!words.length) return;
    if (prefersReducedMotion()) {
      words.forEach((w) => (w.style.opacity = "1"));
      return;
    }
    if (!near) return;
    return withGsap(({ gsap }) => gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0, y: 28, rotateX: -60 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.75,
          ease: EASE_OUT,
          stagger: 0.045,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        }
      );
    }, el));
  }, [near, text, highlight]);

  const highlightWords = highlight ? highlight.trim().split(/\s+/) : [];
  let cursor = 0;

  return (
    <Tag
      ref={ref as never}
      className={cn("[perspective:800px]", className)}
      style={{ transformStyle: "preserve-3d" }}
    >
      {text.split(/\s+/).map((word, i) => {
        const isHighlighted =
          highlightWords.length > 0 &&
          cursor < highlightWords.length &&
          word.replace(/[^\w'’&-]/g, "") ===
            highlightWords[cursor].replace(/[^\w'’&-]/g, "");
        // eslint-disable-next-line react-hooks/immutability -- local counter scoped to this render's map, not state
        if (isHighlighted) cursor += 1;
        return (
          <span key={`${word}-${i}`} className="inline-block overflow-hidden">
            <span
              data-word
              className={cn("inline-block", isHighlighted && highlightClassName)}
              style={{ opacity: 0 }}
            >
              {word}
            </span>
            <span className="inline-block">&nbsp;</span>
          </span>
        );
      })}
    </Tag>
  );
}

/* ------------------------------------------------------------------ *
 * GsapParallax: slow-drifts its content against the scroll direction.
 * ------------------------------------------------------------------ */
export function GsapParallax({
  children,
  className,
  strength = 60,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useNearViewport(ref);

  useEffect(() => {
    const el = ref.current;
    if (!el || !near || prefersReducedMotion()) return;
    return withGsap(({ gsap }) => gsap.context(() => {
      gsap.fromTo(
        el,
        { y: strength },
        {
          y: -strength,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, el));
  }, [near, strength]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * GsapCounter: counts a number up the first time it scrolls into view.
 * ------------------------------------------------------------------ */
export function GsapCounter({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1.4,
  className,
  /** Re-animate whenever `value` changes (used by the ROI calculator). */
  live = false,
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
  live?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  // Live counters start at their real value so the first mount doesn't
  // replay a count-up from zero; later changes animate from the last value.
  const from = useRef(live ? value : 0);
  const near = useNearViewport(ref);

  useEffect(() => {
    const el = ref.current;
    if (!el || !near) return;
    const format = (n: number) =>
      `${prefix}${n.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}${suffix}`;

    if (prefersReducedMotion()) {
      el.textContent = format(value);
      from.current = value;
      return;
    }

    // The server renders the final value (SSR/no-JS read real numbers); the
    // scroll-triggered count-up resets to zero only once JS is running.
    const counter = { n: live ? from.current : 0 };
    return withGsap(({ gsap }) => gsap.context(() => {
      if (!live) el.textContent = format(0);
      gsap.to(counter, {
        n: value,
        duration,
        ease: EASE_OUT,
        onUpdate: () => {
          el.textContent = format(counter.n);
        },
        onComplete: () => {
          from.current = value;
        },
        ...(live
          ? {}
          : {
              scrollTrigger: { trigger: el, start: "top 92%", once: true },
            }),
      });
    }, el));
  }, [near, value, decimals, prefix, suffix, duration, live]);

  return (
    <span ref={ref} className={className}>
      {`${prefix}${value.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}${suffix}`}
    </span>
  );
}

/* ------------------------------------------------------------------ *
 * Magnetic: pointer-following button wrapper (desktop pointers only).
 * ------------------------------------------------------------------ */
export function Magnetic({
  children,
  className,
  strength = 0.35,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    // GSAP is only fetched once a pointer actually reaches the element.
    type QuickTo = (value: number) => void;
    let xTo: QuickTo | null = null;
    let yTo: QuickTo | null = null;
    let cancelled = false;
    const onEnter = () => {
      loadGsap().then(({ gsap }) => {
        if (cancelled || xTo) return;
        xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: EASE_OUT });
        yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: EASE_OUT });
      });
    };

    const onMove = (e: PointerEvent) => {
      if (!xTo || !yTo) return;
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const onLeave = () => {
      xTo?.(0);
      yTo?.(0);
    };

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelled = true;
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [strength]);

  return (
    <div ref={ref} className={cn("inline-block will-change-transform", className)}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * ScrollProgress: thin accent bar tracking page scroll (site-wide).
 * ------------------------------------------------------------------ */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- mount flag gates the portal until after hydration
  useEffect(() => setMounted(true), []);

  // Plain rAF instead of a scrubbed ScrollTrigger so GSAP stays out of the
  // initial bundle; the lerp reproduces the old `scrub: 0.3` smoothing.
  useEffect(() => {
    const el = ref.current;
    if (!el || !mounted) return;
    const reduced = prefersReducedMotion();
    let current = 0;
    let frame = 0;
    let last = 0;

    const target = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };
    const tick = (now: number) => {
      const dt = last ? (now - last) / 1000 : 0;
      last = now;
      const goal = target();
      current = reduced ? goal : current + (goal - current) * Math.min(1, dt / 0.1);
      el.style.transform = `scaleX(${current})`;
      if (Math.abs(goal - current) > 0.0005) {
        frame = requestAnimationFrame(tick);
      } else {
        el.style.transform = `scaleX(${goal})`;
        current = goal;
        frame = 0;
        last = 0;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    current = target();
    el.style.transform = `scaleX(${current})`;
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[2px]">
      <div
        ref={ref}
        style={{ transform: "scaleX(0)" }}
        className="h-full w-full origin-left bg-gradient-to-r from-[var(--color-accent)] via-[var(--color-accent-2)] to-[var(--color-online)]"
      />
    </div>
  );
}

/** Recalculates ScrollTrigger positions after images/route content settles. */
export function useScrollTriggerRefresh(deps: unknown[] = []) {
  useEffect(() => {
    const id = window.setTimeout(() => peekGsap()?.ScrollTrigger.refresh(), 250);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/* ------------------------------------------------------------------ *
 * ScrollTriggerRefresher: site-wide guard against stale start values.
 * ------------------------------------------------------------------ */

/**
 * Images, fonts, and lazily mounted sections all shift layout after the
 * ScrollTriggers were created, which leaves their start positions stale, a
 * section can then sit at opacity 0 until the visitor scrolls (very visible
 * when the page is opened on a #hash). Mounted once in the root layout.
 */
export function ScrollTriggerRefresher() {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    let timer = 0;
    // Only matters once some component has pulled GSAP in.
    const refresh = () => peekGsap()?.ScrollTrigger.refresh();
    const debounced = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(refresh, 180);
    };

    if (document.readyState === "complete") debounced();
    else window.addEventListener("load", debounced);

    document.fonts?.ready.then(debounced).catch(() => {});

    const ro = new ResizeObserver(debounced);
    ro.observe(document.body);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", debounced);
      ro.disconnect();
    };
  }, []);

  return null;
}
