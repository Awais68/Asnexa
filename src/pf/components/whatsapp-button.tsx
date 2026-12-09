"use client";

import { m } from "framer-motion";
import { profile } from "@/pf/data/site";
import { trackEvent } from "@/pf/lib/track";

/**
 * Floating WhatsApp launcher, parked bottom-left so it sits opposite the AI
 * assistant on the right rather than stacking with it. Deep-links straight into a chat with a pre-filled first message.
 */

/** wa.me takes digits only — it rejects spaces and a leading "+". */
const number = profile.phone.replace(/[^\d]/g, "");
const message = encodeURIComponent(
  `Hi ${profile.name}, I found your portfolio and I'd like to discuss a project.`,
);
const href = `https://wa.me/${number}?text=${message}`;

/** lucide-react ships no WhatsApp glyph, so the mark is inlined. */
function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.174.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 0 1 6.988 2.896 9.83 9.83 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.82 11.82 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.88 11.88 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413" />
    </svg>
  );
}

export function WhatsAppButton() {
  return (
    <m.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_click", { source: "floating_button" })}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.9, type: "spring", stiffness: 200, damping: 16 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      aria-label={`Chat with ${profile.name} on WhatsApp`}
      className="group fixed bottom-[calc(1.5rem+env(safe-area-inset-bottom))] left-[max(1.5rem,env(safe-area-inset-left))] z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_-10px_rgba(37,211,102,0.8)] transition-shadow hover:shadow-[0_14px_36px_-10px_rgba(37,211,102,0.95)]"
    >
      <WhatsAppGlyph className="h-7 w-7" />
      {/* Number only appears on hover, so the resting state stays a single dot. */}
      <span className="pointer-events-none absolute left-[calc(100%+0.75rem)] hidden whitespace-nowrap rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 font-mono text-[11px] text-[var(--color-text)] opacity-0 transition-opacity group-hover:opacity-100 lg:block">
        {profile.phone}
      </span>
    </m.a>
  );
}
