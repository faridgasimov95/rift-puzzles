import type {
  AdaptiveType,
  Gender,
  Position,
  RangeType,
  Region,
  Resource,
  Role,
} from "./champion-values";

export interface Champion {
  id: number;
  name: string;
  roles: Role[];
  resource: Resource;
  rangetype: RangeType[];
  year: number;
  positions: Position[];
  adaptivetype: AdaptiveType;
  gender: Gender;
  regions: Region[];
}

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
