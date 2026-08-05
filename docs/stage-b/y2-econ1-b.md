# Stage B subject-matter verification — batch `y2-econ1-b`

**Scope:** Econometrics 1, lessons 5–8 (Year 2).
**Date:** 5 August 2026.
**Mode:** read-only. No content file, data file or build tool was touched. This
report is the only file written.

| Page | Lines | Numbers recomputed | Code blocks executed | Quiz Qs solved | Disagreements with stored key |
|---|---|---|---|---|---|
| lesson-05-functional-form.html | 280 | 47 | — | 5 | 0 |
| lesson-06-heteroskedasticity.html | 284 | 44 | — | 5 | 0 |
| lesson-07-python-implementation.html | 706 | 41 | 7 (all `expected-output` blocks) | 5 | 0 |
| lesson-08-causality-preview.html | 301 | 38 | — | 5 | 0 |
| **total** | **1571** | **170** | **7** | **20** | **0** |

**Method.** Every stated numeric value was recomputed independently in `python3`
from the model/coefficients given in the stem, never by copying the page's own
intermediate arithmetic. Every `<pre class="expected-output">` block in lesson 7
was reconstructed by copying the *code* out of the page into a standalone file
and running it; the printed bytes were compared with the stored block. Every quiz
question was solved from the stem alone before the stored `answer` index or
`explain` text was read. Quiz JSON was parsed, answer indices range-checked
against the `choices` array, `patterns` array lengths checked against choice
counts, and every mistake-pattern id checked to resolve in `data/mistake-patterns.js`.

**Headline:** the arithmetic on these four pages is clean. Zero numeric errors were
found across 170 recomputations, all seven code blocks reproduce their stored
output exactly (byte-for-byte, including the log-line numbering), and all 20 quiz
keys match my independent solve. The four findings below are all conceptual or
attribution issues, one of them (B-y2-econ1-b-002) materially wrong about a named
published study.

---

## Lesson 5 — Functional form: logs, dummies and interactions

### What was recomputed

**Simple example (log–level return to education, `log(wage) = 0.584 + 0.083 educ`)**

| Page claim | My computation | Verdict |
|---|---|---|
| `e^0.083 = 1.08654` | 1.0865418085 | ✓ |
| exact effect 8.65 % | 8.654181 % | ✓ |
| 4 × 0.083 = 0.332 | 0.332 | ✓ |
| `e^0.332 = 1.39375`, "about 39.4 %" | 1.3937528485 → 39.3753 % | ✓ |
| naive 4 × 8.3 = 33.2 | 33.2 | ✓ |
| educ = 12 → 0.584 + 0.996 = 1.580 → £4.85 | 1.58, e^1.58 = 4.854956 | ✓ |
| educ = 16 → 0.584 + 1.328 = 1.912 → £6.77 | 1.912, e^1.912 = 6.766608 | ✓ |

**Intermediate example (dummy + interaction, `0.389 + 0.082 educ − 0.227 female − 0.0056 (female×educ)`)**

| Page claim | My computation | Verdict |
|---|---|---|
| female intercept 0.389 − 0.227 = 0.162 | 0.162 | ✓ |
| female slope 0.082 − 0.0056 = 0.0764 | 0.0764 | ✓ |
| e = 8: −0.2718 → −23.80 % | −0.2718 → −23.7993 % | ✓ |
| e = 12: −0.2942 → −25.49 % | −0.2942 → −25.4873 % | ✓ |
| e = 16: −0.3166 → −27.14 % | −0.3166 → −27.1378 % | ✓ |
| approximation at e = 12 would say −29.4 %; exact "nearly 4 points away" | −29.42 %; gap 3.9327 pts | ✓ |
| −0.227/0.0056 = −40.5 | −40.5357 | ✓ |

**Difficult example (quadratic experience profile)**

| Page claim | My computation | Verdict |
|---|---|---|
| ∂/∂exper = 0.041 − 0.00142 exper | 2 × 0.00071 = 0.00142 | ✓ |
| at 5 yrs: 0.0339 (3.39 %) | 0.0339 | ✓ |
| at 20 yrs: 0.0126 (1.26 %) | 0.0126 | ✓ |
| turning point 0.041/0.00142 = 28.87 | 28.873239 | ✓ |
| 10→11 discrete: 0.041 − 0.00071×21 = 0.02609 | 0.02609 | ✓ |
| exact 100(e^0.02609 − 1) = 2.64 % | 2.6433 % | ✓ |
| derivative at 10 = 0.0268 → 2.68 % | 0.0268 | ✓ |
| 20→21: 0.041 − 0.00071×41 = 0.01189 → 1.20 % | 0.01189 → 1.1961 % | ✓ |

**Applied example (petrol demand, `log Q = 4.6 − 0.25 log P + 0.4 log Y`)**

