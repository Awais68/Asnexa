import { NextResponse } from "next/server";
import { clearedSessionCookie } from "@/pf/lib/admin-session";

/** POST /api/admin/logout: clears the admin session cookie. */
export async function POST() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(clearedSessionCookie());
  return response;
}
