// ─────────────────────────────────────────────────────────────
// Shared MongoDB client for Next.js server code (route handlers).
//
// The client is cached on globalThis so warm serverless instances and dev
// hot reloads reuse one connection pool instead of opening a new one per
// request. The database is the one named in MONGODB_URI, and it must be the
// same database the Express backend uses: /admin/leads reads leads through
// the backend, so a different name stores leads nobody sees.
// ─────────────────────────────────────────────────────────────

import "server-only";

import { MongoClient, type Db } from "mongodb";
import { env } from "@/pf/lib/env";

const globalForMongo = globalThis as unknown as {
  _mongoClient?: Promise<MongoClient>;
};

/** Returns the shared database handle, or null when MONGODB_URI is unset. */
export async function getDb(): Promise<Db | null> {
  const uri = env.MONGODB_URI;
  if (!uri) return null;

  globalForMongo._mongoClient ??= new MongoClient(uri, {
    maxPoolSize: 5,
    serverSelectionTimeoutMS: 5_000,
  })
    .connect()
    .catch((err) => {
      // Drop the failed promise so the next request retries the connection.
      globalForMongo._mongoClient = undefined;
      throw err;
    });

  return (await globalForMongo._mongoClient).db();
}
