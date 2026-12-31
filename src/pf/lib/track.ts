/**
 * Event-tracking entry point used across the site.
 *
 * Phase 9 moved the implementation into `@/pf/lib/analytics`, which owns the
 * event allowlist, the privacy scrub, deduplication and the first-party queue.
 * This module keeps the original `trackEvent(name, params)` signature so
 * existing callers and docs stay valid.
 */
export {
  trackEvent,
  trackPageView,
  trackCtaClick,
  trackFormStart,
  trackFormSubmit,
  trackFormSuccess,
  trackBookingClick,
  isTrackingAllowed,
  getRecentEvents,
  getSessionId,
} from "@/pf/lib/analytics";

export type { AnalyticsEvent, AnalyticsParams } from "@/pf/lib/analytics";
