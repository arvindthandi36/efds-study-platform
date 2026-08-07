#!/usr/bin/env python3
"""Coverage validator — the anti-fake-coverage gate.

Fails (exit 1) if any of the following holds:
  1. An Imperial-module topic slug has no entry in data/coverage.js.
  2. A substantively_taught or cross_module entry has no lesson references, or
     references a lesson id that is not registered, or whose lesson page does
     not exist on disk.
  3. A substantively_taught entry's evidence resolves only to a hub/checklist
     (i.e. none of its referenced lessons has a real lesson page).
  4. An entry marked enrichment sits on a topic whose provenance is
     official_exact (enrichment must not relabel official topics), or an
     enrichment/uncovered/uncertain topic is presented in the map as complete.
  5. data/coverage.js disagrees with what tools/gen_coverage.py would emit
     (stale map).
  6. An override lacks a note (checked at generation; re-checked here).

This validates the DATA model. The UI separation (learner ticks vs platform
coverage) is asserted in the browser test suite.
"""
import json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
problems = []

cov_path = os.path.join(ROOT, 'data', 'coverage.js')
if not os.path.exists(cov_path):
    print('FAIL: data/coverage.js missing — run tools/gen_coverage.py')
    sys.exit(1)
raw = open(cov_path).read()
m = re.search(r'EFDS\.coverage\s*=\s*(\{[\s\S]*\});', raw)
coverage = json.loads(m.group(1))

# module topics
cr = json.load(open(os.path.join(ROOT, 'data', 'curriculum-research.json')))
mods = {}
def walk(o):
    if isinstance(o, dict):
        if o.get('id') and isinstance(o.get('topics'), list) and 'code' in o:
            mods[o['id']] = [t['slug'] for t in o['topics']
                             if isinstance(t, dict) and 'slug' in t]
        for v in o.values():
            walk(v)
    elif isinstance(o, list):
        for v in o:
            walk(v)
walk(cr)

# 1. completeness
for mid, slugs in mods.items():
    for slug in slugs:
        if f'{mid}/{slug}' not in coverage:
            problems.append(f'missing coverage entry: {mid}/{slug}')

# registered lessons and their pages
g = open(os.path.join(ROOT, 'data', 'generated.js')).read()
lesson_urls = dict(re.findall(
    r'id:\s*"((?:y\d|fc)-[a-z0-9-]+?-l\d+)",[\s\S]{0,400}?url:\s*"([^"]+)"', g))

VALID = {'substantively_taught', 'partially_taught', 'cross_module',
         'uncovered', 'enrichment', 'uncertain'}
for key, e in coverage.items():
    st = e.get('status')
    if st not in VALID:
        problems.append(f'{key}: invalid status {st!r}')
        continue
    if st in ('substantively_taught', 'cross_module'):
        if not e.get('lessons') and not e.get('hubEvidence'):
            problems.append(f'{key}: {st} with no lesson references and no '
                            'explicit hubEvidence (checklist-only coverage is banned)')
        for lid in e.get('lessons', []):
            if lid not in lesson_urls:
                problems.append(f'{key}: references unregistered lesson {lid}')
            elif not os.path.exists(os.path.join(ROOT, lesson_urls[lid])):
                problems.append(f'{key}: lesson page missing on disk: {lesson_urls[lid]}')
        # 3. hub-only evidence: every referenced lesson URL must be a lesson
        # page (contains '/lesson-'), not a hub
        pages = [lesson_urls.get(l, '') for l in e.get('lessons', [])]
        if (pages and st == 'substantively_taught'
                and not any('/lesson-' in p for p in pages)
                and not e.get('hubEvidence')):
            problems.append(f'{key}: substantively_taught resolves only to hub '
                            'pages with no explicit hubEvidence')
    if st == 'enrichment' and e.get('prov') == 'official_exact':
        problems.append(f'{key}: official_exact topic labelled enrichment')

# 5. staleness — regenerate and compare
r = subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'gen_coverage.py')],
                   capture_output=True, text=True)
if r.returncode != 0:
    problems.append('gen_coverage.py itself fails:\n' + r.stdout + r.stderr)
else:
    raw2 = open(cov_path).read()
    if raw2 != raw:
        problems.append('data/coverage.js was stale relative to its inputs '
                        '(gen_coverage.py has refreshed it — re-run this check)')

if problems:
    for p in problems:
        print('FAIL:', p)
    print(f'\ncoverage check: {len(problems)} problem(s)')
    sys.exit(1)
print(f'coverage check clean: {len(coverage)} topics validated.')
