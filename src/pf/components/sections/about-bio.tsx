import { MapPin } from "lucide-react";
import { Github, Linkedin, Twitter, Instagram, Facebook, Medium } from "@/pf/lib/brand-icons";
import { profile, socialLinks } from "@/pf/data/site";
import { Reveal } from "@/pf/components/reveal";

const socialIconMap: Record<string, typeof Github> = {
  "in/awaisniaz-dev": Linkedin,
  "@Awais68": Github,
  "@AwaisNiaz1709": Twitter,
  "@awaisshaikh0002": Instagram,
  "Awais Shaikh": Facebook,
  "@asnexatechnologies": Medium,
};

export function AboutBio() {
  return (
    <section className="py-10 lg:py-14">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <Reveal>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
            Bio
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mb-4 inline-flex items-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
            <MapPin className="h-3.5 w-3.5 text-[var(--color-accent)]" />
            Based in {profile.location}
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="text-justify text-lg leading-relaxed text-[var(--color-text-muted)] lg:text-xl">
            {profile.bioLong}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-6 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-5">
            <p className="mb-4 font-mono text-xs uppercase tracking-wider text-[var(--color-text-faint)]">
              Find me online
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {socialLinks.map(({ label, handle, href }) => {
                const Icon = socialIconMap[handle];
                return (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-11 items-center gap-2 text-sm text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-accent)]"
                    aria-label={`${label} (${handle}), opens in a new tab`}
                  >
                    <Icon className="h-4 w-4 text-[var(--color-accent)]" />
                    <span className="group-hover:underline">{label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
