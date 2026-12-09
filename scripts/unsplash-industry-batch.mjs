#!/usr/bin/env node
/**
 * Fills the industry template's photo slots in src/content/photos.json.
 *
 *   node --env-file=.dev.vars scripts/unsplash-industry-batch.mjs            # fill missing industries
 *   node --env-file=.dev.vars scripts/unsplash-industry-batch.mjs sports     # only these slugs
 *
 * Why a second script: the template needs ~16 photos per industry, and
 * unsplash-sync.mjs spends one search per slot. On a 50-request/hour demo key
 * that would take most of a day. This one runs two searches per industry
 * (per_page=30, from Playbook.photoQueries) and deals the results out to the
 * slots, so all fifteen industries cost ~30 requests.
 *
 * No photo is used twice anywhere on the site: every id already in
 * photos.json is skipped, and each new one is claimed before the next slot.
 *
 * Every chosen photo is also pinned in scripts/unsplash-queries.json, and is
 * written with tracked:false. Run unsplash-sync.mjs afterwards (repeatedly, it
 * resumes) to fire each photo's download ping, as the API guidelines require.
 */
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const OUT = `${root}src/content/photos.json`;
const QUERIES = `${root}scripts/unsplash-queries.json`;
const PLAYBOOKS = `${root}src/content/industry-playbooks.ts`;
const KEY = process.env.UNSPLASH_ACCESS_KEY;
const UTM = "utm_source=asnexa_website&utm_medium=referral";
if (!KEY) {
  console.error("UNSPLASH_ACCESS_KEY is not set. Run with: node --env-file=.dev.vars scripts/unsplash-industry-batch.mjs");
  process.exit(1);
}

/** Slot names, in the order they are dealt from each search's results. */
const WORK_SLOTS = ["intro", "sol-1", "sol-2", "sol-3", "sol-4", "sol-5", "sol-6", "craft"];
const PEOPLE_SLOTS = ["aud-1", "aud-2", "aud-3", "aud-4", "aud-5", "aud-6", "band", "cta"];

// The playbooks are TypeScript; pull the slug -> queries pairs out by pattern
// rather than adding a TS loader just for this script.
const src = await readFile(PLAYBOOKS, "utf8");
const plan = [];
const re = /^  "?([a-z-]+)"?: \{\n[\s\S]*?photoQueries: \{ work: "([^"]+)", people: "([^"]+)" \}/gm;
for (const m of src.matchAll(re)) plan.push({ slug: m[1], work: m[2], people: m[3] });
if (!plan.length) throw new Error("No photoQueries found in industry-playbooks.ts");

const only = process.argv.slice(2);
const photos = JSON.parse(await readFile(OUT, "utf8"));
const queries = JSON.parse(await readFile(QUERIES, "utf8"));
const used = new Set(Object.values(photos).map((p) => p.id));

let remaining = Infinity;
async function search(query) {
  if (remaining < 3) throw Object.assign(new Error("rate"), { rate: true });
  const q = new URLSearchParams({ query, per_page: "30", orientation: "landscape", content_filter: "high" });
  const res = await fetch(`https://api.unsplash.com/search/photos?${q}`, {
    headers: { Authorization: `Client-ID ${KEY}`, "Accept-Version": "v1" },
  });
  remaining = Number(res.headers.get("x-ratelimit-remaining") ?? remaining);
  if (res.status === 403 || res.status === 429) throw Object.assign(new Error("rate"), { rate: true });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  return (await res.json()).results.filter((r) => !r.premium && !r.plus);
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

const save = async () => {
  await writeFile(OUT, JSON.stringify(photos, null, 2) + "\n");
  await writeFile(QUERIES, JSON.stringify(queries, null, 2) + "\n");
};

async function deal(slug, query, slots) {
  const missing = slots.filter((s) => !photos[`ind-${slug}-${s}`]);
  if (!missing.length) return;
  const results = await search(query);
  for (const slot of missing) {
    const p = results.find((r) => !used.has(r.id));
    if (!p) {
      console.warn(`  ${slug}/${slot}: ran out of unique results for "${query}"`);
      continue;
    }
    used.add(p.id);
    const key = `ind-${slug}-${slot}`;
    photos[key] = toRecord(p, query);
    queries[key] = { query, id: p.id };
    console.log(`  ${key.padEnd(34)} ${p.id}  ${photos[key].alt.slice(0, 50)}`);
  }
}

try {
  for (const { slug, work, people } of plan) {
    if (only.length && !only.includes(slug)) continue;
    console.log(slug);
    // An industry without a hero photo of its own (a new vertical) takes the
    // first work result as `industry-<slug>`, the key the hero reads.
    const workSlots = photos[`industry-${slug}`] ? WORK_SLOTS : ["hero", ...WORK_SLOTS];
    await deal(slug, work, workSlots);
    if (photos[`ind-${slug}-hero`]) {
      photos[`industry-${slug}`] = photos[`ind-${slug}-hero`];
      queries[`industry-${slug}`] = queries[`ind-${slug}-hero`];
      delete photos[`ind-${slug}-hero`];
      delete queries[`ind-${slug}-hero`];
    }
    await deal(slug, people, PEOPLE_SLOTS);
    await save();
  }
  console.log(`Done. API requests left this hour: ${remaining}.`);
  console.log("Next: node --env-file=.dev.vars scripts/unsplash-sync.mjs  (fires the download pings; rerun hourly until it prints Done.)");
} catch (e) {
  await save();
  if (e.rate) console.log(`Rate limit reached (remaining ${remaining}). Progress saved; run again in an hour.`);
  else throw e;
}
