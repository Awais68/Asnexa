"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div data-pf className="flex min-h-[70vh] items-center justify-center px-6 py-20">
      <div className="w-full max-w-md text-center">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--color-accent)]">
          Error
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold text-[var(--color-text)]">
          Something went wrong
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)]">
          An unexpected error occurred while rendering this page. You can try
          again or head back to the home page.
        </p>
        {error?.digest && (
          <p className="mt-2 font-mono text-xs text-[var(--color-text-faint)]">
            digest: {error.digest}
          </p>
        )}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => unstable_retry()}
            className="rounded-lg bg-[var(--color-accent-fill)] px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-[var(--color-on-accent)] transition-opacity hover:opacity-90"
          >
            Try again
          </button>
          <Link
            href="/"
            className="rounded-lg border border-[var(--color-border)] px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
