import { useEffect, useState } from "react";
import { localChampdleStorage } from "./local-storage";
import { emptyRecords, updateRecords } from "./records";
import type { Run } from "./types";

import {
  addGuess,
  getNewChampionId,
  getStatus,
  isGameOver,
  nextRound,
  startRun,
} from "./run";
import type { Level } from "../../shared/types/config";

export const useChampdle = () => {
  const [loading, setLoading] = useState(true);
  const [run, setRun] = useState<Run | null>(null);
  const [records, setRecords] = useState(emptyRecords);

  useEffect(() => {
    let cancelled = false;
    async function fetchStoredData() {
      const savedRun = await localChampdleStorage.loadRun();
      const savedRecords = await localChampdleStorage.loadRecords();
      if (cancelled) return;
      if (savedRun) setRun(savedRun);
      setRecords(savedRecords!);
      setLoading(false);
    }

    fetchStoredData();

    return () => {
      cancelled = true;
    };
  }, []);

  const start = function (level: Level) {
    const newRun = startRun(level, getNewChampionId([]));
    setRun(newRun);
    localChampdleStorage.saveRun(newRun);
  };

  const guess = function (guessId: number) {
    if (run) {
      const updatedRun = addGuess(run, guessId);
      if (getStatus(updatedRun) === "won") {
        const newStreak = updatedRun.currentStreak + 1;
        const newRecords = updateRecords(records, run.level, newStreak);
        if (newRecords !== records) {
          setRecords(newRecords);
          localChampdleStorage.saveRecords(newRecords);
        }
      }
      setRun(updatedRun);
      localChampdleStorage.saveRun(updatedRun);
    }
  };

  const next = function () {
    if (!run || getStatus(run) === "playing") return;
    if (isGameOver(run)) {
      localChampdleStorage.clearRun();
      setRun(null);
      return;
    }
    const nextRun = nextRound(run, getNewChampionId(run.recentAnswerIds));
    setRun(nextRun);
    localChampdleStorage.saveRun(nextRun);
  };

  return { loading, run, records, start, guess, next };
};
