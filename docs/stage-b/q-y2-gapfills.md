# Stage B — Independent answer-key re-solve: Year-2 gap-fill pages

Scope (2 pages, 2 quiz blocks, 10 questions):

- `content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-out.html` — quiz `y2-econometrics-1-l09-check` (5 Q)
- `content/year-2/corporate-finance/lesson-09-payout-capital-structure.html` — quiz `y2-cf-l09-check` (5 Q)

Method: each stem, `choices`, `tolerance` and units were extracted to a stems-only view with
`answer` / `explain` / `patterns` suppressed. Every question was solved from the stem alone
(numerics via `python3` / `numpy`), and only then compared with the stored key. Structural
checks on `patterns` / `pattern` ids were run against `data/mistake-patterns.js`, and the
grading semantics were confirmed against `js/quiz.js` (numeric grading is an **absolute**
tolerance: `Math.abs(val - q.answer) <= tol`, line 118; MC pattern lookup is
`q.patterns[given]`, line 124; numeric pattern lookup is the singular `q.pattern`, line 119).

READ-ONLY pass. No content file was modified; `tools/build.py` was not run.

---

## Page 1 — `lesson-09-matrix-ols-partialling-out.html`

Quiz id `y2-econometrics-1-l09-check`, "Confidence check: matrix OLS and partialling out".

### Q0 (mc) — `X'X\hat\beta = X'y` rewritten as `X'e = 0`

- **My answer:** index 0 — residual vector orthogonal to every column of `X`, including the
  intercept column, hence `1'e = \sum e_i = 0`.
- **Stored key:** 0.
- **Verdict: AGREE.**
- `explain` consistent: it derives `X'(y - X\hat\beta) = X'e = 0`, identifies the intercept row
  as `\sum e_i = 0`, and rebuts each distractor (residuals are not zero; says nothing about
  correlations *among* regressors; holds even under misspecification). Matches the keyed text.
- `patterns` = `[null, "notation-misread", "notation-misread", "causal-misinterpretation"]` —
  length 4 = len(choices), `null` at keyed index 0 only, all ids resolve.

### Q1 (numeric) — slope from `X'X = [[5,15],[15,55]]`, `X'y = [45,155]`

- **My computation:** `det = 5(55) - 15(15) = 275 - 225 = 50`;
  `(X'X)^{-1} = (1/50)[[55,-15],[-15,5]]`;
  `\hat\beta = [(55·45 - 15·155)/50, (-15·45 + 5·155)/50] = [150/50, 100/50] = [3, 2]`.
  Cross-check via the scalar formula: `(n·Sxy - Sx·Sy)/(n·Sxx - Sx^2) = (5·155 - 15·45)/50 = 100/50 = 2`.
  **My answer: `\hat\beta_1 = 2`.**
- **Stored key:** 2, tolerance 0.001.
- **Verdict: AGREE.**
- `explain` consistent — same determinant, same inverse, same two components, and it names the
  intercept 3 correctly.
- Tolerance check: sound. The trap values are far outside ±0.001 — failing to negate the
  off-diagonal gives `(15·45 + 5·155)/50 = 29`; reporting the intercept gives 3; a
  through-the-origin `155/55 = 2.818`. None is admitted.
- `pattern` = `"algebra-slip"` (singular, correct field for numeric), resolves.

### Q2 (mc) — Frisch–Waugh–Lovell

- **My answer:** index 0 — residuals of `y` on the other regressors against residuals of `x_1`
  on the other regressors.
- **Stored key:** 0.
- **Verdict: AGREE.**
- `explain` consistent, and its parenthetical refinement is correct and does *not* endorse
  distractor 2: it says regressing **raw `y` on residualised `x_1`** gives the same slope
  (true, since `\tilde x_1'\tilde y = \tilde x_1'y` by idempotence of `M`). Distractor 2 is the
  opposite pairing — residualised `y` against **raw** `x_1` — whose denominator is `x_1'x_1`
  rather than `\tilde x_1'\tilde x_1`, so it is genuinely wrong. No contradiction.
- `patterns` = `[null, "notation-misread", "notation-misread", "notation-misread"]` — length 4,
  `null` at keyed index 0 only, all ids resolve.

### Q3 (numeric) — SE inflation factor when `R_1^2 = 0.75`

- **My computation:** `VIF = 1/(1 - 0.75) = 4`; the standard error is a square root, so the
  inflation factor is `\sqrt{4} = 2`. **My answer: 2.**
- **Stored key:** 2, tolerance 0.01.
- **Verdict: AGREE.**
- `explain` consistent: states `Var(\hat\beta_1) = \sigma^2/[SST_1(1-R_1^2)]`, VIF = 4, SE factor
  = 2, and explicitly names 4 as the trap.
