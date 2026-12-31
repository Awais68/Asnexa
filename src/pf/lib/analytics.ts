/**
 * First-party conversion analytics (Phase 9).
 *
 * Privacy rules this module enforces, in order, on every event:
 *
 *  1. **Allowlist.** An event may only carry the parameter names listed for it
 *     in `EVENT_CATALOG`. Anything else a caller passes is dropped, so a
 *     free-text field, an email address or a name can never ride along by
 *     accident.
 *  2. **Scrub.** Values are trimmed and capped, URLs keep origin + path only
 *     (query strings can carry identifiers), email-shaped strings and long
 *     digit runs (phone numbers) become `[redacted]`.
 *  3. **Final gate.** If the serialised parameters still look like they carry
 *     an email address or a long digit run, the whole event is dropped.
 *  4. **No egress.** Events go to an in-memory queue on `window` and to
 *     `window.dataLayer`, which no tag reads today. Nothing is written to a
 *     cookie, nothing is sent over the network, and no cross-site identifier
 *     exists. A vendor tag is only ever added with an approved vendor.
 *
 * `Do Not Track` and `Global Privacy Control` turn the whole module off.
 *
 * Deduplication: `page_view` and `form_start` fire once per session per path /
 * per form, click-shaped events collapse repeats inside a short window, so a
 * double-click or two listeners on the same click never double-counts.
 */

export type AnalyticsParamValue = string | number | boolean | undefined;
export type AnalyticsParams = Record<string, AnalyticsParamValue>;

export type AnalyticsEvent = {
  name: string;
  /** Anonymous, session-scoped id. Rotates when the browser session ends. */
  session_id: string;
  /** ISO-8601 client time. */
  ts: string;
  /** 1-based order within the session; used for reconciliation. */
  seq: number;
  /** Allow-listed, scrubbed parameters only. */
  params: Record<string, string | number | boolean>;
};

type EventSpec = {
  /** The only parameter names this event may carry. */
  params: readonly string[];
  /** "session": once per session per dedupe key. number: window in ms. */
  dedupe: "session" | number;
};

/**
 * The complete event vocabulary. Adding an event here is the only way to make
 * it emitable — unknown names are refused.
 */
const EVENT_CATALOG: Record<string, EventSpec> = {
  // ── Funnel ────────────────────────────────────────────────
  page_view: { params: ["page_path"], dedupe: "session" },
  form_start: { params: ["form_id", "page_path"], dedupe: "session" },
  form_submit: { params: ["form_id", "page_path", "service", "budget"], dedupe: 5_000 },
  form_success: { params: ["form_id", "page_path", "service", "source"], dedupe: 5_000 },

  // ── Calls to action ───────────────────────────────────────
  cta_click: { params: ["cta_id", "cta_type", "page_path"], dedupe: 1_500 },
  booking_click: {
    params: ["booking_source", "page_path", "utm_source", "utm_medium", "utm_campaign"],
    dedupe: 1_500,
  },
  outbound_click: { params: ["link_url", "link_text"], dedupe: 1_200 },
  whatsapp_click: { params: ["source"], dedupe: 1_500 },

  // ── Consultation flow (existing names kept for continuity) ─
  consultation_request: { params: ["service", "source", "page_path"], dedupe: 5_000 },
  consultation_popup_shown: { params: ["path"], dedupe: "session" },
  contact_form_submit: { params: ["service", "page_path"], dedupe: 5_000 },
  roi_calculator_cta: { params: ["annual_saving"], dedupe: 1_500 },
};

export const ANALYTICS_EVENT_NAMES = Object.keys(EVENT_CATALOG);

/* ── Privacy patterns ──────────────────────────────────────── */

const EMAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const DIGIT_RUN_RE = /\d{9,}/g;
// Non-global copies for `.test()`, which is stateful on a /g regex.
const EMAIL_TEST = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;
const DIGIT_RUN_TEST = /\d{9,}/;
const MAX_PARAM_CHARS = 120;

const isDev = process.env.NODE_ENV !== "production";

function devWarn(message: string) {
  if (isDev) console.warn(`[analytics] ${message}`);
}

/* ── Storage ───────────────────────────────────────────────── */

const SESSION_ID_KEY = "asnexa.sid";

let memorySessionId = "";
let memorySeq = 0;

