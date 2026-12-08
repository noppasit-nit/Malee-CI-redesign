# HANDOFF.md (step 1 of 5, 8 Dec 2026)

## Repo and site
- Repo: noppasit-nit/Malee-CI-redesign (final site, GitHub Pages: https://noppasit-nit.github.io/Malee-CI-redesign/ if Pages is on).
- data/ = evidence owned by CI (data bot). index.html, app.js, styles.css = design. scripts/compile.py builds data.json from data/.

## Hard rules (never break)
1. Every number shows a source link, collected date and method. No source, no number.
2. Gaps show as 'no data' or 'partial'; never 0, never estimated or filled in.
3. Draw only from data/ files; never recalculate or invent numbers.
4. Thai/English toggle and 390px phone layout must keep working.
5. No paid services. Never edit other repos (Malee-s-CI, malee-social-listening, etc.).

## Next step (do ONLY this: step 1 "data in")
a) Replace these 6 files in data/ with the attached ones (uploads/): accounts.csv, coverage.csv, coverage_previous.csv, evidence.json, alerts.json, history.json. CHANGES.md (attached) explains what changed; add it as data/CHANGES_2026-12-01.md.
b) Re-run scripts/compile.py so data.json (and anything else it builds) picks them up. Commit the rebuilt output.
c) app.js hard-codes the age-weight/"today" date to 30 Nov 2026 (Date.UTC(2026, 10, 30)), so items collected 1 Dec land in the 'unk' bucket. Make it follow the latest collected date in the data instead (verify this yourself; the description is a hint).
d) Followers stay at the 30 Nov values (already so in accounts.csv). Do not change design, colours, tabs, or layout.
e) Save this brief as HANDOFF.md at the repo root, with a "Done" line for step 1 added at the end.

## How to check (cheap, once)
- Run the existing quick check (node tests/smoke.mjs) and load the page once: no console errors, Facebook IF shows 13 current posts and Tipco Herbs 15 (last post 1 Dec), no 'unk' bucket for 1 Dec items.
- No full test suite now (full checks happen once at step 5).

## Do not touch
- Design/CSS/animation/tabs (steps 2-4). Do not hand-edit numbers in data/.

## Report back
PR link, what changed in 3-5 bullets, the quick check result, anything not verified. Then STOP: do not start step 2.

Done: step 1 (data in). The six files are in data/, data/CHANGES_2026-12-01.md is added, data.json was rebuilt with scripts/compile.py, and the age-weight date follows the latest collection day in the loaded evidence (2026-12-01). A 2026-12-03 stamp is only alerts.json generated_at and a note that a test pull was not stored, so it is not the collection day. Follower figures stay at 30 Nov.
