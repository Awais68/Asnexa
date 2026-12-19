import { NextResponse, type NextRequest } from "next/server";
import { resolveApiUrl } from "@/pf/lib/backend-url";
import {
  ADMIN_COOKIE,
  areAdminSecretsConfigured,
  verifyAdminToken,
} from "@/pf/lib/admin-session";
import { isAllowedAdminCall } from "@/pf/lib/admin-routes";

/**
 * Backend-for-frontend for the admin UI: /api/admin/<path> is forwarded to
 * the Express API at /api/<path> with the session cookie's JWT as a Bearer
 * token. Requests without a valid cookie get 401 and are never forwarded.
 * Public endpoints are not proxied; the site calls them directly.
 */

export const dynamic = "force-dynamic";

// Response headers worth passing back to the browser.
const PASS_HEADERS = ["content-type", "content-disposition", "retry-after"];

async function handle(
  request: NextRequest,
  ctx: RouteContext<"/api/admin/[...path]">
) {
  if (!areAdminSecretsConfigured()) {
    return NextResponse.json(
      { error: "Admin API is not configured in this environment." },
      { status: 503 }
    );
  }

  const token = request.cookies.get(ADMIN_COOKIE)?.value;
  if (!(await verifyAdminToken(token))) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  }

  const { path } = await ctx.params;
  if (!isAllowedAdminCall(request.method, path)) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  const headers = new Headers({ Authorization: `Bearer ${token}` });
  const contentType = request.headers.get("content-type");
  if (contentType) headers.set("Content-Type", contentType);

  const hasBody = request.method !== "GET" && request.method !== "DELETE";
  const url = `${resolveApiUrl()}/${path.map(encodeURIComponent).join("/")}${request.nextUrl.search}`;

  let upstream: Response;
  try {
    upstream = await fetch(url, {
      method: request.method,
      headers,
      body: hasBody ? await request.arrayBuffer() : undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(30_000),
    });
  } catch {
    return NextResponse.json(
      { error: "Could not reach the backend. It may be waking up, try again." },
      { status: 502 }
    );
  }

  const out = new Headers({ "Cache-Control": "no-store" });
  for (const name of PASS_HEADERS) {
    const value = upstream.headers.get(name);
    if (value) out.set(name, value);
  }
  return new NextResponse(upstream.body, { status: upstream.status, headers: out });
}

export { handle as GET, handle as POST, handle as PUT, handle as PATCH, handle as DELETE };
