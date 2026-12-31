import type { Level } from "../../shared/types/config";

export const RECENT_CHAMPION_WINDOW = 50;

export type Difficulty = {
  maxGuesses: number;
  lives: number;
};

export const difficulties: Record<Level, Difficulty> = {
  easy: { maxGuesses: 10, lives: 3 },
  medium: { maxGuesses: 8, lives: 2 },
  hard: { maxGuesses: 6, lives: 1 },
};
