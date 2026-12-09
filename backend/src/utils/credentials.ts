import { createHash, timingSafeEqual } from "crypto";

const digest = (value: string) => createHash("sha256").update(value, "utf8").digest();

/**
 * Compares two secrets in time that does not depend on where they differ or
 * how long they are: both sides are hashed to 32 bytes first, so
 * timingSafeEqual always compares equal-length buffers.
 */
export function safeEqual(input: unknown, expected: string): boolean {
  if (typeof input !== "string") return false;
  return timingSafeEqual(digest(input), digest(expected));
}
