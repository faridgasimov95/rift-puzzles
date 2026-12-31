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
    <div className="flex w-full flex-col gap-3">
      {LEVELS.map((level) => (
        <button
          key={level}
          type="button"
          onClick={() => onSelect(level)}
          className="group flex w-full cursor-pointer items-center justify-between border border-gold-dark bg-hex-900/90 px-5 py-3.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:bg-hex-800 hover:shadow-[0_0_20px_rgba(200,170,110,0.2)] focus-visible:border-hextech focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hextech/50 active:translate-y-0"
        >
          <span className="text-base font-semibold tracking-wider text-gold-light uppercase transition-colors group-hover:text-gold">
            {LEVEL_LABELS[level]}
          </span>

          <span className="flex items-center gap-1.5 rounded border border-gold-dark/60 bg-hex-950/80 px-2.5 py-1 text-xs font-medium tracking-wide text-gold transition-colors group-hover:border-hextech-dark group-hover:text-hextech-light">
            Best: <strong className="font-bold">{records[level]}</strong>
          </span>
        </button>
      ))}
    </div>
  );
}
