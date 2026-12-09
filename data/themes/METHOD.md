# Method: themes, formats and aggregates (Malee competitor dashboard)

Data only. Nothing here was pushed to any repo. The cloned repo (HEAD dcc03ee) was read, not changed.
All times are Asia/Bangkok. Collected date = 2026-12-01.

## Source of truth
`post_labels.csv` is the primary file: one row per brand-owned post (473 rows).
`aggregates.json` is derived from it by `aggregate.py`, for any date range:
`python3 aggregate.py --start 2026-11-25 --end 2026-12-01 [--platform all|facebook|tiktok]`.
Every cell lists the post URLs behind it. A time-range picker needs only the label file and the same logic.

## What is labelled
Every post the tables count: kind post, type brand, Facebook and TikTok = 470 posts (FB 167, TikTok 303), minus the 3 excluded cover-photo updates = 467 counted. Before the exclusion the window counts matched `data.json` exactly (current 81, previous 67, last 30 days 78, last 7 days 18, all 470); after it: current 79, last 30 days 76, all 467.
3 IF X posts are labelled too but flagged `in_tables = no` and left out of every table, as the app leaves them out.
Per post: URL, brand, page, platform, date, format, theme, evidence_quote (Thai, exact substring of the caption), reason (one English line), caption_source, labeled_at, plus window, collection_method, collected_at.

## User rules (8 Dec 2026)
Decided by the user; these replace the earlier launch rule.
1. **Main message decides the theme.** Read what the post is mainly about, not its footer.
2. **A shop footer alone is not Sales.** "Now available", where-to-buy lines and shop links do not make a post sales_promotion.
3. **Content-led rule (replaces the launch rule).** A post is sales_promotion only when its MAIN message is a deal/promotion: discount, promo price, buy-X-get-Y, a sale event such as 12.12 with a deal, or a purchase-required contest. If the post tells the product story or its claims (including new-product launches, story-style ads, presenter campaign content) it is branding_storytelling, even with "now available", shop links or buy footers. A shelf price with no discount is not a deal.
4. **Cover-photo updates are excluded.** The 3 Facebook cover-photo updates (Cocomax 1622088049959528, Malee 1545540860942596, Unif 1572921631546494) stay in the file with `in_tables = false` and `exclusion_note = "cover photo update, not a content post"`, and are left out of every count.
5. **Tipco TikTok column (superseded 8 Dec 14:41, see below).** Earlier TikTok @tipco.online was kept as its own column. Every row has `platform` and `page_column`, so the planned platform filter works.

### What changed when the rules were applied
- Re-read: the 57 launch posts, the 2 "12.12 TikTok Shop sale tag" posts, and every other sales_promotion post.
- **84 labels moved sales_promotion -> branding_storytelling:** 56 of the 57 launch posts, both 12.12 tag posts, and 26 other posts (where-to-buy, availability, regular shelf price, plain shop calls, trade-show booth, co-brand menu).
- Kept Sales among the launch posts: p090 only (it states a special price, 46 vs 49 baht, and "โปรระยะเวลาจำกัด").
- **1 label moved no_caption -> branding_storytelling:** p258, Malee TikTok 7575167687014321415. Its caption is hashtags only, so it was labelled from the cover image (an orange tree full of ripe fruit). `caption_source = image`, reason says "labelled from image", `evidence_quote` is empty because the image has no text. Confidence medium.
- Theme totals, all 473 rows: branding_storytelling 302, consumer_engagement 72, sales_promotion 53, trends_culture 43, no_caption 3 (the 3 excluded cover updates).
- Counted posts (467 = 470 Facebook/TikTok minus 3 cover updates): branding_storytelling 300, consumer_engagement 72, sales_promotion 53, trends_culture 42.
- Confidence: the 71 "shop footer" close calls are now high, because rule 2 decides them. 11 counted posts stay medium (listed in close_calls_review.csv).

## User rules 8 Dec 2pm
1. **Second theme, sparingly.** New column `theme2` (blank by default). A post gets `theme2` only when it clearly does a second, separate job. A shop footer never counts. Maximum 2 themes.
2. **Invitation to a booth, event or activity = consumer_engagement**, even with a mascot or product.
3. **Presenter content = branding_storytelling.**
4. **Sale-event or special-price signal = sales_promotion**, even without a stated price: 11.11, 12.12, ราคาพิเศษ, แลกซื้อ, a bundle/set-cheaper deal, "sale coming".
5. **Festivals and seasons = trends_culture.** Shopping days 11.11 and 12.12 are Sales, not culture.
6. **A normal shelf price alone is not Sales.**

