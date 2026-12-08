import type { Champion, GuessedChampionCorrectness } from "../types/champion";
import {
  areArraysEqual,
  areArraysPartiallyEqual,
  findChampionById,
} from "./helpers";

const compareResult = function (
  correctId: number,
  guessesId: number,
): GuessedChampionCorrectness {
  const correct: Champion = findChampionById(correctId)!;
  const guessed: Champion = findChampionById(guessesId)!;

  const rolesCorrect = areArraysEqual(correct.roles, guessed.roles)
    ? "exact"
    : areArraysPartiallyEqual(correct.roles, guessed.roles)
      ? "partial"
      : "miss";

  const resourceCorrect =
    correct.resource === guessed.resource ? "exact" : "miss";

  const rangetypeCorrect = areArraysEqual(correct.rangetype, guessed.rangetype)
    ? "exact"
    : areArraysPartiallyEqual(correct.rangetype, guessed.rangetype)
      ? "partial"
      : "miss";

  const yearCorrect = correct.year === guessed.year ? "exact" : "miss";

  const positionsCorrect = areArraysEqual(correct.positions, guessed.positions)
    ? "exact"
    : areArraysPartiallyEqual(correct.positions, guessed.positions)
      ? "partial"
      : "miss";

  const adaptivetypeCorrect =
    correct.adaptivetype === guessed.adaptivetype ? "exact" : "miss";

  const genderCorrect = correct.gender === guessed.gender ? "exact" : "miss";

  const regionsCorrect = areArraysEqual(correct.regions, guessed.regions)
    ? "exact"
    : areArraysPartiallyEqual(correct.regions, guessed.regions)
      ? "partial"
      : "miss";

  return {
    roles: rolesCorrect,
    resource: resourceCorrect,
    rangetype: rangetypeCorrect,
    year: yearCorrect,
    positions: positionsCorrect,
    adaptivetype: adaptivetypeCorrect,
    gender: genderCorrect,
    regions: regionsCorrect,
  };
};
