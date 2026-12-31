/**
 * Opens the consultation modal from anywhere (buttons, CTAs, the ROI tool).
 *
 * Lives apart from the modal so CTAs don't pull the modal into their bundle.
 * The modal is mounted lazily, so a request made before it is listening is
 * held and replayed the moment it subscribes, instead of being dropped.
 *
 * Every call site here is a call to action, so opening one also records a
 * `cta_click` keyed by the caller's own source label (e.g. `fte-hero`,
 * `roi-calculator`) — one line, and the whole site's consultation CTAs are
 * covered without touching their markup.
 */
import { trackCtaClick } from "@/pf/lib/analytics";

export const WIDGETS_NEEDED_EVENT = "awais:widgets-needed";

type Listener = (source: string) => void;
const listeners = new Set<Listener>();
let pending: string | null = null;

export function openConsultation(source = "manual") {
  if (typeof window === "undefined") return;
  trackCtaClick({ id: source, type: "consultation" });
  if (listeners.size === 0) {
    pending = source;
    window.dispatchEvent(new Event(WIDGETS_NEEDED_EVENT));
    return;
  }
  listeners.forEach((l) => l(source));
}

/** Subscribes the modal; replays a request that arrived before it mounted. */
export function onOpenConsultation(listener: Listener): () => void {
  listeners.add(listener);
  if (pending !== null) {
    const source = pending;
    pending = null;
    listener(source);
  }
  return () => {
    listeners.delete(listener);
  };
}
