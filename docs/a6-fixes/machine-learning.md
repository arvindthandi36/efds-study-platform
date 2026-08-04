# A6 fixes applied — scope: machine-learning

All eight defects in the brief were applied. Every anchor was grepped before editing and
confirmed to occur exactly once. No generated file (`data/generated.js`, `data/assessments.js`)
was touched; `tools/build.py` was NOT run.

Files edited (4):

- `/Users/arvindthandi/efds-study-platform/content/year-2/machine-learning/lesson-01-learning-problem-bias-variance.html`
- `/Users/arvindthandi/efds-study-platform/content/year-2/machine-learning/lesson-03-classification-metrics.html`
- `/Users/arvindthandi/efds-study-platform/content/year-2/machine-learning/lesson-04-trees-forests-boosting.html`
- `/Users/arvindthandi/efds-study-platform/data/parts/assessments-y2-machine-learning-extra.js`

---

## A6-MACHIN-001 — applied (2 sites)

**File:** `content/year-2/machine-learning/lesson-04-trees-forests-boosting.html` (line 118 body, line 914 quiz explain)

### Site 1 — body prose, line 118 (single-backslash HTML form)

OLD:
```
Consider a node of 400 observations, 200 in each class, and a split producing children of \((300,100)\) and \((100,300)\). Misclassification: the parent errs on \(200/400=0.5\); each child errs on \(100/400\) of the whole, total \(0.5\) — no improvement recorded, yet the split is plainly informative. Gini: the parent is \(2(0.5)(0.5)=0.5\), each child is \(2(0.75)(0.25)=0.375\), weighted \(0.375\), a decrease of \(0.125\).
```

NEW:
```
Consider a node of 800 observations, 600 in class 1 and 200 in class 0, and a split producing children of \((350,50)\) and \((250,150)\). Misclassification: the parent errs on \(200/800=0.25\); the children err on \(50\) and \(150\) of the 800, total \(0.25\) — no improvement recorded, yet the split is plainly informative. Gini: the parent is \(2(0.75)(0.25)=0.375\), the children are \(2(0.875)(0.125)=0.21875\) and \(2(0.625)(0.375)=0.46875\), weighted \(0.34375\), a decrease of \(0.03125\).
```

### Site 2 — quiz Q2 `explain`, line 914 (double-backslash JS-string form)

OLD:
```
Take a node of 400 with 200 in each class, split into children of (300,100) and (100,300). Misclassification: parent 0.5, children contribute \\(100/400+100/400=0.5\\) — no recorded improvement, although the split is plainly informative. Gini: parent \\(2(0.5)(0.5)=0.5\\), each child \\(2(0.75)(0.25)=0.375\\), weighted 0.375, a decrease of 0.125.
```

NEW:
```
Take a node of 800 with 600 in class 1 and 200 in class 0, split into children of (350,50) and (250,150). Misclassification: parent 0.25, children contribute \\(50/800+150/800=0.25\\) — no recorded improvement, although the split is plainly informative. Gini: parent \\(2(0.75)(0.25)=0.375\\), children \\(2(0.875)(0.125)=0.21875\\) and \\(2(0.625)(0.375)=0.46875\\), weighted 0.34375, a decrease of 0.03125.
```

**Verification:** both lines re-read after editing and match byte-for-byte. Backslash conventions
preserved (`\(`…`\)` on line 118, `\\(`…`\\)` on line 914). The em/en dashes and the U+2014 in
"— no improvement recorded" are untouched. Arithmetic re-checked: parent E = 200/800 = 0.25;
children err 50 + 150 = 200, weighted E = 200/800 = 0.25 (zero gain, majority class 1 preserved in
both children, matching the preceding sentence). Gini: parent 2(0.75)(0.25) = 0.375; left
p = 350/400 = 0.875 → 0.21875; right p = 250/400 = 0.625 → 0.46875; weighted
0.5(0.21875) + 0.5(0.46875) = 0.34375; decrease 0.03125. Quiz `answer: 2` and the `choices` array
were NOT touched; the question stem carries no numbers and needed none.

---

## A6-MACHIN-002 — applied

**File:** `content/year-2/machine-learning/lesson-04-trees-forests-boosting.html` (line 824, practice question 5(d))

OLD: `\(\text{SSE}(F_1)=14.5\)`
NEW: `\(\text{SSE}(F_1)=2.5\)`

