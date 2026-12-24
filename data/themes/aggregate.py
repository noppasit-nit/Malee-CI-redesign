#!/usr/bin/env python3
"""Reproducible aggregates from post_labels.csv for ANY date range.

  python3 aggregate.py --start 2026-11-25 --end 2026-12-01 [--platform all|facebook|tiktok] [--theme-col theme]
  python3 aggregate.py --all-windows            # writes aggregates.json

Stdlib only. Counts come only from rows in post_labels.csv (platform facebook/tiktok).
Each cell lists the post URLs behind it. Nothing is estimated.
"""
import argparse, csv, json, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent
COLS = ['malee','cocomax','if','unif','tipco_hs','tipco_wh']
NAMES = {'malee':'Malee','cocomax':'Cocomax','if':'IF','unif':'Unif','tipco_hs':'Tipco juice (Health Society FB + TikTok tipco.online)','tipco_wh':'Tipco Wellness Herb'}
RIVALS = COLS[1:]
BRAND_OF = {'malee':'malee','cocomax':'cocomax','if':'if','unif':'unif','tipco_hs':'tipco','tipco_wh':'tipco'}
# Facebook coverage comes from data/coverage.csv. A brand is partial unless its facebook row is complete.
def facebook_partial_brands():
    path = HERE.parent / 'coverage.csv'
    brands = set()
    if not path.is_file():
        return {'malee', 'cocomax', 'if', 'unif', 'tipco'}
    with open(path, encoding='utf-8-sig') as fh:
        for row in csv.DictReader(fh):
            if (row.get('channel') or '').strip().lower() != 'facebook':
                continue
            if (row.get('status') or '').strip().lower() != 'complete':
                brands.add((row.get('brand') or '').strip().lower())
    return brands
FB_PARTIAL_BRANDS = facebook_partial_brands()
THEMES = ['trends_culture','consumer_engagement','branding_storytelling','sales_promotion']
FORMATS = ['video','single_photo','multi_photo','text']
WINDOWS = {  # collected_date = 2026-12-22 (current/previous_window keep the meta.windows meaning)
 'current_window':  ('2026-10-31','2026-12-01','meta.windows.current'),
 'previous_window': ('2026-10-01','2026-10-30','meta.windows.previous'),
 'last_30d':        ('2026-11-23','2026-12-22','app default range (30 days ending on collected date)'),
 'previous_30d':    ('2026-10-24','2026-11-22','the 30 days before last_30d'),
 'last_7d':         ('2026-12-16','2026-12-22','app range 7 days'),
 'previous_7d':     ('2026-12-09','2026-12-15','the 7 days before last_7d'),
 'this_calendar_week': ('2026-12-21','2026-12-22','Mon 21 Dec to collected date (partial week)'),
 'all_dates':       ('',''  ,'no date limit'),
}
def load(path=HERE/'post_labels.csv'):
    rows = list(csv.DictReader(open(path, encoding='utf-8-sig')))
    return [r for r in rows if r['platform'] in ('facebook','tiktok') and r.get('in_tables','yes').strip().lower() in ('yes','true')]
def in_range(r, s, e):
    d = r['post_date']
    return (not s or d >= s) and (not e or d <= e)
def column_status(col, rows_in, platform):
    """returns (status, value_note). status: ok | no_data | not_applicable"""
    accts = {'malee':['facebook','tiktok'],'cocomax':['facebook','tiktok'],'if':['facebook','tiktok'],'unif':['facebook','tiktok'],
             'tipco_hs':['facebook','tiktok'],'tipco_wh':['facebook']}[col]
    use = [a for a in accts if platform in ('all', a)]
    if not use: return 'not_applicable', 'no account of this page on this platform'
    n = sum(1 for r in rows_in if r['page_column'] == col)
    partial = 'facebook' in use and BRAND_OF[col] in FB_PARTIAL_BRANDS
    if n == 0 and partial: return 'no_data', 'zero posts collected and Facebook coverage is partial, so zero cannot be told from a missed post'
    return 'ok', ('Facebook coverage partial: counts are a lower bound' if partial else '')