function sessionStore(): Storage | null {
  try {
    const store = window.sessionStorage;
    const probe = ":probe";
    store.setItem(probe, probe);
    store.removeItem(probe);
    return store;
  } catch {
    return null; // storage blocked: fall back to an in-memory id
  }
}

/** Anonymous session id. Never a cookie, never persisted past the session. */
export function getSessionId(): string {
  if (typeof window === "undefined") return "";
  if (memorySessionId) return memorySessionId;
  const store = sessionStore();
  const existing = store?.getItem(SESSION_ID_KEY);
  if (existing) {
    memorySessionId = existing;
    return memorySessionId;
  }
  memorySessionId = crypto.randomUUID();
  try {
    store?.setItem(SESSION_ID_KEY, memorySessionId);
  } catch {
    /* in-memory id still works for this page life */
  }
  return memorySessionId;
}

/* ── Consent signals ───────────────────────────────────────── */

/** False on the server, and for visitors sending DNT / GPC. */
export function isTrackingAllowed(): boolean {
  if (typeof window === "undefined") return false;
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  if (nav.globalPrivacyControl === true) return false;
  const dnt = navigator.doNotTrack ?? (navigator as Navigator & { msDoNotTrack?: string | null }).msDoNotTrack;
  if (dnt === "1" || dnt === "yes") return false;
  return true;
}

/* ── Scrubbing ─────────────────────────────────────────────── */

