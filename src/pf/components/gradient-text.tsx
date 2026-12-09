import type { ReactNode } from "react";
import { cn } from "@/pf/lib/utils";

/**
 * Animated gradient headline keyword. Uses background-clip: text with an
 * animated background-position (keyframe `gradient-shift` in globals.css)
 * sweeping accent → accent-2 → accent on a ~4s loop. Server-safe (no hooks).
 */
export function GradientText({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("gradient-text", className)}>{children}</span>
  );
}
