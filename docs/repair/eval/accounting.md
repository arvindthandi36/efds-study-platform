# Evaluation report — scope: accounting (Job G2 follow-up, recovery draft)

Evaluator: read-only recovery evaluation, 2026-08-07.
Draft source: `/private/tmp/claude-501/-Users-arvindthandi/d6d45c67-d212-406a-8d4b-a87204feab0f/scratchpad/recovery-snapshot/`
Repo (main, read-only): `/Users/arvindthandi/efds-study-platform`

## Files in scope

| File | Change | Verdict |
|---|---|---|
| `content/year-1/accounting/lesson-06-investment-appraisal-npv-irr-payback.html` | NEW, 348 lines | **LAND_WITH_FIXES** (4 named fixes) |
| `content/year-1/accounting.html` | 3 lines (roster count, new roster row, hub note) | **LAND** (must land atomically with lesson 06) |
| `data/parts/module-y1-accounting.lessons.js` | +18 (header note + l06 entry) | **LAND** (one optional comment nit) |
| `content/year-1/accounting/lesson-03-trial-balance-to-three-statements.html` | 1 line | **LAND** (link-only, exact) |
| `content/year-1/accounting/lesson-05-cost-volume-profit-and-budgeting.html` | 3 lines | **LAND** (link-only, exact) |

---

## 1. COMPLETENESS — PASS

- All four HTML drafts parse with a python `html.parser` balance check: **zero tag
  errors, zero unclosed tags, every file ends `</html>`**, no mid-sentence truncation.
- Every `<script type="application/json">` quiz block parses: l06 check (6 questions),
  hub quiz (5, unchanged), l03 check (5, unchanged), l05 check (5, unchanged).
- `module-y1-accounting.lessons.js` (no node available): bracket/paren/brace balance OK,
  quote parity OK, 6 `lessons.push` (5 on main), **all five existing entries present
  verbatim**, file ends cleanly.
- Three-way consistency: lesson file exists in draft; registry entry id
  `y1-accounting-l06`, url `content/year-1/accounting/lesson-06-investment-appraisal-npv-irr-payback.html`,
  title `Investment appraisal: NPV, IRR and payback`, `estMinutes: 80` — hub roster row
  matches link, title, "80 min", and `data-lesson-state="y1-accounting-l06"`.
- No phantom-content claims: hub says "Six full lessons" (l01–l06 all exist after
  landing); hub note and lessons.js summary each list only sections that are actually
  in the lesson (checked item by item: uneven-flow NPV ✓, annuity shortcut ✓,
  interpolation + convexity bias ✓, two-IRR quadratic ✓, payback + discounted ✓,
  comparison table ✓, ranking conflict + incremental project ✓).
- Hub diff verified independently against main: exactly the 3 changes, nothing else.
- Lesson-03 draft differs from main by exactly 1 replaced line; lesson-05 by exactly
  3 replaced lines. All four replaced lines are precisely the four "planned"
  de-linkings recorded in `docs/repair/integrate-INT-ACC.md` (L03-D1, L05-D1a/b/c),
  restored to the original INT-ACC link text **while retaining the separately-applied
  paraphrase-label fix** on l05 line 34. They are exactly link updates and consistent.
- Structure parity: draft l06's 18 `<h2>` sections match lesson-05's section skeleton
  exactly; `<head>` (minus title/description) and the 19-script include list are
  byte-identical to lesson-05; body attributes follow convention.

## 2. CURRICULUM MAPPING — PASS

- The lesson quotes the sixth published bullet verbatim: "Long-term business investment
  decisions, in the form of discounted cash flow techniques." — exact match against
  `docs/repair/research-y1.md` (BUSI40005, Module Content, S3 p.35), including the full
  stop. The hub note quotes the same words (drops only the terminal full stop — nit,
  not flagged).
- Learning-outcome sentence is explicitly labelled "platform paraphrase of the published
  outcome" and is identical to the paraphrase in `data/curriculum-research.json`
  (record LO4) and to lesson-05's usage. The genuinely published LO4 ("Discuss the
  application of different cost analysis techniques and discounting…") is not
  misquoted anywhere.
