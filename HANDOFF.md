# HANDOFF: step 3, run 2: make the Posts tab match the approved sketch
Read AGENTS.md first. Never edit data/ or scripts/. Never type, round or recount numbers.

## Progress
- Done: run A + run 1 (in #14): Posts redesign pieces work, but the look drifted from the sketch.
- Now: run 2 (this run): match docs/sketch/posts-sketch.html + CI's round-2 items. Quick check + screenshots.
- Later: run 3 = product work (Launch/New product pills, New products grid with past launches + timeline, "New product ▾" dropdown filter). Do NOT build those now, even though the sketch shows them.

## Next step
1. LOOK = SKETCH. docs/sketch/posts-sketch.html is the approved look for the Posts tab. Copy its CSS values (colours, spacing, type sizes, borders, radius, white boxes, chips, cards) into styles.css and match its layout section by section. Sketch shows EN+TH together on some labels only for review; the site keeps ONE language per toggle. Numbers in the sketch are examples; real numbers come from data.
2. SECTION ORDER on Posts: brand cards, Brand × Platform, Themes, Formats, Top posts, Post cards, Posting rhythm, Ads running, Big campaigns (sketch order; leave a slot after Post cards for run 3's New products grid).
3. NUMBERS: thousands separators everywhere (232,443), as the sketch.
4. BRAND × PLATFORM: logo BESIDE the name on one line (not above); Malee row shaded like the sketch; the Instagram block either gets its header + logo + divider like Facebook/TikTok, or is removed if it was not on main's version (check main and keep what main had).
5. BIG CAMPAIGNS: real cards as in the sketch (brand logo + campaign title, 2–3 key numbers as big figures with labels, then a "🎯 For Malee" line). Keep "To be written by CI / รอ CI เขียน" until data has a For Malee field; when CI adds it (TH+EN, plus an AI-written flag), show it. Campaign notes are FIXED notes: they do NOT follow the date filter. Show the note period clearly at the top of the section ("Campaign notes · 31 Oct–30 Nov 2026" from the data, TH equivalent) and a short line that they don't follow the filter. Remove the "Last 30 days" line on each card.
6. POSTING RHYTHM: 30 days → weekly points; 1 year and All → MONTHLY points (no 52-week zigzag). Under 30 days keep the one-line message.
7. STICKY: compact bar is ONE short line on desktop (truncate, never wrap).
8. DATE ANCHOR (CI): all quick ranges count back from meta.collected_date (currently 1 Dec 2026), not today. Add a small label beside the date picker: "Data up to 1 Dec 2026" / "ข้อมูลถึง 1 ธ.ค. 2569", read from meta.collected_date. DEFAULT range = 30 days.
9. POST COUNTS (CI): the posts feed and its count use the same rule as the tables (countedPost(), in_tables = true only). Cover-photo updates (tag cover_update, in_tables = false) are left out of the feed and counts. Remove the counts_differ message and its i18n key.

## How to check (quick only)
- Smoke passes; no console errors at 1280 and 390, EN and TH; no mixed-language labels; git diff main -- data scripts is empty.
- Side-by-side check: open docs/sketch/posts-sketch.html and the site at 1280; each section should look the same (list any difference you could not match and why).
- Screenshots in docs/review/s3r2-*.png: Posts full page EN desktop (default 30 days); Posts full page TH phone; sticky bar scrolled; Brand × Platform; rhythm on 30 days and on 1 year; Big campaigns; the date picker with the "Data up to" label.

## Merge
Open the new PR to main. Do NOT merge. The user merges.

## Report back (short, plain words)
- PR link, branch; did it do exactly what was agreed (list any difference).
- Anything needed from CI; anything not verified.
Then STOP.
