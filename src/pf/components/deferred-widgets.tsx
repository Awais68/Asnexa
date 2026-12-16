"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { onIdle } from "@/pf/lib/idle";
import { WIDGETS_NEEDED_EVENT } from "@/pf/lib/consultation";

// Floating chrome nobody needs for first paint. Each is its own chunk, fetched
// only once DeferredWidgets decides to mount, so none of it competes with the
// page's own JS during load.
const AssistantWidget = dynamic(
  () => import("@/pf/components/assistant-widget").then((m) => m.AssistantWidget),
  { ssr: false }
);
const WhatsAppButton = dynamic(
  () => import("@/pf/components/whatsapp-button").then((m) => m.WhatsAppButton),
  { ssr: false }
);
const ConsultationModal = dynamic(
  () => import("@/pf/components/consultation-modal").then((m) => m.ConsultationModal),
  { ssr: false }
);
const ScrollProgress = dynamic(
  () => import("@/pf/components/motion/gsap-fx").then((m) => m.ScrollProgress),
  { ssr: false }
);
const ScrollTriggerRefresher = dynamic(
  () => import("@/pf/components/motion/gsap-fx").then((m) => m.ScrollTriggerRefresher),
  { ssr: false }
);

const INTERACTION_EVENTS = ["pointerdown", "keydown", "touchstart", "scroll", WIDGETS_NEEDED_EVENT] as const;

/**
 * Mounts the non-critical client widgets after the visitor's first
 * interaction, or once the browser is idle after load, whichever comes first.
 */
export function DeferredWidgets() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (ready) return;
    let cancelIdle = () => {};
    const mount = () => setReady(true);
    const afterLoad = () => {
      cancelIdle = onIdle(mount, 4000);
    };

    for (const type of INTERACTION_EVENTS) {
      window.addEventListener(type, mount, { once: true, passive: true });
    }
    if (document.readyState === "complete") afterLoad();
    else window.addEventListener("load", afterLoad, { once: true });

    return () => {
      for (const type of INTERACTION_EVENTS) window.removeEventListener(type, mount);
      window.removeEventListener("load", afterLoad);
      cancelIdle();
    };
  }, [ready]);

  if (!ready) return null;
  return (
    <>
      <AssistantWidget />
      <aside aria-label="Contact options">
        <WhatsAppButton />
      </aside>
      <ScrollProgress />
      <ScrollTriggerRefresher />
      <ConsultationModal />
    </>
  );
}
