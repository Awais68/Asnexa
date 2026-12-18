import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Section, SectionHeader } from "@/components/kit";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { externalPosts, MEDIUM_URL, padRow } from "@/pf/data/blog-external";

/**
 * The Medium articles, as a running row on the home page.
 *
 * Uses the kit's own `.marquee` / `.marquee__track` classes rather than the
 * portfolio's `.pf-blog-track`, for one reason: this site gates decorative
 * motion behind `html[data-motion]` and offers a visible toggle in the footer.
 * Borrowing the house classes means this row obeys that switch like every
 * other marquee here, instead of being the one thing that moves when a
 * visitor has asked the site to hold still.
 *
 * The consequence is that the row is static until motion is switched on. To
 * make it run unconditionally, give the track its own animation instead of
 * `.marquee__track` — `.pf-blog-track` in pf.css is exactly that, and is what
 * the /blog and /services rows use.
 *
 * The list is duplicated once and translated -50% for a seamless loop; the
 * copy is `aria-hidden` and non-focusable so each article is announced once.
 */
const MIN_CARDS = 4;

export function Writing() {
  // padRow does the repeating, and gives the filler cards their own artwork
  // so a short list is not the same picture four times — see blog-external.ts.
  const posts = padRow(externalPosts, MIN_CARDS);
  if (posts.length === 0) return null;
  const items = [...posts, ...posts];

  return (
    <Section id="writing" labelledBy="writing-h" bleed>
      <div className="shell">
        <SectionHeader
          id="writing-h"
          eyebrow="Writing"
          title="Notes From Production"
          intro="What we learn building agents and automations, written up on Medium. The row pauses when you hover it."
        />
      </div>

      <div className="marquee mt-12 [mask-image:linear-gradient(to_right,transparent,#000_5rem,#000_calc(100%-5rem),transparent)]">
        <ul className="marquee__track gap-6 pr-6" aria-label="Articles on Medium">
          {items.map((post, i) => {
            // Only the real articles count: padded fillers (padRow) and the
            // loop copy repeat one of them, so they are hidden from assistive
            // tech, kept out of the tab order, and carry no heading — search
            // engines and screen readers see each article exactly once.
            const duplicate = i >= externalPosts.length;
            const Title = duplicate ? "p" : "h3";
            return (
              <li key={`${post.href}-${i}`} aria-hidden={duplicate || undefined}>
                <a
                  href={post.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={duplicate ? -1 : undefined}
                  className="group flex h-full w-[20rem] flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-panel transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-accent/50 sm:w-[24rem]"
                >
                  {post.image && (
                    <div className="relative aspect-16/10 shrink-0 overflow-hidden">
                      <Image
                        src={post.image}
                        alt=""
                        fill
                        sizes="384px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-wider text-white/85 backdrop-blur-sm">
                        <SocialIcon id="medium" className="size-3" />
                        Medium
                      </span>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap gap-2">
                      {post.categories.slice(0, 2).map((cat) => (
                        <span
                          key={cat}
                          className="rounded-full border border-line px-2 py-0.5 font-mono text-[0.625rem] uppercase tracking-wider text-faint"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                    <Title className="mt-3 font-display text-lg font-semibold leading-snug text-text transition-colors group-hover:text-accent">
                      {post.title}
                    </Title>
                    <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">
                      {post.excerpt}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[0.6875rem] uppercase tracking-wider text-accent">
                      {/* No invented dates — see data/blog-external.ts. */}
                      {post.date ? `${post.date} · Read on Medium` : "Read on Medium"}
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </span>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="shell mt-12 text-center">
        <a
          href={MEDIUM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent hover:text-accent-2-text"
        >
          <SocialIcon id="medium" className="size-4" />
          Every article on Medium
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </a>
      </div>
    </Section>
  );
}
