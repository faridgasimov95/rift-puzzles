import { expect, test } from "vitest";
import { emptyRecords, updateRecords } from "./records";

test("higher streak updates that exact level", () => {
  expect(updateRecords(emptyRecords, "hard", 3)).toEqual({
    easy: 0,
    medium: 0,
    hard: 3,
  });
});

test("same streak does not update records", () => {
  expect(updateRecords(emptyRecords, "hard", 0)).toBe(emptyRecords);
});

test("lower streak does not update records", () => {
  const records = { ...emptyRecords, hard: 5 };
  expect(updateRecords(records, "hard", 2)).toBe(records);
});

test("does not modify the records it receives", () => {
  updateRecords(emptyRecords, "hard", 3);
  expect(emptyRecords.hard).toBe(0);
});
