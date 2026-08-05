# Stage B subject-matter verification — batch `y1-hubs-a`

**Scope:** the five Year 1 module hub pages listed below, verified end to end. None had
previously had an independent subject-matter check.

**Date:** 5 August 2026
**Mode:** read-only. Nothing under `content/` was edited; `tools/build.py` and
`tools/run_code_examples.py` were not run (every code block was executed by hand instead).

| Page | Numeric assertions recomputed | Quiz items solved independently | Key disagreements |
|---|---|---|---|
| `mathematical-foundations.html` | 98 | 5 | 0 |
| `probability-and-statistics.html` | 72 | 5 | 0 |
| `macroeconomics-1.html` | 78 | 5 | 0 |
| `microeconomics-1.html` | 66 | 5 | 0 |
| `big-issues-in-economics-and-finance.html` | 74 | 5 | 0 |
| **Total** | **388** | **25** | **0** |

**Method.** Every determinant, eigenvalue, eigenvector, gradient, Hessian entry, minimum
value, rank, covariance, portfolio variance, standard error, z and t statistic, p-value,
critical value, MLE, binomial tail, steady-state capital/output/consumption, golden-rule
quantity, IS equilibrium, multiplier, Phillips-curve path, MRS, monopoly quantity/price/
profit/deadweight loss, elasticity, tax-incidence split, Gini (both by formula and by
trapezium), leverage amplification, fire-sale size, discount factor and present value on
the five pages was recomputed in `python3` from the **raw premises**, never from the page's
own intermediate values. Exact fractions were checked with `fractions.Fraction`; matrix
work with `numpy`; every normal/t tail with `scipy.stats`. All five `.pyrunner` blocks and
all three `<pre><code>` blocks were executed verbatim; the one seeded simulation was re-run
from `random.seed(42)`. All 25 quiz questions were solved from the stem alone before the
stored `answer` index or the `explain` text was read.

**Result.** No numerical error was found on any of the five pages. Every displayed number,
every intermediate step, every `expected-output` block and every stored quiz key is correct.
Three findings are recorded: two conceptual (a theorem stated without its hypothesis, and an
overstated reading of a marginal confidence interval) and one internal-agreement nit in a
quiz stem. Details below.

---

## 1. `content/year-1/mathematical-foundations.html`

### 1.1 Mini-lesson 1 — linear independence and rank

| Claim on page | Recomputed |
|---|---|
| `2*v1 + v2 = (4,5,6)` | `[4 5 6]` — identical |
| system `a+2b=4, 2a+b=5, 3a=6` → `a=2, b=1` | solved independently: `a=2, b=1`; residual check `2(2)+1=5` holds |
| rank of `[v1 v2 v3]` = 2 | `np.linalg.matrix_rank` → 2 |
| Solution 1: `det[[1,2],[1,3]] = 1` | `1*3 − 2*1 = 1`; the alternative `c₁+2c₂=0, c₁+3c₂=0 ⇒ c=0` argument is also correct |
| Solution 2: rank of `[[1,2],[2,4],[3,6]]` = 1 | `matrix_rank` → 1; `min(3,2)=2` bound stated correctly |

Code block executed verbatim. Printed `[4 5 6]` then `2` — an exact match to the
`expected-output` block.

### 1.2 Mini-lesson 2 — eigenvalues and eigenvectors

Characteristic polynomial recomputed from scratch: `(4−λ)(3−λ) − 2 = λ² − 7λ + 10`. Page
agrees. `tr A = 7`, `det A = 12 − 2 = 10`; eigenvalues `5, 2` (numpy: `5+0j, 2+0j`).
Eigenvector verifications recomputed: `A(1,1) = (5,5) = 5(1,1)` ✓ and
`A(1,−2) = (2,−4) = 2(1,−2)` ✓.

`.pyrunner` block executed verbatim → `trace=7, det=10, eigenvalues: 5.0, 2.0`, an exact
match to the `expected-output` block (including the float formatting).

Practice Solution 1: `(3−λ)² − 1 = λ² − 6λ + 8 = (λ−4)(λ−2)`; numpy eigenvalues `4, 2`;
`tr B = 6`, `det B = 8`; `B(1,1) = (4,4)` and `B(1,−1) = (2,−2)` — all confirmed.
Practice Solution 2 (diagonal matrix, eigenvalues read off, eigenvectors `(1,0)`, `(0,1)`) —
correct.

