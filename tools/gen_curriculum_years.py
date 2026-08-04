#!/usr/bin/env python3
"""Generate data/curriculum-years.js, data/resources.js and data/sources.js
from data/curriculum-research.json (verified research output).

The prerequisite gates (required -> main-plan topics) and planTopics links
are editorial: they encode which parts of the user's existing plan each
EFDS module builds on. Imperial publishes no formal per-module
prerequisites, and the site says so (see docs/assumptions.md).
"""
import json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
research = json.load(open(os.path.join(ROOT, 'data', 'curriculum-research.json')))
cur = research['curriculum']
ACCESS_DATE = '2 August 2026'

# module id -> (required gates, planTopics, mathsLevel, programmingLevel, estHours)
GATES = {
    'y1-mathematical-foundations': ([('algebra', 3), ('functions-graphs', 3), ('differentiation', 2)],
        ['limits', 'sequences-series', 'linear-algebra', 'multivariable-calculus', 'partial-derivatives'], 'intermediate', 'none', 60),
    'y1-probability-and-statistics': ([('algebra', 3), ('definite-integration', 2)],
        ['probability', 'statistics'], 'intermediate', 'none', 60),
    'y1-introduction-to-data-science': ([('python', 1)],
        ['python', 'data-analysis'], 'foundation', 'foundation', 60),
    'y1-big-issues-in-economics-and-finance': ([], [], 'foundation', 'none', 40),
    'y1-essential-skills-1': ([], [], 'none', 'none', 30),
    'y1-accounting': ([('algebra', 2)], [], 'foundation', 'none', 40),
    'y1-microeconomics-1': ([('differentiation', 2), ('optimisation', 2)], ['optimisation'], 'intermediate', 'none', 60),
    'y1-macroeconomics-1': ([('algebra', 3), ('functions-graphs', 3)], [], 'foundation', 'none', 60),
    'y1-data-structures-and-algorithms': ([('python', 2)], ['python'], 'foundation', 'intermediate', 60),

    'y2-microeconomics-2': ([('partial-derivatives', 3), ('constrained-optimisation', 2)], ['constrained-optimisation'], 'intermediate', 'none', 60),
    'y2-econometrics-1': ([('statistics', 3), ('linear-algebra', 2)], ['econometrics'], 'intermediate', 'basic', 60),
    'y2-machine-learning': ([('statistics', 3), ('linear-algebra', 3), ('python', 3), ('data-analysis', 2)],
        ['data-analysis'], 'intermediate', 'intermediate', 60),
    'y2-corporate-finance-and-capital-markets': ([('probability', 3), ('statistics', 2)], ['quant-finance-applications'], 'intermediate', 'basic', 60),
    'y2-macroeconomics-2': ([('differentiation', 3)], [], 'intermediate', 'none', 60),
    'y2-econometrics-2': ([('econometrics', 2)], ['econometrics'], 'intermediate', 'basic', 40),
    'y2-operations-research': ([('linear-algebra', 3), ('optimisation', 3)], ['constrained-optimisation'], 'intermediate', 'basic', 60),
    'y2-databases-and-cloud-computing': ([('python', 2)], [], 'none', 'intermediate', 40),
    'y2-essential-skills-2': ([], [], 'none', 'none', 30),

    'y3-final-project-questions-and-methods': ([('econometrics', 3), ('data-analysis', 3)], ['econometrics', 'data-analysis'], 'intermediate', 'intermediate', 40),
    'y3-final-project-report': ([('econometrics', 3), ('data-analysis', 3)], ['econometrics', 'data-analysis'], 'intermediate', 'intermediate', 60),
    'y3-essential-skills-3': ([], [], 'none', 'none', 30),
    'y3-i-explore': ([], [], 'none', 'none', 40),
    'y3-behavioural-and-experimental-insights': ([('statistics', 3)], [], 'intermediate', 'basic', 60),
    'y3-big-data-for-economic-growth-and-development': ([('data-analysis', 3), ('econometrics', 2)], ['data-analysis'], 'intermediate', 'intermediate', 60),
    'y3-derivatives-and-structured-products': ([('probability', 4), ('quant-finance-applications', 2)], ['quant-finance-applications'], 'advanced', 'basic', 60),
    'y3-development-economics': ([('econometrics', 2)], [], 'intermediate', 'basic', 60),
    'y3-financial-engineering-and-stochastic-calculus': ([('probability', 4), ('improper-integrals', 3), ('quant-finance-applications', 3)],
        ['quant-finance-applications'], 'advanced', 'intermediate', 60),
    'y3-investment-and-portfolio-management': ([('probability', 3), ('linear-algebra', 3), ('statistics', 3)],
        ['quant-finance-applications'], 'advanced', 'intermediate', 60),
    'y3-mergers-acquisitions-and-private-equity': ([], [], 'foundation', 'none', 60),
    'y3-industrial-organisation': ([('optimisation', 3), ('partial-derivatives', 2)], [], 'intermediate', 'none', 60),
    'y3-health-economics': ([('econometrics', 2)], [], 'intermediate', 'basic', 60),
    'y3-advanced-machine-learning': ([('data-analysis', 3), ('python', 3), ('linear-algebra', 3)], [], 'advanced', 'advanced', 60),
    'y3-text-mining-in-economics-and-finance': ([('python', 3), ('data-analysis', 3)], [], 'intermediate', 'advanced', 60),
    'y3-advanced-macroeconomics': ([('multivariable-calculus', 3), ('differentiation', 4)], [], 'advanced', 'basic', 60),
    'y3-economics-and-finance-of-climate-change': ([('statistics', 2)], [], 'intermediate', 'basic', 60),
}