| Page claim | My computation | Verdict |
|---|---|---|
| approx −0.25 × 10 = −2.5 % | −2.5 | ✓ |
| exact `1.10^-0.25 = 0.97645` → −2.35 % | 0.976454 → −2.3546 % | ✓ |
| expenditure elasticity 1 + (−0.25) = 0.75 | 0.75 | ✓ (and `log(PQ) = log P + log Q` is correct) |
| `1.05^0.4 = 1.01971` → 1.97 % (approx 2.0 %) | 1.019708 → 1.9708 % | ✓ |

**Common-mistake box:** `100(e^-0.227 − 1) = −20.31` → −20.3079 ✓;
`100(e^0.5 − 1) = +64.9` → 64.8721 ✓.

**Solutions 1–5**

- S1: `log(1.10) = 0.09531` ✓ (0.0953102); `1.2 × 0.09531 = 0.1144` ✓ (0.1143722);
  the claim that the crude `1.2 × 0.10 = 0.12` overstates because `log 1.1 < 0.1` ✓.
- S2(a): `e^-0.35 = 0.70469` ✓ (0.7046881); exact gap −29.53 % ✓ (−29.5312);
  "approximation −35 % overstates by more than 5 percentage points" ✓ (5.47).
  S2(b): dummy-variable trap argument (female + male = intercept column, rank
  deficiency) ✓ correct.
- S3: elasticity `0.28 + 0.0008 roe`; roe = 15 → 0.292 ✓; roe = 30 → 0.304 ✓.
  The derivation (∂ log salary/∂ log sales) is correct for the stated model.
- S4: marginal effect 0.298 − 0.0122 exper; at 10 → £0.176 ✓; turning point
  0.298/0.0122 = 24.43 ✓ (24.42623); ŵ(15) = 3.7 + 4.47 − 1.3725 = 6.7975 ✓;
  ŵ(5) = 3.7 + 1.49 − 0.1525 = 5.0375 ✓; difference £1.76 ✓.
- S5: elasticity of revenue 1 + (−1.4) = −0.4 ✓; `1.05^-0.4 = 0.98067` ✓ →
  −1.93 % ✓ (−1.9327); cross-check `1.05^-1.4 = 0.93397` ✓ and
  `1.05 × 0.93397 = 0.98067` ✓.

### Quiz — independent solve

| Q | Type | My answer (solved from stem only) | Stored | Match |
|---|---|---|---|---|
| 1 | mc | index 1 — log–level slope is a semi-elasticity, ≈ 8.3 % | 1 | ✓ |
| 2 | numeric | `100(e^0.18 − 1) = 19.7217` | 19.72 (tol 0.05) | ✓ |
| 3 | mc | index 0 — four dummies + intercept ⇒ exact collinearity | 0 | ✓ |
| 4 | mc | index 1 — β₁ + β₃ | 1 | ✓ |
| 5 | mc/num | −0.25 × 2 = −0.5 (stem says "using the elasticity approximation") | −0.5 (tol 0.01) | ✓ |

Explanation cross-checks: Q1's `100(e^0.083−1) = 8.65` ✓; Q2's `e^0.18 = 1.19722` ✓;
Q5's parenthetical exact value `100(1.02^-0.25 − 1) = −0.49` ✓ (−0.49384). Q5's stem
explicitly asks for the *approximation*, so the exact answer falling outside the
0.01 tolerance is correct design, not a defect.

### Conceptual review

The four log-form interpretation rules, the exact-dummy formula `100(e^δ − 1)`, the
interaction partial derivative `β₁ + β₃x₂`, the quadratic turning point
`−β₁/(2β₂)`, the `g − 1` dummies rule and the "never compare R² across
transformations of y" rule are all stated correctly with the right hypotheses.
The retransformation caveat in Step 4 of the simple example (`e^{log y hat}`
underpredicts `E[y|x]` because `E[e^u] > 1`) is correct and correctly flagged as a
refinement. One wording defect found — see **B-y2-econ1-b-001**.

**Deliberately not flagged (not defects):** the page writes
`b̂₀ = 946 − 10.9333 × 55 = 344.667`; reproducing that with the *displayed* rounded
slope gives 344.6685, while the full-precision value is 344.6667. The reported
value is the correct one; this is ordinary carry-full-precision presentation, not
an error.

---

## Lesson 6 — Heteroskedasticity and robust inference

### What was recomputed

**Simple example (grouped residual spread)**

