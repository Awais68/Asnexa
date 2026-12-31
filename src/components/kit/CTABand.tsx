import { Button } from "./Button";

/**
 * Closing call to action — the last section of every page. Two clip-path
 * shards drift behind the glass panel (technique 3's angular language, applied
 * to decoration only).
 */
export function CTABand({
  id = "cta",
  title,
  accent,
  body,
  primary,
  secondary,
  footnote,
}: {
  id?: string;
  title: string;
  /** Italic accent clause appended to the title. */
  accent?: string;
  body: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  footnote?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="section relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        data-parallax="-18"
        className="absolute -left-16 top-6 -z-10 size-72 bg-accent-2/40 [clip-path:polygon(0_20%,62%_0,100%_55%,40%_100%,0_78%)] blur-[2px]"
      />
      <div
        aria-hidden="true"
        data-parallax="14"
        className="absolute -right-12 bottom-0 -z-10 size-80 bg-accent/20 [clip-path:polygon(30%_0,100%_18%,100%_100%,0_100%,8%_42%)] blur-[2px]"
      />
      <div className="shell shell-narrow">
        <div data-reveal data-glass className="lglass glass-distort rounded-glass-lg px-6 py-12 text-center sm:px-12">
          {/* A closing call to action, not a content section, so it is a
              styled <p> rather than another h2. It still names the region
              through aria-labelledby. */}
          <p
            id={`${id}-h`}
            className="font-display text-d2 font-medium text-balance text-text"
          >
            {title} {accent && <em className="accent-text not-italic">{accent}</em>}
          </p>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-pretty text-muted">{body}</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Button href={primary.href} size="lg" magnetic data-cta="cta-band-primary">
              {primary.label}
            </Button>
            {secondary && (
              <Button href={secondary.href} variant="secondary" size="lg" data-cta="cta-band-secondary">
                {secondary.label}
              </Button>
            )}
          </div>
          {footnote && <p className="mt-5 text-sm text-faint">{footnote}</p>}
        </div>
      </div>
    </section>
  );
}