**Finding B-y1-hubs-a-001** is in this section (Solution 1's closing sentence). See §6.

### 1.3 Mini-lesson 3 — gradients, Hessians, convexity

Partials recomputed by hand from `f = x² + xy + 2y² − 4x − 5y`: `f_x = 2x + y − 4`,
`f_y = x + 4y − 5` — page agrees. Solving `2x + y = 4`, `x + 4y = 5` independently:
`x = 11/7`, `y = 6/7` (exact, via `Fraction`), matching the page and matching
`np.linalg.solve` → `[1.57142857 0.85714286]`.

Hessian `[[2,1],[1,4]]`; leading minors `2 > 0` and `det = 7 > 0`; `eigvalsh` →
`[1.58578644 4.41421356]`, i.e. `3 ∓ √2` — the page's `4.414` and `1.586` are correct.

Minimum value recomputed exactly in fractions: `121/49 + 66/49 + 72/49 − 44/7 − 30/7
= 259/49 − 518/49 = −259/49 = −37/7 = −5.285714285714286`. Every one of the six displayed
fractional terms is right, and the float matches the code block's
`-5.285714285714286` exactly. The code block's full printed line matches its
`expected-output` character for character.

Practice Solution 1: `g_x = 6x − y`, `g_y = 4y − x`; `23x = 0 ⇒ (0,0)`; `H = [[6,−1],[−1,4]]`,
`det = 23` — all confirmed. Solution 2: `H = [[2,0],[0,−2]]`, eigenvalues `±2`,
`det = −4 < 0`, saddle — confirmed, with the correct `h(t,0)=t²` / `h(0,t)=−t²` illustration.

### 1.4 Key definitions, formula table, common mistakes

All nine formula-table rows checked against first principles (2×2 determinant, characteristic
equation, trace/determinant identities, the 2×2 quadratic formula for eigenvalues, gradient,
second-order Taylor, the PD/ND/indefinite test, `w'Σw`, geometric series with `|r|<1`).
All correct, including the correct restriction `|r| < 1` on the geometric series and the
correct "always real for symmetric A" note.

Common-mistakes box: `det[[−2,0],[0,−3]] = 6 > 0` yet a maximum ✓; dropping `f_xy`
turns `det H = 7` into `8` ✓ (`2×4 = 8`); a 3×3 all-ones matrix has rank 1 ✓.

### 1.5 Quiz — solved independently before reading the keys

| # | My independent answer | Stored key | Match |
|---|---|---|---|
| 1 | index 1 — `(2,4) = 2(1,2)` | 1 | ✓ |
| 2 | rank 2 (row 2 = 2×row 1; row 3 independent) | 2 | ✓ |
| 3 | larger eigenvalue 4 | 4 | ✓ |
| 4 | index 0 — PD Hessian, constant ⇒ strictly convex ⇒ global min | 0 | ✓ |
| 5 | `det H = 8 − 1 = 7` | 7 | ✓ |

Explanations independently verified: Q1's dets (`1`, `−2`, `5`) are all correct; Q2's
"a multiple `c(1,2,3)` with first entry 1 forces `c=1`" argument is valid; Q3's trace/det
check is right; Q4's `det H = 7` agrees with Q5. The `patterns` arrays place `null` at the
correct index in both MC items.

### 1.6 Applied case study — the covariance matrix

| Quantity | Page | Recomputed |
|---|---|---|
| σ_AB | 0.018 | `0.3 × 0.20 × 0.30 = 0.018` |
| Σ | `[[0.04, 0.018],[0.018, 0.09]]` | identical |
| 50/50 variance | `0.01 + 0.0225 + 0.009 = 0.0415` | `w'Σw = 0.0415` (each of the three terms confirmed) |
| 50/50 volatility | ≈ 20.37% | `√0.0415 = 0.2037155` |
| w* | `0.072/0.094 ≈ 0.766` | `0.7659574` |
| min-var volatility | ≈ 18.67% | `0.1866844` |
| eigenvalues of Σ | ≈ 0.0958, 0.0342 | `0.09580584`, `0.03419416`; sum `0.13` = trace ✓ |

The interpretive claims — that 20.37% is "barely more than asset A alone", that 18.67% is
"below either asset's own volatility" (A = 20%, B = 30%), and that positive definiteness
means every non-zero weight vector has strictly positive variance — are all correct.

### 1.7 Non-numeric checks

Assessment weights sum to 100 (30 + 70). The lesson roster lists six lessons and all six
files exist in `content/year-1/mathematical-foundations/`. Definitions of linear independence,
rank, eigenvalue, gradient, Hessian, positive definiteness, convexity and convergence are
all correctly stated, including the ε–N definition of a limit.

---

## 2. `content/year-1/probability-and-statistics.html`

### 2.1 Mini-lesson 1 — sampling distributions and the CLT

| Step | Page | Recomputed |
|---|---|---|
| SE | `1.2/√252 ≈ 0.0756%` | `0.07559289` |
| z | `≈ −0.6614` | `−0.66143783` |
| `Φ(0.6614)` | `≈ 0.7458` | `0.74582209` (and `0.74583421` at the unrounded z) |
| verdict | "roughly 74.6%", "1-in-4 chance of a down year" | `1 − 0.7458 = 0.2542` ✓ |

The CLT statement is correctly hypothesised (independent draws, finite variance) and the
`Var(X̄) = σ²/n` justification ("dividing by n divides the variance by n²") is right.

**Seeded simulation re-run from `random.seed(42)`**, verbatim, in a fresh interpreter:

```
mean of sample means: 3.5007   (theory: 3.5000)
sd of sample means:   0.3100   (theory: 0.3118)
```

Character-for-character identical to the `expected-output` block. The theoretical
`√(35/12/30) = 0.311805` is also correct (a fair die has variance 35/12).

Practice Solution 1: `SE = 1`, `P(|Z| ≤ 1) = 0.6826895`, `Φ(1) = 0.8413447` ✓.
Practice Solution 2: `SE = 1`, `1 − Φ(2) = 0.0227501` ≈ 2.3% ✓.

### 2.2 Mini-lesson 2 — confidence intervals and tests

`SE = 2.4/6 = 0.4`. z-interval `0.8 ± 0.784 = (0.016, 1.584)` — recomputed `(0.016, 1.584)` ✓.
`z = 2.00`; two-sided p `= 2(1 − Φ(2)) = 0.04550026` ✓ (`< 0.05`).
`t₀.₉₇₅,₃₅ = 2.0301079` — the page's `≈ 2.030` ✓; half-width `0.8120432`; interval
`(−0.0120432, 1.6120432)` → the page's `(−0.012, 1.612)` ✓, which does contain zero.

The Step 4 reading is sound: with monthly mean 0.8% and s.d. 2.4%, the implied annualised
Sharpe is ≈ 1.15 and the t-statistic is exactly `0.3333 × √36 = 2.0` — "on a knife edge" is
the right description, and the refusal to declare either "skill" or "no skill" is correct.

Practice Solution 1: `SE = 2`, `z = 1.5`, `p = 2(1 − Φ(1.5)) = 0.1336144`, `Φ(1.5) = 0.9331928` ✓.
Practice Solution 2: `50 ± 1.96 = (48.04, 51.96)` ✓, with a correct frequentist gloss.

### 2.3 Mini-lesson 3 — maximum likelihood

The Bernoulli/binomial derivation was reproduced independently: `ℓ'(p) = 60/p − 340/(1−p) = 0
⇒ 60 − 400p = 0 ⇒ p̂ = 0.15`; `ℓ''(p) < 0` on `(0,1)` so the log-likelihood is strictly
concave — all correct, and the generalisation to `k/n` is right.
`SE = √(0.15 × 0.85/400) = 0.01785357` → page's `≈ 0.0179` ✓.
`0.15 ± 1.96 × SE = (0.115007, 0.184993)` → page's `(0.115, 0.185)` ✓, and
`1.96 × SE = 0.03499` → "about ±3.5 percentage points" ✓.

Practice Solution 1: `36/90 = 0.4`; `SE = √(0.24/90) = 0.05163978` ✓ (page: 0.0516);
interval `(0.298786, 0.501214)` — page rounds to `(0.30, 0.50)` ✓.
**Finding B-y1-hubs-a-002** is the closing clause of this solution. See §6.

Practice Solution 2: mean 5; deviations `−3,−1,1,3`; squares `9,1,1,9`; sum 20;
MLE variance `20/4 = 5`, `√5 = 2.2360680` ✓; unbiased `20/3 = 6.6667` ✓. The bias
direction ("biased downwards for σ²") is correct.

### 2.4 Quiz — solved independently before reading the keys

| # | My independent answer | Stored key | Match |
|---|---|---|---|
| 1 | `SE = 8/8 = 1` | 1 | ✓ |
| 2 | index 1 | 1 | ✓ |
| 3 | `z = (52−50)/1 = 2` | 2 | ✓ |
| 4 | index 2 | 2 | ✓ |
| 5 | `27/180 = 0.15` | 0.15 | ✓ |

Explanations verified: Q3's distractor arithmetic `2/8 = 0.25` is right; Q5's algebra
`k(1−p) = (n−k)p ⇒ k = np` is right; Q4's interval `(0.02%, 1.58%)` and midpoint `0.8%`
are consistent with Mini-lesson 2's `(0.016, 1.584)`.

### 2.5 Applied case study — Kupiec-style VaR backtest

`.pyrunner` executed verbatim:

```
expected exceptions: 2.5
P(X >= 7) = 0.0137
```

Exact match to the `expected-output` block; my independent binomial tail is
`0.013701447855`. The loop bound is correct (`range(seen)` gives `P(X ≤ 6)`, so
`1 − cdf = P(X ≥ 7)`). The `seen = 5` variant gives `0.1078124` — the page's "about 0.108" ✓.
The one-tailed reject-at-5% conclusion follows.

### 2.6 Non-numeric checks

Assessment weights sum to 100 (30 + 70). Six lessons listed, six files present. All nine
formula-table rows and all nine key definitions are correctly stated, including the p-value
definition, the "estimator vs estimate" distinction and the Type I/II error definitions.
The common-mistakes box is accurate, including "using σ where σ/√n belongs makes every
interval √n times too wide".

---

## 3. `content/year-1/macroeconomics-1.html`

### 3.1 Mini-lesson 1 — Solow

| Step | Page | Recomputed |
|---|---|---|
| `s/(n+δ)` | 4 | `0.24/0.06 = 4` |
| exponent `1/(1−α)` | 3/2 | 3/2 |
| `k*` | 8 | `4^1.5 = 8.0` |
| `y*` | 2 | `8^(1/3) = 2.0` |
| `c*` | 1.52 | `0.76 × 2 = 1.52` |
| steady-state check | `0.48 = 0.48` | investment `0.48`, drain `0.48` |
| `s_gold` | `α = 1/3` | confirmed analytically |
| `k_gold` | `0.18^(−3/2) ≈ 13.09` | `13.0945700` |
| `y_gold` | `0.18^(−1/2) ≈ 2.357` | `2.3570226` |
| `c_gold` | `2.357 − 0.786 = 1.571` | `1.5713484` (cross-checked as `(1−α)y_gold`) |

The direction of the golden-rule comparison is right: `s = 0.24 < 1/3`, so the economy is
below the golden rule and dynamically efficient — raising `s` costs consumption now and
raises it permanently. Correct.

Practice Solution 1: `k* = 4² = 16`, `y* = 4`, `c* = 2.8`, investment `1.2` = drain `1.2` ✓.
Practice Solution 2: `0.3 × 2 = 0.6 > 0.48` ✓; the level-vs-growth conclusion is the correct
Solow result.

### 3.2 Mini-lesson 2 — IS–MP

Collected independently: `Y = 0.7Y + 86 − 400r ⇒ 0.3Y = 86 − 400r`.

| Item | Page | Recomputed |
|---|---|---|
| `Y` at `r = 0.05` | 220 | `66/0.3 = 220.0` |
| multiplier | `3.33` | `1/0.3 = 3.3333` |
| `ΔG = +3` | `Y = 230` | re-solved from raw premises: `230.0` |
| `r = 0.08` | `Y = 180` | `54/0.3 = 180.0` |
| decomposition | `400 × 0.03 = 12`, `12/0.3 = 40` | `12.0`, `40.0` |

Practice Solution 1: `0.2Y = 95 − 500r`; at `r = 0.04`, `Y = 75/0.2 = 375` ✓; multiplier 5 ✓.
Practice Solution 2: rounds `3, 2.1, 1.47`; geometric sum `3/0.3 = 10` ✓; first three
`= 6.57`, which is 65.7% of 10 — "already two-thirds" ✓.

The IS derivation `Y = (c₀ − c₁T + Ī − br + G)/(1−c₁)` was re-derived and matches. The
"updated IS–LM" framing (central bank sets the rate, horizontal MP line) is the standard
Blanchard treatment and is described correctly.

### 3.3 Mini-lesson 3 — Phillips curve

Iterated independently from `π₀ = 2`, gap `= −1`, `α = 0.5`: `2.5, 3.0, 3.5` ✓.
Step 2 (inflation stays at 3.5% when `u` returns to `u_n`) is the correct adaptive-expectations
result. Step 3: `0.5 × Σ(u−5) = 1.5 ⇒ Σ(u−5) = 3` point-years ✓; both illustrative paths
check out (`0.5 × 1.5 × 2 = 1.5`; `0.5 × 3 × 1 = 1.5`).

Practice Solution 1: `3 − 0.4(4.5 − 6) = 3 + 0.6 = 3.6` ✓ (double negative handled correctly).
Practice Solution 2: anchored `π^e = 2` gives `2.5` in every year ✓, with the correct
"no acceleration, immediate return" conclusion.

### 3.4 Quiz — solved independently before reading the keys

| # | My independent answer | Stored key | Match |
|---|---|---|---|
| 1 | `1300+450+500+300−350 = 2200` | 2200 | ✓ |
| 2 | `k* = 2.5² = 6.25`, `y* = 2.5` | 2.5 | ✓ |
| 3 | `12/0.25 = 48` | 48 | ✓ |
| 4 | index 1 (rise continuously) | 1 | ✓ |
| 5 | index 0 | 0 | ✓ |

Explanation arithmetic verified: Q1's running sums (`1750, 2250, 2550, 2200`) are all right;
Q2's steady-state check `0.2 × 2.5 = 0.5 = 0.08 × 6.25` is right; Q3's distractor `0.75 × 12 = 9`
is right; Q5's back-reference ("a 3-point rise cut investment by 12 and output by 40") matches
Mini-lesson 2 exactly.

### 3.5 Applied case study — cross-country income

`(0.32/0.08)^((1/3)/(2/3)) = 4^0.5 = 2` ✓. The `.pyrunner` was executed verbatim:

```
saving ratio 4x -> steady-state income ratio 2.00x
needed alpha = 0.624
```

The algebra in the comment (`a/(1−a) = log(10)/log(4)`, then `a = e/(1+e)`) is correct;
`log 10/log 4 = 1.660964`, `a = 0.62419`. The economic conclusion — that capital
accumulation alone cannot generate observed 20–30× income gaps, so TFP carries the residual —
is the standard and correct reading. There is no `expected-output` block on this runner,
but that matches the platform-wide pattern for hub-page runners (see §5).

### 3.6 Non-numeric checks

Assessment weights sum to 100 (20 + 20 + 60). The "percentage points vs per cent" example
(`4% → 5%` is one point and a 25% increase) is correct. The Fisher relation is given in both
approximate and exact form correctly. All nine formula-table rows check out.

---

## 4. `content/year-1/microeconomics-1.html`

### 4.1 Mini-lesson 1 — consumer choice

MRS re-derived from scratch: `MU_x = ½x^(−1/2)y^(1/2)`, `MU_y = ½x^(1/2)y^(−1/2)`, ratio `y/x`.
Tangency `y/x = 1/2 ⇒ x = 2y`; budget `2(2y)+4y = 8y = 120 ⇒ y* = 15, x* = 30`.
Spending check `60 + 60 = 120` ✓. MRS at the bundle `15/30 = 1/2` ✓.
Utility `√450 = 21.2132` → page's `≈ 21.21` ✓. Cobb–Douglas shortcut `0.5 × 120/2 = 30` ✓.

Practice Solution 1: general MRS `(a/b)(y/x) = 2y/x` ✓; tangency `2y/x = 1/2 ⇒ x = 4y`;
`30y = 90 ⇒ y* = 3, x* = 12` ✓. Share rule `(2/3)(90)/5 = 12` and `(1/3)(90)/10 = 3` ✓.
Spending `60 + 30 = 90` ✓.
Practice Solution 2: `(60, 30)`; `2(60) + 4(30) = 240` ✓. The homotheticity /
degree-one-homogeneity-in-income claim is correct.

### 4.2 Mini-lesson 2 — market power

| Step | Page | Recomputed |
|---|---|---|
| `MR` | `100 − 4Q` | `d(100Q − 2Q²)/dQ = 100 − 4Q` |
| `Q_m` | 20 | `80/4 = 20` |
| `P_m` | 60 | `100 − 40 = 60` |
| profit | 800 | `(60−20)(20) = 800` |
| `Q_c, P_c` | 40, 20 | `80/2 = 40`, `20` |
| DWL | 400 | `½ × 40 × 20 = 400` |
| `ε` at optimum | `−1.5` | `(−½)(60/20) = −1.5` |
| Lerner | `40/60 = 2/3` and `1/1.5 = 2/3` | both `0.6667` |

Practice: `MR = 80 − 2Q`, `Q_m = 30`, `P_m = 50`, profit `900`, `Q_c = 60`,
DWL `½ × 30 × 30 = 450` — all confirmed.

The Lerner derivation, the "same intercept, twice the slope" rule for linear demand, and the
elastic-portion result are all correctly stated.

### 4.3 Mini-lesson 3 — Nash equilibrium

The 2×2 matrix was solved independently by best-response marking before reading the page's
steps. A's best reply to Hold is Cut (14 > 10); to Cut is Cut (5 > 2) — Cut dominant.
Symmetric for B. Unique Nash `(Cut, Cut) = (5,5)` ✓. Deviation gains `14 − 10 = 4` and
`5 − 2 = 3` ✓. Joint profit destroyed `2(10 − 5) = 10` ✓ (joint 20 at (Hold,Hold) vs 10).

Practice: coordination game with `(8,8)`, `(5,5)`, `(0,0)` off-diagonal. I found the same two
pure-strategy equilibria `(X,X)` and `(Y,Y)`, neither strategy dominant, `(X,X)`
Pareto-dominating `(Y,Y)` — matching the solution exactly.

### 4.4 Quiz — solved independently before reading the keys

| # | My independent answer | Stored key | Match |
|---|---|---|---|
| 1 | `0.4 × 200/4 = 20` | 20 | ✓ |
| 2 | index 1 | 1 | ✓ |
| 3 | `Q_m = 25`, `P_m = 35` | 35 | ✓ |
| 4 | index 1 | 1 | ✓ |
| 5 | index 1 | 1 | ✓ |

Explanations verified: Q2's equivalent form `MU_x/p_x = MU_y/p_y` is correct; Q3's
"price comes from the demand curve, not from MR" is correct and the competitive benchmark
`P = 10` is right; Q5's back-reference to "14 against 10" matches the mini-lesson matrix.

### 4.5 Applied case study — £5 unit tax

| Step | Page | Recomputed |
|---|---|---|
| pre-tax | `P* = 25`, `Q* = 50` | `125/5 = 25`; `100 − 50 = 50` (supply check `75 − 25 = 50`) |
| post-tax supply | `Q_s = 3P − 40` | `3(P−5) − 25 = 3P − 40` |
| buyer price | 28 | `140/5 = 28` |
| quantity | 44 | `100 − 56 = 44` (supply check `3(23) − 25 = 44`) |
| seller receipt | 23 | `28 − 5 = 23` |
| incidence | buyers 3, sellers 2 | `28 − 25 = 3`; `25 − 23 = 2`; share `3/5` = `slope_S/(slope_S+slope_D) = 3/5` |
| revenue | 220 | `5 × 44 = 220` |
| DWL | 15 | `½ × 5 × 6 = 15` |

`.pyrunner` executed verbatim (the `Fraction`-in-`Fraction` construction works):

```
pre-tax:  P = 25, Q = 50
post-tax: buyers pay 28, sellers keep 23, Q = 44
incidence: buyers 3 of 5, sellers 2 of 5
revenue = 220, deadweight loss = 15
```

The incidence reasoning is the right way round: demand (slope 2) is the less responsive side
and bears the larger share (3/5).

### 4.6 Non-numeric checks

Assessment weights sum to 100 (20 + 10 + 70). All seven formula-table rows and all five key
definitions are correctly stated, including the legal-vs-economic incidence point and the
"MR = MC pins down quantity, price is read off demand" warning.

---

## 5. `content/year-1/big-issues-in-economics-and-finance.html`

### 5.1 Core lesson A — Lorenz and Gini

Incomes `5, 10, 15, 30, 40`, total 100. Cumulative `5, 15, 30, 60, 100` → shares
`0.05, 0.15, 0.30, 0.60, 1.00` ✓ (so the poorest 60% hold 30%, and the top person 40% ✓).

Rank-weighted sum recomputed term by term: `5 + 20 + 45 + 120 + 200 = 390` ✓.
`G = 780/500 − 1.2 = 0.36`; my independent implementation of the discrete formula returns
`0.36`.

Trapezium cross-check recomputed independently: strip areas
`0.005, 0.020, 0.045, 0.090, 0.160`, sum `0.32`, `G = 1 − 0.64 = 0.36` — every strip matches
the page. Two independent routes agree, as claimed.

Practice Solution 1 (`10, 10, 20, 60`): rank sum `330`; `G = 660/400 − 1.25 = 0.40`
(my implementation: `0.40`). Trapezium strips `0.0125, 0.0375, 0.075, 0.175`, sum `0.30`,
`G = 0.40` ✓ — all four strip areas confirmed.
Practice Solution 2 (`0,0,0,0,100`): rank sum `500`, `G = 2 − 1.2 = 0.8 = (n−1)/n` ✓;
the explanation of why the discrete maximum is `(n−1)/n` rather than 1 is correct.

Definitional checks: `G = 1 − 2∫L` is exactly twice the area between diagonal and Lorenz
curve ✓; the Lorenz curve properties (from `(0,0)` to `(1,1)`, never above the diagonal,
convex) are correctly stated. The orientation figures (UK ≈ 0.36 post-tax-and-transfer, most
equal advanced economies near 0.25, most unequal large economies above 0.5) are all in the
right range and appropriately hedged.

### 5.2 Core lesson B — leverage

| Item | Page | Recomputed |
|---|---|---|
| `λ` | `100/5 = 20` | 20.0 |
| equity after 3% fall | 2 | `97 − 95 = 2` |
| equity loss | 60% | `(5−2)/5 = 0.60 = λf = 20 × 0.03` |
| wipe-out at `f = 1/λ` | 0 | `100 × 0.95 − 95 = 0.0` |
| permitted assets | 40 | `20 × 2 = 40` |
| sales | 57 | `97 − 40 = 57` |
| resulting debt | 38 | `95 − 57 = 38`; `40 − 38 = 2`; `40/2 = 20` ✓ |
| balance-sheet shrinkage | `57/97 = 58.8%` | `0.5876289` |

The algebra `E' = A(1−f) − D = E − fA` and `(E−E')/E = λf` was re-derived and is correct.

Practice Solution 1: `D = 96`; after a 2% fall `A = 98`, `E = 2`, loss `50% = 25 × 0.02` ✓;
permitted assets `50`, sales `48`, debt `48`, `50/2 = 25` ✓; `50/98 = 51.0%` — "roughly half"
✓.

### 5.3 Core lesson C — discounting

| Rate | Page factor | Recomputed | Page PV | Recomputed PV |
|---|---|---|---|---|
| 1% | 2.7048 | `2.7048138` | £36.97 | `36.9711` |
| 4% | 50.5049 | `50.5049482` | £1.98 | `1.9800` |
| 7% | 867.72 | `867.7163` | £0.12 | `0.11524` |

Ratio of the 1% to the 7% valuation: `320.80` — the page's "roughly 320" ✓.

Practice Solution 1: `(1.02)^50 = 2.6915880` → page's `2.6916` at four d.p. ✓;
`1000/2.6916 = 371.526` → `£371.53` ✓ (the exact-factor value `371.528` also rounds to
371.53). The rule-of-72 sense check is right: `72/2 = 36` and the exact doubling time at 2%
is `35.0028` years.

The Ramsey decomposition `r = δ + ηg` is correctly stated, and the Stern (`δ ≈ 0`,
`r ≈ 1.4%`) versus Nordhaus (`4–5%`) contrast is historically accurate and correctly framed
as an ethical rather than an arithmetic disagreement. Solution 2's Weitzman fat-tail objection
is correctly attributed and correctly limited.

### 5.4 Quiz — solved independently before reading the keys

| # | My independent answer | Stored key | Match |
|---|---|---|---|
| 1 | `G = 460/300 − 4/3 = 0.20` | 0.20 | ✓ |
| 2 | `30 × 2% = 60%` | 60 | ✓ |
| 3 | index 2 | 2 | ✓ |
| 4 | `1000/1.02^50 = 371.53` | 371.53 | ✓ |
| 5 | index 1 | 1 | ✓ |

Q1's trapezium cross-check in the explanation was verified independently: Lorenz points
`0.2, 0.5, 1.0` at thirds give strip areas `0.03333, 0.116667, 0.25`, total `0.4`, and
`1 − 2(0.4) = 0.20` ✓. Q4's distractor arithmetic is also right: `1000 × 2.691588 = 2691.59`
and simple interest gives `1000/2 = 500`. **Finding B-y1-hubs-a-003** concerns Q4's stem.
See §6.

### 5.5 Applied data exercise — COVID-19

`.pyrunner` executed verbatim:

```
Peak-to-trough fall: -22.4%
Growth needed to recover: 28.9%
```

Both match the prose. The recovery-asymmetry rule `f/(1−f)` was checked at three points:
`0.224/0.776 = 0.28866` (28.9% ✓), `0.2/0.8 = 0.25` ✓, `0.5/0.5 = 1.0` ✓. The index path is
explicitly labelled stylised, and the "no peacetime precedent" claim is correctly hedged.

### 5.6 Non-numeric checks

Assessment weights sum to 100 (30 + 70). Every `pattern` / `patterns` id used across all five
pages (`sign-error`, `conditions-ignored`, `algebra-slip`, `notation-misread`,
`probability-misinterpretation`, `causal-misinterpretation`, `units-scaling`,
`compounding-convention`) exists in `data/mistake-patterns.js`, and in every MC item the
`null` entry sits at the index of the stored correct answer.

---

## 6. Findings

### B-y1-hubs-a-001 — eigenvector orthogonality stated without its hypothesis

**File:** `content/year-1/mathematical-foundations.html`
**Location:** Mini-lesson 2, Practice Solution 1, final sentence (line 187):
"Note the two eigenvectors are perpendicular — **always true for a symmetric matrix**."

**Severity:** low · **Classification:** confirmed-defect · **fixIsObvious:** false

**Evidence.** The theorem is: eigenvectors of a real symmetric matrix belonging to
*distinct* eigenvalues are orthogonal. Without that hypothesis the claim is false.
Counter-example computed: `I₂` is symmetric; `(1,0)` and `(1,1)` are both eigenvectors
(eigenvalue 1 each), and `(1,0)·(1,1) = 1 ≠ 0`. More generally any symmetric matrix with a
repeated eigenvalue admits non-orthogonal eigenvector pairs (an orthogonal *basis* exists,
but arbitrary eigenvectors need not be orthogonal).

The claim is harmless for the matrix at hand (`B = [[3,1],[1,3]]` has distinct eigenvalues
4 and 2), but the wording "always true for a symmetric matrix" is exactly the
conditions-ignored failure mode this page's own common-mistakes box trains against, and the
page elsewhere is careful to state hypotheses.

**Proposed fix** (wording change — needs a second opinion because it lengthens a solution):
`always true for a symmetric matrix` → `always true for a symmetric matrix when the
eigenvalues are distinct`.

---

### B-y1-hubs-a-002 — "comfortably contains 0.5" overstates a knife-edge interval

**File:** `content/year-1/probability-and-statistics.html`
**Location:** Mini-lesson 3, Practice Solution 1 (line 211), final clause:
"the 95% interval `0.4 ± 1.96 × 0.0516 ≈ (0.30, 0.50)` **comfortably contains 0.5**, so 90
tosses cannot convict this coin of bias."

**Severity:** low · **Classification:** confirmed-defect · **fixIsObvious:** false

**Evidence.** Recomputed: `SE = √(0.4 × 0.6/90) = 0.05163978`; `1.96 × SE = 0.1012140`;
interval `= (0.2987860, 0.5012140)`. The value 0.5 sits inside the interval by `0.0012140`,
which is **1.2% of the interval's half-width** — i.e. essentially on the boundary, the
opposite of "comfortably". Independent tests of `H₀: p = 0.5` confirm this is marginal, not
comfortable:

* normal approximation: `z = (0.4 − 0.5)/√(0.25/90) = −1.8974`, two-sided `p = 0.0578`;
* exact binomial (`scipy.stats.binomtest(36, 90, 0.5)`): two-sided `p = 0.0725`.

The *verdict* ("cannot convict this coin of bias") is correct — the test does not reject at
5% — but the adverb teaches the learner to read a p ≈ 0.06 result as clearly consistent with
fairness. That is the same overreading the page's own Mini-lesson 2 Step 4 ("36 observations
cannot settle the question") and its common-mistakes box ("'Not significant' read as 'no
effect'") explicitly warn against, so the page contradicts its own standard.

**Proposed fix** (rewording — needs a second opinion because it changes the pedagogical
point): `comfortably contains 0.5, so 90 tosses cannot convict this coin of bias`
→ `only just contains 0.5 (the upper limit is 0.5012), so 90 tosses fail to convict this
coin of bias — but only barely: the two-sided p-value against \(p=0.5\) is about 0.06`.

---

### B-y1-hubs-a-003 — quiz stem asks for the nearest pound but the key stores pence

**File:** `content/year-1/big-issues-in-economics-and-finance.html`
**Location:** confidence-check quiz, question 4 (line 256–259).
Stem: "Compute the present value of £1,000 of climate damage 50 years from now at a 2%
annual discount rate **(nearest pound)**." Stored `"answer": 371.53`, `"tolerance": 1`.

**Severity:** low · **Classification:** optional-improvement · **fixIsObvious:** false

**Evidence.** The correct value is `1000/1.02^50 = 371.5279` (or `371.5262` via the page's
four-d.p. factor). Rounded to the nearest pound, as the stem instructs, the answer is
**372**; the stored key is **371.53**, and the explanation also reports £371.53. No learner is
marked wrong — `tolerance: 1` accepts anything in `(370.53, 372.53)`, so both 372 and 371.53
pass — so this is a presentation inconsistency rather than a marking error. It is reported
only because Stage B checks that stem, key and explanation agree.

**Proposed fix:** either drop `(nearest pound)` from the stem, or change it to `(to the
nearest penny)`. Which one is a judgement call about the intended difficulty, hence not
marked obvious.

---

## 7. Candidate findings considered and rejected

Recorded so a later pass does not re-litigate them.

1. **Micro, "a profit-maximising monopolist *always* prices on the elastic portion of
   demand".** Strictly this needs `MC > 0` (with `MC = 0` the optimum is at `|ε| = 1`
   exactly). The page's own justification — "raising the price would raise revenue *and cut
   costs*" — already presupposes positive marginal cost, so the passage is internally
   consistent, and the statement is standard in Varian and Pindyck. Not a defect.
