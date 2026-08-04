#!/usr/bin/env python3
"""Mechanical depth inventory for every registered module.
Outputs docs/depth-inventory.json (consumed by the depth audit)
and prints a compact summary table. Read-only: touches no content."""
import glob, html, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

TIER1_DEEPEST = {
    'y1-mathematical-foundations', 'y1-probability-and-statistics', 'y2-econometrics-1',
    'y2-econometrics-2', 'y2-machine-learning', 'y3-advanced-machine-learning',
    'y2-operations-research', 'y2-corporate-finance-and-capital-markets',
    'y3-financial-engineering-and-stochastic-calculus', 'y3-derivatives-and-structured-products',
    'y3-investment-and-portfolio-management', 'y1-data-structures-and-algorithms',
    'fc-multivariable', 'fc-linear-algebra', 'fc-probability', 'fc-optimisation', 'fc-integration',
    # 'statistical inference' is a proposed NEW foundation module (see plan)
}
TIER1 = TIER1_DEEPEST | {
    'fc-algebra', 'fc-functions-graphs', 'fc-exponents-logs', 'fc-trigonometry',
    'fc-limits-continuity', 'fc-differentiation', 'fc-derivative-applications',
    'fc-sequences-series', 'fc-vectors-matrices', 'fc-descriptive-statistics', 'fc-python',
    'y1-introduction-to-data-science', 'y1-microeconomics-1', 'y1-macroeconomics-1',
    'y2-microeconomics-2', 'y2-macroeconomics-2', 'y2-databases-and-cloud-computing',
    'y3-advanced-macroeconomics', 'y3-big-data-for-economic-growth-and-development',
    'y3-economics-and-finance-of-climate-change', 'y3-health-economics', 'y3-industrial-organisation',
}
TIER3 = {'y1-essential-skills-1', 'y2-essential-skills-2', 'y3-essential-skills-3',
         'y3-final-project-report', 'y3-i-explore'}
# everything else registered -> TIER2 (accounting, big-issues, behavioural,
# development, M&A, final-project-questions-and-methods, text-mining, fc-inequalities)

def tier_of(mid):
    if mid in TIER1:
        return 1
    if mid in TIER3:
        return 3
    return 2

def read(p):
    return open(p, encoding='utf-8').read()

def text_words(html_src):
    body = re.sub(r'<script[\s\S]*?</script>', ' ', html_src)
    body = re.sub(r'<style[\s\S]*?</style>', ' ', body)
    body = re.sub(r'<[^>]+>', ' ', body)
    return len(html.unescape(body).split())

# ---- module registry from curriculum data ----
cur_src = read(os.path.join(ROOT, 'data', 'curriculum.js')) + read(os.path.join(ROOT, 'data', 'curriculum-years.js'))
modules = []
for m in re.finditer(r'[\'"]?id[\'"]?\s*:\s*[\'"]((?:fc|y\d)-[a-z0-9-]+)[\'"]', cur_src):
    mid = m.group(1)
    blk = cur_src[m.start():m.start() + 14000]
    def field(name):
        mm = re.search(r'[\'"]?' + name + r'[\'"]?\s*:\s*[\'"]([^\'"]+)[\'"]', blk)
        return mm.group(1) if mm else ''
    if any(x['id'] == mid for x in modules):
        continue
    modules.append({'id': mid, 'title': field('title'), 'url': field('url'),
                    'contentStatus': field('contentStatus'), 'tier': tier_of(mid)})

# ---- per-module page metrics ----
assess_src = read(os.path.join(ROOT, 'data', 'assessments.js'))
gen_src = read(os.path.join(ROOT, 'data', 'generated.js'))

