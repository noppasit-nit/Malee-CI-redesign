# Content ideas for Malee

These are hypotheses for a person to review. They are not findings. The page labels each set: "Suggestions based on N posts over 2 collected months. A hypothesis, not proof." Theme names are keyword buckets and are marked [Unverified] on the page.

The rules and the synonym list are on Data notes. A post can match more than one theme. Counts below are every collected post (`kind = post`), with the default brand, channel, and type filters (all of them on).

Presenter or celebrity is a tag, not a theme. 863 posts carry it (a fan type, a presenter flag, or a name in the caption). A post can have the tag and a theme.

| Theme | Posts |
|---|---:|
| Product | 441 |
| Promo | 110 |
| New product | 93 |
| Campaign | 35 |
| Recipe or usage | 32 |
| Seasonal | 19 |
| Brand or corporate | 15 |
| Complaint response | 0 |
| No theme rule | 707 of 1,262 |

The 707 unclassified captions match none of the theme keyword lists on the previous file. Many are fan posts that name a person and not a drink. They still show the presenter tag.

After the 1 Dec pull, owned Facebook and TikTok captions are classified from the full caption. `scripts/theme_counts.py` reports 108 of 470 unmatched on the old rules, 121 when Facebook uses only the first 200 characters, and 33 of 470 on the new rules. Terms added are listed in `scripts/THEME_TERMS.md`.

Engagement is the original formula, scored inside one platform: views × 0.01, or impressions if views are absent, plus likes or reactions, plus comments or replies × 2, plus shares, or reposts and quotes. A post with no summable figure is counted and left out of the sum.

## Promo

English

- Put the price and the end date in the first two lines. The matched promo captions that name a baht price do this.
- If the post is a giveaway, say what is given in the same caption. The rule matches posts that use แจก.
- Keep one offer in the post. A second offer in the same caption is a different post in this file.

Thai

- ใส่ราคาและวันสิ้นสุดในสองบรรทัดแรก โพสต์โปรที่ระบุราคาเป็นบาทในไฟล์นี้ทำแบบนั้น
- ถ้าเป็นโพสต์แจกของ ให้บอกในแคปชันเดียวกันว่าแจกอะไร กฎนี้จับโพสต์ที่มีคำว่าแจกซึ่งทำแบบนั้น
- หนึ่งโพสต์หนึ่งข้อเสนอ ข้อเสนอที่สองในแคปชันเดียวกันเป็นคนละโพสต์ในไฟล์นี้

## New product

English

- Open with the new name. The highest posts in this theme start with a new line such as Cocomax Plus Magnesium or Just Squeezed.
- Say the one new thing, such as magnesium or the fruit, in that first sentence.
- Use one product in the post. The matched launch captions name one line.

Thai

- ขึ้นต้นด้วยชื่อสินค้าใหม่ โพสต์ที่การมีส่วนร่วมสูงในธีมนี้ขึ้นต้นด้วยไลน์ใหม่ เช่น โคโค่แม็กพลัสแมกนีเซียม หรือ Just Squeezed
- บอกสิ่งที่ใหม่เพียงอย่างเดียว เช่น แมกนีเซียมหรือผลไม้ ในประโยคแรกนั้น
- หนึ่งโพสต์หนึ่งสินค้า แคปชันเปิดตัวที่ตรงกฎระบุไลน์เดียว

## Recipe or usage

English

- Name the menu in the first line, as the IF matcha and IF coconut-coffee captions do.
- Write the short steps in the caption rather than only on the picture.
- On TikTok, use the format field the matched posts already use. Do not assume a format the file did not record.

Thai

- ตั้งชื่อเมนูในบรรทัดแรก แบบแคปชันอีฟมัทฉะและอีฟกาแฟน้ำมะพร้าว
- เขียนขั้นตอนสั้นๆ ในแคปชัน ไม่ใช่ไว้บนรูปอย่างเดียว
- บนทิกท็อก ให้ใช้รูปแบบที่โพสต์ที่ตรงกฎบันทึกไว้แล้ว อย่าสมมติรูปแบบที่ไฟล์ไม่ได้บันทึก

## Product

English

- Name the drink in the first line. The posts this rule matches do that with coconut water, juice, or tea.
- If a presenter is also tagged, put the drink in the same sentence as the name.
- One drink per post, matching the captions that name a single product.

Thai

- ระบุชื่อเครื่องดื่มในบรรทัดแรก โพสต์ที่ตรงกฎนี้ทำแบบนั้นกับน้ำมะพร้าว น้ำผลไม้ หรือชา
- ถ้ามีป้ายพรีเซนเตอร์ด้วย ให้ใส่ชื่อเครื่องดื่มในประโยคเดียวกับชื่อคน
- หนึ่งโพสต์หนึ่งเครื่องดื่ม ตามแคปชันที่ระบุสินค้าเดียว

## Campaign

English

- Name the activity in the first line. Matched captions use words such as activity, invite, or giveaway.
- Say what the reader does next, in that same caption.
- Keep the activity to one post.

Thai

- ระบุชื่อกิจกรรมในบรรทัดแรก แคปชันที่ตรงกฎใช้คำว่ากิจกรรม ชวน หรือแจก
- บอกในแคปชันเดียวกันว่าผู้อ่านต้องทำอะไรต่อ
- หนึ่งกิจกรรมต่อหนึ่งโพสต์

## Brand or corporate

English

- Lead with the award or company fact. Matched captions name Superbrands or an award.
- Keep the drink name in the same post so it is not only a company announcement.
- One company fact per post.

Thai

- ขึ้นต้นด้วยรางวัลหรือข้อเท็จจริงของบริษัท แคปชันที่ตรงกฎระบุ Superbrands หรือรางวัล
- ใส่ชื่อเครื่องดื่มในโพสต์เดียวกัน เพื่อไม่ให้เหลือแค่ประกาศองค์กร
- หนึ่งข้อเท็จจริงของบริษัทต่อหนึ่งโพสต์

The old celebrity bucket is no longer a theme. Those suggestions now sit on Product, for posts that also have the presenter tag.

## Seasonal

English

- Name the occasion in the first line. Matched captions name Loy Krathong, Christmas, or Chinese New Year.
- Name the drink in the next line of that same caption.
- Keep the festival name and the drink together. Do not add a claim the caption does not make.

Thai

- ระบุเทศกาลในบรรทัดแรก แคปชันที่ตรงกฎระบุลอยกระทง คริสต์มาส หรือตรุษจีน
- ระบุเครื่องดื่มในบรรทัดถัดไปของแคปชันเดียวกัน
- ให้ชื่อเทศกาลกับชื่อเครื่องดื่มอยู่ด้วยกัน อย่าเพิ่มข้ออ้างที่แคปชันไม่ได้บอก

## Complaint response

The rules matched 0 posts. No idea is written. The collected complaint is a comment, not a brand post, and it stays on the alert strip.
