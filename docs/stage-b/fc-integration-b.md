# Stage B subject-matter verification — batch `fc-integration-b`

Verifier: independent Stage B pass (final gate before the owner studies this material).
Date: 2026-08-05. Mode: **read-only** — no page was edited, no build was run.

## Pages in scope

| # | Page | Status |
|---|------|--------|
| 1 | `content/foundation-companion/integration/lesson-06-partial-fractions.html` | sound — no defects found |
| 2 | `content/foundation-companion/integration/lesson-07-improper-integrals.html` | sound — no defects found |
| 3 | `content/foundation-companion/integration/lesson-09-monte-carlo-finance.html` | 2 confirmed defects + 2 low-severity notes |
| 4 | `content/foundation-companion/integration/lesson-03-properties-consumer-surplus.html` | sound — no defects found |

Totals: 4 pages verified end to end; **19 quiz questions independently solved** (4 + 5 + 5 + 5); **11 code blocks executed** and compared byte-for-byte against their `expected-output`; **0 disagreements** between my independent quiz solutions and the stored answer keys.

Tooling: `python3` 3.14.0 with `sympy` for symbolic checks; the lesson-9 code blocks were executed verbatim in CPython (the in-page runner is Pyodide 0.26.2 / CPython 3.12, whose `random` Mersenne-Twister stream is identical).

---

## 1. `lesson-06-partial-fractions.html`

### What I recomputed

**Intuitive explanation.** `1/(x-1) - 1/(x+2) = ((x+2)-(x-1))/((x-1)(x+2)) = 3/((x-1)(x+2))` — correct.

**Formal definition / method box.** Templates for distinct linear, repeated linear and irreducible quadratic factors are the standard ones. The irreducibility test "discriminant `p² - 4q < 0`" for `x² + px + q` is correct. Step 7's ladder formula `∫A/(x-a)^k dx = A/((1-k)(x-a)^{k-1})` differentiates back to `A(x-a)^{-k}` — verified symbolically.

**Simple example** `∫dx/((x-1)(x+2))`. `sympy.apart` gives `1/(3(x-1)) - 1/(3(x+2))`, matching A = 1/3, B = -1/3. The page's spare-value check at x = 0 gives `(1/3)(2) + (-1/3)(-1) = 1` — I get 1.

**Intermediate example** `∫(2x+3)/(x+1)² dx`. B = 1, A = 2; constant-term consistency `A + B = 3` correct. `d/dx[2ln|x+1| - 1/(x+1)] - (2x+3)/(x+1)² = 0` (sympy).

**Difficult example** `∫(3x²+x+1)/((x-1)(x²+4)) dx`. `sympy.apart` returns `1/(x-1) + (2x+3)/(x²+4)` — the page's A = 1, B = 2, C = 3 are right, as is the `x`-coefficient consistency check `C - B = 1`. Differentiating the stated answer `ln|x-1| + ln(x²+4) + (3/2)arctan(x/2)` returns the integrand exactly (sympy simplify → 0).

**Applied logistic example.** Decomposition `1/(S(1-S)) = 1/S + 1/(1-S)` correct; `C₀ = ln(0.1/0.9) = -2.1972245773 = -ln 9` (both computed independently, agree to 1e-15). Half-market time `t = ln9/0.5 = 2ln9 = 4.394449…` → page's "≈ 4.39 years" correct. Solved curve `S(t) = 1/(1+9e^{-0.5t})` satisfies `S(0) = 0.1`; `S(10) = 1/(1+9e^{-5}) = 0.9428256` → page's "≈ 0.943, about 94%" correct.