- `officialTopics: ["discounted-cash-flow-decisions"]` matches the record slug.
- No overstatement: payback is explicitly framed as a non-DCF comparison method ("the
  module's published bullet asks for the discounted ones"); nothing claims Imperial
  syllabus status for enrichment.
- House labels present in all three required places: page badge
  ("Authored: August 2026 repair batch (G2)") + provenance box ("authored in the
  August 2026 repair batch (G2) and is pending independent verification"), hub roster
  row, lessons.js summary. Note: the page reuses the series' `status-reviewed` badge
  class for the "Official EFDS topic" chip (visual style of the classification chip in
  lessons 01–05, not a review-state claim) — accepted as series-consistent.
- Pre-existing repo inconsistency noted, not the draft's fault: `officialProvenance`
  says `handbookLocation: "S3 p.34"` while research-y1.md and the existing lessons.js
  header say p.35. Draft follows p.35, consistent with both existing citations.

## 3. CORRECTNESS — 118 numeric claims recomputed from first principles

Script: `scratchpad/work/verify_numbers.py`. All discount factors (10%, 12%, 8% ×4
years), all PVs, totals, NPVs, both quarry roots via quadratic (discriminant 100,
√=10, x=240/264 and 220/264 → 10%/20%), the full 6-point NPV profile, both paybacks,
the ranking-conflict figures, all five practice solutions (incl. S5 quadratic:
discriminant 1,000,000, roots 10%/15%, NPV(12%)=+9.57), and all quiz numerics were
recomputed. Bisection IRRs verified: Ferrow 10.7648%, van 11.6488% (→11.65%),
S2 9.1503% (→9.15%).

**Runnable code block:** extracted verbatim, run under python3 — output matches the
`expected-output` block **character-for-character** (only difference: trailing
newline). The @10%/@20% quarry rows print "0.00" (not "-0.00") as claimed.

**Result: 118 checked / 1 wrong, plus 2 conceptual-wording errors and 4 rounding nits.**

Genuinely wrong figure:
- **WE1 Step 3 interpolation display**: `2%×0.3906` — the fraction
  825.76/(825.76+1,288.69) = 0.39053 → **0.3905**, not 0.3906. (Final 10.78% is
  unaffected: 10% + 2%×0.39053 = 10.781%.)

Conceptual-wording errors (numbers right, geometry stated backwards, twice):
- **Formal treatment box**: "the chord lies **below** the curve and the interpolated
  IRR slightly overstates the truth". For a convex NPV curve the chord lies **above**
  the curve (verified numerically: at r=11%, curve −249.59 < chord −231.47); only a
  chord above the curve pushes the zero-crossing right and produces the (correct)
  overstatement claim.
- **Solution 2(c)** repeats it: "the straight chord between the two evaluated points
  lies **below** the curve, so the chord crosses zero to the right of the curve's own
  crossing" — internally contradictory as written; "above" makes the stated
  conclusion follow.

Rounding-presentation nits (not graded as errors; each internally consistent as
printed):
- S1: PV £85,572.32 / NPV £5,572.32 follow the question's own instruction to use the
  6-d.p. annuity factor (22,000×3.889651); full precision gives 85,572.33/5,572.33.
- S3: B total 27,963.93 is the correct sum of the three printed 2-d.p. PVs; full
  precision rounds to 27,963.94. The prose "creates £7,964" is exact-correct.
- S5: intermediate 25,300/1.2544 printed 20,169.00; exact 20,169.0051 → 20,169.01.
  The final NPV +£9.57 matches full precision either way.
- S1(c): cushion described as "about 2.7 percentage points"; exact 11.6488−9 =
  2.65 pp ("about 2.6" would be tighter).

## 4. BLIND QUIZ SOLVES — 6 attempted, 5 agree, 1 DISAGREE (real defect)

Protocol caveat: the lesson file had already been read in full (including keys) during
the completeness pass before solving, so the solves are independent *computations*
rather than strictly blind reads. Every answer below was derived by python3 or
first-principles reasoning before re-comparison with the stored key.

| Q | Type | My solve | Stored key | Agree? |
|---|---|---|---|---|
| 1 | numeric | −5000+2000×2.486852 = **−26.30** | −26.30, tol 1 | YES |
| 2 | mc | see below | index 2 | **NO — defective stem** |
| 3 | numeric | cum. 15k/35k/60k → **3.0 y** | 3.0, tol 0.01 | YES |
| 4 | mc | choose Q by NPV, incremental logic → index 1 | 1 | YES |
| 5 | numeric | 9,200/8,000−1 = **15%** | 15, tol 0.1 | YES |
| 6 | mc | discounted payback ≥ undiscounted (DFs<1) → index 3 | 3 | YES |

**Q2 defect.** Stem flows (−£40,000, +£90,000, −£52,000). Quadratic in x=(1+r)⁻¹:
52x²−90x+40 = 0 (thousands) has discriminant 90²−4·52·40 = 8100−8320 = **−220 < 0**:
**this project has NO real IRR** — NPV peaks at −£1,057.69 and never crosses zero
(verified numerically). So distractor (b), "It has no IRR, because NPV never crosses
zero", is a *factually true* statement of this exact project, while the keyed answer
(c), "It may have two IRRs…", asserts a possibility the given numbers exclude. A
student who actually solves is steered to (b) and marked wrong. Must be fixed before
landing (fix 4 below).

Format checks: all three `mc` questions have `patterns.length == choices.length` (4=4),
`null` exactly at the keyed index, in-range answers; all pattern slugs
(`compounding-convention`, `conditions-ignored`, `notation-misread`,
`causal-misinterpretation`, `sign-error`, `algebra-slip`) exist in
`data/mistake-patterns.js`; numeric questions carry `tolerance`. MC answer indices
2, 1, 3 — varied, per brief. Engine conventions (`js/quiz.js`) satisfied.

## 5. LINKS + IDS — PASS

- Every internal href/src in the lesson resolves against main today (hub, lessons 03/05,
  plan.html, sources.html, big-issues, year-2 corporate-finance hub, all 13 data/ and
  6 js/ scripts, css, favicon). External: KaTeX CDN, same as lessons 01–05.
- Links *to* lesson 06 (hub roster row, l03 related, l05 provenance/related/next,
  lessons.js url) resolve only once the new lesson file lands — all targets are inside
  this same draft set; the five files must land atomically.
- IDs: `y1-accounting-l06`, `y1-accounting-l06-check`, and the new file path collide
  with nothing in `docs/id-baseline.json` (checked `lessonIds`, `quizIds`, `files`) and
  appear nowhere on current main. Naming follows the l01–l05 / `-check` convention
  exactly.

## 6. BRIEF CONFORMANCE

Delivered (all six brief items):
1. Lesson authored on the l01–l05 pattern (structure verified section-by-section) ✓
2. NPV ✓; IRR incl. a genuine multiple-IRR failure case solved exactly ✓; payback incl.
   discounted payback ✓; appraisal-method comparison table + ranking conflict ✓
3. Figures verified (see §3 — 1 display slip + 2 geometry wordings to fix) ✓
4. 6-question quiz, varied indices ✓ (one defective stem to fix)
5. Registered in `module-y1-accounting.lessons.js` with `officialTopics` ✓
6. Hub roster row added; hub "hub-only" note replaced ✓ (+ the four stale "planned"
   references in lessons 03/05 cleaned up — beyond brief, correct)

Left undone (required at/after landing):
- **Central build not run** (matches INT-ACC convention "tools/build.py not run
  (central build)"): `data/generated.js` still lacks `y1-accounting-l06`, and
  `tools/check.py` will FAIL on the new page (`data-lesson-complete` /
  `data-readiness-lesson` id not in generated.js) until `python3 tools/build.py` runs.
- **Coverage not updated**: `docs/coverage-overrides.json` entry
  `y1-accounting/discounted-cash-flow-decisions` (status `substantively_taught` on
  hub-only evidence) takes priority over the new `officialTopics` declaration in
  `tools/gen_coverage.py`, so `data/coverage.js` would keep telling the hub-only story.
  Update the override (proposal below) and re-run `gen_coverage.py`.
- **No integration/record document**: the author's session died before any report; no
  `docs/repair/` record of G2-accounting exists (house pattern: `integrate-INT-*.md`).
- `docs/id-baseline.json` refresh, if the batch process refreshes it at landing.
- Optional: lessons.js header lines 8–10 still say the slug "is served compactly by
  core lesson C … until a dedicated lesson 06 lands" (present tense) directly above
  the new G2 note; harmless as a dated log, could be retensed.

## Named fixes (for LAND_WITH_FIXES on the lesson file)

1. **WE1 Step 3, display line** —
   old: `=10\%+2\%\times0.3906=10.78\%.`
   new: `=10\%+2\%\times0.3905=10.78\%.`
2. **Formal treatment box, interpolation paragraph** —
   old: `the chord lies below the curve and the interpolated IRR slightly <em>overstates</em> the truth`
   new: `the chord lies above the curve and the interpolated IRR slightly <em>overstates</em> the truth`
3. **Solution 2(c)** —
   old: `the straight chord between the two evaluated points lies below the curve, so the chord crosses zero to the right of the curve's own crossing`
   new: `the straight chord between the two evaluated points lies above the curve, so the chord crosses zero to the right of the curve's own crossing`
4. **Quiz Q2 stem (JSON)** —
   old: `A project's cash flows are −£40,000 now, then +£90,000 in year 1, then −£52,000 in year 2 (a clean-up obligation).`
   new: `A project's cash flows are −£40,000 now, then +£90,000 in year 1, then −£50,400 in year 2 (a clean-up obligation).`
   Verification of the fix: 50.4x²−90x+40=0 → discriminant 8100−8064=36, √=6,
   x=96/100.8=0.952381 (r=5%) and x=84/100.8=0.833333 (r=20%) — the project then
   really has two IRRs, distractor (b) becomes false, keyed (c) is unambiguously
   correct, and the explain text needs no change.

Optional (non-blocking) nits: S1 85,572.32→85,572.33 / 5,572.32→5,572.33 *if* the
"6 d.p. factor" instruction is also dropped (as printed it is internally consistent —
recommend leaving); S3 27,963.93 sum-of-rounded (leave, or add "(exact: 27,963.94)");
S5 20,169.00→20,169.01 with a note that the final 9.57 matches full precision;
S1(c) "about 2.7"→"about 2.6 percentage points"; lessons.js header retense.

## Proposed coverage override (post-landing)

```json
"y1-accounting/discounted-cash-flow-decisions": {
  "status": "substantively_taught",
  "lessons": ["y1-accounting-l06"],
  "hubEvidence": "(retained as secondary: Lesson C part 3 compact discounting bridge; qbank perpetuity item; PS Q6(d).)",
  "note": "Lesson 06 (repair batch G2, August 2026) serves the bullet in full: NPV, IRR incl. the multiple-IRR failure case, payback and discounted payback, method comparison. Figures and quiz keys machine-verified in the accounting-scope recovery evaluation (7 Aug 2026) subject to its four named fixes; page remains labelled pending independent verification."
}
```

## Verdict summary

The draft is substantially correct, honestly labelled, and delivers the whole brief.
118 recomputed figures produced exactly one wrong printed digit (0.3906→0.3905), the
worked examples and code output are exact, and the multiple-IRR case is genuinely and
correctly worked. Two real defects block LAND-as-is: the twice-stated inverted
chord/curve geometry, and quiz Q2, whose stem numbers accidentally define a project
with *no* real IRR, making a distractor true. With the four named fixes applied, land
the five files atomically, then run the central build (`tools/build.py`,
`tools/check.py`), update the coverage override, re-run `tools/gen_coverage.py`, and
write the missing G2 integration record.
