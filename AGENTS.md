# AGENTS.md
## 1. Project
- Redesigned competitor-intelligence dashboard for Malee Group (5 brands); static, no build step.
- Live: https://noppasit-nit.github.io/Malee-CI-redesign/ (GitHub Pages deploys from main).

## 2. Never
- Never edit data/ (CI owns it), or change, round or invent numbers; flag doubtful ones [Unverified].
- Never touch the original Malee-s-CI repo.
- Never merge or publish; open a PR, the user merges.
- Never use paid tools, fonts or APIs.

## 3. Always
- Source on every number (URL, collected date, method).
- Gaps show "no data", never 0; partial and no-data cells are never coloured or counted.
- Every UI label in Thai and English; works at 1280px and 390px.
- IBM Plex Sans + IBM Plex Sans Thai; Thai line-height ≥1.6; never break Thai mid-word.

## 4. Look
- Palette: Malee #0072B2 with an "Us" tag, Cocomax #E69F00, IF #7B4FA3, Unif #56B4E9, Tipco #CC79A7.
- Red/green only for worse/better, always with an arrow, a signed number and a word; neutral surfaces.
- No decorative gradients (OK only for a continuous data scale), drop shadows, glass, glow, or card-in-card.
- Emoji only on these controls: 📅 date, 🏷️ brand, 📱 platform, 🔄 reset, 📖 What counts here. Never in data cells or signals.
- Colour vs the rival average only past the cutoffs in `COMPARE` in app.js.

## 5. UI patterns
- Overview leads with the scoreboard; alerts only on Overview, one box per alert, grouped by brand.
- Sources and details open in a side drawer on click, never on hover; source cards show a plain-word date and an "Open post" link.
- One pinned filter bar on every tab; no duplicate items or sections.
- No "Why this score?" on cards; no bars that exaggerate small counts; boxed verdict blocks, not inline highlights.
- Theme and format tables show Tipco as 2 columns (juice and herb); click a number to jump to the filtered content view.

## 6. Traps
- Draw a chart only after its container is visible; keep the sticky bar a direct child of the page, not inside a short parent.

## 7. Check
- Serve: `python3 -m http.server 8765 --bind 127.0.0.1`, then smoke: `NODE_PATH=/tmp/node_modules node tests/smoke.mjs` (needs puppeteer-core; set `CHROME` to your Chrome path); check 1280/390, EN/TH, no console errors.
- Commit review screenshots to docs/review/; report with the PR link, short bullets, and anything unverified.

## 8. Files
- index.html: structure and tabs. app.js: UI logic, TH/EN dictionary, `COMPARE`. styles.css: look and layout.
- scripts/compile.py: builds data/data.json. data/: evidence owned by CI. tests/smoke.mjs: quick browser checks.
