import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { industries } from "@/content/industries";
import { company } from "@/content/site";
import { photo } from "@/lib/photos";
import { IndustryWelcome } from "@/components/IndustryWelcome";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const ind = industries.find((i) => i.slug === slug);
  if (!ind) return {};
  return {
    title: `${ind.name} | ${company.name}`,
    description: `${ind.useCase.title}: ${ind.useCase.description}`,
    alternates: company.siteUrl ? { canonical: `/industries/${ind.slug}` } : undefined,
  };
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const ind = industries.find((i) => i.slug === slug);
  if (!ind) notFound();
  const p = photo(`industry-${ind.slug}`);
  return <IndustryWelcome name={ind.name} photo={p ?? null} />;
}
