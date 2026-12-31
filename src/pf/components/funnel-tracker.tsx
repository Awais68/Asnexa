"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackBookingClick, trackCtaClick, trackEvent, trackPageView } from "@/pf/lib/analytics";
import { attributionEventParams } from "@/pf/lib/attribution";

/**
 * The site-wide conversion funnel: one `page_view` per path per session, plus
 * a single delegated click listener that classifies calls to action without
 * any component having to know analytics exists.
 *
 * Classified from the DOM, so it adds no markup and no visual change:
 *  - `[data-cta="id"]`       → `cta_click` with that stable id
 *  - `mailto:` / `tel:` links → `cta_click` typed `email` / `phone`
 *  - the configured booking link → `booking_click` with this session's UTM
 *  - any other off-site link  → `outbound_click` (query string stripped)
 *
 * Mounts from SiteWidgets on every public route; `/admin` never gets it.
 */
const BOOKING_URL = (process.env.NEXT_PUBLIC_BOOKING_URL || "").trim();

function closest(element: EventTarget | null, selector: string): Element | null {
  const node = element as Element | null;
  if (!node || typeof node.closest !== "function") return null;
  return node.closest(selector);
}

function ctaId(element: Element | null, fallback: string): string {
  return element?.getAttribute("data-cta")?.trim() || fallback;
}

function handleClick(event: MouseEvent) {
  const path = window.location.pathname;
  const anchor = closest(event.target, "a");
  const ctaHost = closest(event.target, "[data-cta]");

  if (anchor) {
    const href = anchor.getAttribute("href") ?? "";

    if (href.startsWith("mailto:")) {
      trackCtaClick({ id: ctaId(ctaHost, "email-link"), type: "email", path });
      return;
    }
    if (href.startsWith("tel:")) {
      trackCtaClick({ id: ctaId(ctaHost, "phone-link"), type: "phone", path });
      return;
    }
    if (BOOKING_URL && href.startsWith(BOOKING_URL)) {
      trackBookingClick({
        source: ctaId(ctaHost, "booking-link"),
        path,
        attribution: attributionEventParams(),
      });
      return;
    }
    if (/^https?:\/\//i.test(href) && !href.startsWith(window.location.origin)) {
      // Query strings can carry identifiers; the scrubber strips them anyway.
      trackEvent("outbound_click", {
        link_url: href,
        link_text: (anchor.textContent ?? "").trim().slice(0, 100),
      });
      return;
    }
    if (ctaHost) {
      trackCtaClick({ id: ctaId(ctaHost, "link"), type: "link", path });
    }
    return;
  }

  if (ctaHost) {
    trackCtaClick({ id: ctaId(ctaHost, "button"), type: "button", path });
  }
}

export function FunnelTracker() {
  const pathname = usePathname();

  useEffect(() => {
    trackPageView(pathname ?? "/");
  }, [pathname]);

  useEffect(() => {
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
