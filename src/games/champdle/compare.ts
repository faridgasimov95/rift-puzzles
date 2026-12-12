import { areArraysEqual, areArraysPartiallyEqual } from "../../shared/arrays";
import type { Champion } from "../../shared/types/champion";
import type {
  CorrectnessDegree,
  GuessedChampionCorrectness,
  YearCorrectness,
} from "./types";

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

export const compareChampions = function (
  correct: Champion,
  guessed: Champion,
): GuessedChampionCorrectness {
  const rolesCorrect = getArraysEqualityDegree(correct.roles, guessed.roles);

  const resourceCorrect =
    correct.resource === guessed.resource ? "exact" : "miss";

  const rangetypeCorrect = getArraysEqualityDegree(
    correct.rangetype,
    guessed.rangetype,
  );

  const yearCorrect: YearCorrectness =
    correct.year === guessed.year
      ? { degree: "exact" }
      : {
          degree: "miss",
          hint: correct.year > guessed.year ? "higher" : "lower",
        };

  const positionsCorrect = getArraysEqualityDegree(
    correct.positions,
    guessed.positions,
  );

  const adaptivetypeCorrect =
    correct.adaptivetype === guessed.adaptivetype ? "exact" : "miss";

  const genderCorrect = correct.gender === guessed.gender ? "exact" : "miss";

  const regionsCorrect = getArraysEqualityDegree(
    correct.regions,
    guessed.regions,
  );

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
