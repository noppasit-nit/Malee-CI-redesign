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
COLS = ['malee','cocomax','if','unif','tipco_hs','tipco_wh','tipco_other']
NAMES = {'malee':'Malee','cocomax':'Cocomax','if':'IF','unif':'Unif','tipco_hs':'Tipco Health Society','tipco_wh':'Tipco Wellness Herb','tipco_other':'Tipco (other account: TikTok tipco.online)'}
RIVALS = COLS[1:]
BRAND_OF = {'malee':'malee','cocomax':'cocomax','if':'if','unif':'unif','tipco_hs':'tipco','tipco_wh':'tipco','tipco_other':'tipco'}
# accounts whose Facebook coverage is partial (source: data/coverage.csv, all five brands partial on Facebook)
PARTIAL_PLATFORMS = {'facebook'}
THEMES = ['trends_culture','consumer_engagement','branding_storytelling','sales_promotion']
FORMATS = ['video','single_photo','multi_photo','text']
WINDOWS = {  # collected_date = 2026-12-01
 'current_window':  ('2026-10-31','2026-12-01','meta.windows.current'),
 'previous_window': ('2026-10-01','2026-10-30','meta.windows.previous'),
 'last_30d':        ('2026-11-02','2026-12-01','app default range (30 days ending on collected date)'),
 'previous_30d':    ('2026-10-03','2026-11-01','the 30 days before last_30d'),
 'last_7d':         ('2026-11-25','2026-12-01','app range 7 days'),
 'previous_7d':     ('2026-11-18','2026-11-24','the 7 days before last_7d'),
 'this_calendar_week': ('2026-11-30','2026-12-01','Mon 30 Nov to collected date (partial week)'),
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
             'tipco_hs':['facebook'],'tipco_wh':['facebook'],'tipco_other':['tiktok']}[col]
    use = [a for a in accts if platform in ('all', a)]
    if not use: return 'not_applicable', 'no account of this page on this platform'
    n = sum(1 for r in rows_in if r['page_column'] == col)
    partial = any(a in PARTIAL_PLATFORMS for a in use)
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
        rv_ex = [cells[c]['value'] for c in RIVALS if c!='tipco_other']
        out_rows.append({'row': name, 'cells': cells, 'rivals_avg': avg(rv), 'rivals_avg_excl_tipco_other': avg(rv_ex)})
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
            'rivals_avg_pages': pages, 'rivals_avg_pages_excl_tipco_other':[c for c in pages if c!='tipco_other'],
            'rows': out_rows}
def build(rows, s, e, platform='all', theme_col='theme'):
    rin = [r for r in rows if in_range(r, s, e) and platform in ('all', r['platform'])]
    nocap = [r for r in rin if r['theme']=='no_caption']
    th = table(rin, 'theme', THEMES + ['no_caption'], platform)
    fm = table(rin, 'format', FORMATS, platform)
    return {'start':s,'end':e,'platform':platform,'posts':len(rin),'no_caption_posts':len(nocap),'formats':fm,'themes':th}
def gap_check(rows, s, e, theme_col='theme'):
    """Existing app rule, unchanged: needs >=3 of 4 rivals (Tipco's pages summed) with >=5 posts in range;
    marker when Malee has 0 in the row and >=3 of 4 rivals have >=2 posts in the row."""
    rin = [r for r in rows if in_range(r, s, e)]
    brands = ['malee','cocomax','if','unif','tipco']
    cnt = lambda b, pick: sum(1 for r in rin if BRAND_OF[r['page_column']]==b and pick(r))
    ready = sum(1 for b in brands[1:] if cnt(b, lambda r: True) >= 5)
    allow = ready >= 3
    res = {'rule':'allow if >=3 of 4 rivals have >=5 posts in range; marker if Malee=0 and >=3 of 4 rivals have >=2 posts in the row',
           'rivals_with_5_posts': ready, 'allowed': allow, 'markers': []}
    keys = [('theme',t) for t in THEMES] + [('format',f) for f in FORMATS]
    for col,k in keys:
        pick = (lambda r, k=k: k in themes_of(r)) if col=='theme' else (lambda r, k=k: r['format']==k)
        counts = {b: cnt(b, pick) for b in brands}
        hits = sum(1 for b in brands[1:] if counts[b] >= 2)
        fire = allow and counts['malee']==0 and hits >= 3
        only = allow and counts['malee']>0 and not any(counts[b]>0 for b in brands[1:])
        res.setdefault('counts',{})[f'{col}:{k}'] = counts
        if fire: res['markers'].append({'row':f'{col}:{k}','marker':f'gap: {hits} of 4 rivals post this, Malee 0','rival_counts':counts})
        if only: res['markers'].append({'row':f'{col}:{k}','marker':'Malee only','rival_counts':counts})
    return res
def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--start',default=''); ap.add_argument('--end',default='')
    ap.add_argument('--platform',default='all'); ap.add_argument('--theme-col',default='theme'); ap.add_argument('--all-windows',action='store_true')
    a = ap.parse_args(); rows = load()
    if not a.all_windows:
        print(json.dumps(build(rows,a.start,a.end,a.platform,a.theme_col),ensure_ascii=False,indent=1)); return
    out = {'generated_from':'post_labels.csv','collected_date':'2026-12-01','timezone':'Asia/Bangkok',
           'page_columns':NAMES,'rivals':RIVALS,'method':'see METHOD.md',
           'windows':{}}
    for k,(s,e,why) in WINDOWS.items():
        out['windows'][k] = {'start':s,'end':e,'definition':why,
            'combined_all_platforms': build(rows,s,e,'all'),
            'by_platform_optional': {p: build(rows,s,e,p) for p in ('facebook','tiktok')},
            'gap_check': gap_check(rows,s,e)}
    json.dump(out, open(HERE/'aggregates.json','w'), ensure_ascii=False, indent=1)
    print('wrote aggregates.json')
if __name__=='__main__': main()
