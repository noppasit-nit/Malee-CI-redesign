#!/usr/bin/env python3
"""Launch + new-product tags (user rules 9 Dec 2026 10:02, updated by user rules 9 Dec 2026 10:33).
Reads post_labels.csv + base.json (captions), (re)writes the 6 tag columns of post_labels.csv
(tag_launch, tag_new_product, product_id, product_name_th, product_name_en, tag_evidence_quote) and new_products.json.
Every post id below was checked by hand (see METHOD.md). Existing columns are never touched.
Run: python3 apply_tags.py [--dry]   (idempotent)"""
import csv, json, re, sys, os, calendar, datetime as dt
D = os.path.dirname(os.path.abspath(__file__)) + '/'   # data/themes/ in the repo (was /workspace/ci/cmp/themes/)
DATA = os.path.dirname(os.path.dirname(D.rstrip('/'))) + '/data/'
NEW_COLS = ['tag_launch','tag_new_product','product_id','product_name_th','product_name_en','tag_evidence_quote']
COLLECTED = dt.date(2026,12,29)   # meta.collected_date (29 Dec 2026 refresh)

# One entry per FLAVOUR (user rule 10:33 item 4). product_line groups flavours of one line.
# posts  = post ids that NAME THIS FLAVOUR (hand-checked)
# line_only = post ids that name only the line and no flavour -> get ALL flavours of the line (added automatically)
P = [
 dict(id='cocomax_plus_magnesium', line='cocomax_plus_magnesium', flavour_th='สูตรพลัสแมกนีเซียม', flavour_en='Plus Magnesium',
  brand='Cocomax', col='cocomax',
  th='โคโค่แม็ก น้ำมะพร้าว 100% สูตรพลัสแมกนีเซียม', en='Cocomax Plus Magnesium',
  en_src='brand', en_url_post='p018', en_note='English name written by the brand in the caption hashtag #CocomaxPlusMagnesium',
  aliases=['โคโค่แม็ก น้ำมะพร้าว 100% สูตรพลัสแมกนีเซียม','โคโค่แม็ก สูตรพลัสแมกนีเซียม','สูตรพลัสแมกนีเซียม','Cocomax Plus Magnesium','#CocomaxPlusMagnesium','#โคโค่แม็กสูตรพลัสแมกนีเซียม'],
  ev=r'สูตรพลัสแมกนีเซียม|พลัสแมกนีเซียม|Plus ?Magnesium',
  basis='new formula: "ใหม่! โคโค่แม็ก ... สูตรพลัสแมกนีเซียม ... แมกนีเซียมมากกว่าเดิม"',
  posts=['p018','p019','p020','p169','p021','p171','p022','p025','p026','p027',
         'p474','p475','p486','p489','p529',
         'p585','p586','p587','p588','p589'],  # 29 Dec refresh: Plus Magnesium FB 22-29 Dec
  teasers=['p016']),  # 2026-11-12 teaser; product named only in hashtags #CocomaxPlusMagnesium / #โคโค่แม็กสูตรพลัสแมกนีเซียม (teaser rule, user OK 10:02)

 dict(id='cocomax_sparkling', line='cocomax_sparkling', flavour_th='น้ำมะพร้าวซ่า', flavour_en='Sparkling',
  brand='Cocomax', col='cocomax',
  th='Cocomax Sparkling น้ำมะพร้าวซ่า', en='Cocomax Sparkling',
  en_src='brand', en_url='https://www.facebook.com/CocomaxThailand/posts/1578382404330093/',
  en_note='English name written by the brand in the launch caption and hashtag #CocomaxSparkling',
  aliases=['Cocomax Sparkling','Cocomax Sparkling Coconut Water','#CocomaxSparkling','น้ำมะพร้าวซ่า'],
  ev=r'Cocomax Sparkling|COCOMAXSparkling|#CocomaxSparkling|น้ำมะพร้าวซ่า',
  basis='new product: Facebook launch post 2026-10-06 "วันนี้ถึงเวลาแล้วที่ Cocomax Sparkling Coconut Water"',
  posts=['p578','p499','p503','p506','p512','p518','p522','p524','p525','p526','p531','p536',
         'p610','p611','p612','p613','p614','p615','p616'],  # 22-28 Dec Sparkling TikToks
  launch_date='2026-10-06', new_until='2027-01-06',
  launch_date_source='first_launch_post_found',
  first_launch_post_url='https://www.facebook.com/CocomaxThailand/posts/1578382404330093/'),

 dict(id='if_coconut_milk_new_formula', line='if_coconut_milk', flavour_th='นมมะพร้าว สูตรใหม่', flavour_en='Coconut Milk (new formula)',
  brand='IF', col='if',
  th='อีฟ นมมะพร้าว สูตรใหม่', en='IF Coconut Milk', en_src='brand', en_url_post='p175',
  en_note='English name written by the brand in the caption hashtag #ifcoconutmilk',
  aliases=['อีฟ นมมะพร้าวสูตรใหม่','อีฟ นมมะพร้าว'], ev=r'อีฟ นมมะพร้าว[^ \n]*',
  basis='new formula: p175 "อีฟ นมมะพร้าวสูตรใหม่". p174 (2024-09-10) says only "โฉมใหม่" (new look) so it is not a launch and is not tagged',
  posts=['p175']),

 dict(id='if_grass_jelly_drink', line='if_grass_jelly_drink', flavour_th='น้ำเฉาก๊วย', flavour_en='Grass Jelly Drink',
  brand='IF', col='if',
  th='อีฟ น้ำเฉาก๊วย', en='IF Grass Jelly Drink', en_src='brand',
  en_url='https://taejing.com/product/1549135-%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B9%80%E0%B8%89%E0%B8%B2%E0%B8%81%E0%B9%8A%E0%B8%A7%E0%B8%A2-%E0%B8%95%E0%B8%A3%E0%B8%B2-%E0%B8%AD%E0%B8%B5%E0%B8%9F',
  en_note='No English in captions or on generalbeverage.co.th. "Grass Jelly Drink (if Brand)" is the official Thai FDA registration name (อย. 73-2-01156-6-0044, via taejing.com)',
  aliases=['อีฟ น้ำเฉาก๊วย','น้ำเฉาก๊วย'], ev=r'อีฟ น้ำเฉาก๊วย',
  basis='new product/flavour: "ใหม่‼️ อีฟ น้ำเฉาก๊วย"', posts=['p200','p201']),

 dict(id='if_fruits_tea_tamarind', line='if_fruits_tea', flavour_th='ชามะขาม', flavour_en='Tamarind',
  brand='IF', col='if',
  th='อีฟ ฟรุ๊ตที ชามะขาม', en='IF Fruits Tea Tamarind', en_src='brand', en_url_post='p051',
  en_note='Brand hashtag #IFfruitsTea / #IFFruitsTea in captions plus the flavour named in the caption (ชามะขาม); flavour word in English is our translation',
  aliases=['อีฟ ชาผลไม้ รสมะขาม','อีฟ ฟรุ๊ตที ชามะขาม','ชามะขาม'], ev=[r'อีฟ ฟรุ๊ตที ชามะขาม|อีฟ ชาผลไม้ รสมะขาม', r'อีฟ ฟรุ๊ตที|อีฟ ชาผลไม้'],
  basis='new flavour: "ใหม่‼️ อีฟ ชาผลไม้ รสมะขาม" (p231)',
  posts=['p231','p032','p033','p698'], line_only=['p044','p045','p051']),  # p698 = 27 Aug 2026 FB launch twin of p231

 dict(id='just_squeezed_pineapple_hom_suwan', line='just_squeezed_by_tipco', flavour_th='น้ำสับปะรดหอมสุวรรณ 100%', flavour_en='Hom Suwan Pineapple',
  brand='Tipco', col='tipco_hs',
  th='Just Squeezed by TIPCO น้ำสับปะรดหอมสุวรรณ 100%', en='Just Squeezed by TIPCO Hom Suwan Pineapple', en_src='brand',
  en_url='https://www.minimeinsights.com/2026/10/11/tipco-launches-100-pineapple-and-pomegranate-juices-under-just-squeezed-brand/',
  en_note='"Just Squeezed by TIPCO" is written by TIPCO in the captions; the flavour phrase "100% Hom Suwan Pineapple Juice" is from trade press (Mini Me Insights), not the brand itself',
  aliases=['Just Squeezed by TIPCO น้ำสับปะรดหอมสุวรรณ','น้ำสับปะรดหอมสุวรรณ','น้องสับปะรด'],
  ev=[r'น้ำสับปะรดหอมสุวรรณ|สับปะรดหอมสุวรรณ|น้องสับปะรด', r'Just ?Squeezed( by| By) ?TIPCO|Just ?Squeezed|จัสท์ สควีซด์|จัสต์ สควีซด์'],
  basis='new product line, launched with 2 flavours (p344 "เปิดตัว! น้ำผลไม้ใหม่ของคนเมือง")',
  posts=['p344','p090','p345','p346','p347','p091','p349','p092','p350','p093','p352','p094','p095','p353','p354','p096','p097','p355','p100','p358','p101','p102','p359','p104','p108','p364','p111','p113','p368','p115','p116','p370','p117',
         'p478','p479','p481','p482','p514',
         'p595','p597','p622'],  # 29 Dec refresh: posts that name Hom Suwan pineapple
  line_only=['p351','p356','p360','p363','p502','p504','p507','p513','p528','p530',
             'p593','p619','p621']),

 dict(id='just_squeezed_pomegranate_tunisia', line='just_squeezed_by_tipco', flavour_th='น้ำทับทิมตูนิเซียผสมน้ำผลไม้รวม 100%', flavour_en='Tunisian Pomegranate',
  brand='Tipco', col='tipco_hs',
  th='Just Squeezed by TIPCO น้ำทับทิมตูนิเซียผสมน้ำผลไม้รวม 100%', en='Just Squeezed by TIPCO Tunisian Pomegranate', en_src='brand',
  en_url='https://www.minimeinsights.com/2026/10/11/tipco-launches-100-pineapple-and-pomegranate-juices-under-just-squeezed-brand/',
  en_note='"Just Squeezed by TIPCO" is written by TIPCO in the captions; the flavour phrase "100% Tunisian Pomegranate Juice" is from trade press (Mini Me Insights), not the brand itself',
  aliases=['Just Squeezed by TIPCO น้ำทับทิมตูนิเซีย','น้ำทับทิมตูนิเซีย','น้องทับทิม'],
  ev=[r'น้ำทับทิมตูนิเซีย|ทับทิมตูนิเซีย|น้องทับทิม', r'Just ?Squeezed( by| By) ?TIPCO|Just ?Squeezed|จัสท์ สควีซด์|จัสต์ สควีซด์'],
  basis='new product line, launched with 2 flavours (p344 "เปิดตัว! น้ำผลไม้ใหม่ของคนเมือง")',
  posts=['p344','p090','p345','p346','p348','p091','p349','p092','p350','p093','p352','p094','p095','p353','p354','p096','p097','p355','p098','p100','p358','p101','p107','p108','p364','p110','p111','p366','p115','p116','p370','p117',
         'p478','p479','p490','p491','p514',
         'p595','p597','p622'],  # 29 Dec refresh: posts that name Tunisian pomegranate
  line_only=['p351','p356','p360','p363','p502','p504','p507','p513','p528','p530',
             'p593','p619','p621']),

 dict(id='unif_fresh_delight_kyoho', line='unif_fresh_delight', flavour_th='องุ่นเคียวโฮ', flavour_en='Kyoho',
  brand='Unif', col='unif',
  th='ยูนิฟ เฟรช ดีไลท์ รสองุ่นเคียวโฮ', en='Unif Fresh Delight Kyoho', en_src='brand', en_url='https://en.uni-president.co.th/17757260/juice',
  en_note='Brand site en.uni-president.co.th lists "Unif Fresh Delight 30% Mixed Kyoho with Mixed Vegetable and Fruit juice"',
  aliases=['ยูนิฟ เฟรช ดีไลท์ รสองุ่นเคียวโฮ','#UnifFreshDelight Kyoho'], ev=r'ยูนิฟ เฟรช ดีไลท์ รส[^ \n]+',
  basis='new flavour: "ใหม่ ยูนิฟ เฟรช ดีไลท์ รสองุ่นเคียวโฮ"', posts=['p373','p374']),

 dict(id='unif_heritea_osmanthus', line='unif_heritea', flavour_th='สูตรใหม่ กลิ่นดอกหอมหมื่นลี้', flavour_en='Osmanthus',
  brand='Unif', col='unif',
  th='Heritea (เฮอริทที) สูตรใหม่ กลิ่นดอกหอมหมื่นลี้', en='Heritea Chiang-Nan Green Tea with Osmanthus Flavored', en_src='brand', en_url='https://en.uni-president.co.th/17757261/tea',
  en_note='Brand site en.uni-president.co.th (Tea page)',
  aliases=['Heritea','เฮอริทที','Heritea สูตรใหม่'], ev=r'Heritea',
  basis='new formula: p378 "Heritea สูตรใหม่ ... ปรับสูตรใหม่"', posts=['p378','p396']),

 dict(id='unif_t_honey_lemon', line='unif_t', flavour_th='ฮันนี่เลม่อน', flavour_en='Honey Lemon',
  brand='Unif', col='unif', th='ยูนิฟ ที (UnifT) ฮันนี่เลม่อน (ปรับสูตรใหม่)', en='UnifT Green Tea Honey Lemon', en_src='brand', en_url='https://en.uni-president.co.th/17757261/tea',
  en_note='Brand site en.uni-president.co.th lists "UnifT Green Tea Honey Lemon"',
  aliases=['UnifT Honey Lemon','Unif T Honey Lemon'], ev=[r'Unif ?T Honey Lemon', r'Unif ?T\b|UnifT'],
  basis='new formula: p381 "ปรับสูตร 3 รสชาติใหม่!"', posts=['p381','p386']),
 dict(id='unif_t_kyoho_grape', line='unif_t', flavour_th='องุ่นเคียวโฮ', flavour_en='Kyoho Grape',
  brand='Unif', col='unif', th='ยูนิฟ ที (UnifT) องุ่นเคียวโฮ (ปรับสูตรใหม่)', en='UnifT Kyoho Grape', en_src='brand', en_url='https://en.uni-president.co.th/17757261/tea',
  en_note='Brand site en.uni-president.co.th lists "UnifT Kyoho Grape"',
  aliases=['UnifT Kyoho Grape','Unif T Kyoho Grape'], ev=[r'Unif ?T Kyoho Grape', r'Unif ?T\b|UnifT'],
  basis='new formula: p381 "ปรับสูตร 3 รสชาติใหม่!"', posts=['p381','p386']),
 dict(id='unif_t_ice_tea_lemon', line='unif_t', flavour_th='ไอซ์ที เลม่อน', flavour_en='Ice Tea Lemon',
  brand='Unif', col='unif', th='ยูนิฟ ที (UnifT) ไอซ์ที เลม่อน (ปรับสูตรใหม่)', en='UnifT Decaf 15% Ice Tea Lemon', en_src='brand', en_url='https://en.uni-president.co.th/17757261/tea',
  en_note='Brand site en.uni-president.co.th lists "UnifT Decaf 15% Ice Tea Lemon"; the caption writes "UnifT Ice Tea Lemon"',
  aliases=['UnifT Ice Tea Lemon','Unif T Ice Tea Lemon'], ev=[r'Unif ?T Ice Tea Lemon', r'Unif ?T\b|UnifT'],
  basis='new formula: p381 "ปรับสูตร 3 รสชาติใหม่!"', posts=['p381','p386']),

 dict(id='unif100_carrot_orange_acerola', line='unif_100', flavour_th='แครอทส้มผสมอะเซโรล่าเชอร์รี่', flavour_en='Carrot & Orange with Acerola Cherry',
  brand='Unif', col='unif', th='ยูนิฟ100% รสแครอทส้มผสมอะเซโรล่าเชอร์รี่', en='Unif 100% Mixed Vegetable and Fruit Juice with Carrot & Orange with Acerola Cherry', en_src='brand', en_url='https://en.uni-president.co.th/17757260/juice',
  en_note='Brand site en.uni-president.co.th',
  aliases=['ยูนิฟ100% รสแครอทส้มผสมอะเซโรล่าเชอร์รี่','รสแครอทผสมส้มและอะเซโรล่าเชอร์รี่'],
  ev=r'รสแครอทส้มผสมอะเซโรล่าเชอร์รี่|รสแครอทผสมส้มและอะเซโรล่าเชอร์รี่|รสแครอทส้มผสมอะเซโรล่าเช',
  basis='new flavour: p382 "ยูนิฟ100% 2รสชาติใหม่"', posts=['p382','p388','p398','p399','p401']),
 dict(id='unif100_purple_carrot_acai', line='unif_100', flavour_th='แครอทม่วงผสมอาซาอีเบอร์รี่', flavour_en='Purple Carrot & Acai Berry',
  brand='Unif', col='unif', th='ยูนิฟ100% รสแครอทม่วงผสมอาซาอีเบอร์รี่', en='Unif 100% Mixed Vegetable and Fruit Juice with Purple Carrot & Acai Berry', en_src='brand', en_url='https://en.uni-president.co.th/17757260/juice',
  en_note='Brand site en.uni-president.co.th',
  aliases=['ยูนิฟ100% รสแครอทม่วงผสมอาซาอีเบอร์รี่','รสแครอทม่วงผสมอาซาอีเบอ์รี่'], ev=r'รสแครอทม่วงผสมอาซาอีเบ[^ \n]*',
  basis='new flavour: p382 "ยูนิฟ100% 2รสชาติใหม่"', posts=['p382','p387','p398','p399','p401']),
 dict(id='unif100_apple_aomori', line='unif_100', flavour_th='น้ำแอปเปิ้ลผสมน้ำองุ่นขาว กลิ่นแอปเปิ้ลอาโอโมริ', flavour_en='Apple Aomori',
  brand='Unif', col='unif', th='ยูนิฟ100% น้ำแอปเปิ้ลผสมน้ำองุ่นขาว กลิ่นแอปเปิ้ลอาโอโมริ', en='Unif100% Apple Aomori', en_src='brand', en_url_post='p156',
  en_note='English name written by the brand in the caption of p156 ("Unif100% Apple Aomori")',
  aliases=['ยูนิฟ100% น้ำแอปเปิ้ลผสมน้ำองุ่นขาว','Unif100% Apple Aomori'],
  ev=r'(ยูนิฟ|Unif)100% น้ำแอปเปิ้ลผสมน้ำองุ่น[^ \n]*|ยูนิฟ100%  น้ำแอปเปิ้ลผสมน้ำองุ่น|น้ำแอปเปิ้ลผสมน้ำองุ่น',
  basis='new flavour: p438 "ใหม่! ยูนิฟ100% น้ำแอปเปิ้ลผสมน้ำองุ่นขาว100% กลิ่นแอปเปิ้ลอาโอโมริ"', posts=['p438','p439','p447','p448']),

 dict(id='unif_tea_yuzu', line='unif_tea', flavour_th='ยูซุ', flavour_en='Yuzu',
  brand='Unif', col='unif', th='ยูนิฟ ที ชาดำผสมน้ำส้มยูซุ', en='Unif Tea Yuzu', en_src='brand', en_url_post='p420',
  en_note='English name written by the brand in the caption ("Unif Tea Yuzu")',
  aliases=['Unif Tea Yuzu','Unif Tea ชาดำผสมน้ำส้มยูซุ','ชาดำผสมน้ำส้มยูซุ'], ev=r'Unif Tea Yuzu|ชาดำผสมน้ำส้มยูซุ',
  basis='new flavour: p420 "ใหม่! ต้องลอง!! Unif Tea ชาดำผสมน้ำส้มยูซุ"', posts=['p420','p421','p431']),
 dict(id='unif_tea_aomori_apple', line='unif_tea', flavour_th='แอปเปิ้ลอาโอโมริ', flavour_en='Aomori Apple',
  brand='Unif', col='unif', th='ยูนิฟ ที ชาดำผสมน้ำแอปเปิ้ล กลิ่นแอปเปิ้ลอาโอโมริ', en='Unif Tea Aomori Apple', en_src='brand', en_url_post='p425',
  en_note='English name written by the brand in the caption ("Unif Tea Aomori Apple")',
  aliases=['Unif Tea Aomori Apple','ชาดำผสมน้ำแอปเปิ้ล กลิ่นแอปเปิ้ลอาโอโมริ'], ev=r'Unif Tea Aomori Apple|ชาดำผสมน้ำแอปเปิ้ล กลิ่นแอปเปิ้ลอาโอโมริ',
  basis='new flavour: p422 "Unif Tea รสชาติใหม่ ... กลิ่นแอปเปิ้ลอาโอโมริ"', posts=['p422','p424','p425','p431','p432']),
]

