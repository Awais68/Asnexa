// ─────────────────────────────────────────────────────────────
// Parsing helpers for the CSP violation collector (/api/csp-report).
// Kept out of the route file because Next only allows handler exports there.
// ─────────────────────────────────────────────────────────────

export const MAX_BODY_BYTES = 8 * 1024;
const MAX_REPORTS_PER_REQUEST = 10;
const MAX_FIELD = 300;

export type Violation = {
  documentUri: string;
  blockedUri: string;
  directive: string;
  disposition: string;
  sourceFile: string;
  line: number | null;
};

/** Reads at most `limit` bytes; null when the body is larger. */
export async function readCapped(request: Request, limit: number): Promise<string | null> {
  const declared = Number(request.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > limit) return null;
  if (!request.body) return "";

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return new TextDecoder().decode(Buffer.concat(chunks));
}

function str(value: unknown): string {
  return typeof value === "string" ? value.slice(0, MAX_FIELD) : "";
}

/** Drop query strings and fragments, which can carry tokens or PII. */
function stripUrl(value: unknown): string {
  const raw = str(value);
  try {
    const url = new URL(raw);
    return `${url.origin}${url.pathname}`;
  } catch {
    // Keywords such as "inline", "eval" or "data" are not URLs.
    return raw.split(/[?#]/)[0];
  }
}

function toViolation(body: Record<string, unknown>): Violation {
  // Legacy reports use kebab-case keys, Reporting API bodies use camelCase.
  const line = body["line-number"] ?? body.lineNumber;
  return {
    documentUri: stripUrl(body["document-uri"] ?? body.documentURL),
    blockedUri: stripUrl(body["blocked-uri"] ?? body.blockedURL),
    directive: str(
      body["effective-directive"] ??
        body.effectiveDirective ??
        body["violated-directive"]
    ),
    disposition: str(body.disposition),
    sourceFile: stripUrl(body["source-file"] ?? body.sourceFile),
    line: typeof line === "number" ? line : null,
  };
}

export function parseReports(payload: unknown): Violation[] {
  // application/csp-report: { "csp-report": { ... } }
  if (payload && typeof payload === "object" && !Array.isArray(payload)) {
    const legacy = (payload as Record<string, unknown>)["csp-report"];
    if (legacy && typeof legacy === "object") {
      return [toViolation(legacy as Record<string, unknown>)];
    }
    return [];
  }

  // application/reports+json: [{ type, url, body: { ... } }, ...]
  if (Array.isArray(payload)) {
    return payload
      .filter(
        (r): r is { type: string; body: Record<string, unknown> } =>
          !!r &&
          typeof r === "object" &&
          r.type === "csp-violation" &&
          !!r.body &&
          typeof r.body === "object"
      )
      .slice(0, MAX_REPORTS_PER_REQUEST)
      .map((r) => toViolation(r.body));
  }

  return [];
}
