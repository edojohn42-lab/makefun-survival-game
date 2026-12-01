# EMBERWAKE — Seven Nights to the Light

[![make.fun · best-survival-game-20261130-2200](https://make.fun/badge/best-survival-game-20261130-2200.svg)](https://make.fun/bounty/best-survival-game-20261130-2200?utm_source=github&utm_medium=readme&utm_campaign=best-survival-game-20261130-2200)
[![rank](https://make.fun/badge/best-survival-game-20261130-2200/edojohn42-lab/makefun-survival-game/rank.svg)](https://make.fun/bounty/best-survival-game-20261130-2200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-survival-game-20261130-2200)
[![reward](https://make.fun/badge/best-survival-game-20261130-2200/edojohn42-lab/makefun-survival-game/reward.svg)](https://make.fun/bounty/best-survival-game-20261130-2200?utm_source=github&utm_medium=readme&utm_campaign=best-survival-game-20261130-2200)


A 3D survival game for make.fun's *Make the best survival game* bounty
(`best-survival-game-20261130-2200`), built fresh for this competition.

You are the keeper's apprentice, washed ashore on a tidal island when your
supply skiff wrecked. The old lighthouse on the point has been dark for years.
A rescue packet passes at dawn on **Day 8** — but only a lit beacon will bring
her in. Survive **7 days and 7 nights**, rebuild the light, and be standing by
it when the ship comes.

By day the island is generous: six named zones of palms, pines, sulfur flats
and tidal caves to gather from. By night it collects: **the Hollow** come down
from the pines, and only firelight turns them back. Fire is warmth, safety,
cooking and light at once — and it eats the same wood your walls need.

**The watch in numbers:** 6 zones · 14 resources · 22 recipes · 10 structures ·
6 creatures · 4 weathers · 10 Keeper's Lessons · 7 nights · 1 light to save you.

## Play

Open `game/index.html` from any static server (or run `node serve.ts` and visit
http://localhost:8080). Desktop Chrome, keyboard + mouse:

- **WASD** move · **SHIFT** sprint · **SPACE** dodge roll · **mouse** aim
- **Left click** use tool / attack / eat · **E** gather & interact
- **F** tend fire, repair, light the lamp · **Q** bandage
- **TAB** craft · **C** build · **M** island chart · **1–6** hotbar · **ESC** pause

A full watch runs about fifteen minutes: gather and build by day, hold the
fires by night, choose a Keeper's Lesson at each dawn, fetch the lamp oil from
the Tidal Caves after the Day-6 storm, and light the lamp on the seventh night.

## Layout

- `main.ts` — the hand-in program: copies `game/` + `screenshots/` to the
  output directory and writes `dossier.json` with `vendor/makefun-game.ts`.
- `game/` — the game itself: `index.html`, single-job ES modules under
  `game/src/` (world, weather, fire, creatures, gathering, crafting, building,
  hud, screens, audio, render, main), three.js vendored minified under
  `game/vendor/`, and the Anton display font under `game/fonts/`. No network
  requests at runtime; every sound is synthesized WebAudio.
- `screenshots/` — the four entry screenshots, real renders staged through the
  game's own `?shot=cover|craft|night|dawn` hook.
