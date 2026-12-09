import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PfShell } from "@/pf/components/pf-shell";
import {
  PfServiceDetail,
  pfServiceMeta,
  pfServiceSlugs,
} from "./PfServiceDetail";
import {
  AsnexaServiceDetail,
  asnexaServiceMeta,
  asnexaServiceSlugs,
} from "./AsnexaServiceDetail";

/**
 * One dynamic service route over two catalogues.
 *
 * The site carries two sets of service pages, written at different times
 * against different design systems:
 *
 *   - the portfolio set (src/pf/data/site.ts), on the near-black violet deck
 *   - the Asnexa set (src/content/services.ts), on the light lavender deck
 *
 * Next.js allows exactly one `[slug]` at a path, so they cannot each own a
 * route. Merging them here is what keeps both reachable — dropping either
 * would silently 404 pages that have real copy behind them.
 *
 * The slug sets are disjoint (verified below), and the portfolio set is
 * checked first. Chrome differs by catalogue: portfolio pages need <PfShell>
 * for the nav, footer and the `data-pf` token scope, while Asnexa pages render
 * their own Header and Footer and must not be wrapped.
 *
 * The bespoke routes — /services/enterprise-ai, /services/ai-voice-agents, /services/rag-chatbots,
 * /services/ai-agent-development, /services/generative-ai-development — are
 * real files and take precedence over this one. Each catalogue's slug list
 * already excludes its own.
 */

/** A slug in both catalogues would make the resolution order load-bearing. */
const OVERLAP = pfServiceSlugs.filter((s) => asnexaServiceSlugs.includes(s));
if (process.env.NODE_ENV !== "production" && OVERLAP.length > 0) {
  console.warn(
    `[services/[slug]] Slug in both catalogues: ${OVERLAP.join(", ")}. ` +
      "The portfolio page wins. Rename one, or make the precedence explicit."
  );
}

function catalogueFor(slug: string): "pf" | "asnexa" | null {
  if (pfServiceSlugs.includes(slug)) return "pf";
  if (asnexaServiceSlugs.includes(slug)) return "asnexa";
  return null;
}

export function generateStaticParams() {
  return [...pfServiceSlugs, ...asnexaServiceSlugs].map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  switch (catalogueFor(slug)) {
    case "pf":
      return pfServiceMeta(slug) ?? {};
    case "asnexa":
      return asnexaServiceMeta(slug) ?? {};
    default:
      return { title: "Service Not Found", robots: { index: false } };
  }
}

export default async function ServiceRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  switch (catalogueFor(slug)) {
    case "pf":
      return (
        <PfShell>
          <PfServiceDetail slug={slug} />
        </PfShell>
      );
    case "asnexa":
      return <AsnexaServiceDetail slug={slug} />;
    default:
      notFound();
  }
}
