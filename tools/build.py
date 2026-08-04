#!/usr/bin/env python3
"""Concatenate data/parts/*.js into the aggregate data files.

  module-*.js      -> data/generated.js
  projects-*.js    -> data/projects.js
  interview-*.js   -> data/interview.js
  assessments-*.js -> data/assessments.js

Each part file is standalone JS that appends to the shared EFDS
containers, so concatenation order never matters. Re-run after
adding or editing any part file. Also performs light validation:
duplicate module keys, obviously empty parts.
"""
import glob, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PARTS = os.path.join(ROOT, 'data', 'parts')

TARGETS = {
    'module-': ('generated.js',
        '/* AUTO-GENERATED: concatenation of data/parts/module-*.js (tools/build.py). */\n'
        'window.EFDS = window.EFDS || {};\nEFDS.moduleData = EFDS.moduleData || {};\n'),
    'projects-': ('projects.js',
        '/* AUTO-GENERATED: concatenation of data/parts/projects-*.js (tools/build.py). */\n'
        'window.EFDS = window.EFDS || {};\nEFDS.projects = EFDS.projects || [];\n'),
    'interview-': ('interview.js',
        '/* AUTO-GENERATED: concatenation of data/parts/interview-*.js (tools/build.py). */\n'
        'window.EFDS = window.EFDS || {};\nEFDS.interviewCards = EFDS.interviewCards || [];\n'),
    'assessments-': ('assessments.js',
        '/* AUTO-GENERATED: concatenation of data/parts/assessments-*.js (tools/build.py). */\n'
        'window.EFDS = window.EFDS || {};\n'
        'EFDS.assessments = EFDS.assessments || { diagnostics: [], exams: [], problemSets: [], caseStudies: [], essays: [] };\n'),
}

problems = []
for prefix, (target, header) in TARGETS.items():
    parts = sorted(glob.glob(os.path.join(PARTS, prefix + '*.js')))
    body = header
    for p in parts:
        src = open(p).read().strip()
        if len(src) < 80:
            problems.append(f'{os.path.basename(p)} looks suspiciously small ({len(src)} bytes)')
        body += f'\n/* ---- {os.path.basename(p)} ---- */\n' + src + '\n'
    open(os.path.join(ROOT, 'data', target), 'w').write(body)
    print(f'{target}: {len(parts)} part(s)')

# duplicate moduleData keys across parts
keys = []
for p in glob.glob(os.path.join(PARTS, 'module-*.js')):
    keys += re.findall(r'EFDS\.moduleData\[["\']([^"\']+)["\']\]\s*=', open(p).read())
dupes = {k for k in keys if keys.count(k) > 1}
if dupes:
    problems.append('duplicate moduleData keys: ' + ', '.join(sorted(dupes)))

if problems:
    print('\nWARNINGS:')
    for p in problems:
        print('  -', p)
    sys.exit(1)
print('build OK')
