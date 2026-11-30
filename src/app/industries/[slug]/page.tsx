import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { industries } from "@/content/industries";
import { company } from "@/content/site";
import { photo } from "@/lib/photos";
import { IndustryDetail } from "@/components/IndustryDetail";

const aliases: Record<string, string> = {
  "financial-services": "finance",
  "transportation-logistics": "transportation",
  "retail-ecommerce": "retail",
};

function resolveIndustry(slug: string) {
  const real = aliases[slug] ?? slug;
  return industries.find((i) => i.slug === real);
}

export function generateStaticParams() {
  const base = industries.map((i) => ({ slug: i.slug }));
  const extra = Object.keys(aliases).map((slug) => ({ slug }));
  return [...base, ...extra];
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const ind = resolveIndustry(slug);
  if (!ind) return {};
  const desc = ind.headline ?? `${ind.useCase.title}: ${ind.useCase.description}`;
  return {
    title: `${ind.name} | ${company.name}`,
    description: desc,
    alternates: company.siteUrl ? { canonical: `/industries/${ind.slug}` } : undefined,
  };
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const ind = resolveIndustry(slug);
  if (!ind) notFound();
  const p = photo(`industry-${ind.slug}`) ?? photo(`industry-${slug}`);
  return <IndustryDetail industry={ind} photo={p ?? null} />;
}
