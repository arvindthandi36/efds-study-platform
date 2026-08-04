#!/usr/bin/env python3
"""Assemble docs/DEPTH_AUDIT.md from docs/depth-inventory.json (mechanical)
plus the audit workflow output (qualitative). Also saves the merged data to
docs/depth-audit.json for the expansion phases to consume."""
import json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIT_OUT = sys.argv[1] if len(sys.argv) > 1 else '/private/tmp/claude-501/-Users-arvindthandi/a5c8745c-0081-4af6-b1c0-cc1ce20bc0cd/tasks/w3akncfs8.output'

inv = {m['id']: m for m in json.load(open(os.path.join(ROOT, 'docs', 'depth-inventory.json')))['modules']}
raw = open(AUDIT_OUT).read()
audit = json.loads(raw[raw.find('{'):])
if 'modules' not in audit and 'result' in audit:
    audit = audit['result']
qual = {m['id']: m for m in audit['modules']}

missing = set(inv) - set(qual)
if missing:
    print('WARNING: no qualitative audit for:', missing)

merged = []
for mid, m in inv.items():
    q = qual.get(mid, {})
    merged.append({**m, **q})
json.dump({'modules': merged}, open(os.path.join(ROOT, 'docs', 'depth-audit.json'), 'w'), indent=1)

TIER_TITLES = {1: 'Tier 1 — deep quant reference standard', 2: 'Tier 2 — full academic standard', 3: 'Tier 3 — skills / reflection / project standard'}

def li(items, empty='None identified.'):
    items = [i for i in (items or []) if i]
    if not items:
        return f'- {empty}\n'
    return ''.join(f'- {i}\n' for i in items)

L = []
L.append('# Depth audit — every registered module\n')
L.append('Produced 4 August 2026 as Phase 1 of the depth upgrade. Mechanical counts computed from disk (`tools/depth_inventory.py`); qualitative findings from six read-only audit agents who read every page, registry and problem set. No content was edited during this audit.\n')
L.append('\n## Registry notes\n')
L.append('- **Topics in Emerging Technologies** is not in the registry by documented design: it appears only on the 2027-entry course page with no code or public syllabus (see `docs/assumptions.md`). Recorded here; excluded from the upgrade until a public syllabus exists.\n')
L.append('- **Statistical Inference** does not yet exist as its own foundation module; inference currently lives inside `fc-descriptive-statistics` and `y1-probability-and-statistics`. The expansion plan proposes a new Tier 1 module `fc-statistical-inference`.\n')
L.append('- Content statuses at audit time: 3 modules `complete` (the reference modules), 49 `reviewed`. Under the upgrade\'s stricter ladder, every module will be re-judged against its tier standard before any status changes.\n')

L.append('\n## Summary table\n')
L.append('| Module | Tier | Status | Pages | Words | Quizzes (Qs) | Worked ex. | Solutions | Code | PS | Flash | Bank | Proposed lessons | Est. hours |\n|---|---|---|---|---|---|---|---|---|---|---|---|---|---|\n')
for m in sorted(merged, key=lambda x: (x['tier'], x['id'])):
    L.append(f"| {m['id']} | {m['tier']} | {m['contentStatus']} | {m['pages']} | {m['words']:,} | {m['quizzes']} ({m['quizQuestions']}) | {m['workedExampleHeadings']} | {m['solutionBlocks']} | {m['codeBlocks']} | {m['problemSetCount']} | {m['flashcards']} | {m['bankQuestions']} | {len(m.get('proposedLessons') or [])} | {m.get('estUpgradeHours', '—')} |\n")

for tier in (1, 2, 3):
    L.append(f'\n\n# {TIER_TITLES[tier]}\n')
    for m in sorted([x for x in merged if x['tier'] == tier], key=lambda x: x['id']):
        L.append(f"\n## {m['id']} — {m['title']}\n")
        L.append(f"**Page:** `{m['url']}` · **status** {m['contentStatus']} · **tier** {m.get('tierConfirmed', m['tier'])}")
        if m.get('tierNote'):
            L.append(f" ({m['tierNote']})")
        L.append('\n\n**Current inventory.** '
                 f"{m['pages']} page(s) ({m['lessonPages']} dedicated lesson pages, {m['registryLessons']} registry lesson entries), "
                 f"{m['words']:,} words, {m['quizzes']} quizzes with {m['quizQuestions']} questions, "
                 f"{m['workedExampleHeadings']} worked-example headings, {m['solutionBlocks']} collapsible solutions, "
                 f"{m['codeBlocks']} code blocks ({m['pyRunners']} runners), {m['problemSetCount']} problem set(s) "
                 f"({', '.join(m['problemSets']) if m['problemSets'] else 'none'}), "
                 f"{m['flashcards']} flashcards, {m['bankQuestions']} bank questions, {m['externalLinks']} external resource links.\n")
        L.append('\n**Strengths.**\n' + li(m.get('strengths'), 'Audit recorded none — treat with suspicion and re-check.'))
        L.append('\n**Missing prerequisite explanations.**\n' + li(m.get('missingPrereqExplanations')))
        L.append('\n**Missing theory.**\n' + li(m.get('missingTheory')))
        L.append('\n**Missing derivations / proofs.**\n' + li(m.get('missingDerivations')))
        L.append('\n**Missing worked examples.**\n' + li(m.get('missingWorkedExamples')))
        L.append('\n**Missing applications.**\n' + li(m.get('missingApplications')))
        if m.get('missingCoding'):
            L.append('\n**Missing coding.**\n' + li(m.get('missingCoding')))
        L.append(f"\n**Question gaps vs tier quota.** {m.get('questionGaps', '—')}\n")
        L.append(f"\n**Solutions.** {m.get('missingSolutionsNote', '—')}\n")
        pl = m.get('proposedLessons') or []
        if pl:
            L.append('\n**Proposed final lesson structure.**\n')
            for les in pl:
                L.append(f"{les['n']}. **{les['title']}**" + (f" — {les.get('focus','')}" if les.get('focus') else '') + '\n')
        if m.get('notes'):
            L.append(f"\n**Notes.** {m['notes']}\n")

total_hours = sum(m.get('estUpgradeHours') or 0 for m in merged)
L.append(f'\n\n---\n\n**Total estimated authoring effort:** ~{total_hours:.0f} agent-hours across 52 modules, before verification passes.\n')
open(os.path.join(ROOT, 'docs', 'DEPTH_AUDIT.md'), 'w').write(''.join(L))
print(f"DEPTH_AUDIT.md written: {len(merged)} modules, ~{total_hours:.0f} est. hours; merged data -> docs/depth-audit.json")