def themes_of(r):
    out = [r['theme']]
    t2 = (r.get('theme2') or '').strip()
    if t2 and t2 != r['theme']: out.append(t2)
    return out
def table(rows_in, kind, keys, platform):
    """kind: 'theme' (a post counts in each of its themes; Total = unique posts; plus in_2_themes row)
             'format' (one format per post)"""
    status = {c: column_status(c, rows_in, platform) for c in COLS}
    out_rows = []
    def cell(c, pick):
        if status[c][0] != 'ok': return {'value':'no data' if status[c][0]=='no_data' else 'n/a','posts':[]}
        urls = [r['post_url'] for r in rows_in if r['page_column']==c and pick(r)]
        return {'value':len(urls),'posts':urls}
    def avg(vals):
        v = [x for x in vals if isinstance(x,int)]
        return round(sum(v)/len(v),1) if v else 'no data'
    def add(name, pick):
        cells = {c: cell(c, pick) for c in COLS}
        rv = [cells[c]['value'] for c in RIVALS]
        out_rows.append({'row': name, 'cells': cells, 'rivals_avg': avg(rv)})
    for key in keys:
        if kind=='theme':
            add(key, lambda r, k=key: k in themes_of(r))
        else:
            add(key, lambda r, k=key: r['format']==k)
    add('total', lambda r: True)
    if kind=='theme':
        add('in_2_themes', lambda r: len(themes_of(r))==2)
    pages = [c for c in RIVALS if status[c][0]=='ok']
    return {'columns': COLS, 'column_status': {c:{'status':status[c][0],'note':status[c][1]} for c in COLS},
            'rivals_avg_pages': pages,
            'rows': out_rows}
def build(rows, s, e, platform='all', theme_col='theme'):
    rin = [r for r in rows if in_range(r, s, e) and platform in ('all', r['platform'])]
    nocap = [r for r in rin if r['theme']=='no_caption']
    th = table(rin, 'theme', THEMES + ['no_caption'], platform)
    fm = table(rin, 'format', FORMATS, platform)
    return {'start':s,'end':e,'platform':platform,'posts':len(rin),'no_caption_posts':len(nocap),'formats':fm,'themes':th}
# ---- Gap / strong signal rule (user rule 8 Dec 2026 15:20). Replaces the old gap marker entirely. ----
GAP_RATIO_MAX = 0.5        # GAP: Malee <= 0.5 x rivals' average
GAP_DIFF_MIN = 3           # GAP: rivals' average - Malee >= 3
GAP_RIVALS_POSTING_MIN = 3 # GAP: at least 3 of the 5 rival page columns have >= 1 post in the row
STRONG_RATIO_MIN = 2.0     # STRONG: Malee >= 2 x rivals' average
STRONG_DIFF_MIN = 3        # STRONG: Malee - rivals' average >= 3
SIGNAL_RIVALS = ['cocomax','if','unif','tipco_hs','tipco_wh']  # Tipco pages are NOT summed

