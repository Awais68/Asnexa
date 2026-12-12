import type { Metadata } from "next";
import { buildPageMetadata } from "@/pf/lib/seo";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "Privacy Policy",
    description: "AsNexa Technologies privacy policy.",
    path: "/privacy",
  }),
  robots: { index: false, follow: false },
};

export default function PrivacyPage() {
  return (
    <main id="main" className="mx-auto max-w-3xl px-6 py-24 sm:px-8">
      <h1 className="font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
        Privacy Policy
      </h1>
      {/* TODO: Add real privacy policy text — do not write legal text yourself */}
      <p className="mt-6 text-muted">
        This page is a placeholder. A privacy policy drafted by qualified counsel will be published here.
      </p>
    </main>
  );
}
