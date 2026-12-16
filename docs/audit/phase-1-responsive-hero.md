# Phase 1 — Responsive hero integrity and hydration consistency

**Status:** PASS for verified local scope.  
**Branch:** `codex/asnexa-local-remediation`  
**Environment:** Local Next.js 16.4.6 development server (`127.0.0.1:49152`), headless Chrome 158.0.8127.88. No staging/production checks.

| Field | Result |
|---|---|
| Phase / status | Phase 1 — **PASS** locally. |
| Audit findings | B-02 was reproduced before the change at 768/1024/1440px. A-04 React hydration mismatch was reproduced in dev with reduced-motion emulation and traced to `ServiceShowcase` making server HTML depend on a browser-only reduced-motion value. |
| Changes | Removed the large-screen no-wrap rule and constrained the H1 to its available width in `src/components/HeroStage.tsx`. Made `ServiceShowcase`'s initial motion style deterministic across server/client render; reduced-motion users still receive a zero-duration transition. |
| Visual impact | Necessary correction only: long hero titles now wrap within the viewport. Brand fonts, size scale, color, animation, imagery, CTA and section layout remain. The wrap at 768/1024/1440 is the intentional fix. |
| Verification | `npm run lint` PASS (0 errors; 46 existing warnings elsewhere). `npm run build` PASS under approved elevated local execution. `npm run contrast` PASS in light/dark. Local CDP test recorded all seven rotating H1 states at 320, 375, 768, 1024, 1440 CSS px and a 720 CSS px/DPR2 zoom-equivalent. Reduced-motion dev console recheck: no React hydration mismatch; the Motion library's generic reduced-motion advisory remains. |
| Before vs after | Before: `phase-0-screenshots/asnexa-phase0-{320,375,768,1024,1440}.png`; after: `phase-1-screenshots/asnexa-after-{320,375,768,1024,1440}.png`. Before, title clipped at 768/1024/1440. After, all tested titles fit and document horizontal scroll width did not exceed viewport width in all six conditions. No real browser-UI zoom was available; DPR2 with half-width CSS viewport was used as a zoom-equivalent. |
| Regressions | No new lint or contrast failures. `npm run no-gradients` remains a repository-wide failure: 270 existing gradient hits, including unchanged pages/components; this change adds no gradients. Full visual comparison is scoped to the home hero, not all site templates. |
| Gate | B-02 responsive criterion PASS locally. A-04 home-page development hydration mismatch PASS after correction; staging/production-wide verification remains pending. |
| Rollback | Revert only `src/components/HeroStage.tsx` and `src/components/ServiceShowcase.tsx` to restore their prior behavior. Remove this report and its screenshot folder to discard evidence artifacts. |
| Next action | Proceed to Phase 2 local mock enquiry testing. Keep staging/production checks marked pending. |

## Responsive heading evidence

All seven distinct text states were observed by letting the existing carousel run. Each state passed at each viewport and device scale:

| Headline state | 320 | 375 | 768 | 1024 | 1440 | 720 CSS px @ DPR 2 |
|---|---:|---:|---:|---:|---:|---:|
| AI Agents That Own The Work, End To End. | PASS | PASS | PASS | PASS | PASS | PASS |
| Digital Teammates Beside Your People. | PASS | PASS | PASS | PASS | PASS | PASS |
| Voice Agents That Answer Every Call. | PASS | PASS | PASS | PASS | PASS | PASS |
| Agents That Greet Every Customer. | PASS | PASS | PASS | PASS | PASS | PASS |
| Assistants That Answer From Your Own Sources. | PASS | PASS | PASS | PASS | PASS | PASS |
| Automations That Run The Work That Repeats. | PASS | PASS | PASS | PASS | PASS | PASS |
| And The Product The Agent Lives In. | PASS | PASS | PASS | PASS | PASS | PASS |

PASS means the H1 bounding box stayed within the CSS viewport and `documentElement.scrollWidth <= innerWidth`. The 720 CSS px/DPR 2 case approximates a 200% zoom layout on a 1440 CSS px device; it is not a browser UI zoom measurement.

## Related baseline tool findings

- The baseline lock was held by the abandoned sandboxed `next-build` process documented in Phase 0; after stopping that process, the full build ran successfully outside the sandbox. No lock file was manually deleted.
- `npm run no-gradients` exited 1 with 270 repository-wide findings, including many untouched existing gradient utilities. This pre-existing project rule conflicts with existing source design; the visual lock takes precedence and no unrelated gradient was removed.
- `npm run contrast` reported all checked token pairs meeting its AA thresholds in both light and dark themes.
