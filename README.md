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
2. Run `src/scripts/extract_champions.py` to produce `src/data/processed/champions-incomplete.json`.
3. Run `node src/scripts/merge-gender-regions.js` to combine it with the hand-kept `src/data/raw/champion-genders.json`, `src/data/raw/champion-regions.json` and `src/data/raw/champion-rangetype.json`. It fails if any champion is missing a field.

   If a new champion was released, the script will stop and name it. Add its id to both files (gender is `Male`, `Female` or `Other`; region and rangetype are lists) and run it again.

4. Check that the output `src/data/processed/champions.json` has the right number of champions.

## Data sources

Champion data (class, resource, range type, adaptive type, release year and positions) comes from the [League of Legends Wiki](https://wiki.leagueoflegends.com) and is used under the [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) license. The data file in this repository is shared under the same license.

Gender and region were added by hand by the author.

## Disclaimer

Rift Puzzles is an unofficial fan project and is not affiliated with Riot Games. League of Legends and all related names and assets are property of Riot Games, Inc.
