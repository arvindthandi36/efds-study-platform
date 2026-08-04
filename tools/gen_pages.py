#!/usr/bin/env python3
"""Generate the top-level page shells. Content pages (foundation
companion, module and lesson pages) are authored separately —
this generator only maintains the thin, data-driven shells so
navigation, script includes and head tags stay consistent.
Safe to re-run: it overwrites only the pages it owns."""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

DATA_SCRIPTS = ['current-plan', 'mistake-patterns', 'subjects', 'curriculum', 'curriculum-years',
                'mappings', 'resources', 'projects', 'interview', 'assessments', 'generated', 'sources', 'uncertainties']
CORE_SCRIPTS = ['core', 'validate', 'engine', 'quiz', 'render']

HEAD = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} — EFDS Companion</title>
<meta name="description" content="{desc}">
<link rel="icon" href="{base}assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="{base}css/main.css">
<script>(function(){{try{{var t=localStorage.getItem('efds:v1:theme');if(t)document.documentElement.dataset.theme=JSON.parse(t);else if(matchMedia('(prefers-color-scheme: dark)').matches)document.documentElement.dataset.theme='dark';}}catch(e){{}}}})();</script>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"
  onload="renderMathInElement(document.body,{{delimiters:[{{left:'$$',right:'$$',display:true}},{{left:'\\\\(',right:'\\\\)',display:false}}],throwOnError:false}});"></script>
</head>
"""

def page(fname, title, desc, body_attrs, main_html, extra_scripts=(), narrow=False):
    base = ''
    attrs = ' '.join(f'{k}="{v}"' for k, v in body_attrs.items())
    scripts = ''.join(f'<script src="{base}data/{s}.js"></script>\n' for s in DATA_SCRIPTS)
    scripts += ''.join(f'<script src="{base}js/{s}.js"></script>\n' for s in CORE_SCRIPTS)
    scripts += ''.join(f'<script src="{base}js/{s}.js"></script>\n' for s in extra_scripts)
    html = HEAD.format(title=title, desc=desc, base=base) + f"""<body {attrs}>
<div id="app">
  <aside id="sidebar" aria-label="Main navigation"></aside>
  <div class="main-col">
    <header id="topbar"></header>
    <main id="content"{' class="narrow"' if narrow else ''}>
{main_html}
    </main>
    <footer id="site-footer"></footer>
  </div>
</div>
{scripts}</body>
</html>
"""
    open(os.path.join(ROOT, fname), 'w').write(html)
    return fname

made = []

# ---------- index ----------
made.append(page('index.html', 'Home',
    'An independent EFDS study companion built around your existing maths and quant plan.',
    {'data-page-id': 'index', 'data-page-title': 'Home'},
    """<h1>Your EFDS companion, built around <em>your</em> plan</h1>
<p class="lead">Study the knowledge behind Imperial College London's BSc Economics, Finance and Data Science — organised as a companion layer over the mathematics and quantitative-finance preparation you are already doing, never as a replacement for it.</p>
<div class="info-banner"><strong>Disclaimer.</strong> This is an independent educational platform based on publicly available information about the Imperial College London BSc Economics, Finance and Data Science curriculum. It is not affiliated with, authorised by or endorsed by Imperial College London.</div>

<h2>How it works</h2>
<div class="grid cols-3">
 <div class="card"><h3>1 · Tell it what you know</h3><p class="small">A 5-minute <a href="onboarding.html">diagnostic onboarding</a> records your level on each prerequisite — self-assessed, with an optional test. No assumptions, no fake progress.</p></div>
 <div class="card"><h3>2 · Study your main plan</h3><p class="small">Your existing sequence stays the priority. Keep it updated in <a href="plan.html">My study plan</a> — add, reorder, rate confidence, log mistakes.</p></div>
 <div class="card"><h3>3 · Get companion suggestions</h3><p class="small">The <a href="weekly.html">weekly view</a> proposes a small set: one reinforcement, one applied lesson, one interview card, one optional stretch — within workload limits you control.</p></div>
</div>