| Page claim | My computation | Verdict |
|---|---|---|
| low-group mean 0 | 0 (2.8e−17) | ✓ |
| high-group mean 0 | 0 (−1.1e−16) | ✓ |
| low squared devs 1.44, 0.64, 0.25, 0.81; sum 3.14 | identical | ✓ |
| low variance 3.14/3 = 1.047, sd 1.02 | 1.046667, sd 1.023067 | ✓ |
| high squared devs 17.64, 14.44, 11.56, 14.44; sum 58.08 | identical | ✓ |
| high variance 19.36, sd 4.40 | 19.36, 4.40 | ✓ |
| variance ratio 18.5 | 18.4968 | ✓ |

**Breusch–Pagan example:** `LM = 250 × 0.093 = 23.25` ✓; χ²₂ 5 % critical value
5.99 ✓ (5.991465); closed-form p-value `e^{−LM/2} = e^{−11.625} ≈ 8.9 × 10⁻⁶` ✓
(scipy `chi2.sf(23.25, 2) = 8.9398e−06`, identical to `exp(-11.625)` — the closed
form is exactly right for 2 df).

**Difficult example (robust SE by hand, n = 5)** — recomputed the whole chain
from `x = (1,2,3,4,5)`, `y = (2,3,5,8,9)`:

| Page claim | My computation | Verdict |
|---|---|---|
| x̄ = 3, ȳ = 5.4 | 3.0, 5.4 | ✓ |
| Sxx = 10, Sxy = 19.0 | 10.0, 19.0 | ✓ |
| β̂₁ = 1.9, β̂₀ = −0.3 | 1.9, −0.3 | ✓ |
| fitted (1.6, 3.5, 5.4, 7.3, 9.2) | identical | ✓ |
| residuals (0.4, −0.5, −0.4, 0.7, −0.2), sum 0 | identical, sum −4e−15 | ✓ |
| SSR = 1.10, s² = 0.3667 | 1.10, 0.366667 | ✓ |
| classical Var = 0.03667, SE = 0.1915 | 0.036667, 0.1914854 | ✓ |
| Σ(xᵢ−x̄)²ûᵢ² = 0.64+0.25+0+0.49+0.16 = 1.54 | 1.54 | ✓ |
| HC0 Var = 1.54/100 = 0.0154, SE = 0.1241 | 0.0154, 0.1240967 | ✓ |
| HC1: ×5/3 → 0.02567, SE = 0.1602 | 0.0256667, 0.1602082 | ✓ |

**Applied example (CAPM beta):** `t = 0.24/0.09 = 2.67` ✓ (2.6667); classical CI
`1.24 ± 1.96 × 0.09 = [1.064, 1.416]` ✓ (1.0636, 1.4164); `t = 0.24/0.15 = 1.60` ✓;
robust CI `[0.946, 1.534]` ✓ (exact).

**Solutions 1–5**

- S1(a)–(e): the assumption bookkeeping is correct — unbiasedness and consistency
  from MLR.1–4, conventional CI and Gauss–Markov from MLR.5, R² surviving as a
  descriptive fit measure.
- S2: `LM = 120 × 0.087 = 10.44` ✓; χ²₃ 5 % critical value 7.81 ✓ (7.814728); reject ✓.
- S3: full recomputation from `x = (1,2,3,4)`, `y = (1,2,2,5)`: x̄ = ȳ = 2.5 ✓,
  Sxx = 5 ✓, Sxy = 6.0 ✓, β̂₁ = 1.2 ✓, β̂₀ = −0.5 ✓, fitted (0.7, 1.9, 3.1, 4.3) ✓,
  residuals (0.3, 0.1, −1.1, 0.7) summing to 0 ✓, SSR = 1.80 ✓, s² = 0.90 ✓,
  classical SE = 0.424 ✓ (0.4242641), weighted sum 1.61 ✓, HC0 Var = 0.0644 ✓,
  HC0 SE = 0.254 ✓ (0.2537716). The closing comment (big residual −1.1 sits at
  x = 3, weight 0.25) is arithmetically right.
- S4: the WLS derivation (divide by √xᵢ, `Var(vᵢ|xᵢ) = σ²xᵢ/xᵢ = σ²`, regress on
  `1/√xᵢ` and `√xᵢ` with no separate intercept) is correct.
- S5: `t = −0.42/0.19 = −2.21` ✓ (−2.21053); `1.96 × 0.19 = 0.3724` ✓;
  CI `[−0.7924, −0.0476]` ✓ (exact).

### Quiz — independent solve

| Q | Type | My answer | Stored | Match |
|---|---|---|---|---|
| 1 | mc | index 1 — unbiased, usual SEs invalid | 1 | ✓ |
| 2 | numeric | `200 × 0.04 = 8` | 8 | ✓ |
| 3 | mc | index 2 — robust SEs can be larger or smaller | 2 | ✓ |
| 4 | mc | index 1 — WLS when the variance function is known | 1 | ✓ |
| 5 | numeric | `(1.24 − 1)/0.15 = 1.6` | 1.6 | ✓ |

