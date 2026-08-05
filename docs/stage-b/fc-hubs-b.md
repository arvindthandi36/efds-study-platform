# Stage B verification — batch `fc-hubs-b`

Verifier: independent subject-matter check, read-only. No file under `content/` was modified.
Date of run: 2026-08-05.

Pages in scope (6):

| Page | Lines | Quiz questions | Tables | Code blocks |
|---|---|---|---|---|
| `content/foundation-companion/vectors-matrices.html` | 324 | 5 | 0 | 0 |
| `content/foundation-companion/inequalities.html` | 343 | 5 | 2 | 0 |
| `content/foundation-companion/trigonometry.html` | 326 | 5 | 1 | 0 |
| `content/foundation-companion/limits-continuity.html` | 346 | 5 | 2 | 0 |
| `content/foundation-companion/probability.html` | 355 | 5 | 1 | 0 |
| `content/foundation-companion/algebra.html` | 320 | 5 | 1 | 0 |

**Method.** Every displayed numeric result, every table cell, every derivation step and every
back-substitution check was recomputed independently in `python3` using `numpy`, `sympy`,
`fractions.Fraction`, `math.comb`, `itertools.product` and `scipy.optimize.brentq` — never by
copying the page's own arithmetic. All 30 quiz questions were solved from the stem alone before
the stored `answer` field was read. Every quiz JSON block was extracted and `json.loads`-parsed to
confirm it is well-formed, and scanned for HTML-tag-like sequences that would break `innerHTML`
injection. None of the six pages carries an executable code block or an `expected-output` fence,
so there was nothing to run; none carries a seeded simulation.

**Headline result.** The arithmetic on these six pages is clean. Across roughly 230 independently
recomputed values I found **zero arithmetic errors** and **zero quiz-key disagreements**. The
findings below are conceptual/expository, one of them material.

---

## 1. `vectors-matrices.html`

### Recomputed

Simple example (dot products and norms):

| Claim on page | Recomputed | Match |
|---|---|---|
| `1·w = 1(0.6)+1(0.4) = 1.0` | 1.0 | ✓ |
| `w·r = 0.6(2)+0.4(−1) = 1.2−0.4 = 0.8` | 0.8 | ✓ |
| `‖(3,4)‖ = √25 = 5` | 5.0 | ✓ |

Intermediate example:

| Claim | Recomputed | Match |
|---|---|---|
| `Xw = (1.5, 1.0, 2.0)` for `X=[[1,2],[3,−1],[0,4]]`, `w=(0.5,0.5)` | `[1.5 1. 2.]` | ✓ |
| shape claim `3×2 · 2×1 → 3×1` | correct | ✓ |
| `AB = [[7,2],[3,1]]` | `[[7 2],[3 1]]` | ✓ |
| `BA = [[1,2],[3,7]]` | `[[1 2],[3 7]]` | ✓ |

Difficult example: `det M = 4(3)−2(1) = 10` → 10 ✓. `M⁻¹ = [[0.3,−0.2],[−0.1,0.4]]` → matches
`np.linalg.inv` exactly ✓. Verification product `M·[[3,−2],[−1,4]] = [[10,0],[0,10]]` → confirmed ✓.

Applied example (target-return weights): `det A = 1(3)−1(8) = −5` ✓; elimination gives
`w = (0.4, 0.6)` ✓ (`np.linalg.solve` agrees); `A⁻¹ = [[−0.6,0.2],[1.6,−0.2]]` ✓;
back-substitution `8(0.4)+3(0.6) = 5` ✓. The financial sense-check ("5% is closer to 3% than to
8%, so the larger weight sits on the lower-return asset") is correct: |5−3| = 2 < |8−5| = 3.

Common-mistake box: the entrywise product of `[[1,2],[0,1]]` and `[[1,0],[3,1]]` really is the
identity `[[1,0],[0,1]]` — confirmed by `A*B` in numpy. The rhetorical point lands.

Solutions 1–6:

| Solution | Page value | Recomputed | Match |
|---|---|---|---|
| 1 | `0.3(4)+0.7(−2) = −0.2`; `‖(6,8)‖ = 10` | −0.2; 10.0 | ✓ |
| 2 | `Xw = (1.25, 2.00, 1.00)` | `[1.25 2. 1.]` | ✓ |
| 3 | `det C = 4`; `C⁻¹ = [[0.5,−0.5],[−0.75,1.25]]`; product `[[4,0],[0,4]]` | identical | ✓ |
| 4 | `det = −5`; `(x,y) = (3,2)` | −5; `[3. 2.]` | ✓ |
| 5 | `det = −6`; `w = (1/3, 2/3)`; check `10/3+8/3 = 6` | −6; `[0.3333 0.6667]`; 6.0 | ✓ |
| 6 | `AB = [[3,4],[1,2]]`; `BA = [[2,1],[4,3]]` | identical | ✓ |

Solution 6's interpretation (left multiplication by the swap matrix permutes **rows**, right
multiplication permutes **columns**) is correct and matches the computed matrices.

