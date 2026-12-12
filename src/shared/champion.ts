import championsJson from "../data/processed/champions.json";
import type { Champion } from "./types/champion";

export const champions = championsJson as Champion[];

export const championIds = champions.map((c) => c.id);

export const findChampionById = (id: number): Champion | undefined =>
  champions.find((champion) => champion.id === id);
