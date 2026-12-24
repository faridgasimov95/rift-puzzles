/**
 * @vitest-environment jsdom
 */
import { beforeEach, expect, test } from "vitest";
import { localChampdleStorage } from "./local-storage";
import type { Run } from "./types";
import { emptyRecords, type Records } from "./records";

const generateRun = function (): Run {
  return {
    level: "easy",
    answerId: 123,
    guessIds: [111, 222],
    livesLeft: 2,
    currentStreak: 10,
    recentAnswerIds: [321, 432],
  };
};

const generateRecords = function (): Records {
  return {
    easy: 10,
    medium: 5,
    hard: 1,
  };
};

beforeEach(() => {
  localStorage.clear();
});

test("loadRun returns null when nothing is saved", async () => {
  const run = await localChampdleStorage.loadRun();
  expect(run).toBeNull();
});

test("saveRun then loadRun returns an equal run", async () => {
  const run = generateRun();
  await localChampdleStorage.saveRun(run);
  expect(await localChampdleStorage.loadRun()).toEqual(run);
});

test("clearRun makes loadRun return null again", async () => {
  const run = generateRun();
  await localChampdleStorage.saveRun(run);
  await localChampdleStorage.clearRun();
  expect(await localChampdleStorage.loadRun()).toBeNull();
});

test("loadRecords returns emptyRecords when nothing is saved", async () => {
  const run = await localChampdleStorage.loadRecords();
  expect(run).toEqual(emptyRecords);
});

test("saveRecords then loadRecords returns the same records", async () => {
  const records = generateRecords();
  await localChampdleStorage.saveRecords(records);
  expect(await localChampdleStorage.loadRecords()).toEqual(records);
});

test("corrupted text under the run key gives null", async () => {
  localStorage.setItem("rift-puzzles:champdle:run", "not json");
  expect(await localChampdleStorage.loadRun()).toBeNull();
});
