import { expect, test } from "vitest";
import { searchChampions } from "./search";

const names = (query: string, excludeIds: number[] = []) =>
  searchChampions(query, excludeIds).map((c) => c.name);

test("finds Kai'Sa without the apostrophe or with different case", () => {
  expect(names("kaisa")).toContain("Kai'Sa");
  expect(names("Kai'Sa")).toContain("Kai'Sa");
});

test("finds Nunu & Willump however it is typed", () => {
  expect(names("nunu")).toContain("Nunu & Willump");
  expect(names("nunu willump")).toContain("Nunu & Willump");
  expect(names("nunuwillump")).toContain("Nunu & Willump");
});

test("matches only from the start of the name", () => {
  expect(names("dr")).toContain("Dr. Mundo");
  expect(names("mund")).toEqual([]);
});

test("excludes champions that were already guessed", () => {
  const [kaisa] = searchChampions("kaisa", []);
  expect(names("kaisa", [kaisa.id])).toEqual([]);
});

test("returns nothing for an empty or punctuation-only query", () => {
  expect(names("")).toEqual([]);
  expect(names("'")).toEqual([]);
});
