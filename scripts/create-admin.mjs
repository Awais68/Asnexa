#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────
// Generate a strong admin password and its PBKDF2-SHA256 hash.
//
// Usage:  node scripts/create-admin.mjs
//
// The password is shown exactly once in the terminal. It is never
// written to any file. Copy it immediately — there is no recovery.
// ─────────────────────────────────────────────────────────────

import { randomBytes, pbkdf2 } from "node:crypto";
import { createInterface } from "node:readline";

const ITERATIONS = 600_000;
const KEY_LENGTH = 32;
const DIGEST = "sha256";

function ask(question) {
  const rl = createInterface({ input: process.stdin, output: process.stderr });
  return new Promise((resolve) =>
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim());
    })
  );
}

function generatePassword(length = 32) {
  const charset =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()-_=+";
  const bytes = randomBytes(length);
  let password = "";
  for (let i = 0; i < length; i++) {
    password += charset[bytes[i] % charset.length];
  }
  return password;
}

function hashPassword(password) {
  return new Promise((resolve, reject) => {
    const salt = randomBytes(16);
    pbkdf2(password, salt, ITERATIONS, KEY_LENGTH, DIGEST, (err, derived) => {
      if (err) return reject(err);
      resolve(
        `pbkdf2:${ITERATIONS}:${salt.toString("base64")}:${derived.toString("base64")}`
      );
    });
  });
}

const username = await ask("Admin username: ");
if (!username) {
  console.error("Username cannot be empty.");
  process.exit(1);
}

const password = generatePassword(32);
const hash = await hashPassword(password);
const sessionSecret = randomBytes(48).toString("base64url");

console.error("");
console.error("╔══════════════════════════════════════════════════════════╗");
console.error("║  COPY THE PASSWORD NOW — it will not be shown again.    ║");
console.error("╚══════════════════════════════════════════════════════════╝");
console.error("");
console.error(`  Username:       ${username}`);
console.error(`  Password:       ${password}`);
console.error("");
console.error("── .dev.vars (local development) ──────────────────────────");
console.error(`ADMIN_USERNAME=${username}`);
console.error(`ADMIN_PASSWORD_HASH=${hash}`);
console.error(`SESSION_SECRET=${sessionSecret}`);
console.error("");
console.error("── Cloudflare production secrets ──────────────────────────");
console.error("  npx wrangler secret put ADMIN_USERNAME");
console.error("  npx wrangler secret put ADMIN_PASSWORD_HASH");
console.error("  npx wrangler secret put SESSION_SECRET");
console.error("");
console.error("Paste each value when prompted. For ADMIN_PASSWORD_HASH paste:");
console.error(`  ${hash}`);
console.error("");
