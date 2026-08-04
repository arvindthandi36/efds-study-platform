#!/usr/bin/env python3
"""Find (and optionally fix) raw '<' inside KaTeX expressions.

HTML5 enters the tag-open state at '<' followed by an ASCII letter, '/', '!'
or '?'. Inside a KaTeX expression that is fatal: the parser swallows everything
up to the next '>', so the maths — and often a large block of following prose —
never renders. '<' followed by a digit, backslash or space is harmless and is
left alone.

Only text INSIDE KaTeX delimiters is touched, so legitimate HTML tags in the
same file are never altered.

  python3 tools/fix_katex_lt.py            # report only
  python3 tools/fix_katex_lt.py --apply    # escape the hazards to &lt;
"""
import glob, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APPLY = '--apply' in sys.argv
HAZARD = re.compile(r'<(?=[A-Za-z/!?])')

def regions(text, js):
    """Yield (start, end) spans of KaTeX content."""
    if js:
        # inside JS string literals the delimiters are written \\( ... \\)
        pats = [(r'\\\\\(', r'\\\\\)'), (r'\$\$', r'\$\$')]
    else:
        pats = [(r'\\\(', r'\\\)'), (r'\$\$', r'\$\$')]
    for op, cl in pats:
        for m in re.finditer(op + r'(.*?)' + cl, text, re.S):
            yield m.start(1), m.end(1)

# data/*.js holds four AUTO-GENERATED concatenations (generated, assessments,
# interview, projects) rebuilt by tools/build.py from data/parts/*; scanning them
# would double-report their sources. Every other data/*.js is hand-authored, as is
# all of js/*.js, and both can carry KaTeX inside string literals.
GENERATED = {'generated.js', 'assessments.js', 'interview.js', 'projects.js'}

targets = sorted(
    glob.glob(os.path.join(ROOT, 'content', '**', '*.html'), recursive=True) +
    glob.glob(os.path.join(ROOT, '*.html')) +
    glob.glob(os.path.join(ROOT, 'data', 'parts', '*.js')) +
    [p for p in glob.glob(os.path.join(ROOT, 'data', '*.js'))
     if os.path.basename(p) not in GENERATED] +
    glob.glob(os.path.join(ROOT, 'js', '*.js'))
)

total = 0
touched = []
for path in targets:
    src = open(path, encoding='utf-8').read()
    js = path.endswith('.js')
    hits = []
    for a, b in regions(src, js):
        hits += [m.start() for m in HAZARD.finditer(src[a:b])] and \
                [a + m.start() for m in HAZARD.finditer(src[a:b])]
    hits = sorted(set(hits))
    if not hits:
        continue
    total += len(hits)
    rel = os.path.relpath(path, ROOT)
    touched.append((rel, len(hits)))
    if APPLY:
        for p in reversed(hits):          # right-to-left keeps offsets valid
            assert src[p] == '<'
            src = src[:p] + '&lt;' + src[p + 1:]
        open(path, 'w', encoding='utf-8').write(src)
    else:
        for p in hits[:3]:
            print(f'  {rel}: ...{src[max(0,p-28):p+22]}...'.replace('\n', ' '))

for rel, n in touched:
    print(f'{"FIXED" if APPLY else "HAZARD"} {n:4}  {rel}')
print(f'\n{total} rendering-breaking "<" in {len(touched)} files'
      + (' — escaped to &lt;' if APPLY else ' (run with --apply to fix)'))
sys.exit(1 if (total and not APPLY) else 0)