Explanation cross-checks: Q2's χ²₁ 5 % value 3.84 ✓ (3.841459) and 8 > 3.84 ✓;
Q5's distractor arithmetic `1.24/0.15 = 8.27` ✓ (8.2667).

### Conceptual review

Assumption bookkeeping is precise throughout and the "which assumption buys which
property" framing in the Diagnosis section is correct (MLR.1–4 → unbiasedness;
+MLR.5 → valid conventional SEs and Gauss–Markov; +normality → exact finite-sample
t and F). The exact heteroskedastic variance formula for the simple model, the HC0
substitution, and the `n/(n−k−1)` HC1 correction are all correctly stated. The
Breusch–Pagan `LM = nR²` form is the standard (Koenker/Wooldridge) version and the
χ²ₖ null with k = number of auxiliary regressors is right. The linear-probability-model
bullet (`Var(u|x) = p(x)(1−p(x))`) is correct.

One low-severity imprecision found — see **B-y2-econ1-b-003**.

**Deliberately not flagged:** Step 6 of the difficult example says the robust SE is
smaller "because the largest squared residuals happen to sit near x̄". The two
largest squared residuals (0.49 at x = 4, 0.25 at x = 2) carry weight 1 against
weight 4 at the extremes, and the mean weight is 2 — so the claim is loose but true
in the sense that matters (large residuals get below-average weight). Pedagogical
shorthand, not a defect.

---

## Lesson 7 — Implementation: an end-to-end regression project in Python

Every code block was extracted verbatim into a file and executed with `python3`.
**All seven stored `expected-output` blocks reproduce exactly**, including the
dropped-line numbering, the `:.4f`/`:.3f` formatting and the ten-decimal zero.

### Block-by-block execution results

**1. Simple OLS from first principles** — stored output reproduced exactly:
`n = 5, mean size = 55.0, mean rent = 946.0` / `Sxy = 24600.0, Sxx = 2250.0,
Syy = 269120.0` / `b1 = 10.9333` / `b0 = 344.6667` / `R-squared = 0.9994`.
The hand-check preceding it (deviations of x = (−30,−15,0,15,30), Sxx = 2250;
deviations of y = (−326,−166,4,154,334), Sxy = 24600; 24600/2250 = 10.9333) was
re-derived independently and agrees.

**2. Loading and cleaning** — stored output reproduced exactly:
`kept 8 of 10 data rows`, `line 5: ...['', '4.0', '760']`, `line 8: ...['95', '12.0', 'n/a']`,
`size: mean = 56.625, sd = 14.222`, `distance: mean = 5.375, sd = 2.900`,
`rent: mean = 985.625, sd = 122.778`, `corr(size, rent) = 0.5499`,
`corr(distance, rent) = -0.0288`, `corr(size, distance) = 0.7988`.
The `enumerate(..., start=2)` line numbering is correct for a one-line header.

**3. Classical and robust standard errors** — stored output reproduced exactly:
`b1 = 4.7475, b0 = 716.7975` / `SSR = 73609.73, s^2 = 12268.29` /
`classical SE(b1) = 2.9436` / `robust HC1 SE(b1) = 1.5616` / `t = 1.613` /
`95% CI [-2.455, 11.951]`. Independent checks of the narrative around it:
the two named residuals are +216.3322 at 52 m² and −144.9303 at 47 m² (page says
+216.33 and −144.93 ✓); their robust weights are 21.39 and 92.64 against a mean
weight of 176.98 and a maximum of 546.39, so "near x̄ … weight small" ✓; the robust
t is 4.7475/1.5616 = 3.0401 (page says 3.04 ✓); `scipy` gives t₀.₉₇₅,₆ = 2.446912,
so the page's 2.447 ✓.

**4. The full end-to-end project (18 of 20 rows)** — stored output reproduced
exactly, every line: `kept 18 of 20 data rows`, both log lines with line numbers
13 and 21, `means: size 55.39, distance 6.26, rent 880.61`,
`corr(size, rent) = 0.971, corr(dist, rent) = 0.039`,
`Breusch-Pagan: aux R^2 = 0.0211, LM = 0.380`, `n = 18, R^2 = 0.9894`,
`b0 = 379.980`, `b1 = 12.1827 SE = 0.3266 robust SE = 0.3095`,
`b2 = -27.8152 SE = 3.4495 robust SE = 2.3480`, `t(size, robust) = 39.36`,
`t(distance, robust) = -11.85`.
Independent structural checks: the FWL residualisation directions are right
(`g12 = S12/S22` is the slope of size on distance, `g21 = S12/S11` the slope of
distance on size, and each is subtracted from the correct series); the HC1 scaling
`n/(n−k−1) = 18/15` is right for k = 2; the auxiliary-R² construction
(`1 − ssr_aux/See`) is a correct R² for the Breusch–Pagan regression.

