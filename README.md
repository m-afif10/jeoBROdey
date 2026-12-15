# jeoBROdey 5.0.3 — Navigation & Readability

**Release candidate.** This update is based on the complete 5.0.2 archive. Compare with any later Codex or local edits before replacing files. It is a strictly in-person trivia party game. Classic Party uses one shared screen. Connect Party uses phones as controllers in the same room; Firebase synchronizes those controllers.

## Install an update (recommended)

1. Back up the current GitHub repository and any custom question edits. Make a branch or a backup copy before replacing files.
2. Extract `jeoBROdey-5.0.3-upgrade.zip`.
3. Replace the matching files at the **root** of your existing repository, and add `navigation503.css`. Do not upload the ZIP itself. Do not put the files inside an extra subfolder.
4. Keep the existing `firebase-config.js` and existing published Firebase rules. The upgrade intentionally excludes both files. It also preserves the existing unchanged assets, license and other runtime files.
5. Commit, deploy to GitHub Pages and reload the site. The service worker uses a new cache version. If an older cached page remains, close all game tabs and reopen; use browser site-data controls only if needed and back up local presets first.
6. Test a local Classic game and a small Connect Party match before replacing a version used at an event. The new extended network features are OFF by default.

## Fresh installation

Extract `jeoBROdey-5.0.3-full.zip` and upload the files at the repository root. The included `firebase-config.js` is a **placeholder**, not your live configuration. To enable Connect Party, use the existing project web configuration and published rules, following CONNECT-SETUP.md. Never put a service account or private key in a public repository. Do not replace a working configuration with the placeholder.

## 5.0.3 interface changes

- Main-menu Category Library: wide responsive card grid, centered incomplete rows, bilingual search, topic selector and result count.
- Classic Party setup: separate Teams, Players, Rules and Power-ups views with progress indicators, Back/Next and preserved selections. Disabled power-ups skip their selection step. Existing Connect Party host setup remains unchanged.
- Quick team preset panel: save/manage via the existing preset manager; directly load saved team names, colors, symbols and players. Panel moves below team inputs on narrow screens.
- Power-ups: selected/available groups, timing and effect explanations, visible usage counts, per-team progress and selection counter; retained existing random and confirmation logic.
- Category selection: compact topic/type dropdowns, reset filters, selected-only view and less crowded fixed selected-category tray; existing favorites, recent, collections, sorting and filtered random selection preserved.
- Board: subtle white outlines around category columns and point tiles; unchanged bronze, silver and gold colors.
- Question: live stage fills available height with centered question and lower Reveal Answer button, keeping existing Ready/countdown behavior and normal scrolling for long content.
- Opening credits: dedicated original audio independent of game music/SFX settings, no in-credit mute controls, gesture gate for browser autoplay, accessible Skip/Escape, fade to the menu and restored normal music preference. Device-level mute still applies.
- Version label and cache bumped to 5.0.3. Question bank, existing Firebase files and published rules are unchanged.
- Desktop and mobile Chromium harness smoke tests passed; actual deployment, live Firebase, Safari, offline/service-worker and broad media/layout regression testing remain unverified.

## Existing 5.0.2 content

- 97 categories, 1,188 questions, 1,038 multiple-choice sets.
- 120 original new questions across 10 new categories: Photography; Maps & Navigation; Story Detective; Inside Your Computer; Materials & Recycling; Airport & Travel; Measurement Lab; Shopping Math; Audio Pattern Memory; Pixel Picture.
- All 1,068 original question IDs, original answers, existing choices, media, mechanics and point values preserved. 316 existing questions gained choice sets. 52 original Arabic prompts were revised; one ambiguous English word clue was clarified without changing its answer. 16 questions have curated reversible prompts.
- New media is embedded original synthesized audio and SVG images. No extra media hosting required.
- Three/four/six choice preference chooses the largest supported count when a question has fewer valid distractors. Binary questions, specialist mechanics and some open-answer questions intentionally remain classic.
- Structural validation passes with zero errors and 144 repeated-wording warnings. This is not independent verification of every fact or translation. The existing and new bank still need a human factual and language review before competitive use.

## Main additions

Four refined original SVG mascots, responsive roaming and solid boundaries, rare comedy encounters, non-verbal SFX, reduced-motion behavior, safer introduction visibility and music handling, nine Settings sections, achievements and Party Awards, additional guide examples and actual current/visited screen previews inside the Theme Editor. Existing Quick Fire, Head-to-Head, Mystery Category and streak rules have been reused as Lightning Round, Team Duel, Mystery Tile and Perfect Streak; they are not duplicate events. Enable Reverse Round and Memory Rush under Special Events; Reverse Round is available for curated Classic-format clues, Memory Rush applies to Pixel Picture tiles. The existing locally coordinated, internet-synchronized phone-controller infrastructure is preserved. Remote multiplayer is not a design mode.

## Connect Party extensions

Base Connect Party does not require a rules change. Huddle reminders, player recap, room-preserving rematch, numeric submission import and the optional fastest-correct award use the existing model. The fastest-correct setting applies only to ordinary multiple-choice rounds; automatic scoring requires all eligible votes and a unique earliest correct timestamp. Missing votes and ties remain host-controlled.

The separate optional rules file `jeoBROdey-5.0.2-optional-database.rules.json` adds narrowly scoped paths for mascot emotes, avatars, confidence and captain requests, plus private final answer text. **Do not enable Extended controller features until you have published and tested the optional rules** in a separate test Firebase project or emulator. This build does not deploy or change your Firebase project. The original rules in the full ZIP are byte-for-byte unchanged. Captain abilities are requested on the phone and confirmed on the host to preserve target selection and scoring authority. Private final answer text is not shown on the shared screen until reveal; wager entry still uses the existing host-controlled process. Recap results are room data, not a private online account profile.

## Verification limits

Local browser tests use Chromium with the actual scripts/styles and an in-memory bank/storage fixture because browser navigation/network access was blocked in the test environment. They verify the actual local game engine and UI but do not establish real Firebase connectivity, published rule compilation, Safari, physical phones or TV, service-worker/offline behavior, audio perception or exhaustive long-run mascot collision results. Keep a backup and test before live use. Optional Firebase rules, full Hejazi editorial review, complete factual review, automatic abandoned-room cleanup and every-screen/physical-device regression remain pending. See the separate checkpoint and test report for exact status.

## Source and licenses

HTML, CSS and JavaScript; no build step for GitHub Pages. `qr50.js` uses the QR library described in `QR-LICENSE.txt`. Existing music and media source credits remain in the source. This update does not introduce licensed recordings. All game points are fictional.
