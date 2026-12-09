"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { SiteGroup, SiteLink } from "@/content/ds/navigation";

/** Links a column shows before "See more". */
const VISIBLE = 5;

/**
 * One footer sitemap column, capped at five links.
 *
 * The rest are still rendered (with `hidden`), so every page keeps linking
 * every industry and service in its HTML; "See more" only reveals them.
 */
export function FooterColumn({ group }: { group: SiteGroup }) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const extra = group.links.length - VISIBLE;

  return (
    <nav aria-label={group.heading}>
      <p className="font-display text-xl font-semibold tracking-wide text-white">{group.heading}</p>
      <span aria-hidden="true" className="mt-1.5 block h-0.5 w-8 rounded-full bg-lilac" />
      <ul id={listId} className="mt-2">
        {group.links.map((l, i) => (
          <li key={l.label} hidden={!expanded && i >= VISIBLE}>
            <FooterItem link={l} />
          </li>
        ))}
      </ul>
      {extra > 0 && (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setExpanded((v) => !v)}
          className="mt-1 inline-flex min-h-8 items-center gap-1 rounded-full text-xs font-semibold text-lilac-2 transition-colors hover:text-white"
        >
          {expanded ? "Show less" : `See ${extra} more`}
          <ChevronDown
            aria-hidden="true"
            className={`size-3.5 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
          />
        </button>
      )}
    </nav>
  );
}

function FooterItem({ link }: { link: SiteLink }) {
  if (!link.ready) {
    return (
      <span className="inline-flex min-h-8 items-center gap-2 text-[0.95rem] text-white/70">
        {link.label}
        <span className="rounded-full border border-white/20 px-1.5 py-0.5 font-mono text-[0.58rem] uppercase tracking-wider text-white/65">
          soon
        </span>
      </span>
    );
  }
  return <FooterLink href={link.href}>{link.label}</FooterLink>;
}

/**
 * Footer link with a roll-up label.
 *
 * On hover the label slides up out of its own box while an identical copy
 * rises into the gap, tinted. Two stacked copies in one `overflow-hidden`
 * box, moved by exactly 100%, so the swap is one transform per layer and
 * nothing reflows. The second copy is `aria-hidden` so a screen reader hears
 * the label once; reduced motion keeps the plain label in place.
 */
function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex min-h-8 items-center text-[0.95rem] text-white/90 transition-colors hover:text-white"
    >
      <span className="relative block overflow-hidden py-0.5">
        <span className="block transition-transform duration-300 ease-out-soft group-hover:-translate-y-full motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 block translate-y-full select-none text-lilac-2 transition-transform duration-300 ease-out-soft group-hover:translate-y-0 motion-reduce:hidden"
        >
          {children}
        </span>
      </span>
    </Link>
  );
}
