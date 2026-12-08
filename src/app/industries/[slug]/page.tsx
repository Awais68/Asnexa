import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { industries } from "@/content/industries";
import { company } from "@/content/site";
import { photo } from "@/lib/photos";
import { GlassNav, MotionProvider, SiteFooter, SvgDefs } from "@/components/kit";
import { IndustryDetail } from "@/components/IndustryDetail";
import { HeroSection } from "@/components/archetypes";
import { industryHero } from "@/content/hero";
import type { HeroContent } from "@/components/archetypes/types";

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
    // The layout's title template appends the brand.
    title: ind.name,
    description: desc,
    alternates: { canonical: `/industries/${ind.slug}` },
    openGraph: {
      url: `/industries/${ind.slug}`,
      title: `${ind.name} | ${company.name}`,
      description: desc,
    },
  };
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const ind = resolveIndustry(slug);
  if (!ind) notFound();
  const p = photo(`industry-${ind.slug}`) ?? photo(`industry-${slug}`);

  /* The vertical's own copy, handed to the shared hero system. The crop comes
     from the industry's position in the list, so neighbouring verticals never
     show the same silhouette. */
  const hero: HeroContent = {
    eyebrow: `Industry / ${ind.name}`,
    titleLines: [ind.headline ?? ind.useCase.title],
    lead: ind.subhead ?? ind.useCase.description,
    primary: { label: "Start a project", href: "/#start" },
    secondary: { label: "Explore capabilities", href: "#capabilities" },
    media: industryHero(ind.slug),
  };

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="theme-root min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionProvider>
          <main id="main" tabIndex={-1} className="outline-none">
            <div className="theme-dark bg-[#0d1020] text-white">
              <HeroSection hero={hero} headingId="industry-hero-title" />
              <IndustryDetail industry={ind} photo={p ?? null} />
            </div>
          </main>
        </MotionProvider>
        <SiteFooter />
      </div>
    </>
  );
}
