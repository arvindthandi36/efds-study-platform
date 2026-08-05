# Stage B — fixes applied, scope 12

Applied 2026-08-05. Six defects, seven string edits, two files. No other files touched.
`tools/build.py` NOT run (orchestrator runs it once at the end). `data/generated.js` and
`data/assessments.js` untouched — neither is derived from the content HTML edited here
(build.py only concatenates `data/parts/*` into `data/*.js`).

---

## B-y3h-5-001 — forward-rate quiz tolerance accepts the trap answer

**File:** `/Users/arvindthandi/efds-study-platform/content/year-3/investment-and-portfolio-management.html`
**Location:** line 276, confidence-check quiz JSON, question 3 (`pattern: compounding-convention`)
**Edits:** 1

- old: `            "answer": 6.01, "tolerance": 0.01,`
- new: `            "answer": 6.01, "tolerance": 0.005,`

**Anchor check (pre-edit):** the full anchor `"answer": 6.01, "tolerance": 0.01,` occurred exactly
once (`grep -c -F` = 1). Note the bare substring `tolerance": 0.01,` occurs a second time at
line 262 (question 1, `"answer": 0.6`) — that question is out of scope and was NOT touched;
`grep -n -F 'tolerance": 0.01,'` after the edit returns only line 262, as expected.

**Post-edit verification:**
- Line 276 now reads `"answer": 6.01, "tolerance": 0.005,`.
- The `<script type="application/json">` block re-parses with `json.loads` (1 block, keys
  `id`, `title`, `questions`). Numeric questions now read: idx 0 → 0.6 / 0.01 / algebra-slip,
  idx 2 → 6.01 / **0.005** / compounding-convention, idx 3 → 0.667 / 0.005 / algebra-slip.
- Grading band re-checked against `js/quiz.js` (`Math.abs(val - q.answer) <= tol`):
  `abs(6.00 - 6.01) = 0.00999…` > 0.005 → trap answer now graded wrong and the
  `compounding-convention` pattern is logged; `abs(6.0096 - 6.01) = 0.000385` ≤ 0.005 → the
  exact value still passes.
- `answer` value, `pattern`, `choices`/`patterns` arrays: unchanged.

---

## B-y3h-5-002 — immunisation condition stated without the value-matching hypothesis

**File:** `/Users/arvindthandi/efds-study-platform/content/year-3/investment-and-portfolio-management.html`
**Edits:** 3 (all three applied)

**Edit 1 — line 146, core lesson 2 definition box**

- old: `is immunised by choosing asset weights with \(\sum_i w_i D_i = D_L\).`
- new: `is immunised by holding assets whose present value equals the liability's, with weights satisfying \(\sum_i w_i D_i = D_L\).`

**Edit 2 — line 234, formula summary table row**

- old: `<td>Immunisation condition</td><td>\(\sum_i w_i D_i = D_L\)</td>`
- new: `<td>Immunisation condition</td><td>match PV and \(\sum_i w_i D_i = D_L\)</td>`

**Edit 3 — line 217, key definitions**

- old: `matching asset to liability duration hedges first-order parallel-shift rate risk`
- new: `matching asset to liability present value and duration hedges first-order parallel-shift rate risk`

**Anchor check (pre-edit):** each of the three anchors occurred exactly once. The bare formula
`\(\sum_i w_i D_i = D_L\)` occurs twice in the file, which is why edits 1 and 2 carry
surrounding context; both context-bearing anchors were unique.

**Post-edit verification:** all three lines re-read from disk.
- 146: `… so a liability of duration \(D_L\) is immunised by holding assets whose present value equals the liability's, with weights satisfying \(\sum_i w_i D_i = D_L\).`
- 217: `<p><strong>Duration / immunisation:</strong> PV-weighted average cash-flow arrival time; matching asset to liability present value and duration hedges first-order parallel-shift rate risk.</p>`
- 234: `<tr><td>Immunisation condition</td><td>match PV and \(\sum_i w_i D_i = D_L\)</td><td>parallel shifts, first order; rebalance as time passes</td></tr>`
- Single-backslash `\(` … `\)` KaTeX form (HTML context) preserved throughout; the third table
  cell, the row order and the table structure are unchanged.

---

## B-y3h-5-003 — roster row 5 attaches the subadditivity violation to the wrong measure

**File:** `/Users/arvindthandi/efds-study-platform/content/year-3/investment-and-portfolio-management.html`
**Location:** line 47, lesson roster, row 5 focus cell
**Edits:** 1

- old: `expected shortfall with a worked subadditivity violation, fat tails`
- new: `expected shortfall with a worked subadditivity violation showing why VaR is not coherent, fat tails`

(The anchor was extended by `, fat tails` only to keep the replacement unambiguous; the brief's
old/new substring is contained verbatim within it.)

**Anchor check (pre-edit):** `expected shortfall with a worked subadditivity violation` occurred
exactly once.

**Post-edit verification:** `grep -c -F 'expected shortfall with a worked subadditivity violation
showing why VaR is not coherent, fat tails'` = 1. The row's `<a href="…lesson-05-fixed-income-risk-var-attribution.html">`,
the lesson title, the `Application` / `70` cells and the `data-lesson-state="y3-investment-and-portfolio-management-l05"`
id are byte-identical; roster ordering unchanged.

---

## B-y3h-5-004 — volatility-annualisation error misstated as a factor of four

