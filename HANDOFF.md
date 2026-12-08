# HANDOFF.md (step 2 of 5, 8 Dec 2026)

## Repo and site
- Repo: noppasit-nit/Malee-CI-redesign (final site, GitHub Pages deploys from main). Live: https://noppasit-nit.github.io/Malee-CI-redesign/
- Files: index.html, app.js, styles.css (design) | data/ (evidence, owned by CI: never edit or recompute) | media/ | tests/smoke.mjs | scripts/compile.py (builds data.json) | README.md, IDEAS.md, UNVERIFIED.md, THAI_REVIEW.md, site-methods.md. Last merged PR: #7 'data in' (1 Dec refresh, age weight follows latest collected date).

## Hard rules (never break)
1. Every number shows a source link, a collected date and a method. No source, no number.
2. Gaps show as 'no data' (or 'partial'); never 0, never estimated, never filled in.
3. Draw only from data/ files; never recalculate or invent. Data changes come from CI.
4. Thai and English toggle must work on every change (every new label in both); works on a 390px phone.
5. AI-written text is marked [Unverified]. No paid services, fonts or tools. Never edit other repos (Malee-s-CI etc.).
6. Palette: Malee #0072B2, Cocomax #E69F00, IF #7B4FA3, Unif #56B4E9, Tipco #CC79A7; green only means better; no gradients, shadows or decorative animation.

## Decisions already made by the user (from CI's note-for-dezi.md, 3 Dec)
1. SOURCE CARDS: every visible number, including month heat-table cells (heatCell/heatTable in app.js, currently opens a count-only 'who is behind it' panel), opens a small clean card: source URL(s), collected date, method. No count-only drawers. Reuse the existing numButton + sources drawer pattern; one consistent card everywhere.
2. COLOUR: keep comparison vs the rival AVERAGE (not vs Malee per cell). Colour a cell only when clearly above/below: >=1.5x AND gap >=3 posts (>=10 for public mentions). Provisional cutoffs: keep them as named constants in one place and state them in the legend/heat_rule text (EN+TH). Everything else plain grey/uncoloured. No-data and partial cells are never coloured and never counted as 0. A ratio where the average is 0 or missing is not coloured.
3. ALERTS: remove alert lines/markers from the month tables. Alerts live only on Overview (the alert cards from round 10). Make sure nothing else is lost: if a month cell's alert line held info not in an Overview card, list it in the report instead of silently deleting.
Later steps (do NOT do now): 3 time range (month board into brand/platform views, default this week), 4 sticky tabs/filter + minimal animation, 5 full checks then publish.

## Done so far
- Rounds 1-10 (PRs #1-#6): one pinned filter bar, Overview scoreboard, movers list, actions list, alert cards grouped by brand, Brand x Platform table, Posts tab, theme picker.
- Step 1 (PR #7): six refreshed data files in data/, data.json rebuilt, age-weight date follows latest collected day (2026-12-01).

## Next step (do ONLY this: step 2 = decisions 1-3)
Touch app.js, styles.css, index.html (and tests/smoke.mjs only to add checks). Open a PR to main. Do NOT merge it.

## How to check (cheap, once)
- node tests/smoke.mjs, plus add three small checks: (a) every number button inside heat/month tables opens a card with at least one URL, a collected date and a method; (b) no cell is coloured when below cutoffs, and no no-data/partial cell is coloured; (c) no alert line inside month tables.
- Load the page once at 1280 and 390, EN and TH: no console errors. Save 4-6 screenshots to docs/review/s2-*.png (a heat table, an opened source card, the colour legend, phone).
- No full test suite now (step 5).

## Do not touch / watch out for
- data/ files and numbers; layout, tabs, sticky filter and animation (steps 3-4); the original repo Malee-s-CI.
- Charts drawn inside hidden containers come out blank: don't hide canvases.
- Methods notes and the Simple Icons credit stay visible.

## Report back
PR link, what changed in 3-5 bullets, how many cells are now coloured vs before (per table), the cutoff constants and where they live, the quick check result, anything not verified, and any alert info that existed only in month tables. Then STOP: do not start step 3.
