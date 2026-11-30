import json
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent


def parse_lua(src: str):
    n, i = len(src), 0

    def skip_ws():
        nonlocal i
        while i < n:
            if src[i].isspace() or src[i] == ",":
                i += 1
            elif src[i : i + 2] == "--":
                nl = src.find("\n", i)
                i = n if nl == -1 else nl + 1
            else:
                break

    def read_str():
        nonlocal i
        quote = src[i]
        i += 1
        chars = []
        while i < n:
            ch = src[i]
            if ch == "\\" and i + 1 < n:
                chars.append(src[i + 1])
                i += 2
            elif ch == quote:
                i += 1
                return "".join(chars)
            else:
                chars.append(ch)
                i += 1
        return "".join(chars)

    def read_token():
        nonlocal i
        start = i
        while i < n and src[i] not in ",}{[]=\r\n":
            i += 1
        raw = src[start:i].strip()
        if raw in ("", "nil"):
            return None
        if raw == "true":
            return True
        if raw == "false":
            return False
        try:
            return int(raw)
        except ValueError:
            try:
                return float(raw)
            except ValueError:
                return raw

    def parse_value():
        nonlocal i
        skip_ws()
        if i >= n:
            return None
        if src[i] in "\"'":
            return read_str()
        if src[i] == "{":
            return parse_block()
        return read_token()

    def parse_block():
        nonlocal i
        i += 1
        as_list = []
        as_dict = {}
        has_keys = False

        while i < n:
            skip_ws()
            if i >= n:
                break
            if src[i] == "}":
                i += 1
                return as_dict if has_keys else as_list

            if src[i] == "[":
                i += 1
                skip_ws()
                key = read_str() if (i < n and src[i] in "\"'") else read_token()
                close_idx = src.find("]", i)
                if close_idx == -1:
                    i = n
                    break
                i = close_idx + 1
                skip_ws()
                if i < n and src[i] == "=":
                    i += 1
                    has_keys = True
                    val = parse_value()
                    if key is not None:
                        as_dict[key] = val
                    continue

            val = parse_value()
            if val is not None:
                as_list.append(val)

        return as_dict if has_keys else as_list

    skip_ws()
    if i < n and src[i : i + 6] == "return":
        i += 6
    skip_ws()
    if i < n and src[i] == "{":
        parsed = parse_block()
        return parsed if isinstance(parsed, dict) else {}
    return {}


def build_champion_regions(lore_path: Path) -> dict[str, list[str]]:
    if not lore_path.exists():
        return {}
    lore_data = parse_lua(lore_path.read_text(encoding="utf-8"))
    regions_by_champ: dict[str, list[str]] = {}

    for region_key, region_info in lore_data.items():
        if not isinstance(region_info, dict):
            continue
        region_list = region_info.get("region")
        region_name = region_list[0] if isinstance(region_list, list) and region_list else region_key
        starring = region_info.get("starring")
        if isinstance(starring, list):
            for champ_name in starring:
                if isinstance(champ_name, str):
                    bucket = regions_by_champ.setdefault(champ_name, [])
                    if region_name not in bucket:
                        bucket.append(region_name)

    return regions_by_champ


champ_path = BASE_DIR / "../data/raw/ChampionData.lua"
if not champ_path.exists():
    raise FileNotFoundError(f"Missing ChampionData.lua at {champ_path}")

raw_champs = parse_lua(champ_path.read_text(encoding="utf-8"))
regions_by_champ = build_champion_regions(BASE_DIR / "../data/raw/ChampionDataLore.lua")

champs = []
missing_region_champs = []

for champ_name, champ_data in raw_champs.items():
    if not isinstance(champ_data, dict):
        continue

    champ_id = champ_data.get("id")
    if not (isinstance(champ_id, int) and not isinstance(champ_id, bool)):
        continue

    raw_date = champ_data.get("date")
    year = int(raw_date[:4]) if isinstance(raw_date, str) and len(raw_date) >= 4 and raw_date[:4].isdigit() else None

    raw_positions = champ_data.get("external_positions")
    external_positions = raw_positions if isinstance(raw_positions, list) else ([raw_positions] if raw_positions else [])

    regions = regions_by_champ.get(champ_name, [])

    entry = {
        "id": champ_id,
        "name": champ_name,
        "herotype": champ_data.get("herotype"),
        "resource": champ_data.get("resource"),
        "rangetype": champ_data.get("rangetype"),
        "year": year,
        "external_positions": external_positions,
        "adaptivetype": champ_data.get("adaptivetype"),
        "region": regions,
    }
    champs.append(entry)
    if not regions:
        missing_region_champs.append(entry.get("name"))

champs.sort(key=lambda c: c["id"])
missing_region_champs.sort(key=lambda c: c)

out_dir = BASE_DIR / "../data/processed"
out_dir.mkdir(parents=True, exist_ok=True)

out_path = out_dir / "champions-incomplete.json"
missing_path = out_dir / "champions-without-region.json"

out_path.write_text(json.dumps(champs, indent=2, ensure_ascii=False), encoding="utf-8")
missing_path.write_text(json.dumps(missing_region_champs, indent=2, ensure_ascii=False), encoding="utf-8")

print(f"Saved {len(champs)} champions to {out_path}")
print(f"Saved {len(missing_region_champs)} champions without region to {missing_path}")