**5. Small task** — reproduced exactly: `b0 = 344.6667  b1 = 10.9333`,
`sum of residuals = 0.0000000000`, `prediction for 60 m^2: 1000.67`.

**6. Medium task (OVB identity)** — reproduced exactly: `long b1 = 12.1827
b2 = -27.8152`, `short b1 = 11.5141`, `delta = 0.0240`, `b2 * delta = -0.6685`,
`long b1 + b2*delta = 11.5141`. Full precision: short slope 11.51414062, long +
adjustment 11.51414062 — the identity is exact to machine precision, as the page
claims.

**7. Challenge task (FWL)** — reproduced exactly: `FWL slope = 12.1827`,
`multiple-regression b1 = 12.1827`.

**Debugging task** — both bugs independently confirmed by execution:
- Bug 1: running the unmodified `load()` raises
  `ValueError: could not convert string to float: 'size'` — exactly the message
  the solution quotes.
- Bug 2: with divisor `n` the script prints `SE 0.2029`; with `n − 2` it prints
  `slope 11.8103   SE 0.2619` — matching the stored corrected output. The ratio
  0.2619/0.2029 = 1.2909944 = √(5/3) ✓, so "about 29 % too large" ✓.

### Hand-checked practice solutions

- **S1**: x̄ = 52.5, ȳ = 927.5 ✓; Sxx = 1125 ✓; Syy = 114075 ✓; Sxy = 11325 ✓;
  β̂₁ = 10.0667 ✓; β̂₀ = 399.0 ✓; R² = 11325²/(1125 × 114075) = 0.99938637 → 0.9994 ✓;
  fitted (701, 852, 1003, 1154) ✓ exactly; residuals (−1, −2, 7, −4) summing to 0 ✓.
- **S3**: x̄ = 55.2, ȳ = 927 ✓; Sxx = 1162.8 ✓; Sxy = 13733 ✓; β̂₁ = 11.8103 ✓
  (11.8102855); β̂₀ = 275.0722 ✓ (275.0722394); fitted (653.00, 830.16, 912.83,
  1078.17, 1160.84) ✓ exactly; residuals (2.00, 4.84, −12.83, 6.83, −0.84) ✓;
  SSR = 239.35 ✓ (239.3490); s² = 79.78 ✓ (79.7830); SE = 0.2619 ✓ (0.2619405);
  t = 45.09 ✓ (45.0877 full precision, 45.0947 from the displayed roundings — both
  round to 45.09); t₀.₉₇₅,₃ = 3.182 ✓ (3.1824463).
- **S4**: δ̂₁ = 164.0722/6826.2778 = 0.024035 ✓ (my S₁₂ = 164.07222, S₁₁ = 6826.27778,
  ratio 0.02403539); `12.1827 + (−27.8152)(0.024035) = 11.5142` ✓; direct short
  regression `S1y/S11 = 11.5141` ✓ (11.51414); "adjustment about 5 % of the slope"
  ✓ (5.49 %); "r = 0.25" ✓ (corr(size, distance) = 0.25388 on the 18 cleaned rows).
- **S5**: `1 − 0.0106 × 17/15 = 0.9880` ✓ (0.98798667; from full-precision R² it is
  0.98793 — both display as 0.988, consistent).

### Quiz — independent solve

| Q | Type | My answer | Stored | Match |
|---|---|---|---|---|
| 1 | numeric | `40 × 0.15 = 6` | 6 | ✓ |
| 2 | mc | index 1 — drop and log the row | 1 | ✓ |
| 3 | numeric | `3.9/1.5 = 2.6` | 2.6 | ✓ |
| 4 | mc | index 1 — SEs, t stats, CIs only | 1 | ✓ |
| 5 | mc | index 0 — understated, `np.var` divides by n | 0 | ✓ |

Explanation cross-checks: Q1's "6 vs 5.99, only just" ✓; Q5's `√(18/15) ≈ 1.10` ✓
(1.0954451).

### Conceptual review

The two-regressor closed forms (`β̂₁ = (S₂₂S₁y − S₁₂S₂y)/D` etc.), the classical
SEs `√(s²S₂₂/D)` and `√(s²S₁₁/D)`, the `n−k−1` divisor, the HC0/HC1 pair and the
FWL route to robust SEs in multiple regression are all correct as stated. The
`np.var` default-divisor warning is accurate. The applied narrative's reading of
the sign reversal (raw corr(distance, rent) = 0.039 but β̂₂ = −27.82, because
corr(size, distance) = +0.25 and size dominates in the raw data) is correct
omitted-variable logic and matches the numbers I computed. The refusal to make a
causal claim on this design is correctly and repeatedly flagged.

**No findings on this page.** It is the cleanest of the four.

