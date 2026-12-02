#!/usr/bin/env python3
"""Owned Facebook and TikTok post counts for the content ranges.

Uses data/data.json dates and the collection date. Does not change data.
"""
import json
import sys
from datetime import date, timedelta
from pathlib import Path

root = Path(__file__).resolve().parents[1]
payload = json.loads((root / "data" / "data.json").read_text())
end = date.fromisoformat(str(payload["meta"]["collected_date"])[:10])
brands = [row["id"] for row in payload["brands"]]


def owned(start, stop):
    counts = {brand: 0 for brand in brands}
    for item in payload["items"]:
        if item.get("kind") != "post" or item.get("channel") not in ("facebook", "tiktok"):
            continue
        day = str(item.get("date") or "")[:10]
        if not day or day < start.isoformat() or day > stop.isoformat():
            continue
        if item.get("brand") in counts:
            counts[item["brand"]] += 1
    return counts


def pack(start, stop):
    return {"start": start.isoformat(), "end": stop.isoformat(), "counts": owned(start, stop)}


result = {
    "collected": end.isoformat(),
    "last7": pack(end - timedelta(days=6), end),
    "last30": pack(end - timedelta(days=29), end),
}
if "--json" in sys.argv:
    print(json.dumps(result))
else:
    print(json.dumps(result, indent=2))
