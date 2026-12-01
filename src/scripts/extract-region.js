import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

function extractRegion() {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));

  const championData = JSON.parse(
    fs.readFileSync(
      path.join(__dirname, "../data/processed/champions.json"),
      "utf-8",
    ),
  );

  //   const championRegionsArray = championData.map((c) => [c.id, c.region]);
  //   const championRegionsObject = Object.fromEntries(championRegionsArray);

  const championRegionsObject = championData.reduce(
    (a, c) => ({ ...a, [c.id]: c.region }),
    {},
  );

  fs.writeFileSync(
    path.join(__dirname, "../data/raw/champion-regions.json"),
    JSON.stringify(championRegionsObject, null, 2),
    "utf-8",
  );
}

extractRegion();
