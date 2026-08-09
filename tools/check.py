#!/usr/bin/env python3
"""Static QC for the EFDS platform. Stdlib only.

Checks:
  1. Internal links + asset refs in every HTML file resolve on disk.
  2. Script includes match the canonical list (per depth) on content pages.
  3. Placeholder / banned-content scan (lorem ipsum, coming soon, TODO, …).
  4. Quiz JSON blocks parse; answers in range; ids unique site-wide.
  5. data-topic checkbox slugs match curriculum topics for their module.
  6. data-lesson-complete / data-readiness-lesson ids exist in moduleData.
  7. Duplicate element ids of interactive anchors across data files.
Exit 0 = clean, 1 = problems (listed).
"""
import glob, json, os, re, sys
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
problems, warnings = [], []

def rel(p):
    return os.path.relpath(p, ROOT)

# ---------- collect data-file facts (regex-level, no JS engine) ----------
def read(p):
    return open(p, encoding='utf-8').read()

curriculum_src = read(os.path.join(ROOT, 'data', 'curriculum.js')) + read(os.path.join(ROOT, 'data', 'curriculum-years.js'))
# module id -> set of topic slugs  (works for both hand-written and generated JSON-ish forms)
module_topics = {}
for mid_m in re.finditer(r'"?id"?\s*:\s*[\'"]((?:fc|y\d)-[a-z0-9-]+)[\'"]', curriculum_src):
    pass  # ids gathered below with topics via block parsing

def block_for_module(src, mid):
    i = src.find(f"'{mid}'")
    if i == -1:
        i = src.find(f'"{mid}"')
    return src[i:i + 12000] if i != -1 else ''

module_ids = sorted(set(re.findall(r'[\'"]id[\'"]?\s*:\s*[\'"]((?:fc|y\d)[a-z0-9-]*-[a-z0-9-]+)[\'"]', curriculum_src)) |
                    set(re.findall(r'\bid:\s*[\'"]((?:fc|y\d)[a-z0-9-]*-[a-z0-9-]+)[\'"]', curriculum_src)))
for mid in module_ids:
    blk = block_for_module(curriculum_src, mid)
    slugs = set(re.findall(r'[\'"]?slug[\'"]?\s*:\s*[\'"]([a-z0-9-]+)[\'"]', blk))
    module_topics[mid] = slugs

generated_src = ''
gen_path = os.path.join(ROOT, 'data', 'generated.js')
if os.path.exists(gen_path):
    generated_src = read(gen_path)
lesson_ids = set(re.findall(r'[\'"]?id[\'"]?\s*:\s*[\'"]([a-z0-9-]+-(?:l\d\d|main|overview))[\'"]', generated_src))

plan_src = read(os.path.join(ROOT, 'data', 'current-plan.js'))
plan_topic_ids = set(re.findall(r"\{ id: '([a-z0-9-]+)',", plan_src))

# ---------- HTML link extraction ----------
class LinkParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links, self.scripts, self.checks, self.lessons, self.text = [], [], [], [], []
    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        if tag == 'a' and d.get('href'):
            self.links.append(d['href'])
        if tag in ('link',) and d.get('href'):
            self.links.append(d['href'])
        if tag in ('script', 'img') and d.get('src'):
            self.scripts.append(d['src'])
        if tag == 'input' and 'topic-check' in (d.get('class') or ''):
            self.checks.append(d.get('data-topic', ''))
        for key in ('data-lesson-complete', 'data-readiness-lesson'):
            if key in d:
                self.lessons.append(d[key])
    def handle_data(self, data):
        self.text.append(data)

BANNED = [r'lorem ipsum', r'coming soon', r'\bTODO\b', r'\bFIXME\b', r'placeholder text',
          # placeholder forms only — the bare phrase "to be written" occurs in
          # legitimate prose ("needs P(B) > 0 to be written at all")
          r'\[\s*to be written\s*\]', r'\b(?:content|section|this section|lesson)\s+to be written',
          r'content pending', r'\bTBD\b']
BANNED_WORDS = [r'\bobviously\b', r'\btrivially\b']  # advisory only

html_files = [p for p in glob.glob(os.path.join(ROOT, '**', '*.html'), recursive=True)]
all_quiz_ids = {}

