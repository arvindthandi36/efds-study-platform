#!/usr/bin/env python3
"""Extract every Python code block from lesson pages and execute it,
comparing against the stated expected output where one is given.

Usage:
  python3 tools/run_code_examples.py                 # all content pages
  python3 tools/run_code_examples.py <glob> [...]    # specific pages

A block is skipped (reported as SKIP) when it is deliberately incomplete —
a fragment, a broken-code debugging exercise, or code needing files/network.
Blocks marked with class "expected-output" immediately after a <pre><code>
are treated as that block's expected stdout.

Blocks written in another language carry it on the <code> tag, e.g.
<code class="language-r">. This runner is Python-only, so those are skipped
here; tools/run_r_examples.py executes the R ones with Rscript.
"""
import glob, html, os, re, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

BLOCK = re.compile(r'<pre>\s*<code[^>]*>([\s\S]*?)</code>\s*</pre>(\s*<pre class="expected-output">([\s\S]*?)</pre>)?', re.I)
# the opening <code ...> tag of a matched block, used only to read its language
OPEN_TAG = re.compile(r'<code[^>]*>', re.I)
SKIP_MARKERS = ('# broken', '# buggy', '# fix this', 'your code here', 'TODO')
# A bare `...` on its own line is a placeholder to skip; an ellipsis inside
# prose, a docstring or a comment is not (it appears in legitimate maths text).
PLACEHOLDER_LINE = re.compile(r'^\s*\.\.\.\s*$', re.M)

def clean(s):
    s = re.sub(r'<[^>]+>', '', s)
    return html.unescape(s)

TIMING = re.compile(r'\b\d+(\.\d+)?\s*(ms|µs|us|s\b|x\b)|speed-?up|faster|elapsed|timeit', re.I)

DEBUG_CTX = re.compile(r'debugging task|contains (?:two |three |a )?bugs?|find (?:both|the) bugs?|'
                       r'it crashes|deliberately broken|spot the (?:bug|error)', re.I)

def is_debug_exercise(src, pos):
    """Lessons include deliberately broken code as exercises; they are marked
    in the prose immediately before the block, not inside it."""
    before = re.sub(r'<[^>]+>', ' ', src[max(0, pos - 800):pos])
    return bool(DEBUG_CTX.search(html.unescape(before)))

def in_debug_solution(src, pos):
    """The model answer to a debugging task lives inside <details class="solution">
    and assumes the READER applied the fix (e.g. 'load() now skips the header'),
    so it cannot run against the deliberately broken definitions on the page."""
    # the debugging task must be nearby (same exercise), not anywhere on the page
    near = html.unescape(re.sub(r'<[^>]+>', ' ', src[max(0, pos - 4000):pos]))
    if not DEBUG_CTX.search(near):
        return False
    opens = [m for m in re.finditer(r'<details[^>]*class="solution"', src) if m.start() < pos]
    if not opens:
        return False
    closes = [m for m in re.finditer(r'</details>', src) if m.start() < pos]
    return not closes or closes[-1].start() < opens[-1].start()

def is_python_block(src, start):
    """False when the <code> tag declares a non-Python language."""
    m = OPEN_TAG.search(src, start)
    if not m or m.start() > start + 40:
        return True
    tag = m.group(0).lower()
    return 'language-' not in tag or 'language-python' in tag


def looks_runnable(code):
    if not code.strip():
        return False
    first = next((l for l in code.splitlines() if l.strip()), '')
    if first[:1] in (' ', '\t'):
        return False           # indented excerpt/fragment, not a program
    low = code.lower()
    if any(m in low for m in SKIP_MARKERS):
        return False
    if PLACEHOLDER_LINE.search(code):
        return False
    if re.search(r'\b(open|requests|urlopen|read_csv|to_csv|yfinance)\s*\(', code):
        return False           # needs files/network
    if not re.search(r'\b(print|assert|=)\b', code):
        return False           # snippet without effect
    return True

def run(code):
    with tempfile.NamedTemporaryFile('w', suffix='.py', delete=False) as f:
        f.write(code)
        path = f.name
    try:
        p = subprocess.run([sys.executable, path], capture_output=True, text=True, timeout=120)
        return p.returncode, p.stdout, p.stderr
    except subprocess.TimeoutExpired:
        return -1, '', 'TIMEOUT after 120s'
    finally:
        os.unlink(path)

targets = sys.argv[1:] or [os.path.join(ROOT, 'content', '**', '*.html')]
files = []
for t in targets:
    files += glob.glob(t, recursive=True)

ran = passed = failed = skipped = 0
failures = []
for path in sorted(set(files)):
    src = open(path, encoding='utf-8').read()
    # Lessons build state across blocks (block N may use names from block N-1),
    # so each block runs with the earlier runnable blocks of the same page
    # prepended. Output is compared only for the block itself.
    context = []
    for i, m in enumerate(BLOCK.finditer(src)):
        code = clean(m.group(1))
        expected = clean(m.group(3)) if m.group(3) else None
        if (not is_python_block(src, m.start()) or not looks_runnable(code)
                or is_debug_exercise(src, m.start()) or in_debug_solution(src, m.start())):
            skipped += 1
            continue
        ran += 1
        marker = '#---EFDS-BLOCK-START---'
        full = '\n'.join(context) + f'\nprint("{marker}")\n' + code if context else code
        rc, out, err = run(full)
        if marker in out:
            out = out.split(marker, 1)[1]
        rel = os.path.relpath(path, ROOT)
        if rc == 0:
            context.append(code)
        if rc != 0:
            failed += 1
            failures.append((rel, i + 1, 'ERROR', err.strip().splitlines()[-1] if err.strip() else '?'))
            continue
        if expected:
            got = [l.rstrip() for l in out.strip().splitlines() if l.strip()]
            # timings are machine-dependent by nature; lessons caveat them
            want = [l.rstrip() for l in expected.strip().splitlines()
                    if l.strip() and not TIMING.search(l)]
            # compare loosely: every expected line must appear in output order-insensitively
            missing = [w for w in want if not any(w in g or g in w for g in got)]
            if missing:
                failed += 1
                failures.append((rel, i + 1, 'OUTPUT MISMATCH', 'missing: ' + ' | '.join(missing[:3])))
                continue
        passed += 1

print(f'code blocks: {ran} executed ({passed} passed, {failed} failed), {skipped} skipped as non-runnable')
for f in failures:
    print(f'  FAIL {f[0]} block#{f[1]} [{f[2]}] {f[3]}')
sys.exit(1 if failed else 0)
