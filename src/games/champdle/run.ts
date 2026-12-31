import { championIds } from "../../shared/champion";
import type { Level } from "../../shared/types/config";
import { difficulties, RECENT_CHAMPION_WINDOW } from "./config";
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

export const addGuess = function (run: Run, guessId: number): Run {
  if (getStatus(run) !== "playing")
    throw new Error("The game has already ended.");

  return {
    ...run,
    guessIds: [...run.guessIds, guessId],
  };
};

export const nextRound = function (run: Run, nextAnswerId: number): Run {
  const status = getStatus(run);
  if (status === "playing") return run;

  const next = {
    ...run,
    answerId: nextAnswerId,
    guessIds: [],

    recentAnswerIds: addChampionToRecents(nextAnswerId, run.recentAnswerIds),
  };

  if (status === "won") {
    return { ...next, currentStreak: run.currentStreak + 1 };
  }

  return { ...next, livesLeft: run.livesLeft - 1, currentStreak: 0 };
};

export const isGameOver = function (run: Run): boolean {
  return (
    run.livesLeft <= 0 || (getStatus(run) === "lost" && run.livesLeft <= 1)
  );
};
