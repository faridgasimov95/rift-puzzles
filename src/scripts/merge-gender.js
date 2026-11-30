import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

function mergeChampionGenders() {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));

  const championData = JSON.parse(
    fs.readFileSync(
      path.join(__dirname, "../data/processed/champions-incomplete.json"),
      "utf-8",
    ),
  );

  const genderData = JSON.parse(
    fs.readFileSync(
      path.join(__dirname, "../data/raw/champions-gender.json"),
      "utf-8",
    ),
  );

  const processedChampionData = championData.map((c) => {
    const championID = c.id;
    const gender = genderData[championID];
    if (!gender || gender.length < 1) {
      throw new Error(
        "No gender for the given ID: " + championID + ". Champion: " + c.name,
      );
    }
    return { ...c, gender: gender };
  });

  fs.writeFileSync(
    path.join(__dirname, "../data/processed/champions.json"),
    JSON.stringify(processedChampionData, null, 2),
    "utf-8",
  );
}

mergeChampionGenders();