def signal_for_row(malee, rivals, malee_status='ok', rival_status=None):
    """Signal for ONE table row (a format row or a theme row), in one window and one platform view.

    malee:  Malee's post count in the row (int) or None when the cell is "no data" / "n/a".
    rivals: dict {column: count or None} for the 5 rival page columns (SIGNAL_RIVALS).
            None = the cell is "no data" / "n/a". A missing cell is never treated as 0.
    malee_status / rival_status: 'ok' | 'no_data' | 'not_applicable' | 'partial'.
            'partial' = the count is a lower bound (Facebook coverage partial).

    Returns dict: signal ('gap'|'strong'|'none'|'no_data'), malee, rivals_avg, ratio, diff,
                  rivals_posting, reason.
      rivals_avg      = mean of the rival columns that have data (rounded to 1 decimal)
      ratio           = Malee / rivals_avg (None if rivals_avg is 0)
      diff            = rivals_avg - Malee (positive = rivals ahead)
      rivals_posting  = number of rival columns with >= 1 post in the row
    Rules:
      no_data : Malee missing, or any rival column "no data" (partial-coverage zero), or Malee 'partial'.
      GAP     : Malee <= GAP_RATIO_MAX * avg AND avg - Malee >= GAP_DIFF_MIN
                AND rivals_posting >= GAP_RIVALS_POSTING_MIN
      STRONG  : Malee >= STRONG_RATIO_MIN * avg AND Malee - avg >= STRONG_DIFF_MIN
      none    : otherwise
    A rival column that is 'not_applicable' (page has no account on this platform, e.g. Tipco Wellness
    Herb on TikTok) is left out of the average and of the "3 of 5" count; it is not a data gap.
    """
    rival_status = rival_status or {}
    vals = {c: rivals.get(c) for c in SIGNAL_RIVALS if rival_status.get(c) != 'not_applicable'}
    missing = [c for c, v in vals.items() if v is None or rival_status.get(c) == 'no_data']
    out = {'signal': None, 'malee': malee, 'rivals_avg': None, 'ratio': None, 'diff': None,
           'rivals_posting': None, 'rivals_counted': None, 'reason': ''}
    if malee is None or malee_status in ('no_data', 'not_applicable'):
        out.update(signal='no_data', reason='Malee data missing for this row'); return out
    if missing:
        out.update(signal='no_data', reason='rival data missing (no data): ' + ', '.join(missing)); return out
    if malee_status == 'partial':
        out.update(signal='no_data', reason='Malee data is partial (lower bound)'); return out
    nums = [v for v in vals.values()]
    avg = round(sum(nums) / len(nums), 1) if nums else None
    posting = sum(1 for v in nums if v >= 1)
    out.update(rivals_avg=avg, rivals_posting=posting, rivals_counted=len(nums),
               diff=round(avg - malee, 1) if avg is not None else None,
               ratio=round(malee / avg, 2) if avg else None)
    if avg is None:
        out.update(signal='no_data', reason='no rival column applies'); return out
    if malee <= GAP_RATIO_MAX * avg and (avg - malee) >= GAP_DIFF_MIN and posting >= GAP_RIVALS_POSTING_MIN:
        out.update(signal='gap', reason=f'Malee {malee} <= {GAP_RATIO_MAX} x rivals avg {avg}, avg - Malee = {round(avg-malee,1)} >= {GAP_DIFF_MIN}, {posting} of {len(nums)} rival columns posted')
    elif malee >= STRONG_RATIO_MIN * avg and (malee - avg) >= STRONG_DIFF_MIN:
        out.update(signal='strong', reason=f'Malee {malee} >= {STRONG_RATIO_MIN} x rivals avg {avg}, Malee - avg = {round(malee-avg,1)} >= {STRONG_DIFF_MIN}')
    else:
        out.update(signal='none', reason='thresholds not met')
    return out

def gap_check(rows, s, e, platform='all'):
    """Per-row signals for one window and one platform view (all | facebook | tiktok)."""
    rin = [r for r in rows if in_range(r, s, e) and platform in ('all', r['platform'])]
    status = {c: column_status(c, rin, platform)[0] for c in COLS}
    res = {'rule': 'user rule 8 Dec 2026 15:20 (see signal_for_row docstring and METHOD.md)',
           'platform': platform, 'rivals': SIGNAL_RIVALS, 'rows': []}
    keys = [('format', f) for f in FORMATS] + [('theme', t) for t in THEMES]
    for kind, k in keys:
        pick = (lambda r, k=k: k in themes_of(r)) if kind == 'theme' else (lambda r, k=k: r['format'] == k)
        cnt = {c: sum(1 for r in rin if r['page_column'] == c and pick(r)) for c in COLS}
        def val(c):
            return None if status[c] in ('no_data', 'not_applicable') else cnt[c]
        sig = signal_for_row(val('malee'), {c: val(c) for c in SIGNAL_RIVALS}, status['malee'],
                             {c: status[c] for c in SIGNAL_RIVALS})
        sig['row'] = f'{kind}:{k}'
        res['rows'].append(sig)
    return res