- Tolerance check: sound. The classic trap value (4, the variance inflation) is 2.0 away from
  the key and cannot be graded correct at ±0.01.
- `pattern` = `"units-scaling"`, resolves.

### Q4 (mc) — within-transformation vs 499 firm dummies

- **My answer:** index 0 — the within (de-meaned) slope equals the dummy-variable slope by FWL,
  but `s^2` must be computed with the degrees of freedom the fixed effects consumed.
- **Stored key:** 0.
- **Verdict: AGREE.**
- `explain` consistent: FWL equivalence, `e'e/(n-k)` with `k` counting the fixed effects,
  and the note that a within-firm-constant regressor is annihilated by de-meaning (rebutting
  distractor 3). Parameter count is coherent — the stem's 499 dummies plus the intercept is the
  explanation's "500 parameters".
- `patterns` = `[null, "notation-misread", "conditions-ignored", "conditions-ignored"]` —
  length 4, `null` at keyed index 0 only, all ids resolve.

**Page 1 result: 5/5 agree, no defects found.**

---

## Page 2 — `lesson-09-payout-capital-structure.html`

Quiz id `y2-cf-l09-check`, "Confidence check: payout policy and capital structure".

### Q0 (numeric) — shares remaining after a £900,000 buyback of 400,000 shares at £15.00

- **My computation:** `900,000 / 15 = 60,000` shares retired; `400,000 - 60,000 = 340,000`
  remain. **My answer: 340,000 shares.**
- **Stored key:** 340000, tolerance 1.
- **Verdict: AGREE.**
- `explain` consistent, and its price check is arithmetically correct: value falls
  `6,000,000 → 5,100,000` while the count falls `400,000 → 340,000`, both by 15%, so the price
  stays at `5,100,000/340,000 = £15.00`. It also names the trap (answering 60,000).
- Tolerance check: sound. Tolerance ±1 share; the trap value 60,000 is nowhere near.
- `pattern` = `"algebra-slip"`, resolves.

### Q1 (numeric) — cost of equity, `r_U = 12%`, `r_D = 6%`, `D/E = 1.5`, no taxes

- **My computation:** MM Proposition II (no taxes):
  `r_E = r_U + (r_U - r_D)(D/E) = 12 + (12 - 6)(1.5) = 12 + 9 = 21`. **My answer: 21%.**
- **Stored key:** 21, tolerance 0.05.
- **Verdict: AGREE.**
- `explain` consistent, and its WACC back-check is correct: `D/E = 1.5 ⇒ D/V = 0.6, E/V = 0.4`,
  and `0.4(21) + 0.6(6) = 8.4 + 3.6 = 12% = r_U`, as Proposition I requires.
- Tolerance check: sound. Substituting `D/V = 0.6` for `D/E` gives 15.6; dropping the gearing
  multiplier gives 18. Neither is admitted at ±0.05.
- `pattern` = `"conditions-ignored"`, resolves.

### Q2 (mc) — what argument establishes MM Proposition I

- **My answer:** index 0 — an arbitrage / homemade-leverage (law of one price) argument.
- **Stored key:** 0.
- **Verdict: AGREE.**
- `explain` consistent: gives the replication trade in both directions and explicitly rejects
  the accounting-identity, empirical and preference-based distractors.
- `patterns` = `[null, "notation-misread", "causal-misinterpretation", "conditions-ignored"]` —
  length 4, `null` at keyed index 0 only, all ids resolve.

### Q3 (numeric) — WACC, `E = £4.5m`, `D = £4.0m`, `r_E = 16%`, `r_D = 6%`, `τ = 25%`

- **My computation:** `V = 8,500,000`; `E/V = 0.5294118`, `D/V = 0.4705882`;
  `WACC = 0.5294118(16) + 0.4705882(6)(0.75) = 8.470588 + 2.117647 = 10.588235%`
  → **10.59%** to two decimal places.
- **Stored key:** 10.59, tolerance 0.02.
- **Verdict: AGREE.**
- `explain` consistent — same weights, same two terms, same total, and its valuation check is
  exact: `0.1058823529 × 8,500,000 = £900,000`, so `900,000 / 0.105882 = £8,500,000`.
- Tolerance check: sound. Omitting `(1-τ)` gives 11.294% — 0.70 away from the key and comfortably
  outside ±0.02, so the classic method error is graded wrong. The band `[10.57, 10.61]` admits
  the unrounded 10.5882 and a 10.6 rounding, both of which come from the correct method.
- `pattern` = `"units-scaling"`, resolves.

### Q4 (mc) — debt-funded buyback, EPS +20%, what happened to shareholder wealth

