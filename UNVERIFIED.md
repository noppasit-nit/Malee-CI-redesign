# Unverified figures

These stay on the page exactly as the source data produces them. Each one is marked `[Unverified]` in English and `[ยังไม่ยืนยัน]` in Thai, next to the figure or next to the band note.

## Agree 1106/1195 (92.6%)

The page counts labels whose `checky_status` is `agree` or `disagree`: 1106 agree and 89 disagree, 1195 in total, 92.6% when rounded to one decimal the same way as the source page (`Math.round(1000 * agree / rows) / 10`).

`data.json` meta says `checky_results_all.csv` has 1192 rows, and 402 items have no Checky status. The agreement line is only the agree/disagree labels. It is flagged because those file counts do not describe one single denominator.

## Unif +41 *

With presenter posts included, Unif's score is 74 on 178 items in the current window and 33 on 3 items in the previous window. 74 − 33 = 41. The star is the source rule: a change is indicative when either window has fewer than 10 labelled items. The previous window has 3. The page keeps `+41` and the star, and adds `[Unverified]`.

## Unif 100, indicative, n = 1

The same score function can show 100 when a filter leaves one positive item. Any score with fewer than 10 items is marked indicative and `[Unverified]`. The number itself is still the formula result for that filter. It is not replaced.

## Provisional bands

Healthy is 60 or above, Watch is 40 to 59, and At risk is below 40. The source page calls these a reading aid, not an agreed target. The scoreboard repeats that, with `[Unverified]`.

## Deeper Facebook and TikTok pull, 1 Dec 2026

Collected at 2026-12-01 15:52 Asia/Bangkok. `caption_first_200` was not rewritten. `full_caption` is new and empty on three cover-photo rows. Engagement on some existing posts was refreshed from the public page. Those refreshed counts are the figures CI stored, and they have not been re-checked one by one. [Unverified]

The free Facebook feed still shows about 20 posts and about 10 reels per page. Cocomax and Tipco Health non-reel posts before late October are missing. Instagram was not collected. 137 Facebook comments were labelled on 1 Dec 2026 by CI: 91 by keyword rules, then 46 by AI judgement. Unclear short comments were set to neutral, the same way the earlier method did. Checky was not run, so `checky_status` and `checky_note` are blank. All 391 Facebook comments now have a label. The 137 are included in sentiment counts when the parent post date is inside the view. They are not a second Checky pass. [Unverified]

## Facebook captions stop at 200 characters

`fb_posts.csv` stores the caption in `caption_first_200`. A theme keyword after those 200 characters is missed. This limit is not fixed.

## A zero on Facebook is not a measured zero

Every brand's Facebook coverage row is `partial`: the public page fetch is one recent window and can skip posts. A 0 in a short range is not a measured zero. TikTok coverage for the collected list is `complete`.

## Theme spot-check sample

`scripts/spotcheck_themes.py` writes `scripts/spotcheck_last30.tsv`. It draws up to 10 captions per theme for 2–1 Dec 2026 (the last 30 days ending on the collected date), with a fixed seed, plus a focus block of Cocomax posts in When to drink, Health claim, and Pack or size. The theme rules are unchanged. The sample is for a person to read. It is not a corrected count. [Unverified]

## Parked-channel sentence

The collection notes still include the original sentence that says Pantip and news have not been collected. The same notes, and the coverage table, say both channels are active. The sentence is unchanged. The coverage rows are the status to use.
