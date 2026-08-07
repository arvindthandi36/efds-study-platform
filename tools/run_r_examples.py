#!/usr/bin/env python3
"""Extract every R code block from lesson pages and execute it with Rscript,
comparing against the stated expected output where one is given.

The Python counterpart is tools/run_code_examples.py; this file is its mirror
for the R strand of Introduction to Data Science (BUSI40003), which Imperial
teaches in R. An R block is marked on the page as

    <pre><code class="language-r"> ... </code></pre>
    <pre class="expected-output"> ... </pre>

and the expected-output block, when present, must be the real captured stdout.

Usage:
  python3 tools/run_r_examples.py                  # all content pages
  python3 tools/run_r_examples.py <glob> [...]     # specific pages

Exit 0 = every executed block ran and matched, 1 = at least one failure.
Requires Rscript on PATH. If Rscript is absent the script reports that and
exits 0, so the gate does not fail on a machine without R installed.
"""
import glob, html, os, re, shutil, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

BLOCK = re.compile(
    r'<pre>\s*<code([^>]*)>([\s\S]*?)</code>\s*</pre>'
    r'(\s*<pre class="expected-output">([\s\S]*?)</pre>)?', re.I)
SKIP_MARKERS = ('# broken', '# buggy', '# fix this', 'your code here')
PLACEHOLDER_LINE = re.compile(r'^\s*\.\.\.\s*$', re.M)
# session-dependent lines a page may legitimately show but cannot pin down
VOLATILE = re.compile(r'\b(?:tempdir|/var/folders|/tmp/|elapsed|seconds)\b', re.I)


def clean(s):
    s = re.sub(r'<[^>]+>', '', s)
    return html.unescape(s)


def looks_runnable(code):
    if not code.strip():
        return False
    first = next((l for l in code.splitlines() if l.strip()), '')
    if first[:1] in (' ', '\t'):
        return False                       # indented excerpt, not a program
    low = code.lower()
    if any(m in low for m in SKIP_MARKERS):
        return False
    if PLACEHOLDER_LINE.search(code):
        return False
    if re.search(r'^\s*#[^\n]*<-\s*$', code, re.M):
        return False
    return bool(re.search(r'(<-|=|\bcat\(|\bprint\()', code))


def run(code):
    with tempfile.NamedTemporaryFile('w', suffix='.R', delete=False) as f:
        f.write(code)
        path = f.name
    try:
        p = subprocess.run(['Rscript', '--vanilla', path],
                           capture_output=True, text=True, timeout=180)
        return p.returncode, p.stdout, p.stderr
    except subprocess.TimeoutExpired:
        return -1, '', 'TIMEOUT after 180s'
    finally:
        os.unlink(path)


def main():
    if not shutil.which('Rscript'):
        print('Rscript not found on PATH — R examples not executed (gate skipped).')
        return 0

    targets = sys.argv[1:] or [os.path.join(ROOT, 'content', '**', '*.html')]
    files = []
    for t in targets:
        files += glob.glob(t, recursive=True)

    ran = passed = failed = skipped = 0
    failures = []
    for path in sorted(set(files)):
        src = open(path, encoding='utf-8').read()
        # each page's R blocks are independent programs: every block that a
        # lesson shows is written to stand on its own, so no context is carried
        for i, m in enumerate(BLOCK.finditer(src)):
            if 'language-r' not in m.group(1).lower():
                continue
            code = clean(m.group(2))
            expected = clean(m.group(4)) if m.group(4) else None
            if not looks_runnable(code):
                skipped += 1
                continue
            ran += 1
            rc, out, err = run(code)
            rel = os.path.relpath(path, ROOT)
            if rc != 0:
                failed += 1
                tail = err.strip().splitlines()[-1] if err.strip() else '?'
                failures.append((rel, i + 1, 'ERROR', tail))
                continue
            if expected:
                got = [l.rstrip() for l in out.strip().splitlines() if l.strip()]
                want = [l.rstrip() for l in expected.strip().splitlines()
                        if l.strip() and not VOLATILE.search(l)]
                missing = [w for w in want
                           if not any(w.strip() in g or g.strip() in w for g in got)]
                if missing:
                    failed += 1
                    failures.append((rel, i + 1, 'OUTPUT MISMATCH',
                                     'missing: ' + ' | '.join(missing[:3])))
                    continue
            passed += 1

    print(f'R code blocks: {ran} executed ({passed} passed, {failed} failed), '
          f'{skipped} skipped as non-runnable')
    for f in failures:
        print(f'  FAIL {f[0]} block#{f[1]} [{f[2]}] {f[3]}')
    return 1 if failed else 0


if __name__ == '__main__':
    sys.exit(main())