LINES = {  # product_line id -> display names
 'cocomax_plus_magnesium': ('โคโค่แม็ก สูตรพลัสแมกนีเซียม','Cocomax Plus Magnesium'),
 'cocomax_sparkling': ('Cocomax Sparkling น้ำมะพร้าวซ่า','Cocomax Sparkling'),
 'if_coconut_milk': ('อีฟ นมมะพร้าว','IF Coconut Milk'),
 'if_grass_jelly_drink': ('อีฟ น้ำเฉาก๊วย','IF Grass Jelly Drink'),
 'if_fruits_tea': ('อีฟ ฟรุ๊ตที','IF Fruits Tea'),
 'just_squeezed_by_tipco': ('Just Squeezed by TIPCO','Just Squeezed by TIPCO'),
 'unif_fresh_delight': ('ยูนิฟ เฟรช ดีไลท์','Unif Fresh Delight'),
 'unif_heritea': ('Heritea','Heritea'),
 'unif_t': ('ยูนิฟ ที (UnifT)','UnifT'),
 'unif_100': ('ยูนิฟ100%','Unif 100%'),
 'unif_tea': ('ยูนิฟ ที (Unif Tea)','Unif Tea'),
}

def add_months(d, n):
    m = d.month - 1 + n
    y = d.year + m // 12; m = m % 12 + 1
    return dt.date(y, m, min(d.day, calendar.monthrange(y, m)[1]))

