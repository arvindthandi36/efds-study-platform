#!/usr/bin/env python3
"""Shared helpers for the question corpus (August 2026 answer-generation refactor).

The corpus lives in two places:
  1. `<script type="application/json">` blocks inside content/**/*.html
     (confidence checks on lesson and hub pages)
  2. quiz objects inside data/parts/assessments-*.js
     (timed exams and cumulative module tests, aggregated by tools/build.py)

Everything here is read-only with respect to academic content: helpers locate
and parse question data, they never rewrite answers.
"""
import json, re, os, glob, hashlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

FREE_TYPES = {'numeric', 'short', 'derivation'}
LEGACY_TYPES = {'mc'}
ALL_TYPES = FREE_TYPES | LEGACY_TYPES

SCRIPT_RE = re.compile(r'(<script type="application/json"[^>]*>)(.*?)(</script>)', re.S)


def html_quiz_blocks(path):
    """Yield (match, quiz_dict) for every parseable quiz block in an HTML file."""
    src = open(path, encoding='utf-8').read()
    for m in SCRIPT_RE.finditer(src):
        try:
            d = json.loads(m.group(2))
        except Exception:
            continue
        if isinstance(d, dict) and isinstance(d.get('questions'), list):
            yield m, d


def iter_html_quizzes():
    """Yield (path, quiz_dict) across the whole content tree."""
    for path in sorted(glob.glob(os.path.join(ROOT, 'content', '**', '*.html'), recursive=True)):
        for _m, d in html_quiz_blocks(path):
            yield path, d


def qkey(quiz_id, index):
    return f'{quiz_id}#q{index + 1}'


def qhash(q):
    """Stable hash of the question stem — detects accidental stem edits."""
    stem = re.sub(r'\s+', ' ', str(q.get('q', ''))).strip()
    return hashlib.sha256(stem.encode('utf-8')).hexdigest()[:16]


def summarise(q):
    """The comparable facts about a question, for baseline/diff purposes."""
    return {
        'type': q.get('type', 'mc'),
        'answer': q.get('answer'),
        'marks': q.get('marks'),
        'hasMarkScheme': bool(q.get('markScheme')),
        'hasSolution': bool(q.get('solution') or q.get('model') or q.get('explain')),
        'nChoices': len(q.get('choices') or []),
        'stem': qhash(q),
    }


def snapshot():
    """Whole-corpus snapshot: {questionKey: summary}. HTML quizzes only —
    data/parts assessments are snapshotted separately by the caller because
    they are JS, not JSON."""
    out = {}
    for path, d in iter_html_quizzes():
        rel = os.path.relpath(path, ROOT)
        for i, q in enumerate(d.get('questions', [])):
            s = summarise(q)
            s['file'] = rel
            s['quiz'] = d.get('id')
            out[qkey(d.get('id', rel), i)] = s
    return out


def rewrite_html_quiz(path, quiz_id, new_quiz, indent=2):
    """Replace exactly one quiz block in an HTML file, leaving every other byte
    untouched. Returns True if a block was replaced."""
    src = open(path, encoding='utf-8').read()
    out, done = [], False
    last = 0
    for m in SCRIPT_RE.finditer(src):
        try:
            d = json.loads(m.group(2))
        except Exception:
            continue
        if not (isinstance(d, dict) and d.get('id') == quiz_id):
            continue
        body = json.dumps(new_quiz, indent=indent, ensure_ascii=False)
        out.append(src[last:m.start()])
        out.append(m.group(1) + '\n' + body + '\n' + m.group(3))
        last = m.end()
        done = True
    out.append(src[last:])
    if done:
        open(path, 'w', encoding='utf-8').write(''.join(out))
    return done


if __name__ == '__main__':
    import sys
    snap = snapshot()
    if len(sys.argv) > 1 and sys.argv[1] == 'snapshot':
        dest = os.path.join(ROOT, 'docs', 'question-baseline.json')
        json.dump(snap, open(dest, 'w'), indent=1, sort_keys=True)
        print(f'baseline written: {len(snap)} questions -> {os.path.relpath(dest, ROOT)}')
    else:
        from collections import Counter
        c = Counter(v['type'] for v in snap.values())
        print(f'{len(snap)} HTML questions:', dict(sorted(c.items())))