<h2>The learning model</h2>
<div class="card"><div class="map-chain">
<span class="map-node src">Main-plan topic</span><span class="arrow">→</span>
<span class="map-node">prerequisite mastery</span><span class="arrow">→</span>
<span class="map-node">EFDS connection</span><span class="arrow">→</span>
<span class="map-node">applied lesson</span><span class="arrow">→</span>
<span class="map-node">practice</span><span class="arrow">→</span>
<span class="map-node">finance / economics application</span><span class="arrow">→</span>
<span class="map-node">coding application</span><span class="arrow">→</span>
<span class="map-node">interview explanation</span><span class="arrow">→</span>
<span class="map-node">project use</span>
</div>
<p class="small muted" style="margin-top:10px">Example: integration → definite integrals and substitution mastered → continuous probability and expected values → distribution exercises → risk and pricing → Python simulation → interview explanation → portfolio-risk project. Lessons stay <span class="badge locked">Locked</span> until your plan says you are ready; nothing advanced is pushed early.</p></div>

<h2>Start here</h2>
<div class="grid cols-2">
 <a class="card clickable" href="onboarding.html"><h3>🧪 Diagnostic onboarding</h3><p class="small muted">Rate each prerequisite and optionally take a short test. Everything else calibrates from this.</p></a>
 <a class="card clickable" href="dashboard.html"><h3>📊 Dashboard</h3><p class="small muted">Five separate progress systems, recommendations, readiness map and workload check.</p></a>
 <a class="card clickable" href="curriculum.html"><h3>🗺️ Curriculum map</h3><p class="small muted">The full verified EFDS structure (2025–26 spec): every module, its status, and what it needs from your plan.</p></a>
 <a class="card clickable" href="mappings.html"><h3>🔗 Applications map</h3><p class="small muted">See exactly where each piece of your maths becomes economics, finance, statistics or code.</p></a>
</div>
<p class="small muted" style="margin-top:22px">Everything runs locally in your browser; progress lives in this browser's storage (export it from the dashboard). Maths rendering and the optional Python runner load from a CDN and need an internet connection; all study content works offline.</p>"""),
)

# ---------- simple app pages ----------
made.append(page('dashboard.html', 'Dashboard', 'Separate progress systems, recommendations, readiness and workload.',
    {'data-page-id': 'dashboard', 'data-page-title': 'Dashboard'},
    '<h1>Dashboard</h1>\n<div id="dash-root"></div>', ['dashboard']))

made.append(page('weekly.html', 'This week', 'A realistic parallel week: main plan first, then a small companion selection.',
    {'data-page-id': 'weekly', 'data-page-title': 'This week'},
    '<h1>This week</h1>\n<p class="lead">A realistic parallel plan: your main-plan topics first, then a deliberately small companion selection. It will never generate a second full-time timetable.</p>\n<div id="weekly-root"></div>', ['weekly'], narrow=True))

made.append(page('plan.html', 'My study plan', 'Edit your existing maths and quant preparation plan.',
    {'data-page-id': 'plan', 'data-page-title': 'My study plan'},
    '<h1>My study plan</h1>\n<p class="lead">Your existing mathematics and quantitative-finance sequence — the platform\'s single source of truth about what you know. Drag ⠿ to reorder; everything saves automatically to this browser.</p>\n<div id="plan-root"></div>', ['plan']))

made.append(page('onboarding.html', 'Diagnostic onboarding', 'Calibrate the companion to what you already know.',
    {'data-page-id': 'onboarding', 'data-page-title': 'Diagnostic onboarding'},
    '<h1>Diagnostic onboarding</h1>\n<p class="lead">Five minutes of honest calibration so every recommendation, lock and unlock reflects what you actually know. You can redo this, or fine-tune any topic later in <a href="plan.html">My study plan</a>.</p>\n<div id="onboarding-root"></div>', ['onboarding'], narrow=True))

made.append(page('flashcards.html', 'Flashcards & revision', 'Flashcards, formula revision and random questions.',
    {'data-page-id': 'flashcards', 'data-page-title': 'Flashcards & revision'},
    '<h1>Flashcards &amp; revision</h1>\n<p class="lead">Flashcards for definitions, a formula-revision mode, and a random-question generator drawing on every module\'s question bank.</p>\n<div id="flash-root"></div>', ['flashcards'], narrow=True))