def load():
    """Captions come from the repo post files (17 Dec 2026: base.json is no longer needed).
    Facebook: full_caption, else caption_first_200. TikTok: caption. Joined on post_url."""
    rows = list(csv.DictReader(open(D+'post_labels.csv', encoding='utf-8-sig', newline='')))
    cap = {}
    for r in csv.DictReader(open(DATA+'fb_posts.csv', encoding='utf-8-sig')):
        cap[r['post_url']] = r['full_caption'] or r['caption_first_200']
    for r in csv.DictReader(open(DATA+'tiktok_posts.csv', encoding='utf-8-sig')):
        cap[r['post_url']] = r['caption']
    base = {r['post_id']: {'caption': cap.get(r['post_url'], '')} for r in rows}
    return rows, base

def quote(cap, ev):
    for e1 in (ev if isinstance(ev, list) else [ev]):
        r = quote1(cap, e1)
        if r: return r
    return ''

def quote1(cap, ev):
    ms = [m for m in re.finditer(ev, cap, re.I)]
    if not ms: return ''
    body = [m for m in ms if not (cap.rfind('#', 0, m.start()) > cap.rfind(' ', 0, m.start()) and cap.rfind('#', 0, m.start()) > cap.rfind('\n', 0, m.start()))]
    m = (body or ms)[0]
    ls = cap.rfind('\n', 0, m.start()) + 1
    le = cap.find('\n', m.end()); le = len(cap) if le < 0 else le
    return cap[max(ls, m.start() - 45):min(le, m.end() + 60)].strip()