**File:** `/Users/arvindthandi/efds-study-platform/content/year-3/investment-and-portfolio-management.html`
**Location:** line 246, Common mistakes, "Annualising volatility linearly" bullet
**Edits:** 1

- old: `makes strategies look four times better or worse than they are`
- new: `makes strategies look \(\sqrt{12} \approx 3.5\) times better or worse than they are`

**Anchor check (pre-edit):** occurred exactly once.

**Post-edit verification:** line 246 now reads
`<li><strong>Annualising volatility linearly</strong> (<em>units-scaling</em>): multiply monthly volatility by \(\sqrt{12}\), not 12; the error propagates straight into Sharpe ratios and makes strategies look \(\sqrt{12} \approx 3.5\) times better or worse than they are.</li>`
Single-backslash `\(`/`\)` form matches the pre-existing `\(\sqrt{12}\)` earlier in the same
bullet (HTML context, not a JS string). The `<em>units-scaling</em>` pattern id is untouched.
Ratio re-checked: 12/√12 = √12 = 3.4641…, so "≈ 3.5" is correct at 1 d.p.

---

## B-y3h-6-001 — two-percentage-point sensitivity described as one point (two places)

**File:** `/Users/arvindthandi/efds-study-platform/content/year-3/mergers-acquisitions-and-private-equity.html`
**Edits:** 2 (both applied; the brief's alternative fix — re-basing the illustration to g = 3%,
£100m, +20% — was NOT taken, since it would change displayed numbers)

**Edit 1 — line 116, core lesson 1 Solution 1**

- old: `a 50% jump from one percentage point`
- new: `a 50% jump from two percentage points`

**Edit 2 — line 222, Common mistakes, third bullet**

- old: `a one-point change in \(g\) moved the answer 50% in the worked example`
- new: `a two-point change in \(g\) moved the answer 50% in the worked example`

**Anchor check (pre-edit):** each occurred exactly once.

**Post-edit verification:** both lines re-read from disk. Line 116 retains
`\(5/0.04 = £125\text{m}\)` and the em dash before "raising"; line 222 retains
`<em>conditions-ignored</em>`, `\(g \to r\)` and `\(g \ge r\)`. £ signs and single-backslash
KaTeX preserved. Displayed figures (£125m, 50%) deliberately unchanged — only the count of
percentage points was wrong. `grep -c -F` for both old strings now returns 0.

---

## B-y3h-6-002 — unlevered IRR called an upper bound when it is a lower bound

**File:** `/Users/arvindthandi/efds-study-platform/content/year-3/mergers-acquisitions-and-private-equity.html`
**Location:** line 169, core lesson 3, Step 4 (leverage counterfactual)
**Edits:** 1

- old: `24.6% versus at most about 12.5% annually`
- new: `24.6% versus at least about 12.5% annually`

**Anchor check (pre-edit):** occurred exactly once.

**Post-edit verification:** line 169 now reads `… Identical company, identical operational
outcome — 24.6% versus at least about 12.5% annually, the gap manufactured purely by capital
structure. …`. The sentence is now consistent with its own parenthetical ("ignoring its earlier
timing, which would only help the unlevered case"). Per the brief, the optional added clause
about the £40m being post-interest cash flow was NOT added, and line 225 was left unchanged
(it asserts no bound). £ signs and `\(140 + 40 = £180\text{m}\)` untouched.

---

## Post-edit file-level checks

- Both files: the sole `<script type="application/json">` block in each re-parses cleanly under
  `json.loads` after all edits.
- No `.js` file was edited in this scope, so no quote/brace balance check was required there.
- Element ids, `href`s, file names, quiz `answer` indices, `choices` lengths, `patterns` lengths
  and navigation structure are unchanged everywhere. The only value-level change permitted and
  made is the `tolerance` widening→narrowing in B-y3h-5-001, which the brief names as the defect.
- En dashes (U+2013), em dashes (U+2014), `£` and `&lt;` escapes were preserved; no replacement
  string introduced or removed one.

---

## OBSERVATIONS (noticed, not fixed)

1. **Immunisation formula-sheet row still omits the convexity condition.**
   `content/year-3/investment-and-portfolio-management.html` line 234's caveat column reads
   "parallel shifts, first order; rebalance as time passes". After B-y3h-5-002 the row states PV
   matching and duration matching, but full Redington immunisation also needs asset convexity ≥
   liability convexity. The page does state that in Step 4 (line 153), so the sheet is not wrong
   in isolation — but a learner revising from the sheet alone gets two of the three conditions.
   Out of scope for this brief; recorded only.

2. **Quiz question 1 tolerance is tighter than the stated precision.**
   Same file, line 262: `"answer": 0.6, "tolerance": 0.01` for a question that asks for 1 d.p.
   The half-unit-of-last-digit band would be 0.05. This is conservative rather than wrong (the
   exact answer 0.6 passes, and 0.61/0.59 would be rounding errors at the requested precision),
   and it is the neighbouring question that the brief flagged — noted for completeness only,
   no edit made.

3. **Brief text truncation (not a codebase issue).** The second reviewer's notes for
   B-y3h-5-001, B-y3h-5-002, B-y3h-5-003 and B-y3h-6-002 are cut off mid-sentence in
   `fixspecs/scope-12.md`. In every case the EXACT EDIT TO APPLY block was complete, so no edit
   was blocked by it.
