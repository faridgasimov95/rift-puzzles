import { expect, test } from "vitest";
import {
  addGuess,
  getNewChampionId,
  getStatus,
  isGameOver,
  nextRound,
  startRun,
} from "./run";
import { championIds } from "../../shared/champion";
import type { Run } from "./types";

const loseRound = function (run: Run): Run {
  let i = 0;
  let current = run;
  while (getStatus(current) === "playing") {
    current = addGuess(current, i);
    i++;
  }

  return current;
};

test("never returns a recently used champion", () => {
  const recentlyUsed = championIds.slice(-50);

  for (let i = 0; i < 1000; i++) {
    const newChampId = getNewChampionId(recentlyUsed);
    expect(recentlyUsed).not.toContain(newChampId);
  }
});

test("throws error when all champions are recent", () => {
  const recentlyUsed = championIds;
  expect(() => getNewChampionId(recentlyUsed)).toThrow();
});

test("game is over after loss on hard mode", () => {
  const lostRun = loseRound(startRun("hard", 1111));
  expect(isGameOver(lostRun)).toBe(true);
});

test("game is not over after loss on easy mode with 3 lives", () => {
  const lostRun = loseRound(startRun("easy", 1111));
  expect(isGameOver(lostRun)).toBe(false);
});

test("streak goes up by 1 next round after a win", () => {
  const newRun = startRun("medium", 1111);
  const wonRun = addGuess(newRun, 1111);
  const nextRun = nextRound(wonRun, 123);

  expect(nextRun.currentStreak).toBe(1);
  expect(nextRun.guessIds).toEqual([]);
  expect(nextRun.answerId).toBe(123);
  expect(nextRun.recentAnswerIds).toContain(123);
});

test("nextRound after a loss drops lives left by 1", () => {
  const newRun = startRun("medium", 1111);
  const lostRun = loseRound(newRun);
  const nextRun = nextRound(lostRun, 123);

  expect(nextRun.currentStreak).toBe(0);
  expect(nextRun.guessIds).toEqual([]);
  expect(nextRun.answerId).toBe(123);
  expect(nextRun.recentAnswerIds).toContain(123);
  expect(nextRun.livesLeft).toBe(1);
});

test("nextRound mid-round returns the run unchanged", () => {
  const newRun = startRun("medium", 1111);
  const sameRun = nextRound(newRun, 123);

  expect(sameRun).toEqual(newRun);
});

test("addGuess after the round ended throws", () => {
  const newRun = startRun("medium", 1111);
  const wonRun = addGuess(newRun, 1111);

  expect(() => addGuess(wonRun, 123)).toThrow();
});
