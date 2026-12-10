"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefs } from "@/lib/prefs";

/**
 * The call line.
 *
 * One hairline rail in the page's left gutter, with an accent segment drawn
 * from the top as the page scrolls and a node at each section's heading — so
 * the whole page reads as one call progressing rather than as a stack of
 * cards. GSAP owns exactly one thing here: a scrubbed ScrollTrigger writing
 * `--line-p` on the wrapper. Everything else is CSS.
 *
 * It is decorative and `aria-hidden`: nothing it shows is information that is
 * not already in the headings beside it. Below 1280px the rail is display:none
 * (there is no gutter to put it in) and the ScrollTrigger is never created, so
 * phones and tablets pay nothing at all for it.
 *
 * Mark a section with `data-line-node` to get a node on the rail.
 */
export function CallLine({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [nodes, setNodes] = useState<number[]>([]);
  const { ready, motion } = usePrefs();

  /* Where each marked section sits, as a fraction of the stack's height. */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (!window.matchMedia("(min-width: 1280px)").matches) return;

    let frame = 0;
    const measure = () => {
      frame = 0;
      const h = el.offsetHeight;
      if (!h) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      setNodes(
        Array.from(el.querySelectorAll<HTMLElement>("[data-line-node]")).map(
          (n) => (n.getBoundingClientRect().top + window.scrollY - top) / h,
        ),
      );
    };
    const onResize = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("resize", onResize, { passive: true });
    // Section heights move as fonts and images land; one observer keeps the
    // nodes honest without a second scroll listener.
    const ro = new ResizeObserver(onResize);
    ro.observe(el);
    return () => {
      window.removeEventListener("resize", onResize);
      ro.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  /* The scrub. */
  useEffect(() => {
    const el = root.current;
    if (!ready || !motion || !el) return;

    let cancelled = false;
    let dispose: (() => void) | undefined;

    void (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1280px) and (prefers-reduced-motion: no-preference)", () => {
        const st = ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 85%",
          onUpdate: (self) => el.style.setProperty("--line-p", self.progress.toFixed(4)),
        });
        return () => st.kill();
      });
      dispose = () => {
        mm.revert();
        el.style.removeProperty("--line-p");
      };
    })();

    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [ready, motion]);

  return (
    <div ref={root} className="relative">
      <div aria-hidden="true" className="callline">
        <span className="callline__run" />
        {nodes.map((p, i) => (
          <span key={i} className="callline__node" style={{ top: `${p * 100}%` }} />
        ))}
        <span className="callline__head" />
      </div>
      {children}
    </div>
  );
}

/**
 * A figure that is wiped open along its own axis when it scrolls into view.
 *
 * The wipe animates `clip-path` only, so no layout is touched and the element
 * is laid out, painted and measured exactly as it would be without it. It is
 * used on the page's three big figures and nowhere else: one dealt moment per
 * screen, not a fade on every block.
 */
export function FigureWipe({
  children,
  className = "",
  from = "left",
  as: Tag = "figure",
}: {
  children: React.ReactNode;
  className?: string;
  from?: "left" | "right" | "bottom";
  as?: "figure" | "div";
}) {
  const ref = useRef<HTMLElement>(null);
  const { ready, motion } = usePrefs();

  useEffect(() => {
    const el = ref.current;
    if (!ready || !motion || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Already on screen at hydration: leave it alone rather than hiding
    // something the visitor can see and playing it back in.
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    const closed =
      from === "left"
        ? "inset(0 100% 0 0)"
        : from === "right"
          ? "inset(0 0 0 100%)"
          : "inset(100% 0 0 0)";

    let cancelled = false;
    let dispose: (() => void) | undefined;
    el.dataset.wipe = "hold";

    void (async () => {
      const { default: gsap } = await import("gsap");
      if (cancelled || !ref.current) return;
      const io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          io.disconnect();
          el.dataset.wipe = "";
          gsap.fromTo(
            el,
            { clipPath: closed },
            {
              clipPath: "inset(0 0% 0 0%)",
              duration: 1.1,
              ease: "power3.inOut",
              clearProps: "clipPath",
            },
          );
        },
        { rootMargin: "0px 0px -14% 0px" },
      );
      io.observe(el);
      dispose = () => io.disconnect();
    })();

    return () => {
      cancelled = true;
      dispose?.();
      el.dataset.wipe = "";
    };
  }, [ready, motion, from]);

  return (
    <Tag ref={ref as React.Ref<HTMLElement & HTMLDivElement>} className={`voice-wipe ${className}`}>
      {children}
    </Tag>
  );
}