function scrubValue(key: string, value: AnalyticsParamValue): string | number | boolean | null {
  if (value === undefined || value === null) return null;
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return Number.isFinite(value) ? value : null;

  let text = String(value).trim();
  if (!text) return null;

  // A URL keeps origin + path: query strings can carry identifiers.
  if (/^https?:\/\//i.test(text)) {
    try {
      const url = new URL(text);
      text = `${url.origin}${url.pathname}`;
    } catch {
      text = text.split(/[?#]/)[0];
    }
  } else if (key.endsWith("_path") || key === "path") {
    text = text.split(/[?#]/)[0];
  }

  text = text.replace(EMAIL_RE, "[redacted]").replace(DIGIT_RUN_RE, "[redacted]");
  if (text.length > MAX_PARAM_CHARS) text = `${text.slice(0, MAX_PARAM_CHARS)}…`;
  return text;
}

/* ── Deduplication ─────────────────────────────────────────── */

const windowSeen = new Map<string, number>();
const sessionSeen = new Set<string>();

function isDuplicate(name: string, key: string, dedupe: EventSpec["dedupe"]): boolean {
  const id = `${name}::${key}`;
  if (dedupe === "session") {
    if (sessionSeen.has(id)) return true;
    sessionSeen.add(id);
    return false;
  }
  const now = Date.now();
  // Bound the map so a long session cannot grow it without limit.
  if (windowSeen.size > 500) {
    for (const [k, at] of windowSeen) if (now - at > 10_000) windowSeen.delete(k);
  }
  const last = windowSeen.get(id);
  if (last !== undefined && now - last < dedupe) return true;
  windowSeen.set(id, now);
  return false;
}

/** Default dedupe key: the identifying parameter of the event, else the params. */
function defaultDedupeKey(name: string, params: Record<string, string | number | boolean>): string {
  const preferred: Record<string, string> = {
    page_view: "page_path",
    form_start: "form_id",
    form_submit: "form_id",
    form_success: "form_id",
    cta_click: "cta_id",
    booking_click: "booking_source",
    outbound_click: "link_url",
    consultation_request: "source",
    contact_form_submit: "service",
  };
  const key = preferred[name];
  if (key && typeof params[key] === "string") return params[key] as string;
  return JSON.stringify(params);
}

/* ── Emit ──────────────────────────────────────────────────── */

const MAX_QUEUE = 100;

function pushToQueue(event: AnalyticsEvent) {
  const queue = (window.__asnexaEvents ??= []);
  queue.push(event);
  if (queue.length > MAX_QUEUE) queue.splice(0, queue.length - MAX_QUEUE);
}

function pushToDataLayer(event: AnalyticsEvent) {
  // Inert until an approved vendor tag exists: nothing reads this today.
  window.dataLayer?.push({ event: event.name, ...event.params });
}

/**
 * Emit one event. Returns true when it was accepted, false when it was
 * blocked (server, DNT/GPC, unknown name, deduplicated, or PII-gated).
 */
export function trackEvent(
  name: string,
  params?: AnalyticsParams,
  options?: { dedupeKey?: string },
): boolean {
  if (typeof window === "undefined") return false;
  if (!isTrackingAllowed()) return false;

  const spec = EVENT_CATALOG[name];
  if (!spec) {
    devWarn(`refused unknown event "${name}"`);
    return false;
  }

  const scrubbed: Record<string, string | number | boolean> = {};
  for (const key of spec.params) {
    const value = scrubValue(key, params?.[key]);
    if (value !== null) scrubbed[key] = value;
  }
  if (isDev && params) {
    for (const key of Object.keys(params)) {
      if (!spec.params.includes(key)) devWarn(`dropped non-allowlisted param "${key}" on "${name}"`);
    }
  }

  const dedupeKey = options?.dedupeKey ?? defaultDedupeKey(name, scrubbed);
  if (isDuplicate(name, dedupeKey, spec.dedupe)) return false;

  const event: AnalyticsEvent = {
    name,
    session_id: getSessionId(),
    ts: new Date().toISOString(),
    seq: ++memorySeq,
    params: scrubbed,
  };

  // Final gate: never emit anything that still looks like contact data.
  const serialised = JSON.stringify(scrubbed);
  if (EMAIL_TEST.test(serialised) || DIGIT_RUN_TEST.test(serialised)) {
    devWarn(`dropped "${name}": parameters still look like personal data`);
    return false;
  }

  pushToQueue(event);
  pushToDataLayer(event);
  return true;
}

/* ── Typed helpers (the conversion funnel) ─────────────────── */

function currentPagePath(): string {
  return typeof window === "undefined" ? "/" : window.location.pathname;
}

/** Stage 1: a page was viewed (once per session per path). */
export function trackPageView(path: string = currentPagePath()): boolean {
  return trackEvent("page_view", { page_path: path });
}

export function trackCtaClick(input: { id: string; type?: string; path?: string }): boolean {
  return trackEvent("cta_click", {
    cta_id: input.id,
    cta_type: input.type ?? "button",
    page_path: input.path ?? currentPagePath(),
  });
}

/** Stage 2: the visitor touched a form (once per session per form). */
export function trackFormStart(formId: string, path?: string): boolean {
  return trackEvent("form_start", {
    form_id: formId,
    page_path: path ?? currentPagePath(),
  });
}

/** Stage 3: a submission was attempted. */
export function trackFormSubmit(input: {
  formId: string;
  path?: string;
  service?: string;
  budget?: string;
}): boolean {
  return trackEvent("form_submit", {
    form_id: input.formId,
    page_path: input.path ?? currentPagePath(),
    service: input.service,
    budget: input.budget,
  });
}

/** Stage 4: the server accepted the submission. */
export function trackFormSuccess(input: {
  formId: string;
  path?: string;
  service?: string;
  source?: string;
}): boolean {
  return trackEvent("form_success", {
    form_id: input.formId,
    page_path: input.path ?? currentPagePath(),
    service: input.service,
    source: input.source,
  });
}

/** A booking link or booking widget was opened. */
export function trackBookingClick(input: { source: string; path?: string; attribution?: AnalyticsParams }): boolean {
  return trackEvent(
    "booking_click",
    {
      booking_source: input.source,
      page_path: input.path ?? currentPagePath(),
      ...input.attribution,
    },
    { dedupeKey: `${input.source}:${input.path ?? currentPagePath()}` },
  );
}

/* ── Test / reconciliation surface ─────────────────────────── */

/** Recent events, oldest first, for reconciliation and synthetic tests. */
export function getRecentEvents(): AnalyticsEvent[] {
  if (typeof window === "undefined") return [];
  return [...(window.__asnexaEvents ?? [])];
}

/**
 * Reset the session id, sequence and dedupe memory. Synthetic tests use this
 * to simulate a fresh visitor session without touching real storage keys.
 */
export function resetAnalyticsForTesting(): void {
  memorySessionId = "";
  memorySeq = 0;
  windowSeen.clear();
  sessionSeen.clear();
  if (typeof window !== "undefined") {
    window.__asnexaEvents = [];
    try {
      window.sessionStorage.removeItem(SESSION_ID_KEY);
    } catch {
      /* storage blocked */
    }
  }
}

declare global {
  interface Window {
    /** In-memory event queue. The only copy of analytics data that exists. */
    __asnexaEvents?: AnalyticsEvent[];
    /** Standard tag queue; pushed to, never read, until a vendor tag exists. */
    dataLayer?: unknown[];
  }
}