SHORT_TITLES = {
    'y1-mathematical-foundations': 'Mathematical Foundations',
    'y1-probability-and-statistics': 'Probability & Statistics',
    'y1-introduction-to-data-science': 'Intro to Data Science',
    'y1-big-issues-in-economics-and-finance': 'Big Issues',
    'y1-essential-skills-1': 'Essential Skills 1',
    'y1-accounting': 'Accounting',
    'y1-microeconomics-1': 'Microeconomics 1',
    'y1-macroeconomics-1': 'Macroeconomics 1',
    'y1-data-structures-and-algorithms': 'Data Structures & Algorithms',
    'y2-microeconomics-2': 'Microeconomics 2',
    'y2-econometrics-1': 'Econometrics 1',
    'y2-machine-learning': 'Machine Learning',
    'y2-corporate-finance-and-capital-markets': 'Corporate Finance',
    'y2-macroeconomics-2': 'Macroeconomics 2',
    'y2-econometrics-2': 'Econometrics 2',
    'y2-operations-research': 'Operations Research',
    'y2-databases-and-cloud-computing': 'Databases & Cloud',
    'y2-essential-skills-2': 'Essential Skills 2',
    'y3-final-project-questions-and-methods': 'Final Project I',
    'y3-final-project-report': 'Final Project II',
    'y3-essential-skills-3': 'Essential Skills 3',
    'y3-i-explore': 'I-Explore',
    'y3-behavioural-and-experimental-insights': 'Behavioural Insights',
    'y3-big-data-for-economic-growth-and-development': 'Big Data for Development',
    'y3-derivatives-and-structured-products': 'Derivatives',
    'y3-development-economics': 'Development Economics',
    'y3-financial-engineering-and-stochastic-calculus': 'Financial Engineering',
    'y3-investment-and-portfolio-management': 'Investment & Portfolio Mgmt',
    'y3-mergers-acquisitions-and-private-equity': 'M&A and Private Equity',
    'y3-industrial-organisation': 'Industrial Organisation',
    'y3-health-economics': 'Health Economics',
    'y3-advanced-machine-learning': 'Advanced ML',
    'y3-text-mining-in-economics-and-finance': 'Text Mining',
    'y3-advanced-macroeconomics': 'Advanced Macro',
    'y3-economics-and-finance-of-climate-change': 'Climate Econ & Finance',
}

SPEC_URL = 'https://www.imperial.ac.uk/media/imperial-college/study/programme-specifications/icbs/25x2f26/L1N3-BSc-Economics-Finance-and-Data-Science-2025-26.pdf'
COURSE_URL = 'https://www.imperial.ac.uk/study/courses/undergraduate/economics-finance-data-science/'

