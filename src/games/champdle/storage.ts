import type { Records } from "./records";
import type { Run } from "./types";

export interface ChampdleStorage {
  loadRun: () => Promise<Run | null>;
  saveRun: (run: Run) => Promise<void>;
  clearRun: () => Promise<void>;
  loadRecords: () => Promise<Records | null>;
  saveRecords: (records: Records) => Promise<void>;
}
