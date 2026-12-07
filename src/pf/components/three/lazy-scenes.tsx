"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { cn } from "@/pf/lib/utils";
import { useDeferredMount } from "./use-deferred-mount";

const SignalWave = dynamic(() => import("./signal-wave"), { ssr: false });

/** /projects hero backdrop, mounted on idle once near the viewport. */
export function SignalWaveBackdrop({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const active = useDeferredMount(ref);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0", className)}
    >
      {active && <SignalWave />}
    </div>
  );
}
