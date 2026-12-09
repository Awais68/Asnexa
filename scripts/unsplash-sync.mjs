#!/usr/bin/env node
/**
 * Resolves the photo slots in scripts/unsplash-queries.json to Unsplash photos
 * and writes src/content/photos.json. Runs at authoring time, never at request
 * time, so the site makes zero Unsplash API calls while serving pages.
 *
 *   node --env-file=.dev.vars scripts/unsplash-sync.mjs           # fill missing slots
 *   node --env-file=.dev.vars scripts/unsplash-sync.mjs --refresh  # re-resolve all
 *   node --env-file=.dev.vars scripts/unsplash-sync.mjs --only=hc-  # just one page's slots
 *
 * Pin a specific photo for a slot with { "query": "...", "id": "<photo id>" }.
 * The script respects the hourly rate limit: it saves progress and stops when
 * the remaining quota runs low, so you can simply run it again later.
 * Per the Unsplash API guidelines it triggers each photo's download endpoint
 * once when the photo is first used.
 */
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const QUERIES = `${root}scripts/unsplash-queries.json`;
const OUT = `${root}src/content/photos.json`;
const KEY = process.env.UNSPLASH_ACCESS_KEY;
const UTM = "utm_source=asnexa_website&utm_medium=referral";
if (!KEY) {
  console.error("UNSPLASH_ACCESS_KEY is not set. Run with: node --env-file=.dev.vars scripts/unsplash-sync.mjs");
  process.exit(1);
}

const refresh = process.argv.includes("--refresh");
// --only=<prefix> resolves just the slots whose key starts with the prefix
// (e.g. --only=hc-), so a new page is not queued behind older missing slots.
const only = process.argv.find((a) => a.startsWith("--only="))?.slice(7) ?? "";
const queries = JSON.parse(await readFile(QUERIES, "utf8"));
let photos = {};
try {
  photos = JSON.parse(await readFile(OUT, "utf8"));
} catch {}

let remaining = Infinity;
async function api(path) {
  if (remaining < 3) throw Object.assign(new Error("rate"), { rate: true });
  const res = await fetch(`https://api.unsplash.com${path}`, {
    headers: { Authorization: `Client-ID ${KEY}`, "Accept-Version": "v1" },
  });
  remaining = Number(res.headers.get("x-ratelimit-remaining") ?? remaining);
  if (res.status === 403 || res.status === 429) throw Object.assign(new Error("rate"), { rate: true });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  return res.json();
}

const toRecord = (p, query) => ({
  id: p.id,
  query,
  raw: p.urls.raw,
  width: p.width,
  height: p.height,
  color: p.color,
  blurHash: p.blur_hash,
  alt: p.alt_description ?? p.description ?? "",
  author: p.user.name,
  authorUrl: `${p.user.links.html}?${UTM}`,
  photoUrl: `${p.links.html}?${UTM}`,
  downloadLocation: p.links.download_location,
  tracked: false,
});

const save = () => writeFile(OUT, JSON.stringify(photos, null, 2) + "\n");

try {
  for (const [key, spec] of Object.entries(queries)) {
    if (only && !key.startsWith(only)) continue;
    const have = photos[key];
    if (have && !refresh && (!spec.id || spec.id === have.id)) continue;
    let p;
    if (spec.id) p = await api(`/photos/${spec.id}`);
    else {
      const q = new URLSearchParams({ query: spec.query, per_page: "10", orientation: "landscape", content_filter: "high" });
      const res = await api(`/search/photos?${q}`);
      // Never hand one photo to two slots: a page that shows two slots side by
      // side would otherwise repeat an image.
      const taken = new Set(Object.entries(photos).filter(([k]) => k !== key).map(([, r]) => r.id));
      const free = res.results.filter((r) => !r.premium && !r.plus && !taken.has(r.id));
      p = free[0] ?? res.results.find((r) => !taken.has(r.id));
    }
    if (!p) {
      console.warn(`No result for ${key}`);
      continue;
    }
    photos[key] = toRecord(p, spec.query);
    console.log(`${key.padEnd(36)} ${p.id}  ${photos[key].alt.slice(0, 60)}`);
    await save();
  }
  for (const [key, rec] of Object.entries(photos)) {
    if (rec.tracked || (only && !key.startsWith(only))) continue;
    // A hand-added slot can have no download endpoint. Warn and move on rather
    // than throwing, which would strand every slot queued behind it.
    if (!rec.downloadLocation) {
      console.warn(`${key}: no downloadLocation — added by hand? Skipping the download ping.`);
      continue;
    }
    const sep = rec.downloadLocation.includes("?") ? "&" : "?";
    await api(`${new URL(rec.downloadLocation).pathname}${new URL(rec.downloadLocation).search}${sep}`.replace(/[?&]$/, ""));
    rec.tracked = true;
    await save();
    console.log(`tracked ${key}`);
  }
  console.log("Done.");
} catch (e) {
  await save();
  if (e.rate) console.log(`Rate limit reached (remaining ${remaining}). Progress saved; run again in an hour.`);
  else throw e;
}
