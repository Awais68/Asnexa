"use client";

import { usePathname } from "next/navigation";
import { MotionProvider } from "@/pf/components/motion-provider";
import { DeferredWidgets } from "@/pf/components/deferred-widgets";
import { FunnelTracker } from "@/pf/components/funnel-tracker";

/**
 * Floating chrome (AI assistant, WhatsApp launcher, scroll progress,
 * consultation modal) for every public route.
 *
 * Mounted once from the root layout so the assistant follows the visitor
 * across the Asnexa-themed pages and the ported portfolio pages alike. The
 * `data-pf-widgets` wrapper gives the widgets the portfolio tokens they were
 * built against (see pf.css) without switching on the portfolio page canvas.
 * The admin console gets none of it.
 */
export function SiteWidgets() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return (
    <div data-pf-widgets>
      {/* Conversion funnel: page views + delegated CTA clicks. Renders nothing. */}
      <FunnelTracker />
      <MotionProvider>
        <DeferredWidgets />
      </MotionProvider>
    </div>
  );
}
