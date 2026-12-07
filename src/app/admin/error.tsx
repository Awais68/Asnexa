"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCw } from "lucide-react";

export default function AdminError({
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
    <div className="flex min-h-[70vh] items-center justify-center">
      <div className="w-full max-w-md text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-red-400">
          Admin error
        </p>
        <h1 className="mt-3 text-2xl font-bold text-white">
          This section failed to load
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          An unexpected error occurred while rendering this admin section. Try
          again, or return to the dashboard.
        </p>
        {error?.digest && (
          <p className="mt-2 font-mono text-xs text-zinc-600">
            digest: {error.digest}
          </p>
        )}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => unstable_retry()}
            className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            <RotateCw size={15} />
            Try again
          </button>
          <Link
            href="/admin"
            className="flex items-center gap-2 rounded-lg border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-800"
          >
            <ArrowLeft size={15} />
            Back to dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
