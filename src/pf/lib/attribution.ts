/**
 * Booking / campaign attribution (Phase 9).
 *
 * Session-scoped and first-party: UTM parameters, the referring host and the
 * landing path are read from the current page, kept in `sessionStorage` and
 * attached to conversion events and to the lead record. Nothing here stores a
 * cookie, an IP address or anything a person typed, and storage disappears
 * when the browser session ends.
 *
 * `sanitizeAttribution` is the shared gate: the browser runs it over what it
 * reads, and `/api/contact` runs it again over what a client sends, so the
 * server can never be handed an unexpected field.
 */

export type Attribution = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  /** Hostname of the referrer on the first page of this session. */
  referrer_host?: string;
  /** First path viewed in this session. */
  landing_page?: string;
};

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

/** The subset of attribution that is stored on a lead or sent to the CRM. */
export type LeadAttribution = Pick<
  Attribution,
  "utm_source" | "utm_medium" | "utm_campaign" | "referrer_host" | "landing_page"
>;

const STORAGE_KEY = "asnexa.attribution";
const MAX_VALUE_CHARS = 80;
const MAX_PATH_CHARS = 300;

const EMAIL_TEST = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;
const DIGIT_RUN_TEST = /\d{9,}/;

const isDev = process.env.NODE_ENV !== "production";

function devWarn(message: string) {
  if (isDev) console.warn(`[attribution] ${message}`);
}

/** Allow-list and scrub one value. Returns undefined when it is not usable. */
function sanitizeValue(value: unknown, max = MAX_VALUE_CHARS): string | undefined {
  if (typeof value !== "string") return undefined;
  let text = value.trim();
  if (!text) return undefined;
  if (EMAIL_TEST.test(text) || DIGIT_RUN_TEST.test(text)) {
    devWarn("dropped an attribution value that looked like personal data");
    return undefined;
  }
  if (text.length > max) text = text.slice(0, max);
  return text;
}

function sanitizePath(value: unknown): string | undefined {
  const text = sanitizeValue(value, MAX_PATH_CHARS);
  if (!text || !text.startsWith("/") || text.startsWith("//")) return undefined;
  return text.split(/[?#]/)[0];
}

function sanitizeHost(value: unknown): string | undefined {
  const text = sanitizeValue(value, 100)?.toLowerCase();
  if (!text) return undefined;
  // A hostname, optionally with a port; nothing else survives.
  if (!/^[a-z0-9.-]+(:\d{1,5})?$/.test(text) || !text.includes(".")) return undefined;
  return text;
}

/**
 * The only way attribution data enters this codebase. Unknown keys are
 * dropped, values are capped and scrubbed, and an empty result is `{}`.
 */
export function sanitizeAttribution(raw: unknown): Attribution {
  const clean: Attribution = {};
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return clean;
  const input = raw as Record<string, unknown>;

  for (const key of UTM_KEYS) {
    const value = sanitizeValue(input[key]);
    if (value) clean[key] = value;
  }
  const host = sanitizeHost(input.referrer_host);
  if (host) clean.referrer_host = host;
  const landing = sanitizePath(input.landing_page);
  if (landing) clean.landing_page = landing;
  return clean;
}

/* ── Browser side ──────────────────────────────────────────── */

type StoredAttribution = { first: Attribution; last: Attribution };

function utmFromSearch(search: string): Attribution {
  const clean: Attribution = {};
  try {
    const params = new URLSearchParams(search);
    for (const key of UTM_KEYS) {
      const value = sanitizeValue(params.get(key));
      if (value) clean[key] = value;
    }
  } catch {
    /* malformed query: no attribution */
  }
  return clean;
}

function hasUtm(attribution: Attribution): boolean {
  return UTM_KEYS.some((key) => Boolean(attribution[key]));
}

function readStored(): StoredAttribution | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { first?: unknown; last?: unknown };
    return {
      first: sanitizeAttribution(parsed.first),
      last: sanitizeAttribution(parsed.last),
    };
  } catch {
    return null;
  }
}

function writeStored(stored: StoredAttribution): void {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
  } catch {
    /* storage blocked: attribution is still returned for this page */
  }
}

function referrerHost(): string | undefined {
  if (typeof document === "undefined" || !document.referrer) return undefined;
  try {
    const url = new URL(document.referrer);
    // Our own pages are not a channel; ignore self-referrers.
    if (url.host === window.location.host) return undefined;
    return sanitizeHost(url.hostname);
  } catch {
    return undefined;
  }
}

/**
 * Read (and, on first call of the session, record) this session's attribution.
 * Returns last-touch UTM parameters with the session's referrer and landing
 * path attached. Safe to call on every event.
 */
export function getAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  const incoming = utmFromSearch(window.location.search);
  let stored = readStored();

  if (!stored) {
    stored = {
      first: { ...incoming, referrer_host: referrerHost(), landing_page: window.location.pathname },
      last: incoming,
    };
    if (hasUtm(stored.first) || stored.first.referrer_host || stored.first.landing_page) {
      writeStored(stored);
    }
    return flatten(stored);
  }

  if (hasUtm(incoming)) {
    stored.last = incoming;
    writeStored(stored);
  }
  return flatten(stored);
}

/** First-touch view of the same session, for funnel reconciliation. */
export function getFirstTouch(): Attribution {
  if (typeof window === "undefined") return {};
  const stored = readStored();
  if (!stored) return getAttribution();
  return flatten({ first: stored.first, last: {} });
}

function flatten(stored: StoredAttribution): Attribution {
  const lastUtm = pickUtm(stored.last);
  const utm = hasUtm(lastUtm) ? lastUtm : pickUtm(stored.first);
  return {
    ...utm,
    referrer_host: stored.first.referrer_host,
    landing_page: stored.first.landing_page,
  };
}

function pickUtm(attribution: Attribution): Attribution {
  const utm: Attribution = {};
  for (const key of UTM_KEYS) {
    if (attribution[key]) utm[key] = attribution[key];
  }
  return utm;
}

/** Flat UTM-only view, for booking events. */
export function attributionEventParams(): Record<string, string> {
  const attribution = getAttribution();
  const params: Record<string, string> = {};
  for (const key of ["utm_source", "utm_medium", "utm_campaign"] as const) {
    if (attribution[key]) params[key] = attribution[key] as string;
  }
  return params;
}

/** Drop this session's attribution (used by synthetic tests). */
export function resetAttributionForTesting(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage blocked */
  }
}
