# Image prompts — images the site still needs

These replace the **stand‑in** images currently on the site. Generate them, send them over,
and I'll drop them in (paths below are where each one goes).

> ⚠️ Several stand‑ins came from `public/agentic-ai/new/` and their original filenames point to
> other companies' websites (Emizentech, TriState Technology, Logix Built, HashStudioz,
> eLearning Industry, "Top 10 Generative AI Companies"). Those are likely copyrighted and
> should be replaced before launch. Images #15/#16 in that folder also show a third‑party
> logo and Microsoft badges, and #17–#19 have text baked in, so they were not used.

**Style for every image (keeps the set consistent):**
- Photorealistic or clean 3D render, soft daylight, high detail.
- Palette: white / warm grey with violet (#5A33D6) and cyan (#3FE0FF) accents.
- **No text, logos, watermarks or readable UI text.**
- Negative prompt: `text, letters, logo, watermark, signature, distorted hands, extra fingers,
  warped faces, cluttered, low resolution`

---

## A. Service page heroes (the big square on each service page)

Format: **1600 × 1600 px**, WebP/JPG. Folder: `public/services/art/`.
Wired in `src/pf/components/sections/service-page-template.tsx` → `HERO_ART`.

| # | File | Page | Current stand‑in (why replace) |
|---|------|------|-------------------------------|
| 1 | `custom-agents-automation.webp` | /services/custom-agents-automation | `robot-chat-laptop.webp` — 768 px, third‑party |
| 2 | `rag-chatbot-development.webp` | /services/rag-chatbot-development | `humanoid-ai-laptop.webp` — 672 px, third‑party |
| 3 | `voice-ai-agents.webp` | /services/voice-ai-agents | `voice-assistant-services.jpg` — 525 px, blurry when large |
| 4 | `generative-ai-development.webp` | /services/generative-ai-development | `genai-hand-hologram.webp` — third‑party |
| 5 | `nextjs-saas-development.webp` | /services/nextjs-saas-development | OK for now, bespoke is better |
| 6 | `cms-ecommerce.webp` | /services/cms-ecommerce | OK for now |
| 7 | `technical-consulting-mvp.webp` | /services/technical-consulting-mvp | OK for now (wide crop) |
| 8 | `api-development-integration.webp` | /services/api-development-integration | OK for now (wide crop) |

**1 — Custom agents & automation**
> A friendly white humanoid robot and a young professional working side by side at a bright
> desk, the robot handing over a neatly completed stack of translucent holographic task cards,
> thin cyan lines linking the cards to a laptop, email and calendar icons as simple glowing
> shapes. Square composition, subject centred, soft daylight office, violet accent lights.

**2 — RAG chatbot development**
> A glowing translucent chat assistant orb floating above an open laptop, thin light beams
> connecting it to a neat arc of floating documents, PDFs and knowledge cards (abstract, no
> readable text), one card highlighted as the cited source. Bright white desk, soft lavender
> background, square composition, clean 3D render.

**3 — Voice AI agents**
> Close‑up of a modern smartphone on a light desk showing a simple sound‑wave visual, a soft
> cyan voice waveform rising out of the screen into the air and forming a ribbon that reaches a
> headset beside it, a calendar card floating nearby (appointment booked). Bright, airy,
> square composition, photorealistic product shot.

**4 — Generative AI development**
> An open human hand palm‑up on a light background with a small constellation of floating
> glass tiles above it — image, document, code brackets, chart, music note shown as simple
> shapes — connected to a softly glowing central AI core in violet and cyan. Square, centred,
> high‑key studio lighting, clean 3D render.

**5 — Next.js SaaS development**
> A sleek laptop and a monitor on a white desk showing a clean light‑theme SaaS dashboard
> (abstract cards and charts, no readable text), soft shadows, a plant and a coffee cup, morning
> light. Square composition, photorealistic.

**6 — CMS & e‑commerce**
> A tablet showing a minimal storefront grid of product cards next to a laptop showing a
> content editor with image blocks (abstract, no readable text), a small parcel box and
> product swatches on a light desk. Bright, square, photorealistic.

**7 — Technical consulting & MVP**
> Two consultants and a founder at a whiteboard wall covered in pastel sticky notes and a
> simple roadmap of boxes and arrows (no readable text), a laptop prototype on the table,
> daylight studio. Square composition, photorealistic, optimistic.

**8 — API development & integration**
> Abstract clean 3D illustration of white rounded app blocks connected by glowing cyan pipes
> through a central violet hub, small data packets travelling along the pipes, light grey
> background, soft shadows. Square, isometric, minimal.

---

## B. "Pick a problem and we'll suggest where to begin" background

File: `public/agentic-ai/market-helper-bg.webp` — **1600 × 1200 px**.
Wired in `src/components/MarketHelper.tsx` (stand‑in: `robot-human-analytics.webp`, third‑party).

> A business owner and a friendly white robot advisor standing in front of a large bright
> screen showing a world map with a few highlighted regions and simple route lines (no text),
> the robot pointing at one region as if suggesting where to start. Daylight office, soft
> violet and cyan accents, calm open space on the left for text. Photorealistic.

---

## C. About page — Core capability rows (optional upgrade)

Format: **1600 × 1000 px**. Wired in `src/pf/data/capabilities.ts` (`image` per entry).
Only needed if you want bespoke art; current images work.

- **Digital FTE / AI employees** — a calm white robot at a desk in a bright office closing a
  ticket on a laptop while a human colleague gives a thumbs‑up in the background.
- **Embedded agent engineers** — an engineer sitting inside a client's team at a shared desk,
  pair‑programming with a teammate, a small robot arm on the desk, daylight.
- **Voice agents** — a headset on a white desk with a soft cyan waveform floating above it and
  a phone showing an incoming‑call glow.
- **RAG / knowledge assistants** — floating documents forming a neat arc around a glowing
  assistant orb above an open laptop.
