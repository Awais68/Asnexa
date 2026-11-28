# Asset & attribution manifest

| Asset | Path | Source | Rights / status | Notes |
| --- | --- | --- | --- | --- |
| AsNexa logo mark | `public/brand/asnexa-mark-256.{webp,png}`, `src/app/icon.png`, `src/app/apple-icon.png` | Supplied by client (`finalLogo.png`, 4400×4400) | Client-owned | Mark cropped from the supplied lockup for the light header; wordmark is live HTML text. |
| AsNexa full logo (white) | `public/brand/asnexa-logo-full-white.{webp,png}` | Supplied by client | Client-owned | Used on the plum footer, where the white wordmark has contrast. |
| Office editorial image | `public/images/office-1600.webp` | Supplied by client (`Collaborative Coding in a Skyline Office.png`, 1672×941) | **Confirm usage rights before launch** | Captioned "Illustrative image. Not AsNexa staff, offices or clients." Served responsively as AVIF/WebP via `next/image`. |
| Hero AI core still + 3D scene | `src/components/three/HeroStill.tsx`, `HeroScene.tsx` | Original (code-generated) | Original work | Direction taken from the supplied hub-and-spoke JPG. The JPG itself is not used. |
| Industry card art | `src/components/IndustryArt.tsx` | Original vector illustration (code) | Original work | Gradient fields, clipped shapes, clay icons, fictional UI chips. |
| Footer ribbon + static waves | `src/components/three/FooterScene.tsx`, `FooterVisual.tsx` | Original (code) | Original work | Decorative only. |
| Icons | via `lucide-react` | Lucide | ISC license | |
| Fonts | Bricolage Grotesque, Manrope, JetBrains Mono via `next/font/google` (self-hosted at build) | Google Fonts | SIL Open Font License 1.1 | |

## Reference material (not shipped)

The four screencasts and the hub-and-spoke JPG were used only as design direction. No frames, logos, copy, client logos, partner badges or UI from them are included.

## Third-party photos (Unsplash)

Hero carousel, industry tiles/pages and service cards use free Unsplash photos.

- Slots and search queries: `scripts/unsplash-queries.json`. Resolved photos (id, photographer, links): `src/content/photos.json`.
- Refresh: `node --env-file=.env scripts/unsplash-sync.mjs` (add `--refresh` to re-pick everything, or pin a photo with `"id"` on a slot). It respects the 50/hour demo rate limit and resumes where it stopped.
- `UNSPLASH_ACCESS_KEY` is used only by that script. Pages never call the API; images load from Unsplash's CDN (`images.unsplash.com`) at the size each screen needs, as AVIF/WebP.
- Each photo's download endpoint is pinged once (`tracked: true`), and visible credits ("Photo by … on Unsplash") appear on the hero, the Chatbot/RAG panel and industry pages, per the API guidelines.
