import { Linkedin } from "lucide-react";
import { profile } from "@/pf/data/site";

/**
 * Compact founder card — photo, one-liner and LinkedIn link.
 * Content comes from props/site config so nothing is invented here.
 *
 * TODO: replace placeholder photo path with real headshot
 */
export function FounderBlock() {
  return (
    <aside
      aria-label="About the founder"
      className="flex items-center gap-5 rounded-2xl border border-line bg-raise p-5 sm:p-6"
    >
      {/* TODO: replace with actual founder photo */}
      <div className="size-16 shrink-0 overflow-hidden rounded-full bg-surface sm:size-20">
        <div className="flex size-full items-center justify-center font-display text-2xl font-semibold text-muted">
          {profile.name.charAt(0)}
        </div>
      </div>
      <div className="min-w-0">
        <p className="font-display text-lg font-semibold leading-tight text-text">
          {profile.name}
        </p>
        <p className="mt-1 text-sm leading-relaxed text-muted">
          {profile.founderLine}
        </p>
        <a
          href={profile.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-2"
          aria-label={`${profile.name} on LinkedIn`}
        >
          <Linkedin aria-hidden="true" className="size-4" />
          Connect on LinkedIn
        </a>
      </div>
    </aside>
  );
}
