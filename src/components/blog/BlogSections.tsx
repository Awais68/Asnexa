import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Bot, DatabaseZap, ShieldCheck, Workflow, type LucideIcon } from "lucide-react";
import { Medium } from "@/pf/lib/brand-icons";
import { externalPosts, MEDIUM_URL, type ExternalPost } from "@/pf/data/blog-external";
import { SectionHeader } from "@/components/kit";
import { CtaButton } from "@/components/ui/CtaButton";

/**
 * Cover art for each article on this page, keyed by Medium URL. The data file's
 * own `image` is shared with other pages, so this page carries its own cover.
 * A post without an entry here falls back to a plain panel, never a stock repeat.
 */
const COVERS: Record<string, { src: string; alt: string }> = {
  [externalPosts[0]?.href ?? ""]: {
    src: "/images/redesign/blog/lead-reply.webp",
    alt: "Two people at a laptop, one pointing at the screen as they review a reply before it goes out",
  },
};

/**
 * The latest article, given the room of a feature, then any older ones as a
 * plain list. With one article on Medium today this is a single feature: the
 * page does not pad the list or loop the same post to look busier.
 */
export function Latest() {
  const [lead, ...rest] = externalPosts;
  if (!lead) return null;
  const cover = COVERS[lead.href];

  return (
    <section id="latest" aria-labelledby="blog-latest" className="relative isolate overflow-hidden py-20 sm:py-28">
      <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 hidden w-[38%] lg:block">
        <Image src="/images/redesign/blog/code-column.webp" alt="" fill sizes="38vw" className="object-cover" />
        <div className="absolute inset-0 bg-[var(--orbit-veil)]" />
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader id="blog-latest" eyebrow="Latest note" title="The Newest Write-Up" />

        <article data-reveal data-glass className="lglass relative mt-12 grid overflow-hidden rounded-[2.25rem] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[30rem]">
            {cover ? (
              <Image src={cover.src} alt={cover.alt} fill sizes="(min-width:1024px) 52vw, 100vw" className="object-cover" />
            ) : (
              <div className="absolute inset-0 bg-surface" />
            )}
          </div>
          <div className="flex flex-col p-7 sm:p-10 lg:p-12">
            <ul className="flex flex-wrap gap-2" aria-label="Topics">
              {lead.categories.map((c) => (
                <li key={c} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                  {c}
                </li>
              ))}
            </ul>
            <h3 className="mt-6 font-display text-3xl font-medium leading-[1.12] tracking-[-0.02em] text-text text-balance sm:text-4xl">
              <a href={lead.href} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 hover:text-accent-2-text">
                {lead.title}
              </a>
            </h3>
            <p className="mt-5 text-lg leading-relaxed text-muted">{lead.excerpt}</p>
            <div className="mt-auto flex flex-wrap items-center gap-4 pt-10">
              <span className="relative z-10 inline-flex min-h-12 items-center gap-2 rounded-full bg-accent-2 px-6 font-semibold text-on-accent">
                <Medium className="size-4" /> Read on Medium <ArrowUpRight aria-hidden="true" className="size-4" />
              </span>
              {(lead.date || lead.readingTime) && (
                <span className="text-sm text-faint">{[lead.date, lead.readingTime].filter(Boolean).join(", ")}</span>
              )}
            </div>
          </div>
        </article>

        {rest.length > 0 && (
          <ul data-stagger className="mt-8 space-y-3">
            {rest.map((p) => (
              <PostRow key={p.href} post={p} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function PostRow({ post }: { post: ExternalPost }) {
  return (
    <li data-stagger-item>
      <a
        href={post.href}
        target="_blank"
        rel="noopener noreferrer"
        className="lglass group flex items-center justify-between gap-6 rounded-2xl p-5 sm:p-6"
      >
        <span>
          <span className="block font-display text-xl font-medium text-text group-hover:text-accent-2-text">{post.title}</span>
          <span className="mt-1 block text-sm text-muted">{post.excerpt}</span>
        </span>
        <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-faint group-hover:text-accent-2-text" />
      </a>
    </li>
  );
}

const TOPICS: { icon: LucideIcon; title: string; copy: string; href: string; link: string }[] = [
  {
    icon: Workflow,
    title: "Workflow automation",
    copy: "n8n and agent workflows that run unattended: triggers, retries, dead letters, and the alerts that stop a sync failing quietly.",
    href: "/services/custom-agents-automation",
    link: "Custom agents & automation",
  },
  {
    icon: Bot,
    title: "Agents in production",
    copy: "Planners, tool permissions and hand-offs, and what changes once real users and real data are involved.",
    href: "/services/ai-agent-development",
    link: "Digital FTE development",
  },
  {
    icon: DatabaseZap,
    title: "Retrieval and RAG",
    copy: "Assistants that answer from your own documents, cite the source, and say so when the record has no answer.",
    href: "/services/rag-chatbots",
    link: "RAG chatbots",
  },
  {
    icon: ShieldCheck,
    title: "Governance and sign-off",
    copy: "Audit trails, approval gates and the controls a security team asks to see before an AI system goes live.",
    href: "/services/enterprise-ai",
    link: "Enterprise AI",
  },
];

/** What the writing covers, each topic tied to the service it comes out of. */
export function Topics() {
  return (
    <section aria-labelledby="blog-topics" className="relative isolate overflow-hidden bg-surface py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:self-start">
          <SectionHeader
            id="blog-topics"
            eyebrow="What we write about"
            title="Four Subjects, All From Client Work"
            intro="The notes come out of builds we are running, so they stay close to what we sell. Each subject links to the service it comes from."
          />
          <div data-reveal className="relative mt-10 hidden aspect-[3/4] max-w-sm overflow-hidden rounded-[2rem] lg:block">
            <Image
              src="/images/redesign/blog/compass.webp"
              alt="A hand holding a compass over a paper map"
              fill
              sizes="24rem"
              className="object-cover"
            />
          </div>
        </div>
        <ul data-stagger className="grid gap-5 sm:grid-cols-2">
          {TOPICS.map((t, i) => (
            <li key={t.title} data-stagger-item className={i % 2 === 1 ? "sm:translate-y-10" : ""}>
              <Link
                href={t.href}
                data-glass
                className="lglass group flex h-full flex-col rounded-[1.75rem] p-7 transition-transform duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1.5"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-accent-2 text-on-accent">
                  <t.icon aria-hidden="true" className="size-5" />
                </span>
                <span className="mt-6 font-display text-2xl font-medium text-text">{t.title}</span>
                <span className="mt-3 flex-1 text-sm leading-relaxed text-muted">{t.copy}</span>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-2-text">
                  {t.link} <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Closing band over the "CHANGE" screen photograph. */
export function FollowBand() {
  return (
    <section aria-labelledby="blog-follow" className="theme-dark relative isolate overflow-hidden bg-[#070b1a] py-24 text-text sm:py-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image src="/images/redesign/blog/change.webp" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[#070b1a]/70" />
      </div>
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div data-reveal data-glass className="lglass rounded-[2rem] px-6 py-12 text-center sm:px-12">
          <h2 id="blog-follow" className="font-display text-[2rem] font-medium leading-[1.08] tracking-[-0.02em] text-balance sm:text-5xl">
            Get the Next Note When It Lands
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Follow us on Medium for new write-ups. If the problem you are reading about is one you have right now, a call
            is quicker.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={MEDIUM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-13 items-center gap-2 rounded-full bg-accent px-7 font-semibold text-[#03202a] transition-transform hover:-translate-y-0.5"
            >
              <Medium className="size-4" /> Follow on Medium
            </a>
            <CtaButton href="/contact" tone="light">
              Book a call
            </CtaButton>
          </div>
        </div>
      </div>
    </section>
  );
}
