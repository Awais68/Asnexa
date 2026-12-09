"use client";

import Image from "next/image";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { certifications } from "@/pf/data/certifications";
import { SectionHeading } from "@/pf/components/section-heading";
import { GsapStagger } from "@/pf/components/motion/gsap-fx";

/**
 * Certifications
 *
 * Each card opens the actual document in a new tab, so a client can check
 * the credential rather than take the list on faith. The thumbnail is a
 * pre-rendered first page — the PDFs themselves are megabytes each and are
 * only fetched when someone asks for one.
 */
export function Certifications() {
  return (
    <section
      id="certifications"
      className="border-b border-[var(--color-border)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1560px] px-6 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications"
          description="Training and coursework completed, with the original document behind every card."
          align="center"
        />

        <GsapStagger className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {certifications.map((c) => (
            <a
              key={c.title}
              href={c.file}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] transition-colors duration-300 hover:border-[var(--color-accent)]"
            >
              <div className="relative aspect-[297/210] overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-bg-soft)]">
                <Image
                  src={c.preview}
                  alt={`${c.title} certificate issued by ${c.issuer}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)]/80 text-[var(--color-text-faint)] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-accent)]">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  {c.date}
                </p>
                <h3 className="mt-3 font-display text-lg font-semibold tracking-tight">
                  {c.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--color-text-faint)]">{c.issuer}</p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {c.detail}
                </p>

                {(c.credentialId || c.verifyUrl) && (
                  <p className="mt-auto pt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-text-faint)]">
                    {c.verifyUrl ? "Verifiable · " : "ID · "}
                    {c.credentialId}
                  </p>
                )}
              </div>
            </a>
          ))}
        </GsapStagger>
      </div>
    </section>
  );
}