### How the second theme was looked for
Only two groups were read: the 11 posts in `close_calls_review.csv`, and candidates from a caption keyword scan for sale events/deals, festivals/seasons and invitations (booth, event, ชวน, เชิญ, ร่วมกิจกรรม and similar). The scan matched 164 posts; with the 11 close calls the union is 167 posts, all read as keyword-in-context snippets, and the borderline ones in full.
Result: 5 posts have a theme2, all from the user's exact labels for the close calls. No other candidate clearly did a second, separate job, so none got a theme2.

### Primary-theme changes in this pass
- p079 Malee FB 1517056637124352: branding_storytelling -> sales_promotion (theme2 branding_storytelling)
- p090 Tipco HS FB 1512410307586983: sales_promotion -> branding_storytelling (theme2 sales_promotion)
- p244 Malee TikTok 7447085293133466898: branding_storytelling -> sales_promotion
- p245 Malee TikTok 7447462658179173639: branding_storytelling -> sales_promotion
- p410 Unif TikTok 7489413483746954514: branding_storytelling -> trends_culture (theme2 branding_storytelling)
- p013 Cocomax FB 1605646954936971, p049 IF FB 1526173379614162, p343 Tipco TikTok 7685592436545948949: branding_storytelling -> consumer_engagement (booth/activity invitations, rule 2)
- p035 IF FB 1473760568188777: the user listed consumer_engagement, conditional on a booth/event invitation. The caption ("วันนี้ YEYE ขอรับบทพนักงานขาย SUPER MATCHA 1 วัน", 3 co-brand menus, "ห้ามพลาด") and the image (mascot behind a counter with two matcha drinks, text "เมื่อ YEYE ต้องมาขายมัทฉะ") show no booth or event invitation. Kept branding_storytelling and left it medium for the user to decide.

### Multi-theme method (aggregates)
- A theme row counts a post if the row's theme is its `theme` or its `theme2`.
- The Total row counts unique posts, so it equals the format Total in every window (checked for all 8 windows).
- New row `in_2_themes` = posts with a theme2, listing their URLs. `rivals_avg` is computed for it like every other row.
- Theme rows can add up to more than Total, by the number of second themes.
- The gap marker uses the same multi-theme membership for theme rows. The rule itself is unchanged.

## User rule 2:05pm (8 Dec 2026)
1. The 3 booth/activity moves to consumer_engagement (p013, p049, p343) are confirmed.
2. IF p035 stays branding_storytelling; confidence high; note "user did not change; default kept".
3. **Festival/season + deal or event = two themes.** A post whose setting is a festival or season (Songkran, New Year, Loy Krathong, Christmas, Chinese New Year, Valentine, Halloween, vegetarian festival) and that also carries a real deal/promo or an event/booth/activity invitation gets both: trends_culture plus sales_promotion or consumer_engagement. Whichever is the main message is the primary theme; the other goes in `theme2`. Maximum 2 themes.

### Applied
- Two themes added (theme2 = trends_culture): p054 (Loy Krathong online activity, CE), p184 (Valentine booth, CE), p262 (Chinese New Year + buy-999-get-bag, Sales), p277 (Songkran price promo, Sales), p276 (Songkran quiz/free drink at BTS, CE), p041 (vegetarian festival comment contest, CE).
- p001 and p002 (Cocomax promo price): the caption says "มีกิจกรรมให้ร่วมสนุกกันด้วยน้า" / "และยังมีกิจกรรมร่วมสนุกอีก" with dates 1-15 Sep, a joinable activity, so theme2 = consumer_engagement. Primary stays sales_promotion.
- Not given a second theme (my call, listed in close_calls_review.csv): p217 (Valentine pause game), p218 (Valentine share-moments), p442 (New Year meme quiz), p270 (internal Valentine workshop), p376 (vegetarian festival content). None invites to an event/booth/activity or carries a deal.
- No primary theme changed in this pass.
- Posts with a theme2 now: 13.

