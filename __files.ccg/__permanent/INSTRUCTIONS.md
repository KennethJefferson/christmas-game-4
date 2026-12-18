# Task Instructions: 2D Festive Arcade Pinball (`christmas-game-4`)

## Goal & Game Concept

Build an authentic, ultra-juicy **2D Festive Arcade Pinball** game using multi-file **HTML, CSS, and JavaScript** that runs completely offline without any server, Node runtime, or build step. Anyone should be able to double-click `__solutions/index.html` (`file://`) in a modern desktop browser and play immediately.

This repository is **public** on GitHub and will be shown off live at a Zoom Christmas meetup!

### Core Gameplay Design (2D Holiday Pinball)
- **Rock-Solid Sub-Stepped 2D Pinball Physics:**
  - Run multiple physics sub-steps per frame (e.g., 8–12 sub-steps per 60 Hz step) with circle-vs-segment/capsule/arc/circle collision and swept flipper angular-velocity impulse so the ball **never tunnels** through walls or flippers and shoots crisply off flipper tips depending on timing!
  - Full classic playfield layout: right-side plunger shooter lane with one-way gate into the upper arch, dual bottom flippers, angled inlanes & dangerous outlanes, center drain, and upper rollover lanes (`X-M-A-S` lanes that advance the bonus multiplier!).
- **Tactile Pinball Controls:**
  - **Left Flipper:** `Z`, `←`, or `A` (plus optional left-side click/tap)
  - **Right Flipper:** `/`, `→`, or `D` (plus optional right-side click/tap)
  - **Plunger Launch:** Hold & release `Space` or `↓` (visual spring compression + launch meter!)
  - **Table Nudge:** `Shift` or `↑` (left/up/right micro-impulse to save drains, with **DANGER / TILT** warning meter so spamming freezes flippers until the ball drains!).
- **Rich Festive Table Features & Multiball:**
  - **3 Ornament Pop Bumpers** in the upper triangle that flash, recoil, and kick the ball energetically.
  - **Twin Peppermint Slingshots** above the flippers with crisp rebound kick.
  - **Candy-Cane Drop Target Bank** (knock down all targets to light Bonus X / Extra Ball).
  - **Spinning Star Gate** in the upper lane that spins rapidly on pass-through for ticking bonus points.
  - **North Pole Chimney Lock -> 3-Ball Holiday Multiball!** Spell/hit the lock target or orbit chute to lock balls and unleash **3 simultaneous pinballs** with flashing festive lightshow, double scoring, and jackpots!
  - **3-Ball Arcade Match** (+ achievable Extra Ball) with end-of-ball bonus tally (`Base Bonus x Multiplier`) and high-score table.

## Non-Negotiable Portability & `file://` Rules

All playable game files MUST live under `__solutions/` (`__solutions/index.html`, `__solutions/css/*.css`, `__solutions/js/*.js`).

1. **NO `<script type="module">`!** Use classic `<script defer src="js/..."></script>` tags sharing one clean namespace object on `window` (e.g., `window.HolidayPinball = window.HolidayPinball || {};`).
2. **NO `fetch()` or `XMLHttpRequest`** to load local files.
3. **NO external CDNs, Google Fonts, external images, or external audio.** Everything must work 100% offline.
4. **Safe `localStorage`:** Wrap all `localStorage` calls in `try { ... } catch (_) {}`.
5. **Web Audio API:** Initialize `AudioContext` on the first user gesture, with Sound (`M`) and Music (`N`) toggles (mechanical flipper clacks, bumper thumps, slingshot snaps, spinner ticks, chime bells, multiball fanfare + toggleable holiday tune).

## Quality & Polish Bar

- Crisp HiDPI (`window.devicePixelRatio`) responsive HTML5 2D Canvas, `dt` clamping (`Math.min(dt, 0.05)`).
- Glowing cabinet/table lighting: illuminated table inserts, flashing arrow guides, ball trails during high-speed/multiball shots, spark bursts, floating score callouts (`JACKPOT!`, `MULTIBALL!`, `2X BONUS`).
- Title/attract lightshow overlay, Pause (`P`/`Esc`), Restart (`R`), Mute (`M`), Music (`N`), and final score/stats card with instant replay.

## Repository Layout & Hygiene (Public Repo)

Follow `.fm/PLAYBOOKS.md`.
- **Do NOT edit** `Agents.md`, `CLAUDE.md`, `treehouse.toml`, or `.no-mistakes.yaml`.
- **Keep `.fm/` out of git**; add `__files.codex/__temp/` to `.gitignore` if saving browser verification scripts/screenshots there.
- Update `__workflows/PLAN.md` and append dated decisions under `## Decisions` in `__workflows/route.md`.
- Write clean root docs: `README.md` (title, concept, features, controls, **"How to Play: open `__solutions/index.html` directly — no server required"**), `Useage.md`, and `Changelog.md` (`v1.0.0`).
- Zero secrets, zero local paths (`C:\...`), zero AI co-author trailers.

## Self-Verification & Delivery

1. Run `node --check <file>` on every `.js` file under `__solutions/`.
2. Verify zero `type="module"`, `fetch(`, `XMLHttpRequest`, or external `http://`/`https://` URLs under `__solutions/`, and confirm all `index.html` links resolve.
3. Open `__solutions/index.html` via `file://` in headless Chrome (if available) to verify zero console/page errors, test plunger launch, flippers, bumpers, scoring, pause, and save screenshots under `__files.codex/__temp/`.
4. Commit cleanly on branch `fm/christmas-game-4-build` and push to `origin`.
5. Attempt `gh pr create --base master --head fm/christmas-game-4-build --title "..." --body "..."` **at most once** (if GitHub's PR API returns a server error, do NOT retry repeatedly — branch push is enough).
6. Write one final line to `.fm/STATUS.txt`:
   `done <PR-URL-or-NO_PR> <short-commit-hash> <Game Title — one-sentence summary>`
   (or `blocked <reason>`).
