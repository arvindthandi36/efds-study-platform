# Integration record — INT-ACC (Accounting, BUSI40005)

Integrator: INT-ACC subagent, 7 August 2026.
Source review: `docs/repair/review-accounting.md` (read end to end; all listed defects addressed).
Drafts taken from the wipdrafts scratchpad and integrated to main. No edits to
`data/generated.js` or `data/assessments.js`; `tools/build.py` not run (central build).

## Files created

| File | What |
|---|---|
| `content/year-1/accounting/lesson-01-double-entry-t-accounts-trial-balance.html` | copied from wipdrafts, then fixed (2 fixes) |
| `content/year-1/accounting/lesson-02-adjusting-entries-inventory-and-write-downs.html` | copied from wipdrafts, then fixed (2 fixes) |
| `content/year-1/accounting/lesson-03-trial-balance-to-three-statements.html` | copied from wipdrafts, then fixed (2 fixes) |
| `content/year-1/accounting/lesson-04-ratio-analysis-and-the-annual-report.html` | copied from wipdrafts, then fixed (1 fix) |
| `content/year-1/accounting/lesson-05-cost-volume-profit-and-budgeting.html` | copied from wipdrafts, then fixed (4 fixes) |
| `data/parts/module-y1-accounting.lessons.js` | new lesson registry: five `lessons.push` entries, ids `y1-accounting-l01`…`l05`, each with `officialTopics` per the review's verified slug mapping; pattern follows `module-y2-econometrics-1.lessons.js` |
| `docs/repair/integrate-INT-ACC.md` | this record |

## Files changed

| File | What |
|---|---|
| `content/year-1/accounting.html` | new "Dedicated lessons" roster section inserted between the progress bar and Core lesson A: five rows with `data-lesson-state` spans, each row noting the published bullet it serves; a `box connect` mapping block noting that the statement of cash flows is served by lesson 3 (no separate lesson) and that the sixth bullet (DCF) has no dedicated lesson yet — core lesson C carries it until lesson 6 lands. Everything else on the page untouched. |

## Fixes applied (old → new)

### Lesson 01 — `lesson-01-double-entry-t-accounts-trial-balance.html`

**L01-D1 (false transposition examples, Solution 3, line 315).**
- Old: `4,590 entered as 4,050, or 1,269 as 1,809`
- New: `£820 entered as £280, or £1,825 as £1,285`
- Verified after edit: both new pairs are genuine digit transpositions (checked exhaustively over digit-pair swaps) and both differ by exactly £540 (divisible by 9), as the surrounding diagnostic text requires.