## User decision 8 Dec 14:41: Tipco has 2 columns
- Tipco has only 2 columns, not 3. TikTok @tipco.online is a juice account (95 of 101 captions mention juice or fruit, 0 mention herbs), so it merges into the non-herb Tipco column together with Facebook Tipco.HealthSociety.
- In `post_labels.csv` the 101 TikTok @tipco.online rows, previously a separate column, now have `page_column = tipco_hs`. `page` and `platform` are unchanged. Themes and formats are unchanged.
- `aggregate.py`: the separate TikTok Tipco column dropped; tipco_hs display name = "Tipco juice (Health Society FB + TikTok tipco.online)"; rivals average over 5 columns. The earlier the old "rivals average excluding the separate TikTok Tipco column" field field is removed. Gap-check logic unchanged (Tipco is still one rival there).

## Themes (one per post, by reading the caption)
Each caption was read by a person-style reader pass, not matched on keywords. The old keyword rules in app.js are not used.
- trends_culture, consumer_engagement, branding_storytelling, sales_promotion.
- Tie-break, applied in this order: Sales > Engagement > Trends > Branding.
- `no_caption` = no caption, or hashtags only. Originally 4 posts; after the 8 Dec rules the 3 cover-photo updates are excluded and the TikTok hashtag-only post is labelled from its image, so no counted post is no_caption.
- Earlier decision rules (superseded by "User rules (8 Dec 2026)" above; kept for history):
  1. **Footer rule.** Nearly every post ends with a 7-Eleven / Shopee / shop-link footer. Read literally ("where to buy = Sales") almost everything becomes Sales. I let the post's main message decide; a footer alone does not make it Sales. A post whose main message is the offer, price, sale day or purchase-needed contest is Sales.
  2. **Launch rule (replaced by the content-led rule).** A new product launch counts as Sales only if the caption says it is on sale or where to buy it now; a pure product story is Branding.
  3. **Sensitivity.** `buy_cta_present` marks posts with any buy link/CTA, and `theme_strict_buy_cta` is the theme if every buy CTA counted as Sales. Overall: primary Sales 137, strict Sales 232 (of 473). Use it to see how much the footer rule moves the numbers.
- `confidence` is high (340) or medium (133). Medium = a judgment call between two themes.

## Sample check
71 posts (15%, random seed 20261208) re-read against their labels: 0 changed. This was done by the same reader, so it is not independent. Borderline posts are flagged medium (e.g. p004, p066, p035, p275, p244/p245 tag-only 12.12 sale, p169). Checky should spot-check, and I expect a real disagreement rate above zero.

## Formats
Taken from the source `format` column and kept as originally recorded: video (reel, gif), single_photo, multi_photo (Facebook album + TikTok photo carousel), text. `format_original` keeps the source value. A missing format stays "no data" (none occurred). One conflict: p007 is typed "photo album" but its format column says photo; I used the format column and noted it in `format_note`.
Counts: video 328, single_photo 90, multi_photo 52, text 3 (all 473).

## Pages and Tipco
Columns (since 8 Dec 14:41): Malee, Cocomax, IF, Unif, Tipco juice (Health Society FB + TikTok tipco.online), Tipco Wellness Herb.
- Facebook Tipco.HealthSociety -> Tipco Health Society (29 posts); TipcoWellnessHerb.Official -> Tipco Wellness Herb (24 posts).
- TikTok @tipco.online (101 posts) is merged into the Tipco juice column with Facebook Tipco.HealthSociety (29 posts), by the user decision of 8 Dec 14:41. The `page` and `platform` fields still show the TikTok account.
- X: no Tipco account is collected. No Instagram or YouTube data exists for Tipco.

## Aggregation
- Primary tables combine all platforms in one table per window: format rows (video, photo>single, photo>multi, text, Total) and theme rows (4 themes, no_caption, Total) by page column. Per-platform tables are an optional extra in the same file.
- `rivals_avg` = mean of the 5 rival page columns (Cocomax, IF, Unif, Tipco juice, Tipco Wellness Herb) that have data, rounded to 1 decimal. The pages averaged are listed per table.
- **No data rule:** a page column with 0 posts in a window is "no data" when any of its accounts has partial coverage (all Facebook accounts do); a zero from a complete source (TikTok) is a real 0. No data columns are left out of the average. Facebook counts are lower bounds. In the standard windows (current, previous, last 30 days) no column is no data; in last 7 days Unif is.
- Windows precomputed: current_window, previous_window (meta.windows), last_30d, previous_30d, last_7d, previous_7d, this_calendar_week, all_dates.

