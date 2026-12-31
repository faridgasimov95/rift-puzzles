import type { Level } from "../../shared/types/config";

export type Records = Record<Level, number>;

export const emptyRecords: Records = {
  easy: 0,
  medium: 0,
  hard: 0,
};

export const updateRecords = function (
  records: Records,
  level: Level,
  streak: number,
): Records {
  if (streak > records[level]) return { ...records, [level]: streak };

  return records;
};
