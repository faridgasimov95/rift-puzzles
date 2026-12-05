import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

function mergeChampionGendersRegions() {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));

  const championData = JSON.parse(
    fs.readFileSync(
      path.join(__dirname, "../data/processed/champions-incomplete.json"),
      "utf-8",
    ),
  );

  const genderData = JSON.parse(
    fs.readFileSync(
      path.join(__dirname, "../data/raw/champion-genders.json"),
      "utf-8",
    ),
  );

  const regionData = JSON.parse(
    fs.readFileSync(
      path.join(__dirname, "../data/raw/champion-regions.json"),
      "utf-8",
    ),
  );

  const rangetypeData = JSON.parse(
    fs.readFileSync(
      path.join(__dirname, "../data/raw/champion-rangetype.json"),
      "utf-8",
    ),
  );

  const processedChampionData = championData.map((c) => {
    const championID = c.id;
    const gender = genderData[championID];
    const regions = regionData[championID];
    const rangetype = rangetypeData[championID] ?? c.rangetype;
    if (!gender || gender.length < 1) {
      throw new Error(
        "No gender for the given ID: " + championID + ". Champion: " + c.name,
      );
    }
    if (!regions || regions.length < 1) {
      throw new Error(
        "No regions for the given ID: " + championID + ". Champion: " + c.name,
      );
    }
    if (!rangetype || rangetype.length < 1) {
      throw new Error(
        "No range type for the given ID: " +
          championID +
          ". Champion: " +
          c.name,
      );
    }
    return { ...c, gender: gender, regions: regions, rangetype: rangetype };
  });

  fs.writeFileSync(
    path.join(__dirname, "../data/processed/champions.json"),
    JSON.stringify(processedChampionData, null, 2),
    "utf-8",
  );
}

mergeChampionGendersRegions();