def order_key(r, base):
    """sort posts of one channel: by date; same-day TikTok posts by the time encoded in the TikTok video id;
    same-day Facebook posts cannot be ordered from our data -> post_id (flagged in METHOD.md)"""
    m = re.search(r'/video/(\d+)', r['post_url'])
    t = int(m.group(1)) >> 32 if (m and r['platform'] == 'tiktok') else 0
    return (r['post_date'], t, int(r['post_id'][1:]))

def main(dry=False):
    rows, base = load()
    byid = {r['post_id']: r for r in rows}
    line_flavours = {}
    for p in P: line_flavours.setdefault(p['line'], []).append(p['id'])
    # product facts
    info = {}
    for p in P:
        posts = list(dict.fromkeys(p['posts']))
        first = sorted((byid[i] for i in posts), key=lambda r: order_key(r, base))[0]
        ld = dt.date.fromisoformat(p['launch_date']) if p.get('launch_date') else dt.date.fromisoformat(first['post_date'])
        until = dt.date.fromisoformat(p['new_until']) if p.get('new_until') else add_months(ld, 3)
        info[p['id']] = dict(p=p, launch=ld, until=until, first=first)
    # post -> list of product ids
    assign = {}
    dropped_outside = []
    for p in P:
        ids = list(dict.fromkeys(p['posts'] + p.get('line_only', []) + p.get('teasers', [])))
        for i in ids:
            r = byid[i]
            assert r['brand'] == p['brand'] and r['page_column'] == p['col'] and r['in_tables'].lower() in ('yes','true'), (i,)
            d = dt.date.fromisoformat(r['post_date'])
            inf = info[p['id']]
            if i in p.get('teasers', []):
                assert d < inf['launch'], ('teaser not before launch', i)
            elif not (inf['launch'] <= d <= inf['until']):
                dropped_outside.append((p['id'], i, r['post_date'])); continue
            prods = [p['id']]
            if i in p.get('line_only', []):
                # all flavours of the line that are inside their own window on this date
                prods = [q for q in line_flavours[p['line']] if info[q]['launch'] <= d <= info[q]['until']]
            for q in prods:
                assign.setdefault(i, [])
                if q not in assign[i]: assign[i].append(q)
    # launch = first post for the product on EACH channel (page_column + platform)
    launch_posts = {}   # product -> set(post ids)
    for pid, inf in info.items():
        chans = {}
        for i, qs in assign.items():
            if pid in qs and dt.date.fromisoformat(byid[i]['post_date']) >= inf['launch']:   # teasers before launch_date never get the launch tag
                chans.setdefault((byid[i]['page_column'], byid[i]['platform']), []).append(byid[i])
        launch_posts[pid] = {sorted(v, key=lambda r: order_key(r, base))[0]['post_id'] for v in chans.values()}
    out = {}
    for r in rows:
        o = {c: '' for c in NEW_COLS}; o['tag_launch'] = 'no'; o['tag_new_product'] = 'no'
        i = r['post_id']
        if i in assign:
            qs = assign[i]
            o['tag_new_product'] = 'yes'
            o['tag_launch'] = 'yes' if any(i in launch_posts[q] for q in qs) else 'no'
            o['product_id'] = ';'.join(qs)
            o['product_name_th'] = ';'.join(info[q]['p']['th'] for q in qs)
            o['product_name_en'] = ';'.join(info[q]['p']['en'] for q in qs)
            o['tag_evidence_quote'] = ' || '.join(quote(base[i]['caption'], info[q]['p']['ev']) for q in qs)
            for part in o['tag_evidence_quote'].split(' || '):
                assert part and part in base[i]['caption'], ('quote', i)
        out[i] = o
    prods = []
    for p in P:
        inf = info[p['id']]
        en_url = p.get('en_url') or byid[p['en_url_post']]['post_url']
        lposts = sorted((byid[i] for i in launch_posts[p['id']]), key=lambda r: order_key(r, base))
        launch_url = p.get('first_launch_post_url') or inf['first']['post_url']
        prods.append(dict(product_id=p['id'], product_line=p['line'], product_line_name_th=LINES[p['line']][0], product_line_name_en=LINES[p['line']][1],
            flavour_th=p['flavour_th'], flavour_en=p['flavour_en'], brand=p['brand'], page_column=p['col'],
            name_th=p['th'], name_en=p['en'], name_en_source=p['en_src'], name_en_source_url=en_url, name_en_source_note=p['en_note'],
            aliases=p['aliases'], launch_date=inf['launch'].isoformat(), launch_date_source=p.get('launch_date_source') or 'first_launch_post_found',
            launch_date_source_url=launch_url, new_until=inf['until'].isoformat(),
            is_new_now=(inf['launch'] <= COLLECTED <= inf['until']), first_launch_post_url=launch_url,
            launch_post_urls_by_channel={f"{r['page_column']}|{r['platform']}": r['post_url'] for r in lposts},
            new_product_basis=p['basis'], collected_at=inf['first']['collected_at']))
    if dry:
        for i in sorted(assign, key=lambda i: (byid[i]['post_date'], i)):
            print(i, byid[i]['post_date'], byid[i]['platform'][:2], out[i]['tag_launch'], assign[i])
        print('outside window, not tagged:', dropped_outside)
        return
    fields = [f for f in rows[0].keys() if f not in NEW_COLS] + NEW_COLS
    with open(D+'post_labels.csv', 'w', newline='', encoding='utf-8-sig') as f:
        w = csv.DictWriter(f, fieldnames=fields); w.writeheader()
        for r in rows:
            rr = {k: r[k] for k in fields if k not in NEW_COLS}; rr.update(out[r['post_id']]); w.writerow(rr)
    json.dump(prods, open(D+'new_products.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    print('tagged posts:', sum(1 for v in out.values() if v['tag_new_product'] == 'yes'), 'launch-tag posts:', sum(1 for v in out.values() if v['tag_launch'] == 'yes'))
    print('outside window, not tagged:', dropped_outside)

if __name__ == '__main__':
    main('--dry' in sys.argv)
