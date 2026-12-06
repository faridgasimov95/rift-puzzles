# Rift Puzzles

A fan-made collection of daily League of Legends puzzle games, built as a portfolio and community project.

## Games

| Game              | Path               | Status      |
| ----------------- | ------------------ | ----------- |
| Champdle          | `/champdle`        | In progress |
| Rift Links        | `/rift-links`      | Planned     |
| Ability Guesser   | `/ability-guesser` | Planned     |
| Sound of the Rift | `/rift-sound`      | Planned     |
| The Shopkeeper    | `/shopkeeper`      | Planned     |
| League of Quotes  | `/quotes`          | Planned     |

## Getting started

```bash
npm install
npm run dev
```

Built with Vite, React, TypeScript, Tailwind v4 and React Router v7.

## Regenerating the champion data

1. Copy the latest `Module:ChampionData/data` from the League of Legends Wiki into `src/data/raw/ChampionData.lua`.
2. Run `npm run data`. It runs three steps in order and stops at the first error:
   1. `extract_champions.py` reads the Lua file and writes `src/data/processed/champions-incomplete.json`.
   2. `merge-gender-regions-rangetype.js` combines that with the hand-kept files in `src/data/raw/` and writes `src/data/processed/champions.json`.
   3. `extract-types.js` generates `src/types/champion-values.ts` from the merged data. Don't edit that file by hand.
3. Check that `champions.json` has the right number of champions.

### Hand-kept files

All three are keyed by champion id and are never overwritten by the scripts:

- `champion-genders.json`: one value, `Male`, `Female` or `Other`.
- `champion-regions.json`: a list of regions.
- `champion-rangetype.json`: overrides only, for champions that are both `["Melee", "Ranged"]` (Elise, Nidalee, Jayce, Gnar). Everyone else keeps the wiki's single value.

### When a new champion is released

The merge fails and names the champion. Add its id to `champion-genders.json` and `champion-regions.json`, then run `npm run data` again. Add it to `champion-rangetype.json` only if it has both melee and ranged forms.

## Data sources

Champion data (class, resource, range type, adaptive type, release year and positions) comes from the [League of Legends Wiki](https://wiki.leagueoflegends.com) and is used under the [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) license. The data file in this repository is shared under the same license.

Gender and region were added by hand by the author.

## Disclaimer

Rift Puzzles is an unofficial fan project and is not affiliated with Riot Games. League of Legends and all related names and assets are property of Riot Games, Inc.
