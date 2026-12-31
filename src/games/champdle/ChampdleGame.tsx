import { difficulties } from "./config";
import { getStatus, isGameOver } from "./run";
import type { Run } from "./types";

type ChampdleGameProps = {
  run: Run;
  guess: (guessId: number) => void;
  next: () => void;
};

export default function ChampdleGame({ run, guess, next }: ChampdleGameProps) {
  const status = getStatus(run);
  const gameOver = isGameOver(run);
  const guessesLeft = Math.max(
    0,
    difficulties[run.level].maxGuesses - run.guessIds.length,
  );
  const isPlaying = status === "playing";

  const statusText =
    status === "won"
      ? `Solved in ${run.guessIds.length} ${run.guessIds.length === 1 ? "guess" : "guesses"}`
      : status === "lost"
        ? "Out of guesses"
        : "In progress";

  return (
    <section className="flex w-full flex-col gap-4">
      <header className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <div className="flex items-center gap-4">
          <span>Lives: {run.livesLeft}</span>
          <span>Streak: {run.currentStreak}</span>
          <span>Guesses left: {guessesLeft}</span>
        </div>
        <span>{statusText}</span>
      </header>

      {!isPlaying && (
        <div className="flex items-center justify-between gap-4 border p-3">
          <span>{gameOver ? "Run finished" : "Round complete"}</span>
          <button type="button" onClick={next}>
            {gameOver ? "Game over" : "Next round"}
          </button>
        </div>
      )}

      <div className="flex flex-col gap-3">
        <div data-slot="guess-input" />
        <div data-slot="guesses-table" />
      </div>
    </section>
  );
}
