# LAB SPOT — Spot the Difference

A cozy science-laboratory spot-the-difference game: two near-identical
pictures side by side (ORIGINAL and CHANGED), gold markers on the
differences you found, and a counter of how many are still hiding.

- 3 named levels (Morning Potion Shelf, Bubble Experiment, Midnight
  Inventory), 10 differences each — 30 in all
- 90-second racing clock with progress bar, 3 hints per level
- Score +100 per find, time bonus, wrong tap −5 seconds / −25 score
- Confetti celebration with fanfare when a level is cleared, trophy
  celebration at the end
- Robot assistant, lab cat in safety goggles, bubbling flasks, potion
  shelf, chalkboard, microscope — one cohesive laboratory world
- Touch, mouse and keyboard (arrows move the target, Tab switches
  picture, Enter taps, H hint, R restart, P pause)
- Static files only, plays offline in a desktop or phone browser

## Layout

- `game/` — the playable game (`index.html`, `style.css`,
  `src/data.js`, `src/scene.js`, `src/engine.js`)
- `screenshots/` — real renders of the game's own code
- `main.ts` — hand-in program: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json` with the vendored
  make.fun library
- `?shot=play|level2|level3|hint` poses the game for screenshots;
  `?selftest=1` runs the built-in logic checks

## Run locally

```sh
python3 -m http.server 8080 --directory game
# then open http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build the dossier
```
