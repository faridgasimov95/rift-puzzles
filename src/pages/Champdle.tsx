import DifficultySelect from "../components/DifficultySelect";
import Loading from "../components/Loading";
import ChampdleGame from "../games/champdle/ChampdleGame";
import { useChampdle } from "../games/champdle/useChampdle";

export default function ChampdlePage() {
  const { loading, run, records, start, guess, next } = useChampdle();

  return (
    <>
      {loading && <Loading />}
      {!loading && !run && (
        <DifficultySelect onSelect={start} records={records} />
      )}
      {!loading && run && <ChampdleGame run={run} guess={guess} next={next} />}
    </>
  );
}
