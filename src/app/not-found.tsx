import type { Metadata } from "next";
import Link from "next/link";

// Without this file Next renders its built-in 404, which adds a second
// <title> next to the root layout's default one. `robots: null` drops the
// layout's "index, follow": Next already emits <meta name="robots"
// content="noindex"> on every 404, and a robots value here would add a
// second, conflicting tag.
export const metadata: Metadata = {
  title: "Page Not Found",
  robots: null,
  // The layout's canonical is "/": a 404 must not claim to be the home page.
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <section data-pf className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-start justify-center px-6 py-32">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--color-accent)]">
        404
      </p>
      <h1 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-4 text-[var(--color-text-muted)]">
        The link may be old or mistyped.
      </p>
      <div className="mt-8 flex flex-wrap gap-3 font-mono text-xs uppercase tracking-wider">
        <Link
          href="/"
          className="rounded-full bg-[var(--color-accent-fill)] px-5 py-3 text-[var(--color-on-accent)]"
        >
          Home
        </Link>
        <Link
          href="/projects"
          className="rounded-full border border-[var(--color-border)] px-5 py-3 hover:border-[var(--color-accent)]"
        >
          Projects
        </Link>
      </div>
    </section>
  );
}
