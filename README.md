# jeoBROdey 5.0.1 — Completion & Polish

## Upgrade an existing 5.0 installation
1. Back up your current GitHub repository and question bank (including personal edits).
2. Extract the 5.0.1 upgrade ZIP. Upload the files inside it to the repository root, replacing the existing runtime files.
3. **Keep your working `firebase-config.js`.** The upgrade deliberately omits that file and `database.rules.json`. No database rules migration is required for this build. Do not replace your published rules or configuration with a blank template.
4. Commit, wait for GitHub Pages to deploy, and hard-refresh the host and every phone. Verify the footer says 5.0.1. Reload stale tabs; do not mix 5.0 and 5.0.1 controllers.
5. Test Classic Party, then create a new Connect Party room and follow CONNECT-SETUP.md. End any old room before upgrading.

A new installation may use the full ZIP, which includes a blank configuration template and the previously supplied rules hotfix. Do not overwrite working settings on an existing deployment. Classic Party needs no Firebase configuration. The browser may require an initial successful online load for offline caching; offline service-worker behavior is not verified in this release.

## Changes
- Rainbow Rush: BRO uses the same typeface as the other letters, 13% larger, thick black outline, depth and a glossy highlight. Default rainbow cycle is 0.85 seconds, adjustable in Appearance. Reduced-motion mode disables the flow.
- Home: restored top controls, SVG icons, softer entrances, floating decorations, slowly moving background, stronger play button and horizontal wide-screen mode cards.
- Static white credits with black modern text. Synthesized credits hum and logo arrival cue, plus menu, connection, player, ready, team assignment, category vote and setup cues. Browser audio autoplay restrictions apply; an interaction is needed before audio can play. Existing Think Tank and match fanfare remain. Optional hover sound is off by default.
- Side-by-side lobby with invitation panel and color-coded live teams, responsive stacking, ready status, team assignment, captain controls, removal, shuffle, and a dedicated action row.
- Connect Party setup now retains connected players and team assignments; flow is lobby → rules → categories → abilities → board. Return to lobby without resetting current settings. The host can reopen joining in the lobby before starting the match.
- Optional live category voting. The host chooses a limit, duration and number of categories from the filtered pool. Phones submit a single private ballot through the existing order-response channel. Host rejects duplicate/out-of-range indices, counts valid votes, resolves ties randomly and can adjust the winning selection. Default 3 votes, 30 seconds, 6 categories. Multiple Choice candidates require at least one supported choice set per tier; individual questions may still fall back to classic.
- Phones show setup progress, team/captain status, voting and aggregate results. Numeric phone responses can be imported before reveal; the captain's value takes priority, otherwise the earliest received value is used. The host confirms scoring. Ordering summaries now show item names; fastest correct MCQ submission is displayed after reveal (not an automatic scoring mode).
- The theme editor has eight distinct representative previews (including lobby, mode selection and phone controller); linked color roles, HSV, HEX, undo/redo and saved themes retained. Guide includes live voting/reconnection chapters and four interactive ability examples (Double, Extra Time, 50:50, Shield).

## Content and checks
87 categories and all 1,068 original IDs, English prompts, answers, media and mechanics are preserved. There are 602 choice sets (321 added in this update; not every set is usable in all formats). 78 Arabic prompts changed in 5.0.1, 757 different from 4.2 cumulatively. Five optional humor alternatives in total. This is a partial expansion and conservative dialect pass, not a completed factual, linguistic or humor review.

Core validator: zero errors; 122 warnings (duplicate prompt warnings and/or other warnings; inspect with Core.validate). All JavaScript files pass syntax checks. Scripted Chromium checks: 12 local + 19 simulated multiplayer = 31 passed, zero page errors in those checks. Mock tests replace Firebase transport with in-memory test data; they do not establish production security or network reliability. Actual Firebase rules file in the full package is byte-for-byte identical to the supplied 5.0 hotfix. No real Firebase connection or publication was attempted.

## Not complete
- Full eligible MCQ bank, factual review, full Hejazi localization, and broader believable bilingual humor.
- Fully live theme previews and a complete interactive handbook for every ability.
- Captain-operated remote abilities, private free-text Final Showdown, automatic fastest-correct scoring, full ordering/numeric result automation, mid-match late joining, automatic cleanup of abandoned expired rooms, and comprehensive multi-device reconnection.
- Live security testing (authorization, duplicate and late submissions), actual cross-device testing, Safari, physical TV and offline service worker testing, and exhaustive regression tests.
- Some legacy interface transitions and controls are unchanged; the setup transition is a softened page transition, not a persistent animated DOM across all stages. Audio cannot be guaranteed to autoplay on initial page load.
- Licensing deferred by project owner; third-party QR license preserved. No new proprietary license or registration.

This is a local tested build, not a verified live production release. Back up and test the upgrade before replacing your public deployment. For your current working Firebase project, use the upgrade ZIP rather than full ZIP.
