import json
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
src = (BASE_DIR / "../data/wiki/ChampionData.lua").read_text(encoding="utf-8")
FIELDS = {"id", "name", "herotype", "resource", "rangetype", "date", "client_positions", "adaptivetype"}
n, i = len(src), 0

def skip_ws():
    global i
    while i < n and (src[i].isspace() or src[i] == "," or (src[i:i+2] == "--" and (i := src.find("\n", i)) != -1)):
        i += 1

def read_str():
    global i
    q, i, out = src[i], i + 1, []
    while i < n:
        if src[i] == "\\" and i + 1 < n: out.append(src[i + 1]); i += 2
        elif src[i] == q: i += 1; return "".join(out)
        else: out.append(src[i]); i += 1
    return "".join(out)

def parse_val():
    global i
    skip_ws()
    if i >= n: return None
    if src[i] in "\"'": return read_str()
    if src[i] == "{":
        i, items = i + 1, []
        while i < n:
            skip_ws()
            if i < n and src[i] == "}": i += 1; return items
            if i < n and src[i] == "[":
                i = src.find("]", i) + 1
                skip_ws()
                if i < n and src[i] == "=": i += 1
            items.append(parse_val())
        return items
    start = i
    while i < n and src[i] not in ",}\r\n": i += 1
    tok = src[start:i].strip()
    if tok in ("nil", ""): return None
    if tok == "true": return True
    if tok == "false": return False
    try: return int(tok)
    except ValueError:
        try: return float(tok)
        except ValueError: return tok

i = src.find("{") + 1
champs = []
while i < n:
    skip_ws()
    if i >= n or src[i] == "}": break
    if src[i] == "[":
        i += 1
        champ_key = parse_val()
        i = src.find("]", i) + 1
        skip_ws()
        if i < n and src[i] == "=": i += 1
        skip_ws()
        if i < n and src[i] == "{":
            i += 1
            entry = {k: ([] if k == "client_positions" else None) for k in FIELDS}
            entry["name"] = champ_key
            while i < n:
                skip_ws()
                if i >= n or src[i] == "}":
                    if i < n: i += 1
                    break
                if src[i] == "[":
                    i += 1; key = parse_val(); i = src.find("]", i) + 1; skip_ws()
                    if i < n and src[i] == "=": i += 1
                    val = parse_val()
                    if key in FIELDS and key != "name":
                        entry[key] = (val if isinstance(val, list) else ([val] if val else [])) if key == "client_positions" else val
                else: i += 1

            # Keep only entries whose id is a whole number (int, not bool or float)
            if isinstance(entry["id"], int) and not isinstance(entry["id"], bool):
                champs.append(entry)
    else: i += 1

champs.sort(key=lambda c: c["id"])
out_path = BASE_DIR / "../data/wiki/champions.json"
out_path.write_text(json.dumps(champs, indent=2, ensure_ascii=False), encoding="utf-8")
print(f"Saved {len(champs)} champions to {out_path}")