"use client";

import { useSyncExternalStore } from "react";

/**
 * Tiny store that lets any CTA preselect a service in the project brief.
 * Links still point at #start, so they work without JavaScript.
 */
let selected = "";
const listeners = new Set<() => void>();

export function preselectService(slug: string) {
  selected = slug;
  listeners.forEach((l) => l());
}

export function useSelectedService() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => selected,
    () => "",
  );
}
