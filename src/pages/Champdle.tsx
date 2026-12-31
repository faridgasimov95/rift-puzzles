import DifficultySelect from "../components/DifficultySelect";
import Loading from "../components/Loading";
import ChampdleGame from "../games/champdle/ChampdleGame";
import { useChampdle } from "../games/champdle/useChampdle";

export default function ChampdlePage() {
  const { loading, run, records, start, guess, next } = useChampdle();

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-4xl flex-col items-center px-4 py-8 sm:px-6 sm:py-12">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Champdle
        </h1>
        <p className="mt-1 text-sm text-neutral-500">
          Guess the champion from their attributes
        </p>
      </header>

      <div className="flex w-full flex-1 flex-col items-center">
        {loading ? (
          <div className="flex flex-1 items-center justify-center">
            <Loading />
          </div>
        ) : !run ? (
          <div className="w-full max-w-md">
            <DifficultySelect onSelect={start} records={records} />
          </div>
        ) : (
          <ChampdleGame run={run} guess={guess} next={next} />
        )}
      </div>
    </main>
  );
}
