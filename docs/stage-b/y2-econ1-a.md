# Stage B subject-matter verification — batch `y2-econ1-a`

**Scope:** four Econometrics 1 lesson pages, verified end to end. No prior
independent subject-matter check existed for any of them (see `docs/open-defects.md`, O4).

**Date:** 5 August 2026
**Mode:** read-only. Nothing under `content/` was edited; `tools/build.py` was not run.

| Page | Worked numbers recomputed | Quiz items solved independently | Key disagreements |
|---|---|---|---|
| `lesson-01-regression-question.html` | 71 | 5 | 0 |
| `lesson-02-simple-ols.html` | 84 | 5 | 0 |
| `lesson-03-multiple-regression-ovb.html` | 79 | 5 | 0 |
| `lesson-04-inference.html` | 63 | 5 | 0 |
| **Total** | **297** | **20** | **0** |

Method: every mean, deviation, deviation-sum, coefficient, fitted value, residual,
SSR, R², correlation, standard error, t-statistic, critical value, p-value and
F-statistic on the four pages was recomputed from the raw data or the raw premises
in `python3` (plain arithmetic, `fractions.Fraction` for the exact-fraction claims,
`numpy.linalg.lstsq` for multi-regressor cross-checks, `scipy.stats` for every t
and F tail probability and critical value). The page's own intermediate values were
never used as inputs. Both `.pyrunner` code blocks were executed verbatim. All quiz
questions were solved from the stem alone before the stored `answer` index or the
`explain` text was read.

Result: **no numerical error was found on any of the four pages.** Three findings
are recorded, all non-numerical: one internally contradictory sentence in a proof
solution, one finance illustration whose stated magnitude only holds under an
unstated special case, and one stale lesson-count in the page metadata (which is a
cross-batch issue). Details and evidence below.

---

## 1. `content/year-2/econometrics-1/lesson-01-regression-question.html`

### 1.1 Simple example — five students, correlation

Recomputed from `x = 2,4,6,8,10`, `y = 55,60,70,72,78`:

| Quantity | Page | Recomputed |
|---|---|---|
| x̄, ȳ | 6, 67 | 6.0, 67.0 |
| deviations of x | −4,−2,0,2,4 | identical |
| deviations of y | −12,−7,3,5,11 | identical |
| cross-products | 48,14,0,10,44 | identical |
| S_xy | 116 | 116.0 |
| S_xx | 40 | 40.0 |
| S_yy | 348 | 348.0 |
| s_xy (n−1 divisor) | 29 | 29.0 |
| √(S_xx S_yy) | 117.983 | 117.98305 |
| r | 0.983 (3 d.p.) | 0.9831921 |