## User rule 8 Dec 2026 15:20: gap / strong signal (replaces the old gap marker)
Plain English. The rule applies to every format row and every theme row, in each window and each platform view (all, Facebook, TikTok).
- Rivals are the 5 rival page columns: Cocomax, IF, Unif, Tipco juice (tipco_hs), Tipco Wellness Herb (tipco_wh). Tipco is not summed. The rivals' average is the mean of those 5 columns.
- **GAP:** Malee is at most half the rivals' average, AND the rivals' average minus Malee is at least 3, AND at least 3 of the 5 rival columns have at least 1 post in that row.
- **STRONG:** Malee is at least twice the rivals' average, AND Malee minus the rivals' average is at least 3.
- Otherwise: no signal.
- A cell that is "no data" or partial is never treated as 0. If Malee's data, or a rival's data, for that row is missing ("no data"), the signal is "no data", not gap.
- A rival page with no account on the chosen platform (Tipco Wellness Herb on TikTok) is left out of the average and of the count of rivals posting. It is not a data gap.
- The thresholds are named constants in `aggregate.py`: `GAP_RATIO_MAX = 0.5`, `GAP_DIFF_MIN = 3`, `GAP_RIVALS_POSTING_MIN = 3`, `STRONG_RATIO_MIN = 2.0`, `STRONG_DIFF_MIN = 3`. The function `signal_for_row()` is written so the site can mirror it and recompute live when the brand filter changes.
- Output per row: signal (gap / strong / none / no_data), malee, rivals_avg, ratio (Malee / rivals' average), diff (rivals' average - Malee), rivals_posting, reason. In `aggregates.json`: `gap_check` (combined) and `gap_check_by_platform`.

ไทย: ถ้ามาลีมีโพสต์ไม่เกินครึ่งของค่าเฉลี่ยคู่แข่ง และค่าเฉลี่ยคู่แข่งมากกว่ามาลีอย่างน้อย 3 โพสต์ และมีคู่แข่งอย่างน้อย 3 ใน 5 คอลัมน์ที่โพสต์ในแถวนั้น = "gap" (มาลีตามหลัง). ถ้ามาลีมีอย่างน้อย 2 เท่าของค่าเฉลี่ยคู่แข่ง และมากกว่าค่าเฉลี่ยอย่างน้อย 3 โพสต์ = "strong" (มาลีนำ). ถ้าข้อมูลของมาลีหรือคู่แข่งขาด = "no data".

**[Unverified interpretation]** "at least 3 rivals posted" is read as: at least 3 of the 5 rival page columns have at least 1 post in that row. The user should confirm.

Worked example, current window (31 Oct - 1 Dec 2026), all platforms:
- Format video: Malee 0, rivals Cocomax 8, IF 4, Unif 0, Tipco juice 4, Tipco Wellness Herb 6. Average (8+4+0+4+6)/5 = 4.4. Malee 0 <= 0.5 x 4.4 = 2.2; 4.4 - 0 = 4.4 >= 3; 4 of 5 rival columns posted. **GAP.**
- Theme branding_storytelling: Malee 1, rivals 8, 3, 0, 14, 15. Average 8.0. 1 <= 4.0; 8.0 - 1 = 7.0 >= 3; 4 of 5 posted. **GAP.**
- Format single_photo: Malee 4, average 7.2. 4 <= 3.6 is false, and 4 >= 14.4 is false. **No signal.**

Note on "partial": every Facebook account has partial coverage (lower bound). I did not treat a lower-bound count above zero as "partial" for this rule; only a cell marked "no data" (a zero from a partial source) or missing blocks the signal. If the user means every Facebook-based count is partial, all combined and Facebook views would be "no data". [Unverified interpretation]

## User rule 9 Dec 2026 10:02: launch and new-product tags

Two yes/no tags sit NEXT TO the themes. They do not replace or change `theme` or `theme2`, and no existing column or value changed (checked cell by cell against `r7/post_labels.csv`).

