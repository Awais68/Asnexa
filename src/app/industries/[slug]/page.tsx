import type { Metadata } from "next";
import { socialMetadata } from "@/pf/lib/seo";
import { notFound, permanentRedirect } from "next/navigation";
import { industries } from "@/content/industries";
import { company } from "@/content/site";
import { FaqJsonLd, GlassNav, MotionProvider, SiteFooter, SvgDefs } from "@/components/kit";
import { IndustryTemplate } from "@/components/industry/IndustryTemplate";
import { industryPage } from "@/content/industry-pages";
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

/** Verticals with their own static route (src/app/industries/<slug>/page.tsx). */
const BESPOKE = new Set(["finance", "healthcare", "transportation", "real-estate", "retail", "legal", "insurance", "education"]);

export function generateStaticParams() {
  const base = industries.filter((i) => !BESPOKE.has(i.slug)).map((i) => ({ slug: i.slug }));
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
  // An alias of a bespoke vertical (e.g. financial-services) goes to its page.
  if (BESPOKE.has(ind.slug)) permanentRedirect(`/industries/${ind.slug}`);
  const page = industryPage(ind.slug);
  if (!page) notFound();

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
      <FaqJsonLd items={page.faqs} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className={`theme-root vertical-${ind.slug} min-h-dvh`}>
        <SvgDefs />
        <GlassNav />
        <MotionProvider>
          <main id="main" tabIndex={-1} className="outline-none">
            <IndustryTemplate industry={ind} page={page} />
          </main>
        </MotionProvider>
        <SiteFooter />
      </div>
    </>
  );
}