def new_products_section(rows):
    """User rules 9 Dec 2026 10:02 and 10:33: launch / new-product tags, one product per flavour, grouped by product_line.
    Counts come only from post_labels.csv rows (in_tables yes/true, Facebook/TikTok). Product facts come from new_products.json."""
    meta = json.load(open(HERE/'new_products.json', encoding='utf-8'))
    tagged = [r for r in rows if (r.get('tag_new_product') or '').strip() == 'yes']
    def pids(r): return [x for x in (r.get('product_id') or '').split(';') if x]
    def is_launch(r): return (r.get('tag_launch') or '').strip() == 'yes'
    def cnt(items, keyf):
        d = {}
        for r in items:
            for k in keyf(r): d[k] = d.get(k, 0) + 1
        return d
    def summarize(items):
        return dict(total_tagged_posts=len(items),
            launch_posts=sum(1 for r in items if is_launch(r)),
            posts_by_theme={t: cnt(items, themes_of).get(t, 0) for t in THEMES},
            posts_by_platform={p: cnt(items, lambda r: [r['platform']]).get(p, 0) for p in ('facebook','tiktok')},
            posts_by_page_column={c: cnt(items, lambda r: [r['page_column']]).get(c, 0) for c in COLS})
    def post_list(items):
        return [{'url': r['post_url'], 'post_id': r['post_id'], 'post_date': r['post_date'], 'platform': r['platform'],
                 'page_column': r['page_column'], 'theme': r['theme'], 'theme2': r['theme2'],
                 'tag_launch': 'yes' if is_launch(r) else 'no', 'product_ids': pids(r)}
                for r in sorted(items, key=lambda r: (r['post_date'], r['post_id']))]
    prods = []
    for m in meta:
        pr = [r for r in tagged if m['product_id'] in pids(r)]
        prods.append(dict(m, **summarize(pr), posts=post_list(pr)))
    lines = []
    seen = []
    for m in meta:
        if m['product_line'] not in seen: seen.append(m['product_line'])
    for ln in seen:
        flav = [m['product_id'] for m in meta if m['product_line'] == ln]
        pr = [r for r in tagged if set(flav) & set(pids(r))]   # unique posts of the line
        first = next(m for m in meta if m['product_line'] == ln)
        lines.append(dict(product_line=ln, product_line_name_th=first['product_line_name_th'], product_line_name_en=first['product_line_name_en'],
            brand=first['brand'], page_column=first['page_column'], flavour_product_ids=flav,
            **summarize(pr), posts=post_list(pr)))
    return {'definition': 'see METHOD.md sections "User rule 9 Dec 2026 10:02: launch and new-product tags" and "User rules 9 Dec 2026 10:33"',
            'note_themes': 'posts_by_theme counts a post in each of its themes (theme and theme2), same as the theme tables',
            'note_multi_product_posts': 'a post naming several flavours appears under each flavour product; the per-line counts and unique_tagged_posts count it once',
            'unique_tagged_posts': len(tagged),
            'unique_launch_posts': sum(1 for r in tagged if is_launch(r)),
            'products': prods,
            'product_lines': lines}

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--start',default=''); ap.add_argument('--end',default='')
    ap.add_argument('--platform',default='all'); ap.add_argument('--theme-col',default='theme'); ap.add_argument('--all-windows',action='store_true')
    a = ap.parse_args(); rows = load()
    if not a.all_windows:
        print(json.dumps(build(rows,a.start,a.end,a.platform,a.theme_col),ensure_ascii=False,indent=1)); return
    out = {'generated_from':'post_labels.csv','collected_date':'2026-12-22','timezone':'Asia/Bangkok',
           'page_columns':NAMES,'rivals':RIVALS,'method':'see METHOD.md',
           'windows':{}}
    for k,(s,e,why) in WINDOWS.items():
        out['windows'][k] = {'start':s,'end':e,'definition':why,
            'combined_all_platforms': build(rows,s,e,'all'),
            'by_platform_optional': {p: build(rows,s,e,p) for p in ('facebook','tiktok')},
            'gap_check': gap_check(rows,s,e,'all'),
            'gap_check_by_platform': {p: gap_check(rows,s,e,p) for p in ('facebook','tiktok')}}
    out['new_products'] = new_products_section(rows)
    json.dump(out, open(HERE/'aggregates.json','w'), ensure_ascii=False, indent=1)
    print('wrote aggregates.json')
if __name__=='__main__': main()