- **Launch tag (`tag_launch`)**: the caption itself announces a specific, named product as new, with words like ใหม่!, เปิดตัว, new, รสชาติใหม่ or สูตรใหม่. A sale-only post, an award, or a generic "new" that does not name a product is not a launch.
- **New-product rule**: a product counts as new ONLY if we found at least one launch post for it in our data.
- **`launch_date`**: the date of the earliest launch post we found for that product on any page or platform. If a free public brand or press-release source gives an EARLIER official date, that date is used and its URL stored (`launch_date_source = "official"`; today this happens once, for Malee COCO Coconut Matcha: press release 21 Jan 2026). Otherwise `launch_date_source = "first_launch_post_found"`. No date is guessed.
- **New-product tag (`tag_new_product`)**: every post that names the product from `launch_date` up to `launch_date` + 3 calendar months (`new_until`), including sale, sampling and engagement posts, plus teaser posts before `launch_date` that clearly name the product (only one: Cocomax p016, hashtags name Plus Magnesium). Launch posts always get both tags.
- Each product has its own window. Two products of one brand can be new at the same time.
- **Product names**: one canonical product with `name_th`, `name_en` and aliases. `name_en` is the brand's own English name wherever one exists (caption, brand website, pack text, Shopee/Lazada, in that order) with its URL; 0 of 15 products use `our_translation`.
- **Hand check**: every candidate was read by hand. A keyword scan gave 175 candidate posts, many false hits (shop footers, "new year", new pack sizes, new packaging, café menus). If it was unclear whether a post names the product, or whether it is new, it is NOT tagged and is listed in `new_product_review.csv` (post_url, caption quote, question).

Conventions I chose (please confirm):
1. A post that names a product only in a hashtag gets the new-product tag only, never the launch tag (e.g. Just Squeezed p368). A hashtag that is clearly campaign boilerplate on a post about something else is not tagged (Cocomax p024, IF p178/p181; in the review file).
2. "มาแล้ว" or "แล้ววันนี้" alone is not a launch word.
3. Launch posts are tagged even when they fall after `new_until` (Heritea re-announcements p404/p407/p408/p417; Malee COCO Coconut Matcha p062), because the user said launch posts get both tags. `is_new_now` still comes from `new_until`.
4. A post naming 2 products carries both in the same cell, separated by `;` (5 posts: p382, p398, p399, p401, p431). `tag_evidence_quote` separates the quotes with ` || `.
5. Just Squeezed by TIPCO is ONE product line (pineapple + pomegranate flavours); most captions name the line, not one flavour.
6. A new formula or new look that the caption announces with ใหม่/สูตรใหม่ counts (IF Coconut Milk, UnifT, Heritea, Malee Power Plants "เวอร์ชั่นใหม่"). New packaging only (Tipco NFC new box, Unif Fresh new look), new pack sizes and gift sets do not (review file).

ภาษาไทย: แท็ก "เปิดตัว" ใช้เมื่อแคปชั่นประกาศสินค้าที่ระบุชื่อว่าใหม่เท่านั้น และแท็ก "สินค้าใหม่" ใช้กับโพสต์ที่พูดถึงสินค้านั้นภายใน 3 เดือนนับจากวันเปิดตัว โดยไม่เปลี่ยนธีมเดิมของโพสต์

Not tagged yet: products whose launch post falls before our current earliest data (2024-08-08) are not tagged yet, because the user will later extend data collection about 3 months further back; they can be added then.

Reproduce: `python3 apply_tags.py` (adds the 6 columns to `post_labels.csv`, writes `new_products.json`), then `python3 aggregate.py --all-windows`. If `build_labels.py` is ever re-run it rebuilds `post_labels.csv` without these columns, so run `apply_tags.py` after it.

Earlier-date candidates from trade media or reviews were NOT used because they are not brand or press-release sources (Heritea 2024-10-06, Unif100% Apple Aomori 2025-11-12, Cocomax TrueID short 2026-11-04, IF Grass Jelly review 2025-08-18); they are listed in `new_product_review.csv`.

## User rules 9 Dec 2026 10:33

These rules update the 10:02 section above. Where they differ, this section wins. Theme and theme2 and every other existing column are unchanged (checked cell by cell against `r7/post_labels.csv`).