for mod in modules:
    pages = []
    page_path = os.path.join(ROOT, mod['url'])
    if os.path.exists(page_path):
        pages.append(page_path)
    lesson_dir = page_path.replace('.html', '')
    if mod['id'] == 'y2-corporate-finance-and-capital-markets':
        lesson_dir = os.path.join(ROOT, 'content', 'year-2', 'corporate-finance')
    lesson_pages = sorted(glob.glob(os.path.join(lesson_dir, 'lesson-*.html')))
    pages += lesson_pages

    words = quizzes = qq = solutions = codeblocks = runners = examples = extres = 0
    for p in pages:
        src = read(p)
        words += text_words(src)
        blocks = re.findall(r'<div class="quiz"[^>]*>\s*<script type="application/json">([\s\S]*?)</script>', src)
        quizzes += len(blocks)
        for b in blocks:
            try:
                qq += len(json.loads(b).get('questions', []))
            except Exception:
                pass
        solutions += len(re.findall(r'<details class="solution"', src))
        codeblocks += len(re.findall(r'<pre><code', src))
        runners += len(re.findall(r'class="pyrunner"', src))
        examples += len(re.findall(r'<h[23][^>]*>[^<]*[Ee]xample', src))
        extres += len(set(re.findall(r'href="(https?://[^"]+)"', src)))

    # registry part
    part = os.path.join(ROOT, 'data', 'parts', f'module-{mod["id"]}.js')
    flash = bank = reg_lessons = 0
    if os.path.exists(part):
        psrc = read(part)
        flash = len(re.findall(r'[\'"]?front[\'"]?\s*:', psrc))
        bank = len(re.findall(r'[\'"]?explain[\'"]?\s*:', psrc))  # bank questions carry explain
        reg_lessons = len(re.findall(r'[\'"]?url[\'"]?\s*:\s*[\'"]content/', psrc))

    # problem sets owned by this module
    ps_ids = re.findall(r'"?id"?\s*:\s*[\'"](ps-[a-z0-9-]+|' + mod['id'] + r'-ps\d)[\'"][\s\S]{0,400}?[\'"]?moduleId[\'"]?\s*:\s*[\'"]' + mod['id'] + r'[\'"]', assess_src)
    ps_ids2 = set(ps_ids) | set(re.findall(r'[\'"]?moduleId[\'"]?\s*:\s*[\'"]' + mod['id'] + r'[\'"]', assess_src) and
                                re.findall(r'"?id"?\s*:\s*[\'"]([a-z0-9-]+)[\'"](?=[\s\S]{0,300}?[\'"]?moduleId[\'"]?\s*:\s*[\'"]' + mod['id'] + r'[\'"])', assess_src))
    exam = len(re.findall(r'[\'"]?moduleId[\'"]?\s*:\s*[\'"]' + mod['id'] + r'[\'"][\s\S]{0,200}?mode[\'"]?\s*:\s*[\'"]exam', assess_src)) \
        + len(re.findall(r'exams\.push\(\{[\s\S]{0,400}?' + mod['id'], assess_src))

    mod.update({
        'pages': len(pages), 'lessonPages': len(lesson_pages), 'registryLessons': reg_lessons,
        'words': words, 'quizzes': quizzes, 'quizQuestions': qq,
        'workedExampleHeadings': examples, 'solutionBlocks': solutions,
        'codeBlocks': codeblocks, 'pyRunners': runners, 'externalLinks': extres,
        'flashcards': flash, 'bankQuestions': bank,
        'problemSets': sorted(ps_ids2), 'problemSetCount': len(ps_ids2),
        'timedExamCount': min(exam, 3),
    })

out = {'generated': '4 August 2026 (mechanical pass)', 'modules': modules}
os.makedirs(os.path.join(ROOT, 'docs'), exist_ok=True)
json.dump(out, open(os.path.join(ROOT, 'docs', 'depth-inventory.json'), 'w'), indent=1)

print(f"{'module':44} T st    pages words  quiz qq  ex sol code ps fl bank")
for m in sorted(modules, key=lambda x: (x['tier'], x['id'])):
    print(f"{m['id']:44} {m['tier']} {m['contentStatus'][:4]:4} {m['pages']:3}   {m['words']:6} {m['quizzes']:3} {m['quizQuestions']:3} {m['workedExampleHeadings']:3} {m['solutionBlocks']:3} {m['codeBlocks']:4} {m['problemSetCount']:2} {m['flashcards']:2} {m['bankQuestions']:3}")
print(f"\n{len(modules)} modules -> docs/depth-inventory.json")
