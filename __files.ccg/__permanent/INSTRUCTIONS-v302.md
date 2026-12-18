# Task Instructions: Remove All Hit Sparks & Heavy Overlays from North Pole Pinball (`v3.0.2`)

## Goal

The player is still experiencing lag from sparks in **North Pole Pinball** (`__solutions/js/art.js`, `__solutions/js/game.js`, `__solutions/js/main.js`, `__solutions/css/game.css`). Completely remove all hit sparks, shockwave rings, and heavy celebration overlays so gameplay stays silky smooth at all times while preserving the 2-level table, minigames, DMD marquee, chasing cabinet LEDs, and sound effects.

## Exact Removals & Simplifications

1. **Remove ALL hit sparks & shockwave rings (`__solutions/js/game.js` + `__solutions/js/art.js`):**
   - Delete `G.sparks`, `G.rings`, and `impact(...)` completely from `game.js` (and remove spark/ring loops from `tickFx`, keeping only `G.effects` floating score-text cleanup).
   - Delete the entire `c.globalCompositeOperation = "lighter"` rings + sparks drawing block from `art.js`.
   - Remove the 11 exploding spark dots (`for (let i = 0; i < 11; i++) dot(...)`) from `G.effects` in `art.js` — draw ONLY crisp floating score text labels (`ink` 1–2px shadow + colored text)!
   - Remove the `"spark"` sound trigger on flipper hits in `game.js` (and `"spark"` case if unused in `main.js`) so rapid flipper hits don't spawn extra noise filter nodes.
2. **Remove heavy CSS `.firework` DOM overlays (`__solutions/js/art.js` + `__solutions/css/game.css`):**
   - Remove `document.createElement("div")` `.firework` DOM spawning in `art.js` and `G.fireworks` state if unused, and remove `.firework` / `@keyframes bloom` CSS `repeating-conic-gradient` + `mask` animation in `css/game.css` (these cause expensive full-viewport compositor repaints). Keep celebrations crisp via the DMD marquee banner + audio fanfare!
3. **Keep LED bulbs ultra-lightweight (`__solutions/js/art.js`):**
   - Draw arch LEDs and side-rail LEDs as single crisp bulbs + tiny white center highlights (do not call `halo()` double-circles on every bulb in the loop), keeping the chasing festive color lightshow super fast!
4. **Keep Everything Else Intact:**
   - Keep the 2-level 4-flipper layout (Workshop Loft + Snowy Village + safe upper drop + UP ramp + bottom-only drain).
   - Keep all minigames & arcade modes (**Gift Frenzy**, **Krampus Boss Battle**, **Skill Shot**, **Combo Chain**, **Ball Saver**, **3-Ball Multiball**), **Arcade DMD Marquee**, cached offscreen backdrop (`bgCache`), and all remaining Web Audio SFX & toggleable holiday music (`M` / `N`).
   - Update `Changelog.md` (`v3.0.2`) and append a dated entry to `__workflows/route.md`.
   - Keep `.nojekyll`, root `index.html`, `Agents.md`, `CLAUDE.md`, `treehouse.toml`, and `.no-mistakes.yaml` untouched.

## Mandatory Verification & Delivery

1. Run `node --check` on every `.js` file under `__solutions/`.
2. Confirm **zero** occurrences of `sparks`, `rings`, `globalCompositeOperation`, `shadowBlur`, or `firework` remain anywhere under `__solutions/`.
3. Run an offline Chrome (`file://`) verification test in `__files.codex/__temp/` verifying:
   - Zero console or page errors.
   - All 2-level + minigame + ball-save + 4-flipper behaviors still pass.
   - Measure `G.draw()` timing across 60 frames during Multiball + Gift Frenzy + Krampus Boss (`avg < 2 ms`).
   - Save `v302-clean.png` under `__files.codex/__temp/`.
4. Commit cleanly on `fm/pinball-remove-sparks`, push to `origin`, open a Pull Request (`gh pr create --base master --head fm/pinball-remove-sparks ...`) at most once, and write one line to `.fm/STATUS.txt`:
   `done <PR-URL-or-NO_PR> <short-commit-hash> North Pole Pinball v3.0.2 — <summary + avg draw ms>`