**L01-D2 (LO label, line 34).**
- Old: `<strong>Official learning outcome served:</strong>`
- New: `<strong>Learning outcome served (platform paraphrase of the published outcome):</strong>`
- Quoted paraphrase text unchanged (the review's fix is the label, not the quote; the review confirms the lessons correctly cite `data/curriculum-research.json` as the source).

### Lesson 02 — `lesson-02-adjusting-entries-inventory-and-write-downs.html`

**L02-D1 (quiz Q4 explanation figure, line 359 — explanation string only; stored key −500 untouched).**
- Old: `ignoring the residual value gives an annual charge of 6,000 and a 'profit' of £1,000`
- New: `ignoring the residual value gives an annual charge of 6,000 and a 'profit' of £3,000`
- Arithmetic behind the fix (per review, re-verified): 48,000/8 = 6,000 p.a.; 3.5 × 6,000 = 21,000 accumulated; 48,000 − 21,000 = 27,000 carrying; 30,000 − 27,000 = +3,000.

**L02-D2 (LO label, line 33-34 region — this lesson's label is plural).**
- Old: `<strong>Official learning outcomes served:</strong>`
- New: `<strong>Learning outcomes served (platform paraphrases of the published outcomes):</strong>`

### Lesson 03 — `lesson-03-trial-balance-to-three-statements.html`

**L03-D1 (dead lesson-06 link, Related lessons, line 498) — de-linked to plain text per review option 2 (lesson 06 not shipped in this batch).**
- Old: `<li><a href="lesson-06-investment-appraisal-npv-irr-payback.html">Lesson 6: investment appraisal</a> — where the free cash flow computed here becomes the input to a decision.</li>`
- New: `<li>Lesson 6: investment appraisal (planned) — where the free cash flow computed here becomes the input to a decision; until it lands, the discounting bridge is core lesson C on the <a href="../accounting.html">module hub</a>.</li>`

**L03-D2 (LO label, line 34).** Same label change as L01-D2.

### Lesson 04 — `lesson-04-ratio-analysis-and-the-annual-report.html`

**L04-D1 (LO label, line 34).** Same label change as L01-D2; the sentence that follows the quote is untouched.

### Lesson 05 — `lesson-05-cost-volume-profit-and-budgeting.html`

**L05-D1a (dead lesson-06 link in provenance, line 34) — de-linked, applied jointly with the label fix on the same line.**
- Old: `<strong>Official learning outcome served:</strong> … the discounting half is <a href="lesson-06-investment-appraisal-npv-irr-payback.html">lesson 6</a>.`
- New: `<strong>Learning outcome served (platform paraphrase of the published outcome):</strong> … the discounting half is lesson 6 (planned) — until it lands, the discounting bridge is core lesson C on the <a href="../accounting.html">module hub</a>.`

**L05-D1b (dead lesson-06 link, Related lessons, line 442).**
- Old: `<li><a href="lesson-06-investment-appraisal-npv-irr-payback.html">Lesson 6: investment appraisal</a> — the long-run half of the same learning outcome, where the cash flows budgeted here are discounted rather than merely scheduled.</li>`
- New: `<li>Lesson 6: investment appraisal (planned) — the long-run half of the same learning outcome, where the cash flows budgeted here are discounted rather than merely scheduled; until it lands, the discounting bridge is core lesson C on the <a href="../accounting.html">module hub</a>.</li>`

**L05-D1c (dead lesson-06 link, Next action, line 450) — per review, "Next lesson" now points back to the module hub.**
- Old: `<p>Next lesson: <a href="lesson-06-investment-appraisal-npv-irr-payback.html">Investment appraisal: NPV, IRR and payback</a>. Previous lesson: …</p>`
- New: `<p>Next: lesson 6, investment appraisal (planned) — until it lands, return to the <a href="../accounting.html">module hub</a>, whose core lesson C carries the discounting bridge. Previous lesson: <a href="lesson-04-ratio-analysis-and-the-annual-report.html">Ratio analysis and the annual report</a>. The module hub also holds the checklist and problem sets; then <a href="../../../plan.html">return to your main plan</a>.</p>`

**L05-D2 (LO label, line 34).** Applied with L05-D1a above.

## Registry — `data/parts/module-y1-accounting.lessons.js`

Five entries appended to `EFDS.moduleData["y1-accounting"].lessons` (overview entry in
`module-y1-accounting.js` untouched). `officialTopics` per the review's verified mapping:

| Lesson id | estMinutes | officialTopics |
|---|---|---|
| `y1-accounting-l01` | 70 | `double-entry-bookkeeping` |
| `y1-accounting-l02` | 75 | `depreciation-accruals-prepayments`, `bad-debts-and-write-downs` |
| `y1-accounting-l03` | 90 | `constructing-the-balance-sheet`, `constructing-the-income-statement`, `statement-of-cash-flows` |
| `y1-accounting-l04` | 75 | `ratio-analysis`, `annual-report-analysis` |
| `y1-accounting-l05` | 75 | `cost-volume-profit-analysis`, `budgets-and-financial-planning` |

`discounted-cash-flow-decisions` remains hub-only (core lesson C), stated honestly in the
hub roster block. All entries: `type: "core"`, `difficulty: "introductory"`,
`required: [{ topic: "algebra", level: 2 }]` (the module's plan-topic gate),
`domains: ["finance"]`, minutes taken from each lesson's badge row.

## Post-edit verification

- Every changed region re-read after editing; bytes confirmed as recorded above.
- `grep 'href="lesson-06'` over the five lessons: zero matches remaining; no un-annotated
  "lesson 6" mention remains (all now say "planned").
- All five quiz JSON blocks html-unescaped and parsed with `python3` `json.loads`: all parse;
  5 questions each (25 total). No answer key, choices array, id or pattern touched — the only
  quiz edit was inside one explanation string (L02 Q4).
- New transposition figures verified by exhaustive digit-swap check (820↔280, 1,825↔1,285;
  both differences exactly 540).
- Brace/bracket balance check on the new `.lessons.js` (node unavailable in the environment);
  ids follow the `y1-accounting-lNN` convention and match each lesson's
  `data-readiness-lesson` / `data-lesson-complete` attributes.
- Link check over all `href` targets in the five lessons and the hub: no broken local links.

## Not applied / notes

- Nothing failed: every anchor in the review matched the current bytes and every fix was applied.
- Lesson 06 (investment appraisal, `discounted-cash-flow-decisions`) was NOT drafted or shipped —
  out of scope for this job. The review's de-linking option was applied instead, and the gap is
  disclosed on the hub. Recommend a follow-up drafting job for lesson 06.
- For the LO-labelling fix the review offered two options (relabel as paraphrase, or substitute
  the S3-published wording from `research-y1.md` §BUSI40005). The job specified the relabel
  option ("official-paraphrase, not Official"), which is what was applied; the S3-published
  wording is in `docs/repair/research-y1.md` lines 330–334 should a later pass prefer
  substitution.
