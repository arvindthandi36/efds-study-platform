# Stage B — independent answer-key re-solve: `content/year-2/machine-learning/`

**Scope.** All embedded quizzes on the five ML lesson pages. Each page carries exactly one
`<script type="application/json">` quiz block (verified: `grep -c` returns 1 for all five files);
5 questions per block; **25 questions total**.

**Method.** Stems, `choices`, `tolerance` and key-name lists were extracted into a blind file with
`answer`, `explain` and `patterns` stripped. Every question was solved from the stem alone
(`python3` for all quantitative items) before the stored keys were revealed. Lesson prose was not
consulted. Read-only throughout; no file was edited and `tools/build.py` was not run.

**Headline result: 25 / 25 agree. 0 disagreements. 0 confirmed defects.**

---

## lesson-01-learning-problem-bias-variance.html
Quiz `y2-machine-learning-l01-check` — 5 questions.

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | numeric | `0.4444` | `0.4444` (tol 0.001) | agree |
| 2 | mc | `[0]` | `0` | agree |
| 3 | numeric | `0.0531` | `0.0531` (tol 0.0005) | agree |
| 4 | mc | `[0]` | `0` | agree |
| 5 | mc | `[1]` | `1` | agree |

**Q1 derivation.** `f(-1)=1, f(0)=0, f(1)=1`, so `E[Ȳ] = 2/3`. Bias at `x0=1` is `2/3 − 1 = −1/3`,
squared bias `1/9 = 0.111111`. `Var(Ȳ) = σ²·Σwᵢ² = 0.25/3 = 0.083333`. Against a *fresh*
observation the irreducible `σ² = 0.25` is included: `0.25 + 0.111111 + 0.083333 = 0.444444` → `0.4444`.

**Q3 derivation.** `pσ²/n = 13 × 0.1225 / 30 = 1.5925/30 = 0.0530833` → `0.0531`.

**Q2 / Q4 / Q5 reasoning.** Q2: the decomposition needs only mean-zero finite-variance fresh noise
independent of the training set — no normality, no unbiasedness, no correct specification → `[0]`.
Q4: training RSS is monotone by nestedness of polynomial classes, so only the U-shaped test curve
identifies flexibility; the listed minimum `0.3641` is at degree 3 → `[0]`. Q5: screening on the
whole dataset before cross-validating is the leakage option; the other three are sound hygiene → `[1]`.

**Explain / tolerance / patterns checks.** Q1's explain reproduces `0.25 + 0.111111 + 0.083333` and
names the traps `0.1944` (drops `σ²`) and `0.5`; both are >0.001 from the key, so the tolerance does
not admit them. Q3's ancillary figures verify: `σ²/n = 0.0040833` and `2pσ²/n = 0.1061667`; the
nearest wrong-method value `(p+1)σ²/n = 0.0571667` is 0.0041 away, outside tol 0.0005. All three
`patterns` arrays have length 4 = `len(choices)`, `null` at and only at the keyed index, and every id
(`conditions-ignored`, `notation-misread`, `data-leakage`) resolves in `data/mistake-patterns.js`.

---

## lesson-02-penalised-regression-cv.html
Quiz `y2-machine-learning-l02-check` — 5 questions.

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | numeric | `1.2750` | `1.275` (tol 0.002) | agree |
| 2 | mc | `[0]` | `0` | agree |
| 3 | numeric | `0` | `0.0` (tol 0.001) | agree |
| 4 | mc | `[0]` | `0` | agree |
| 5 | mc | `[0]` | `0` | agree |

**Q1 derivation.** `(XᵀX + λI) = [[11,9],[9,11]]`, `det = 121 − 81 = 40`.
`β₁ = (11·21 − 9·20)/40 = 51/40 = 1.275` (and `β₂ = 31/40 = 0.775`), confirmed by `np.linalg.solve`.

