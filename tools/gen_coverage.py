#!/usr/bin/env python3
"""Generate data/coverage.js — the machine-readable official-topic coverage map.

For every topic slug of every Imperial-linked module (35 modules; fc-* modules are
prerequisite support with no Imperial counterpart and are excluded), emits one
entry keyed "moduleId/slug" with:

  status   one of: substantively_taught | partially_taught | cross_module |
           uncovered | enrichment | uncertain
  lessons  lesson ids that carry the teaching (required for substantively_taught
           and cross_module)
  prov     the topic's provenance value from officialProvenance.perTopicProvenance
           where recorded (official_exact | official_paraphrase | editorial | ...)
  note     short human-readable justification

Inputs, in priority order:
  1. docs/coverage-overrides.json — curated status decisions with evidence notes.
     Every entry here MUST carry a note. This file is the honest-judgement layer:
     statuses come from the fidelity audit and the phase-3 repair reports, not
     from keyword matching.
  2. officialTopics declarations in data/parts/module-*.lessons.js /
     module-*.js — a lesson explicitly declaring it serves a topic.
  3. Default: uncovered (visible, honest).

Rules enforced here and re-checked by tools/check_coverage.py:
  - substantively_taught and cross_module REQUIRE at least one lesson reference.
  - a checklist tick can never produce a status; ticks are learner progress and
    live in localStorage, not in this map.
"""
import json, os, re, glob, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def module_topics():
    cr = json.load(open(os.path.join(ROOT, 'data', 'curriculum-research.json')))
    mods = {}
    def walk(o):
        if isinstance(o, dict):
            if o.get('id') and isinstance(o.get('topics'), list) and 'code' in o:
                prov = {}
                pp = (o.get('officialProvenance', {}).get('topics', {})
                        .get('perTopicProvenance') or '')
                for line in pp.splitlines():
                    m = re.match(r'\s*([a-z0-9-]+)\s*[:>-]+\s*(\w+)', line)
                    if m:
                        prov[m.group(1)] = m.group(2)
                mods[o['id']] = {
                    'topics': [t['slug'] for t in o['topics']
                               if isinstance(t, dict) and 'slug' in t],
                    'prov': prov,
                }
            for v in o.values():
                walk(v)
        elif isinstance(o, list):
            for v in o:
                walk(v)
    walk(cr)
    return mods

# corporate finance uses the short id prefix y2-cf- (same alias as tools/check_rosters.py)
ALIAS = {'y2-cf': 'y2-corporate-finance-and-capital-markets'}

def lesson_declarations():
    decl = {}
    for f in glob.glob(os.path.join(ROOT, 'data', 'parts', 'module-*.js')):
        s = open(f).read()
        for m in re.finditer(
                r'id:\s*"((?:y\d|fc)-[a-z0-9-]+?-l\d+)"([\s\S]*?)(?=id:\s*"(?:y\d|fc)-|\Z)', s):
            lid, seg = m.group(1), m.group(2)
            ot = re.search(r'officialTopics:\s*\[(.*?)\]', seg, re.S)
            if ot:
                modid = lid.rsplit('-l', 1)[0]
                modid = ALIAS.get(modid, modid)
                for sl in re.findall(r'"([a-z0-9-]+)"', ot.group(1)):
                    decl.setdefault(f'{modid}/{sl}', []).append(lid)
    return {k: sorted(set(v)) for k, v in decl.items()}

def registered_lesson_ids():
    ids = set()
    g = open(os.path.join(ROOT, 'data', 'generated.js')).read()
    for m in re.finditer(r'id:\s*"((?:y\d|fc)-[a-z0-9-]+?-l\d+)"', g):
        ids.add(m.group(1))
    return ids

def main():
    mods = module_topics()
    decl = lesson_declarations()
    lesson_ids = registered_lesson_ids()
    ov_path = os.path.join(ROOT, 'docs', 'coverage-overrides.json')
    overrides = json.load(open(ov_path)) if os.path.exists(ov_path) else {}

    coverage, problems = {}, []
    for mid, info in sorted(mods.items()):
        for slug in info['topics']:
            key = f'{mid}/{slug}'
            prov = info['prov'].get(slug, '')
            if key in overrides:
                o = overrides[key]
                entry = {'status': o['status'],
                         'lessons': o.get('lessons', []),
                         'note': o.get('note', '')}
                if o.get('hubEvidence'):
                    entry['hubEvidence'] = o['hubEvidence']
                if not entry['note']:
                    problems.append(f'{key}: override without a note')
            elif key in decl:
                entry = {'status': 'substantively_taught',
                         'lessons': decl[key],
                         'note': 'lesson(s) declare this official topic via officialTopics'}
            else:
                entry = {'status': 'uncovered', 'lessons': [],
                         'note': 'no lesson declares this topic and no curated decision recorded'}
            if prov:
                entry['prov'] = prov
            if entry['status'] in ('substantively_taught', 'cross_module'):
                if not entry['lessons'] and not entry.get('hubEvidence'):
                    problems.append(f'{key}: {entry["status"]} without lesson '
                                    'references or explicit hubEvidence')
                for lid in entry['lessons']:
                    if lid not in lesson_ids:
                        problems.append(f'{key}: references unregistered lesson {lid}')
            coverage[key] = entry

    if problems:
        for p in problems:
            print('PROBLEM:', p)
        sys.exit(1)

    out = ['/* AUTO-GENERATED by tools/gen_coverage.py — do not edit by hand.',
           '   Official-topic coverage map: what the PLATFORM teaches, independent of',
           '   what the LEARNER has ticked. Regenerate after any lesson/registry change. */',
           'window.EFDS = window.EFDS || {};',
           'EFDS.coverage = ' + json.dumps(coverage, indent=1, ensure_ascii=False, sort_keys=True) + ';']
    open(os.path.join(ROOT, 'data', 'coverage.js'), 'w').write('\n'.join(out) + '\n')
    from collections import Counter
    c = Counter(v['status'] for v in coverage.values())
    print(f'coverage.js written: {len(coverage)} topics —',
          ', '.join(f'{k} {v}' for k, v in sorted(c.items())))

if __name__ == '__main__':
    main()
