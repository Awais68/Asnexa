import { createHash, timingSafeEqual } from "node:crypto";
import { listChatLogs } from "@/pf/lib/chat-logs";
import { env } from "@/pf/lib/env";

/**
 * GET /api/admin/chat-logs?noMatch=true&limit=50
 *
 * Latest assistant chat logs, newest first. Requires the `x-admin-key`
 * header to equal ADMIN_API_KEY. `noMatch` filters to unanswered (true) or
 * answered (false) questions; omit it for all.
 */

const DEFAULT_LIMIT = 50;
const MAX_LIMIT = 200;

/** Constant-time comparison; hashing first equalises the lengths. */
function keyMatches(given: string, expected: string) {
  const a = createHash("sha256").update(given).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

export async function GET(request: Request) {
  const expected = env.ADMIN_API_KEY;
  if (!expected) {
    return Response.json({ error: "Not configured." }, { status: 503 });
  }

  const given = request.headers.get("x-admin-key") ?? "";
  if (!keyMatches(given, expected)) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  const params = new URL(request.url).searchParams;
  const noMatchParam = params.get("noMatch");
  const noMatch =
    noMatchParam === "true" ? true : noMatchParam === "false" ? false : undefined;
  const limit = Math.min(
    MAX_LIMIT,
    Math.max(1, Number(params.get("limit")) || DEFAULT_LIMIT)
  );

  try {
    const logs = await listChatLogs({ noMatch, limit });
    if (!logs) {
      return Response.json({ error: "MONGODB_URI is not set." }, { status: 503 });
    }
    return Response.json(
      { count: logs.length, logs },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[admin/chat-logs] query failed", {
      name: err instanceof Error ? err.name : "UnknownError",
    });
    return Response.json({ error: "Query failed." }, { status: 500 });
  }
}
