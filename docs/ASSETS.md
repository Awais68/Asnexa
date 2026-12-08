# Asset & attribution manifest

| Asset | Path | Source | Rights / status | Notes |
| --- | --- | --- | --- | --- |
| AsNexa logo mark | `public/brand/asnexa-mark-256.{webp,png}`, `src/app/icon.png`, `src/app/apple-icon.png` | Supplied by client (`finalLogo.png`, 4400×4400) | Client-owned | Full-colour mark, legible on both the light and dark themes, so no second variant is needed. The wordmark beside it is live HTML text painted from `--text` / `--faint` (`<Logo tone="token" />`), which is how the lockup adapts to the theme without a second asset. `tone="ink"` / `tone="light"` remain for the phase-one pages that are pinned to one theme. |
| AsNexa full logo (white) | `public/brand/asnexa-logo-full-white.{webp,png}` | Supplied by client | Client-owned | Used on the plum footer, where the white wordmark has contrast. |
| Office editorial image | `public/images/office-1600.webp` | Supplied by client (`Collaborative Coding in a Skyline Office.png`, 1672×941) | **Confirm usage rights before launch** | Captioned "Illustrative image. Not AsNexa staff, offices or clients." Served responsively as AVIF/WebP via `next/image`. |
| Hero AI core still + 3D scene | `src/components/three/HeroStill.tsx`, `HeroScene.tsx` | Original (code-generated) | Original work | Direction taken from the supplied hub-and-spoke JPG. The JPG itself is not used. |
| Industry card art | `src/components/IndustryArt.tsx` | Original vector illustration (code) | Original work | Solid fields, clipped shapes, clay icons, fictional UI chips. |
| Footer ribbon + static waves | `src/components/three/FooterScene.tsx`, `FooterVisual.tsx` | Original (code) | Original work | Decorative only. |
| Icons | via `lucide-react` | Lucide | ISC license | |
| Fonts | Bricolage Grotesque, Manrope, JetBrains Mono via `next/font/google` (self-hosted at build) | Google Fonts | SIL Open Font License 1.1 | |

## Reference material (not shipped)

The four screencasts and the hub-and-spoke JPG were used only as design direction. No frames, logos, copy, client logos, partner badges or UI from them are included.

## Third-party photos (Unsplash)

Hero carousel, industry tiles/pages and service cards use free Unsplash photos.

- Slots and search queries: `scripts/unsplash-queries.json`. Resolved photos (id, photographer, links): `src/content/photos.json`.
- Refresh: `node --env-file=.dev.vars scripts/unsplash-sync.mjs` (add `--refresh` to re-pick everything, or pin a photo with `"id"` on a slot). It respects the 50/hour demo rate limit and resumes where it stopped.
- `UNSPLASH_ACCESS_KEY` is used only by that script. Pages never call the API; images load from Unsplash's CDN (`images.unsplash.com`) at the size each screen needs, as AVIF/WebP.
- Each photo's download endpoint is pinged once (`tracked: true`), and visible credits ("Photo by … on Unsplash") appear on the hero, the Chatbot/RAG panel, industry pages and the homepage principle section, per the API guidelines.
- The script stops when the hourly quota runs low and saves its progress; re-run it to finish. Slots resolved but not yet download-pinged keep `tracked: false`, so a later run picks them up.

## Stock photography is never presented as ours

Images of people and workspaces are stock, chosen for mood. They are not AsNexa
staff, offices, clients or client sites. Where a page could be read otherwise —
the "people" section of `/company/about` — the page says so in body copy, not
only in the alt text.
