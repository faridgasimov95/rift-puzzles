import type {
  Champion,
  GuessedChampionCorrectness,
  YearCorrectness,
} from "../types/champion";
import { areArraysEqual, areArraysPartiallyEqual } from "./helpers";

export const compareChampions = function (
  correct: Champion,
  guessed: Champion,
): GuessedChampionCorrectness {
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

  const yearCorrect: YearCorrectness =
    correct.year === guessed.year
      ? { degree: "exact" }
      : {
          degree: "miss",
          hint: correct.year > guessed.year ? "higher" : "lower",
        };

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
