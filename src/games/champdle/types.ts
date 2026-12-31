import type { Level } from "../../shared/types/config";

export type CorrectnessDegree = "exact" | "partial" | "miss";

export type YearExact = {
  degree: "exact";
};

export type YearMiss = {
  degree: "miss";
  // Points toward the answer: "higher" means the answer's year is later than the guess
  hint: "higher" | "lower";
};

export type YearCorrectness = YearExact | YearMiss;

export type GuessedChampionCorrectness = {
  roles: CorrectnessDegree;
  resource: CorrectnessDegree;
  rangetype: CorrectnessDegree;
  year: YearCorrectness;
  positions: CorrectnessDegree;
  adaptivetype: CorrectnessDegree;
  gender: CorrectnessDegree;
  regions: CorrectnessDegree;
};

export type Run = {
  level: Level;
  answerId: number;
  guessIds: number[];
  livesLeft: number;
  currentStreak: number;
  recentAnswerIds: number[];
};

export type Status = "playing" | "won" | "lost";
