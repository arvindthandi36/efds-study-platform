#!/usr/bin/env python3
"""Snapshot / diff all durable identifiers so batches can prove they
removed nothing. Usage:
  python3 tools/id_snapshot.py snapshot   # writes docs/id-baseline.json
  python3 tools/id_snapshot.py diff      # exits 1 if any baseline id is gone
"""
import glob, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def collect():
    ids = {'files': [], 'lessonIds': [], 'quizIds': [], 'psIds': [], 'moduleKeys': [], 'topicSlugs': []}
    for p in glob.glob(os.path.join(ROOT, 'content', '**', '*.html'), recursive=True):
        ids['files'].append(os.path.relpath(p, ROOT))
    gen = open(os.path.join(ROOT, 'data', 'generated.js')).read()
    ids['lessonIds'] = sorted(set(re.findall(r'[\'"]?id[\'"]?\s*:\s*[\'"]([a-z0-9-]+-(?:l\d\d|main|overview))[\'"]', gen)))
    ids['moduleKeys'] = sorted(set(re.findall(r'EFDS\.moduleData\[["\']([^"\']+)["\']\]', gen)))
    a = open(os.path.join(ROOT, 'data', 'assessments.js')).read()
    ids['psIds'] = sorted(set(re.findall(r'"?id"?\s*:\s*[\'"]((?:ps-|integrated-)[a-z0-9-]+|[a-z0-9-]+-ps\d)[\'"]', a)))
    allq = []
    for p in glob.glob(os.path.join(ROOT, 'content', '**', '*.html'), recursive=True):
        allq += re.findall(r'"id"\s*:\s*"([a-z0-9-]+)"\s*,\s*\n?\s*"title"', open(p).read())
    ids['quizIds'] = sorted(set(allq))
    cur = open(os.path.join(ROOT, 'data', 'curriculum.js')).read() + open(os.path.join(ROOT, 'data', 'curriculum-years.js')).read()
    ids['topicSlugs'] = sorted(set(re.findall(r'[\'"]?slug[\'"]?\s*:\s*[\'"]([a-z0-9-]+)[\'"]', cur)))
    ids['files'] = sorted(ids['files'])
    return ids

BASE = os.path.join(ROOT, 'docs', 'id-baseline.json')
cmd = sys.argv[1] if len(sys.argv) > 1 else 'diff'
if cmd == 'snapshot':
    json.dump(collect(), open(BASE, 'w'), indent=1)
    c = collect()
    print('baseline saved:', {k: len(v) for k, v in c.items()})
else:
    base = json.load(open(BASE))
    now = collect()
    lost = {k: sorted(set(base[k]) - set(now.get(k, []))) for k in base}
    lost = {k: v for k, v in lost.items() if v}
    if lost:
        print('IDS LOST since baseline:')
        for k, v in lost.items():
            for x in v:
                print(f'  - {k}: {x}')
        sys.exit(1)
    print('id-preservation OK:', {k: f"{len(base[k])} -> {len(now[k])}" for k in base})
