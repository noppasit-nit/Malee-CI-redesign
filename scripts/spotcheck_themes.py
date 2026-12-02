#!/usr/bin/env python3
"""Sample captions per theme for a human check. Does not change theme rules."""
import csv
import json
import random
import re
import subprocess
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SEED = 20261202
FOCUS = {
    "cocomax": ["product_occasion", "product_health", "product_pack"],
}


def themes_from_app():
    script = r"""
const fs = require("fs");
const s = fs.readFileSync("app.js", "utf8");
const start = s.indexOf("var THEME_DEFS");
const end = s.indexOf("];", start);
const block = s.slice(start, end + 2);
const themes = [];
let rest = block;
while (true) {
  const m = rest.match(/\{\s*id:\s*"([^"]+)"[\s\S]*?re:\s*\/([\s\S]*?)\/([a-z]*)/);
  if (!m) break;
  themes.push({ id: m[1], source: m[2], flags: m[3] });
  rest = rest.slice(m.index + m[0].length);
}
process.stdout.write(JSON.stringify(themes));
"""
    raw = subprocess.check_output(["node", "-e", script], cwd=ROOT, text=True)
    out = []
    for row in json.loads(raw):
        flags = 0
        if "i" in row["flags"]:
            flags |= re.IGNORECASE
        out.append((row["id"], re.compile(row["source"], flags)))
    return out


def matched_terms(pattern, text):
    source = pattern.pattern
    hits = []
    for term in source.split("|"):
        try:
            if re.search(term, text, pattern.flags):
                hits.append(term)
        except re.error:
            continue
    return ",".join(hits)


def main():
    data = json.loads((ROOT / "data" / "data.json").read_text())
    end = date.fromisoformat(data["meta"]["collected_date"][:10])
    start = end - timedelta(days=29)
    compiled = themes_from_app()
    posts = []
    for item in data["items"]:
        if item.get("kind") != "post":
            continue
        if item.get("channel") not in ("facebook", "tiktok"):
            continue
        day = (item.get("date") or "")[:10]
        if not day or day < start.isoformat() or day > end.isoformat():
            continue
        posts.append(item)
    rng = random.Random(SEED)
    rows = []
    by_theme = {theme_id: [] for theme_id, _ in compiled}
    for item in posts:
        text = item.get("title") or ""
        for theme_id, pattern in compiled:
            if pattern.search(text):
                by_theme[theme_id].append(item)
    for theme_id, pattern in compiled:
        pool = by_theme[theme_id][:]
        rng.shuffle(pool)
        for item in pool[:10]:
            rows.append({
                "sample": "random",
                "theme": theme_id,
                "brand": item.get("brand") or "",
                "date": item.get("date") or "",
                "matched_terms": matched_terms(pattern, item.get("title") or ""),
                "caption": (item.get("title") or "").replace("\n", " ").replace("\t", " "),
            })
    for brand, theme_ids in FOCUS.items():
        for theme_id in theme_ids:
            pattern = dict(compiled)[theme_id]
            pool = [item for item in by_theme[theme_id] if item.get("brand") == brand]
            rng.shuffle(pool)
            for item in pool[:10]:
                rows.append({
                    "sample": "focus",
                    "theme": theme_id,
                    "brand": item.get("brand") or "",
                    "date": item.get("date") or "",
                    "matched_terms": matched_terms(pattern, item.get("title") or ""),
                    "caption": (item.get("title") or "").replace("\n", " ").replace("\t", " "),
                })
    out = ROOT / "scripts" / "spotcheck_last30.tsv"
    with out.open("w", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=["sample", "theme", "brand", "date", "matched_terms", "caption"], delimiter="\t")
        writer.writeheader()
        writer.writerows(rows)
    print(f"wrote {out} rows {len(rows)} window {start.isoformat()} {end.isoformat()}")


if __name__ == "__main__":
    main()
