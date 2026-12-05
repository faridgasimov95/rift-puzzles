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

const herotypes = [
  ...new Set(
    champions.reduce((acc, champ) => [...acc, ...(champ.roles ?? [])], []),
  ),
]
  .map((c) => `"` + c + `"`)
  .join(" | ");

console.log(herotypes);