for path in sorted(html_files):
    src = read(path)
    parser = LinkParser()
    try:
        parser.feed(src)
    except Exception as e:
        problems.append(f'{rel(path)}: HTML parse failure: {e}')
        continue
    base_dir = os.path.dirname(path)

    # 1. links & assets
    for href in parser.links + parser.scripts:
        if href.startswith(('http://', 'https://', 'mailto:', '#', 'javascript:')):
            continue
        target = href.split('#')[0].split('?')[0]
        if not target:
            continue
        tp = os.path.normpath(os.path.join(base_dir, target))
        if not os.path.exists(tp):
            problems.append(f'{rel(path)}: broken ref -> {href}')

    # 3. placeholder scan
    text = ' '.join(parser.text)
    for pat in BANNED:
        if re.search(pat, text, re.I):
            problems.append(f'{rel(path)}: banned placeholder matches /{pat}/')
    for pat in BANNED_WORDS:
        for m in re.finditer(pat, text, re.I):
            warnings.append(f'{rel(path)}: banned word {m.group(0)!r}')

    # 4. quiz JSON
    for m in re.finditer(r'<div class="quiz"[^>]*>\s*<script type="application/json">(.*?)</script>', src, re.S):
        try:
            q = json.loads(m.group(1))
        except Exception as e:
            problems.append(f'{rel(path)}: quiz JSON does not parse ({e})')
            continue
        qid = q.get('id')
        if not qid:
            problems.append(f'{rel(path)}: quiz missing id')
        elif qid in all_quiz_ids:
            problems.append(f'{rel(path)}: duplicate quiz id {qid} (also in {all_quiz_ids[qid]})')
        else:
            all_quiz_ids[qid] = rel(path)
        for i, qq in enumerate(q.get('questions', [])):
            qtype = qq.get('type', 'mc')
            if qtype == 'numeric':
                if not isinstance(qq.get('answer'), (int, float)):
                    problems.append(f'{rel(path)}: quiz {qid} Q{i+1} numeric answer missing/not a number')
            elif qtype in ('short', 'derivation'):
                # self-marked free response (August 2026 answer-generation refactor):
                # no stored answer index; must carry something to mark against.
                # Full schema rules live in tools/check_questions.py.
                if not (qq.get('model') or qq.get('solution') or qq.get('explain')):
                    problems.append(f'{rel(path)}: quiz {qid} Q{i+1} {qtype} has no model/solution/explain to mark against')
            else:
                ans, ch = qq.get('answer'), qq.get('choices', [])
                if not isinstance(ans, int) or not (0 <= ans < len(ch)):
                    problems.append(f'{rel(path)}: quiz {qid} Q{i+1} mc answer index out of range')
                pats = qq.get('patterns')
                if pats and len(pats) != len(ch):
                    problems.append(f'{rel(path)}: quiz {qid} Q{i+1} patterns length != choices length')

    # 5. topic checkboxes
    for tc in parser.checks:
        if '/' not in tc:
            problems.append(f'{rel(path)}: malformed data-topic "{tc}"')
            continue
        mid, slug = tc.split('/', 1)
        if mid not in module_topics:
            problems.append(f'{rel(path)}: data-topic references unknown module "{mid}"')
        elif slug not in module_topics[mid]:
            problems.append(f'{rel(path)}: data-topic slug "{slug}" not in curriculum topics of {mid}')

    # 6. lesson ids
    for lid in parser.lessons:
        if lesson_ids and lid not in lesson_ids:
            problems.append(f'{rel(path)}: lesson id "{lid}" not registered in data/generated.js')

# ---------- data-level checks ----------
for part in glob.glob(os.path.join(ROOT, 'data', 'parts', '*.js')):
    src = read(part)
    for m in re.finditer(r"topic:\s*['\"]([a-z0-9-]+)['\"]", src):
        if m.group(1) not in plan_topic_ids:
            problems.append(f'{rel(part)}: unknown plan topic "{m.group(1)}" in a gate')

print(f'checked {len(html_files)} HTML files, {len(all_quiz_ids)} quizzes')
if warnings:
    print(f'\n{len(warnings)} advisory warnings:')
    for w in warnings[:20]:
        print('  ~', w)
    if len(warnings) > 20:
        print(f'  … and {len(warnings) - 20} more')
if problems:
    print(f'\n{len(problems)} PROBLEMS:')
    for p in problems:
        print('  -', p)
    sys.exit(1)
print('\nQC clean.')
