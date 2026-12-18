import { champions } from "../../shared/champion";
import type { Champion } from "../../shared/types/champion";

export const normalizeName = function (name: string): string {
  return name.toLowerCase().replace(/[^a-z]/g, "");
};

export const searchChampions = function (
  query: string,
  excludeIds: readonly number[],
): Champion[] {
  const q = normalizeName(query);
  if (q === "") return [];
  return champions.filter(
    (champ) =>
      normalizeName(champ.name).startsWith(q) && !excludeIds.includes(champ.id),
  );
};
