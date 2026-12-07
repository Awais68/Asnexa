// Whether the AI assistant panel is open, shared with widgets that should
// stay out of its way (the consultation popup). A module flag plus a window
// event, since the two widgets mount independently.

import { WIDGETS_NEEDED_EVENT } from "@/pf/lib/consultation";

const EVENT = "awais:assistant-open-change";
let assistantOpen = false;

export function setAssistantOpen(open: boolean) {
  if (assistantOpen === open) return;
  assistantOpen = open;
  window.dispatchEvent(new CustomEvent(EVENT, { detail: { open } }));
}

export function isAssistantOpen() {
  return assistantOpen;
}

/** Calls `listener` whenever the assistant opens or closes; returns an unsubscribe. */
export function onAssistantOpenChange(listener: (open: boolean) => void) {
  const handler = (e: Event) => listener((e as CustomEvent<{ open: boolean }>).detail.open);
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}

type OpenListener = () => void;
const openListeners = new Set<OpenListener>();
let openPending = false;

/**
 * Opens the assistant from elsewhere on the page (the hero). The widget is
 * mounted lazily, so a request made before it is listening is held and
 * replayed when it subscribes, the same way openConsultation works.
 */
export function openAssistant() {
  if (typeof window === "undefined") return;
  if (openListeners.size === 0) {
    openPending = true;
    window.dispatchEvent(new Event(WIDGETS_NEEDED_EVENT));
    return;
  }
  openListeners.forEach((l) => l());
}

/** Subscribes the widget; replays an open request that arrived before it mounted. */
export function onOpenAssistant(listener: OpenListener): () => void {
  openListeners.add(listener);
  if (openPending) {
    openPending = false;
    listener();
  }
  return () => {
    openListeners.delete(listener);
  };
}