### Quiz — independently solved before reading the key

| Q | My answer | Stored key | Agree |
|---|---|---|---|
| 1 `(2,3)·(4,−1)` | 5 (index 0) | 0 | ✓ |
| 2 shape of `Xw`, X 250×3, w 3×1 | 250×1 (index 0) | 0 | ✓ |
| 3 `det[[3,1],[2,4]]` | 10 | 10 | ✓ |
| 4 form of `A⁻¹` | index 0 | 0 | ✓ |
| 5 `w₁` from `w₁+w₂=1`, `6w₁+2w₂=3` | 0.25 | 0.25 | ✓ |

Distractor explanations audited: Q1 "−5 flips both signs" → −8+3 = −5 ✓; Q3 "adding gives 14" →
12+2 = 14 ✓; Q4 the algebraic identity `[[a,b],[c,d]]·[[d,−b],[−c,a]] = (ad−bc)I` is correct, and
the three distractor diagnoses ("negates without swapping", "swaps without negating", "divides by
`ad+bc`") each match the choice they describe ✓; Q5 "6(0.25)+2(0.75) = 3" ✓.

### Finding

**B-fc-hubs-b-001** (low, optional-improvement) — Q2's explanation says the answer "cannot be
`3×1` (that would need `wᵀX`-style shapes)". With `X` at 250×3 and `w` at 3×1, `wᵀX` is a
`1×3 · 250×3` product, which is undefined; and even where defined it produces a *row* vector, never
a `3×1`. The shape that actually yields `3×1` here is `Xᵀy` with `y` a 250×1 column. The key and
the main body of the explanation are correct — only the parenthetical aside is wrong, and it could
plant the idea that `wᵀX` is a legal product for these operands on a page whose whole discipline is
"check the inner dimensions first".

Everything else on this page is sound.

---

## 2. `inequalities.html`

### Recomputed

Worked example 1: `3−2x ≥ 7` → `−2x ≥ 4` → `x ≤ −2`, i.e. `(−∞,−2]`. `sympy` agrees. The three
spot checks are correct: `x=−3` → 9 ≥ 7 ✓; `x=0` → 3 ≱ 7 ✓; `x=−2` → 7 ≥ 7 ✓.

Worked example 2 sign table, every cell recomputed:

| Interval | Test point | `(x−3)` | `(x+2)` | `E(x)` on page | `E(x)` computed |
|---|---|---|---|---|---|
| `x < −2` | −3 | − | − | + (6) | 6 ✓ |
| `−2 < x < 3` | 0 | − | + | − (−6) | −6 ✓ |
| `x > 3` | 4 | + | + | + (6) | 6 ✓ |

Solution set `(−2,3)` — `sympy.solve_univariate_inequality` returns `Interval.open(-2, 3)` ✓.
Factorisation `(x−3)(x+2)` and the "product −6, sum −1" reasoning are both correct.

Worked example 3 sign table:

| Interval | Test point | Quotient on page | Computed |
|---|---|---|---|
| `x < −1` | −2 | +0.25 | 1/4 ✓ |
| `−1 < x < 2` | 0 | −0.5 | −1/2 ✓ |
| `x > 2` | 3 | +4 | 4 ✓ |

Solution `[−1, 2)` — sympy returns `Interval.Ropen(-1, 2)` ✓. Boundary handling (include the
numerator zero under `≤`, always exclude the denominator zero) is correctly applied.

Worked example 4: `|x−5| < 3` → `(2,8)` ✓. Statistics part: `σ/√n = 1.5/10 = 0.15` ✓;
`1.96 × 0.15 = 0.294` ✓; `2.4 ∓ 0.294 = 2.106 / 2.694` ✓ (exact to 4 d.p.).

Solutions 1–6:

| Solution | Page answer | Recomputed (sympy) | Match |
|---|---|---|---|
| 1 | `(−2, ∞)` | `Interval.open(-2, oo)` | ✓ |
| 2 | roots `2`, `−5/2`; `(−∞,−5/2] ∪ [2,∞)` | `[-5/2, 2]`; same union | ✓ |
| 3 | reduces to `(x−4)/(x+3) > 0`; `(−∞,−3) ∪ (4,∞)` | simplify gives `(x-4)/(x+3)`; same union | ✓ |
| 4 | `(−∞,−4] ∪ [3,∞)` | identical | ✓ |
| 5 | `(0, 5)` | `Interval.open(0, 5)` | ✓ |
| 6 | roots 10 and 50; `10 < q < 50` | `[10, 50]` | ✓ |

Solution 2's discriminant `1+80 = 81`, `√81 = 9`, and the three test values 5, −10, 26 are all
correct. Solution 3's original-form checks (`9 > 1`, `1.125 > 1`, `−1/3 ≯ 1`) are correct.
Solution 6's alternate route via the untransformed quadratic is right too: discriminant
`120² − 4(−2)(−1000) = 14400 − 8000 = 6400`, `√6400 = 80`, `(−120 ± 80)/(−4) = 10, 50` ✓; and
`π(30) = 800`, `π(10) = 0` ✓.

EFDS bridge: `12x + 8y ≤ 96` → `y ≤ 12 − 1.5x` ✓ (sympy: `12 - 3x/2`).

### Quiz

| Q | My answer | Stored key | Agree |
|---|---|---|---|
| 1 `−4x > 12` | `x < −3` (index 0) | 0 | ✓ |
| 2 `x² ≥ 9` | `x ≤ −3 or x ≥ 3` (index 2) | 2 | ✓ |
| 3 largest integer with `7−2x > 1` | 2 | 2 | ✓ |
| 4 `|x−3| < 2` | `1 < x < 5` (index 0) | 0 | ✓ |
| 5 smallest `n` with margin ≤ 0.1 | 865 | 865 | ✓ |

Q5's stated checks are exact: `29.4² = 864.36`; margin at n=865 is `0.0999630`, at n=864 is
`0.1000208`. The page rounds these to `0.09996` and `0.10002` — both correct.

### Finding

**B-fc-hubs-b-002** (low, optional-improvement) — the confidence interval is derived as
`2.106 ≤ μ ≤ 2.694` (closed) and then written in the next sentence as `(2.106%, 2.694%)` (open).
Parentheses are the conventional way to write a CI and the distinction is statistically immaterial
for a continuous parameter, so this is not a mathematical error — but this is the one page on the
platform whose checklist item 4 is "Include numerator zeros only under ≤ / ≥" and whose item 6 is
"Answer in interval notation", so the mismatched bracket undercuts the skill being drilled two
screens earlier. Either `[2.106%, 2.694%]` or a one-clause note that CIs are conventionally
written with parentheses would remove the friction.

Everything else on this page is sound.

---

## 3. `trigonometry.html`

### Recomputed

Exact-value table, every one of the 20 cells checked against `sympy` exact values and the three
decimal approximations against `numpy`:

- `sin`: 0, 1/2, √2/2, √3/2, 1 ✓
- `cos`: 1, √3/2, √2/2, 1/2, 0 ✓
- `tan`: 0, 1/√3, 1, √3, undefined ✓
- `√2/2 = 0.70710678` → page's 0.7071 ✓; `√3/2 = 0.86602540` → 0.8660 ✓; `√3 = 1.73205081` → 1.7321 ✓

Worked example 1: `150° = 5π/6` (sympy) ✓; `gcd(150,180) = 30` ✓; quadrant II; reference angle
`π − 5π/6 = π/6` ✓; `sin(5π/6) = 1/2`, `cos(5π/6) = −√3/2 = −0.8660254` ✓.

Worked example 2: the factorisation `2c²+c−1 = (2c−1)(c+1)` expands correctly ✓; solutions in
`[0,2π)` are `π/3`, `π`, `5π/3` ✓ (`sympy.solve` returns exactly these three; I confirmed `x = π`
separately since `solveset` over the half-open interval drops it — `2(−1)²+(−1)−1 = 0` ✓). The
verification arithmetic at each root is correct.

Worked example 3: `d/dx sin²(3x)` — sympy simplifies the derivative to `3·sin(6x)`, exactly the
page's single-sine form ✓; `f'(π/12) = 3` ✓; `∫₀^{π/6} cos(3x) dx = 1/3` ✓.

Applied example (seasonal sales): amplitude 20 ✓; period `2π/(2π/12) = 12` ✓; max at t = 3 with
`S(3) = 120.0` ✓; min at t = 9 with `S(9) = 80.0` ✓; annual average `(1/12)∫₀¹² S = 100.0` exactly
(sympy) ✓; spot check `S(1) = 110.0` ✓.

Common-trap box: `math.sin(30)` really returns `−0.9880316` ✓ — the page's `−0.988` is correct.
The claim that differentiating sine of a degree-argument gives `(π/180)cos x` is correct.

Solutions 1–6:

| Solution | Page value | Recomputed | Match |
|---|---|---|---|
| 1 | `240° = 4π/3`; `sin = −√3/2`, `cos = −1/2` | identical (sympy) | ✓ |
| 2 | `cos(7π/6) = −√3/2`; `tan(5π/4) = 1` | identical | ✓ |
| 3 | `x = π/3, 2π/3` | `{pi/3, 2*pi/3}` | ✓ |
| 4 | `x = 0, π/6, 5π/6, π` | `{0, pi/6, 5*pi/6, pi}` | ✓ |
| 5 | amplitude 3, period π, max at `x = π/4` | ✓ | ✓ |
| 6 | `g'(x) = sin x + x cos x`, `g'(π/2) = 1`; `∫₀^{π/2} sin = 1` | `x*cos(x)+sin(x)`, 1, 1 | ✓ |

### Quiz

| Q | My answer | Stored key | Agree |
|---|---|---|---|
| 1 `5π/4` to degrees | 225° (index 0) | 0 | ✓ |
| 2 `cos(2π/3)` | −1/2 (index 0) | 0 | ✓ |
| 3 period of `5cos(4x)` | 1.5708 | 1.5708 | ✓ |
| 4 `d/dx sin(5x)` | `5cos(5x)` (index 0) | 0 | ✓ |
| 5 `∫₀^{π/3} sin x dx` | 0.5 | 0.5 | ✓ |

Distractor explanations audited: Q1's claims that 135° = 3π/4, 315° = 7π/4 and 45° = π/4 are all
correct ✓; Q3's exact value `2π/4 = π/2 = 1.5707963` rounds to the stored 1.5708 within the stated
0.001 tolerance ✓.

EFDS-bridge claim checked: the difference equation `y_t = 1.2y_{t−1} − 0.5y_{t−2}` does have
complex characteristic roots (`np.roots([1,−1.2,0.5])` → `0.6 ± 0.3742i`) with modulus
`0.7071 < 1`, so "damped cosine" is right ✓. The identity `a sinθ + b cosθ` = a single shifted sine
of amplitude `√(a²+b²)` is correct ✓.

### Finding

**B-fc-hubs-b-003** (low, optional-improvement) — the harmonic-regression paragraph says "Two
parameters replace eleven monthly dummy variables: a real degrees-of-freedom saving on short
samples." One sine/cosine pair at the fundamental frequency spans only *sinusoidal* seasonal
shapes; eleven monthly dummies span *arbitrary* month-specific effects. The pair is a restriction
of the dummy model, not an equivalent reparameterisation, and the restriction is testable. The
preceding sentence ("the pair can represent a wave peaking in any month") half-signals this, but a
learner could carry away that the two specifications are interchangeable — a live misconception in
year-2 econometrics. A clause such as "provided the seasonal pattern is close to a single annual
sinusoid; extra harmonics are added when it is not" would fix it without lengthening the section.

The "Core" + "Optional extension" badge pair is **not** a defect: `data/curriculum.js:78` stores
`status: 'core', role: 'Optional extension'`, so the two badges render two different fields.

Everything else on this page is sound.

---

## 4. `limits-continuity.html`

### Recomputed

Worked example 1: limit is 6 (sympy) ✓; the numeric check `(3.0001² − 9)/0.0001 = 6.0001000` ✓.

Worked example 2: limit is 1/4 (sympy) ✓; the numeric check `(√4.0001 − 2)/0.0001 = 0.24999844`,
which the page reports as "≈ 0.2500" ✓.

Worked example 3(a): `lim (3x²−5x+1)/(2x²+7) = 3/2` ✓.
Worked example 3(b): `lim (√(9x²+4x) − 3x) = 2/3` ✓; the numeric check at `x = 10⁶` gives
`0.66666659`, which the page reports as "≈ 0.66667" ✓.

Applied example (a) — compounding table, every cell recomputed from `1000(1+0.05/n)ⁿ`:

| Compounding | n | Page | Recomputed |
|---|---|---|---|
| Annual | 1 | 1,050.0000 | 1050.0000 ✓ |
| Monthly | 12 | 1,051.1619 | 1051.1619 ✓ |
| Daily | 365 | 1,051.2675 | 1051.2675 ✓ |
| Continuous | → ∞ | 1,051.2711 | 1051.2711 ✓ |

The two prose claims are also exact: annual → monthly gains `£1.1619` ("£1.16" ✓); daily →
continuous gains `£0.00360` ("less than half a penny" ✓).

Applied example (b) — bond yield by IVT:

| Page | Recomputed |
|---|---|
| `100/1.05 = 95.2381` | 95.2381 ✓ |
| `100/1.05² = 90.7029` | 90.7029 ✓ |
| `f(0.05) = 10.9410` | 10.9410 ✓ |
| `100/1.15 = 86.9565` | 86.9565 ✓ |
| `100/1.15² = 75.6144` | 75.6144 ✓ |
| `f(0.15) = −12.4291` | −12.4291 ✓ |
| `r* ≈ 9.38%` | `brentq` → 0.0938363 ✓ |

The IVT is stated with both hypotheses (continuity on the closed interval, `N` strictly between the
endpoint values) and both are explicitly verified in the worked example — correct practice.

Solutions 1–6:

| Solution | Page value | Recomputed | Match |
|---|---|---|---|
| 1 | 7; factorisation `(x+5)(x−2)` | 7; `(x-2)*(x+5)` | ✓ |
| 2 | 1/2 | 1/2 | ✓ |
| 3 | 5/4 | 5/4 | ✓ |
| 4 | left −1, right +1, two-sided DNE | ✓ | ✓ |
| 5 | `c = 8` | limit = 8 | ✓ |
| 6 | `h(1) = −3`, `h(2) = 5`, root ≈ 1.516 | −3, 5, `brentq` → 1.5159802 | ✓ |

### Quiz

| Q | My answer | Stored key | Agree |
|---|---|---|---|
| 1 `lim_{x→1}(x²−1)/(x−1)` | 2 (index 2) | 2 | ✓ |
| 2 `lim_{x→∞}(2x+1)/(x+3)` | 2 | 2 | ✓ |
| 3 definition of continuity | three conditions (index 2) | 2 | ✓ |
| 4 `k` making the piecewise function continuous | 3 | 3 | ✓ |
| 5 `lim_{x→0} sin x / x` | 1 (index 1) | 1 | ✓ |

Q5's explanation quotes `sin(0.01) = 0.0099998…` — exact value `0.00999983333`, ratio
`0.99998333` ✓. The squeeze `cos x ≤ sin x / x ≤ 1` near 0 is stated correctly. Q3's aside that
`|x|` has a corner at 0 yet is continuous there is correct and correctly distinguishes continuity
from differentiability.

Bridge claim checked: the annuity identity `(C/r)(1 − (1+r)^{−n}) → C/r` is correct, and the
perpetuity limit follows from `(1+r)^{−n} → 0` for `r > 0` ✓.

**No findings on this page.** It is the cleanest of the six: 4 tables, 3 worked examples, 1 applied
example, 6 solutions and 5 quiz questions all reproduce exactly.

---

## 5. `probability.html`

### Recomputed

Simple example: enumerated all 36 ordered pairs. `P(sum = 8) = 5/36 = 0.13889` (page: ≈0.139 ✓).
Conditioning on "first die even" leaves exactly 18 outcomes, 3 of which sum to 8, so
`P(A|B) = 3/18 = 1/6 = 0.16667` (page: ≈0.167 ✓). The formula route `(3/36)/(18/36)` gives the same
✓. The explanation (a first roll of 1 cannot reach 8, so removing the odd first-rolls raises the
probability) is correct.

Intermediate example (stock screen): `P(F) = 0.8(0.1) + 0.2(0.9) = 0.26` ✓;
`P(G|F) = 0.08/0.26 = 4/13 = 0.307692` (page: ≈0.308 ✓, and "≈0.31" in the trap box and
interview section — both correct roundings of the same number). The natural-frequency restatement
in the Diagnosis section (1,000 stocks → 80/260) is arithmetically consistent: 80 + 180 = 260 and
80/260 = 0.3077 ✓.

Difficult example (continuous RV), every step recomputed symbolically:

| Step | Page | sympy |
|---|---|---|
| (a) `k` | 3/4 | `solve(∫₋₁¹ k(1−x²) − 1)` → `[3/4]` ✓ |
| (b) `F(x) = 1/2 + 3x/4 − x³/4` | — | `-x³/4 + 3x/4 + 1/2` ✓ |
| `F(−1), F(0), F(1)` | 0, 1/2, 1 | 0, 1/2, 1 ✓ |
| (c) `P(X > 1/2)` | 5/32 = 0.15625 | 5/32 ✓ |
| cdf cross-check `F(1/2) = 27/32` | 27/32 | 27/32 ✓ |
| (d) `E[X]` | 0 | 0 ✓ |
| `E[X²]` | 1/5 | 1/5 ✓ |
| `Var`, `sd` | 1/5, ≈0.447 | 1/5, 0.4472136 ✓ |

The intermediate fraction arithmetic in part (c) is also exact: `(1/2)³/3 = 1/24`,
`1/2 − 1/24 = 11/24`, `2/3 = 16/24`, `(3/4)(5/24) = 5/32` ✓.

Applied example (return as a random variable):

| Page | Recomputed |
|---|---|
| `E[R] = 0.0025` | 0.0025 ✓ |
| `E[R²] = 0.002725` | 0.002725 ✓ |
| `Var(R) = 0.00271875` | 0.00271875 ✓ |
| `sd(R) ≈ 0.0521` (5.21%) | 0.05214163 ✓ |
| `E[W] = £10,025` | 10025.0 ✓ |
| `sd(W) ≈ £521` | 521.4163 ✓ |

Solutions 1–6:

| Solution | Page value | Recomputed | Match |
|---|---|---|---|
| 1 | `C(10,4) = 210`; `C(4,2)C(6,2) = 90`; `3/7 ≈ 0.429` | 210, 90, 3/7 = 0.42857 | ✓ |
| 2 | `1/4 · 3/13 = 3/52 = P(A∩B)` → independent | identical fractions | ✓ |
| 3 | `P(F) = 0.299`; `P(S|F) = 285/299 ≈ 0.953` | 0.299, 0.9531773 | ✓ |
| 4 | `c = 1/10`; `E[X] = 3.0`; `E[X²] = 10.0`; `Var = 1.0` | 1.0, 3.0, 10.0, 1.0 | ✓ |
| 5 | density valid; `P(X≤½) = 1/8`; `E[X] = 3/4`; `E[X²] = 3/5`; `Var = 3/80 = 0.0375`; `sd ≈ 0.194` | 1, 1/8, 3/4, 3/5, 3/80, 0.1936492 | ✓ |
| 6 | `E[R] = 0.065`; `E[R²] = 0.01525`; `Var = 0.011025`; `sd = 0.105` exactly | identical | ✓ |

### Quiz

| Q | My answer | Stored key | Agree |
|---|---|---|---|
| 1 `P(A∪B)` with 0.5/0.4/0.2 | 0.7 (index 1) | 1 | ✓ |
| 2 fraud posterior | 0.16667 | 0.167 (tol 0.005) | ✓ |
| 3 `Var(X)` for {−1,0,2} with {0.3,0.2,0.5} | 1.81 | 1.81 | ✓ |
| 4 `P(X ≤ 0.5)` for `f = 2x` on [0,1] | 0.25 (index 1) | 1 | ✓ |
| 5 `Var(aX+b)` | `a²Var(X)` (index 2) | 2 | ✓ |

Q2's stated intermediate values are exact: fraud branch 0.0099, legitimate branch 0.0495, total
0.0594, posterior exactly 1/6 ✓ — and "five of every six flags are false alarms" follows correctly.
Q3's intermediates `E[X] = 0.7`, `E[X²] = 2.3`, `2.3 − 0.49 = 1.81` all check ✓. Q5's explanation
correctly separates the `a²` (variance) from the `|a|` (standard deviation) case.

### Finding

**B-fc-hubs-b-004** (medium, confirmed-defect) — the method box's "Sanity checks, **always**" list
asserts "a posterior sits between the prior and certainty", and the Universal checklist repeats it
as "posterior between prior and 1". As an unconditional rule this is false. A posterior lies above
the prior only when the observed evidence is *confirming* — i.e. when the likelihood ratio exceeds
1. When the evidence points the other way the posterior falls **below** the prior, and it may fall
below it by a lot. The complementary half of this page's own worked example demonstrates it: with
`P(G) = 0.10`, `P(F|G) = 0.80`, `P(F|Gᶜ) = 0.20`, conditioning on *not* being flagged gives
`P(G|Fᶜ) = 0.02/0.74 = 0.027`, far below the prior of 0.10. Exactly the same happens for the
standard "probability of disease given a negative test" exercise the learner will meet next.
Because this is presented as an always-applicable check, a learner who correctly computes a
posterior below the prior will conclude they have made an error and go looking for a mistake that
is not there. The true invariant is the one the page already gives a sentence later — that a small
prior drags the posterior well below the test's headline accuracy — plus "the posterior moves
towards the direction the evidence points, and stays in [0,1]".

The two occurrences (method box, universal checklist) should be corrected together. This needs
rewording rather than a value substitution, so it is not an obvious fix.

Everything else on this page is sound.

---

## 6. `algebra.html`

### Recomputed

Simple example: `x/3 + 2 = (x−1)/2` → `x = 15` (sympy) ✓; both sides evaluate to 7.0 at x = 15 ✓.

Intermediate example: `sympy.factor(2x²−5x−3)` → `(x−3)(2x+1)`, matching the page ✓. The
`(2x+p)(x+q)` search logic (`pq = −3`, `2q + p = −5`, `p = 1`, `q = −3`) is algebraically correct.
Discriminant `(−5)² − 4(2)(−3) = 49` ✓; roots `−1/2` and `3` ✓; both back-substitution checks
evaluate to 0 ✓.

Difficult example: `x² − 4x + 7 = 2x − 1` → `x² − 6x + 8 = 0` → `x = 2, 4` (sympy) ✓;
`y = 3, 7` from the line ✓, and the parabola gives the same y-values (`4−8+7 = 3`, `16−16+7 = 7`) ✓.

Applied example (market equilibrium with a tax):

| Page | Recomputed |
|---|---|
| (a) `p* = 30` | sympy → 30 ✓ |
| (a) `Q = 30` from both curves | 30 and 30 ✓ |
| (b) taxed supply `Qs = 2p − 40` | `2(p−5)−30 = 2p−40` ✓ |
| (b) `p* = 32` | sympy → 32 ✓ |
| (b) `Q = 24` from both curves | 24 and 24 ✓ |
| (b) seller receives 27 | 32 − 5 = 27 ✓ |
| (b) incidence £2 buyers / £3 sellers | 32−30 = 2; 30−27 = 3 ✓ |
| (b) revenue `5 × 24 = 120` (thousand) | 120 ✓ |

The incidence split is also right against the standard formula: with `Qd = a − bp`, `Qs = c + dp`,
the buyer's share is `d/(b+d) = 2/5` → £2, the seller's `b/(b+d) = 3/5` → £3 ✓.

The trap box is correct, including the numerical refutation (`x = y = 1` makes the wrong version
claim `4 = 2`) and the analogous false distributions of `√` and reciprocal over addition.

The motivating claim in "Why this matters" is also true as stated: `0.9¹⁰ = 0.3487`, so a ten-line
derivation at 90% per-line accuracy does fail more often than it succeeds; at 99% it succeeds
`0.99¹⁰ = 0.904` of the time.

Solutions 1–6:

| Solution | Page value | Recomputed | Match |
|---|---|---|---|
| 1 | `x = (4y+2)/(y−3)`, `y ≠ 3` | sympy → `2(2y+1)/(y−3)` (identical) | ✓ |
| 1 check | `x=5 → y=17`, back to `x=5` | 17.0, 5.0 | ✓ |
| 2 | `3x² − 8x + 14`; one-number test = 10 both sides | `3x²−8x+14`; 10 and 10 | ✓ |
| 3 | `(x−8)(x+3)`; disc 121; roots 8, −3 | identical | ✓ |
| 4 | `x = 2`, `y = 3` | `{x: 2, y: 3}` | ✓ |
| 5 | `(x−3)/(x−2)`; undefined at −3 and 2; test = 2/3 | identical | ✓ |
| 6 | `2√7 + 4`; ≈ 9.2915 | `4 + 2√7` = 9.29150262 vs original 9.29150262 | ✓ |

Solution 1's parenthetical — that the excluded `y = 3` is the horizontal asymptote and the one
output never produced — is correct for `y = (3x+2)/(x−4)`.

Solution 5's remark that the simplified form is defined at `x = −3` while the original is not, and
that the restriction travels with the answer, is correct and a genuinely useful point.

### Quiz

| Q | My answer | Stored key | Agree |
|---|---|---|---|
| 1 `4(x−3) = 2x+6` | `x = 9` (index 0) | 0 | ✓ |
| 2 factorise `x²−5x+6` | `(x−2)(x−3)` (index 0) | 0 | ✓ |
| 3 `2x+y=11`, `x−y=1`, give `x` | 4 | 4 | ✓ |
| 4 `(x+y)²` | `x²+2xy+y²` (index 0) | 0 | ✓ |
| 5 larger root of `x²−2x−15` | 5 | 5 | ✓ |

Every distractor diagnosis was checked by recomputation: Q1's "`4.5` comes from expanding
`4(x−3)` as `4x−3`" — solving `4x−3 = 2x+6` does give `x = 9/2` ✓, and "`−3` comes from
`2x = 6−12`" gives `x = −3` ✓. Q2's three distractor expansions (`x²+5x+6`, `x²−7x+6`, `x²−5x−6`)
are each exactly what sympy returns ✓. Q5's discriminant `4 + 60 = 64` and `(2±8)/2 = 5, −3` ✓.

Bridge arithmetic: `8w + 3(1−w) = 6` → `w = 3/5` ✓ with the check `4.8 + 1.2 = 6` ✓; and
`2.5 + 0.8x = 10` → `x = 9.375` ✓ with the check `2.5 + 7.5 = 10` ✓.

### Finding

**B-fc-hubs-b-005** (low, optional-improvement) — the tax-incidence sentence says the £2/£3 split
"mirrors the slopes of the two curves". The correct relation is a swap, not a mirror: the buyers'
£2 equals the *supply* slope's share `d/(b+d) = 2/5`, and the sellers' £3 equals the *demand*
slope's share `b/(b+d) = 3/5`. Read casually, "mirrors the slopes" invites the inference that the
steeper curve's side bears the smaller burden, which is the incidence rule backwards. Naming the
rule explicitly — the less price-responsive side bears more of the tax; here demand is the more
responsive (|dQd/dp| = 3 > |dQs/dp| = 2), so sellers carry £3 of the £5 — would make the sentence
teach rather than gesture. The numbers themselves are all correct.

Everything else on this page is sound.

---

## Cross-cutting tooling checks

- All six `<script type="application/json">` quiz blocks parse cleanly under `json.loads`
  (5 questions each, 30 total). No malformed JSON, no duplicate ids within a page.
- No block contains a `<` immediately followed by a letter, `/`, `!` or `?`, so none can produce a
  bogus tag when `js/quiz.js` writes the question text through `container.innerHTML` (line 89).
- `limits-continuity.html` is the only page in the batch carrying an HTML entity inside its quiz
  JSON (`&gt;` in Q4's stem, `x&gt;1`). This is **safe and correct**: `js/quiz.js:52` reads the
  block with `script.textContent` (entities preserved verbatim as source text) and then re-inserts
  it via `innerHTML` at line 89, at which point the HTML parser decodes `&gt;` back to `>` before
  KaTeX sees it. Not a defect; recorded here only so a future fix pass does not "correct" it.
- Per the FIX-01 note, the many `&lt;` / `&gt;` occurrences inside KaTeX spans in page prose
  (heaviest on `inequalities.html`, 51 lines) were treated as correct and were not counted as
  defects.
- The `badge core` / label mismatch across the batch (`algebra.html` and `inequalities.html` render
  one badge, the other four render two) traces to the pages omitting the `role` badge, not to a
  content error; `data/curriculum.js` carries `status` and `role` as separate fields. Presentation
  only — not reported as a subject-matter finding.

---

## Summary

| Page | Values recomputed | Quiz Qs solved | Key disagreements | Findings |
|---|---|---|---|---|
| vectors-matrices | ~45 | 5 | 0 | 1 (low) |
| inequalities | ~45 | 5 | 0 | 1 (low) |
| trigonometry | ~50 | 5 | 0 | 1 (low) |
| limits-continuity | ~40 | 5 | 0 | 0 |
| probability | ~40 | 5 | 0 | 1 (medium) |
| algebra | ~35 | 5 | 0 | 1 (low) |
| **Total** | **~255** | **30** | **0** | **5** |

No arithmetic error was found anywhere in the batch. The single finding with real teaching
consequence is **B-fc-hubs-b-004** (probability: the "posterior always sits between the prior and
certainty" sanity check, which is false for disconfirming evidence and appears twice). The other
four are precision-of-expression improvements, none of which changes a numerical answer.

None of the five findings has an obvious one-token fix; all involve rewording and should get a
second opinion before being applied.
