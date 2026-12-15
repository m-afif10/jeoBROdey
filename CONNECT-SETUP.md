# Connect Party — 5.0.2 update notes

**Keep your working Firebase web config and published rules for the ordinary upgrade.** All players must be together in person. Phones support the shared host screen.

The ordinary update needs no Firebase migration. Optional extended controllers require the separately supplied rules file. Back up rules first; use an emulator or separate test project; verify unauthorized reads/writes, wrong team, duplicate/late votes, member identity, avatar bounds, rate-limited emotes, captain requests and final text bounds. Only after successful verification publish the optional rules and enable Settings → Connect Party → Extended controller features before a match. Turn this setting off if the optional features fail; ordinary gameplay continues. Do not revert to the older rules while active rooms contain new avatar or vote fields. End those rooms first. No rules have been published by this build.

# Connect Party — 5.0.1 setup and verification

## Existing working Firebase installation
Keep `firebase-config.js` and the rules currently published on your Firebase Realtime Database. The 5.0.1 upgrade ZIP intentionally contains neither file. It is compatible with the previously supplied 5.0 rules hotfix at the schema level. Category voting uses the already-existing private `order` vote channel; the host filters malformed, duplicate, late or unauthorized ballots. No new public read/write permission or database path is required.

## New installation only
Create a Firebase project, register a web app, enable anonymous authentication and create a locked Realtime Database. Put the Firebase web config object in `window.JEO_FIREBASE_CONFIG` in `firebase-config.js`. The included rules file is the same hotfix as 5.0. Verify its compilation and permissions before publishing. Do not use test-mode rules. Never put a service account private key in GitHub.

## Verification on your deployment
- Hard-refresh all devices, check 5.0.1 footer and start a fresh party. Join two or more phones using the QR or party code.
- Set ready status, assign teams, choose captains, test removal and shuffle. Continue to Game Setup; names and assignments must be preserved. Return to the lobby and verify settings remain. If needed, use the host's allow-joining control before proceeding.
- Open category voting from Categories. Select up to the limit on each phone, submit once, confirm the timer closes votes and the winners enter the board. Check category result display on phones. Host can adjust selections.
- Test MCQ voting, timer, scoring, numbers, ordering and a disconnect/reconnect. End the party and verify new submissions stop.
- In a separate test database or the Firebase emulator, verify a non-host cannot write state, scores, another player's assignments or votes. Test deadline and duplicate rejection. The supplied rules have not been tested against a real Firebase compiler in this environment. Mock browser tests are not a security audit.

Do not expose or share a live party code publicly. Host can delete its room when closing it, but automatic removal of abandoned expired rooms is not implemented.