---

## Lesson 8 — Causality preview: RCTs and difference-in-differences

### What was recomputed

**Simple example (decomposition):** observed 520 − 500 = 20 ✓; selection bias
515 − 500 = 15 ✓; effect on treated 20 − 15 = 5 ✓; reassembly 5 + 15 = 20 ✓;
"three-quarters of the gap is selection" ✓ (15/20 = 0.75).

**Intermediate example (RCT):** balance SE `√(64/100 + 64/100) = √1.28 = 1.131` ✓
(1.1313708); `t = −0.3/1.131 = −0.27` ✓ (−0.26517); effect 72 − 69 = 3 ✓;
`SE = √(100/100 + 100/100) = √2 = 1.414` ✓; `t = 3/1.414 = 2.12` ✓ (2.12132);
CI `3 ± 1.96 × 1.414 = [0.23, 5.77]` ✓ (0.228141, 5.771859).

**Difficult example (DiD three ways):** treated change 15.5 − 12.0 = 3.5 ✓; control
change 13.0 − 11.0 = 2.0 ✓; DiD = 1.5 ✓; post-period cross-section 15.5 − 13.0 = 2.5 ✓;
cell mapping β₀ = 11.0, β₁ = 1.0, β₂ = 2.0, δ = 15.5 − 11.0 − 1.0 − 2.0 = 1.5 ✓.

**Applied example (Card–Krueger):** cross-section after 21.0 − 21.2 = −0.2 ✓;
before 20.4 − 23.3 = −2.9 ✓; NJ before–after +0.6 ✓; PA before–after
21.2 − 23.3 = −2.1 ✓; DiD `0.6 − (−2.1) = 2.7` ✓; `2.76/1.36 = 2.03` ✓ (2.02941).
The four employment figures and the $4.25 → $5.05 April 1992 rise check out against
the published study (Card & Krueger 1994, Table 3: PA 23.33 → 21.17, NJ 20.44 →
21.03, DiD 2.76 with SE 1.36). **The attribution of the 2.76/1.36 pair is wrong —
see B-y2-econ1-b-002.**

**Solutions 1–5**

- S1: −8 ✓; −5 ✓; −3 ✓; reassembly −3 + (−5) = −8 ✓; the sign commentary
  ("selection flatters the gym; the naive 8 overstates the causal 3") is correct.
- S2: effect 4 ✓; `SE = √(64/64 + 64/64) = √2 = 1.414` ✓; `t = 4/1.414 = 2.83` ✓
  (2.82843); `4 ± 2.772 = [1.23, 6.77]` ✓ (1.228141, 6.771859), and the prose
  "plausibly £1.2 to £6.8" ✓.
- S3: DiD `(38−30) − (35−31) = 4` ✓; naive before–after 8 ✓; naive cross-section
  38 − 35 = 3 ✓; pre-gap 30 − 31 = −1 ✓; assembly check `3 − (−1) = 4` ✓. The
  claim that the after-only cross-section (3) *understates* is correct given the
  DiD is 4.
- S4: cells 14, 17, 16, 20.5 ✓; verification `(20.5−17) − (16−14) = 1.5` ✓;
  `β₁ + δ = 4.5` = post-period gap ✓ (20.5 − 16 = 4.5).
- S5: (a) and (b) are conceptual and correct — pre-trends are evidence not proof;
  the placebo design and both of its possible verdicts are correctly described.

**Runner block:** the DiD 2×2 script is arithmetically consistent with the applied
example (treated change +0.60, control change −2.10, DiD +2.70, cross-check +2.70).

### Quiz — independent solve

| Q | Type | My answer | Stored | Match |
|---|---|---|---|---|
| 1 | mc | index 1 — randomisation equates `E[Y₀|D=1]` and `E[Y₀|D=0]` | 1 | ✓ |
| 2 | numeric | `(52−45) − (48−44) = 3` | 3 | ✓ |
| 3 | mc | index 1 — counterfactual changes match | 1 | ✓ |
| 4 | numeric | `27 − 24 = 3` | 3 | ✓ |
| 5 | mc | index 2 — δ, the interaction coefficient | 2 | ✓ |

Explanation cross-checks: Q4's "half of the observed 6-point gap" ✓ (30 − 24 = 6,
bias 3, effect 30 − 27 = 3, 3 + 3 = 6 ✓).

### Conceptual review

The potential-outcomes machinery is stated correctly: the switching equation
`Yᵢ = Y₀ᵢ + Dᵢ(Y₁ᵢ − Y₀ᵢ)`, the exact decomposition into ATT plus
`E[Y₀|D=1] − E[Y₀|D=0]`, independence killing the second term, the DiD estimator
and its equivalence to the interaction coefficient, and parallel trends stated as a
counterfactual (hence untestable) assumption. The recognition rule correctly
separates the two single-difference failure modes. The Diagnosis section's advice
is sound.

