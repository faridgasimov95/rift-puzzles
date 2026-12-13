import { championIds } from "../../shared/champion";
import { difficulties, RECENT_CHAMPION_WINDOW, type Level } from "./config";
import type { Run, Status } from "./types";

export const getStatus = function (run: Run): Status {
  if (run.guessIds.includes(run.answerId)) return "won";
  if (run.guessIds.length >= difficulties[run.level].maxGuesses) return "lost";
  return "playing";
};

export const startRun = function (level: Level, answerId: number): Run {
  return {
    level,
    answerId,
    guessIds: [],
    livesLeft: difficulties[level].lives,
    currentStreak: 0,
    recentAnswerIds: [answerId],
  };
};

export const addChampionToRecents = function (
  newChampionId: number,
  recentAnswerIds: readonly number[],
): number[] {
  return [...recentAnswerIds, newChampionId].slice(-RECENT_CHAMPION_WINDOW);
};

export const getNewChampionId = function (
  recentlyUsed: readonly number[],
): number {
  const pool = championIds.filter((id) => !recentlyUsed.includes(id));

  if (pool.length === 0) {
    throw new Error(
      "No champions left to pick: recent list covers all of them",
    );
  }

  return pool[Math.floor(Math.random() * pool.length)];
};
