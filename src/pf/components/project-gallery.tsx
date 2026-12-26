"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn, projectImageSrc } from "@/pf/lib/utils";
import { isOptimizableImage } from "@/pf/lib/image-hosts";

/**
 * Client-side image carousel for project screenshots. Shared by the projects
 * grid cards and the /projects/[slug] case-study pages. Falls back to a plain
 * title tile when no screenshots are available.
 */
export function ProjectGallery({
  images,
  title,
  aspect = "video",
  showArrows = true,
  priority = false,
}: {
  images?: string[];
  title: string;
  aspect?: "video" | "wide";
  showArrows?: boolean;
  priority?: boolean;
}) {
  const [idx, setIdx] = useState(0);

  const total = images?.length ?? 0;

  const srcFor = (i: number) => {
    return projectImageSrc(images![i]);
  };

  const prev = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIdx((i) => (i - 1 + total) % total);
    },
    [total]
  );

  const next = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIdx((i) => (i + 1) % total);
    },
    [total]
  );

  if (total === 0) {
    return (
      <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-[var(--color-accent)]/15 to-[var(--color-accent-2)]/10">
        <span className="font-display text-2xl font-semibold text-[var(--color-text-faint)]">
          {title}
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "group/image relative overflow-hidden bg-[var(--color-bg)]",
        aspect === "video" ? "aspect-video" : "aspect-[21/9]"
      )}
    >
      <Image
        src={srcFor(idx)}
        alt={`${title} screenshot ${idx + 1}`}
        unoptimized={!isOptimizableImage(srcFor(idx))}
        fill
        preload={priority && idx === 0}
        className="object-cover object-top transition-transform duration-500 group-hover/image:scale-105"
        sizes={aspect === "wide"
          ? "(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) calc(100vw - 64px), (max-width: 1320px) calc(100vw - 96px), 1224px"
          : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
      />

      {total > 1 && showArrows && (
        <>
          <button
            onClick={prev}
            className={cn(
              "absolute left-2 top-[calc(50%-1.375rem)] flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80 sm:opacity-0 sm:group-hover/image:opacity-100",
              // The 21/9 crop is only ~116px tall on a small phone: too short to
              // stack a 44px arrow row above the 44px dot row. Dots suffice there.
              aspect === "wide" && "hidden sm:flex"
            )}
            aria-label="Previous image"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={next}
            className={cn(
              "absolute right-2 top-[calc(50%-1.375rem)] flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80 sm:opacity-0 sm:group-hover/image:opacity-100",
              aspect === "wide" && "hidden sm:flex"
            )}
            aria-label="Next image"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center">
            {images!.map((_, i) => (
              <button
                key={i}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIdx(i);
                }}
                className="flex h-11 min-w-11 items-center justify-center"
                aria-label={`Go to image ${i + 1}`}
              >
                <span
                  className={cn(
                    "block h-1.5 rounded-full transition-all",
                    i === idx
                      ? "w-4 bg-white"
                      : "w-1.5 bg-white/50 hover:bg-white/80"
                  )}
                />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