Two findings — see **B-y2-econ1-b-002** (Card–Krueger attribution, medium) and
**B-y2-econ1-b-004** (double-negative phrasing, low).

---

## Structural / tooling checks (all four pages)

- All four `<script type="application/json">` quiz blocks parse as valid JSON.
- Every `answer` index is an integer inside its `choices` array (5/5 per page).
- Every `patterns` array has exactly the same length as its `choices` array.
- Every `pattern` / `patterns` id used (`algebra-slip`, `causal-misinterpretation`,
  `conditions-ignored`, `notation-misread`, `probability-misinterpretation`,
  `sign-error`, `units-scaling`) resolves in `data/mistake-patterns.js`.
- Every question carries an `explain` field.
- Answer-key positions across the batch: 1, 0, 1 / 1, 2, 1 / 1, 1, 0 / 1, 1, 2 —
  no sign of the platform-wide `answer: 0` skew logged as open defect O1.
- Internal links resolve: `content/year-2/econometrics-1.html` exists;
  `projects.html#did-policy-evaluation` has a matching id source in
  `data/projects.js`.
- FIX-01 `&lt;` escapes appear only inside `\( … \)` / `$$ … $$` maths
  (lesson 6 quiz, lesson 7 line 258, lesson 8 lines 104 and 181) — correct, not
  defects.

---

## Findings

### B-y2-econ1-b-001 — lesson 5: "male–female difference" labels a female-minus-male expression

- **Severity:** low · **Classification:** confirmed-defect · **fixIsObvious:** false
- **File:** `content/year-2/econometrics-1/lesson-05-functional-form.html`
- **Location:** Intermediate example, Step 3 (line 109), anchor
  "The male–female difference in logs at education level".
- **Evidence.** The fitted model is
  `log(wage) = 0.389 + 0.082 educ − 0.227 female − 0.0056 (female×educ)`.
  Setting female = 1 minus setting female = 0 gives
  `log(w|F) − log(w|M) = −0.227 − 0.0056 e`, i.e. **female minus male**. The
  male-minus-female difference is `+0.227 + 0.0056 e`. The page attaches the label
  "male–female difference" to the negative expression. Every downstream number
  confirms the female-minus-male convention is the intended one: the three exact
  values that follow are −23.80 %, −25.49 % and −27.14 % (all reproduced by me
  exactly), and Step 4 describes "the fitted gap −0.227 − 0.0056e" becoming "more
  negative as education rises", which only makes sense as the women-relative-to-men
  gap. Read literally, the sentence tells a learner that men earn less.
- **Proposed fix:** `The male–female difference in logs at education level` →
  `The female–male difference in logs at education level`.
- **Why not obvious:** the correction changes which group the signed expression
  refers to, so it is a wording/convention decision rather than a typo; a second
  opinion should confirm the author's intended convention before it is applied.

### B-y2-econ1-b-002 — lesson 8: Card–Krueger's *unadjusted* DiD is labelled "regression-adjusted"

- **Severity:** medium · **Classification:** confirmed-defect · **fixIsObvious:** false
- **File:** `content/year-2/econometrics-1/lesson-08-causality-preview.html`
- **Location:** Applied EFDS example, Step 2 (line 135), anchor
  "Card and Krueger's regression-adjusted estimate was essentially the same".
- **Evidence.** The page says: *"Card and Krueger's regression-adjusted estimate was
  essentially the same, about 2.76 with a standard error of about 1.36: a
  t-statistic of 2.76/1.36 ≈ 2.03, just clearing the 5% bar."*
  The pair 2.76 (1.36) is the **Table 3** difference-in-differences of *means* on the
  balanced sample — the very same 2×2 table the page has just used (PA 23.33 →
  21.17, NJ 20.44 → 21.03), with no covariates. Card & Krueger's **regression-adjusted**
  estimates are in Table 4: the New Jersey dummy with chain and ownership controls
  is **2.30 with a standard error of 1.20**. So the sentence mislabels the raw
  estimate, and the significance verdict it draws does not transfer: 2.30/1.20 =
  **1.917**, which does **not** clear the 5 % bar (1.96), whereas the page asserts the
  regression-adjusted estimate does. I recomputed both t-statistics: 2.76/1.36 =
  2.0294 (correct arithmetic for the number quoted) and 2.30/1.20 = 1.9167.
  Table values confirmed against a published replication of the study
  (aaronmams.github.io Card–Krueger replication, Tables 3 and 4).
- **Impact.** A learner takes away (i) that the raw 2×2 answer and the
  covariate-adjusted answer coincide in this study, and (ii) that the adjusted
  estimate is significant at 5 %. Both are wrong, and (ii) misrepresents the
  precision of the single most-cited DiD result in the literature — precisely the
  claim an interviewer or examiner is most likely to probe.
