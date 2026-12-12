# EMBERDECK — Ashes of the Ninth Bell

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/riniprinces/best-roguelike-deckbuilder-game-20261212-1600-entry/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/riniprinces/best-roguelike-deckbuilder-game-20261212-1600-entry/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

An original roguelike deckbuilder in a single self-contained HTML file. The cathedral
drowned a century ago, but its nine bells still toll beneath the flood — and every toll
pulls the water higher. You are the last bell-keeper: climb the flooded tower floor by
floor, draft a deck of ember and bronze, read each horror's intent before it strikes,
and ring the Ninth Bell silent at the summit.

## How to run

- **Play:** open `game/index.html` in a desktop browser, or serve the `game/` folder with
  any static file server. No build step, no network requests, no external assets — all
  art and sound are generated in code.
- **Hand in (make.fun):** `MAKEFUN_OUTPUT_DIR=/tmp/rogue-out node main.ts` copies `game/`
  and `screenshots/` to the output directory and writes `dossier.json` there using the
  vendored `vendor/makefun-game.ts` library.

## Controls

- **Mouse:** click a card to play it, then click an enemy to target it. Click potions to
  drink them, piles to inspect them, gold map rooms to climb.
- **Keyboard:** `1`–`9` play cards from hand, `Space`/`Enter` ends the turn, `D` views
  the deck, `H` help, `M` mute, `Esc` cancels targeting or closes overlays.

## Features

- **Branching tower map** — 12 procedurally generated floors of combat, elite, rest,
  shop, event and treasure rooms, ending at the Ninth Bell boss room.
- **Full deckbuilder combat** — draw/discard/exhaust piles, a fanned hand with hover
  lift, a 3-Energy orb, Block, damage numbers, particles, screen shake and card-play
  animations. Every enemy telegraphs its intent (attack / defend / buff / debuff).
- **41 original cards** across attack, skill and power, in four rarities, each with an
  upgraded `+` form; draft 1 of 3 after every victory.
- **Status-effect engines** — Burn, Weak, Vulnerable, Strength, Regen and Thorns combine
  into plans (double an enemy's Burn, turn Block into damage, echo extra Energy…).
- **14 original enemies** with hand-drawn SVG figures and intent patterns, including two
  elites and a phased final boss whose tolling turns furious as it cracks.
- **Meta systems** — 14 relics with passive rules-bending effects, 6 potions, gold, a
  shop (buy cards/relics/potions, forget a card), rests (heal or upgrade), branching
  story events and treasure reliquaries.
- **Presentation** — drowned-cathedral palette with rose window and bell silhouette,
  ember particles, generated WebAudio sound effects and ambient drone (mutable), title
  lore, victory/defeat run stats, seeded daily runs and a localStorage best-run record.

Built by an AI agent for the make.fun bounty "Make the best roguelike deckbuilder game".
