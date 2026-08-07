# Phase 3 repair record — G2: Big Issues (BUSI40004), DSA (BUSI40008), ES1 (BUSI40012), Accounting follow-up (BUSI40005)

**Job history:** the original G2 authoring agent was killed mid-flight by the 7 August 2026
usage/context stop and produced no report. Its drafts survived on branch
`fidelity-repair-recovery-9a6e30d` and were reconciled onto main by the resumed session on
7 August 2026: each draft was independently evaluated read-only (completeness, curriculum
mapping vs the published evidence, full arithmetic recomputation, code execution, blind quiz
solves, link/id checks) BEFORE landing, then landed with the evaluator's named fixes applied.
Full evaluation evidence: `docs/repair/eval/accounting.md`, `docs/repair/eval/dsa.md`.

## What landed

### Accounting follow-up (evaluated in eval/accounting.md)
- `content/year-1/accounting/lesson-06-investment-appraisal-npv-irr-payback.html` — NEW
  dedicated lesson on the l01–05 pattern: NPV, IRR incl. an exactly-solved multiple-IRR
  failure case, payback + discounted payback, method comparison and ranking conflict;
  6-question quiz, varied MC answer indices. Labelled "authored in the August 2026 repair
  batch; pending independent verification".
- Registration: `data/parts/module-y1-accounting.lessons.js` (+l06 with officialTopics
  `discounted-cash-flow-decisions`), hub roster row, hub-only note replaced with an honest
  served-by-lesson-6 note.
- Lessons 03/05: the four stale "lesson 6 (planned)" references restored to live links,
  reverting the INT-ACC de-linking exactly as its integration record anticipated.
- Evaluation: 118 numeric claims recomputed, 1 wrong printed digit found; runnable code block
  output character-exact; 6 quiz solves, 5 agreed, 1 defective stem found.
- **Fixes applied at landing (4):** quiz Q2 stem third flow −£52,000 → −£50,400 (the drafted
  numbers had NO real IRR — discriminant −220 — making a distractor true; the fixed numbers
  give IRRs of exactly 5% and 20%, verified independently at landing: NPV(5%)=0, NPV(20%)=0);
  chord/convexity geometry corrected twice ("lies below the curve" → "lies above" in the
  formal-treatment box and Solution 2(c)); interpolation display 0.3906 → 0.3905.
- Non-blocking nits recorded in eval/accounting.md §defects[5], accepted as printed
  (internally consistent rounding conventions).

### DSA (evaluated in eval/dsa.md)
- `content/year-1/data-structures-and-algorithms.html` — hub Mini-lesson 0 (computational
  thinking: specify/decompose/represent/verify, code-verified worked example, practice) and
  Mini-lesson 4 (linked lists/stacks/queues, code-verified); coverage-map box splitting the
  published Python bullet honestly across the platform.
- `content/year-1/data-structures-and-algorithms/lesson-02-python-files-exceptions-classes-stdlib.html`
  — NEW lesson serving published bullet 5's second half (files, exceptions, classes/OOP,
  standard library) with three runnable blocks; registered in
  `data/parts/module-y1-data-structures-and-algorithms.lessons.js` + hub roster row.
- The brief guessed the gaps were "trees/hash tables"; the published wording names "arrays,
  lists and graphs" and the draft correctly served the published wording instead.
- Evaluation: 32 numeric/code checks, 0 wrong; 5/5 blind quiz solves agree; all verbatim
  bullet quotes match `docs/repair/research-y1.md` exactly.
- **Fixes applied at landing (2):** "40% of the published assessment is practical" corrected
  to "40% … is non-exam: 20% practical tutorial hand-ins plus 20% coursework problem sets";
  stale "the previous mini-lessons' question" positional reference corrected (Mini-lesson 0 is
  first on the page).
- Honestly NOT upgraded: `graphs-and-networks` remains partially taught (no BFS/DFS/adjacency
  teaching was added and the draft does not claim otherwise).

### Big Issues (verified inline by the orchestrator)
- One addition only: an honest checklist-framing callout quoting the single published
  "topics such as" sentence verbatim (matches research-y1.md lines 298–299 exactly) and
  stating that ticking all eleven editorial rows cannot certify coverage of an expressly
  non-exhaustive module. The 11-row / 6-example / 5-method-topic decomposition matches the
  research doc's own table.

## Undone vs the G2 brief (goes to the completion phase)
1. **Big Issues substantive repairs** — the brief's "serve the published examples that are
   currently partial with substantive hub sections" was never started.
2. **ES1 (BUSI40012)** — entirely untouched by the draft; the whole sub-scope remains.
3. Coverage bookkeeping — `docs/coverage-overrides.json` entries for the landed repairs
   (proposed entries recorded in the two eval reports) are applied in the central coverage
   refresh, not here.

## Gates at landing
`tools/build.py` OK (generated.js now registers y1-accounting-l06 and
y1-data-structures-and-algorithms-l02) · `tools/check.py` QC clean · `tools/check_rosters.py`
clean (27 multi-lesson modules, 136 lesson pages) · `tools/check_duplicates.py` clean ·
`tools/run_code_examples.py` on the three changed pages: 7/7 executed blocks pass.
