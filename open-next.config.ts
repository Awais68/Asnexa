import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/**
 * Prerendered pages are served from Workers static assets: the build copies
 * .open-next/cache into assets/cdn-cgi/_next_cache, and the worker reads the
 * entry instead of re-rendering the page. With the default "dummy" cache every
 * request re-rendered every page, which is what exhausted CPU (error 1102).
 *
 * The cache is read-only and there is no revalidation queue, so ISR does not
 * regenerate in production: /projects (revalidate 3600) keeps serving the
 * build-time render until the next deploy. After an hour OpenNext marks it
 * STALE, tries the (dummy) queue, logs "Failed to revalidate stale page" and
 * still serves the cached copy without re-rendering. To get real ISR, switch
 * to the R2 incremental cache plus a Durable Object queue.
 * See https://opennext.js.org/cloudflare/caching
 */
export default defineCloudflareConfig({
	incrementalCache: staticAssetsIncrementalCache,
	enableCacheInterception: true,
});
