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

export type GuessedChampionCorrectness = {
  roles: CorrectnessDegree;
  resource: CorrectnessDegree;
  rangetype: CorrectnessDegree;
  year: CorrectnessDegree;
  positions: CorrectnessDegree;
  adaptivetype: CorrectnessDegree;
  gender: CorrectnessDegree;
  regions: CorrectnessDegree;
};
