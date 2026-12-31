import assert from "node:assert/strict";
import fs from "node:fs";
import Module from "node:module";
import path from "node:path";
import ts from "typescript";

const routePath = path.resolve("src/app/api/contact/route.ts");
const source = fs.readFileSync(routePath, "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
}).outputText;
const leads = new Map();
const deliveryCalls = [];
const providerCalls = [];
let providerMode = "success";

const leadStore = {
  async findLeadByKey(key) { return leads.get(key) ?? null; },
  async saveLeadToD1(lead) {
    if (!leads.has(lead.idempotencyKey)) leads.set(lead.idempotencyKey, {
      id: "local-1", delivery_status: "pending", resend_id: null,
      delivery_attempts: 0, lead,
    });
    return true;
  },
  async claimLeadDelivery(key) {
    const item = leads.get(key);
    if (!item || item.delivery_status === "sent" || item.delivery_status === "sending" || item.delivery_attempts >= 5) return null;
    item.delivery_status = "sending";
    item.delivery_attempts++;
    return { idempotency_key: key, ...item.lead };
  },
  async markLeadDelivery(key, status, resendId) {
    deliveryCalls.push({ key, status, resendId });
    const item = leads.get(key);
    leads.set(key, { ...item, delivery_status: status, resend_id: resendId });
  },
};
const originalLoad = Module._load;
Module._load = function(request, parent, isMain) {
  if (request === "@/pf/lib/leads-d1") return leadStore;
  if (request === "@/pf/lib/rate-limit") return {
    clientIp: () => "127.0.0.1",
    createRateLimiter: () => async () => ({ limited: false }),
    rateLimitResponse: () => Response.json({ error: "limited" }, { status: 429 }),
  };
  if (request === "@/pf/lib/env") return { env: { CONTACT_TO_EMAIL: "qa@example.test", SENDER_EMAIL: "AsNexa QA <qa@example.test>", RESEND_API_KEY: "local-only" } };
  if (request === "@/pf/lib/contact-email") return { buildContactEmail: ({ name, email, subject, message }) => ({ subject, text: `${name} ${email} ${message}`, html: "<p>QA</p>" }) };
  if (request === "@/pf/lib/contact-delivery") return {
    async sendViaResend(email) {
      providerCalls.push({ key: email.idempotencyKey, body: email });
      if (providerMode === "failure") return { ok: false, error: "mock failure" };
      if (providerMode === "timeout") return { ok: false, error: "mock timeout" };
      return { ok: true, id: `resend-${providerCalls.length}` };
    },
  };
  if (request === "@/pf/lib/attribution") return { sanitizeAttribution: () => ({}) };
  if (request === "@/pf/lib/crm") return { forwardToCrm: async () => "skipped" };
  return originalLoad.call(this, request, parent, isMain);
};
const testModule = new Module(routePath);
testModule.filename = routePath;
testModule.paths = Module._nodeModulePaths(path.dirname(routePath));
testModule._compile(compiled, routePath);
Module._load = originalLoad;

const originalFetch = globalThis.fetch;
globalThis.fetch = async (url, options) => {
  assert.equal(String(url), "https://api.resend.com/emails");
  providerCalls.push({ key: new Headers(options.headers).get("Idempotency-Key"), body: JSON.parse(options.body) });
  if (providerMode === "failure") return Response.json({ message: "mock failure" }, { status: 503 });
  if (providerMode === "timeout") throw new DOMException("mock timeout", "TimeoutError");
  return Response.json({ id: `resend-${providerCalls.length}` });
};

const request = (key, origin = "http://localhost:3000") => new Request("http://localhost:3000/api/contact", {
  method: "POST", headers: { origin, "content-type": "application/json" },
  body: JSON.stringify({ name: "QA Synthetic", email: "qa@example.test", subject: "QA", message: "Local synthetic contact submission", idempotencyKey: key }),
});
const result = async (key, origin) => {
  const response = await testModule.exports.POST(request(key, origin));
  return { statusCode: response.status, body: await response.json() };
};
const results = {};

results.firstSubmission = await result("qa-first-submission-key");
assert.equal(results.firstSubmission.statusCode, 200);
assert.equal(leads.get("qa-first-submission-key").delivery_status, "sent");
assert.equal(providerCalls.length, 1);

providerMode = "failure";
results.providerFailure = await result("qa-retryable-failure-key");
assert.equal(results.providerFailure.statusCode, 502);
assert.equal(leads.get("qa-retryable-failure-key").delivery_status, "failed");
assert.ok(leads.has("qa-retryable-failure-key"));

providerMode = "success";
const countBeforeRetry = providerCalls.length;
results.failedRetry = await result("qa-retryable-failure-key");
assert.equal(results.failedRetry.statusCode, 200);
assert.equal(leads.get("qa-retryable-failure-key").delivery_status, "sent");
assert.equal(providerCalls[countBeforeRetry].key, "qa-retryable-failure-key");
assert.equal(providerCalls.length, countBeforeRetry + 1);

const countBeforeDuplicate = providerCalls.length;
results.completedDuplicate = await result("qa-retryable-failure-key");
assert.equal(results.completedDuplicate.body.duplicate, true);
assert.equal(providerCalls.length, countBeforeDuplicate);

providerMode = "timeout";
results.providerTimeout = await result("qa-timeout-lead-key");
assert.equal(results.providerTimeout.statusCode, 502);
assert.ok(["failed", "pending"].includes(leads.get("qa-timeout-lead-key").delivery_status));
assert.ok(leads.has("qa-timeout-lead-key"));

const callsBeforeOrigin = providerCalls.length;
results.wrongOrigin = await result("qa-wrong-origin-key", "https://attacker.example");
assert.equal(results.wrongOrigin.statusCode, 403);
assert.equal(providerCalls.length, callsBeforeOrigin);

results.resendIdempotencyKeyHeader = providerCalls.every((call) => typeof call.key === "string" && call.key.length > 0);
assert.equal(results.resendIdempotencyKeyHeader, true);
results.deliveryUpdates = deliveryCalls;
console.log(JSON.stringify({ ok: true, results }, null, 2));
globalThis.fetch = originalFetch;