made.append(page('settings.html', 'Settings', 'Workload protection and study constraints.',
    {'data-page-id': 'settings', 'data-page-title': 'Settings'},
    '<h1>Settings</h1>\n<p class="lead">Workload protection lives here: companion time budgets, study days, exam-period and pause modes. The companion adapts to your life, not the other way round.</p>\n<div id="settings-root"></div>', ['settings'], narrow=True))

made.append(page('tests.html', 'Self-tests', 'In-browser tests for engine, storage and data integrity.',
    {'data-page-id': 'tests', 'data-page-title': 'Self-tests'},
    '<h1>Self-tests</h1>\n<p class="lead">Automated checks for the recommendation engine, prerequisite resolution, storage, quiz scoring and data integrity. Your progress is snapshotted and restored — running tests is safe.</p>\n<p><button class="btn" id="run-tests">Run all tests</button></p>\n<div id="tests-root"></div>', ['tests'], narrow=True))

# ---------- sources ----------
made.append(page('sources.html', 'Source register', 'Every curriculum claim traced to its public source.',
    {'data-page-id': 'sources', 'data-page-title': 'Source register'},
    """<h1>Source register</h1>
<p class="lead">Every curriculum claim on this site traces back to the public sources below. Where information is incomplete, the site labels it an informed reconstruction — see <a href="#assumptions">assumptions</a>.</p>
<div id="sources-root"></div>
<h2 id="assumptions">Assumptions &amp; uncertainties</h2>
<div id="assumptions-root" class="prose"></div>
<script>
document.addEventListener('DOMContentLoaded', function () {
  var esc = EFDS.esc;
  var rows = (EFDS.sources || []).map(function (s) {
    return '<tr><td><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.title) + '</a></td>' +
      '<td>' + esc(s.provider) + '</td><td>' + esc(s.status) + '</td><td>' + esc(s.accessed) + '</td>' +
      '<td>' + esc(s.taken) + '</td><td class="small muted">' + esc(s.uncertainty || '—') + '</td></tr>';
  }).join('');
  document.getElementById('sources-root').innerHTML =
    '<div class="table-wrap"><table><thead><tr><th>Source</th><th>Provider</th><th>Status</th><th>Accessed</th><th>Information taken</th><th>Uncertainty notes</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
    '<p class="small muted">' + esc(EFDS.sourcesResourceNote || '') + '</p>';
  var unc = (EFDS.curriculumUncertainties || []);
  document.getElementById('assumptions-root').innerHTML = unc.length
    ? '<ul>' + unc.map(function (u) { return '<li>' + esc(u) + '</li>'; }).join('') + '</ul>'
    : '<p class="muted">See docs/assumptions.md in the repository for the full list.</p>';
});
</script>"""))

# ---------- rendered pages ----------
made.append(page('curriculum.html', 'Curriculum map', 'The verified EFDS module structure with filters and readiness.',
    {'data-page-id': 'curriculum', 'data-page-title': 'Curriculum map', 'data-render': 'curriculum'},
    '<h1>Curriculum map</h1>\n<p class="lead">The full degree structure, verified against the official Imperial 2025–26 programme specification (see the <a href="sources.html">source register</a>). Filter by year, subject, module status, difficulty or your personal readiness.</p>\n<div id="render-root"></div>'))

made.append(page('foundation.html', 'Foundation companion', 'Support for your existing mathematics sequence.',
    {'data-page-id': 'foundation', 'data-page-title': 'Foundation companion', 'data-render': 'foundation'},
    '<h1>Foundation companion</h1>\n<p class="lead">Support for your existing mathematics sequence — second explanations, universal checklists, worked examples, error correction and applied bridges. It reinforces your plan; it never restarts it.</p>\n<div id="render-root"></div>'))

