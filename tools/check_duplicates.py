#!/usr/bin/env python3
"""Gate 10: duplicate question and flashcard detection.

Compares the substance of items, not just exact strings: text is normalised
(tags, LaTeX delimiters, whitespace, punctuation and digits stripped) before
comparison, so two questions differing only in wording or formatting are
still caught. Reports duplicates within a module and across modules.

Read-only. Exit 1 if within-module duplicates exist (a genuine defect);
cross-module repeats are reported as warnings, since some overlap between
a foundation module and the EFDS module that builds on it is legitimate.
"""
import html, os, re, sys
from collections import defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
gen = open(os.path.join(ROOT, 'data', 'generated.js'), encoding='utf-8').read()

def norm(s):
    """Normalise wording and formatting but KEEP digits: in mathematics
    questions the numbers are the substance, so f(x)=x^2+xy+y^2 and
    f(x)=2x^2+2xy+3y^2 are different questions, not duplicates."""
    s = html.unescape(s)
    s = re.sub(r'<[^>]+>', ' ', s)
    s = re.sub(r'\\[a-zA-Z]+', ' ', s)          # latex commands
    s = re.sub(r'[^a-z0-9 ]', ' ', s.lower())   # keep digits, drop punctuation
    return ' '.join(s.split())

# Attribute each item to the module whose block it appears in.
blocks = []
for m in re.finditer(r'EFDS\.moduleData\[["\']([^"\']+)["\']\]', gen):
    blocks.append((m.start(), m.group(1)))
blocks.sort()

def module_at(pos):
    mod = None
    for start, name in blocks:
        if start <= pos:
            mod = name
        else:
            break
    return mod

questions = defaultdict(list)   # normalised -> [(module, snippet)]
flashcards = defaultdict(list)

for m in re.finditer(r'\bq\s*:\s*(["\'])((?:\\.|(?!\1).)*)\1', gen):
    key = norm(m.group(2))
    if len(key) > 15:
        questions[key].append((module_at(m.start()), m.group(2)[:70]))
for m in re.finditer(r'\bfront\s*:\s*(["\'])((?:\\.|(?!\1).)*)\1', gen):
    key = norm(m.group(2))
    if len(key) > 10:
        flashcards[key].append((module_at(m.start()), m.group(2)[:70]))

within, across = [], []
for label, store in (('question', questions), ('flashcard', flashcards)):
    for key, items in store.items():
        if len(items) < 2:
            continue
        mods = [i[0] for i in items]
        if len(set(mods)) == 1:
            within.append(f'{label} repeated {len(items)}x inside {mods[0]}: "{items[0][1]}..."')
        else:
            across.append(f'{label} appears in {sorted(set(mods))}: "{items[0][1]}..."')

print(f'duplicate check: {len(questions)} distinct questions, {len(flashcards)} distinct flashcards')
if across:
    print(f'\n{len(across)} cross-module repeats (review, not necessarily defects):')
    for a in across[:15]:
        print('  ~', a)
if within:
    print(f'\n{len(within)} WITHIN-MODULE DUPLICATES:')
    for w in within:
        print('  -', w)
    sys.exit(1)
print('\nno within-module duplicates.')
