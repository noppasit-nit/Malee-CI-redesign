# HANDOFF: step 3, run 1: Posts tab redesign (look approved from a sketch)
Read AGENTS.md first. Never edit data/ or scripts/. Never type, round or recount numbers; only show what the data gives. Posts tab only, unless a shared control (filter bar, toggle) is noted.

## Progress
- Done: run A (this PR): sticky bar, date buttons, emoji, small fixes.
- Now: run 1 (this run): the approved Posts redesign below + quick check + screenshots.
- Later: run 2 (after CI joins product tags onto items): Launch/New product pills, New products grid, New product dropdown. Then one full check.

## Next step
1. LANGUAGE: the EN/ไทย toggle shows ONE language across the whole page. Never show both side by side (labels, chips, headings, takeaways, empty states). Brand/product names: EN name in EN, Thai name in TH where data has one.
2. FILTER BAR (sticky, all tabs): band #F2E7CD, top/bottom border #D9C79B, text #2E2416, labels #5A4A30. Never red/green.
   - Dates: two inline native date boxes (calendar opens under its own box, never covering the buttons) + joined group: This week · 7 days · 30 days · 1 year · All. Count back from today.
   - Brand and Platform: multi-select toggle chips; "All" resets. Chip: pill, 34px, border #B9A778, transparent. Hover: rgba(255,255,255,.65) + border #7A6A47. Picked: white fill, border #7A6A47, weight 600. No tick, no brand dot, no dark fill.
   - Compact one-line sticky version on scroll (keeps run A phone summary behaviour).
3. EVERY Posts section follows the master filter. Remove the "counts differ" note.
4. BRAND LOGOS: the small logo from the brand cards next to the brand name in every table row and column header.
5. BRAND × PLATFORM: Facebook and TikTok logo marks (simple SVG) in the group headers; a clear vertical divider (1px #8A8170) between the brand column and the Facebook block and between Facebook and TikTok. Shade the Malee row #F5F2EA, like the Malee column in Themes.
6. THEMES / FORMATS: each in its own white box, emoji title, one-line takeaway, no box inside a box. Light vertical line (#E7E3D9) between brand columns. Format row icons: replace emoji with simple matching line SVG icons: single photo = one picture; multi-photo/album = 2–3 layered pictures; video; text.
7. EMPTY STATES: no data in range = one honest line + "–" cells; Signal blank. Never 0 for missing.
8. BRAND CARDS: total, Facebook/TikTok, change only. No theme counts.
9. TOP POSTS: always show BOTH Facebook and TikTok rows; a platform with no posts in range shows one line ("No TikTok posts in this period" / TH). Analysis headings 💡 Why it worked, 📌 Key learning, 🎯 For Malee. Posts without an insights.json entry show a grey label "Not analysed yet" / "ยังไม่ได้วิเคราะห์".
10. POST CARDS: same card format, smaller picture, "📝" before the caption, "🔗 Open post" link. Back from a cell click returns to that exact cell with the one-time highlight.
11. POSTING RHYTHM (replaces the weekly frequency bar charts): one line per brand, posts per Monday-week, brand colours, from items in range. Last partial week dashed. Clicking a legend item hides/shows that line; a small "Reset" appears when any is hidden. Ranges under 30 days show one line instead: "Pick 30 days or more to see posting rhythm" / "เลือก 30 วันขึ้นไปเพื่อดูจังหวะการโพสต์". No totals.
12. ADS RUNNING (replaces "Malee and competitors" #compare-rows): white box table like Themes, from data.json ad_counts: brand, ads running (count), note. Collapsible "ⓘ What is this?" / "นี่คืออะไร?" under the title: counts from the Meta Ad Library, Meta ads only (Facebook + Instagram), not TikTok; a count, not spend; collection date; Tipco partial (first page only) shown per page, never summed; Unif 0 = measured zero; if official count > listed, show "N listed".
13. BIG CAMPAIGNS (replaces campaign notes): one card per data.json summary note, in the top-post analysis card style: brand + campaign, 2–3 numbers exactly as in the note, period label, then "🎯 For Malee" showing "To be written by CI" / "รอ CI เขียน" (CI will add a field later). No borrowed then_what text.
14. CUT: "Launches, presenters and activities" (renderActivities) and the empty #competitor-feed, with their i18n keys.

## How to check (quick only)
- Smoke passes; no console errors at 1280 and 390, EN and TH; no mixed-language labels; data/ untouched (git diff main -- data scripts is empty).
- Screenshots in docs/review/s3r1-*.png: Posts full page EN desktop; Posts full page TH phone; sticky bar scrolled; Brand × Platform close-up; rhythm on 30 days and on 7 days; ads with ⓘ open; an empty TikTok row; a big campaign card.

## Merge
Push to this PR. Do NOT merge. The user merges.

## Report back (short, plain words)
- PR link, branch; did it do exactly what was agreed (list any difference).
- Anything needed from CI; anything not verified.
Then STOP.
