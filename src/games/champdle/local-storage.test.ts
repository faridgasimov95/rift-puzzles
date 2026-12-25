/**
 * @vitest-environment jsdom
 */
import { beforeEach, expect, test } from "vitest";
import { localChampdleStorage } from "./local-storage";
import type { Run } from "./types";
import { emptyRecords, type Records } from "./records";

const generateRun = function (answerId: number): Run {
  return {
    level: "easy",
    answerId: answerId,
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
  const run = generateRun(123);
  await localChampdleStorage.saveRun(run);
  expect(await localChampdleStorage.loadRun()).toEqual(run);
});

test("clearRun makes loadRun return null again", async () => {
  const run = generateRun(123);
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

test("corrupted text under the records key gives emptyRecords", async () => {
  localStorage.setItem("rift-puzzles:champdle:records", "not json");
  expect(await localChampdleStorage.loadRecords()).toEqual(emptyRecords);
});

test("the two keys don't affect each other", async () => {
  const run = generateRun(123);
  await localChampdleStorage.saveRun(run);
  const records = generateRecords();
  await localChampdleStorage.saveRecords(records);
  expect(await localChampdleStorage.loadRun()).toEqual(run);
  await localChampdleStorage.clearRun();
  expect(await localChampdleStorage.loadRecords()).toEqual(records);
});

test("saving run twice overwrites", async () => {
  const runFirst = generateRun(123);
  await localChampdleStorage.saveRun(runFirst);
  const runSecond = generateRun(321);
  await localChampdleStorage.saveRun(runSecond);
  expect(await localChampdleStorage.loadRun()).toEqual(runSecond);
});

test("valid JSON with the wrong shape gives null for the run", async () => {
  const wrongJSON = JSON.stringify({ foo: 1 });
  localStorage.setItem("rift-puzzles:champdle:run", wrongJSON);
  expect(await localChampdleStorage.loadRecords()).toEqual(emptyRecords);
});

test("valid JSON with the wrong shape gives emptyRecords for the records", async () => {
  const wrongJSON = JSON.stringify({ foo: 1 });
  localStorage.setItem("rift-puzzles:champdle:records", wrongJSON);
  expect(await localChampdleStorage.loadRecords()).toEqual(emptyRecords);
});
