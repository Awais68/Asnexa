import assert from "node:assert/strict";
import fs from "node:fs";
import Module from "node:module";
import path from "node:path";
import ts from "typescript";

const routePath = path.resolve("src/app/api/internal/contact-recovery/route.ts");
const source = fs.readFileSync(routePath, "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
}).outputText;

const secret = "local-recovery-test-secret-with-32-bytes";
const lead = {
  idempotency_key: "synthetic-recovery-key-0001",
  name: "Synthetic QA",
  email: "qa@example.test",
  subject: "Integration test",
  company: null,
  service: null,
  budget: null,
  message: "Synthetic recovery message",
};
let state = "failed";
let attempts = 1;
let providerCalls = 0;
const mocks = {
  "@/pf/lib/admin-auth": { constantTimeEqual: (a, b) => a === b },
  "@/pf/lib/contact-email": { buildContactEmail: ({ subject, message }) => ({ subject, text: message, html: "<p>QA</p>" }) },
  "@/pf/lib/contact-delivery": {
    async sendViaResend(data) {
      providerCalls++;
      assert.equal(data.idempotencyKey, lead.idempotency_key);
      return { ok: true, id: "resend-synthetic-1" };
    },
  },
  "@/pf/lib/attribution": { sanitizeAttribution: () => ({}) },
  "@/pf/lib/crm": { forwardToCrm: async () => "skipped" },
  "@/pf/lib/env": { env: { CONTACT_RECOVERY_SECRET: secret, RESEND_API_KEY: "local-only", SENDER_EMAIL: "qa@example.test", CONTACT_TO_EMAIL: "qa@example.test" } },
  "@/pf/lib/leads-d1": {
    async findRecoverableLeads() { return state === "failed" && attempts < 5 ? [lead] : []; },
    async claimLeadDelivery(key) {
      if (key !== lead.idempotency_key || state !== "failed" || attempts >= 5) return null;
      state = "sending";
      attempts++;
      return lead;
    },
    async markLeadDelivery(_key, status) { state = status; },
  },
};

const originalLoad = Module._load;
Module._load = function(request, parent, isMain) {
  if (mocks[request]) return mocks[request];
  return originalLoad.call(this, request, parent, isMain);
};
const testModule = new Module(routePath);
testModule.filename = routePath;
testModule.paths = Module._nodeModulePaths(path.dirname(routePath));
testModule._compile(compiled, routePath);
Module._load = originalLoad;

const unauthorized = await testModule.exports.POST(new Request("https://asnexatech.com/api/internal/contact-recovery", { method: "POST" }));
assert.equal(unauthorized.status, 404);
assert.equal(providerCalls, 0);

const authorized = await testModule.exports.POST(new Request("https://asnexatech.com/api/internal/contact-recovery", {
  method: "POST",
  headers: { authorization: `Bearer ${secret}` },
}));
assert.equal(authorized.status, 200);
assert.deepEqual(await authorized.json(), { ok: true, sent: 1, failed: 0 });
assert.equal(providerCalls, 1);
assert.equal(state, "sent");

const duplicate = await testModule.exports.POST(new Request("https://asnexatech.com/api/internal/contact-recovery", {
  method: "POST",
  headers: { authorization: `Bearer ${secret}` },
}));
assert.deepEqual(await duplicate.json(), { ok: true, sent: 0, failed: 0 });
assert.equal(providerCalls, 1);

console.log(JSON.stringify({ ok: true, unauthorizedStatus: 404, recoveryStatus: 200, providerCalls }, null, 2));