- **My answer:** index 0 — unchanged. In the frictionless MM benchmark a repurchase at the
  market price leaves firm value and price per share unchanged; the share count falls, EPS rises,
  so `P/E = P/EPS` falls by the reciprocal factor.
- **Stored key:** 0.
- **Verdict: AGREE on the keyed index.**
- `patterns` = `[null, "notation-misread", "conditions-ignored", "notation-misread"]` —
  length 4, `null` at keyed index 0 only, all ids resolve.
- **DEFECT in `explain` — see `B-q-y2-gapfills-001` below.**

**Page 2 result: 5/5 agree on keyed answers; 1 explanation defect.**

---

## Findings

### `B-q-y2-gapfills-001` — medium — `explain` contradicts the keyed choice on what the P/E does

**File:** `content/year-2/corporate-finance/lesson-09-payout-capital-structure.html`
**Location:** quiz `y2-cf-l09-check`, question index 4, `explain` (line 585).

The keyed choice (index 0) reads:

> "It is unchanged — the repurchase cut the share count, and the price–earnings ratio **falls**
> by the same proportion that EPS rose"

The `explain` offered in support reads:

> "In the worked payout example EPS rose from £3.00 to £3.75 while the **P/E stayed at 6.6667**
> and wealth stayed at £2,500."

Those two sentences assert opposite things about the multiple, three lines apart in the same
feedback block. The learner is told the correct answer is "P/E falls in inverse proportion" and
is then shown a supporting example in which EPS rose 25% and the P/E did not move at all.

**Why the cited example does not support the key.** The lesson's worked example (lines 109–119)
is a *cash*-funded buyback compared **against a dividend at the same date**, not a before/after
comparison:

| | price | EPS | P/E |
|---|---|---|---|
| Pre-payout | £25.00 | 300,000/100,000 = £3.00 | 25.00/3.00 = **8.3333** |
| Policy A (dividend) | £20.00 | £3.00 | 20.00/3.00 = 6.6667 |
| Policy B (buyback) | £25.00 | 300,000/80,000 = £3.75 | 25.00/3.75 = 6.6667 |

The equality of 6.6667 is a *dividend-vs-buyback* fact: the two policies share a multiple because
the dividend cut the price while the buyback cut the count. The quiz question is a different
comparison — one firm, before vs after a **debt**-funded recap — where the correct baseline is the
pre-payout row. On that baseline the lesson's own numbers do exactly what the key says:
`8.3333 → 6.6667`, i.e. the multiple falls by the factor `1/1.25` while EPS rose by `×1.25`.
So the right supporting sentence is available in the lesson; the explanation simply quotes the
wrong pair of rows.

**Proposed fix (explanation text only; the keyed index 0 is correct and must not change).**
Replace the offending sentence with the pre-payout baseline, e.g.:

> "In the worked payout example the buyback lifted EPS from £3.00 to £3.75 while the price stayed
> at £25.00, so the multiple fell from 8.3333 to 6.6667 — the reciprocal of the 1.25× EPS rise —
> and wealth stayed at £2,500."

Optionally also tighten the keyed choice's wording: a 20% EPS *rise* is offset by a 16.67% P/E
*fall* (a `×1/1.2` factor), so "falls by the same proportion" is loose if read additively. This is
secondary; the primary defect is the contradictory worked-example citation.

Note: the corresponding prose at line 464 uses the same "the price–earnings ratio stayed at
6.6667" phrasing, but there it sits inside the dividend-vs-buyback comparison that defines the
baseline, so it is not wrong in context. Only the quiz `explain`, which imports the sentence into
a levered before/after question, is defective. Prose was out of scope for this pass (verified in
A6) and is flagged here only so the fix is not applied to line 464 by mistake.

---

## Summary

| Page | Questions | Agree | Disagree | Defects |
|---|---|---|---|---|
| `econometrics-1/lesson-09-matrix-ols-partialling-out.html` | 5 | 5 | 0 | 0 |
| `corporate-finance/lesson-09-payout-capital-structure.html` | 5 | 5 | 0 | 1 (`explain`) |

- **10/10 stored answer keys independently reproduced. No keyed answer is wrong.**
- All 5 numeric tolerances were checked against the corresponding classic trap value; none admits
  a wrong method.
- All `patterns` arrays are the same length as their `choices`, carry `null` at exactly the keyed
  index, and every id (`notation-misread`, `causal-misinterpretation`, `conditions-ignored`,
  `algebra-slip`, `units-scaling`) resolves in `data/mistake-patterns.js`. All singular numeric
  `pattern` ids resolve.
- One defect: `B-q-y2-gapfills-001`, an `explain` that contradicts its own keyed choice.
