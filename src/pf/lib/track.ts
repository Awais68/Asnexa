const ENABLED =
  typeof window !== "undefined" &&
  process.env.NODE_ENV === "production" &&
  Boolean(process.env.NEXT_PUBLIC_GA_ID);

export function trackEvent(
  name: string,
  params?: Record<string, string | number | boolean | undefined>,
) {
  if (!ENABLED) return;
  window.dataLayer?.push(["event", name, params]);
}

declare global {
  interface Window {
    /** Pushed to by @next/third-parties' GoogleAnalytics tag. */
    dataLayer?: unknown[];
  }
}
