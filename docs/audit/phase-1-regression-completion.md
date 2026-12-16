# Phase 1 — Remaining browser regression checks

**Scope:** Follow-up to [Phase 1 responsive hero integrity](phase-1-responsive-hero.md). The verified hero and hydration fixes were preserved. No application source was changed in this follow-up because the checks did not reproduce a site defect.

**Environment:** Local Next.js 16.4.6 dev server at `localhost:49152`; headless Chrome 158.0.8127.88. Tests were run against the home page. Earlier Phase 1 report remains the evidence for responsive CSS widths and the hydration correction.

## Results

| Check | Result | Evidence |
|---|---|---|
| Seven animated hero heading states | PASS — all seven configured states appeared with site motion enabled. | `phase-1-regression-results.json` |
| Mobile portrait, 390 × 844 | PASS — heading bounds fit; document width equals viewport width. | `phase1-regression-after-mobile-landscape.png` (landscape capture); earlier Phase 1 width captures cover portrait |
| Mobile landscape, 844 × 390 | PASS — heading bounds fit horizontally; document width equals viewport width. The hero extends vertically and remains scrollable. | `phase1-regression-after-mobile-landscape.png` |
| 200% layout equivalent, 720 CSS px | PASS — heading fits and document width is 705 px. This is a reduced viewport equivalent, not Chrome UI zoom. | `phase1-regression-after-zoom-equivalent-720px.png` |
| Actual Chrome browser UI at 200% | NOT VERIFIED — four Ctrl+Plus events sent through CDP left `innerWidth` and DPR unchanged. Headless CDP did not apply the browser chrome zoom shortcut. | Attempt captured in `phase1-regression-results.json`; not represented as a successful zoom screenshot |
| Keyboard navigation | PASS for the skip-link flow: focus skip link, press Enter, URL becomes `#main`, focus moves to `main`. The simulated desktop menu Enter event did not open the menu, so that probe is inconclusive and is not treated as a product defect without a real keyboard reproduction. | `phase1-regression-results.json` |
| Theme toggle | PASS — light → dark → light. | `phase1-regression-after-dark.png`, `phase1-regression-after-light.png` |
| Hero CTA | PASS — primary CTA navigates to `/contact` (local page returned 200 during the run). | `phase1-regression-results.json` |
| Hydration | PASS per the existing Phase 1 reduced-motion development-console recheck; no hydration fix was repeated. The first follow-up browser attempt used `127.0.0.1` and hit Next dev-origin HMR blocking; final checks used `localhost`. | [Phase 1 responsive hero integrity](phase-1-responsive-hero.md) |

## Before and after screenshots

- Before hero fix: [`asnexa-phase0-1440.png`](phase-0-screenshots/asnexa-phase0-1440.png)
- After hero fix: [`asnexa-after-1440.png`](phase-1-screenshots/asnexa-after-1440.png)
- Follow-up 720 CSS-pixel zoom-equivalent: [`phase1-regression-after-zoom-equivalent-720px.png`](phase-1-screenshots/phase1-regression-after-zoom-equivalent-720px.png)
- Follow-up landscape orientation: [`phase1-regression-after-mobile-landscape.png`](phase-1-screenshots/phase1-regression-after-mobile-landscape.png)
- Theme captures: [`phase1-regression-after-light.png`](phase-1-screenshots/phase1-regression-after-light.png), [`phase1-regression-after-dark.png`](phase-1-screenshots/phase1-regression-after-dark.png)

## Remaining evidence gap

The requested actual 200% browser UI zoom was not achievable through the available headless CDP control. A real browser UI zoom check remains necessary to close that specific requirement. The 720 CSS-pixel layout check and the earlier DPR2 viewport check are useful responsive evidence, but neither is labeled as actual browser UI zoom.
