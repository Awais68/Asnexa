"use client";

import { useEffect } from "react";
import { trackEvent } from "@/pf/lib/track";

export function OutboundLinkTracker() {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const anchor = target?.closest?.("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || !/^https?:\/\//i.test(href)) return;
      if (href.startsWith(window.location.origin)) return;
      trackEvent("outbound_click", {
        link_url: href,
        link_text: (anchor.textContent ?? "").trim().slice(0, 100),
      });
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  return null;
}
