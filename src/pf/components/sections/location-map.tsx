import { MapPin, Mail, Phone, Clock } from "lucide-react";
import { profile } from "@/pf/data/site";
import { Reveal } from "@/pf/components/reveal";

// Centred rather than pinned: `ll` frames the whole globe at `profile.mapZoom`,
// where a `q=` search would drop a marker on one country and imply a boundary
// that does not exist. Coverage here is remote and worldwide.
const MAP_EMBED_URL = `https://maps.google.com/maps?ll=20,0&z=${profile.mapZoom}&t=m&output=embed`;

export function LocationMap() {
  return (
    <section
      id="location"
      className="border-t border-[var(--color-border)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
            Coverage
          </p>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-start">
          <Reveal delay={0.05}>
            <h2 className="font-display text-3xl font-semibold">
              Working Worldwide, Remote First
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--color-text-muted)]">
              We work remotely with founders and operations teams wherever they are,
              from North America and the UK to Europe, the Gulf, and Asia Pacific,
              with a few overlapping hours every day and clear async updates in
              between.
            </p>
            <dl className="mt-6 space-y-4 text-sm">
              <LocationRow
                icon={MapPin}
                label="Coverage"
                value="Worldwide, fully remote"
              />
              <LocationRow
                icon={Clock}
                label="Working hours"
                value="Overlap hours arranged per time zone"
              />
              <LocationRow
                icon={Mail}
                label="Email"
                value={profile.email}
                href={`mailto:${profile.email}`}
              />
              <LocationRow
                icon={Phone}
                label="Phone"
                value={profile.phone}
                href={`tel:${profile.phone}`}
              />
            </dl>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]">
              {/* Shows until the lazy map paints over it, or if the embed is blocked. */}
              <div
                aria-hidden="true"
                className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[var(--color-text-faint)]"
              >
                <MapPin className="h-6 w-6 text-[var(--color-accent)]" />
                <span className="font-mono text-xs uppercase tracking-wider">
                  Worldwide, fully remote
                </span>
              </div>
              <iframe
                title="Map showing the worldwide, remote service area"
                src={MAP_EMBED_URL}
                width="100%"
                height="100%"
                className="relative aspect-[4/3] w-full border-0 lg:aspect-[3/2] lg:min-h-[420px]"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function LocationRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="group flex min-h-11 items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-accent)] transition-colors group-hover:border-[var(--color-accent)]">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-faint)]">
          {label}
        </dt>
        <dd className="truncate text-sm text-[var(--color-text)]">{value}</dd>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="block">
        {content}
      </a>
    );
  }
  return <div>{content}</div>;
}