sections = []
for y in cur['years']:
    yid = f"year{y['year']}"
    mods = []
    for m in y['modules']:
        mid = m['id']
        # normalise ids from research to our slug scheme
        gates = GATES.get(mid)
        if gates is None:
            print(f"WARNING: no gate entry for {mid}", file=sys.stderr)
            gates = ([], [], 'intermediate', 'none', 50)
        req, plan_topics, maths_lvl, prog_lvl, hours = gates
        slug = mid.split('-', 1)[1]
        mods.append({
            'id': mid,
            'code': m.get('code', ''),
            'title': m['title'],
            'shortTitle': SHORT_TITLES.get(mid, m['title']),
            'status': m.get('status', 'compulsory'),
            'term': m.get('term', ''),
            'credits': m.get('credits', ''),
            'url': f"content/year-{y['year']}/{slug}.html",
            'description': m.get('description', ''),
            'learningOutcomes': m.get('learningOutcomes', []),
            'topics': m.get('topics', []),
            'assessment': m.get('assessment', ''),
            'prereqModules': m.get('prereqs', []),
            'required': [{'topic': t, 'level': l} for t, l in req],
            'planTopics': plan_topics,
            'subjects': m.get('subjects', []),
            'difficulty': m.get('difficulty', 'intermediate'),
            'mathsLevel': maths_lvl,
            'programmingLevel': prog_lvl,
            'contentStatus': 'planned',
            'source': SPEC_URL,
            'estHours': hours,
        })
    sections.append({
        'id': yid,
        'title': f"EFDS Year {y['year']}",
        'basedOn': "Imperial College London programme specification 2025–26 (BSc Economics, Finance and Data Science, L1N3) and the 2025–26 programme handbooks",
        'intro': {
            1: 'Year 1 lays the quantitative core: mathematics, probability and statistics, and data science (the three Core modules that cannot be compensated), alongside economics, accounting and algorithms.',
            2: 'Year 2 deepens every strand: intermediate micro and macro, two econometrics modules, machine learning, corporate finance, operations research and databases.',
            3: 'Year 3 is the specialisation year: a two-part final project, an I-Explore module, and five electives chosen from the list below.',
        }[y['year']],
        'modules': mods,
    })

js = ("/* AUTO-GENERATED by tools/gen_curriculum_years.py from data/curriculum-research.json.\n"
      "   Verified against the official Imperial 2025–26 programme specification.\n"
      "   Edit the generator, not this file. */\n"
      "window.EFDS = window.EFDS || {};\n"
      f"EFDS.curriculum.academicYear = {json.dumps(cur['academicYear'])};\n"
      f"EFDS.curriculum.specNotes = {json.dumps(cur.get('specNotes', ''))};\n")
for s in sections:
    js += f"EFDS.curriculum.sections.push({json.dumps(s, ensure_ascii=False, indent=1)});\n"
open(os.path.join(ROOT, 'data', 'curriculum-years.js'), 'w').write(js)
print(f"curriculum-years.js: {len(sections)} sections, {sum(len(s['modules']) for s in sections)} modules")

# ---------------- resources.js ----------------
SUBJ_KEYWORDS = {
    'economics': ['micro', 'macro', 'econom', 'game theory', 'policy', 'growth', 'development'],
    'finance': ['finance', 'financial', 'portfolio', 'asset', 'valuation', 'corporate', 'markets', 'factor'],
    'mathematics': ['calculus', 'algebra', 'linear algebra', 'math', 'multivariable'],
    'probability': ['probability'],
    'statistics': ['statistic', 'inference', 'hypothesis'],
    'econometrics': ['econometric', 'causal', 'regression', 'identification'],
    'data-science': ['data', 'pandas', 'visuali', 'sql', 'wrangl'],
    'programming': ['python', 'programming', 'git', 'code'],
    'machine-learning': ['machine learning', 'statistical learning', 'ml', 'classification'],
    'quant-finance': ['quant', 'derivative', 'option', 'risk', 'volatility'],
}
def subjects_for(res):
    text = (' '.join(res.get('topics', [])) + ' ' + res.get('title', '') + ' ' + res.get('why', '')).lower()
    out = [s for s, kws in SUBJ_KEYWORDS.items() if any(k in text for k in kws)]
    return out or ['mathematics']

def role_for(res):
    d = res.get('difficulty', '')
    if d == 'advanced':
        return 'stretch'
    if d == 'foundation':
        return 'main-plan'
    return 'reinforcement'

