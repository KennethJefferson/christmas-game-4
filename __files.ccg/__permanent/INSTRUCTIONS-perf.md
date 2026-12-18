# Task Instructions: Fix Spark & Rendering Slowdown in North Pole Pinball (`v3.0.1`)

## Problem Diagnosed

Players hit frame-rate slowdown during heavy spark bursts (fireworks, combos, bumper chains, Gift Frenzy, Krampus Boss) due to three bottlenecks in `__solutions/js/art.js`, `__solutions/js/game.js`, and `__solutions/js/main.js`:
1. **`art.js` invokes `c.shadowBlur` (`glow()`) ~370+ times per frame** — including on **every single spark** in `G.sparks`, all 25 arch LEDs, ~80 visible side-rail LEDs, cottage windows, pop bumpers, gifts, boss, UP arrows, BALL SAVE, marquee, and floating text labels. On CPU/software/2D Canvas, `shadowBlur` runs a full Gaussian blur per draw call and tanks frame times.
2. **Uncapped sparks updated inside the 600 Hz physics loop (`game.js`):** `G.sparks` has no max cap (`celebrate()` spawns 108 sparks at once) and updates 10× per 60 Hz frame instead of once per animation frame.
3. **Static playfield redrawn from scratch every frame (`art.js`):** 320 snow dots, 40 `✦` `fillText` calls, gradients, pine tree, slingshot bases, chimney brickwork, and cottages are repainted every single frame.

## Required Performance Fixes (Keep All Flashy Looks!)

### 1. Eliminate ALL `c.shadowBlur` (`glow()`) Calls in Per-Frame Drawing (`__solutions/js/art.js`)
- Remove `glow(...)` / `c.shadowBlur` from `G.draw()` hot paths completely (zero `c.shadowBlur` calls per frame!).
- **Sparks (inside `c.globalCompositeOperation = "lighter"`):**
  - Cull sparks outside `[G.camera - 40, G.camera + 840]`.
  - Replace `glow(p.color, 6)` with a fast two-pass halo streak: soft outer glow pass (`lineWidth = 5` at `alpha * 0.28`) + crisp bright core (`lineWidth = 2` at full `alpha`) — looks even hotter and costs zero blur!
- **LEDs, Pop Bumpers, Gifts, Boss, Windows, UP Arrows, BALL SAVE, Marquee & Floating Labels:**
  - Replace `shadowBlur` with lightweight concentric semi-transparent halo shapes (`dot`/`box` at low `globalAlpha`) and a crisp 1–2 px dark offset shadow pass for floating labels (`text(label, x, y + 2, ..., ink)` then colored text).

### 2. Cache Static Playfield Background onto an Offscreen Canvas (`__solutions/js/art.js`)
- Pre-render the static playfield frame, gradient, 320 stars/dots, static pine tree, slingshot bases, chimney brickwork, and static cottage bodies/windows onto a single offscreen `480 × 1500` canvas once at startup / resize (cap backing DPR scale at `Math.min(devicePixelRatio || 1, 2)` for `#land` and `#table` so 4K/3x screens don't multiply fill-rate unnecessarily).
- In `G.draw()`, blit only the visible `800`-tall slice in one `c.drawImage(bgCache, ...)` call (taking care of the backing scale factor cleanly!).

### 3. Move Particle FX Updates to 60 Hz & Cap Particle Budgets (`__solutions/js/game.js`, `__solutions/js/main.js`)
- Cap `G.sparks` at **120** (drop oldest or evict when full), `G.rings` at **16**, and `G.effects` at **16**.
- Move `G.sparks`, `G.rings`, and `G.effects` updates out of 600 Hz `G.step()` into a new `G.tickFx(frameDt)` helper called **once per animation frame** in `main.js` (respecting `G.paused` and clamped `frameDt`), keeping all physics & gameplay 100% deterministic.

### 4. Preserve Everything Else & Update Docs
- Keep all v3.0.0 gameplay, 2-level 4-flipper mechanics, Skill Shot, Gift Frenzy, Krampus Boss, Ball Saver, DMD marquee, Web Audio SFX/music, `.nojekyll`, and root `index.html` completely intact.
- Do NOT edit `Agents.md`, `CLAUDE.md`, `treehouse.toml`, or `.no-mistakes.yaml`.
- Add a concise `v3.0.1` performance-fix entry to `Changelog.md`.
- Zero `type="module"`, zero `fetch()`, zero external links, zero local paths, zero AI co-author trailers.

## Mandatory Benchmark & Chrome Verification (`file://`)

1. Run `node --check` on every `.js` file under `__solutions/`.
2. Confirm zero `shadowBlur` calls remain inside `art.js` hot render paths.
3. Run an offline Chrome (`file://`) benchmark test in `__files.codex/__temp/`:
   - Trigger **heavy sparks (`celebrate` + multiple `impact` bursts -> ~120 active sparks) + Multiball + Gift Frenzy + Krampus Boss**,
   - Measure `G.draw()` execution time over 60 animation frames via `performance.now()`,
   - Verify average `G.draw()` time is **< 4 ms** (and p95 < 8 ms) with **zero console/page errors**,
   - Verify all two-deck + minigame + ball-save behaviors still pass,
   - Capture `v3-perf.png` under `__files.codex/__temp/` showing sparks, glow, boss/frenzy, and marquee looking crisp.
4. Commit cleanly on `fm/pinball-spark-perf`, push to `origin`, open a Pull Request (`gh pr create` at most once), and write one line to `.fm/STATUS.txt`:
   `done <PR-URL-or-NO_PR> <short-commit-hash> North Pole Pinball v3.0.1 — <measured avg draw ms and fix summary>`
