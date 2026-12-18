# Phase 6 — Accessibility and cross-device review

**Date:** 2026-12-18  
**Status:** **PASS for the audited local routes and interactions.** Full WCAG conformance is not claimed; actual browser UI zoom and spoken screen-reader review remain open.  
**Environment:** Local Next.js development server only. No staging or production site was accessed.

## Coverage and results

| Check | Coverage | Result |
|---|---|---|
| Rendered automated accessibility | axe-core 4.14.1, WCAG 2.0 A/AA, WCAG 2.1 A/AA, WCAG 2.2 AA, and best-practice rule tags on Chrome 158 and Firefox across `/`, `/about`, `/contact`, `/industries/healthcare`, `/services/ai-voice-agents`, `/work`, `/privacy`, `/terms`, `/blog` | **0 violations** in the final run on all nine routes in each browser. Chrome was checked with reduced motion and the dark theme; `/about` was additionally checked in both light and dark themes. Firefox used reduced-motion emulation. Full per-route results: [Chrome JSON](phase-6-browser-results.json), [Firefox JSON](phase-6-firefox-results.json). |
| Contrast | Rendered axe color-contrast checks above, plus `npm run contrast` over shipped light/dark tokens and surfaces | **Pass.** The token gate now checks the accent text color at 4.5:1 on the page, raised surface, and panel in both themes. All existing pairs also passed. |
| Keyboard and focus | Chrome homepage: initial Tab, skip link activation, 14 further Tab stops and focus outlines. Firefox homepage: skip link, Enter and Space on the primary menu, Escape close and focus return | **Pass.** First Tab reaches “Skip to content”; activation moves focus to `main`. All sampled tab stops showed an outline. Firefox opened the menu with Enter and Space; Escape closed it and returned focus to its trigger. Chrome Escape also closed the mobile menu. |
| Landmarks and accessible names | Chrome accessibility tree plus rendered landmark/name review on the route sample | **Pass on sampled routes.** Each route had one `main`; the skip link and main target were present and focusable. “How we build it” links now include their service name in the screen-reader label. Animated text exposes stable hidden text instead of an invalid `aria-label` on a generic span. |
| Touch and responsive layout | Chrome touch emulation at 390×844 CSS px; homepage viewport checks at 320, 768, and 1440 CSS px | **Pass.** A touch opened the mobile menu. Document scroll width did not exceed the viewport width, and the H1 stayed within viewport width at all three CSS widths. |
| Reduced motion | Chrome media emulation and Firefox `ui.prefersReducedMotion` preference on the route sample | **Pass for the tested preference path.** Both browsers reported `prefers-reduced-motion: reduce`; no separate motion toggle or every animation state was audited. |
| Browser and build regression | Chrome and Firefox rendered checks; `npm run contrast`; `npm run build`; `npm run lint`; `git diff --check` | **Pass.** The optimized build compiled, type-checked, and generated all 103 static pages. Lint reported 0 errors and 43 existing warnings. |

Automated checks cover common structure, names, contrast, keyboard semantics, target-size rules where the axe rule applies, and related WCAG criteria. They do not establish conformance for every WCAG 2.2 AA success criterion or every route/state.

## Corrections

- Replaced the invalid accessible label on animated generic text with an `aria-hidden` visual value and a stable screen-reader-only value.
- Added service-specific screen-reader context to repeated “How we build it” links.
- Gave the empty visual table header a screen-reader-only name.
- Changed the `/work` metric cards from malformed definition-list markup to a labelled list.
- Added skip links and focusable `main` targets to `/privacy` and `/terms`; added the missing focus target to the shared portfolio shell.
- Replaced fixed dark-theme ink colors in the homepage industry summary with theme-aware text tokens.
- Added a dedicated contrast-safe accent text token while retaining the existing accent fill. Updated the portfolio accent to clear contrast on the darkest rendered panel.

These edits preserve page structure and visible copy. Visible color adjustments are limited to text/status colors needed for contrast.

## Screenshots

- [Homepage, desktop Chrome](phase-6-screenshots/home-chrome.png)
- [Contact, desktop Chrome](phase-6-screenshots/contact-chrome.png)
- [About, light theme](phase-6-screenshots/about-light-chrome.png) and [dark theme](phase-6-screenshots/about-dark-chrome.png)
- [Homepage, 320px](phase-6-screenshots/home-320-chrome.png) and [768px](phase-6-screenshots/home-768-chrome.png)
- [Homepage mobile menu after touch](phase-6-screenshots/home-mobile-touch-chrome.png)
- [Firefox browser-zoom attempt](phase-6-screenshots/home-firefox-zoom-attempt-unapplied.png) — this is an unzoomed screenshot and is retained only as evidence of the attempted check.

## Unresolved limitations

- **Actual browser UI zoom:** Ctrl+plus attempts in headed Firefox and headless browser drivers did not change `innerWidth`, `devicePixelRatio`, or `visualViewport.scale`. No real 200% browser-zoom result or screenshot was obtained. CSS viewport checks above are not a substitute.
- **Spoken screen reader:** Chrome’s accessibility tree was inspected for roles and computed names, but no spoken NVDA, JAWS, or Orca session was completed. Orca is installed; its settings command reported a read-only dconf store in this session.
- **Browser/device range:** Firefox and Chrome were tested. Safari/WebKit, a physical phone/tablet, and assistive-technology/browser combinations were not available in this run. Touch was emulated in Chrome rather than tested on hardware.
- **Scope:** Only the nine listed routes and sampled states were run locally. Other routes, all interactive states, production/staging behavior, and user-specific browser settings remain unverified.

Do not interpret this local sample as a formal accessibility certification or as evidence about production.
