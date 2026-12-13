import { expect, test } from "vitest";
import { getNewChampionId } from "./run";
import { championIds } from "../../shared/champion";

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
