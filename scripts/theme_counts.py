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
from datetime import date, timedelta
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
BROAD = re.compile(r"น้ำมะพร้าว|coconut|น้ำผลไม้|juice|ฟรุ๊ตที|ฟรุตที|fruit tea|ชาพีช|ชามะขาม|ชาผลไม้|น้ำส้ม|ทิปโก้น้ำส้ม|tipconfc|ทับทิม|สับปะรด|magnesium|แมกนีเซียม|fibre|ไฟเบอร์|collagen|วิตามิน|turmeric|ขมิ้น|สมุนไพร|ชาดำ|\btea\b|#?unif\b|#?ยูนิฟ|mon\s?passion|กาแฟ|เอสเพรสโซ่?|tipcoherbs|black\s*&\s*white|blackandwhite", re.I)
SUBS = [
    ("product_flavour", re.compile(r"ชาพีช|ชามะขาม|ชาผลไม้|ฟรุ๊ตที|ฟรุตที|fruit\s*tea|น้ำส้ม|ทิปโก้น้ำส้ม|tipconfc|ทับทิม|สับปะรด|เอสเพรสโซ่?|mon\s?passion|black\s*&\s*white|blackandwhite", re.I)),
    ("product_taste", re.compile(r"เปรี้ยว|หวาน|กลมกล่อม|เข้มข้น|รสชาติแท้|หอมกรุ่น|สดใหม่|หอม", re.I)),
    ("product_health", re.compile(r"แมกนีเซียม|magnesium|วิตามิน|vitamin|ไฟเบอร์|fibre|fiber|collagen|คอลลาเจน|สมุนไพร|ขมิ้น|turmeric|สุขภาพ|healthy|พลังงาน|ภูมิคุ้มกัน", re.I)),
    ("product_occasion", re.compile(r"เบรก|break|มื้อเช้า|ตอนเช้า|ออฟฟิศ|เดดไลน์|ออกกำลัง|หลังวิ่ง|ปิกนิก", re.I)),
    ("product_pack", re.compile(r"\d+\s*มล\.?|\d+\s*ml\b|กล่องใหม่|ยกลัง|ขนาด\s*\d|แพ็ค|แพ็ก|ขวด", re.I)),
]
OTHER = [
    OLD[0], OLD[1], OLD[2], OLD[4], OLD[5],
    ("seasonal", re.compile(r"ลอยกระทง|loy krathong|สงกรานต์|ปีใหม่|คริสต์มาส|christmas|ตรุษ|วันพ่อ|วันแม่|วันหยุด|เทศกาล|merrychristmas|ฮาโลวีน|halloween|วาเลนไทน์|valentine", re.I)),
    ("where_to_buy", re.compile(r"7-?\s*eleven|เซเว่น|หรือช้อปออนไลน์ได้ที่|กูร์เมต์\s*มาร์เก็ต|gourmet\s*market", re.I)),
    OLD[7],
]

root = Path(__file__).resolve().parents[1]


def unmatched(texts, rules):
    return sum(1 for text in texts if not any(pattern.search(text or "") for _, pattern in rules))


def new_hit(text):
    text = text or ""
    if any(pattern.search(text) for _, pattern in OTHER):
        return True
    if any(pattern.search(text) for _, pattern in SUBS):
        return True
    return bool(BROAD.search(text))


def owned_rows():
    rows = []
    with (root / "data" / "fb_posts.csv").open(newline="") as handle:
        for row in csv.DictReader(handle):
            rows.append({
                "full": (row.get("full_caption") or "").strip() or (row.get("caption_first_200") or "").strip(),
                "first": (row.get("caption_first_200") or "").strip(),
                "date": (row.get("datetime") or "")[:10],
                "brand": (row.get("brand") or "").lower(),
            })
    with (root / "data" / "tiktok_posts.csv").open(newline="") as handle:
        for row in csv.DictReader(handle):
            caption = row.get("caption") or ""
            rows.append({
                "full": caption,
                "first": caption,
                "date": (row.get("post_datetime_bkk") or "")[:10],
                "brand": (row.get("brand") or "").lower(),
            })
    return rows


def main():
    rows = owned_rows()
    full = [row["full"] for row in rows]
    first = [row["first"] for row in rows]
    end = date.fromisoformat(json.loads((root / "data" / "data.json").read_text())["meta"]["collected_date"][:10])
    start = (end - timedelta(days=29)).isoformat()
    last = [row for row in rows if row["date"] and start <= row["date"] <= end.isoformat()]
    brands = ["malee", "cocomax", "if", "unif", "tipco"]

    def bucket_of(text):
        hits = [key for key, pattern in SUBS if pattern.search(text or "")]
        if hits:
            return hits
        if BROAD.search(text or ""):
            return ["product_general"]
        return []

    last30 = {key: 0 for key, _ in SUBS}
    last30["product_general"] = 0
    last30_brand = {key: {brand: 0 for brand in brands} for key in last30}
    for row in last:
        for key in bucket_of(row["full"]):
            last30[key] += 1
            if row["brand"] in last30_brand[key]:
                last30_brand[key][row["brand"]] += 1
    payload = json.loads((root / "data" / "data.json").read_text())
    titles = [row.get("title") or "" for row in payload["items"] if row.get("kind") == "post"]
    result = {
        "owned": len(full),
        "owned_no_theme_old_full": unmatched(full, OLD),
        "owned_no_theme_old_first200": unmatched(first, OLD),
        "owned_no_theme_new_full": sum(1 for text in full if not new_hit(text)),
        "all_posts": len(titles),
        "all_no_theme_new": sum(1 for text in titles if not new_hit(text)),
        "buckets": {key: sum(1 for text in full if pattern.search(text or "")) for key, pattern in SUBS},
    }
    result["buckets"]["product_general"] = sum(
        1 for text in full if BROAD.search(text or "") and not any(pattern.search(text or "") for _, pattern in SUBS)
    )
    result["max_bucket_share"] = max(result["buckets"].values()) / result["owned"] if result["owned"] else 0
    result["last30"] = last30
    result["last30_brand"] = last30_brand
    if "--json" in sys.argv:
        print(json.dumps(result))
        return
    for key, value in result.items():
        print(f"{key}\t{value}")


if __name__ == "__main__":
    main()
