import "server-only";

// ─────────────────────────────────────────────────────────────
// Self-contained admin authentication — no external backend.
//
// Password verification uses Web Crypto PBKDF2 (SHA-256, 600k iterations,
// random salt), which runs natively on Cloudflare Workers, Node 20+ and
// every modern browser.
//
// Hash format:  pbkdf2:<iterations>:<base64-salt>:<base64-derived-key>
// ─────────────────────────────────────────────────────────────

const ALGORITHM = "PBKDF2";
const HASH_ALGO = "SHA-256";
const KEY_LENGTH_BYTES = 32;

function b64ToBuffer(b64: string): ArrayBuffer {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}

function bufferEqual(a: ArrayBuffer, b: ArrayBuffer): boolean {
  if (a.byteLength !== b.byteLength) return false;
  const va = new Uint8Array(a);
  const vb = new Uint8Array(b);
  let diff = 0;
  for (let i = 0; i < va.length; i++) diff |= va[i] ^ vb[i];
  return diff === 0;
}

export async function verifyPassword(
  password: string,
  storedHash: string
): Promise<boolean> {
  const parts = storedHash.split(":");
  if (parts[0] !== "pbkdf2" || parts.length !== 4) return false;

  const iterations = parseInt(parts[1], 10);
  if (!iterations || iterations < 100_000) return false;

  const salt = b64ToBuffer(parts[2]);
  const expected = b64ToBuffer(parts[3]);

  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    ALGORITHM,
    false,
    ["deriveBits"]
  );

  const derived = await crypto.subtle.deriveBits(
    { name: ALGORITHM, salt, iterations, hash: HASH_ALGO },
    keyMaterial,
    KEY_LENGTH_BYTES * 8
  );

  return bufferEqual(derived, expected);
}

export function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) {
    // Still do work proportional to the longer string to avoid timing leaks.
    const dummy = new TextEncoder().encode(a.padEnd(b.length));
    const other = new TextEncoder().encode(b.padEnd(a.length));
    let diff = 1;
    for (let i = 0; i < dummy.length; i++) diff |= dummy[i] ^ other[i];
    return diff === 0; // always false
  }
  const ea = new TextEncoder().encode(a);
  const eb = new TextEncoder().encode(b);
  let diff = 0;
  for (let i = 0; i < ea.length; i++) diff |= ea[i] ^ eb[i];
  return diff === 0;
}