**Q3 derivation.** With `xⱼᵀxⱼ = s = 10`, the orthogonal-design lasso is
`βⱼ = sign(xⱼᵀy)·(|xⱼᵀy| − λ/2)₊ / s` under the `RSS + λ‖β‖₁` convention, i.e. a soft-threshold of
`λ/(2s) = 0.3` on the OLS value. OLS `β₂ = 3/10 = 0.3`, so `β₂ = max(0.3 − 0.3, 0) = 0` exactly.

**Q2 / Q4 / Q5 reasoning.** Q2: positive definiteness via `vᵀ(XᵀX+λI)v = ‖Xv‖² + λ‖v‖² > 0` → `[0]`;
the distractor "XᵀX is always invertible" is false precisely when `p > n`. Q4: 0.3597 is the leaked
figure, and 0.9622 exceeding `Var(y) = 0.7660` is expected when ten useless regressors are fitted to
pure noise → `[0]`. Q5: the one-standard-error ceiling is `2.3343 + 0.2039 = 2.5382`, exactly the
figure in choice 0, and a minimum over noisy estimates is optimistic → `[0]`.

**Explain / tolerance / patterns checks.** Q1's explain independently verifies: OLS
`(30/19, 11/19) = (1.578947, 0.578947)`, ridge `(1.275, 0.775)`; the claim that the *second*
coefficient rises while the norm falls checks out (`‖β_OLS‖² = 2.8283` vs `‖β_ridge‖² = 2.2263`).
Q3's explain gives the ridge comparison `3/16 = 0.1875`, which is 0.1875 from the key and so outside
tol 0.001. Q5's explain recomputes the same 2.5382 ceiling as the keyed choice. All `patterns`
arrays: length 4, `null` at the keyed index only, all ids resolve.

*One low-severity discriminative note on Q3 is recorded as `B-q-y2-ml-001` below — the key and the
explain are both correct.*

---

## lesson-03-classification-metrics.html
Quiz `y2-machine-learning-l03-check` — 5 questions.

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | numeric | `0.0625` | `0.0625` (tol 0.001) | agree |
| 2 | mc | `[1]` | `1` | agree |
| 3 | numeric | `0.4` | `0.4` (tol 0.005) | agree |
| 4 | mc | `[2]` | `2` | agree |
| 5 | numeric | `0.7778` | `0.7778` (tol 0.002) | agree |

**Q1 derivation.** `t* = C_FP/(C_FP + C_FN) = 600/(600 + 9000) = 600/9600 = 0.0625`.

**Q3 derivation.** TP = 30, FP = 100 − 30 = 70, FN = 20. Precision `= 0.3`, recall `= 30/50 = 0.6`,
`F₁ = 2(0.3)(0.6)/0.9 = 0.4`. Cross-check `2TP/(2TP+FP+FN) = 60/150 = 0.4`.

**Q5 derivation.** Defaults `{0.8, 0.6, 0.5}`, repayments `{0.7, 0.4, 0.3}`; 9 pairs, no ties.
Concordant: 3 + 2 + 2 = 7. `AUC = 7/9 = 0.777778` → `0.7778`.

**Q2 / Q4 reasoning.** Q2: at a `406/6000 = 6.77%` base rate, accuracy is dominated by the majority
class; `AUC = 0.7722` shows the ranking is good, so the defect is the 0.5 threshold → `[1]`. Q4:
multiplying odds by a constant is strictly monotone in the score, so AUC (a pure ranking statistic)
is invariant while the probability-scale Brier and reliability terms deteriorate → `[2]`.

