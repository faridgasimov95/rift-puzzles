import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const champions = JSON.parse(
  fs.readFileSync(
    path.join(__dirname, "../data/processed/champions.json"),
    "utf-8",
  ),
);

function toUnion(values) {
  const unique = [
    ...new Set(values.filter((v) => v != null && v !== "")),
  ].sort();
  return unique.length > 0
    ? unique.map((v) => JSON.stringify(v)).join(" | ")
    : "never";
}

const declarations = [
  `export type Role = ${toUnion(champions.flatMap((c) => c.roles ?? []))};`,
  `export type Resource = ${toUnion(champions.map((c) => c.resource))};`,
  `export type RangeType = ${toUnion(champions.flatMap((c) => c.rangetype ?? []))};`,
  `export type Position = ${toUnion(champions.flatMap((c) => c.positions ?? []))};`,
  `export type AdaptiveType = ${toUnion(champions.map((c) => c.adaptivetype))};`,
  `export type Gender = ${toUnion(champions.map((c) => c.gender))};`,
  `export type Region = ${toUnion(champions.flatMap((c) => c.regions ?? []))};`,
];

const outputContent = [
  "// Auto-generated from champions.json. Do not edit manually.",
  "",
  ...declarations,
  "",
].join("\n");

const outDir = path.resolve(__dirname, "../types");
const outPath = path.join(outDir, "champion-values.ts");

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outPath, outputContent, "utf-8");

console.log(`Wrote TypeScript declarations to ${outPath}`);
console.log(outputContent);
