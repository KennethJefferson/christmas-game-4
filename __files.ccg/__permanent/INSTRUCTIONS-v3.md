# Task Instructions: Upgrade North Pole Pinball (`christmas-game-4`) to v3.0.0 — Flashy Arcade Edition

## Goal

Transform **North Pole Pinball** (`__solutions/index.html`, `__solutions/css/game.css`, `__solutions/js/game.js`, `__solutions/js/art.js`, `__solutions/js/main.js`, plus an optional `__solutions/js/audio.js` classic script) into an electrifying, ultra-juicy **Flashy Arcade Pinball Showpiece (`v3.0.0`)** with interactive minigames, real spark physics, LED lightshows, and layered procedural Web Audio — while **preserving every two-level feature from v2.0.0**:
- Upper Deck (*Workshop Loft*, 2 upper flippers) + Lower Deck (*Snowy Village*, 2 lower flippers).
- Falling past the Upper Deck drops safely onto the Lower Deck (no ball/life lost).
- Left-side glowing UP Ramp boosts balls from Lower Deck back to Upper Deck.
- Only draining past the bottom-most Lower Deck flippers loses a ball (when all active balls drain).
- Smooth vertical-tracking camera prioritizing the lowest active ball.

## Required v3.0.0 Enhancements

### 1. Flashy Visuals, Sparks & Cabinet Lightshows
- **Physics-Driven Sparks & Shockwaves:** Spawn directional particle sparks (velocity, gravity, drag, glowing streak tails) and expanding neon shockwave rings on bumper pops, slingshot snaps, high-speed flipper shots, drop targets, UP ramp boosts, boss strikes, and jackpots.
- **Comet Trails & Sparkle Glints:** Fiery/electric comet trails during high-speed shots, combo chains, multiball, and minigame modes.
- **Animated Cabinet LED Lightshow & Strobe Rails:** Chasing festive LED bulbs along the upper arch and rails that dynamically shift pattern/palette by game state (warm holiday twinkle -> gold combo chase -> rainbow/electric strobe during Multiball & Minigames -> red danger pulse on high nudge heat).
- **Arcade DMD (Dot-Matrix Display) Marquee Banner:** A crisp glowing arcade callout strip (in the HUD or table header) showing animated status banners (`SKILL SHOT!`, `COMBO ×4`, `GIFT FRENZY!`, `KRAMPUS BOSS!`, `BALL SAVED!`, `MULTIBALL!`, `SUPER JACKPOT!`).
- **Impact Juice:** Hit-flash + punchy screen shake on big hits/boss strikes/jackpots, plus celebratory firework bursts across the backdrop on major clears.

### 2. Interactive Holiday Minigames & Arcade Modes (Right on the 2-Level Table!)
- **Minigame A — *Gift Frenzy Hurry-Up*:** Triggered by completing all four `X-M-A-S` rollover lanes (or reaching a `6×` shot combo). Starts a timed 15-second frenzy where glowing festive **Gift Targets** appear across the playfield; hitting them triggers firework bursts, escalating hurry-up bonuses (`+1,500`, `+3,000`, `+5,000`...), and a Frenzy Clear jackpot!
- **Minigame B — *Krampus Boss Battle*:** Triggered by clearing the Candy-Cane Drop Target Bank (or lighting Boss mode). An animated glowing **Krampus Ice Boss** (with a visible 5-HP bar & hit-flash reaction) patrols the arena — bash him directly with the pinball to deplete his 5 HP before time expires for **BOSS DEFEATED + 15,000 PTS + fireworks + bonus burst**!
- **Minigame C — *Plunger Skill Shot + Live Shot Combo Chain*:** On every ball serve, one `X-M-A-S` rollover lane flashes gold as the live **Skill Shot** (`+2,500 SKILL SHOT!` burst); consecutive target/bumper/ramp hits within a short timer build a live **Combo Multiplier** with rising-pitch chimes!
- **Ball Saver (Early Drain Rescue):** Pulsing `BALL SAVE` insert between the bottom-most flippers active for the first 8 seconds after launch and at the start of Multiball — if a ball drains while lit, it auto-launches right back with `"BALL SAVED!"` sparks and fanfare without losing a life!

### 3. Upgraded Procedural Web Audio SFX & 2-Voice Holiday Soundtrack
- Build rich, layered procedural sounds (using Web Audio oscillators + short filtered noise buffers — 100% offline, zero external files):
  - Mechanical **flipper solenoid clacks** (lower thump + crisp click)
  - **Pop bumper thump + bell shimmer**, **slingshot snap**, **sparkle crackles**, **firework booms**
  - **Rising-pitch combo chimes**, **UP ramp turbo whoosh**, **Skill Shot fanfare**
  - **Gift Frenzy hurry-up arpeggio**, **Krampus metallic boss hit & roar**, **Boss Defeat victory fanfare**
  - **Ball Save rescue chime** and **Tilt buzzer**
- Upgrade the toggleable holiday music (`N`) into a richer **two-voice festive melody + bassline** that speeds up slightly during Multiball / Minigames!

## Non-Negotiable Portability & Hygiene Rules

- **Keep `.nojekyll` and root `index.html` untouched** so GitHub Pages continues serving `__solutions/` cleanly!
- Strictly 2D, 100% offline `file://` safe:
  - **NO `<script type="module">`**, **NO `fetch()` / `XMLHttpRequest`**, **NO external CDNs/fonts/assets**.
  - Wrap `localStorage` calls in `try { ... } catch (_) {}`.
  - Keep Web Audio unlocked on first user gesture with `M` (Sound) and `N` (Music) toggles.
- **Do NOT edit** `Agents.md`, `CLAUDE.md`, `treehouse.toml`, or `.no-mistakes.yaml`.
- Keep `.fm/` out of git; `__files.codex/__temp/` is already gitignored.
- Update `README.md` (preserving `https://kennethjefferson.github.io/christmas-game-4/`), `Useage.md`, `Changelog.md` (add `v3.0.0`), `__workflows/PLAN.md`, and append a dated decision to `__workflows/route.md`.
- Zero secrets, zero local paths (`C:\...`), zero AI co-author trailers.

## Mandatory Verification & Delivery

1. Run `node --check <file>` on every `.js` file under `__solutions/`.
2. Confirm zero `type="module"`, `fetch(`, `XMLHttpRequest`, or external `http://`/`https://` URLs under `__solutions/`.
3. Run a headless Chrome `file://` verification script in `__files.codex/__temp/` verifying:
   - Zero console or page errors.
   - Two-level physics preserved (4 flippers, safe upper-to-lower drop without losing a life, UP ramp return, bottom-most drain loses a ball once Ball Save expires).
   - **Ball Saver** rescues an early bottom drain without advancing `G.number`.
   - **Spark particle system** spawns sparks on collisions.
   - Both **Gift Frenzy** and **Krampus Boss Battle** minigames trigger, respond to ball hits, award points, and complete cleanly.
   - Capture screenshots `v3-title.png`, `v3-frenzy.png`, and `v3-boss.png` under `__files.codex/__temp/`.
4. Commit all changes cleanly on branch `fm/pinball-v3-flashy`, push to `origin`, and open a Pull Request against `master` (`gh pr create --base master --head fm/pinball-v3-flashy ...`) — attempt PR creation at most once.
5. Write one final line to `.fm/STATUS.txt`:
   `done <PR-URL-or-NO_PR> <short-commit-hash> North Pole Pinball v3.0.0 — <one-sentence summary>`
   (or `blocked <reason>`).
