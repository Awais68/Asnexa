import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { AnswerFirst, Faq, FaqJsonLd } from "@/components/kit";
import { technicalGuides } from "@/content/pages/technical-guides";
import { buildPageMetadata } from "@/pf/lib/seo";
import { SITE_URL } from "@/pf/lib/site-url";
import { serializeJsonLd } from "@/pf/lib/json-ld";

export const dynamicParams = false;

export function generateStaticParams() {
  return technicalGuides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const guide = technicalGuides.find((item) => item.slug === slug);
  if (!guide) return { title: "Guide Not Found", robots: { index: false } };

  return buildPageMetadata({
    title: guide.metaTitle,
    description: guide.description,
    path: `/insights/${guide.slug}`,
    type: "article",
  });
}

export default async function TechnicalGuidePage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const guide = technicalGuides.find((item) => item.slug === slug);
  if (!guide) notFound();

  const path = `/insights/${guide.slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${SITE_URL}${path}#article`,
    headline: guide.title,
    description: guide.description,
    inLanguage: "en",
    url: `${SITE_URL}${path}`,
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}${path}` },
  };

  return (
    <main id="main" tabIndex={-1}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleSchema) }}
      />
      <FaqJsonLd items={guide.faqs} />
      <section className="relative overflow-hidden pt-36 pb-20">
        <div className="bg-dot-grid absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-3xl px-6">
          <Link
            href="/insights"
            className="mb-8 inline-flex min-h-11 items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-accent)]"
          >
            <span aria-hidden="true">←</span>
            Back to Insights
          </Link>
          <p className="mb-4">
            <span className="rounded-full bg-[var(--color-accent)]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--color-accent)]">
              {guide.topic}
            </span>
          </p>
          <h1 className="break-words font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            {guide.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[var(--color-text-muted)]">{guide.description}</p>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-3xl px-6">
          <article className="prose prose-invert prose-zinc max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-[var(--color-accent)] prose-code:font-mono prose-code:text-sm prose-pre:border prose-pre:border-[var(--color-border)] prose-pre:bg-zinc-900/50 prose-pre:overflow-x-auto prose-hr:border-[var(--color-border)]">
            <AnswerFirst {...guide.answerFirst} />
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{guide.content}</ReactMarkdown>
          </article>
        </div>
      </section>

      <Faq id={`${guide.slug}-faq`} items={guide.faqs} title="Frequently Asked Questions" />
    </main>
  );
}
