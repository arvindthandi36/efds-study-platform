#!/usr/bin/env python3
"""Gate 8: hub-roster and internal-link consistency for multi-lesson modules.

For every module that has dedicated lesson pages, verify:
  1. every registered lesson URL exists on disk;
  2. the module hub links to every registered lesson;
  3. every lesson page's readiness/completion id is the registered id;
  4. prev/next links inside lesson pages resolve.

Exit 1 on any problem. Read-only.
"""
import glob, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
problems = []

def read(p):
    return open(p, encoding='utf-8').read()

gen = read(os.path.join(ROOT, 'data', 'generated.js'))

# module key -> [(lessonId, url)] for lessons that live on their own page
entries = {}
for m in re.finditer(r'EFDS\.moduleData\[["\']([^"\']+)["\']\]', gen):
    pass
for m in re.finditer(r'id:\s*["\']([a-z0-9-]+-l\d\d)["\'][^}]*?url:\s*["\']([^"\']+)["\']', gen, re.S):
    lid, url = m.group(1), m.group(2)
    mod = re.sub(r'-l\d\d$', '', lid)
    entries.setdefault(mod, []).append((lid, url))

# corporate finance uses the short id prefix y2-cf-
ALIAS = {'y2-cf': 'y2-corporate-finance-and-capital-markets'}

cur = read(os.path.join(ROOT, 'data', 'curriculum.js')) + read(os.path.join(ROOT, 'data', 'curriculum-years.js'))

def hub_url(mod_id):
    i = cur.find(f"'{mod_id}'")
    if i == -1:
        i = cur.find(f'"{mod_id}"')
    if i == -1:
        return None
    m = re.search(r'[\'"]?url[\'"]?\s*:\s*[\'"]([^\'"]+)[\'"]', cur[i:i + 4000])
    return m.group(1) if m else None

checked = 0
for mod, lessons in sorted(entries.items()):
    real_mod = ALIAS.get(mod, mod)
    hub = hub_url(real_mod)
    if not hub:
        problems.append(f'{real_mod}: no hub url found in curriculum data')
        continue
    hub_path = os.path.join(ROOT, hub)
    if not os.path.exists(hub_path):
        problems.append(f'{real_mod}: hub page missing at {hub}')
        continue
    hub_src = read(hub_path)
    for lid, url in sorted(lessons):
        checked += 1
        page = os.path.join(ROOT, url)
        if not os.path.exists(page):
            problems.append(f'{lid}: registered url does not exist -> {url}')
            continue
        # hub must link to it (hub is one directory above the lesson dir)
        leaf = '/'.join(url.split('/')[-2:])
        if leaf not in hub_src and os.path.basename(url) not in hub_src:
            problems.append(f'{real_mod} hub does not link lesson {lid} ({leaf})')
        src = read(page)
        if f'data-readiness-lesson="{lid}"' not in src:
            problems.append(f'{lid}: page missing/incorrect data-readiness-lesson')
        if f'data-lesson-complete="{lid}"' not in src:
            problems.append(f'{lid}: page missing/incorrect data-lesson-complete')
        # internal relative links inside the lesson resolve
        base = os.path.dirname(page)
        for href in re.findall(r'href="([^"#?][^"]*)"', src):
            if href.startswith(('http://', 'https://', 'mailto:')):
                continue
            tgt = os.path.normpath(os.path.join(base, href.split('#')[0]))
            if not os.path.exists(tgt):
                problems.append(f'{lid}: broken link -> {href}')

print(f'roster check: {len(entries)} multi-lesson modules, {checked} lesson pages verified')
if problems:
    print(f'\n{len(problems)} PROBLEMS:')
    for p in problems:
        print('  -', p)
    sys.exit(1)
print('rosters and links clean.')