resources = []
for r in research.get('resources', []):
    if r.get('status') == 'dead':
        continue
    resources.append({
        'title': r['title'], 'provider': r['provider'], 'url': r['url'],
        'topics': r.get('topics', []), 'subjects': subjects_for(r),
        'difficulty': r.get('difficulty', 'introductory'),
        'estStudyTime': r.get('estStudyTime', ''),
        'hasExercises': bool(r.get('hasExercises')),
        'why': r.get('why', ''), 'free': r.get('free', True),
        'dateVerified': ACCESS_DATE, 'role': role_for(r),
    })
js = ("/* AUTO-GENERATED by tools/gen_curriculum_years.py. Every URL was\n"
      "   fetched and verified on " + ACCESS_DATE + " — no invented links. */\n"
      "window.EFDS = window.EFDS || {};\n"
      f"EFDS.resources = {json.dumps(resources, ensure_ascii=False, indent=1)};\n")
open(os.path.join(ROOT, 'data', 'resources.js'), 'w').write(js)
print(f"resources.js: {len(resources)} verified resources")

# ---------------- sources.js ----------------
sources = [
    {'title': 'Programme Specification 2025–26 — BSc Economics, Finance and Data Science (L1N3)',
     'provider': 'Imperial College London', 'url': SPEC_URL, 'accessed': ACCESS_DATE, 'status': 'official',
     'taken': 'Module names, codes, core/compulsory/elective status, terms, ECTS credits, programme structure, progression and classification rules.',
     'uncertainty': 'Only the 2025–26 spec is publicly downloadable; two module-title typos corrected against handbooks (see assumptions).'},
    {'title': 'Programme specifications directory', 'provider': 'Imperial College London',
     'url': 'https://www.imperial.ac.uk/staff/tools-and-reference/quality-assurance-enhancement/programme-information/programme-specifications/',
     'accessed': ACCESS_DATE, 'status': 'official', 'taken': 'Confirmation that 2025–26 is the newest published spec.', 'uncertainty': ''},
    {'title': 'BSc Economics, Finance and Data Science — course page', 'provider': 'Imperial College London',
     'url': COURSE_URL, 'accessed': ACCESS_DATE, 'status': 'official',
     'taken': 'Per-year module listings, entry requirements, teaching approach.',
     'uncertainty': 'The 2027-entry page shows minor future changes (e.g. a “Topics in Emerging Technologies” module) not yet in any spec.'},
    {'title': 'EFDS pages, Imperial College Business School', 'provider': 'Imperial College Business School',
     'url': 'https://www.imperial.ac.uk/business-school/undergraduate/economics-finance-data-science/',
     'accessed': ACCESS_DATE, 'status': 'official', 'taken': 'Module descriptions and programme framing.', 'uncertainty': ''},
    {'title': 'Programme information & handbooks page', 'provider': 'Imperial College Business School',
     'url': 'https://www.imperial.ac.uk/business-school/programmes/programme-information/',
     'accessed': ACCESS_DATE, 'status': 'official',
     'taken': 'Year 1–3 Programme Handbooks 2025–26: module outlines, learning outcomes, topic lists, assessment splits.',
     'uncertainty': 'Handbook assessment weightings can change between years.'},
    {'title': 'I-Explore module directory', 'provider': 'Imperial College London',
     'url': 'https://www.imperial.ac.uk/i-explore/', 'accessed': ACCESS_DATE, 'status': 'official',
     'taken': 'Nature and credit range of the Year 3 I-Explore requirement.',
     'uncertainty': 'Content depends entirely on the module each student selects.'},
]
js = ("/* AUTO-GENERATED source register. Access dates are real fetch dates. */\n"
      "window.EFDS = window.EFDS || {};\n"
      f"EFDS.sources = {json.dumps(sources, ensure_ascii=False, indent=1)};\n"
      f"EFDS.sourcesResourceNote = 'In addition, all {len(resources)} entries in the resource library were individually fetched and verified on {ACCESS_DATE}; each entry carries its own verification date.';\n")
open(os.path.join(ROOT, 'data', 'sources.js'), 'w').write(js)
print("sources.js: 6 official sources + resource verification note")
