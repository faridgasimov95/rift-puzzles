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
  recentAnswerIds: number[],
): number[] {
  return [...recentAnswerIds, newChampionId].slice(-RECENT_CHAMPION_WINDOW);
};