for n, blurb in [(1, 'The quantitative core: the three Core modules (mathematics, probability &amp; statistics, data science) that cannot be compensated, plus economics, accounting and algorithms.'),
                 (2, 'Every strand deepens: intermediate micro and macro, two econometrics modules, machine learning, corporate finance, operations research and databases.'),
                 (3, 'The specialisation year: a two-part final project, I-Explore, and five electives from the verified list.')]:
    made.append(page(f'year{n}.html', f'EFDS Year {n}', f'Year {n} modules of the EFDS-equivalent pathway.',
        {'data-page-id': f'year{n}', 'data-page-title': f'EFDS Year {n}', 'data-render': 'year', 'data-section': f'year{n}'},
        f'<h1>EFDS Year {n}</h1>\n<p class="lead">{blurb}</p>\n<div id="render-root"></div>'))

subjects = json.load(open(os.path.join(ROOT, 'tools', '_subjects_cache.json'))) if os.path.exists(os.path.join(ROOT, 'tools', '_subjects_cache.json')) else [
    ('mathematics', 'Mathematics'), ('economics', 'Economics'), ('finance', 'Finance'),
    ('probability', 'Probability'), ('statistics', 'Statistics'), ('econometrics', 'Econometrics'),
    ('data-science', 'Data science'), ('programming', 'Programming'),
    ('machine-learning', 'Machine learning'), ('quant-finance', 'Quantitative finance')]
for sid, stitle in subjects:
    made.append(page(f'subject-{sid}.html', stitle, f'{stitle} across the whole EFDS pathway.',
        {'data-page-id': f'subject-{sid}', 'data-page-title': stitle, 'data-render': 'subject', 'data-subject': sid},
        f'<h1>{stitle}</h1>\n<div id="render-root"></div>'))

made.append(page('mappings.html', 'Applications map', 'Where each piece of your mathematics becomes EFDS knowledge.',
    {'data-page-id': 'mappings', 'data-page-title': 'Applications map', 'data-render': 'mappings'},
    '<h1>Applications map</h1>\n<p class="lead">The visible bridge from your main plan to EFDS: each mathematics topic, the applications it unlocks, the minimum level needed, and where to use it next. Readiness updates live from <a href="plan.html">your plan</a>.</p>\n<div id="render-root"></div>'))

made.append(page('resources.html', 'Resource library', 'Verified free resources with levels, time estimates and roles.',
    {'data-page-id': 'resources', 'data-page-title': 'Resource library', 'data-render': 'resources'},
    '<h1>Resource library</h1>\n<p class="lead">Hand-picked free resources — every link individually fetched and verified (dates shown on each card). Each entry is tagged by role: main plan, reinforcement, or optional extension.</p>\n<div id="render-root"></div>'))

made.append(page('projects.html', 'Projects', 'Portfolio projects with prerequisite maps, rubrics and real datasets.',
    {'data-page-id': 'projects', 'data-page-title': 'Projects', 'data-render': 'projects'},
    '<h1>Projects</h1>\n<p class="lead">Substantial portfolio projects combining economics, finance and data science. Each has a prerequisite map against your plan, real public datasets, milestones, a marking rubric and interview talking points. Locked projects stay locked until you are ready — by design.</p>\n<div id="render-root"></div>'))

made.append(page('interview-prep.html', 'Interview preparation', 'Explanation cards: plain English to technical, with follow-ups.',
    {'data-page-id': 'interview-prep', 'data-page-title': 'Interview preparation', 'data-render': 'interview'},
    '<h1>Interview preparation</h1>\n<p class="lead">Explanation cards built for speaking, not memorising: a ten-second answer, plain-English and technical explanations, assumptions, limitations, likely follow-ups with strong answers, and the link back to your plan.</p>\n<div id="render-root"></div>'))

made.append(page('assessments.html', 'Assessments', 'Diagnostics, problem sets, mocks — original, with mark schemes.',
    {'data-page-id': 'assessments', 'data-page-title': 'Assessments', 'data-render': 'assessments'},
    '<h1>Assessments</h1>\n<p class="lead">An original assessment system inspired by rigorous university study — diagnostics, problem sets, case studies, essays and timed mocks, all with mark schemes, full solutions and mistake diagnosis. Nothing here reproduces Imperial assessments.</p>\n<div id="render-root"></div>'))

print(f"generated {len(made)} pages:")
for f in made: print('  ', f)
