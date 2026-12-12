#!/usr/bin/env npx tsx
export {};
/**
 * Smoke-test for /api/contact.
 *
 * Usage:
 *   npx tsx scripts/test-lead.ts               # default: http://localhost:3000
 *   npx tsx scripts/test-lead.ts https://...    # custom origin
 *
 * Tests: validation (missing fields, bad email), honeypot, and a real submission.
 * Does NOT verify D1 storage (needs wrangler) — only the HTTP contract.
 */

const BASE = (process.argv[2] || "http://localhost:3000").replace(/\/+$/, "");
const URL = `${BASE}/api/contact`;

type Case = { label: string; body: Record<string, unknown>; expect: number };

const cases: Case[] = [
  {
    label: "missing name → 400",
    body: { email: "test@example.com", message: "hi" },
    expect: 400,
  },
  {
    label: "missing email → 400",
    body: { name: "Test", message: "hi" },
    expect: 400,
  },
  {
    label: "missing message → 400",
    body: { name: "Test", email: "test@example.com" },
    expect: 400,
  },
  {
    label: "bad email → 400",
    body: { name: "Test", email: "not-an-email", message: "hi" },
    expect: 400,
  },
  {
    label: "honeypot filled → 200 (silent accept)",
    body: { name: "Bot", email: "bot@spam.com", message: "buy now", website: "http://spam.com" },
    expect: 200,
  },
  {
    label: "valid submission → 200 or 503 (if Resend not configured)",
    body: {
      name: "Test Lead",
      email: "test-lead@example.com",
      subject: "Test enquiry from scripts/test-lead.ts",
      message: "This is a smoke-test submission. Safe to ignore.",
      company: "Test Corp",
      service: "ai-voice-agents",
      budget: "5k-10k",
    },
    expect: -1, // 200 (Resend configured) or 503 (not configured) — both acceptable
  },
];

let passed = 0;
let failed = 0;

for (const c of cases) {
  try {
    const res = await fetch(URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(c.body),
    });
    const json = (await res.json().catch(() => null)) as Record<string, unknown> | null;

    const ok =
      c.expect === -1
        ? res.status === 200 || res.status === 503
        : res.status === c.expect;

    const mark = ok ? "✓" : "✗";
    console.log(`${mark} ${c.label} — got ${res.status}`, json ? JSON.stringify(json) : "");
    if (ok) passed++;
    else failed++;
  } catch (err) {
    console.log(`✗ ${c.label} — fetch error: ${err instanceof Error ? err.message : err}`);
    failed++;
  }
}

console.log(`\n${passed} passed, ${failed} failed out of ${cases.length}`);
process.exit(failed > 0 ? 1 : 0);
