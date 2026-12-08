import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Medium } from "@/pf/lib/brand-icons";
import {
  externalPosts,
  MEDIUM_URL,
  padRow,
  type ExternalPost,
} from "@/pf/data/blog-external";
import { SectionHeading } from "@/pf/components/section-heading";

/**
 * The articles, as one continuously running row.
 *
 * A marquee has to loop seamlessly, which means the track must contain the
 * list at least twice — it translates by -50% and restarts on a card that
 * looks identical to the one it left. The second copy is `aria-hidden`, so
 * screen readers and the tab order see each article exactly once.
 *
 * Short lists get padded up to a minimum card count first (`padRow`, which
 * also hands the padded copies their own artwork so the row is not one picture
 * repeated). With a single article, a two-copy track is barely wider than the
 * viewport and the "movement" would just be one card sliding off the screen.
 */
const MIN_CARDS = 4;

function Card({ post, duplicate }: { post: ExternalPost; duplicate?: boolean }) {
  // A repeated card carries no heading, so each article is one h3 on the page.
  const Title = duplicate ? "p" : "h3";
  return (
    <a
      aria-hidden={duplicate || undefined}
      href={post.href}
      target="_blank"
      rel="noopener noreferrer"
      // The duplicate half is decoration: it must not be focusable, or tab
      // would walk the same article twice.
      tabIndex={duplicate ? -1 : undefined}
      className="group flex w-[20rem] shrink-0 flex-col overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/55 sm:w-[25rem]"
    >
      {post.image && (
        <div className="relative aspect-16/10 shrink-0 overflow-hidden">
          <Image
            src={post.image}
            alt=""
            fill
            sizes="400px"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[var(--color-surface)] via-transparent to-transparent"
          />
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 border border-white/15 bg-black/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/85 backdrop-blur-sm">
            <Medium className="h-3 w-3" />
            Medium
          </span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap gap-2">
          {post.categories.slice(0, 2).map((cat) => (
            <span
              key={cat}
              className="border border-[var(--color-border)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-faint)]"
            >
              {cat}
            </span>
          ))}
        </div>
        <Title className="mt-3 font-display text-lg font-semibold leading-snug transition-colors group-hover:text-[var(--color-accent)]">
          {post.title}
        </Title>
        <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-[var(--color-text-muted)]">
          {post.excerpt}
        </p>
        <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--color-accent)]">
          {/* No invented dates: see the note in data/blog-external.ts. */}
          {post.date ? `${post.date} · Read on Medium` : "Read on Medium"}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </a>
  );
}

export function BlogMarquee() {
  const row = padRow(externalPosts, MIN_CARDS);
  if (row.length === 0) return null;

  return (
    <section id="blog" className="overflow-hidden py-20 lg:py-24">
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <SectionHeading
          align="center"
          eyebrow="Writing"
          title="From the blog"
          gradientWord="blog"
          description="Field notes on agents, automation, and what actually holds up in production. Published on Medium."
        />
      </div>

      <div
        className="pf-blog-rail mt-12"
        style={{ ["--pf-blog-count" as string]: row.length }}
      >
        <div className="pf-blog-track">
          {row.map((post, i) => (
            // Past externalPosts.length the row is padRow filler: a repeat.
            <Card key={`a-${i}`} post={post} duplicate={i >= externalPosts.length} />
          ))}
          {/* Second copy: makes the -50% translate land on a matching card. */}
          <div className="flex gap-7" aria-hidden="true">
            {row.map((post, i) => (
              <Card key={`b-${i}`} post={post} duplicate />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 text-center">
        <a
          href={MEDIUM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--color-accent)] transition-colors hover:text-[var(--color-accent-hover)]"
        >
          <Medium className="h-4 w-4" />
          Every article on Medium
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
