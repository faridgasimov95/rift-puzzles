async function fetchChampions() {
  try {
    const lastVersion = await fetchVersion();
    const response = await fetch(
      `https://ddragon.leagueoflegends.com/cdn/${lastVersion}/data/en_US/champion.json`,
    );
    if (!response.ok) {
      throw new Error(
        `HTTP error at ${response.url}! Status: ${response.status}`,
      );
    }
    const data = await response.json();

    console.log(lastVersion);
    console.log(Object.keys(data.data).length);
    console.log(data.data.Ahri);
  } catch (error) {
    console.error("Fetch failed:", error.message);
    process.exitCode = 1;
  }
}

async function fetchVersion() {
  const response = await fetch(
    "https://ddragon.leagueoflegends.com/api/versions.json",
  );
  if (!response.ok) {
    throw new Error(
      `HTTP error at ${response.url}! Status: ${response.status}`,
    );
  }
  const data = await response.json();

  return data[0];
}

fetchChampions();
