#!/usr/bin/env python3
"""Set contentStatus fields truthfully after build phases.

Usage: python3 tools/set_content_status.py <status> <module-id> [<module-id> ...]
       python3 tools/set_content_status.py drafted --all-year
Statuses: planned drafted reviewed tested complete
Edits data/curriculum.js (foundation) and data/curriculum-years.js (years) in place.
"""
import re, sys, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VALID = {'planned', 'drafted', 'reviewed', 'tested', 'complete'}

def set_status(path, mid, status):
    src = open(path).read()
    # find the module block by id, then the nearest contentStatus after it
    for idpat in (f"'{mid}'", f'"{mid}"'):
        i = src.find(idpat)
        if i != -1:
            m = re.compile(r'(["\']?contentStatus["\']?\s*:\s*)["\'][a-z]+["\']').search(src, i)
            if m and m.start() - i < 12000:
                src = src[:m.start()] + m.group(1) + f'"{status}"' + src[m.end():]
                open(path, 'w').write(src)
                return True
    return False

def main():
    status = sys.argv[1]
    assert status in VALID, f'status must be one of {VALID}'
    ids = sys.argv[2:]
    if ids == ['--all-year']:
        src = open(os.path.join(ROOT, 'data', 'curriculum-years.js')).read()
        ids = sorted(set(re.findall(r'"id": "(y\d-[a-z0-9-]+)"', src)))
    files = [os.path.join(ROOT, 'data', 'curriculum.js'), os.path.join(ROOT, 'data', 'curriculum-years.js')]
    for mid in ids:
        ok = any(set_status(p, mid, status) for p in files)
        print(('set ' if ok else 'NOT FOUND ') + mid + (' -> ' + status if ok else ''))

if __name__ == '__main__':
    main()
