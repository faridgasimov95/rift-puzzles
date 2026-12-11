import championsJson from "../data/processed/champions.json";
import type { Champion, CorrectnessDegree } from "../types/champion";

export const champions = championsJson as Champion[];

export const findChampionById = (id: number): Champion | undefined =>
  champions.find((champion) => champion.id === id);

export const areArraysEqual = <T>(
  a: readonly T[],
  b: readonly T[],
): boolean => {
  if (a.length !== b.length) return false;

  const sortedA = [...a].sort();
  const sortedB = [...b].sort();

  return sortedA.every((val, index) => val === sortedB[index]);
};

export const areArraysPartiallyEqual = <T>(
  a: readonly T[],
  b: readonly T[],
): boolean => {
  return a.some((val) => b.includes(val));
};

export const getArraysEqualityDegree = <T>(
  correct: readonly T[],
  guessed: readonly T[],
): CorrectnessDegree => {
  const result = areArraysEqual(correct, guessed)
    ? "exact"
    : areArraysPartiallyEqual(correct, guessed)
      ? "partial"
      : "miss";

  return result;
};