- **Proposed fix (needs an author decision, hence not obvious).** Either
  (a) relabel: `Card and Krueger's regression-adjusted estimate was essentially the
  same, about 2.76 with a standard error of about 1.36` →
  `Card and Krueger's own estimate from this table was 2.76 with a standard error of
  1.36`; or (b) keep the "regression-adjusted" framing and replace the figures with
  Table 4's `2.30` and `1.20`, which then requires rewriting the following clause
  because `2.30/1.20 ≈ 1.92` falls just *short* of the 5 % bar. Option (b) is
  pedagogically richer (it sharpens the page's own point that "the finding's force
  was never 'employment boomed'") but changes what the passage teaches, so it should
  not be applied unreviewed.

### B-y2-econ1-b-003 — lesson 6: Newey–West attached to volatility clustering rather than autocorrelation

- **Severity:** low · **Classification:** optional-improvement · **fixIsObvious:** false
- **File:** `content/year-2/econometrics-1/lesson-06-heteroskedasticity.html`
- **Location:** Applied EFDS example, Step 4 (line 135), parenthetical
  "(Return data also carry serial correlation in volatility; Newey–West standard
  errors extend the robust idea to that case…)".
- **Evidence.** Volatility clustering is serial correlation in the *squared* errors
  (conditional heteroskedasticity). For a market-model regression with a
  contemporaneous regressor, the score `u_t r_{m,t}` is then still a martingale
  difference sequence, and White/HC standard errors — the ones this lesson has just
  taught — are already consistent; no HAC correction is needed. Newey–West is
  required when the score is *autocorrelated* (overlapping returns, omitted
  dynamics, persistent regressors), which is a different failure. As written the
  parenthetical invites the inference "volatility clustering ⇒ Newey–West", a
  common but incorrect rule of thumb.
- **Proposed fix:** something in the direction of
  `Return data also carry serial correlation in volatility; Newey–West standard
  errors extend the robust idea to that case` →
  `Where the errors are also serially correlated — overlapping returns, for
  instance — Newey–West standard errors extend the robust idea to autocorrelation
  as well as heteroskedasticity`. Exact wording is an author call; the sentence's
  purpose (forward-reference to the time-series module) should survive.
- **Note:** this is graded optional-improvement rather than a defect because
  Newey–West genuinely is the HAC generalisation of White and remains consistent
  here; the error is in what it is said to fix, not in what it does.

### B-y2-econ1-b-004 — lesson 8: "−0.2 fewer workers" inverts if read literally

- **Severity:** low · **Classification:** optional-improvement · **fixIsObvious:** false
- **File:** `content/year-2/econometrics-1/lesson-08-causality-preview.html`
- **Location:** Applied EFDS example, Step 1 (line 132), anchor
  "New Jersey stores employ".
- **Evidence.** The sentence reads: *"New Jersey stores employ 21.0 − 21.2 = −0.2
  fewer workers than Pennsylvania's — but they also employed 20.4 − 23.3 = −2.9
  fewer before the law changed"*. A signed difference is being fed into a word
  ("fewer") that already carries the sign; "−0.2 fewer" literally means 0.2 *more*.
  The intended meaning (NJ is 0.2 below PA after, 2.9 below before) is recoverable
  from context and both signed values are arithmetically correct (I verified
  21.0 − 21.2 = −0.2 and 20.4 − 23.3 = −2.9), but this is the one lesson whose entire
  method is signed-difference bookkeeping, so the slip is worth removing.
- **Proposed fix:** e.g. `New Jersey stores employ 21.0 − 21.2 = −0.2 fewer workers
  than Pennsylvania's — but they also employed 20.4 − 23.3 = −2.9 fewer before the
  law changed` → `the New Jersey–Pennsylvania gap is 21.0 − 21.2 = −0.2 workers per
  store — but it was already 20.4 − 23.3 = −2.9 before the law changed`. Rewording,
  so it needs review.

---

## Verdict

Lessons 5, 6 and 7 are **numerically sound**: 132 recomputed values and 7 executed
code blocks with zero discrepancies, and 15 quiz keys all matching an independent
solve. Lesson 7 in particular is exemplary — every `expected-output` block is
byte-accurate, including the parser's line numbering and the FWL/OVB identity
closing to machine precision.

Lesson 8's arithmetic is likewise clean (38/38), but it carries one materially
wrong attribution about the Card–Krueger study (B-y2-econ1-b-002) that also
misstates a significance verdict; that is the only finding in this batch I would
call a genuine subject-matter error rather than a wording issue.

The remaining three findings are wording or precision improvements. None of the
four affects a quiz key, a worked calculation, or a formula.
