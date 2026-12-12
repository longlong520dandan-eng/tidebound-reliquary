# Tidebound Reliquary 🌊

[![make.fun](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/longlong520dandan-eng/tidebound-reliquary/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/longlong520dandan-eng/tidebound-reliquary/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)

A complete, original **roguelike deckbuilder** that runs **offline in a desktop
browser from static files** — no build step, no network requests, no external
assets. All art is CSS/emoji drawn in the page itself and all sound is
synthesized with WebAudio.

Dive a sunken cathedral across **9 flooded floors**: chart a path on a
branching room map (battles, elites, rest alcoves, a wreck merchant, strange
events), draft a card after every fight, read each enemy's telegraphed
**intent**, spend **3 energy** per turn from a 5-card **hand** — and silence
the **Abyssal Cantor** at the bottom. Death is permanent; every dive builds a
different deck.

## How to play

Open `game/index.html` in any modern desktop browser (double-click works)
and hit **Begin the Dive**.

| Control | Action |
|---|---|
| Click a glowing room | Descend into it (map screen) |
| Click a card | Play it (single-target attacks then ask for a target) |
| Click an enemy | Target it with the selected card |
| Keys `1`–`9` | Play the card in that hand slot |
| `E` / End Turn button | End your turn — enemies act on their shown intents |
| `D` / Deck button | Inspect your deck |
| `Esc` | Cancel card selection / close overlay |
| Draw / Discard piles | Click to inspect those cards |

## What's inside

- **Branching map** — 9 floors of connected rooms; every route is reachable,
  elites guard relics, a rest alcove waits before the boss.
- **21 original cards** — attacks, skills and powers across common/rare/epic,
  with upgrades, poison, vulnerable, weak, strength, block, draw, energy,
  exhaust and area attacks.
- **Enemy intents** — every foe telegraphs attack / defend / buff / weaken
  before you commit your energy; intents cycle through each foe's move set.
- **Deck building** — draft 1 of 3 after each fight, buy cards and relics in
  shops, upgrade at rest sites, gamble in events, collect 6 passive relics.
- **Full run loop** — HP, gold and relics persist between rooms; seeded runs
  (seed shown in the footer, `?seed=` supported), victory and death screens
  with run stats, one-click new dive.

## Build / run

Requires Node 22+ for the hand-in step (the game itself needs nothing):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# copies game/ and screenshots/ into out/ and writes out/dossier.json
# then open out/game/index.html (or game/index.html directly) in a browser
```

## Project layout

```
main.ts                 Node entry point: copies game/ + screenshots/ to the
                        output directory and writes dossier.json there
vendor/makefun-game.ts  make.fun kit library, copied unchanged
game/index.html         The entire game (single self-contained file)
screenshots/            Real screenshots of the game running
README.md               This file
LICENSE                 MIT
```
