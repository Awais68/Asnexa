import type { Metadata } from "next";
import { buildPageMetadata } from "@/pf/lib/seo";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "Terms of Service",
    description: "AsNexa Technologies terms of service.",
    path: "/terms",
  }),
  robots: { index: false, follow: false },
};

export default function TermsPage() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <main id="main" tabIndex={-1} className="mx-auto max-w-3xl px-6 py-24 outline-none sm:px-8">
      <h1 className="font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
        Terms of Service
      </h1>
      {/* TODO: Add real terms of service text — do not write legal text yourself */}
      <p className="mt-6 text-muted">
        This page is a placeholder. Terms of service drafted by qualified counsel will be published here.
      </p>
      </main>
    </>
  );
}
