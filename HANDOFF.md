# HANDOFF: step 3, run A: sticky bar, date buttons, emoji, small fixes
Read AGENTS.md first. Its rules apply. Never edit data/. Never type numbers in.

## Progress
- Done: up to the date picker and theme/format tables (#13).
- Now: run A (this run): build + quick check + screenshots. The user reviews the look before any full checks.
- Later: run B = full checks (only after the user OKs the look).

## Next step
A. STICKY: the tab row and filter bar stay visible at the top while scrolling, on every tab. Desktop: the full bar. Phone (390px): tabs plus a one-line filter summary that opens the full filter; the summary must never be cut off (that's a current bug). Solid background with a thin bottom line, no shadow. Anchor jumps (number click, Back to table) must land below the sticky bar, not hidden under it.
B. ANIMATION: minimal. Only short fades (≤150ms) on opening menus and the one-time cell highlight; none if prefers-reduced-motion. No other motion.
C. DATE QUICK BUTTONS: exactly This week (DEFAULT), 7 days, 30 days, 1 year (= the last 12 months). All count back from TODAY (the real current date), not from the newest data. Remove This month and This year. Empty ranges show "no data" honestly, never 0. Everything else goes through the 📅 calendar. TH/EN.
D. EMOJI on table titles and in front of row names (Themes/Formats tables, TH and EN, desktop and phone, including the pinned row name): 🧩 Themes, 🔥 Trends & Culture, 💬 Consumer Engagement, 🎬 Branding & Storytelling, 💰 Sales & Promotion, 🗂️ Formats, 🎥 Video, 📷 Photo, 📝 Text. Total and "In 2 or more themes" stay plain. Never in number cells or signal pills. Update the AGENTS.md "Look" line: emoji on controls (📅 🏷️ 📱 🔄 📖) and on table titles/row names only; never in number cells or signals.
E. PRESENTER: remove both ticks ("Include presenter posts", "Include presenter-only praise") from the filter bar, with their i18n keys, and fix both states ON (today's default, so no number changes). Keep the Presenter tag on posts. Leave the with/without presenter views on Scores alone (a later sentiment rework handles them).
F. CLICKS stay as they are: a Malee cell opens Malee's posts for that cell; a Gap/Strong pill opens the rivals' posts plus "+ Include Malee". Don't change these.
G. SMALL BUGS:
- Source cards: show a plain date (e.g. "1 Dec 2026", TH: "1 ธ.ค. 2569") instead of the raw ISO date, and an "Open post" link instead of the long URL.
- Phone Brand × Platform switcher: make Instagram clickable like the others.

## How to check (quick only)
- Smoke passes; no console errors at 1280 and 390, EN and TH. No full checks in this run.
- Screenshots in docs/review/s3a-*.png: Posts tab scrolled down with the sticky bar (EN desktop, TH phone); the date menu with the 4 buttons; both tables with emoji (EN desktop, TH phone); a source card; the phone filter summary opened.

## Merge
Open a PR to main. Do NOT merge. The user merges.

## Report back (short, plain words)
- PR link and branch name; did it do exactly what was agreed (list any difference).
- Anything needed from CI; anything not verified.
Then STOP.
