"use client";

import { useMemo, useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { LayoutMotion } from "@/pf/components/motion/layout-motion";
import { ArrowUpRight } from "lucide-react";
import {
  blogPosts,
  blogCategories,
  blogCategoryCount,
  type BlogPost,
} from "@/pf/data/site";
import { cn } from "@/pf/lib/utils";

// A gradient placeholder tile stands in until real `image` paths are added.
function PostImage({ post, className }: { post: BlogPost; className?: string }) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[var(--color-accent)]/20 via-[var(--color-surface)] to-[var(--color-accent-2)]/15",
        className
      )}
    >
      <span className="px-6 text-center font-display text-sm font-medium text-[var(--color-text-faint)]">
        {post.categories[0]}
      </span>
    </div>
  );
}

export function BlogArchive() {
  const [active, setActive] = useState("All");

  const featured = blogPosts[0];
  const rest = useMemo(() => blogPosts.slice(1), []);

  const filtered = useMemo(
    () =>
      active === "All"
        ? rest
        : rest.filter((p) => p.categories.includes(active)),
    [active, rest]
  );

  return (
    <LayoutMotion>
      <section className="pb-24">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-8 lg:px-10">
          {/* Featured "Latest" post */}
          <m.a
            href={featured.href}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] lg:grid-cols-2"
          >
            <PostImage post={featured} className="min-h-[220px] lg:min-h-[320px]" />
            <div className="flex flex-col justify-center gap-4 p-8 lg:p-10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[var(--color-accent-fill)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--color-on-accent)]">
                  Latest
                </span>
                {featured.categories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full bg-[var(--color-accent-soft)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--color-accent)]"
                  >
                    {cat}
                  </span>
                ))}
              </div>
              <h2 className="break-words font-display text-2xl font-semibold leading-tight group-hover:text-[var(--color-accent)] sm:text-3xl">
                {featured.title}
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed">
                {featured.excerpt}
              </p>
              <p className="mt-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--color-text-faint)]">
                {featured.author} • {featured.date}
                <span className="inline-flex items-center gap-1 text-[var(--color-accent)]">
                  Read <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </p>
            </div>
          </m.a>

          {/* Category filter pills with live counts */}
          <div className="mt-14 flex flex-wrap gap-2">
            {blogCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={cn(
                  "flex min-h-11 items-center rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors",
                  active === cat
                    ? "border-[var(--color-accent)] bg-[var(--color-accent-fill)] text-[var(--color-on-accent)]"
                    : "border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                )}
              >
                {cat} ({blogCategoryCount(cat)})
              </button>
            ))}
          </div>

          {/* Filterable grid */}
          <m.div
            layout
            className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((post) => (
                <m.a
                  key={post.title}
                  href={post.href}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] transition-colors hover:border-[var(--color-accent)]/50"
                >
                  <div className="relative">
                    <PostImage post={post} className="aspect-video" />
                    <span className="absolute left-3 top-3 rounded-full bg-[var(--color-bg)]/85 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--color-accent)] backdrop-blur">
                      {post.categories[0]}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-lg font-semibold leading-snug group-hover:text-[var(--color-accent)]">
                      {post.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--color-text-muted)] line-clamp-2">
                      {post.excerpt}
                    </p>
                    <p className="mt-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-faint)]">
                      {post.author} • {post.date}
                      <span className="inline-flex items-center gap-1 text-[var(--color-accent)]">
                        Read <ArrowUpRight className="h-3 w-3" />
                      </span>
                    </p>
                  </div>
                </m.a>
              ))}
            </AnimatePresence>
          </m.div>
        </div>
      </section>
    </LayoutMotion>
  );
}
