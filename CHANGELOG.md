# Changelog

## 5.0.3 — Navigation & Readability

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

## 5.0.2 — The Party Experience (integrated release candidate)

- Integrated the full 5.0.1 archive with the new party layer, not a separate demo.
- Added 10 categories, 120 questions, 436 more choice sets in total, 52 Arabic prompt edits, one clarified English clue and 16 curated reverse prompts. All original IDs, answers, existing choices, media, mechanics and values are retained.
- Added first-paint credits guard, gesture-aware hum, cinematic arrival transition and quieter non-verbal mascot cues.
- Added refined SVG mascot playground, collision avoidance, scene reactions, smaller context placements, reduced-motion handling and awards.
- Reused existing event scoring for Lightning, Duel, Mystery and streaks; added optional Reverse and Memory Rush.
- Added nine settings sections, actual-screen theme preview, guide examples for ten abilities and party awards/rematch.
- Added huddle, recap, automatic eligible numeric import, optional fastest-correct scoring and optional extended controller support with separate rule migration.
- Kept Firebase config and existing rules unchanged. The upgrade ZIP excludes them. New network paths are disabled by default pending live verification.
- Passed source syntax, bank schema and local Chromium smoke/regression tests. See separate test report for limitations.

# 5.0.1 — Completion & Polish

- Rainbow Rush rounded logo, 0.85-second cycle, thick outline, depth and gloss; speed setting.
- Static monochrome credits with new synthesized cues subject to browser audio restrictions; smoother menus and SVG icons.
- Wide responsive team lobby, connected setup flow, filtered private category voting, phone progress/results, numeric import and fastest-correct display.
- 321 additional choice sets and 78 Arabic prompt edits; all 1,068 original IDs, English prompts, answers and media preserved.
- Expanded theme previews and guide demonstrations.
- Preserve existing Firebase configuration and published rules; no licensing change.
- 31 scripted Chromium checks passed; real Firebase and remaining completion work are explicitly listed in README.
