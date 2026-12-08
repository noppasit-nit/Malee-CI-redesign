# HANDOFF: step 1, cleanup
Read AGENTS.md first. Its rules apply.

## Progress
- Done: rounds 1–10 (PRs #1–#6), data refresh (#7), source cards + colour + alerts (#8), CI theme labels data (#9).
- Now: step 1, cleanup (this run).
- Later: step 2, date picker + new 4-theme table; step 3, sticky tabs/filter, minimal animation, small bugs, full checks.

## Next step: cleanup, with NO visible change
1. Delete dead code in app.js: functions that are never called (expected about 26, e.g. monthTable, monthSummary, monthMoves, rangeHtml, feedCard, postPanel, overviewChart, alertsPanel, recsPanel). Check that each is unused (including calls from strings, event handlers, index.html and tests) before deleting.
2. Delete unused TH/EN text keys (about 110 per language). Keys built dynamically (e.g. t('x_' + id)) count as used; if unsure, keep. There are 3 keys defined twice per language (risk, sort_new, no_image): keep the value that is in effect today (the later one) and delete the other.
3. Move the TH/EN dictionary (I18N) and the other text constants (LINE_TH, THEME_IDEAS, month names, action titles) into a new file i18n.js, loaded with a plain <script src="i18n.js"> BEFORE app.js in index.html (no ES modules, no build step).
4. Do not change behaviour, layout, styles, data/, tests' expectations, or the theme logic (step 2 replaces it later). Do not merge rivalTotals/rivalStats or refactor further.

## How to check
- Take screenshots of every tab at 1280px and 390px in EN and TH BEFORE the change and AFTER, and compare them; they must look the same. Commit the after set to docs/review/s1-*.png.
- Run the smoke test (see AGENTS.md); it must pass with no console errors.
- Report app.js line count before and after, and the size of i18n.js.

## Merge
Open a PR to main. Do NOT merge. The user merges after checking.

## Report back (short, plain words)
- PR link; did this run do exactly what was agreed (yes/no, and what's different if not).
- Lines removed and moved; the list of deleted functions; anything you kept and why.
- Screenshot comparison result; smoke result; anything not verified.
- Anything needed from CI (probably nothing).
Then STOP.
