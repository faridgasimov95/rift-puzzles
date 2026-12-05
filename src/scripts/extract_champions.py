import json
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent

POSITION_MAP = {
    "Top": "Top",
    "Jungle": "Jgl",
    "Middle": "Mid",
    "Bottom": "Bot",
    "Support": "Sup",
}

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


champ_path = BASE_DIR / "../data/raw/ChampionData.lua"
if not champ_path.exists():
    raise FileNotFoundError(f"Missing ChampionData.lua at {champ_path}")

raw_champs = parse_lua(champ_path.read_text(encoding="utf-8"))

champs = []

for champ_name, champ_data in raw_champs.items():
    if not isinstance(champ_data, dict):
        continue

    champ_id = champ_data.get("id")
    if not (isinstance(champ_id, int) and not isinstance(champ_id, bool)):
        continue

    raw_date = champ_data.get("date")
    year = int(raw_date[:4]) if isinstance(raw_date, str) and len(raw_date) >= 4 and raw_date[:4].isdigit() else None

    raw_positions = champ_data.get("external_positions")
    pos_list = raw_positions if isinstance(raw_positions, list) else ([raw_positions] if raw_positions else [])
    external_positions = [POSITION_MAP.get(p, p) for p in pos_list]

    rangetype = [champ_data.get("rangetype")]

    entry = {
        "id": champ_id,
        "name": champ_name,
        "herotype": champ_data.get("herotype"),
        "resource": champ_data.get("resource"),
        "rangetype": rangetype,
        "year": year,
        "roles": external_positions,
        "adaptivetype": champ_data.get("adaptivetype"),
    }
    champs.append(entry)

champs.sort(key=lambda c: c["id"])

out_dir = BASE_DIR / "../data/processed"
out_dir.mkdir(parents=True, exist_ok=True)

out_path = out_dir / "champions-incomplete.json"

out_path.write_text(json.dumps(champs, indent=2, ensure_ascii=False), encoding="utf-8")

print(f"Saved {len(champs)} champions to {out_path}")