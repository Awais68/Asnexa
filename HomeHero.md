# Home hero — image prompts

New background images for the home page hero carousel (`src/content/site.ts` → `hero.slides`).
Each image sits **full width** behind the headline, with a three.js agent‑network animation
drawn over it, so every prompt asks for the same things:

- **Light, bright, daytime scenes only.** No dark rooms, no night, no neon‑on‑black.
- **Left 45% kept calm** (soft wall, window light, blurred background) — the headline sits there.
- **Subject on the right half**, eye level, natural.
- **No text, logos, watermarks, brand names or readable UI text** in the image.
- Palette: soft white, warm grey, pale lavender (#EDE8FF), sky blue (#DDF3FF), with small
  violet (#5A33D6) and cyan (#3FE0FF) accents (lights, screen glow, a mug, a lanyard).

**Output:** 2560 × 1440 px (16:9), JPG or WebP, under ~600 KB after compression.
Name the files as listed below and put them in `public/hero/`. Send them over and I'll wire
them in (the hero currently has a dark scrim for white text; with light photos I'll switch it
to a light scrim and dark headline so the copy stays readable).

Suggested negative prompt for every image:
`dark, night, low-key lighting, neon, cyberpunk, text, letters, logo, watermark, signature,
distorted hands, extra fingers, warped faces, cluttered, oversaturated`

---

## 1. Team briefing — `hero-team-briefing.jpg`
Slide: "AI agents that own the work, end to end."

> Bright modern office, morning sunlight through tall windows, a diverse team of four
> professionals standing around a large wall display in a briefing, one person pointing at a
> clean flowchart of connected nodes (no readable text), a friendly white humanoid robot
> assistant standing with the team and listening. Light wood, white walls, plants. Camera on
> the right two‑thirds, left third soft blurred window light. Photorealistic, 35 mm, shallow
> depth of field, airy, optimistic, editorial corporate photography.

## 2. Agents working — `hero-agents-working.jpg`
Slide: "Automations that run the work that repeats."

> Clean, light‑filled operations studio, three sleek white robots with soft violet accent
> lights working calmly at standing desks, each sorting translucent floating holographic
> cards and documents that flow between them along thin glowing cyan lines, like a relay.
> White and pale lavender interior, daylight, minimal. Subjects on the right, open bright
> space on the left. Photorealistic 3D render, soft global illumination, high detail.

## 3. Robot meeting with a human — `hero-robot-human-meeting.jpg`
Slide: "Assistants that answer from your own sources."

> Sunny glass meeting room, a business woman and a friendly white humanoid robot seated across
> a light oak table having a relaxed conversation, a laptop and a tablet between them showing
> soft abstract charts (no readable text), coffee cups, green plants, city view softly blurred
> behind. Warm natural light, both faces visible in three‑quarter view, placed on the right
> half. Photorealistic, 50 mm lens, gentle bokeh, high‑key lighting.

## 4. Interacting with clients — `hero-client-interaction.jpg`
Slide: "Voice agents that answer every call."

> Bright customer lounge / reception, a smiling client speaking with a sleek white service
> robot that has a small screen face showing a simple sound‑wave icon, a human team member
> standing beside them ready to help (warm handoff), soft daylight, white and lavender
> furniture, plants. Subjects on the right, airy blurred interior on the left. Photorealistic,
> natural colours, inviting, editorial.

## 5. Product team building — `hero-product-team.jpg`
Slide: "And the product the agent lives in."

> Light Scandinavian‑style studio, two developers and a designer collaborating at a long white
> desk with large monitors showing a clean light‑theme dashboard and a mobile app mockup
> (abstract shapes, no readable text), a small white robot arm assistant on the desk, sticky
> notes in pastel colours on a glass wall. Daylight, calm and focused. People on the right
> half. Photorealistic, 35 mm, soft shadows.

## 6. Voice agent at work (optional) — `hero-voice-agent.jpg`

> Bright, minimal call‑centre floor in daylight, rows of empty white desks with headsets, one
> friendly translucent holographic AI assistant figure in soft cyan light handling several
> calls shown as gentle floating sound‑wave ribbons, one human supervisor with a headset
> smiling at a tablet. Clean white architecture, big windows. Photorealistic, high‑key,
> optimistic.

## 7. Knowledge assistant (optional) — `hero-knowledge-assistant.jpg`

> Airy modern library‑meets‑office, light shelves and white walls, a professional at a desk
> asking a question to a softly glowing translucent AI orb above the desk, thin light lines
> connecting the orb to nearby books and document folders (retrieval), morning light.
> Subject right of centre, calm open space left. Photorealistic, soft and bright.

## 8. Workflow automation (optional) — `hero-workflow-automation.jpg`

> Top‑down‑ish three‑quarter view of a bright white workspace where abstract white 3D blocks
> (email, invoice, calendar, chat — shown as simple shapes, no logos or text) move along a
> clean conveyor of glowing cyan paths through small robot stations, a person at the end
> approving one item on a tablet (human in the loop). Pastel lavender and sky‑blue accents,
> soft studio lighting. Clean 3D render, isometric feel, high detail.
