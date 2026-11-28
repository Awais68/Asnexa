"use client";

import { preselectService } from "@/lib/brief-store";

/** Anchor to the project brief that preselects a service when JS is available. */
export function PreselectLink({
  service,
  className,
  children,
}: {
  service: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a href="#start" onClick={() => preselectService(service)} className={className}>
      {children}
    </a>
  );
}