2. **Macro, "each relaxation shrinks it" (the multiplier).** True for opening the economy,
   for income-dependent taxes and for price flexibility; a central bank that holds the rate
   fixed is the model's own baseline, so the sentence is consistent with the IS–MP setup
   presented. A teaching heuristic, correctly scoped. Not a defect.
3. **Macro, the central bank setting the *real* rate `r`.** Blanchard's updated IS–LM has the
   bank set the nominal policy rate, with `r = i − π^e`. The page's simplification is
   universal at this level and is not misleading about any result derived from it. Not a defect.
4. **Missing `expected-output` blocks on the macro, micro and big-issues `.pyrunner`
   widgets.** Verified this is the platform-wide pattern, not a per-page omission:
   `accounting.html` (1 runner, 0 expected) and `introduction-to-data-science.html` behave
   the same, and `tools/run_code_examples.py` only checks `<pre><code>` blocks, treating the
   following `expected-output` as optional. All three runners were executed anyway and all
   three produce output consistent with the surrounding prose. Not a defect.
5. **Maths foundations, "one positive and one negative eigenvalue, a saddle" in an
   `n`-dimensional definitions box.** This is a correct *sufficient* condition in any
   dimension; the box does not claim to enumerate all indefinite cases and the 2×2
   specialisation follows immediately. Not a defect.
6. **Navigation tension between "Microeconomics 1 runs in parallel" and "Previous module
   (Spring): Microeconomics 1"** (and the analogous Accounting pair on the micro page).
   Cross-page navigation metadata, not subject matter; out of this batch's scope.

---

## 8. Summary

Across 388 recomputed numeric assertions, 8 executed code blocks (3 `<pre><code>` with
`expected-output`, 5 `.pyrunner`), 1 seeded simulation re-run from its stated seed, and 25
independently solved quiz questions, **there were zero numerical errors and zero quiz-key
disagreements**. The three findings are: one theorem stated without its hypothesis
(maths foundations), one overstated reading of a marginal confidence interval
(probability and statistics), and one stem/key rounding mismatch in a quiz item
(big issues). None of them affects a computed result; all three are wording-level and are
marked as needing a second opinion before being applied.
