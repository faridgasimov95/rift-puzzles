import { useEffect, useState } from "react";
import { localChampdleStorage } from "./local-storage";
import { emptyRecords } from "./records";
import type { Run } from "./types";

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

  return { loading, run, records };
};
