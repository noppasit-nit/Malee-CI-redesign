# HANDOFF: step 2, date picker + theme and format tables
Read AGENTS.md first. Its rules apply. Draw every number from data/ only; never type numbers in.

## Progress
- Done: rounds 1–10, data (#7), source cards/colour/alerts (#8), CI theme labels (#9), Tipco 2 columns (#10), CI gap/strong rule (#11), cleanup (#12).
- Now: step 2 (this run). Later: step 3 = sticky tabs/filter, minimal animation, small bugs, full checks.

## Next step
A. DATE PICKER in the pinned filter bar (applies to every tab), replacing the old range chips.
- 📅 button shows "1 Dec 2026 – 7 Dec 2026"; opens a calendar: pick a start day and an end day, with month and year navigation. Quick buttons: This week (DEFAULT), Last 7 days, This month, Last 30 days, This year.
- Ranges reaching partial coverage (column_status / coverage notes, e.g. Facebook before Oct for Cocomax and Tipco) show a small grey "partial" note; empty = "no data", never 0.
- TH/EN for every label and date.
B. TWO SEPARATE TABLES on the Posts tab, replacing the old keyword theme table (THEME_DEFS keyword logic, THEME_IDEAS, and the theme-rules section on Data notes all go).
- Columns: Malee | Cocomax | IF | Unif | Tipco juice (tipco_hs) | Tipco herb (tipco_wh) | Rivals average | Signal.
- THEMES table: Trends & Culture, Consumer Engagement, Branding & Storytelling, Sales & Promotion; THICK line; Total (bold); thin line; "In 2 or more themes" (grey, not added into Total).
- FORMATS table: Video; Photo as a merged cell over Single photo and Multi-photo; Text; THICK line; Total (bold). Theme Total = Format Total.
- Thin lines between rows and columns; Malee's column has a light blue edge.
- Tables follow the filter bar's platform chip (All / Facebook / TikTok; others = "no data") and the date picker. "n/a" where a page has no account (Tipco herb on TikTok); n/a is left out of the average.
- Counts: per post fields theme4, theme2, format4, page_column, platform, in_tables (in_tables=yes only), same rules as data/themes/aggregate.py. For each of CI's 8 windows the page MUST equal data.json theme_aggregates and data/themes/aggregates.json exactly. Add a test that proves it.
- Rivals average: per page column, as in aggregate.py, and it follows the brand filter (only the competitors shown).
- Malee's cell only: light green/red vs rivals average past the COMPARE cutoffs (more posts = green). Other columns stay plain.
- Signal column: mirror signal_for_row() in data/themes/aggregate.py and its constants (GAP_RATIO_MAX 0.5, GAP_DIFF_MIN 3, GAP_RIVALS_POSTING_MIN 3, STRONG_RATIO_MIN 2.0, STRONG_DIFF_MIN 3). "▼ Gap" = red pill, "▲ Strong" = green pill, always arrow + word, TH/EN. Recompute live when filters change. MUST match gap_check and gap_check_by_platform for CI's windows; add a test. Replace the old gap markers in app.js.
- 📖 "What counts here": a closed <details> under each table with one line per row from theme_notes (TH/EN) plus its example post link.
C. CLICKS
- A number goes to the content feed on the Posts tab, filtered to that column + row + date range, with the filter chips visible.
- "Back to table" scrolls back to the EXACT cell clicked and highlights it once (no motion if prefers-reduced-motion). Today's Back has a bug: reproduce it and fix it.
- A signal goes to the feed for that row + range, rivals only, with a "+ Include Malee" toggle button at the top (Malee posts in Malee blue).
D. REMOVE the month heat table on the Scores tab (no duplicate). The Brand × Platform table on Posts follows the date picker instead. Keep Overview alerts working.
E. PHONE (390px): tables scroll sideways with the row name + Malee column pinned left; the Signal pill moves under the row name.
F. EMOJI only on these controls: 📅 date, 🏷️ brand, 📱 platform, 🔄 reset, 📖 What counts here. Never in data cells or signals. Update the AGENTS.md "Look" line to say exactly this.
G. Switch the smoke checks from scripts/theme_counts.py to theme_aggregates.

## How to check
- Smoke passes, no console errors at 1280/390 in EN and TH, plus the two new match tests (counts and signals vs CI's windows).
- Screenshots in docs/review/s2b-*.png: date picker open; both tables (EN desktop, TH phone); a feed after a number click; a feed after a signal click with Include Malee; Back returning to the cell.

## Merge
Open a PR to main. Do NOT merge. The user merges after checking.

## Report back (short, plain words)
- PR link; did it do exactly what was agreed (yes/no; list any difference).
- Current-window table numbers for Malee and the Rivals average, and which signals fire.
- Anything needed from CI (missing fields, mismatches); anything not verified.
Then STOP.
