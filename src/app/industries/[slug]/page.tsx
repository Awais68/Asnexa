import type { Metadata } from "next";
import { socialMetadata } from "@/pf/lib/seo";
import { notFound } from "next/navigation";
import { industries } from "@/content/industries";
import { company } from "@/content/site";
import { photo } from "@/lib/photos";
import { GlassNav, MotionProvider, SiteFooter, SvgDefs } from "@/components/kit";
import { IndustryDetail } from "@/components/IndustryDetail";
import { HeroSection } from "@/components/archetypes";
import { industryHero } from "@/content/hero";
import type { HeroContent } from "@/components/archetypes/types";
import { serviceBySlug } from "@/content/services";
import { SERVICE_SLUG_REDIRECTS } from "@/pf/lib/service-redirects";
import { breadcrumbNode, graph, serviceNode } from "@/pf/lib/schema";
import { LdScript } from "@/pf/components/JsonLd";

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
  const desc = ind.seoDescription;
  return {
    // The layout's title template appends the brand.
    title: ind.metaTitle,
    description: desc,
    alternates: { canonical: `/industries/${ind.slug}` },
    ...socialMetadata(`/industries/${ind.slug}`, `${ind.metaTitle} | ${company.name}`, desc),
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
    // The H1 names the industry; the tagline leads the paragraph under it.
    titleLines: [ind.h1],
    lead: [ind.headline, ind.subhead ?? ind.useCase.description].filter(Boolean).join(" "),
    primary: { label: "Start a project", href: "/#start" },
    secondary: { label: "Explore capabilities", href: "#capabilities" },
    media: industryHero(ind.slug),
  };

  const path = `/industries/${ind.slug}`;
  const related = ind.services
    .map((slug) => serviceBySlug(SERVICE_SLUG_REDIRECTS[slug] ?? slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const jsonLd = graph(
    serviceNode({
      path,
      name: ind.h1,
      description: `${ind.useCase.title}: ${ind.useCase.description}`,
      serviceType: related.map((s) => s.name).join(", ") || "Applied AI",
      audience: `${ind.name} businesses`,
      extra: {
        category: ind.name,
        ...(related.length
          ? {
              isRelatedTo: related.map((s) => ({
                "@type": "Service",
                name: s.name,
                url: `${company.siteUrl}/services/${s.slug}`,
              })),
            }
          : {}),
      },
    }),
    breadcrumbNode([
      ["Home", "/"],
      ["Industries", "/#industries"],
      [ind.name, path],
    ])
  );

  return (
    <>
      <LdScript data={jsonLd} />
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
