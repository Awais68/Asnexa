/**
 * Runs `cb` once the main thread is idle, falling back to a plain timeout where
 * requestIdleCallback is missing (Safari). `timeout` caps how long the browser
 * may postpone it. Returns a cancel function for effect cleanup.
 */
export function onIdle(cb: () => void, timeout = 2000): () => void {
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(cb, { timeout });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(cb, 200);
  return () => window.clearTimeout(id);
}
