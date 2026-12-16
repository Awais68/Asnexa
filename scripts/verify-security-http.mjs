import assert from "node:assert/strict";

const origin = process.env.SECURITY_TEST_ORIGIN ?? "http://127.0.0.1:49153";
const home = await fetch(origin, { redirect: "manual" });
assert.equal(home.status, 200);
const csp = home.headers.get("content-security-policy-report-only");
assert.ok(csp?.includes("object-src 'none'"));
assert.ok(csp?.includes("base-uri 'none'"));
assert.equal(home.headers.get("x-content-type-options"), "nosniff");
assert.equal(home.headers.get("x-frame-options"), "DENY");
assert.ok(home.headers.get("strict-transport-security")?.includes("max-age=63072000"));

for (const headers of [
  { origin: "https://attacker.example", "content-type": "application/json" },
  { "content-type": "application/json" },
]) {
  const response = await fetch(`${origin}/api/contact`, {
    method: "POST",
    headers,
    body: "{}",
  });
  assert.equal(response.status, 403);
}

const adminApi = await fetch(`${origin}/api/admin/messages`, { redirect: "manual" });
assert.equal(adminApi.status, 401);

console.log(JSON.stringify({ ok: true, homeStatus: home.status, cspReportOnly: true, contactOriginRejections: 2, unauthenticatedAdminStatus: adminApi.status }));