**Verification:** line 824 re-read; now reads `…with \(\nu=1\) would give \(\text{SSE}(F_1)=2.5\), and say which…`.
A file-wide `grep -n "14\.5"` after the edit returns zero hits, so no stale copy remains. The question
now agrees with the lesson's own Solution 5(d).

---

## A6-MACHIN-003 — applied (6 sub-edits)

**File:** `data/parts/assessments-y2-machine-learning-extra.js`

All six anchors were counted before editing and each occurred exactly once.

1. Line 44 (timed-2 Q1(c) question stem)
   OLD: `carries an expected in-sample optimism of \\(p\\sigma^{2}/n\\)`
   NEW: `carries an expected in-sample optimism of \\(2p\\sigma^{2}/n\\)`

2. Line 51 (mark scheme)
   OLD: `(c) M1 \\(p\\sigma^{2}/n=8(0.25)/40=0.05\\); A1 training error understates test error by about 0.05 in these units`
   NEW: `(c) M1 \\(2p\\sigma^{2}/n=2(8)(0.25)/40=0.10\\); A1 training error understates test error by about 0.10 in these units`

3. Line 64 (model solution (c))
   OLD: `\\(p\\sigma^{2}/n=8\\times0.25/40=2/40=0.05\\). Operationally: even if the model is correctly specified, its training mean squared error is expected to sit about 0.05 below its test error`
   NEW: `\\(2p\\sigma^{2}/n=2\\times8\\times0.25/40=4/40=0.10\\). Operationally: even if the model is correctly specified, its training mean squared error is expected to sit about 0.10 below its test error`

4a. Line 146 (exam Q3 stem)
   OLD: `Using the optimism \\(p\\sigma^{2}/n\\), compute how far training mean squared error is expected to sit below test error.`
   NEW: `Using the optimism \\(2p\\sigma^{2}/n\\), compute how far training mean squared error is expected to sit below test error.`

4b. Line 147 (exam Q3 answer)
   OLD: `        answer: 0.4, tolerance: 0.001,`
   NEW: `        answer: 0.8, tolerance: 0.001,`

5. Line 149 (exam Q3 explain)
   OLD: `\\(p\\sigma^{2}/n=25\\times4/250=100/250=0.4\\). The reading is that fitting 25 parameters buys an expected 0.4 of apparent accuracy`
   NEW: `\\(2p\\sigma^{2}/n=2\\times25\\times4/250=200/250=0.8\\). The reading is that fitting 25 parameters buys an expected 0.8 of apparent accuracy`

6. Line 149 (consequential distractor)
   OLD: `rather than multiplying gives 0.00064`
   NEW: `rather than multiplying gives 0.00128`

**Verification:** all six regions re-read from disk and confirmed. The `answer: 0.4,` anchor was unique
in the file, so no other numeric item was affected; the item is `type: "numeric"` with no `choices`
array, so no distractor-list surgery was needed and `tolerance: 0.001` is untouched. Arithmetic:
2(8)(0.25)/40 = 4/40 = 0.10 and 2(25)(4)/250 = 200/250 = 0.8; distractor 2σ²/(pn) = 8/(25·250) = 0.00128.
Mark values are unchanged — part (c) remains `[2]` and the 2+3+2+1 = 8 split is intact.

---

## A6-MACHIN-004 — applied (preferred variant)

**File:** `content/year-2/machine-learning/lesson-03-classification-metrics.html` (line 296)

The brief's PREFERRED one-token edit was applied (not the fallback), because it makes both quoted
figures exact rather than approximate.

OLD: `A screening rule with 90% sensitivity and 95% specificity`
NEW: `A screening rule with 95% sensitivity and 95% specificity`

**Verification:** line 296 re-read; sentence now reads "A screening rule with 95% sensitivity and 95%
specificity has a precision of 0.5 at a 5% prevalence but 0.087 at a 0.5% prevalence." Both figures are
now exact under the stated premises: PPV(0.95, 0.95, 0.05) = 1/2 = 0.5 exactly, and
PPV(0.95, 0.95, 0.005) = 19/218 = 0.087156 → 0.087. The `0.5` and `0.087` tokens were deliberately
left untouched, as the preferred variant requires.

---

## A6-MACHIN-005 — applied

**File:** `content/year-2/machine-learning/lesson-01-learning-problem-bias-variance.html` (line 308)