**Practice solutions 1–5.** Every decomposition re-derived with `sympy.apart` and every antiderivative differentiated back:
- S1 `1/(x²-9) → 1/(6(x-3)) - 1/(6(x+3))` ✔ (page: A = 1/6, B = -1/6; spare check at x = 0 gives 1 ✔).
- S2 `(x+7)/((x+1)(x-2)) → -2/(x+1) + 3/(x-2)` ✔ (page: A = -2, B = 3; check at x = 0 gives 7 ✔).
- S3 `4x/((x-1)²(x+1)) → 1/(x-1) + 2/(x-1)² - 1/(x+1)` ✔ (page: A = 1, B = 2, C = -1); derivative of `ln|x-1| - 2/(x-1) - ln|x+1|` minus the integrand = 0 ✔.
- S4 `∫₂³ dx/(x(x+1))`: sympy gives 0.11778303565638346; `ln(9/8) = 0.11778303565638346`; `2ln3 - ln8` agrees. Page's "≈ 0.1178" ✔.
- S5 `x²/(x²-1) = 1 + 1/(2(x-1)) - 1/(2(x+1))` ✔; derivative of `x + ½ln|(x-1)/(x+1)|` minus integrand = 0 ✔.

### Quiz (4 questions, solved from the stem before reading the key)

| Q | My independent answer | Stored key | Agree? |
|---|---|---|---|
| 1 (mc) template for `(3x+1)/((x-2)²(x²+1))` | needs 4 constants: `A/(x-2)+B/(x-2)²+(Cx+D)/(x²+1)` → choice index 0 | 0 | ✔ |
| 2 (numeric) A in `1/((x-1)(x+3))` | `1 = A(x+3)+B(x-1)`, x = 1 → 4A = 1 → **0.25** | 0.25 (tol 0.001) | ✔ |
| 3 (mc) first step for `∫(x³+2)/(x²-1)` | long division (deg 3 ≥ deg 2) → index 1 | 1 | ✔ |
| 4 (numeric) `∫₂³ dx/(x²-1)` | `½ln(3/2) = 0.2027325540540822`; sympy definite integral gives the identical value | 0.2027 (tol 0.005) | ✔ |

Internal agreement checks: Q1's explanation ("the other options have 3, 3 and 3 constants") is correct for all three distractors. Q3's explanation quotes the division result `x + (x+2)/(x²-1)`; `sympy.div(x³+2, x²-1)` returns quotient `x`, remainder `x+2` ✔. Q4's explanation reproduces the same `½ln(3/2)` route I took. Every `patterns` array has `null` in the correct-answer slot, and all pattern ids (`algebra-slip`, `conditions-ignored`, `sign-error`) exist in `data/mistake-patterns.js`.

### Verdict
No defects. One cross-reference to Lesson 7 is overstated — see finding **B-fc-integration-b-004** (low, filed against this page).

---

## 2. `lesson-07-improper-integrals.html`

### What I recomputed (every integral independently, with sympy)

| Claim on page | My value |
|---|---|
| `∫₁^∞ x⁻² dx = 1` | 1 ✔ |
| `∫₁^b x⁻¹ dx = ln b → ∞` | divergent ✔ |
| `∫₀¹ x^{-1/2} dx = 2` | 2 ✔ |
| p-test at ∞, value `1/(p-1)`; example p = 3/2 → 2 | `∫₁^∞ x^{-3/2} = 2` ✔ |
| p-test at 0, value `1/(1-p)`; example p = 1/2 → 2 | ✔ |
| `∫₀^∞ x e^{-x} dx = 1` | 1 ✔ (parts antiderivative `-(x+1)e^{-x}` verified) |
| Pareto α = 2, `f = 2/x³`: total mass | 1 ✔ |
| Pareto mean | 2 ✔ (also `α/(α-1) = 2`) |
| Pareto `E[X²]` | `oo` — diverges ✔ |
| S1 `∫₁^∞ x⁻³` | 1/2 ✔ (p-test `1/(p-1) = 1/2` ✔) |
| S2 `∫₀¹ x^{-1/3}` | 3/2 ✔ |
| S3 `∫₁^∞ ln x / x²` | 1 ✔ (antiderivative `-(ln x)/x - 1/x` differentiates back exactly) |
| S4 perpetuity `∫₀^∞ 100e^{-0.05t}` | 2000 ✔ (= C/r = 100/0.05) |
| S5 `∫₁^∞ dx/(x(x+1))` | `ln 2 = 0.6931471805599453` ✔ |

