#!/usr/bin/env python3
"""Count theme matches with the same rules as THEME_DEFS in app.js.

Reads data/data.json. Does not change any data file.
Owned Facebook and TikTok captions are also counted from the CSVs so the
old first-200 rules and the new full-caption rules can be compared.
"""
import csv
import json
import re
import sys
from pathlib import Path

OLD = [
    ("promo", re.compile(r"โปรโมชั่น|โปรโมชัน|ลดอย่างแรง|ส่วนลด|แจก|payday|all member|แต้ม|แถม|บาท|ราคา", re.I)),
    ("new_product", re.compile(r"เปิดตัว|รสชาติใหม่|รสใหม่|สูตรใหม่|just squeezed|พลัสแมกนีเซียม|plus magnesium|coming soon|ใหม่!", re.I)),
    ("recipe", re.compile(r"เมนู|americano|recipe|วิธีชง|จับคู่|เมนูโปรด|moccona|supermatcha", re.I)),
    ("product", re.compile(r"น้ำมะพร้าว|coconut|น้ำผลไม้|juice|ฟรุตที|fruit tea|ทับทิม|สับปะรด|magnesium|แมกนีเซียม|fibre|ไฟเบอร์|collagen|วิตามิน|turmeric|ขมิ้น|สมุนไพร|ชาดำ|\btea\b", re.I)),
    ("campaign", re.compile(r"แคมเปญ|campaign|กิจกรรม|giveaway|ลุ้นรับ|ชวนมา|challenge", re.I)),
    ("corporate", re.compile(r"รางวัล|superbrands|ผู้ถือหุ้น|งบการเงิน|csr|ความยั่งยืน", re.I)),
    ("seasonal", re.compile(r"ลอยกระทง|loy krathong|สงกรานต์|ปีใหม่|คริสต์มาส|christmas|ตรุษ|วันพ่อ|วันแม่|วันหยุด|เทศกาล|merrychristmas", re.I)),
    ("complaint_response", re.compile(r"ผิดปกติ|ขอโทษ|ชี้แจง|ร้องเรียน|sorry|สีเหมือนน้ำชา", re.I)),
]
NEW = OLD[:3] + [
    ("product", re.compile(r"น้ำมะพร้าว|coconut|น้ำผลไม้|juice|ฟรุ๊ตที|ฟรุตที|fruit tea|ชาพีช|ชามะขาม|ชาผลไม้|น้ำส้ม|ทิปโก้น้ำส้ม|tipconfc|ทับทิม|สับปะรด|magnesium|แมกนีเซียม|fibre|ไฟเบอร์|collagen|วิตามิน|turmeric|ขมิ้น|สมุนไพร|ชาดำ|\btea\b|#?unif\b|#?ยูนิฟ|mon\s?passion|กาแฟ|เอสเพรสโซ่?|tipcoherbs|black\s*&\s*white|blackandwhite", re.I)),
    ("campaign", OLD[4][1]),
    ("corporate", OLD[5][1]),
    ("seasonal", re.compile(r"ลอยกระทง|loy krathong|สงกรานต์|ปีใหม่|คริสต์มาส|christmas|ตรุษ|วันพ่อ|วันแม่|วันหยุด|เทศกาล|merrychristmas|ฮาโลวีน|halloween|วาเลนไทน์|valentine", re.I)),
    ("where_to_buy", re.compile(r"7-?\s*eleven|เซเว่น|หรือช้อปออนไลน์ได้ที่|กูร์เมต์\s*มาร์เก็ต|gourmet\s*market", re.I)),
    ("complaint_response", OLD[7][1]),
]

root = Path(__file__).resolve().parents[1]


def unmatched(texts, rules):
    return sum(1 for text in texts if not any(pattern.search(text or "") for _, pattern in rules))


def owned_texts():
    full, first = [], []
    with (root / "data" / "fb_posts.csv").open(newline="") as handle:
        for row in csv.DictReader(handle):
            full.append((row.get("full_caption") or "").strip() or (row.get("caption_first_200") or "").strip())
            first.append((row.get("caption_first_200") or "").strip())
    with (root / "data" / "tiktok_posts.csv").open(newline="") as handle:
        for row in csv.DictReader(handle):
            caption = row.get("caption") or ""
            full.append(caption)
            first.append(caption)
    return full, first


def main():
    full, first = owned_texts()
    payload = json.loads((root / "data" / "data.json").read_text())
    titles = [row.get("title") or "" for row in payload["items"] if row.get("kind") == "post"]
    result = {
        "owned": len(full),
        "owned_no_theme_old_full": unmatched(full, OLD),
        "owned_no_theme_old_first200": unmatched(first, OLD),
        "owned_no_theme_new_full": unmatched(full, NEW),
        "all_posts": len(titles),
        "all_no_theme_new": unmatched(titles, NEW),
    }
    if "--json" in sys.argv:
        print(json.dumps(result))
        return
    for key, value in result.items():
        print(f"{key}\t{value}")


if __name__ == "__main__":
    main()
