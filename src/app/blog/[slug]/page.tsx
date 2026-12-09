import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, User } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { publishedBlogPosts as blogPosts } from "@/pf/data/site";
import { buildPageMetadata } from "@/pf/lib/seo";
import { Reveal } from "@/pf/components/reveal";
import { SITE_URL } from "@/pf/lib/site-url";
import { serializeJsonLd } from "@/pf/lib/json-ld";


const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function toIsoDate(display: string): string {
  const match = display.match(/([A-Z][a-z]{2})\s(\d{4})/);
  if (!match) return new Date().toISOString();
  const month = MONTHS.indexOf(match[1]) + 1;
  return `${match[2]}-${String(month).padStart(2, "0")}-01T00:00:00Z`;
}

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.href.replace("/blog/", ""),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.href === `/blog/${slug}`);
  if (!post) return { title: "Post Not Found", robots: { index: false } };
  return buildPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${slug}`,
    type: "article",
    ...(post.image ? { ogImage: post.image } : {}),
    publishedTime: toIsoDate(post.date),
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.href === `/blog/${slug}`);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${SITE_URL}/blog/${slug}#article`,
    headline: post.title,
    description: post.excerpt,
    datePublished: toIsoDate(post.date),
    inLanguage: "en",
    ...(post.image ? { image: post.image } : {}),
    url: `${SITE_URL}/blog/${slug}`,
    author: { "@id": `${SITE_URL}/#person`, name: "Awais Niaz" },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <section className="relative overflow-hidden pt-36 pb-20">
        {post.image && (
          <div className="absolute inset-0">
            <Image
              src={post.image}
              alt=""
              fill
              className="object-cover opacity-20"
              sizes="100vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-bg)] via-[var(--color-bg)]/80 to-[var(--color-bg)]" />
          </div>
        )}
        <div className="bg-dot-grid absolute inset-0 opacity-40" />

        <div className="relative mx-auto max-w-3xl px-6">
          <Reveal>
            <Link
              href="/blog"
              className="mb-8 inline-flex min-h-11 items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-accent)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Blog
            </Link>
          </Reveal>

          <Reveal>
            <div className="mb-4 flex flex-wrap gap-2">
              {post.categories.map((cat) => (
                <span
                  key={cat}
                  className="rounded-full bg-[var(--color-accent)]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--color-accent)]"
                >
                  {cat}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="break-words font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-4 flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-wider text-[var(--color-text-faint)]">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                {post.date}
              </span>
              <span className="flex items-center gap-1.5">
                <User className="h-3.5 w-3.5" />
                {post.author}
              </span>
            </div>
          </Reveal>

          {post.image && (
            <Reveal delay={0.15}>
              <div className="relative mt-10 aspect-video overflow-hidden rounded-2xl border border-[var(--color-border)]">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 768px"
                />
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section className="pb-28">
        <div className="mx-auto max-w-3xl px-6">
          <Reveal>
            <article className="prose prose-invert prose-zinc max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-[var(--color-accent)] prose-code:font-mono prose-code:text-sm prose-pre:border prose-pre:border-[var(--color-border)] prose-pre:bg-zinc-900/50 prose-pre:overflow-x-auto prose-hr:border-[var(--color-border)]">
              {post.content ? (
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {post.content}
                </ReactMarkdown>
              ) : (
                <p className="text-[var(--color-text-muted)]">
                  Full content coming soon.
                </p>
              )}
            </article>
          </Reveal>
        </div>
      </section>
    </>
  );
}