**Explain / tolerance / patterns checks.** Q1's explain derives the same rule from
`600(1−p) = 9000p`; the inverted-ratio trap `9000/9600 = 0.9375` and the default `0.5` are both far
outside tol 0.001. Q3's explain names the arithmetic-mean trap `0.45`, which is 0.05 from the key and
so outside tol 0.005. Q5's explain reproduces the pair-by-pair count `3 + 2 + 2 = 7`; the nearest
wrong counts (`6/9 = 0.6667`, `8/9 = 0.8889`) are far outside tol 0.002.
Q4's explain is arithmetically self-consistent with the stem: the Brier decomposition
`BS = reliability − resolution + uncertainty` with the quoted resolution `0.004890` implies
uncertainty `0.061538` before and `0.061543` after — identical to rounding, as it must be since only
the calibration map changed. Q2's explain also reconciles with the stem (`6000 − 406 = 5594`,
`5594/6000 = 0.93233`, i.e. within 0.00017 of the model's 0.9325). All `patterns` arrays valid.

---

## lesson-04-trees-forests-boosting.html
Quiz `y2-machine-learning-l04-check` — 5 questions.

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | numeric | `0.340278` | `0.340278` (tol 0.0005) | agree |
| 2 | mc | `[2]` | `2` | agree |
| 3 | numeric | `4.545` | `4.545` (tol 0.005) | agree |
| 4 | mc | `[1]` | `1` | agree |
| 5 | mc | `[3]` | `3` | agree |

**Q1 derivation.** Parent `G = 2(5/12)(7/12) = 70/144 = 0.486111`. Left pure → 0. Right
`G = 2(1/8)(7/8) = 14/64 = 0.218750`. Weighted children `= (4/12)(0) + (8/12)(0.218750) = 0.145833`.
Decrease `= 0.486111 − 0.145833 = 0.340278`.

**Q3 derivation.** `Var = ρσ² + (1−ρ)σ²/B = 0.5(9) + 0.5(9)/100 = 4.5 + 0.045 = 4.545`.

**Q2 / Q4 / Q5 reasoning.** Q2: strict concavity is the property that lets Gini/entropy record a gain
when misclassification records exactly zero → `[2]`. Q4: `B` enters only the `(1−ρ)σ²/B` term, which
is already spent by 500 trees; averaging cannot change the expectation, so more trees never overfit
→ `[1]`. Q5: impurity importance over-credits high-cardinality columns through the number of
candidate cut points; held-out permutation importance of zero is the truthful reading → `[3]`.

**Explain / tolerance / patterns checks.** Q1's explain names the unweighted-average trap
`0.376736`, which is 0.0365 from the key and so excluded by tol 0.0005; the drop-the-factor-2 variant
`0.170139` is also excluded. Q3's explain names both traps and they are correctly excluded: the
`B→∞` floor `4.5` is 0.045 away (tol 0.005, so **not** admitted) and `σ²/B = 0.09` is far away.
Q2's illustrative worked example was recomputed independently and is exact: parent misclassification
`200/800 = 0.25`, children `(50+150)/800 = 0.25` (zero gain), Gini parent `0.375`, children `0.21875`
and `0.46875`, weighted `0.34375`, decrease `0.03125`. Q4's explain uses a different illustrative
pair (`ρ = 0.9, σ² = 1, B = 100` → `0.901` vs a limit of `0.900`) than the stem's 500→5,000, but it is
offered as an illustration of the same identity and is itself correct, so this is not a defect. All
`patterns` arrays valid; `causal-misinterpretation` on Q5 choice 1 resolves.

---

## lesson-05-ml-for-economic-analysis.html
Quiz `y2-machine-learning-l05-check` — 5 questions.

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | numeric | `0.65` | `0.65` (tol 0.001) | agree |
| 2 | numeric | `0.8` | `0.8` (tol 0.001) | agree |
| 3 | mc | `[2]` | `2` | agree |
| 4 | mc | `[2]` | `2` | agree |
| 5 | mc | `[1]` | `1` | agree |

**Q1 derivation.** `θ̌ = Σd̃ỹ / Σd̃² = 132.6/204 = 0.65`.

**Q2 derivation.** Omitted-variable relation `β_naive = θ₀ + β_X·δ`, so
`θ₀ = 2.8 − 1.6 × 1.25 = 2.8 − 2.0 = 0.8`.

