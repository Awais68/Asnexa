import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Clock, User, CalendarDays } from "lucide-react";
import { buildPageMetadata } from "@/pf/lib/seo";
import { LdScript } from "@/pf/components/JsonLd";
import {
  graph,
  breadcrumbNode,
  ORG_ID,
  ORG_NAME,
  ORG_LOGO,
  PERSON_ID,
} from "@/pf/lib/schema";
import { absoluteUrl } from "@/pf/lib/site-url";
import { company } from "@/content/site";
import { articles } from "@/content/pages/insights";
import {
  GlassNav,
  SiteFooter,
  SvgDefs,
  MotionProvider,
  Section,
  GlassCard,
  KitImage,
  CTABand,
} from "@/components/kit";

function findArticle(slug: string) {
  return articles.find((a) => a.slug === slug) ?? null;
}

export function generateStaticParams() {
  return articles
    .filter((a) => a.status === "published")
    .map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article) return {};
  const path = `/insights/${slug}`;
  return buildPageMetadata({
    title: article.title,
    description: article.dek,
    path,
    type: "article",
    publishedTime: article.datePublished,
  });
}

function articleJsonLd(slug: string) {
  const article = findArticle(slug);
  if (!article) return null;
  const url = absoluteUrl(`/insights/${slug}`);
  return graph(
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: article.title,
      description: article.dek,
      url,
      datePublished: article.datePublished ?? undefined,
      dateModified: article.dateModified ?? article.datePublished ?? undefined,
      author: {
        "@type": "Person",
        "@id": PERSON_ID,
        name: article.author ?? "Awais Niaz",
        url: absoluteUrl("/about"),
      },
      publisher: {
        "@type": "Organization",
        "@id": ORG_ID,
        name: ORG_NAME,
        logo: { "@type": "ImageObject", url: ORG_LOGO },
      },
      isPartOf: { "@id": `${absoluteUrl("/")}#website` },
      inLanguage: "en",
    },
    breadcrumbNode([
      ["Home", "/"],
      ["Insights", "/insights"],
      [article.title, `/insights/${slug}`],
    ]),
  );
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article || article.status !== "published") notFound();

  const jsonLd = articleJsonLd(slug);

  return (
    <>
      {jsonLd && <LdScript data={jsonLd} />}
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="theme-root min-h-dvh">
        <SvgDefs />
        <GlassNav />
        <MotionProvider>
          <main id="main" tabIndex={-1} className="outline-none">
            {/* Breadcrumb */}
            <div className="shell pt-[calc(var(--header-h)+2rem)]">
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
                  <li>
                    <Link href="/" className="hover:text-text">
                      Home
                    </Link>
                  </li>
                  <li aria-hidden="true">
                    <ChevronRight className="size-3.5" />
                  </li>
                  <li>
                    <Link href="/insights" className="hover:text-text">
                      Insights
                    </Link>
                  </li>
                  <li aria-hidden="true">
                    <ChevronRight className="size-3.5" />
                  </li>
                  <li aria-current="page" className="text-text">
                    {article.title}
                  </li>
                </ol>
              </nav>
            </div>

            {/* Article header */}
            <Section labelledBy="article-title">
              <div className="shell-narrow mx-auto">
                <span className="rounded-full border border-line-strong px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-accent">
                  {article.topic}
                </span>
                <h1
                  id="article-title"
                  className="mt-6 font-display text-d1 font-medium leading-[1.08] tracking-[-0.02em] text-balance text-text"
                >
                  {article.title}
                </h1>
                <p className="mt-6 text-xl leading-relaxed text-muted">
                  {article.dek}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-muted">
                  {article.author && (
                    <span className="inline-flex items-center gap-2">
                      <User aria-hidden="true" className="size-4" />
                      <Link
                        href="/about"
                        className="font-medium text-text hover:text-accent"
                      >
                        {article.author}
                      </Link>
                    </span>
                  )}
                  {article.datePublished && (
                    <span className="inline-flex items-center gap-2">
                      <CalendarDays aria-hidden="true" className="size-4" />
                      <time dateTime={article.datePublished}>
                        {new Date(article.datePublished).toLocaleDateString(
                          "en-US",
                          { year: "numeric", month: "long", day: "numeric" },
                        )}
                      </time>
                    </span>
                  )}
                  <span className="inline-flex items-center gap-2">
                    <Clock aria-hidden="true" className="size-4" />
                    {article.minutes} min read
                  </span>
                </div>
              </div>
            </Section>

            {/* Article image */}
            {article.image && (
              <Section tight>
                <div className="shell-narrow mx-auto">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                    <KitImage
                      fill
                      slot={article.image}
                      sizes="(min-width: 768px) 720px, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </Section>
            )}

            {/* Table of contents */}
            {article.sections && article.sections.length > 0 && (
              <Section tight>
                <div className="shell-narrow mx-auto">
                  <GlassCard>
                    <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-accent">
                      In this article
                    </p>
                    <ol className="mt-4 list-inside list-decimal space-y-2 text-muted">
                      {article.sections.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ol>
                  </GlassCard>
                </div>
              </Section>
            )}

            {/* Article body */}
            <Section>
              <div className="shell-narrow prose mx-auto">
                {article.body === "TODO: article body" ? (
                  <GlassCard padding="lg">
                    <p className="text-center text-muted">
                      This article is in draft and has not been published yet.
                      Check back soon.
                    </p>
                  </GlassCard>
                ) : (
                  <div
                    className="text-lg leading-relaxed text-muted"
                    dangerouslySetInnerHTML={{
                      __html: article.body ?? "",
                    }}
                  />
                )}
              </div>
            </Section>

            {/* Related service */}
            {article.relatedService && (
              <Section tone="raised" tight>
                <div className="shell-narrow mx-auto text-center">
                  <p className="text-sm text-muted">Related service</p>
                  <Link
                    href={article.relatedService.href}
                    className="mt-2 inline-flex items-center gap-2 text-lg font-semibold text-accent hover:underline"
                  >
                    {article.relatedService.label}
                    <ChevronRight
                      aria-hidden="true"
                      className="size-4"
                    />
                  </Link>
                </div>
              </Section>
            )}

            <CTABand
              id="article-cta"
              title="Have a Question About"
              accent="This Topic?"
              body="Most of these pieces started as an answer to a question on a call. If you have the question now, skip the queue and send it to us."
              primary={{
                label: "Start a conversation",
                href: "/contact",
              }}
              secondary={{
                label: "More insights",
                href: "/insights",
              }}
            />
          </main>
        </MotionProvider>
        <SiteFooter />
      </div>
    </>
  );
}
