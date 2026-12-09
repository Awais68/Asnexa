import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { buildPageMetadata } from "@/pf/lib/seo";
import { Reveal } from "@/pf/components/reveal";
import { GradientText } from "@/pf/components/gradient-text";
import { BlogMarquee } from "@/pf/components/sections/blog-marquee";
import { Medium } from "@/pf/lib/brand-icons";
import { externalPosts, MEDIUM_URL } from "@/pf/data/blog-external";
import { CtaBand } from "@/pf/components/cta-band";
import { breadcrumbNode, collectionPageNode, graph } from "@/pf/lib/schema";
import { LdScript } from "@/pf/components/JsonLd";

const description =
  "Articles from AsNexa Technologies on AI agents, workflow automation, n8n, Next.js SaaS, and shipping autonomous systems to production. Published on Medium.";

export const metadata: Metadata = buildPageMetadata({
  title: "Blog: Notes on Building AI Agents",
  description,
  path: "/blog",
});

// The posts live on Medium, so the list items point there.
const jsonLd = graph(
  collectionPageNode({
    path: "/blog",
    name: "Blog | AsNexa Technologies",
    description,
    items: externalPosts.map((p) => ({ name: p.title, url: p.href })),
  }),
  breadcrumbNode([
    ["Home", "/"],
    ["Blog", "/blog"],
  ])
);

/**
 * The articles live on Medium, so this page is an index rather than a reader:
 * the running row up top, then the same posts as a static list for anyone who
 * wants to scan them without waiting for the marquee to come round.
 *
 * The in-repo `blogPosts` draft set stays behind `BLOG_ENABLED` in
 * data/site.ts and is not shown here — nothing on this page is a post that
 * does not exist.
 */
export default function BlogPage() {
  return (
    <>
      <LdScript data={jsonLd} />
      <section className="bg-dot-grid relative overflow-hidden pt-36 pb-14">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--color-accent)]/10 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
              From the blog
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Notes from <GradientText>production</GradientText>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-xl text-[var(--color-text-muted)]">
              What we learn building agents, automations and the systems around
              them. Written up on Medium so it is easy to share.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <a
              href={MEDIUM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-11 items-center gap-2 border border-[var(--color-border)] bg-[var(--color-surface)] px-5 font-mono text-xs uppercase tracking-wider text-[var(--color-text)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              <Medium className="h-4 w-4" />
              Follow on Medium
            </a>
          </Reveal>
        </div>
      </section>

      <BlogMarquee />

      {/* Static list: the marquee is the flourish, this is the index. */}
      <section className="border-t border-[var(--color-border)] py-20 lg:py-24">
        <div className="mx-auto max-w-[1100px] px-6 sm:px-8 lg:px-12">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-text-faint)]">
            All articles · {String(externalPosts.length).padStart(2, "0")}
          </h2>
          <div aria-hidden="true" className="pf-diag-rule mt-5" />

          <ul className="mt-9 flex flex-col gap-5">
            {externalPosts.map((post) => (
              <li key={post.href}>
                <a
                  href={post.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative isolate flex flex-col gap-6 border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-colors duration-300 hover:border-[var(--color-accent)]/50 sm:flex-row sm:items-center"
                >
                  <span aria-hidden="true" className="pf-wedge" />
                  {post.image && (
                    <div className="relative aspect-16/10 w-full shrink-0 overflow-hidden sm:aspect-square sm:w-32">
                      <Image
                        src={post.image}
                        alt=""
                        fill
                        sizes="128px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="relative min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {post.categories.map((cat) => (
                        <span
                          key={cat}
                          className="border border-[var(--color-border)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-faint)]"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                    <h3 className="mt-3 font-display text-lg font-semibold leading-snug transition-colors group-hover:text-[var(--color-accent)] sm:text-xl">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                      {post.excerpt}
                    </p>
                  </div>
                  <span className="relative inline-flex shrink-0 items-center gap-1.5 self-start font-mono text-[11px] uppercase tracking-wider text-[var(--color-accent)] sm:self-center">
                    {post.date ?? "Medium"}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