All agree. The interpretation ("strong positive *linear* association … nothing says
forcing an extra hour would raise a mark") is correct and correctly hedged.

### 1.2 Intermediate example — joint distribution, CEF vs BLP

Joint pmf sums to 1.00 (recomputed: 1.0). Marginals P(X)= {1: 0.25, 2: 0.30,
3: 0.45}, P(Y=10)=0.40, P(Y=20)=0.60 — all match.

CEF recomputed: E[Y|X=1] = 12.0, E[Y|X=2] = 15.0, E[Y|X=3] = 8.5/0.45 =
18.888888… → page's 18.889 (3 d.p.) correct. Steps 3 and 3.889 correct, and the
conclusion "the CEF is not linear in X" follows.

Moments: E[X] = 2.2, E[Y] = 16.0, E[XY] = 37.5, E[X²] = 5.5 — all match term by
term (2 + 1 + 3 + 6 + 1.5 + 24 = 37.5 verified individually).
Cov(X,Y) = 2.3, Var(X) = 0.66 — match.
β₁ = 2.3/0.66 = 3.4848484… → 3.485 correct; β₀ = 16 − 3.4848…×2.2 = 8.3333…
→ 8.333 correct (the page's intermediate "7.667" is 3.4848…×2.2 = 7.66667, correctly
rounded, not the rounded slope times 2.2 — checked).
BLP values recomputed: 11.8182, 15.3030, 18.7879 → page's 11.818, 15.303, 18.788 ✓.
Law of iterated expectations: 12(0.25)+15(0.30)+18.888…(0.45) = 16.0 = E[Y] ✓
(18.888…×0.45 = 8.5 exactly, as printed).

### 1.3 Difficult example — ability bias in the population

W = 0.06S + 0.10A + V, S = 2A + U, Var(A)=1, Var(U)=4, U ⟂ A.
Recomputed: Var(S) = 4(1)+4 = 8 ✓; Cov(S,A) = 2 ✓; Cov(S,W) = 0.06(8)+0.10(2)
= 0.68 ✓; β_BLP = 0.68/8 = 0.085 ✓; δ = 2/8 = 0.25 ✓; 0.06 + 0.10(0.25) = 0.085 ✓;
overstatement 0.025/0.06 = 0.416666… → "41.7%" ✓.

Conceptually sound: the page is explicit that 0.085 is the *correct* answer to the
descriptive/predictive question and fails only as a causal answer. The log-wage
"0.06 → 6%" reading is the standard first-order approximation and is used
consistently; not flagged.

### 1.4 Applied example — class size and disadvantage

Y was checked to be generated exactly by 80 − 0.5X − 0.2Z for all six districts
(recomputed: 68.5, 65.5, 64.0, 60.5, 59.0, 54.5 — matches the printed row).
x̄ = 22, ȳ = 62, z̄ = 35 ✓. Deviations match. S_xy = −66, S_xx = 40, S_xz = 230 ✓
(each of the six cross-products checked individually).
b = −66/40 = −1.65 ✓; δ = 230/40 = 5.75 ✓; −0.5 + (−0.2)(5.75) = −1.65 ✓.
"more than three times the true causal effect" — 1.65/0.5 = 3.3 ✓.
Closing claim verified independently: `numpy.linalg.lstsq` on [1, X, Z] returns
exactly `[80, −0.5, −0.2]`, so "regressing Y on both X and Z recovers −0.5 and −0.2
exactly" is true.

### 1.5 Practice solutions 1–5

- **S1** `x=1,2,3,4`, `y=2,3,5,10`: S_xy = 13, S_xx = 5, S_yy = 38, √190 = 13.78405,
  r = 0.94312 → "0.943" ✓.
- **S2** X uniform on {−2,…,2}, Y = X²: E[X] = 0, E[X³] = 0, Cov = 0 ✓.
  P(Y=4) = 2/5 vs P(Y=4|X=2) = 1 ✓. The added remark "independence implies zero
  correlation" is correct (finite variances hold here).
- **S3** Var(Adv) = 0.25(4)+1 = 2 ✓; Cov(Adv,Q) = 2 ✓; Cov(Adv,Sales) = 2(2)+3(2)
  = 10 ✓; slope 5 ✓; δ = 1, γ = 3, 2 + 3 = 5 ✓.
- **S4** E[Y|X=0] = 40, E[Y|X=1] = 80, E[Y] = 60 both ways ✓. The refusal to read
  the 40-point gap as causal is correct.
- **S5** Classification (a) descriptive, (b) predictive, (c) causal — all correct,
  and the DiD pointer to lesson 8 is a live file.

### 1.6 Quiz — 5 items, solved before reading the key

| # | Type | My independent answer | Stored | Agree |
|---|---|---|---|---|
| 1 | mc | index 1 ("cities with more police tend to have more recorded crime") | 1 | ✓ |
| 2 | numeric | 6/(2×5) = 0.6 | 0.6 | ✓ |
| 3 | mc | index 1 (Cov = 0 yet Y deterministic in X) | 1 | ✓ |
| 4 | numeric | 1.5 + 2(0.3) = 2.1 | 2.1 | ✓ |
| 5 | mc | index 1 (E[Y|X=6]) | 1 | ✓ |

Internal agreement checked: Q1's explanation refers to "choices 1 and 4" and
"choice 3" in **1-based display positions**, which map correctly onto indices 0, 3
and 2 of the stored array — the explanation is consistent with the stem and with
the key. Q3's explanation recomputes E[X³] = 0 and cites P(Y=4|X=2) = 1 ≠ 2/5,
both verified. Q4's γδ decomposition matches the lesson's own formula.

**Verdict: sound.** No findings.

---

## 2. `content/year-2/econometrics-1/lesson-02-simple-ols.html`

### 2.1 Derivation

Checked symbolically, step by step: the two first-order conditions, the sign of the
inner derivatives (−1 and −x_i), the substitution of (N1) into (N2), and both
computational identities Σ(x−x̄)² = Σx² − nx̄² and Σ(x−x̄)(y−ȳ) = Σxy − nx̄ȳ.
The Hessian is correct (2n, 2Σx_i; 2Σx_i, 2Σx_i²) and det H = 4(nΣx² − (Σx)²) =
4nS_xx is correct — I re-derived n(S_xx + nx̄²) − n²x̄² = nS_xx. The strict-convexity
conclusion and the caveat "guaranteed only when an intercept is included" are both
correct.

### 2.2 Simple example (`x = 1…5`, `y = 2,3,5,4,6`)

S_xy = 9, S_xx = 10, S_yy = 10; β̂₁ = 0.9, β̂₀ = 1.3; fitted 2.2, 3.1, 4.0, 4.9, 5.8;
residuals −0.2, −0.1, 1.0, −0.9, 0.2 — all reproduced exactly. Σû = 0 and Σxû = 0
verified to machine precision. SSR = 1.90, R² = 1 − 0.19 = 0.81, r² = 81/100 = 0.81 ✓.
Point-of-means check 1.3 + 0.9(3) = 4 ✓.

### 2.3 Intermediate example (houses)

x̄ = 8, ȳ = 190, S_xy = 600, S_xx = 26, S_yy = 14 000 ✓ (each of the five
cross-products checked). β̂₁ = 600/26 = 23.076923 → "23.077" ✓;
β̂₀ = 190 − 184.6154 = 5.3846 → "5.385" ✓.
Units: 23.077 £000 per 10 m² = £2 307.70 per m² ✓.
r = 600/√364 000 = 600/603.3241 = 0.994490 → "0.9945" ✓;
s_y/s_x = √(14 000/26) = √538.4615 = 23.204774 → "23.205" ✓;
0.9945 × 23.205 = 23.0774 ≈ β̂₁ ✓ (exact identity separately verified).
Prediction at x = 9: 213.0769 → "213.077" ✓; the printed 207.692 is the exact
(600/26)×9 = 207.6923 rounded, not 23.077×9 — checked.
R² = r² = 0.989011 → "0.989" and "98.9%" ✓.

### 2.4 Difficult example (weights; forward vs reverse regression)

Weights w_i = (−0.2, −0.1, 0, 0.1, 0.2); Σw = 0; Σw_i x_i = 1; Σw_i y_i = 0.9 = β̂₁
— all four checked arithmetically term by term.
Reverse slope S_xy/S_yy = 0.9, product 0.81 = r² ✓; 1/0.9 = 1.111 ≠ 0.9 ✓;
reverse intercept x̄ − 0.9ȳ = 3 − 3.6 = −0.6 ✓, and `x = −0.6 + 0.9y` is indeed a
different line from `y = 1.3 + 0.9x` rearranged (`x = −1.444 + 1.111y`) ✓.
The "both slopes shrink by r² in product" remark is correct: each regression's slope
is the corresponding geometric-mean-line slope times r.

### 2.5 Applied example (CAPM beta)

x̄ = 1, ȳ = 1.5, S_xy = 46, S_xx = 28, S_yy = 77.5 ✓ (all six cross-products
individually checked). β̂ = 46/28 = 23/14 = 1.642857 → "1.643" ✓;
α̂ = 3/2 − 23/14 = −1/7 = −0.142857 ✓.
Fitted values 3.143, −1.786, 4.786, −0.143, −3.429, 6.429 all reproduced;
residuals in fourteenths are exactly (−2, −3, 3, 16, −8, −6)/14, summing to 0 ✓.
SSR: I recomputed Σû² exactly as fractions = 27/14 = 1.928571 → "1.929" ✓.
R² = 1 − 1.9286/77.5 = 0.9751152 ✓; r² = 2116/2170 = 0.9751152 ✓.
The hedge-ratio reading (short 1.64 units of market per unit of stock minimises
hedged variance) is the correct minimum-variance hedge ratio Cov/Var. The
significance caveat on α̂ correctly defers to lesson 4.

### 2.6 Practice solutions 1–5

- **S1** S_xy = 7, S_xx = 5, S_yy = 14; β̂ = 1.4, 0.9; residuals 0.1, 0.7, −1.7, 0.9
  (sum 0); SSR = 4.20; R² = 0.7 = 49/70 ✓ — all reproduced.
- **S2** Both proofs are valid; the parenthetical warning that (b) relies on the
  intercept's own FOC is correct and consistent with S5.
- **S3** 520/1000 = 0.52 ✓; 520/12 = 43.333 → "43.33" ✓; the invariance argument for
  R² is correct (numerator and denominator scale identically).
- **S4** S_xy = 5600 − 5000 = 600, S_xx = 1500 − 1250 = 250, β̂₁ = 2.4, β̂₀ = 8,
  ŷ(7) = 24.8 ✓.
- **S5** Origin estimator Σxy/Σx² derived correctly; 30/14 = 15/7 = 2.142857 ✓;
  ordinary fit β̂₁ = 2, β̂₀ = 1/3 ✓; origin residuals −1/7, 5/7, −3/7 summing to
  1/7 ≠ 0 — recomputed exactly with `Fraction` ✓. The CAPM aside (excess returns
  imply a zero intercept in equilibrium) is correct.

### 2.7 Quiz — 5 items

| # | Type | My independent answer | Stored | Agree |
|---|---|---|---|---|
| 1 | numeric | 30/12 = 2.5 | 2.5 | ✓ |
| 2 | mc | index 0 (intercept FOC / point of means) | 0 | ✓ |
| 3 | mc | index 1 (£40 per thousand employees) | 1 | ✓ |
| 4 | numeric | (−0.8)² = 0.64 | 0.64 | ✓ |
| 5 | mc | index 0 (residuals sum to zero) | 0 | ✓ |

Internal agreement: Q1's aside ("dividing by S_yy would give the reverse slope") is
correct. Q3's "equivalently 4 pence per employee" checks out (£40/1000 = £0.04).
Q5's explanation correctly distinguishes orthogonality from independence.

**Verdict: sound.** No findings.

---

## 3. `content/year-2/econometrics-1/lesson-03-multiple-regression-ovb.html`

### 3.1 Formal definitions

The matrix form, the invertibility condition, the zero-conditional-mean assumption
and the sample identity β̃₁ = β̂₁ + β̂₂δ̂₁ are all stated correctly. The sign table
is correct in all four cells (β₂>0 & corr>0 → upward; β₂>0 & corr<0 → downward;
β₂<0 & corr>0 → downward; β₂<0 & corr<0 → upward), and using sign(corr) as a proxy
for sign(δ₁) is legitimate since δ₁ = S₁₂/S₁₁ and S₁₁ > 0.

One technical looseness is recorded as **B-y2-econ1-a-002** below.

### 3.2 Simple example (returns to education)

0.06 + 0.04(0.5) = 0.08 ✓; bias +0.02; 0.02/0.06 = 0.33333 → "1/3 ≈ 33.3%" ✓.
Sign check against the table is consistent.

### 3.3 Intermediate example (FWL by hand)

The claim that the data satisfy y = 2 + 3x₁ + 4x₂ *exactly* was verified for all
five rows (9, 12, 19, 26, 29 recomputed).
Means 3, 2, 19 ✓. S₂₂ = 4, S₂₁ = 6 ✓ (each product checked). Auxiliary slope 1.5,
intercept 0 ✓. Residuals r = (−0.5, 0.5, 0, −0.5, 0.5), Σr = 0 ✓.
Σr² = 1 ✓, Σr_i y_i = −4.5 + 6 + 0 − 13 + 14.5 = 3 ✓, β̂₁ = 3 ✓.
Symmetric pass: S₁₁ = 10, slope 0.6, intercept 0.2, s = (0.2, −0.4, 0, 0.4, −0.2) —
each residual recomputed from x₂ − 0.2 − 0.6x₁ ✓. Σs² = 0.4, Σs_i y_i = 1.6,
β̂₂ = 4 ✓. Intercept 19 − 9 − 8 = 2 ✓.
Cross-check: `lstsq` on [1, x₁, x₂] returns exactly `[2, 3, 4]`.

### 3.4 Difficult example (short vs long, noisy data)

Means 2, 5, 14 ✓. Deviations match. S₁₁ = 10, S₂₂ = 24, S₁₂ = −14, S₁ᵧ = 16,
S₂ᵧ = −18 — every term of every sum checked.
Denominator 240 − 196 = 44 ✓. β̂₁ = (384 − 252)/44 = 3 ✓; β̂₂ = (−180 + 224)/44 = 1 ✓;
β̂₀ = 3 ✓. Fitted (11, 12, 15, 14, 18) ✓; residuals (1, −1, −0.6, 0.2, 0.4) ✓
(sum 0 and orthogonal to x₁ — both verified). SSR = 2.56, SST = 32.56,
R² = 0.9213759 → "≈ 0.921" ✓.
Short slope 16/10 = 1.6, intercept 10.8 ✓; δ̂₁ = −1.4 ✓; identity 3 + (1)(−1.4) = 1.6 ✓.
"understates … by £1.40, nearly half its value" — 1.4/3 = 46.7% ✓.

### 3.5 Applied example (fund alpha and the missing factor)

Verified that r is generated exactly by 0.1 + 0.9m + 0.4s for all six months
(recomputed 2.3, −0.8, 3.6, −0.3, −1.7, 5.3 — matches the table).
m̄ = s̄ = 1, r̄ = 8.4/6 = 1.4 ✓. Deviations of r recomputed as
(0.9, −2.2, 2.2, −1.7, −3.1, 3.9) ✓.
S_mm = 28, S_mr = 32.4, S_ms = 18 ✓ (every product checked).
β̃ = 32.4/28 = 1.1571429 → "≈ 1.157" ✓; α̃ = 1.4 − 1.1571 = 0.2428571 → "≈ 0.243" ✓;
δ̂₁ = 18/28 = 0.6428571 → "≈ 0.643" ✓; 0.9 + 0.4(18/28) = 0.9 + 9/35 = 1.1571429 ✓
(9/35 = 0.2571428, as printed).
"more than half the reported skill" — the alpha bias is 0.4(s̄ − δ̂₁m̄) = 0.142857,
which is 58.8% of the reported 0.242857 ✓. The narrative reason given (size factor
positive on average *and* positively correlated with the market) is exactly the
condition s̄ − δ̂₁m̄ ≠ 0, so the explanation matches the algebra.

### 3.6 Practice solutions 1–5

- **S1** (negative) × (positive) = downward bias — correct, and the buyer-side
  consequence is stated the right way round.
- **S2** Verified the data satisfy y = 1 + 2x₁ + 3x₂ for **all five** rows (the page
  only checks row 1; rows 2–5 also hold: 8, 10, 15, 14). S₂₂ = 2, S₂₁ = 3, slope 1.5,
  intercept 1.5, r = (−0.5, −1, 0, −0.5, 2) with Σr = 0, Σr² = 5.5, Σr_i y_i = 11,
  β̂₁ = 2 ✓. `lstsq` confirms `[1, 2, 3]`.
- **S3** 0.12 − 0.06 = 0.06; 0.06/0.12 = 50% ✓.
- **S4** The dummy-variable-trap argument is correct: rank(X) < 3, rank(X'X) =
  rank(X), infinitely many solutions, and both fixes are valid and correctly
  interpreted.
- **S5** The "larger feasible set cannot raise the minimum" argument is correct, as
  is the equality condition. The adjusted-R² paragraph contains one internally
  contradictory clause — recorded as **B-y2-econ1-a-001**.

### 3.7 Code block

The `.pyrunner` block was executed verbatim. Output:

```
long b1 = 3.0  long b2 = 1.0
short = 1.5999999999999996  b1 + b2*d1 = 1.6
```

This matches the lesson's stated values (3, 1, 1.6). No `expected-output` attribute
is stored on the block, so there is nothing to disagree with.

### 3.8 Quiz — 5 items

| # | Type | My independent answer | Stored | Agree |
|---|---|---|---|---|
| 1 | mc | index 0 (downwards / more negative) | 0 | ✓ |
| 2 | numeric | 0.5 + 0.8(0.25) = 0.7 | 0.7 | ✓ |
| 3 | mc | index 1 (β₂ = 0 or δ₁ = 0) | 1 | ✓ |
| 4 | mc | index 0 (residuals from regressing x₁ on the others) | 0 | ✓ |
| 5 | numeric | 2.0 + 0.5(−0.8) = 1.6 | 1.6 | ✓ |

Internal agreement: Q1 gives both required pieces (β₂ < 0, δ₁ > 0), its explanation
derives the same sign I did, and its final clause ("both pieces of information were
given, so the direction is determined") correctly kills the "cannot be determined"
distractor. Q3's explanation correctly states that bias does not shrink with n.

Note on escaping: Q1's stem and explanation contain a **raw `<`** inside KaTeX
(`\(\beta_2 < 0\)`) rather than `&lt;`. This is inside a
`<script type="application/json">` block, where a bare `<` is not a tag start, and
28 quiz JSON blocks across `content/` use the same raw form. Not a defect; the
FIX-01 `&lt;` convention applies to KaTeX in ordinary markup, which this page uses
correctly in its prose sign table.

**Verdict: numerically sound.** One low-severity wording finding (§3.6) and one
technical-precision finding (§3.1).

---

## 4. `content/year-2/econometrics-1/lesson-04-inference.html`

### 4.1 Critical-value table

Every entry recomputed with `scipy.stats.t.ppf(0.975, df)`:

| df | Page | Recomputed | |
|---|---|---|---|
| 2 | 4.303 | 4.30265 | ✓ |
| 3 | 3.182 | 3.18245 | ✓ |
| 23 | 2.069 | 2.06866 | ✓ |
| 25 | 2.060 | 2.05954 | ✓ |
| 40 | 2.021 | 2.02108 | ✓ |
| 58 | 2.002 | 2.00172 | ✓ |
| 60 | 2.000 | 2.00030 | ✓ |
| ∞ | 1.960 | 1.95996 | ✓ |

The one-sided value used in the difficult example, t₆₀,₀.₀₅ = 1.671, recomputes to
1.67065 ✓.

### 4.2 Formal definitions

Var(β̂₁|x) = σ²/S_xx, s² = SSR/(n−2), SE = √(s²/S_xx), the t-statistic with a general
null, the CI, the p-value disclaimer and the R²-form F-statistic are all stated
correctly, with the right degrees of freedom (n−k−1) and the right hypotheses
(exact under normality, asymptotic otherwise). The multiple-regression sentence
("S_xx is replaced by the residual variation in x_j after partialling out the other
regressors") is the correct generalisation and ties back to FWL in lesson 3.

### 4.3 Simple example (n = 25 savings regression)

t = 0.5/0.2 = 2.5 ✓; df = 23; crit 2.069 ✓; two-sided p = 2·P(T₂₃ > 2.5) = 0.019994
→ "≈ 0.020" ✓. Margin 2.069 × 0.2 = 0.4138 ✓; interval [0.0862, 0.9138] →
"[0.086, 0.914]" ✓. The CI/test duality statement is correct.

### 4.4 Intermediate example (SE from raw data)

Same five points as lesson 2's simple example, and the coefficients agree across
the two pages (β̂₁ = 0.9, β̂₀ = 1.3 — a consistency check between pages, passed).
SSR = 1.90 ✓; s² = 1.90/3 = 0.633333 ✓; SE = √0.0633333 = 0.2516611 → "≈ 0.2517" ✓;
t = 0.9/0.2516611 = 3.576237 → "≈ 3.576" ✓; crit 3.182 ✓;
p = 2·P(T₃ > 3.5762) = 0.037386 → "≈ 0.037" ✓.
Margin 3.182 × 0.2516611 = 0.800786 → "≈ 0.801" ✓; interval [0.0992, 1.7008] →
"[0.099, 1.701]" ✓. The £99–£1,701 restatement is unit-correct (x in £000).

### 4.5 Difficult example

**Part A.** t = (1.18 − 1)/0.08 = 2.25 ✓; df = 62 − 2 = 60 ✓; crit 2.000 ✓;
p = 2·P(T₆₀ > 2.25) = 0.028129 → "≈ 0.028" ✓; margin 0.160, interval [1.02, 1.34] ✓
(excludes 1, so the test and interval agree, as claimed). One-sided crit 1.671 ✓ and
one-sided p = 0.014064 → "≈ 0.014" ✓ (exactly half, as stated). The default-null
statistic 1.18/0.08 = 14.75 ✓.

**Part B.** df₂ = 30 − 3 − 1 = 26 ✓; numerator 0.18/2 = 0.09 ✓; denominator
0.60/26 = 0.0230769 ✓; F = 2.34/0.60 = 3.90 ✓; crit F₂,₂₆ (5%) recomputed as
3.36902 → "3.369" ✓; p = 0.033017 → "≈ 0.033" ✓. The closing remark (joint
significance can survive individually insignificant t's when regressors are
correlated) is correct.

### 4.6 Applied example (is the alpha real?)

(1.003)¹² − 1 = 0.0366000 → "3.66% ≈ 3.7%" ✓.
t = 0.30/0.18 = 1.666667 → "≈ 1.667" ✓; df = 58, crit 2.002 ✓, fail to reject ✓;
p = 2·P(T₅₈ > 1.6667) = 0.100973 → "≈ 0.101" ✓.
Margin 2.002 × 0.18 = 0.36036 → "≈ 0.360" ✓; interval [−0.06036, 0.66036] →
"[−0.060, 0.660]" ✓.
Sample-size arithmetic: SE ≤ 0.15 gives t ≥ 2 ✓; (0.18/0.15)² = 1.44 ✓;
60 × 1.44 = 86.4 → "≈ 86 months, a little over seven years" ✓ (86/12 = 7.17).

Step 6's illustrative figure is discussed under **B-y2-econ1-a-003**.

### 4.7 Practice solutions 1–5

- **S1** t = −2.375 ✓; |t| > 2.060 ✓; p = 2·P(T₂₅ > 2.375) = 0.025534 → "≈ 0.026" ✓;
  margin 1.648; interval [−3.548, −0.252] ✓.
- **S2** `x = 1,2,3,4`, `y = 3,4,6,7`: S_xx = 5, S_xy = 7, β̂₁ = 1.4, β̂₀ = 1.5,
  fitted (2.9, 4.3, 5.7, 7.1), residuals (0.1, −0.3, 0.3, −0.1) summing to 0,
  SSR = 0.2, s² = 0.1, SE = √0.02 = 0.1414214 ✓; t = 9.899495 → "≈ 9.90" ✓;
  p = 2·P(T₂ > 9.8995) = 0.010051 → "≈ 0.010" ✓; margin 4.303 × 0.1414214 = 0.608536
  → "≈ 0.609" ✓; interval [0.7915, 2.0085] → "[0.791, 2.009]" ✓.
- **S3** t = −0.15/0.06 = −2.5 ✓; crit 2.021 ✓; p = 2·P(T₄₀ > 2.5) = 0.016620 →
  "≈ 0.017" ✓; default statistic 0.85/0.06 = 14.1667 → "≈ 14.2" ✓. The economic
  reading (slope below 1 ⇒ forecasts too extreme / outcomes move less than
  one-for-one) is the correct direction for a Mincer–Zarnowitz regression.
- **S4** The p-value statement, the Bayes-rule point and the "works ≠ significant"
  point are all correct.
- **S5** df₂ = 100 ✓; numerator 0.05/3 = 0.0166667 ✓; denominator 0.85/100 = 0.0085 ✓;
  F = 1.960784 → "≈ 1.961" ✓; crit F₃,₁₀₀ recomputed as 2.69553 → "2.696" ✓;
  p = 0.124743 → "≈ 0.125" ✓.

### 4.8 Code block

Executed verbatim; output:

```
b1 = 0.9  b0 = 1.2999999999999998
SSR = 1.9000000000000006  s2 = 0.6333  SE(b1) = 0.2517
t = 3.576  95% CI: 0.099 to 1.701
```

Every printed figure matches the lesson's intermediate example.

### 4.9 Quiz — 5 items

| # | Type | My independent answer | Stored | Agree |
|---|---|---|---|---|
| 1 | numeric | 0.24/0.10 = 2.4 | 2.4 | ✓ |
| 2 | mc | index 0 (Pr(data as extreme \| H₀)) | 0 | ✓ |
| 3 | numeric | 1.5 + 1.96(0.5) = 2.48 | 2.48 | ✓ |
| 4 | mc | index 0 (halves it, 1/√n) | 0 | ✓ |
| 5 | mc | index 0 (long-run coverage of the procedure) | 0 | ✓ |

Internal agreement: Q4's explanation correctly notes S_xx grows in proportion to n
so Var falls like 1/n and SE like 1/√n. Q5's explanation correctly separates
confidence level from significance level and rules out the "spread of monthly
observations" reading.

**Verdict: numerically sound** (63 quantities recomputed, zero disagreements). One
low-severity finding on an illustrative magnitude in §4.6.

---

## Findings

### B-y2-econ1-a-001 — self-contradictory clause in the adjusted-R² solution (low)

**File:** `content/year-2/econometrics-1/lesson-03-multiple-regression-ovb.html`,
Solution 5, Step 4 (line 262).

**On disk:** "Adding a regressor lowers \(SSR\) (or leaves it equal) but also lowers
\(n - k - 1\) by one, **raising the divisor's denominator**."

**Why it is wrong:** in R̄² = 1 − [SSR/(n−k−1)]/[SST/(n−1)], the quantity
n − k − 1 *is* the denominator of the term being discussed. The clause therefore
says the denominator both falls ("lowers n − k − 1 by one") and rises ("raising the
divisor's denominator") in the same breath. What actually rises is the ratio
SSR/(n−k−1). The very next sentence states the mechanism correctly ("If the fall in
SSR is proportionally smaller than the fall in degrees of freedom, SSR/(n−k−1) rises
and R̄² falls"), so the mathematics of the solution is right; only this clause is
garbled.

**Classification:** optional-improvement (clarity). It cannot mislead a reader who
finishes the paragraph, but it will stop a careful one.

**Suggested fix (needs a second opinion — rewording):**
`lowers \(n - k - 1\) by one, raising the divisor's denominator.` →
`lowers \(n - k - 1\) by one, which pushes the ratio \(SSR/(n-k-1)\) up.`

---

### B-y2-econ1-a-002 — OVB expectation stated with the population auxiliary slope (low)

**File:** `content/year-2/econometrics-1/lesson-03-multiple-regression-ovb.html`,
"Formal definition" box, the OVB paragraph (lines 61–65).

**On disk:** "Then, as an exact algebraic identity in any sample,
β̃₁ = β̂₁ + β̂₂δ̂₁ … Taking expectations under the assumptions above,
E[β̃₁] = β₁ + β₂δ₁ … with δ₁ the population slope of x₂ on x₁."

**The issue:** conditioning on X gives E[β̃₁ | X] = β₁ + β₂**δ̂₁** — the *sample*
auxiliary slope, which is what Wooldridge (Ch. 3.3) writes. Taking the unconditional
expectation gives β₁ + β₂E[δ̂₁], and E[δ̂₁] ≠ δ₁ in a finite sample because δ̂₁ is a
ratio of sample moments. The statement as written is exactly right only if the x's
are treated as fixed in repeated samples, or read as a probability limit rather than
an expectation. The page's own worked examples use the correct language ("the short
regression **converges to** 0.08"), so this is a slip of notation in the definition
box rather than a wrong idea being taught.

**Classification:** optional-improvement. A Year-2 exam answer that wrote E[·] with
a population δ₁ without stating "treating the regressors as fixed" could lose a
mark, which is why it is recorded.

**Suggested fix (needs a second opinion — changes what the box claims):** either add
"treating the regressors as fixed in repeated samples" to the sentence, or restate
the second display as a probability limit, `plim β̃₁ = β₁ + β₂δ₁`.

---

### B-y2-econ1-a-003 — "40 years of daily data … t = 5" holds only for an index-fund-sized tracking error, and the "daily" is doing no work (low)

**File:** `content/year-2/econometrics-1/lesson-04-inference.html`, Applied EFDS
example, Step 6 (line 155).

**On disk:** "The mirror-image trap: with 40 years of daily data, a fee-sized alpha
of 0.02% per month can carry \(t = 5\). Statistically overwhelming, economically
irrelevant."

**What I computed.** For a monthly alpha of 0.02% estimated over a 40-year span
(480 months), t = α/(σ_resid,month/√480). Recomputed:

| annualised residual (tracking-error) volatility | implied t |
|---|---|
| 0.30% | **5.06** |
| 1.0% | 1.52 |
| 3.0% | 0.51 |
| 5.0% | 0.30 |
| 8.0% | 0.19 |

Inverting: t = 5 requires SE(α̂) = 0.004% per month, i.e. a residual volatility of
0.0876% per month = **0.304% annualised**. That is index-fund tracking error, not a
typical active fund (3–8% annualised residual vol), where the same alpha gives
t ≈ 0.2–0.5. So the claim is defensible for exactly one unstated special case.

The second, more pedagogical problem is the word **daily**. The t-statistic on a
mean (and an alpha is a mean) scales with the square root of the calendar *span*,
not the number of observations inside it: sampling the same 40 years daily rather
than monthly shrinks the per-period alpha and the per-period standard error by the
same factor and leaves t unchanged. Placed two sentences after "the standard error
shrinks like 1/√n", "40 years of daily data" invites the reader to compute
n ≈ 10 000 and conclude the SE has fallen 100-fold. Doing that naively with
monthly-scale inputs gives t ≈ 1.39, not 5 — the classic Merton (1980)
frequency-does-not-help-estimate-means fallacy, which is a standard quant interview
topic and which the rest of this lesson otherwise handles well.

**Classification:** optional-improvement, not a confirmed defect — the headline
number *is* reachable, and the surrounding pedagogical point (large n makes trivial
effects significant) is correct.

**Suggested fix (needs a second opinion — changes the illustration):** restate in
terms of span and residual volatility rather than frequency, e.g.
`with 40 years of data on a fund whose tracking error is only 0.3% a year, a
fee-sized alpha of 0.02% per month carries \(t \approx 5\)` — and, if worth the
space, add the one-line warning that sampling more often within the same span does
not sharpen an estimate of a mean.

---

### B-y2-econ1-a-004 — "Lesson N of 8" is stale; the module now has 9 lessons (low, cross-batch)

**Files:** all four batch pages, line 24 (and, outside this batch,
`lesson-05` … `lesson-08`).

**On disk:** `<p class="lesson-meta">Econometrics 1 · Lesson 1 of 8 · ~40 minutes</p>`
(and 2 of 8, 3 of 8, 4 of 8).

**Evidence:** `content/year-2/econometrics-1.html` lines 58–66 list **nine** lessons,
`lesson-09-matrix-ols-partialling-out.html` exists (584 lines) and is linked from the
hub. That page carries no `lesson-meta` line at all, so the counter was never
updated when it was added. A learner working from the hub sees nine lessons while
every page insists there are eight.

**Classification:** confirmed-defect (metadata), low severity. Flagged rather than
fixed here because (a) it is read-only phase, and (b) four of the eight affected
pages are outside this batch, so the change must be made in one sweep — and it
requires a decision on whether lesson 09 (a Stage-A addition appended after the
lesson-08 capstone) is meant to be counted in the sequence or presented as an
appendix. That decision is why `fixIsObvious` is false.

---

## What was checked and found clean (so it is not re-checked later)

- 297 numerical quantities across the four pages, recomputed from raw inputs.
- 20 quiz items solved independently before the key was read; **20/20 agreement**,
  and in every case the stored `explain` text recomputes the same quantity the stem
  asks for and is consistent with the keyed choice.
- All 8 t critical values and both F critical values in the two tables/uses.
- All 11 stated p-values (t and F), each recomputed to at least 4 significant figures.
- Both `.pyrunner` blocks executed; both reproduce the lesson values.
- The three "constructed to be exact" datasets (lesson 1 applied, lesson 3
  intermediate, lesson 3 applied, lesson 3 solution 2) were each verified row by row
  against their stated generating equations, and the recovered coefficients were
  confirmed with an independent least-squares solve.
- Cross-page consistency: lesson 4's intermediate example uses lesson 2's simple
  example data and reports identical coefficients.
- Conceptual claims spot-audited for direction-of-effect and missing hypotheses:
  the correlation/causation taxonomy, the CEF/BLP distinction, the OVB sign table
  (all four cells), FWL, the dummy-variable trap, R² vs adjusted R², the
  p-value and confidence-interval interpretations, the CAPM minimum-variance hedge
  ratio, the forecast-efficiency null of 1, and the "residuals sum to zero only with
  an intercept" caveat. No direction-of-effect error and no theorem quoted without
  its hypotheses were found.