OLD: `The best model is more than nineteen times better than the most flexible one.`
NEW: `The best model is more than eighteen times better than the most flexible one.`

**Verification:** line 308 re-read; the surrounding table figures (0.3641, 6.7671) and the
`&mdash;` entities on the same line are untouched. Ratio 6.7671/0.3641 = 18.586 > 18.

---

## A6-MACHIN-006 — applied

**File:** `data/parts/assessments-y2-machine-learning-extra.js` (line 53, timed-2 Q3 mark scheme, part (d))

OLD: `=500/5000=0.1\\); M1 at \\(t=0.5\\)`
NEW: `=500/5000=0.1\\); at \\(t=0.5\\)`

**Verification:** line 53 re-read; part (d) now carries M1 + A1 against its printed `[2]`. Re-counted
one-mark tags across all five mark-scheme items of `ps-y2-machine-learning-timed-2`: 8, 8, 8, 8, 8
(was 8, 8, 9, 8, 8), matching `marks: 40`, the "(8)" per-item labels, the "(8 marks)" headers and the
printed `[2]/[3]/[2]/[1]`-style splits. Only the tag was removed — the substantive text
("at \(t=0.5\): TP 3, FP 2, FN 1, cost £5,500") is unchanged.

---

## A6-MACHIN-007 — applied

**File:** `content/year-2/machine-learning/lesson-04-trees-forests-boosting.html` (line 833, Solution 1(b) Split B)

OLD: `=0.375000+0.168709=0.543564`
NEW: `=0.375000+0.168564=0.543564`

**Verification:** line 833 re-read; the addends now sum to the printed total
(0.375000 + 0.168564 = 0.543564). −0.875·log2(0.875) = 0.1685644 → 0.168564 at 6 dp. The
downstream figures (H_R = 0.954434, weighted entropy 0.748999, info gain 0.205435) were not touched
and remain consistent. `grep "0\.168709"` on the file now returns zero hits.

---

## A6-MACHIN-008 — applied

**File:** `content/year-2/machine-learning/lesson-01-learning-problem-bias-variance.html` (line 348)

OLD: `the farthest of the 500 points is 451 times as far as the nearest`
NEW: `the farthest of the 500 points is 452 times as far as the nearest`

**Verification:** line 348 re-read; the companion "1.35 times as far" clause is unchanged, so both
clauses now use the same far/near convention (column + 1). The table's own column value 451.1786 at
line 341 was NOT touched — it is correct as an excess ratio.

---

## Structural sanity checks

- `data/parts/assessments-y2-machine-learning-extra.js`: still 223 lines (unchanged); parsed with
  JavaScriptCore via `new Function(source)` → **SYNTAX_OK**. No new quotes or backslashes were
  introduced; every edited fragment sits inside an existing JS string literal and preserves the
  double-backslash (`\\(`) form.
- HTML line counts unchanged: lesson-01 590, lesson-03 950, lesson-04 987. All HTML edits were
  intra-line.
- `data/generated.js` and `data/assessments.js` were NOT opened or modified. `tools/build.py` was
  NOT run (left to the orchestrator).

---

## OBSERVATIONS (noticed, deliberately NOT fixed)

1. **lesson-01, line 38 vs line 308 — rounding inconsistency for the same comparison.**
   Line 38 still reads "a test error nineteen times worse than the best", while line 308 now reads
   "more than eighteen times better". Both are defensible (18.586 rounds to 19; 18.586 > 18), but the
   same quantity is now stated two ways in one lesson. The brief and the auditor explicitly scoped the
   fix to line 308 and explicitly left line 38 alone, so no change was made. A future cosmetic pass
   might harmonise them to "nearly nineteen times".

2. **lesson-03, line 296 — the fallback figures are now redundant.**
   With the premise corrected to 95/95 the quoted `0.5` is exact rather than a 1-s.f. rounding of
   0.4865, which is the intended outcome of the preferred variant. No further action; recorded only so
   a later reviewer does not re-open the item thinking the `0.5` was overlooked.

3. **Platform-wide over-tagged mark schemes (out of scope).**
   The auditor's note for A6-MACHIN-006 lists roughly a dozen other assessment items whose one-mark
   tag counts exceed their stated totals (examples cited: `ps-fc-optimisation-timed-2` Q3 8→9,
   `ps-statistics-2` Q2 6→7, `ps-y3-advanced-macroeconomics` Q5 8→9). These are outside the
   machine-learning scope and were not touched.
