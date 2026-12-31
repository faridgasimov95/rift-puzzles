import type { Records } from "../games/champdle/records";
import { LEVEL_LABELS, LEVELS, type Level } from "../shared/types/config";

type DifficultySelectProps = {
  onSelect: (level: Level) => void;
  records: Records;
};

export default function DifficultySelect({
  onSelect,
  records,
}: DifficultySelectProps) {
  return (
    <div className="flex gap-2">
      {LEVELS.map((level) => (
        <button
          key={level}
          type="button"
          onClick={() => onSelect(level)}
          className="flex w-full justify-between"
        >
          {LEVEL_LABELS[level]}
          <span>Best: {records[level]}</span>
        </button>
      ))}
    </div>
  );
}
