#!/usr/bin/env python3
"""Count theme matches with the same rules as THEME_DEFS in app.js.

Reads data/data.json (kind = post). Does not change any data file.
Keep the patterns in step with app.js.
"""
import json
import re
from pathlib import Path

THEMES = [
    ("promo", re.compile(r"โปรโมชั่น|โปรโมชัน|ลดอย่างแรง|ส่วนลด|แจก|payday|all member|แต้ม|แถม|บาท|ราคา", re.I)),
    ("new_product", re.compile(r"เปิดตัว|รสชาติใหม่|รสใหม่|สูตรใหม่|just squeezed|พลัสแมกนีเซียม|plus magnesium|coming soon|ใหม่!", re.I)),
    ("recipe", re.compile(r"เมนู|americano|recipe|วิธีชง|จับคู่|เมนูโปรด|moccona|supermatcha", re.I)),
    ("product", re.compile(r"น้ำมะพร้าว|coconut|น้ำผลไม้|juice|ฟรุตที|fruit tea|ทับทิม|สับปะรด|magnesium|แมกนีเซียม|fibre|ไฟเบอร์|collagen|วิตามิน|turmeric|ขมิ้น|สมุนไพร|ชาดำ|\btea\b", re.I)),
    ("campaign", re.compile(r"แคมเปญ|campaign|กิจกรรม|giveaway|ลุ้นรับ|ชวนมา|challenge", re.I)),
    ("corporate", re.compile(r"รางวัล|superbrands|ผู้ถือหุ้น|งบการเงิน|csr|ความยั่งยืน", re.I)),
    ("seasonal", re.compile(r"ลอยกระทง|loy krathong|สงกรานต์|ปีใหม่|คริสต์มาส|christmas|ตรุษ|วันพ่อ|วันแม่|วันหยุด|เทศกาล|merrychristmas", re.I)),
    ("complaint_response", re.compile(r"ผิดปกติ|ขอโทษ|ชี้แจง|ร้องเรียน|sorry|สีเหมือนน้ำชา", re.I)),
]
PRESENTER = re.compile(r"บิวกิ้น|billkin|เซียวจ้าน|xiao\s?zhan|xiaozhan|เฉินเจ๋อหย่วน|chen zhe|พรีเซนเตอร์|ambassador|greatwarintorn", re.I)
LABELS = {
    "promo": "Promo",
    "new_product": "New product",
    "recipe": "Recipe or usage",
    "product": "Product",
    "campaign": "Campaign",
    "corporate": "Brand or corporate",
    "seasonal": "Seasonal",
    "complaint_response": "Complaint response",
}

root = Path(__file__).resolve().parents[1]
posts = [row for row in json.loads((root / "data" / "data.json").read_text())["items"] if row.get("kind") == "post"]
counts = {key: 0 for key, _ in THEMES}
none = 0
presenter = 0
for row in posts:
    text = row.get("title") or ""
    hits = [key for key, pattern in THEMES if pattern.search(text)]
    if not hits:
        none += 1
    for key in hits:
        counts[key] += 1
    if row.get("presenter") or row.get("type") == "fan" or PRESENTER.search(text):
        presenter += 1

print(f"posts {len(posts)}")
print(f"presenter_tag {presenter}")
print(f"no_theme {none}")
for key, _ in THEMES:
    print(f"{LABELS[key]}\t{counts[key]}")