**Q3 / Q4 / Q5 reasoning.** Q3: M3's extra column is post-outcome, so conditioning on it removes the
effect; held-out `R²` is irrelevant to identification → `[2]`. Q4: the plug-in bias is linear in the
nuisance error and `√n`-divergent; double residualisation makes the leading bias a *product* of two
nuisance errors, vanishing when the rates beat `n^(−1/4)` → `[2]`. Q5: in-sample nuisance predictions
absorb the row's own noise; the interpolating limit gives `0/0` → `[1]`.

**Explain / tolerance / patterns checks.** Q2's explain names the wrong-direction trap `4.8` and the
forgot-`δ` trap `1.2`; both are far outside tol 0.001. Q1's explain matches the keyed quotient; the
inverted quotient `204/132.6 = 1.538` is excluded. Q3's explain quotes `R² = 0.9856` for M3 against
the stem's `0.99` — consistent to the stem's stated 2-dp rounding. All `patterns` arrays: length 4,
`null` at the keyed index only, all ids resolve.

---

## Structural sweep (all 25 questions)

* **`patterns` arrays** — 20 MC questions carry `patterns`; all 20 have `len(patterns) == len(choices) == 4`,
  `null` at exactly one position, and that position equals the stored `answer`. Every non-null id was
  matched against the 14 ids parsed from `data/mistake-patterns.js`
  (`algebra-slip`, `causal-misinterpretation`, `code-syntax`, `compounding-convention`,
  `conditions-ignored`, `data-leakage`, `deriv-integral-confusion`, `inequality-direction`,
  `missing-chain-factor`, `notation-misread`, `probability-misinterpretation`, `sign-error`,
  `units-scaling`, `wrong-limits`). **Zero unresolved ids, zero length or null-position problems.**
* **Scalar `pattern` on numeric questions** — all 11 numeric items carry a single `pattern`; every id resolves.
* **Tolerances** — a trap-value sweep was run over every numeric question, testing each named trap
  from the `explain` text plus additional plausible wrong-method values (inverted ratios, dropped
  terms, off-by-one parameter counts, alternate Gini scalings, swapped precision/recall). **No trap
  value falls within any stored tolerance.** The tightest margin is L04 Q3, where the `B→∞` floor 4.5
  sits 0.045 from the key against a tolerance of 0.005 — correctly excluded by a factor of 9.
* **`explain` consistency** — every explanation computes the keyed quantity from the stem's own
  numbers. All embedded ancillary arithmetic was re-derived independently (L01 Q3 optimism, L02 Q1
  OLS and norms, L03 Q2 confusion-matrix counts, L03 Q4 Brier decomposition, L04 Q1 unweighted trap,
  L04 Q2 800-observation worked example, L04 Q4 variance identity) and all of it checks out.

## Findings

### `B-q-y2-ml-001` — low — optional-improvement
**File:** `content/year-2/machine-learning/lesson-02-penalised-regression-cv.html`,
quiz `y2-machine-learning-l02-check`, question 3 (`questions[2]`).

The stored key `0.0` is **correct** and the `explain` is **correct** — this is not a key defect. The
observation is that the item cannot discriminate the soft-threshold convention it is teaching.
With `s = xⱼᵀxⱼ = 10`, `x₂ᵀy = 3` and `λ = 6`, the two standard conventions give:

* `RSS + λ‖β‖₁` (the lesson's, threshold `λ/(2s) = 0.3`): `max(0.3 − 0.3, 0) = 0`
* `½RSS + λ‖β‖₁` (threshold `λ/s = 0.6`): `max(0.3 − 0.6, 0) = 0`

Both land on the keyed `0`, because the OLS value sits exactly on the lesson's threshold. A student
carrying the wrong factor of 2 is graded correct. The *first* coefficient separates the conventions
cleanly (`1.8` vs `1.5`), so asking for the first — or keeping the second and moving `λ` off the
knife edge — would restore the discrimination. Not a build-blocking issue and the fix is a content
judgement, so it is filed as optional.
