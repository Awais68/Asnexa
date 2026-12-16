// Worker entry. Runs before OpenNext so the scheme redirect is decided on the
// raw request: inside Next, a redirect to the same host is relativized
// (getRelativeURL / normalizeLocationHeader), which can turn
// "https://asnexatech.com/x" back into "/x" and loop a plain-HTTP visitor.
//
// http://asnexatech.com/* → https://asnexatech.com/*, path and query kept.
// 301 for GET/HEAD, 308 otherwise so a POST keeps its method and body.
// Host canonicalisation (www, *.workers.dev → apex) stays in src/proxy.ts.
//
// Static files in .open-next/assets are served by the assets binding before
// any worker code runs, so they also need Cloudflare's "Always Use HTTPS".
import handler from "../.open-next/worker.js";

const CANONICAL_HOST = "asnexatech.com";

function isPlainHttp(request, url) {
  const visitor = request.headers.get("cf-visitor");
  if (visitor) {
    try {
      const scheme = JSON.parse(visitor).scheme;
      if (scheme) return scheme === "http";
    } catch {
      // Malformed header: fall through.
    }
  }
  const forwarded = request.headers.get("x-forwarded-proto");
  if (forwarded) return forwarded.split(",")[0].trim().toLowerCase() === "http";
  return url.protocol === "http:";
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const host = (request.headers.get("host") ?? url.host).toLowerCase().split(":")[0];
    if (host === CANONICAL_HOST && isPlainHttp(request, url)) {
      const safe = request.method === "GET" || request.method === "HEAD";
      return new Response(null, {
        status: safe ? 301 : 308,
        headers: { Location: `https://${CANONICAL_HOST}${url.pathname}${url.search}` },
      });
    }
    return handler.fetch(request, env, ctx);
  },
  async scheduled(_controller, env, ctx) {
    const secret = env.CONTACT_RECOVERY_SECRET;
    if (!secret) {
      console.error("[contact-recovery] scheduled retry skipped: secret is not configured");
      return;
    }
    ctx.waitUntil((async () => {
      const response = await env.WORKER_SELF_REFERENCE.fetch(
        new Request("https://asnexatech.com/api/internal/contact-recovery", {
          method: "POST",
          headers: { Authorization: `Bearer ${secret}` },
        })
      );
      if (!response.ok) console.error("[contact-recovery] scheduled batch returned", response.status);
    })());
  },
};
