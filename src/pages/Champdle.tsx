import ComingSoon from "../components/ComingSoon";
import { useChampdle } from "../games/champdle/useChampdle";

function ChampdlePage() {
  const { loading, run, records, start, guess, next } = useChampdle();
  return <ComingSoon gameName="Champdle" />;
}

export default ChampdlePage;
