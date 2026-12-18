# Christmas Game 4 — project routing

This project is its own repository, created at `__solutions/christmas-game-4/` of a workbench. Every
file of this project stays inside this folder, so the folder can be moved anywhere and resumed
from its entry file, `../Agents.md`. While it sits in a workbench, that workbench's first mate
and crew work on it from the workbench root, where the crew, the tools and the template's files
live; none of those belong in this folder.

| Task | Read |
|---|---|
| What is being built and why | `PLAN.md` (this folder) |
| The contract/spec the work must satisfy | *(path)* |
| The deliverable (the app's code) | `../__solutions/` |
| Tests / acceptance floor | *(path)* |
| Run evidence | `../__docs/runs/` *(if the project runs agents)* |
| RAW inputs | `../__references/` — never read raw when a distillate exists in `../__research/` |
| Cross-session facts and gotchas | `../__memory/` (one fact per file) |

## Decisions

<!-- Append settled decisions with dates. Not open questions — those stay in conversation
     until they settle. -->

- 2026-12-17. North Pole Pinball uses classic scripts and Canvas for offline play. Physics runs at 600 Hz. Two chimney hits start multiball.
- 2026-12-17. Both decks share a 480 by 1500 table. The left ramp carries balls above the upper rails. The camera follows the lowest ball. Only the last ball past the village drain ends a turn.
- 2026-12-17. Version 3 pairs each gift across both decks. Krampus patrols the village for 30 seconds. Mode clocks use the fixed physics step and freeze on pause.
- 2026-12-17. Version 3.0.1 caches static table art on resize and caps canvas pixel density at 2. Each animation frame updates up to 120 sparks, 16 rings and 16 labels. Gameplay stays on the fixed physics clock.
- 2026-12-17. Version 3.0.2 removes hit particles, shockwaves and celebration overlays. Keep floating scores, marquee messages, fanfare and chasing LEDs.
