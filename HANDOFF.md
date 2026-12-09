# HANDOFF: step 3, run 2: make the Posts tab match the approved sketch
Read AGENTS.md first. Never edit data/ or scripts/. Never type, round or recount numbers.

## Progress
- Done: run A + run 1 (in #14): Posts redesign pieces work, but the look drifted from the sketch.
- Now: run 2 (this run): match docs/sketch/posts-sketch.html + CI's round-2 items. Quick check + screenshots.
- Later: run 3 = product work (Launch/New product pills, New products grid with past launches + timeline, "New product ▾" dropdown filter). Do NOT build those now, even though the sketch shows them.

## Next step (run 2b)
1. PRESENTER SWITCH: show "With / Without presenter posts" only on the tabs where it changes numbers (Scores, and Overview if it uses it). Hide it on Posts and Data notes.
2. TAB CLICK: clicking a tab opens that tab at the top of the page. No jump/scroll to a section, and it must not collapse or change the filter state.
3. ONE COUNTING RULE: every post count on the whole site (brand cards, Brand × Platform, Themes, Formats, feed, rhythm, top posts) uses countedPost() / in_tables = true. Cover-photo updates never count. Expected 30-day total 76 (Malee 4) for 2 Nov–1 Dec; report the numbers you get.
4. BRAND × PLATFORM like docs/sketch/posts-sketch.html (#bxp): white box with emoji title and one-line takeaway; logo beside the name, vertically centred with the row's numbers; headers spelled out ("Followers", not "Fol."); Malee row shaded; CSV button styled like the sketch's quiet buttons (not a grey default button).
5. FORMAT ICONS: replace the line icons with flat COLOUR SVG icons drawn by you (own SVG code, no stock or paid icons), one consistent style, warm/clear colours like a colour emoji: multi-photo = 3 layered photo cards (back yellow-orange, middle pale grey-blue, front blue photo with a yellow sun and green hills); single photo = just the front photo card; video = matching card with a play triangle; text = matching card with text lines. Same size as emoji (1.15em), aligned with the label.
6. STICKY FILTER: when scrolled, the one-line summary bar has a "Filters ▾" button (and the line itself is clickable) that opens the full filter as an overlay panel under the bar, without scrolling the page. Esc / clicking outside / "Done" closes it. Changes apply live. Same on phone.
7. ADS RUNNING: same white box + table style as Themes/Formats (emoji title, one-line takeaway, ⓘ dropdown under the title). Only the Malee row is shaded; no other row fills.

## How to check (quick only)
- Smoke passes; no console errors at 1280 and 390, EN and TH; git diff main -- data scripts is empty.
- Screenshots docs/review/s3r2b-*.png: Posts top (no presenter switch); Brand × Platform; Formats with the 4 icons (close-up); sticky bar scrolled with the filter panel open (desktop and phone); Ads running; Scores tab top (presenter switch still there).
- Report: the counts from item 3; any difference from what's agreed. Do NOT merge. Then STOP.

## Merge
Open the new PR to main. Do NOT merge. The user merges.

## Report back (short, plain words)
- PR link, branch; did it do exactly what was agreed (list any difference).
- Anything needed from CI; anything not verified.
Then STOP.