1. **Window is strict.** `tag_new_product` applies only from `launch_date` to `new_until` (launch_date + 3 calendar months). A post after `new_until` gets no tag at all, even if it re-announces the product. The earlier exception "launch posts keep both tags after the window" is removed. Effect: the Heritea re-announcements p404, p407, p408, p417 (2025-02-20 to 2025-06-18) are no longer tagged. **Teaser rule (approved by the user at 10:02; the 10:33 rules did not remove it; corrected 9 Dec 10:36):** a teaser before `launch_date` that clearly names the product gets `tag_new_product = yes` and no launch tag. Cocomax p016 (2026-11-12, product named only in the hashtags #CocomaxPlusMagnesium / #โคโค่แม็กสูตรพลัสแมกนีเซียม) is tagged this way and its review row is closed as "teaser rule". Checked every other product for pre-launch posts: none other clearly names a product (IF Coconut Milk p174 says only "โฉมใหม่", new look, so it stays untagged; Tipco p273, 2026-03-10, is about the Hom Suwan pineapple fruit, not Just Squeezed).
2. **Only a new flavour or a new formula is a new product.** New packaging, a new look, a new box, a gift set or a new pack size is not new.
   - IF Coconut Milk: kept, because p175 (2024-09-13) says "สูตรใหม่" (new formula). p174 (2024-09-10) says only "โฉมใหม่" (new look), so it is not tagged. Launch date moved from 2024-09-10 to 2024-09-13. product_id renamed from `if_coconut_milk_new_look` to `if_coconut_milk_new_formula`.
   - Malee Power Plants: dropped. p261 says "เวอร์ชั่นใหม่" (new version) and no caption says the formula is new.
   - Heritea ("สูตรใหม่"), UnifT ("ปรับสูตร 3 รสชาติใหม่") and the others say new formula or new flavour, so they stay.
3. **`tag_launch` = the first post for the product on each channel.** A channel is a page_column plus a platform (for example Cocomax Facebook, Cocomax TikTok). Every later post about the product inside the window has `tag_new_product` only. A launch post also has `tag_new_product = yes`. So a product has at most one launch-tagged post per channel.
   - Same-day order: TikTok posts are ordered by the time encoded in the TikTok video id (Unif Fresh Delight Kyoho: p373 before p374). For Facebook posts on the same day our data has no time, so the lower post_id is used (Cocomax Facebook: p018 before p019). This tie is in the review file.
4. **One product per flavour.** Just Squeezed by TIPCO is split into pineapple (Hom Suwan) and pomegranate (Tunisia). UnifT is split into Honey Lemon, Kyoho Grape and Ice Tea Lemon. Unif 100% has Carrot Orange Acerola, Purple Carrot Acai and Apple Aomori. Unif Tea has Yuzu and Aomori Apple. IF Fruits Tea has only the tamarind flavour as a new product, because no post in our data announces the peach flavour as new (review row).
   - A post that names a specific flavour gets that flavour only. A post that names only the line, with no flavour, gets ALL flavours of the line (`product_id` separated by `;`), because the brand may be promoting the whole line. Just Squeezed line-only posts: p351, p356, p360, p363. IF Fruits Tea line-only posts: p044, p045, p051.
   - `new_products.json` has `product_line` (plus `product_line_name_th/en`, `flavour_th/en`) so the dashboard can group flavours. `aggregates.json` → `new_products.product_lines` gives a per-line count of unique posts.
5. **Malee Coco Matcha is not a new product.** The user checked: it is an old product mixed into a matcha drink, so it is a brand post. Removed; review rows p244, p079, p247 closed.
6. Gift sets are not new (see 2).

Tipco pomegranate rows p112 and p367: the captions say "น้ำทับทิม TIPCO" and do not mention Just Squeezed, so they are closed as "existing TIPCO pomegranate juice" and not tagged.

ภาษาไทย: แท็กสินค้าใหม่ใช้ได้เฉพาะตั้งแต่วันเปิดตัวถึง 3 เดือนหลังจากนั้น และนับเฉพาะรสชาติใหม่หรือสูตรใหม่เท่านั้น ส่วนแท็กเปิดตัวให้เฉพาะโพสต์แรกของแต่ละช่องทาง และแยกสินค้าเป็นรายรสชาติ

Not tagged yet: products whose launch post falls before our current earliest data (2024-08-08) are not tagged yet, because the user will later extend data collection about 3 months further back.

## Not verified
- Theme labels have no independent second reader.
- Facebook coverage is partial for every brand, so Facebook counts are lower bounds and older Cocomax / Tipco HS posts are missing.
- Captions are the stored `full_caption`; I did not reopen live pages.
