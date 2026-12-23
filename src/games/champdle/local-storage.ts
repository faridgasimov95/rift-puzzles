import {
  readStoredData,
  removeStoredData,
  writeStoredData,
} from "../../shared/storage";
import { emptyRecords, type Records } from "./records";
import type { ChampdleStorage } from "./storage";
import type { Run } from "./types";

const RUN_KEY = "rift-puzzles:champdle:run";
const RECORDS_KEY = "rift-puzzles:champdle:records";

export const localChampdleStorage: ChampdleStorage = {
  loadRun: async () => readStoredData<Run>(RUN_KEY),
  saveRun: async (run) => writeStoredData(RUN_KEY, run),
  clearRun: async () => removeStoredData(RUN_KEY),
  loadRecords: async () => readStoredData<Records>(RECORDS_KEY) ?? emptyRecords,
  saveRecords: async (records) => writeStoredData(RECORDS_KEY, records),
};
