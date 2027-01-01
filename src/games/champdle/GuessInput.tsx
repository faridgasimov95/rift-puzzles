import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type SubmitEvent,
} from "react";
import { searchChampions } from "./search";

type GuessInputProps = {
  guessedIds: number[];
  onGuess: (id: number) => void;
  disabled: boolean;
};

export default function GuessInput({
  guessedIds,
  onGuess,
  disabled,
}: GuessInputProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const interactionSource = useRef<"keyboard" | "mouse">("keyboard");

  const matches = searchChampions(query, guessedIds);
  const hasQuery = query.trim().length > 0;
  const isDropdownVisible = isOpen && !disabled && hasQuery;

  const activeIndex =
    matches.length === 0 ? 0 : Math.min(highlightedIndex, matches.length - 1);
  const selectedMatch = matches[activeIndex];

  useEffect(() => {
    if (!isDropdownVisible || interactionSource.current !== "keyboard") return;
    itemRefs.current[activeIndex]?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, isDropdownVisible]);

  const selectChampion = (id: number) => {
    if (disabled) return;
    onGuess(id);
    setQuery("");
    setIsOpen(false);
    setHighlightedIndex(0);
  };

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    if (!selectedMatch) return;
    selectChampion(selectedMatch.id);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      interactionSource.current = "keyboard";
      if (!isOpen) {
        setIsOpen(true);
        return;
      }
      if (matches.length === 0) return;
      setHighlightedIndex((activeIndex + 1) % matches.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      interactionSource.current = "keyboard";
      if (!isOpen || matches.length === 0) return;
      setHighlightedIndex((activeIndex - 1 + matches.length) % matches.length);
    } else if (e.key === "Escape") {
      setIsOpen(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 w-full">
      <div className="relative flex-1">
        <input
          type="text"
          disabled={disabled}
          value={query}
          placeholder={disabled ? "Round complete" : "Type a champion name..."}
          onFocus={() => setIsOpen(true)}
          onBlur={() => setIsOpen(false)}
          onChange={(e) => {
            interactionSource.current = "keyboard";
            setQuery(e.target.value);
            setIsOpen(true);
            setHighlightedIndex(0);
          }}
          onKeyDown={handleKeyDown}
          className="w-full border border-gold-dark bg-hex-900 px-3.5 py-2.5 text-sm text-gold-light placeholder:text-gold-light/40 focus:border-hextech focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
        />

        {isDropdownVisible && (
          <ul className="absolute z-10 mt-1 max-h-56 w-full overflow-y-auto border border-gold-dark bg-hex-900 shadow-xl shadow-black/70">
            {matches.length > 0 ? (
              matches.map((champion, index) => {
                const isHighlighted = index === activeIndex;
                return (
                  <li
                    key={champion.id}
                    ref={(el) => {
                      itemRefs.current[index] = el;
                    }}
                    onMouseMove={() => {
                      if (
                        interactionSource.current === "mouse" &&
                        activeIndex === index
                      ) {
                        return;
                      }
                      interactionSource.current = "mouse";
                      setHighlightedIndex(index);
                    }}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      selectChampion(champion.id);
                    }}
                    className={`flex cursor-pointer items-center justify-between px-3.5 py-2 text-sm transition-colors ${
                      isHighlighted
                        ? "bg-hex-800 text-hextech-light"
                        : "text-gold-light hover:bg-hex-800 hover:text-hextech-light"
                    }`}
                  >
                    <span>{champion.name}</span>
                    {isHighlighted && (
                      <span className="text-[11px] tracking-wider text-gold/70 uppercase">
                        Enter ↵
                      </span>
                    )}
                  </li>
                );
              })
            ) : (
              <li className="px-3.5 py-2 text-sm text-gold-light/45">
                No matches found
              </li>
            )}
          </ul>
        )}
      </div>
      <button
        type="submit"
        disabled={disabled || !selectedMatch}
        className="cursor-pointer border border-gold-dark bg-hex-800 px-4 py-2.5 text-sm font-semibold tracking-wider text-gold-light uppercase transition hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-40"
      >
        Submit
      </button>
    </form>
  );
}
