[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/3dyulun/spot-difference-01/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/3dyulun/spot-difference-01/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

# Twinlight Atelier — Spot the Difference

A photorealistic spot-the-difference game set in everyday places. Six twin
pictures hang side by side in the atelier — a kitchen counter, a street
market stall, a cosy living room, a café table, a cluttered desk and a
supermarket aisle — and the right-hand twin is never quite the same as the
original. Each scene is one local photo; the differences are small
programmatic edits applied on canvas at exact coordinates, feathered so
their edges vanish. No audio files, no network: everything ships locally.

## How it plays

- Click or tap a difference in either picture to ring it on both twins, with a
  sparkle burst, a score popup and a combo counter for finds in a row.
- The big counter always shows how many you have found and how many remain.
- Each scene hides 8 to 12 differences, drawn from a slightly larger pool and
  shuffled every run, so a replay is a fresh hunt. Difficulty rises by scene.
- The differences are deceptive on purpose: one jar in a row tinted, a
  spatula quietly gone, bananas a shade paler, a knob a touch dimmer. At a
  glance the twins look identical — only careful scanning gives them away.
  Hover for the magnifier.
- A third of every hunt is the hidden tier, buried in everyday patterns:
  one tile in the backsplash grid, one spice jar among nine, one price tag
  on the shelf edge, one tile on the monitor, one book spine on the shelf.
  Hidden finds pay a 100-point bonus, and hints hunt them first.
- Wrong clicks cost a heart, 12 seconds and 40 points. Three hearts, two hints.
- A hint pulses rings on both pictures around one remaining hidden
  difference and costs 150 points.
- Beat the clock for a time bonus, hunt clean for a no-mistake bonus, and earn
  up to three stars per scene. Run out of time or hearts and the scene ends.
- Pick any scene from the strip under the pictures; finished scenes earn a star.

## Controls

- Mouse or touch: click a difference, buttons and scene cards
- `H` hint, `P` pause, `R` restart, `1`–`6` choose scene, `M` mute, `Enter` next scene

## Run it

Serve the `game/` folder with any static server and open `index.html` in
desktop Chrome, for example `python3 -m http.server --directory game` and then
visit the local address it prints. It also plays offline from the files alone.

Hand-in check: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` copies
`game/` and `screenshots/` into `out/` and writes `out/dossier.json`.
Add `?autotest=1` to the game URL to run the built-in logic check, which
proves every scene is winnable through the real marking path.

## Files

- `game/index.html` — page shell, loads only local files
- `game/src/config.js` — layout and tuning constants
- `game/src/scenes.js` — the six scenes, photo paths and difference pools
- `game/photos/` — the six photorealistic scene photos
- `game/src/photo.js` — photo panels and the programmatic difference edits
- `game/src/art.js` — code-drawn painters, fallback if a photo fails to load
- `game/src/world.js` — game state and rules: marking, hints, timer, win/lose
- `game/src/render.js` — HUD, twin panels, found rings, scene strip, overlays
- `game/src/input.js` — mouse, touch and keyboard
- `game/src/particles.js` — sparkle bursts, score popups, wrong-click marks
- `game/src/audio.js` — WebAudio synth sounds, no audio files
- `game/src/shots.js` — screenshot staging and the logic autopilot
- `game/src/random.js` — seeded shuffling for replayable hunts
- `game/src/main.js` — boot, canvas sizing and the frame loop
- `main.ts` — hand-in program writing the dossier
- `screenshots/` — four real renders of the game, cover first