Conceptual claims checked and found correct: the Type I / Type II limit definitions; the requirement that `∫_{-∞}^{∞}` needs both halves to converge separately; the "hidden singularity" trap (`∫_{-1}^{1} x⁻² dx` — the FTC's continuity hypothesis fails at 0, each half is a p = 2 ≥ 1 endpoint case and diverges, so the answer is neither -2 nor a cancellation); the standard limits in method step 5 (`b^{-p} → 0` for p > 0, `b^k e^{-b} → 0`, `ln b / b^p → 0`); and the moment statement "a Pareto tail with parameter α has finite moments only up to (not including) order α", which is the correct condition `E[X^k] < ∞ ⟺ k < α`.

### Quiz (5 questions, solved from the stem first)

| Q | My independent answer | Stored key | Agree? |
|---|---|---|---|
| 1 (mc) convergence of `∫₁^∞ x^{-p}` | p > 1 → index 0 | 0 | ✔ |
| 2 (numeric) `∫₁^∞ 3x⁻⁴` | sympy: **1** | 1 (tol 0.001) | ✔ |
| 3 (mc) verdict on `∫_{-1}^{1} x⁻²` | diverges, unbounded at interior 0 → index 1 | 1 | ✔ |
| 4 (numeric) perpetuity £40 at 8% | `40/0.08 = 500`; sympy integral = 500 | 500 (tol 1) | ✔ |
| 5 (mc) Pareto α = 1.5 | mean = `∫₁^∞1.5x^{-1.5} = 3` finite; `E[X²] = ∫₁^∞1.5x^{-0.5}` diverges → "finite mean, infinite variance", index 1 | 1 | ✔ |

Explanation cross-checks: Q1's `∫₁^b x^{-p} = (b^{1-p}-1)/(1-p)` is correct. Q4's "using 8 gives 5 — a hundredfold units error" is right (`40/8 = 5`, and `500/5 = 100`). Q5's parenthetical `α/(α-1) = 3` matches my sympy value 3, and its closing claim "variance finite while the mean is infinite is impossible" is correct (finite second moment on a probability space implies finite first moment by Cauchy–Schwarz). All pattern ids valid; correct-answer slots are `null` throughout.

### Verdict
No defects. Numbers, limits, hypotheses and the finance interpretation all check out.

---

## 3. `lesson-09-monte-carlo-finance.html`

### Code blocks — all 11 executed verbatim

Every `expected-output` block reproduced **byte-for-byte**:

| Block | Seed | My output | Matches page? |
|---|---|---|---|
| Simple example `∫₀¹x²` | 42 | `0.333687` / `0.333333` | ✔ (error 0.000353 → page's "about 0.00035") |
| Intermediate `∫₀²e^{-x²}` | 7 | `0.884329` / SE `0.002181` / exact `0.882081` | ✔ |
| Difficult (inverse transform, λ = 2) | 2026 | `0.497995` / `0.134350` | ✔ |
| Applied — European call | 1 | `6.7185` (SE `0.0272`) / BS `6.7048` | ✔ |
| Solution 3 — `P(Z>1.5)` | 9 | `0.066870` / `0.066807` | ✔ |
| Solution 4 — `f = 3x²` inverse transform | 12 | `0.749878` | ✔ |
| Small task — `∫₀¹eˣ` | 11 | `1.716079` / `1.718282` | ✔ |
| Medium task — `∫₁³dx/x` | 5 | `1.098730` / SE `0.001121` / `1.098612` | ✔ |
| Challenge — put–call parity | 4 | `6.7017` / `9.5862` / `-2.8846` / `-2.9209` | ✔ |
| Debugging — buggy version | 3 | `0.4608` | ✔ |
| Debugging — fixed version | 3 | `1.9982` | ✔ |

### Hand-computed passages

- Simple example by hand: `0.01+0.09+0.25+0.49+0.81 = 1.65`, `/5 = 0.33`, `×1 = 0.33` ✔.
- Intermediate by hand: `e^{-0.16}=0.8521`, `e^{-0.81}=0.4449`, `e^{-1.69}=0.1845`, `e^{-3.24}=0.0392`; sum `1.5206853` → "≈1.5207" ✔; mean `0.3801713` → "≈0.3802" ✔; `×2 = 0.7603426` → "≈0.7603" ✔; true value `0.882081` → "0.8821" ✔.
- Reading the result: `0.884329 - 0.882081 = 0.002247462` → page's `0.002248` ✔; the ±2 SE interval `[0.879967, 0.888691]` does contain 0.882081 ✔.
- Inverse-transform hand check: `u = 0.75 → x = -ln(0.25)/2 = ln2 = 0.6931472`; `F(ln2) = 1 - e^{-2ln2} = 0.75` ✔.
- Black–Scholes by hand: `ln(100/105) = -0.048790164`; `d₁ = -0.043950821`; `d₂ = -0.243950821`; `Φ(d₁) = 0.4824718`; `Φ(d₂) = 0.4036345`; `100Φ(d₁) = 48.24718`, `105·0.9801987·Φ(d₂) = 41.54241`, difference `6.70477` → page's `48.2472 - 41.5424 = 6.7048` ✔ and equal to the code's `6.7048` ✔. Discount factor `e^{-0.02} = 0.98019867` → "≈0.980199" ✔.
- MC vs BS: `6.7185 - 6.7048 = 0.013736`; `0.013736 / 0.0272 = 0.504` → page's "about half a standard error" ✔.
- Solution 1 (by hand): `0.36+1.44+3.24+7.29 = 12.33`, `/4 = 3.0825`, `×3 = 9.2475`; exact `∫₀³x² = 9`; overshoot `0.2475 = 2.75%` → "about 2.7%" ✔.
- Solution 2: `0.8/100 = 0.008` ✔; quadruple to 40,000, `0.8/200 = 0.004` ✔.
- Solution 3 SE: `√(0.0668·0.9332/200000) = 0.000558` → "≈0.00056" ✔; miss `0.0000628` → "0.000063" ✔.
- Solution 5: `100¹⁰ = 10²⁰`; at 10⁹/s that is `10¹¹ s = 3169 years` → "over three thousand years" ✔; `2¹⁰ = 1024` ✔.
- Medium task sample size: `100000 × (0.001121/0.001)² = 125664` → "≈125,700 … roughly 126,000" ✔. Analytic route: `Var(1/X) = 1/3 - (ln3/2)² = 0.03159609` → "≈0.0316" ✔; `4 × 0.0316/10⁻⁶ = 126,400` (my exact figure 126,384) ✔.
- Challenge: `105e^{-0.02} = 102.9208607`, so `100 - 102.9209 = -2.9209` ✔; `-2.8846 - (-2.9209) = 0.0363` ✔. Measured per-price standard errors on this seed: call `0.0272`, put `0.0254` → page's "near 0.03" ✔.
- Debugging: `∫₀¹ sin x dx = 1 - cos 1 = 0.4596977` → "≈0.4597" ✔; `2/0.4608 = 4.34` → "wrong by a factor of more than four" ✔.

### Quiz (5 questions, solved from the stem first)

| Q | My independent answer | Stored key | Agree? |
|---|---|---|---|
| 1 (mc) estimator for `∫₂⁵f` from Uniform(2,5) draws | `(b-a)=3` times the sample mean → index 1 | 1 | ✔ |
| 2 (numeric) SE with s = 2.0, N = 400 | `2/20 = 0.1` | 0.1 | ✔ |
| 3 (mc) cut SE by 10× | `N × 100` → index 2 | 2 | ✔ |
| 4 (mc) price 6.70, SE 0.03 | approximate 95% CI `6.70 ± 0.06` → index 1 | 1 | ✔ |
| 5 (numeric) discount 7.25 at r = 0.05 continuous | `e^{-0.05}×7.25 = 6.896413` | 6.8964 (tol 0.005) | ✔ |

Explanation cross-checks: Q2's aside `(2.0/0.05)² = 1600` ✔. Q5's aside "using `1/1.05` gives 6.9048" ✔ (`7.25/1.05 = 6.904762`), and that wrong route lies 0.0084 outside the 0.005 tolerance, so the distractor is correctly excluded. Q4 correctly rejects the "guaranteed" reading, the "biased upwards" reading and the "doubling N halves the SE" reading. Pattern ids `units-scaling`, `algebra-slip`, `probability-misinterpretation`, `compounding-convention` all exist in `data/mistake-patterns.js`.

### Findings on this page

**B-fc-integration-b-001 — "This is the final lesson of the module" is false (confirmed defect, medium).**
`Next action` (line 557) reads: *"This is the final lesson of the module. Head back to the Integration and its applications hub…"* But `content/foundation-companion/integration.html` lists **ten** lessons and says explicitly of Lesson 10 (`lesson-10-improper-type-ii-and-failures.html`, id `fc-integration-l10`, listed at line 67 of the hub): *"Work it after Lesson 9 … then sit the cumulative module test, which samples all ten lessons."* Lesson 10 itself names Lesson 9 as its predecessor and claims the "final lesson" role. A learner following Lesson 9's next-action would stop one lesson early. This looks like text that predates the depth upgrade that added Lesson 10.

**B-fc-integration-b-002 — put–call parity: "the sampling noise largely cancels" is backwards (confirmed defect, medium).**
Challenge-task solution (line 434): *"Reusing the same draws for both options makes the parity check sharp: the sampling noise largely cancels in C − P."*
Measured on the page's own run (seed 4, N = 200,000):

```
call SE 0.0272   put SE 0.0254
SE(C-P) with COMMON draws:      0.0451
SE(C-P) with INDEPENDENT draws: 0.0372
corr(call payoff, put payoff) = -0.464
```

Because exactly one of `max(S_T-K,0)` and `max(K-S_T,0)` is non-zero on each path, the two payoffs have *negative* covariance (`Cov = -E[X]E[Y] < 0`), so common random numbers **increase** the variance of `C - P` rather than cancelling it: `Var(X-Y) = Var(S_T)` exceeds `Var(X)+Var(Y)`. Theoretical check: `disc·√(Var(S_T)/N) = 0.04517`, matching the measured 0.0451. Common random numbers is a genuine variance-reduction technique for *positively* correlated estimators; this is the opposite case, and the page states the rule as if it applied. Everything else in the challenge solution is numerically correct (the observed 0.0363 discrepancy is 0.8 SE of the true 0.045, i.e. entirely consistent with noise) — only the causal explanation is wrong.

**B-fc-integration-b-003 — `drift` does not print as zero (optional-improvement, low).**
Line 200: *"worth noticing so the code's `drift` variable printing as zero does not alarm you."* Two small problems: the code never prints `drift`, and if a learner does print it they see `-3.469446951953614e-18`, not `0` (`0.02 - 0.5*0.2*0.2` is not exact in binary floating point). The mathematical point — that the drift cancels for these parameters — is correct.

**B-fc-integration-b-005 — `erf` described as "the antiderivative" (optional-improvement, low).**
Line 130: *"A special function, erf, is defined to be its antiderivative, which gives us a high-precision reference value `(√π/2)erf(2) ≈ 0.882081`."* `erf(x) = (2/√π)∫₀ˣ e^{-t²}dt` is a *scaled* antiderivative; the sentence's own formula silently supplies the missing `√π/2`, which is mildly confusing since the literal reading would make `∫₀² e^{-x²}dx = erf(2) = 0.995`. The reference value quoted is correct (`0.8820814`).

### Considered and rejected (not defects)

- The "five uniform draws 0.1, 0.3, 0.5, 0.7, 0.9" are a regular grid, and the resulting 0.0033 error is ~0.025 of the true 5-sample SE (0.133) — a flattering illustration. But the points are transparently illustrative, the surrounding text is honest about `1/√N`, and the intermediate example's four-point demo (14% miss) restores calibration. Stylistic.
- `random.gauss` / `random.random` streams are stable between CPython 3.12 (Pyodide 0.26.2) and 3.14, so "run it yourself and you will see these exact numbers" holds.
- Solution 4's "agrees … to three decimal places" (0.749878 vs 0.750000) is correct after rounding.

---

## 4. `lesson-03-properties-consumer-surplus.html`

### What I recomputed

**Simple example.** `∫₀²(3x²-4x+1)dx = 2` (sympy). Factorisation `(3x-1)(x-1)` correct; value at x = 0.5 is `-0.25` ✔; sign-change interval `1/3 < x < 1` ✔.

**Intermediate example.** Roots of `3x = x²-4`: sympy gives `[-1, 4]` ✔. `F(4) = 56/3` ✔, `F(-1) = -13/6` ✔, area `125/6 = 20.8333` ✔ (independent check via the `|a|d³/6` formula: `1·5³/6 = 125/6`). Bounding-box sanity remark is fair (region ≈ 26% of a 5 × 16 box).

**Difficult example.** Horizontal slicing: `∫_{-1}²((y+2)-y²)dy = 9/2` ✔; upper-limit value `10/3` ✔, lower-limit value `-7/6` ✔. Vertical cross-check: `∫₀¹2√x = 4/3` ✔, `∫₁⁴√x = 14/3` ✔, `∫₁⁴(x-2) = 3/2` ✔, second piece `19/6` ✔, total `27/6 = 9/2` ✔. The description of the two vertical regimes (two branches for `0 ≤ x ≤ 1`, line-to-upper-branch for `1 ≤ x ≤ 4`) is geometrically correct.

**Applied surplus example.** `120 - Q² = 2Q + 40 → Q² + 2Q - 80 = 0`; sympy factorisation `(Q-8)(Q+10)` ✔; `Q* = 8`, `P* = 56` from both curves ✔. `CS = ∫₀⁸(64-Q²)dQ = 1024/3 = 341.3333` ✔; `PS = ∫₀⁸(16-2Q)dQ = 64` ✔, and the triangle cross-check `½·8·16 = 64` ✔. Units ("£341.33 thousand" for £/unit × thousand units) are consistent. The economic reading — steep demand near Q = 0 valuing early units at up to £120 against a £56 price, supply starting at £40 — matches the functions.

**Practice solutions 1–5.**
- S1: `2·4 + 5·2 = 18`; independent antiderivative check `[x²+5x]₁³ = 18` ✔; the premise `∫₁³x dx = 4` is itself correct.
- S2: `12 - 7 = 5` ✔; `3·(-5) = -15` ✔.
- S3: roots `[-1/2, 1]` ✔; area `9/8 = 1.125` ✔ (cross-check `|a|d³/6 = 2·1.5³/6 = 1.125`); lower-limit evaluation `-7/24` ✔.
- S4: `∫_{-1}⁰(x³-x) = 1/4`, `∫₀¹(x³-x) = -1/4`, unsigned total `1/2`, signed total 0 ✔.
- S5: `60/(Q+1) = 10 → Q* = 5` ✔; `CS = 60ln6 - 50 = 57.5055682` → "≈57.51" ✔; area under demand `60ln6 = 107.5055682` → "≈107.51" ✔; expenditure `10 × 5 = 50` ✔.

### Quiz (5 questions, solved from the stem first)

| Q | My independent answer | Stored key | Agree? |
|---|---|---|---|
| 1 (mc) `∫₀⁹f` from 10 and -3 | `10 + (-3) = 7` → index 1 | 1 | ✔ |
| 2 (mc) unsigned area with a crossing at x = 1 | split: `∫₀¹(f-g) + ∫₁²(g-f)` → index 1 | 1 | ✔ |
| 3 (numeric) area between `y = x` and `y = x²` on [0,1] | `1/6 = 0.166667` (sympy) | 0.1667 (tol 0.001) | ✔ |
| 4 (numeric) CS for `P_d = 30 - Q²`, `P* = 5` | `Q* = 5`, `∫₀⁵(25-Q²) = 250/3 = 83.3333` | 83.33 (tol 0.05) | ✔ |
| 5 (mc) `∫₅²2f` given `∫₂⁵f = 7` | `2 × (-7) = -14` → index 1 | 1 | ✔ |

Explanations agree with the stems and with my working in every case (Q1's "13 comes from adding magnitudes"; Q3's test point `0.5 > 0.25`; Q4's `Q² = 25 → Q* = 5`; Q5's "forgetting the factor 2 gives -7"). Answer indices are 0-based, confirmed against `js/quiz.js` (`q.choices[q.answer]`). Pattern ids `sign-error`, `algebra-slip`, `wrong-limits` all exist.

### Conceptual checks
Linearity, additivity, orientation and comparison are stated with the right hypotheses (continuity on `[a,b]`, `c ∈ [a,b]`). The area-between-curves rule correctly requires splitting at crossings. The common-mistake box's example (`y = x³ - x` on `[-1,1]` having net signed area 0 but genuine geometric area) is correct and matches Solution 4. The "no dedicated project uses this lesson yet" claim is accurate — no surplus/welfare project exists in `data/projects.js`.

### Verdict
No defects found: 4 worked examples, 5 practice solutions and 5 quiz questions all recomputed and all correct.

---

## Cross-page finding

**B-fc-integration-b-004 — Lesson 6 oversells partial fractions as a convergence tool in Lesson 7 (optional-improvement, low).**
Lesson 6 says (line 34) *"it is a prerequisite for Lesson 7: several convergence questions for improper integrals resolve only after a decomposition splits the integrand into transparent pieces"*, and (line 256) *"the decomposition technique itself returns immediately in Lesson 7, where split integrands settle convergence questions."*
In Lesson 7 exactly **one** item uses partial fractions (practice Solution 5, `∫₁^∞ dx/(x(x+1))`), it is an evaluation rather than a convergence question, and Lesson 7 explicitly makes the *opposite* point about splitting: *"Each piece alone diverges (p = 1), so keep them together."* So the decomposition there does not settle convergence — used naively it would suggest divergence for a convergent integral. The claim is motivational prose rather than a taught rule, but as written it could plant the idea that splitting a rational integrand is a safe convergence test, which it is not.

---

## Summary of findings

| id | severity | class | page | one-line |
|---|---|---|---|---|
| B-fc-integration-b-001 | medium | confirmed-defect | lesson-09 | "final lesson of the module" — Lesson 10 exists and the hub says to work it after Lesson 9 |
| B-fc-integration-b-002 | medium | confirmed-defect | lesson-09 | common random numbers claimed to cancel noise in `C - P`; measured SE rises 0.0372 → 0.0451 |
| B-fc-integration-b-003 | low | optional-improvement | lesson-09 | `drift` prints `-3.47e-18`, not `0`, and the code never prints it |
| B-fc-integration-b-004 | low | optional-improvement | lesson-06 | cross-reference claims decomposition settles Lesson 7 convergence questions; it does not |
| B-fc-integration-b-005 | low | optional-improvement | lesson-09 | `erf` called "the antiderivative"; it is a scaled antiderivative |

Lessons 3, 6 and 7 are sound as far as this verification can determine: every worked example, every practice solution, every table entry and every quiz key was recomputed independently and agreed.
