"use client";

import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock, User } from "lucide-react";
import { blogPosts } from "@/pf/data/site";
import { SectionHeading } from "@/pf/components/section-heading";

const TEASER = blogPosts.slice(0, 3);

function readingTime(text?: string): string {
  if (!text) return "3 min";
  const words = text.split(/\s+/).length;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
}

export function BlogCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ dragFree: true, align: "start" });

  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center text-center">
          <SectionHeading
            align="center"
            eyebrow="From the blog"
            title="Latest articles"
            description="A couple of recent reads. See the full archive for everything."
            className="max-w-2xl"
          />
        </div>

        <div className="mt-10 overflow-hidden" ref={emblaRef}>
          <div className="flex gap-8">
            {TEASER.map((post) => (
              <a
                key={post.title}
                href={post.href}
                className="group w-[85%] shrink-0 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] transition-all duration-300 hover:border-[var(--color-accent)]/50 hover:shadow-[0_0_30px_-8px_var(--color-accent)] sm:w-[440px]"
              >
                {post.image && (
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="440px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-surface)] via-transparent to-transparent" />
                    <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                      {post.categories.slice(0, 2).map((cat) => (
                        <span
                          key={cat}
                          className="rounded-full bg-black/60 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-sm"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                <div className="p-7">
                  <h3 className="font-display text-xl font-semibold leading-snug group-hover:text-[var(--color-accent)]">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)] line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="mt-5 flex items-center gap-4 font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-faint)]">
                    <span className="flex items-center gap-1.5">
                      <User className="h-3 w-3" />
                      {post.author}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3 w-3" />
                      {readingTime(post.content)}
                    </span>
                    <span>{post.date}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex justify-center gap-2">
          <button
            onClick={() => emblaApi?.scrollPrev()}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            aria-label="Previous"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => emblaApi?.scrollNext()}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            aria-label="Next"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-flex min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--color-accent)] hover:text-[var(--color-accent-hover)]"
          >
            Read the full archive <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
