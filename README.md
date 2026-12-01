# Malee's CI

Management view of Malee Group competitor intelligence. The page is a static site: open `index.html` from any static server, including a repository subpath, because every asset uses a relative URL.

The figures, source links, post links, and collection dates are the collected files from [Malee's CI](https://github.com/noppasit-nit/Malee-s-CI). This copy does not publish itself. GitHub Pages is not enabled here.

## What the page answers

Overview answers four questions without another tab:

1. What competitors are doing
2. Whether Malee should put more into media
3. Which platform to boost
4. What the sentiment is

The scoreboard is the first block under the header, with Malee marked **Us**. Needs attention now, directly under it, shows three alerts: highest severity, then the latest evidence date. See all alerts opens the full list on Scores. Each verdict then states the finding, one stored number against the previous window or a rival, and one chart. **See evidence** on the competitor verdict opens the content explorer. Theme rules, synonyms, and idea lines are in Data notes, `IDEAS.md`, and `THAI_REVIEW.md`. Five drafted actions sit under the verdicts.

Scores, Posts and campaigns, and Data notes hold the rest: weekly charts, the month board, the feed, coverage, and the collection notes. Data notes also holds the Checky agreement line and the score method.

## Run it

From this directory:

```bash
python3 -m http.server 8765
```

Then open `http://127.0.0.1:8765/`. Add `?lang=th` or `?lang=en`. The language control is **English** / **ไทย** and the choice is remembered in this browser.

## Layout

| Path | Role |
|---|---|
| `index.html`, `styles.css`, `app.js` | The page |
| `vendor/chart.umd.min.js` | Chart.js 4.4.1, stored in the repo |
| `data/data.json` | Compiled file the page loads |
| `data/*.csv`, `data/*.json` | Source rows. Schemas are in `data/README.md` |
| `scripts/compile.py` | Rebuilds `data/data.json` from `data/` |
| `media/logos/` | Brand marks already used by the source page |
| `media/{brand}/` | Post images referenced by `data.json` |
| `site-methods.md` | Longer collection notes |
| `THAI_REVIEW.md` | Thai sentences written for this copy |
| `UNVERIFIED.md` | Figures kept as collected and flagged |

Brand colours on the charts are Malee `#0072B2`, Cocomax `#E69F00`, IF `#7B4FA3`, Unif `#56B4E9`, Tipco `#CC79A7`. The same colour is the same brand on every chart. Green and red are only for better or worse, and only with an arrow, a sign, and a word.

## Refresh the numbers

After editing files in `data/`:

```bash
python3 scripts/compile.py
```

That writes `data/data.json`. The compiler uses the Python standard library. Commit the source files and `data/data.json` together. A missing optional file does not stop the build. That section says **no data**.

Images are resolved from the repository root (`media/...`). Do not move `media/` without updating `scripts/compile.py`.

Overview comparisons that are not already a single stored field are described in Data notes. They use `recommendations.json` → `activity_by_brand` and the same score formula as the source page. They do not replace a stored figure with a new rounding.

Facebook view counts stored as `หมื่น` or `แสน` stay in that form in Thai. English shows the same abbreviation as digits (`หมื่น` × 10,000, `แสน` × 100,000). Those counts are not added up.

## Filters

The score, the sentiment verdict, and the evidence tabs follow the filters. The four activity comparisons and the five actions are written for 31 Oct–30 Nov 2026 and say so on the page. They do not change when a filter changes. The Filters button shows how many filter groups differ from the collected window.
