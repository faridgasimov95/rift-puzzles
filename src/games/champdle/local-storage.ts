import {
  readStoredData,
  removeStoredData,
  writeStoredData,
} from "../../shared/storage";
import type { Level } from "../../shared/types/config";

import { emptyRecords, type Records } from "./records";
import type { ChampdleStorage } from "./storage";
import type { Run } from "./types";

const RUN_KEY = "rift-puzzles:champdle:run";
const RECORDS_KEY = "rift-puzzles:champdle:records";

const LEVELS = new Set<Level>(["easy", "medium", "hard"]);

const isFiniteNumber = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value);

const isNumberArray = (value: unknown): value is number[] =>
  Array.isArray(value) && value.every(isFiniteNumber);

const isRun = function (value: unknown): value is Run {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const record = value as Record<string, unknown>;

  return (
    typeof record.level === "string" &&
    LEVELS.has(record.level as Level) &&
    isFiniteNumber(record.answerId) &&
    isNumberArray(record.guessIds) &&
    isFiniteNumber(record.livesLeft) &&
    isFiniteNumber(record.currentStreak) &&
    isNumberArray(record.recentAnswerIds)
  );
};

const isRecords = function (value: unknown): value is Records {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const record = value as Record<string, unknown>;

  return (
    isFiniteNumber(record.easy) &&
    isFiniteNumber(record.medium) &&
    isFiniteNumber(record.hard)
  );
};

export const localChampdleStorage: ChampdleStorage = {
  loadRun: async () => {
    const run = readStoredData<unknown>(RUN_KEY);
    return isRun(run) ? run : null;
  },
  saveRun: async (run) => writeStoredData(RUN_KEY, run),
  clearRun: async () => removeStoredData(RUN_KEY),
  loadRecords: async () => {
    const records = readStoredData<unknown>(RECORDS_KEY);
    return isRecords(records) ? records : emptyRecords;
  },
  saveRecords: async (records) => writeStoredData(RECORDS_KEY, records),
};
