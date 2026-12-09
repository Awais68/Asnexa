"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

/**
 * Returns false during SSR + first client render, true after hydration.
 * Uses useSyncExternalStore (no setState-in-effect) so it's clean under the
 * React compiler lint rules while still avoiding hydration mismatches.
 */
export function useMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true, // client snapshot
    () => false // server snapshot
  );
}
