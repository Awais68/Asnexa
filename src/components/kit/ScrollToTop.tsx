"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/**
 * Floating "back to top" control, mounted once from the site footer so it is
 * on every public route.
 *
 * Position: bottom-LEFT, stacked above the WhatsApp launcher. The bottom-right
 * corner is taken by the assistant mascot, which is 408x612 and renders at
 * 5rem wide — roughly 7.5rem tall — so anything placed above it there sits
 * most of the way up the viewport. The WhatsApp launcher on the left is a
 * 3.5rem circle, which leaves a natural slot directly over it. Both use the
 * same safe-area insets, so the stack holds on iOS.
 *
 * It appears once the page is a viewport-and-a-half down — far enough that
 * returning to the top is actually a journey — and is removed from the tree
 * (not just faded) when it is not offered, so it never takes a tab stop or
 * sits invisible over the page's own controls.
 *
 * The scroll itself honours the visitor's motion preference: `scroll-behavior:
 * smooth` on <html> already does the work, but a visitor who asks for reduced
 * motion, or who has turned the site's own motion toggle off, gets an instant
 * jump instead. (globals.css drops the smooth behaviour under
 * `html[data-motion="off"]`, and this matches it for the programmatic call.)
 */
export function ScrollToTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const next = window.scrollY > window.innerHeight * 1.5;
      setShown((current) => (current === next ? current : next));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const toTop = useCallback(() => {
    const reduced =
      document.documentElement.dataset.motion === "off" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    /* Smooth scrolling moves the viewport but not the focus ring, so a
       keyboard visitor would be left reading the top of the page with their
       focus still at the bottom. Hand focus to the document body once the
       page is actually there. */
    const land = () => {
      if (window.scrollY > 4) return;
      window.removeEventListener("scroll", land);
      document.getElementById("main")?.focus({ preventScroll: true });
    };
    window.addEventListener("scroll", land, { passive: true });
    window.setTimeout(() => window.removeEventListener("scroll", land), 2000);
  }, []);

  if (!shown) return null;

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      title="Back to top"
      className="scroll-top fixed bottom-[calc(5.75rem+env(safe-area-inset-bottom))] left-[max(1.5rem,env(safe-area-inset-left))] z-40 inline-flex size-12 items-center justify-center rounded-full border border-line-strong bg-panel text-text shadow-[var(--shadow-lift)] transition-[transform,background-color,color,border-color] duration-300 ease-[var(--ease-out-soft)] hover:-translate-y-0.5 hover:border-accent-2 hover:bg-accent-2 hover:text-on-accent"
    >
      <ArrowUp aria-hidden="true" className="size-5" strokeWidth={2.25} />
    </button>
  );
}
