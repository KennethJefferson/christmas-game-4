# Task Instructions: Upgrade North Pole Pinball (`christmas-game-4`) to Multilayered 2-Tier Pinball (`v2.0.0`)

## Goal

Upgrade the existing **North Pole Pinball** game (`__solutions/index.html`, `__solutions/css/game.css`, `__solutions/js/game.js`, `__solutions/js/art.js`, `__solutions/js/main.js`) into a **2-tier multilayered vertical pinball table** (classic *Devil's Crush* / *Sonic Spinball* style) with:
- An **Upper Level** above with its own full pair of **Upper Flippers**.
- A **Lower Level** below with its own distinct playfield, targets, bumpers/slingshots, and second full pair of **Lower Flippers**.
- **Critical Life / Ball Drain Rule:** Falling past the Upper Level's center gap or outlanes does **NOT** lose a ball/life — the ball drops cleanly down onto the **Lower Level**! A player **only loses a life (ball)** when a ball drains past the **bottom-most (Lower Level)** flippers (and the ball turn only ends when all active balls have drained from the bottom-most level).

## Required Multilayer Architecture & Mechanics

1. **Two Connected Vertical Decks (`480 × 1460` to `480 × 1500` playfield viewed through the `480 × 800` table viewport):**
   - **Upper Level (Workshop Loft — Top Deck):**
     - Upper arch with `X-M-A-S` rollover lanes, 3 glowing Ornament Pop Bumpers, Chimney Lock (`LOCK 1/2` -> `MULTIBALL!` 3-ball chaos + `10,000` pt Jackpots), Star Spinner, upper guide rails/inlanes, and **Upper Flippers** (left & right).
     - When a ball falls through the Upper Level's center gap (between the Upper Flippers) or upper side return chutes, it drops cleanly down onto the **Lower Level** with a soft drop chute effect & `"LOWER DECK"` callout (never losing a life!).
   - **Lower Level (Snowy Village Floor — Bottom-Most Deck):**
     - Distinct snowy/festive visual palette & lighting so the player immediately feels which deck they are on.
     - Lower festive targets/bumpers (e.g., lower toy bumpers or sleigh targets), the **Candy-Cane Drop Target Bank** (clearing grants `+1× BONUS` and Extra Ball on first clear), twin **Peppermint Slingshots**, angled inlanes/outlanes, **Lower Flippers** (left & right), and the **ONLY Drain** at the very bottom below the Lower Flippers!
   - **Two-Way Flow Between Levels:**
     - **Plunger Launch:** Launches up the full-height right shooter lane straight to the Upper Level's top arch (`X-M-A-S` rollover bank), so every ball begins on the Upper Level.
     - **Return UP Ramps (`▲ UPPER`):** Include one or two clearly marked glowing UP Ramp lanes on the Lower Level (e.g., left and/or right upper-orbit shots) that boost any ball entering them cleanly right back UP onto the Upper Level (`"UPPER DECK!"` callout + boost sound)!
   - **Flippers & Controls:**
     - Both Upper Flippers and Lower Flippers respond crisply to the existing controls (`Z` / `←` / `A` for left flippers, `/` / `→` / `D` for right flippers, plus touch/click halves).
     - Keep `dt = 1/600` sub-stepped circle-vs-capsule physics so balls never tunnel through any wall, divider, or either set of flippers, and never get trapped between decks.
2. **Smooth Vertical-Tracking Camera & Updated HUD:**
   - Smoothly scroll/pan the `480 × 800` viewport vertically along the 2-tier table to track the active ball (and during Multiball, prioritize the **lowest active ball** near the Lower Flippers or smoothly frame active action so you never lose a ball blind!).
   - Add a **Deck** readout (`UPPER` / `LOWER`) in the left HUD panel (`index.html` + `main.js`), and update the right **Table guide** panel to explain the 2-tier layout and UP Ramps.

## Non-Negotiable Portability & Hygiene Rules

- Strictly 2D, 100% offline `file://` safe:
  - **NO `<script type="module">`**, **NO `fetch()` / `XMLHttpRequest`**, **NO external CDNs/fonts/assets**.
  - Wrap `localStorage` calls in `try { ... } catch (_) {}`.
  - Keep Web Audio unlocked on first gesture with `M` (Sound) and `N` (Music) toggles.
- **Do NOT edit** `Agents.md`, `CLAUDE.md`, `treehouse.toml`, or `.no-mistakes.yaml`.
- Keep `.fm/` out of git; `__files.codex/__temp/` is already gitignored.
- Update `README.md`, `Useage.md`, `Changelog.md` (add `v2.0.0`), `__workflows/PLAN.md`, and append a dated decision to `__workflows/route.md`.
- Zero secrets, zero local paths (`C:\...`), zero AI co-author trailers.

## Mandatory Verification & Delivery

1. Run `node --check <file>` on every `.js` file under `__solutions/`.
2. Confirm zero `type="module"`, `fetch(`, `XMLHttpRequest`, or external `http://`/`https://` URLs under `__solutions/`.
3. Run a headless Chrome `file://` verification script in `__files.codex/__temp/` verifying:
   - Zero console or page errors.
   - Plunger launches onto the **Upper Level**.
   - Both **Upper Flippers** and **Lower Flippers** (4 flippers total) exist and move when flipping.
   - Dropping a ball past the Upper Level transitions it onto the **Lower Level WITHOUT losing a life/ball** (`G.number` stays 1, ball remains in `G.balls`).
   - Hitting the Lower Level **UP Ramp** boosts the ball back up to the Upper Level.
   - Draining past the **bottom-most Lower Level** DOES end the ball (`G.mode === "bonus"` -> advances to Ball 2).
   - Capture screenshots `title-v2.png`, `upper-deck.png`, and `lower-deck.png` under `__files.codex/__temp/`.
4. Commit all changes cleanly on branch `fm/multilayer-pinball`, push to `origin`, and open a Pull Request against `master` (`gh pr create --base master --head fm/multilayer-pinball ...`) — attempt PR creation at most once.
5. Write one final line to `.fm/STATUS.txt`:
   `done <PR-URL-or-NO_PR> <short-commit-hash> North Pole Pinball v2.0.0 — <one-sentence summary>`
   (or `blocked <reason>`).
