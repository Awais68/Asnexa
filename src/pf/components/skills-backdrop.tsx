"use client";

import { useEffect, useRef } from "react";
import { stackGroups } from "@/pf/data/skills";

/* ------------------------------------------------------------------ *
 * SkillsBackdrop
 *
 * A live stack graph behind the skills hero: nodes drift, and an edge is
 * drawn whenever two of them come close enough, so the mesh keeps forming
 * and dissolving instead of sitting still. Node colours are the real brand
 * colours from src/data/skills.ts, so the backdrop is the page's own
 * content rather than generic decoration.
 *
 * Deliberately 2D canvas, not WebGL: it is a few hundred line segments a
 * frame, it costs almost nothing on a phone, and it avoids shipping a
 * second three.js scene on a page that already renders one.
 * ------------------------------------------------------------------ */

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
  /** Parallax depth, 0.4–1. Far nodes move less and draw dimmer. */
  depth: number;
};

const LINK_DIST = 170;
const DENSITY = 1 / 17000; // nodes per px² of backdrop
const MAX_NODES = 74;

/** `#7c6cff` / `#fff` → `"124,108,255"`, ready to drop into an rgba(). */
function rgbTriple(value: string, fallback: string): string {
  let hex = value.trim().replace("#", "");
  if (hex.length === 3) hex = hex.split("").map((c) => c + c).join("");
  if (!/^[0-9a-f]{6}$/i.test(hex)) return fallback;
  const n = parseInt(hex, 16);
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
}

function paletteFromStack(): string[] {
  const seen = new Set<string>();
  for (const g of stackGroups) {
    for (const item of g.items) {
      if (item.color) seen.add(item.color);
    }
  }
  return seen.size ? [...seen] : ["#7c6cff"];
}

export function SkillsBackdrop({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const context = el.getContext("2d", { alpha: true });
    if (!context) return;
    // Bound after the guards so the closures below see non-null types.
    const canvas: HTMLCanvasElement = el;
    const ctx: CanvasRenderingContext2D = context;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const palette = paletteFromStack();

    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let raf = 0;
    let running = false;

    // Read once per theme change rather than per frame: canvas cannot parse
    // `color-mix()` or a var(), so the tokens are resolved to rgb here.
    let lineRgb = "124,108,255";
    let dotRgb = "125,130,138";
    function readTheme() {
      const cs = getComputedStyle(document.documentElement);
      lineRgb = rgbTriple(cs.getPropertyValue("--color-accent"), "124,108,255");
      dotRgb = rgbTriple(cs.getPropertyValue("--color-text-faint"), "125,130,138");
    }

    // Pointer pull, in CSS pixels. -1 means "no pointer", so the mesh is not
    // yanked to the top-left corner before the user has moved.
    const pointer = { x: -1, y: -1 };

    function build() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(MAX_NODES, Math.round(width * height * DENSITY));
      nodes = Array.from({ length: count }, (_, i) => {
        const depth = 0.4 + Math.random() * 0.6;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.22 * depth,
          vy: (Math.random() - 0.5) * 0.22 * depth,
          r: (1 + Math.random() * 1.6) * depth,
          // Most nodes stay neutral; roughly one in four carries a stack
          // colour, which keeps the accent inside the design system's budget.
          color: i % 4 === 0 ? palette[i % palette.length] : "",
          depth,
        };
      });
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      // Edges first, so the nodes sit on top of their own connections.
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > LINK_DIST * LINK_DIST) continue;
          const t = 1 - Math.sqrt(d2) / LINK_DIST;
          ctx.strokeStyle = `rgba(${lineRgb},0.5)`;
          ctx.globalAlpha = t * t * 0.55 * Math.min(a.depth, b.depth);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      for (const n of nodes) {
        ctx.globalAlpha = n.color ? 0.85 * n.depth : 0.5 * n.depth;
        ctx.fillStyle = n.color || `rgb(${dotRgb})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();

        if (n.color) {
          // A soft halo only on the coloured nodes — enough to read as a
          // signal without turning the field into a glow wash.
          ctx.globalAlpha = 0.18 * n.depth;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r * 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
    }

    function step() {
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;

        // Wrap rather than bounce: a bounce reads as a wall, a wrap reads as
        // a field that continues past the section.
        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;

        if (pointer.x >= 0) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 190 * 190 && d2 > 1) {
            const pull = (1 - Math.sqrt(d2) / 190) * 0.035 * n.depth;
            n.x += dx * pull;
            n.y += dy * pull;
          }
        }
      }
      draw();
      raf = requestAnimationFrame(step);
    }

    function start() {
      if (running || reduced) return;
      running = true;
      raf = requestAnimationFrame(step);
    }
    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    function onResize() {
      build();
      draw();
    }
    function onPointerMove(e: PointerEvent) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    }
    function onPointerLeave() {
      pointer.x = -1;
      pointer.y = -1;
    }
    function onVisibility() {
      if (document.hidden) stop();
      else start();
    }

    readTheme();
    build();
    draw();

    // The theme toggle flips a class on <html>; re-resolve the tokens when it does.
    const themeObserver = new MutationObserver(() => {
      readTheme();
      if (!running) draw();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });

    // Only animate while the hero is actually on screen.
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { rootMargin: "120px" },
    );
    io.observe(canvas);

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      io.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={className}
    />
  );
}
