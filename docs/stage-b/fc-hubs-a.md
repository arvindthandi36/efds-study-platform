# Stage B subject-matter verification — batch `fc-hubs-a`

Verifier: independent Stage B pass. Date: 2026-08-05.
Mode: **read-only**. No content file was edited; `tools/build.py` was not run.

## Scope

| # | Page | Lines | Quiz id | Quiz Qs |
|---|------|-------|---------|---------|
| 1 | `content/foundation-companion/multivariable.html` | 344 | `fc-multivariable-check` | 5 |
| 2 | `content/foundation-companion/optimisation.html` | 340 | `fc-optimisation-check` | 5 |
| 3 | `content/foundation-companion/derivative-applications.html` | 337 | `fc-derivative-applications-check` | 5 |
| 4 | `content/foundation-companion/functions-graphs.html` | 334 | `fc-functions-graphs-check` | 5 |
| 5 | `content/foundation-companion/differentiation.html` | 401 | `fc-differentiation-check` | 5 |
| 6 | `content/foundation-companion/sequences-series.html` | 346 | `fc-sequences-series-check` | 5 |

**Totals: 6 pages, 30 quiz questions independently solved, 0 disagreements with the stored answer keys.**

Findings: **2 confirmed defects** (1 medium, 1 low) and **4 optional improvements** (all low). No
critical or high-severity issue. All six pages are, on the mathematics, sound.

## Method

1. Read every page end to end: prose, badge rows, lesson rosters, definition / method / trap boxes,
   every worked example, every practice question, every `<details class="solution">` block,
   the diagnosis paragraphs, checklists, EFDS-bridge bullets, interview paragraphs and the embedded
   quiz JSON.
2. Recomputed **every** numeric claim from first principles with `python3`, never from the page's own
   arithmetic:
   - `sympy` for every symbolic derivative, partial derivative, Hessian entry, stationary-point
     system, Lagrange system and profit/utility algebra;
   - `mpmath` at 20–30 decimal digits for every transcendental, every Newton–Raphson trajectory,
     every discount factor and every stated rounding;
   - `fractions.Fraction` for exact rational work (geometric partial sums, recurring decimals);
   - `mpmath.diff` / `mpmath.findroot` as an *independent* check on stated derivatives, including
     the two implicit-differentiation slopes, which were obtained by numerically solving the curve
     for `y(x)` and differentiating that.
3. Solved each of the 30 quiz questions from the stem alone, wrote the answer down, and only then
   opened the stored `answer` value and the `explain` text.
4. Checked internal agreement: stem ↔ stored key ↔ explanation ↔ displayed working, including that
   each named distractor really does arise from the slip the explanation attributes to it.
5. Checked theorem hypotheses (MVT/Rolle, Young's theorem, the Lagrange constraint qualification,
   the closed-and-bounded argument, geometric convergence) and the economics/finance reasoning
   (direction of elasticity effects, Euler's exhaustion theorem, shadow-price interpretation,
   discount-bond logic, diversification, Gordon growth convergence).
6. Structural / tooling checks (read-only): JSON-parsed all six `<script type="application/json">`
   blocks; verified every `answer` index in range, every `patterns` array the same length as its
   `choices`, `patterns[answer] === null` in every MC question, and every mistake-pattern id
   (`conditions-ignored`, `missing-chain-factor`, `notation-misread`, `algebra-slip`, `sign-error`,
   `units-scaling`, `probability-misinterpretation`, `compounding-convention`) resolvable in
   `data/mistake-patterns.js`; every `data-readiness-lesson` / `data-lesson-state` /
   `data-lesson-complete` id present in `data/generated.js`; every internal `.html` link target
   present on disk. **All structural checks pass.**

There are no code blocks, no `expected-output` blocks and no seeded simulations anywhere in this
batch, so nothing needed executing beyond my own recomputation. Note per the brief: `&lt;` inside
KaTeX is FIX-01's correct escaping and is not reported.

---

## Page 1 — `multivariable.html` (Multivariable calculus and partial derivatives)

### Numbers recomputed (page value → my value)

**Simple example, `f = x³y² + 4xy − 3y`**
- `f_x = 3x²y² + 4y`, `f_y = 2x³y + 4x − 3` → sympy agrees exactly.
- `f_x(1,2) = 20`, `f_y(1,2) = 5` → 20, 5 ✓
- `f_xx = 6xy²`, `f_yy = 2x³`, `f_xy = f_yx = 6x²y + 4` → identical ✓
- At `(1,2)`: `f_xx = 24`, `f_yy = 2`, `f_xy = 16` → 24, 2, 16 ✓

**Intermediate example, `f = x² + 3xy + y²`**
- `∇f(2,1) = (7,8)` ✓; `‖∇f‖ = √113 = 10.63014581…` → page's `10.630` ✓
- `dz/dt|₀ = 7(1) + 8(2) = 23` ✓
- Substitution: `z(t) = 11t² + 23t + 11` (sympy `expand`) → page's `11 + 23t + 11t²` ✓;
  `z'(t) = 22t + 23`, `z'(0) = 23` ✓
- `√5 = 2.23607`, `√113·√5 = 23.7697` → page's `≈ 23.77 > 23` ✓ (Cauchy–Schwarz direction correct)

**Difficult example, `f = x³ + y³ − 3xy`**
- Real stationary points `(0,0)`, `(1,1)` (sympy returns those two plus the two complex roots of
  `x²+x+1`, confirming the page's discriminant argument) ✓
- `f_xx = 6x`, `f_yy = 6y`, `f_xy = −3` ✓; `D(0,0) = −9` saddle ✓; `D(1,1) = 27 > 0`, `f_xx = 6 > 0`
  minimum, `f(1,1) = −1` ✓
- Slice check: `f(x,x) = 2x³ − 3x²` ✓ and `f(x,−x) = 3x²` ✓ (both by `sympy.expand`)

**Applied Cobb–Douglas, `Q = 20K^½L^½` at `(25,64)`**
- `Q = 800` ✓; `MP_K = 10√(L/K) = 16` ✓; `MP_L = 10√(K/L) = 6.25` ✓
- `Q_KK = −5√L·K^(−3/2) = −8/25 = −0.32` ✓; `Q_LL = −25/512 = −0.048828…` → page's `≈ −0.0488` ✓
- `Q_KL = 5/√(KL) = 1/8 = 0.125 > 0` ✓ (complements — sign and economics both correct)
- Euler: `25(16) + 64(6.25) = 800 = Q` ✓ (exponents sum to 1, CRS — theorem correctly hypothesised)
- Isoquant slope `dK/dL = −MP_L/MP_K = −25/64 = −0.390625` → page's `−25/64 ≈ −0.39` ✓

**Common-mistake box** `f = x²+3xy+y²` at origin: `D = 4 − 9 = −5` ✓; `f(x,x) = 5x²`,
`f(x,−x) = −x²` ✓.

**Solutions 1–6** — all recomputed symbolically:
1. `f_x = 6xy+2`, `f_y = 3x²−3y²`, `f_xx = 6y`, `f_yy = −6y`, `f_xy = f_yx = 6x` ✓
2. `∇f(1,2) = (4,5)`; `√41 = 6.4031242…` → `6.403` ✓; `D_u f = 32/5 = 6.4` ✓ and `6.4 < 6.403` ✓
3. Chain: `30`; substitution `z(t) = 4t⁴ + 4t³ + t²`, `z'(1) = 30` ✓
4. Stationary points `(0,0)` and `(18,6)` (origin verified by hand since sympy's positivity
   assumption suppresses it); `D(0,0) = −36` saddle, `D(18,6) = 36 > 0` min, `f(18,6) = −108` ✓
5. `Q = 720`; `MP_K = 80/9 = 8.8889` ✓; `MP_L = 60` ✓; `Q_LL = −2.5` ✓; Euler `240+480 = 720` ✓
6. `π = 52q₁ − 3q₁² + 40q₂ − 4q₂² − q₁q₂` (sympy expand) ✓; FOCs `52−6q₁−q₂`, `40−q₁−8q₂` ✓;
   solution `(8,4)` ✓; `D = 47 > 0`, `π₁₁ = −6 < 0` max ✓; `P₁ = 36`, `P₂ = 28`, `π = 288` ✓

**EFDS bridge** — `U = x^½y^½` at `(4,9)`: `MU_x = 3/4`, `MU_y = 1/3`, `MRS = 9/4 = 2.25` ✓.
Gradient-descent step from `(2,1)` with `η = 0.1` → `(1.6, 0.8)`, loss `5 → 3.2` ✓.

### Quiz — 5 questions solved independently

| # | My answer (before reading the key) | Stored | Match |
|---|---|---|---|
| 1 | `2xy³ + 3` (index 0) | 0 | ✓ |
| 2 | `dz/dt = 8(1)+4(2) = 16`; substitution `2t³+4t²+2t`, `z'(1) = 16` | 16 | ✓ |
| 3 | `D = 4(1) − 3² = −5 < 0` → saddle (index 0) | 0 | ✓ |
| 4 | `∂Q/∂L = 5√(K/L) = 5·6/5 = 6` | 6 | ✓ |
| 5 | steepest ascent ⟂ level curve (index 0) | 0 | ✓ |

Distractor claims checked: Q4's `MP_K = 25/6 = 4.1667` ✓ matches the explanation's "≈ 4.17".

### Verdict
**Sound.** No defect found. Every one of ~45 numeric claims reproduced; every definition
(Young's theorem with its continuity hypothesis, the `D = 0` silent branch, "local classification
never settles a global claim") is correctly stated and correctly hedged.

---

## Page 2 — `optimisation.html` (Optimisation, unconstrained and constrained)

### Numbers recomputed

**Simple example (fence).** `A(x) = 20x − x²`, `A' = 20 − 2x`, `x = 10`, `A'' = −2`, `A = 100` m² ✓;
endpoints `A(0) = A(20) = 0` ✓.

**Intermediate example, `f = x³ − 3x + y²`.** Stationary points `(1,0)`, `(−1,0)` (sympy) ✓;
`f_xx = 6x`, `f_yy = 2`, `f_xy = 0`, `D = 12x` ✓; `D(1,0) = 12 > 0` min with `f = −2` ✓;
`D(−1,0) = −12 < 0` saddle with `f = 2` ✓; slice `f(−1,y) = y² + 2` ✓ (sympy expand).
Sign-change claim at `x = −1` on `f(x,0) = x³−3x` verified: `f'(−1.1) = +0.63`, `f'(−0.9) = −0.57`
→ `+` to `−`, local max ✓.

**Difficult example (Lagrange on a circle).** FOCs `1−2λx`, `1−2λy` ✓; `x = y`, `x = ±1` ✓;
`λ = ±½` ✓; `f = ±2` ✓. Tangency: distance from origin to `x+y=2` is `√2` = the radius ✓.
Envelope: `f*(c) = 2√(c/2) = √(2c)`, `df*/dc = 1/√(2c)`, at `c = 2` gives exactly `½` (sympy) ✓;
`√4.2 = 2.04939015…` → `2.0494` ✓, improvement `0.0494` vs `λΔc = 0.05` ✓.

**Applied example (consumer choice).** `x = 25`, `y = 10`, `U = 250`, `λ = 5` ✓ (both routes).
`λ = MU_x/p_x = 10/2 = 5` and `MU_y/p_y = 25/5 = 5` ✓. General income: `x = m/4`, `y = m/10`,
`U*(m) = m²/40`, `dU*/dm = m/20 = 5` at `m = 100` ✓. Discrete check `U*(101) = 255.025`,
improvement `5.025` ✓ (mpmath). The ordinality caveat about `λ` under a monotone re-labelling of
utility is correct and is a genuinely good piece of economics hygiene.

**Solutions 1–6.**
1. `AC = Q² − 6Q + 20`, `Q = 3`, `AC'' = 2`, `AC(3) = 11`, `MC(3) = 11` ✓; the identity
   `AC' = (MC − AC)/Q` verified symbolically ✓.
2. Same function as page 1's difficult example; `D = 36xy − 9` ✓; `(0,0)` saddle, `(1,1)` min ✓.
3. `λ = 2`, `x = 3`, `y = 4`, `f = 25` ✓; point–line distance `25/5 = 5`, `5² = 25` ✓;
   general `c`: `λ = 2c/25`, `f*(c) = c²/25`, `df*/dc|₂₅ = 2` (sympy) ✓.
4. `x = 30`, `y = 20`, `U = 12000`, `λ = 400` ✓; `MRS = y/(2x) = 20/60 = 1/3 = p_x/p_y` ✓;
   general income `U*(m) = 4m³/243` (sympy simplify), `dU*/dm = 4m²/81 = 400` at `m = 90` ✓;
   `U*(90) = 12000` ✓. The discarded corner candidate `(90,0), λ = 0` really does solve the FOC
   system — I checked it ✓.
5. `f = x²+4xy+y²`: unique stationary point `(0,0)` (sympy), `D = 4 − 16 = −12` ✓;
   `f(x,x) = 6x²`, `f(x,−x) = −2x²` ✓.
6. `λ = ±½`; candidates `(2,2), (−2,−2)` with `f = 4` and `(2,−2), (−2,2)` with `f = −4` ✓.

**EFDS bridge (minimum-variance portfolio).** `V(w) = 0.04w² + 0.09(1−w)²`;
`V'(w) = 13w/50 − 9/50 = 0.26w − 0.18` (sympy expand) ✓; `w* = 9/13 = 0.69230769…` → `0.6923` ✓;
`V'' = 0.26 > 0` ✓; `V_min = 9/325 = 0.02769231` → `0.0277` (4 d.p.) ✓;
`σ = √(9/325) = 0.16641006` → `16.64%` ✓, strictly below `20%` and `30%` ✓. The "uncorrelated"
hypothesis is stated and is exactly what licenses `V = w²σ₁² + (1−w)²σ₂²` ✓.

### Quiz — 5 questions solved independently

| # | My answer | Stored | Match |
|---|---|---|---|
| 1 | `D = 4 − 9 = −5` → saddle (index 0) | 0 | ✓ |
| 2 | `x = y = 5`, `f = 25` | 25 | ✓ |
| 3 | tangency / parallel gradients (index 0) | 0 | ✓ |
| 4 | `x = 4y`, `8y = 40`, `y = 5`, `λ = 5` | 5 | ✓ |
| 5 | `λ = dC*/dq` → one more unit ≈ +£3 (index 0) | 0 | ✓ |

Q4's envelope cross-check in the explanation (`U*(m) = m²/16`, `dU*/dm = 40/8 = 5`) recomputed and
correct ✓.

### Verdict
**Sound.** No defect found. Notably careful: the constraint qualification `∇g ≠ 0` is stated in the
definition box; the classification of Lagrange candidates is done by value comparison on a closed
bounded set rather than by misapplying the unconstrained Hessian test; and the diagnosis paragraph
explicitly warns against that misapplication.

---

## Page 3 — `derivative-applications.html` (Applications of derivatives)

### Numbers recomputed

**MVT worked instance.** `(f(4)−f(1))/3 = 15/3 = 5`; `2c = 5`, `c = 2.5 ∈ (1,4)` ✓.

**Simple example, `f = x³ − 3x² + 1`.** `f' = 3x(x−2)`; `f''(0) = −6`, `f''(2) = 6`;
`f(0) = 1`, `f(2) = −3` ✓. Sign table reproduced ✓.

**Intermediate example, `f = x²e^{−x}`.**
- `f' = x(2−x)e^{−x}` ✓; `f(2) = 4e^{−2} = 0.541341133` → `0.5413` ✓
- `f'' = (x²−4x+2)e^{−x}` ✓; roots `2 ± √2 = 0.5857864, 3.4142136` → `0.586`, `3.414` ✓
- Inflection heights: `f(2−√2) = 0.1910182`, `f(2+√2) = 0.3835370`; at the page's rounded abscissae
  `f(0.586) = 0.1911167`, `f(3.414) = 0.3835709`. Page states `≈ 0.191` and `≈ 0.384` — both correct
  to 3 d.p. ✓ (`0.38354 → 0.384`).
- Tail behaviour and convexity/concavity pattern (convex outside the roots, concave between)
  verified from the sign of the upward-opening quadratic ✓.

**Difficult example (linearisation + Newton).**
- `√4.1 ≈ 2.025`; true `2.024845673…` → the page's `2.02485…` ✓, and `2.025` *is* the 4-s.f.
  rounding of the truth ✓.
- Newton on `g = x³+x−1`, `g' = 3x²+1 ≥ 1` (so strictly increasing, unique root) ✓; IVT bracket
  `g(0) = −1`, `g(1) = 1` ✓.
- Full-precision trajectory from `x₀ = 1`:
  `x₁ = 0.75`, `x₂ = 0.6860465116`, `x₃ = 0.6823395826`, `x₄ = 0.6823278039`, root
  `0.68232780383`. Page's displayed iterates `0.75 / 0.686047 / 0.682340 / 0.682328` all agree ✓.
- `g(0.75) = 0.171875`, `g'(0.75) = 2.6875`, quotient `0.06395349` ✓.
- Error trajectory `0.0677 → 0.003719 → 0.0000122` → page's "roughly 0.07, then 0.004, then
  0.00001" ✓; quadratic-convergence claim correct.
- **See finding B-fc-hubs-a-002** (the "agree to five decimal places" claim) and
  **B-fc-hubs-a-003** (the "(both to 6 d.p.)" intermediate values).

**Applied example (monopoly).** `π = 96Q − 3Q² − 50` ✓; `Q* = 16` ✓; `π'' = −6` ✓;
`π(0) = −50`, `π(50) = −2750` ✓; `P* = 68`, `π(16) = 718` ✓; `MR(16) = MC(16) = 36` ✓.
Domain `Q ≤ 50` from `P ≥ 0` ✓.

**Solutions 1–6.**
1. `f' = 6(x−1)(x−2)`; `f''(1) = −6`, `f''(2) = 6`; `f(1) = 2`, `f(2) = 1` ✓
2. `f' = 4x²(x−3)`; `f(3) = −27`; `f'' = 12x(x−2)`, `f''(0) = 0` (test silent) ✓; inflections
   `(0,0)` and `(2,−16)` ✓; concavity pattern convex/concave/convex correctly described ✓
3. (a) `f(1) = f(3) = 0`, `c = 2` ✓. (b) `1/(e−1) = 0.5819767` → `0.5820` ✓; `c = e−1 = 1.7182818`
   → `1.7183`, inside `(1, e)` ✓
4. (a) `ln 1.05 = 0.04879016` → `0.048790` ✓. (b) `1.02¹⁰ = 1.21899442` → `1.218994` ✓.
   (c) — **see finding B-fc-hubs-a-001**
5. `x₁ = 19/6`, `x₁² = 361/36 = 10.02777…`, `f(x₁) = 1/36`, `f'(x₁) = 19/3`,
   `x₂ = 721/228 = 3.16228070` → `3.162281` ✓; `√10 = 3.16227766` → `3.162278` ✓;
   here "agree to five decimal places" is correct (`3.16228` both, gap `3.3×10⁻⁶`) ✓
6. `π = 48Q − 5Q² − 10`; `Q* = 4.8`; `π'' = −10`; `MR(4.8) = MC(4.8) = 31.2`; `P* = 45.6`;
   `π(4.8) = 105.2` ✓

**EFDS bridge (bond yield).** `f(0.05) = 4.7619048 + 95.2380952 − 98 = 2` ✓;
`f'(0.05) = −185.941043` → `−185.941` ✓; `y₁ = 0.06075610` → `0.060756` ✓;
`f(y₁) = 0.030072457` → `0.030072` ✓; `f'(y₁) = −180.386921` → `−180.387` ✓;
`y₂ = 0.06092280841` → `0.060923` ✓. Exact yield from the quadratic in `1/(1+y)`:
`y = 0.0609228474` → `6.0923%` ✓. Duration/convexity framing correct.

### Quiz — 5 questions solved independently

| # | My answer | Stored | Match |
|---|---|---|---|
| 1 | `f''(c) < 0` at a stationary point → local max (index 0) | 0 | ✓ |
| 2 | `f' = 3(x−2)(x+2)`, `f''(2) = 12 > 0`, `f(2) = −16` | −16 | ✓ |
| 3 | `|x|` — corner at 0, not differentiable (index 1) | 1 | ✓ |
| 4 | `x₁ = 1 − (−1)/3 = 4/3 = 1.3333` | 1.3333 | ✓ |
| 5 | `e^x` convex → graph above tangent → undershoot (index 0) | 0 | ✓ |

Q5's error estimate checked: `½f''(0)(0.1)² = 0.005` vs the true gap
`e^{0.1} − 1.1 = 0.005170918` ✓ — a fair "matches well".
Q3's chord-slope argument (slope 0, `f' = ±1`) ✓.

### Findings on this page
`B-fc-hubs-a-001` (medium), `B-fc-hubs-a-002` (low), `B-fc-hubs-a-003` (low). Everything else on the
page reproduced exactly.

---

## Page 4 — `functions-graphs.html` (Functions and graphs)

### Numbers recomputed

**Simple example.** `f = √(x−4)+1`: domain `[4,∞)` ✓; `f(8) = 3`, `f(13) = 4` ✓; range `[1,∞)` ✓;
transformation reading (corner `(0,0) → (4,1)`) consistent with domain/range ✓.

**Intermediate example.** `f(g(x)) = 2x² − 4` ✓; `g(f(x)) = 4x² − 24x + 37` ✓ (expansion checked
term by term); at `x = 2`: `4` vs `5`, and both formulas reproduce those values ✓;
`f⁻¹(x) = (x+6)/2` ✓ with both round trips ✓; `g⁻¹(x) = √(x−1)` on `x ≥ 1` after restricting to
`x ≥ 0` ✓.

**Difficult example.** `y = −2(x−3)²+8`: vertex `(3,8)` ✓; `y`-intercept `−10` ✓; `x`-intercepts
`1` and `5` ✓ with both substitution checks ✓; symmetric pair `y(2) = y(4) = 6` ✓.

**Applied example (demand → revenue).** Domain `0 ≤ p ≤ 30`, choke price 30 ✓;
inverse demand `p = 30 − Q/2` on `0 ≤ Q ≤ 60` ✓; round trip at `p = 10` ✓;
`R(Q) = 30Q − Q²/2` ✓; `Q* = −b/(2a) = 30` ✓; `R(30) = 450`, `p = 15` ✓;
symmetry `R(20) = R(40) = 400` ✓; `R(0) = R(60) = 0` ✓.

**Common-mistake box.** `f(3) = 9` vs `f(1)+2 = 3` ✓; `f⁻¹(10) = 8` vs `1/f(10) = 1/14` ✓.

**Solutions 1–6.**
1. Domain excludes `±3`; `h(4) = 5/7` ✓; `x = 3` gives `4/0` ✓; `x`-intercept `−1` ✓
2. `f(g(2)) = 16`, `g(f(2)) = 20`, `f(g(x)) = 3x²+3x−2`, audit `16` ✓
3. `f⁻¹(x) = (3x+1)/(2−x)`, `x ≠ 2` ✓; every algebraic step re-derived ✓; the claim that `y = 2` is
   the horizontal asymptote and the unattained output verified (`(2x−1)/(x+3) = 2` has no solution) ✓;
   both round trips (`f(1) = ¼ → 1`, `f(5) = 9/8 → 5`) ✓
4. `h = −2`, `a = 3`, `k = −5`, vertex `(−2,−5)`; symmetric pair `y(−1) = y(−3) = −2` ✓
5. `m = 9/3 = 3`, `c = 1`, check at `(5,16)` ✓
6. Payoff `max(S−50,0)`; `0, 0, 15` at `S = 40, 50, 65` ✓; break-even `S = 54` ✓; max loss = premium ✓

**EFDS bridge (loss function).** `L(w) = (5−2w)² = 4w² − 20w + 25` ✓; `w* = 20/8 = 2.5` ✓;
`L(2.5) = 0` ✓; `L(2) = L(3) = 1` ✓.

### Quiz — 5 questions solved independently

| # | My answer | Stored | Match |
|---|---|---|---|
| 1 | `(−2)² − 3(−2) = 4 + 6 = 10` (index 0) | 0 | ✓ |
| 2 | `f(x−4)` → right 4 (index 0) | 0 | ✓ |
| 3 | `h(3) = 9`, `g(9) = 19` | 19 | ✓ |
| 4 | `f⁻¹(12) = 5` (index 0) | 0 | ✓ |
| 5 | `100 − 4p = 0` → `p = 25` | 25 | ✓ |

Distractor arithmetic checked: Q1's `−10` really is `(−4) + (−6)` (both slips together), as the
explanation says ✓; Q3's `h(g(3)) = h(7) = 49` ✓.

### Verdict
**Sound.** No defect found. The "movement along vs shift of" demand-curve distinction, the
inverse-demand framing (economists plot the inverse) and the piecewise payoff treatment are all
economically correct.

---

## Page 5 — `differentiation.html` (Differentiation)

### Numbers recomputed

**Intuitive opening.** `s(t) = 5t²`: `s(1.1) = 6.05` → avg `10.5` ✓; `s(1.01) = 5.1005` → `10.05` ✓;
`s(1.001) = 5.010005` → `10.005` ✓; limit `10 = s'(1)` ✓.

**Worked example 1 (first principles).** `f(x+h)−f(x) = h(2x+h−3)`, `f' = 2x−3` ✓;
`f(2) = −2`, `f(2.001) = −1.998999` (exact), difference quotient `1.001` ✓.

**Worked example 2.**
(a) `f' = xe^x(2+x)`; `f'(1) = 3e = 8.15484549` → `8.1548` ✓ (central difference at `h = 10⁻³`
gives `8.15485`, so the stated numerical check is reproducible).
(b) `g' = (−3x² − 2x + 3)/(x²+1)²` ✓ (numerator re-expanded independently);
`g'(1) = −0.5` and `mpmath.diff` gives exactly `−0.5` ✓; `g(1) = 2` ✓.

**Worked example 3.**
(a) `h' = 24x²(2x³−5)³`; `h'(1) = −648` and `mpmath.diff` gives `−648.0` ✓; the dropped-chain
answer `−108` ✓.
(b) `(1,2)` on the curve (`1+2+4 = 7`) ✓; `dy/dx = −(2x+y)/(x+2y)` ✓; at `(1,2)`: `−0.8`.
Independent check: solved `x² + xy + y² = 7` numerically for `y(x)` near `x = 1` and differentiated
→ `−0.8` exactly ✓.
(c) `dy/dx = x^x(ln x + 1)`; at `x = 2`: `4(ln2+1) = 6.77258872` → `6.7726` ✓, and `mpmath.diff` of
`x^x` at 2 gives `6.772588722` ✓. The "why the standard rules fail" paragraph is correct.

**Applied example.**
(a) `C' = 0.06q² − 3q + 60`; `C'(30) = 24` ✓; `C(30) = 1490`, `C(31) = 1514.32`,
increment `24.32` ✓ (mpmath, exact decimals).
(b) `ε(p) = −4p/(120−4p)`; `ε(10) = −0.5` ✓; `ε(20) = −2` ✓; `R' = 120 − 8p = 0 → p = 15` ✓;
`q = 60`, `ε(15) = −1`, `R(15) = 900` ✓; `R(14.9) = R(15.1) = 899.96` ✓ (exact).
Economics direction correct: inelastic → price rise raises revenue; unit elastic at the revenue peak.

**Error clinic.** All five slips restated correctly: `(uv)' = u'v' ` false with the right
counterexample; `d/dx e^{5x} = 5e^{5x}`; quotient order `u'v − uv'`; `d/dx y² = 2y·y'`;
`d/dx 2^x = 2^x ln 2` ✓.

**Solutions 1–6.**
1. `f' = 2x+5` ✓
2. `dy/dx = 12x² + 4x^{−3} + 1.5x^{−1/2}`; at `x = 1`: `17.5`, and `mpmath.diff` gives `17.5` ✓
3. `f' = x(2 ln x + 1)`; `f'(1) = 1`, `mpmath.diff` gives `1.0` ✓
4. `g' = e^{3x}(3x²−2x+3)/(1+x²)²`; `g'(1) = e³ = 20.08553692`, `mpmath.diff` gives
   `20.0855369` ✓
5. `(2,4)` on the curve (`72 = 72`) ✓; `dy/dx = (3y−x²)/(y²−3x)`; at `(2,4)`: `8/10 = 0.8`, and the
   numerical implicit slope is `0.8` ✓
6. `ln y = 3ln(x+1) + ½ln(2x+5) − 4ln(x−3)` ✓; bracket at `x = 4`:
   `3/5 + 1/13 − 4 = −3.32307692` → `−3.3231` ✓; `y(4) = 125√13 = 450.69390943` → `450.69` ✓;
   product `−1497.69053`. `mpmath.diff` of the original function at `x = 4` gives
   `−1497.6905298` — identical ✓, so the page's `≈ −1497.7` is right.

**EFDS bridge (bond).** `P(0.03) = 100/1.03⁵ = 86.2608784` → `86.2609` ✓;
`P'(0.03) = −500/1.03⁶ = −418.7421283` → `−418.74` ✓;
`−418.74 × 10⁻⁴ = −0.0418742` → `≈ −0.0419`, "about 4.2 pence" ✓.
The `ε = d ln q / d ln p` identity and its log-log regression consequence are correctly stated.

### Quiz — 5 questions solved independently

| # | My answer | Stored | Match |
|---|---|---|---|
| 1 | `f'(2) = 3·4 = 12` (index 2) | 2 | ✓ |
| 2 | `2x sin x + x² cos x` (index 1) | 1 | ✓ |
| 3 | `g' = 5e^{5x}`, `g'(0) = 5` | 5 | ✓ |
| 4 | `f' = 6(2x+1)²`, `f'(1) = 54` | 54 | ✓ |
| 5 | `dy/dx = −x/y` (index 0) | 0 | ✓ |

Q5's geometry cross-check (`−3/4` tangent ⟂ radius of slope `4/3` at `(3,4)`) verified ✓.

### Verdict
**Sound.** No defect found. This is the longest page in the batch and the most numerically dense;
every derivative was re-derived symbolically *and* re-checked with independent numerical
differentiation, and all nine "numerical difference quotient gives ≈ …" claims are reproducible.

---

## Page 6 — `sequences-series.html` (Sequences and series)

### Numbers recomputed

**Definitions.** `Σ_{k=1}^{4} k² = 30` ✓; term count `n − m + 1` ✓; both arithmetic sum forms and
both geometric forms correct, with the `r ≠ 1` and `|r| < 1` side conditions attached ✓.

**Worked example 1.** `a = 7`, `d = 3`; `a₂₀ = 64` ✓; `S₂₀ = 10 × 71 = 710` by both formulas ✓;
average `35.5` = midpoint of `7` and `64` ✓; pairing `10 + 61 = 71` uses `a₁₉ = 61` ✓;
`1+…+100 = 5050` ✓.

**Worked example 2.** `a = 3`, `r = 2`, `n = 10`; `2¹⁰ = 1024`; `S₁₀ = −3069/−1 = 3069` ✓
(brute-force sum agrees); `a₁₀ = 1536`, `2 × 1536 − 3 = 3069` ✓.
Derivation of the sum formula by the `S − rS` telescoping is correct ✓.

**Worked example 3.** `a = 24`, `r = 1/3`; `S_∞ = 36` ✓; tail `= a r^n/(1−r) = 36(1/3)^n` ✓
(derived independently); `36(1/3)^n < 0.01 ⟺ 3^n > 3600` ✓;
`ln 3600 / ln 3 = 7.45366606` → page's `7.4537…` ✓; `n = 8`;
tail at `n = 8` `= 36/6561 = 0.00548697` → `0.00549` ✓;
tail at `n = 7` `= 36/2187 = 0.01646091` → `0.01646` ✓. Boundary verified on both sides.

**Worked example 4 (coupon bond).** `1.05⁵ = 1.2762815625` → `1.27628` ✓;
`v⁵ = 0.78352617` → `0.78353` ✓; annuity factor `(1−v⁵)/0.05 = 4.32947667` → `4.32948` ✓;
coupons `40 × 4.3294767 = 173.17907` → `173.18` ✓; face `783.52617` → `783.53` ✓;
`P = 956.70523` → `£956.71` ✓. Direct term-by-term discounting of the six cash flows gives
`956.7052333` — identical ✓. Perpetuity limit `40/0.05 = 800` ✓.
The discount-bond reasoning (coupon 4% < yield 5% ⟹ price below par) is correct, as is the
par/premium statement.

**Common trap.** `3/(1−2) = −3` ✓; `Σ_{k=0}^{10}` has 11 terms ✓; the `v⁰`-vs-`v¹` slip really does
overprice by a factor `1+r` ✓.

**Solutions 1–6.**
1. `a₁₅ = 61`, `S₁₅ = 495` by both formulas ✓
2. `S₆ = 364/3 = 121.3333…` (exact `Fraction`) ✓; `S_∞ = 243/2 = 121.5` ✓;
   tail `= 1/6` ✓ and `121.5 − 1/6 = 364/3` ✓
3. `3(820) + 80 = 2540`; brute-force `sum(3k+2, k=1..40) = 2540` ✓; arithmetic cross-check
   `20 × 127 = 2540` ✓ (terms run 5 to 122 ✓)
4. `|2x| < 1 ⟺ |x| < ½` ✓; at `x = 0.2`, `S = 1/0.6 = 5/3` ✓; partial sums `1, 1.4, 1.56, 1.624` ✓
5. `a = 36/100`, `r = 1/100`, `S = 36/99 = 4/11` ✓; `4/11 = 0.363636…` ✓
6. (a) `500/0.04 = 12500` ✓
   (b) `1.04²⁰ = 2.19112314` → `2.19112` ✓; `v²⁰ = 0.45638695` → `0.45639` ✓;
       AF `= 13.59032634` → `13.59033` ✓; `PV = 6795.16317` → `£6,795.16` ✓
   (c) `12500 − 6795.163 = 5704.8368` → `5,704.84` ✓; deferred perpetuity
       `12500 × v²⁰ = 5704.8368` → `5,704.84` ✓ — the two agree to the penny at full precision ✓

**EFDS bridge.** Annuity/perpetuity identities ✓; Gordon growth: ratio `(1+g)/(1+r)`, convergence
`g < r`, sum `D/(r−g)`; `2/0.04 = 50` ✓ and `1.03/1.07 = 0.96261682` → `0.96262 < 1` ✓
(and `D` is correctly the *next* year's dividend, which is the usual source of error in this
formula). Multiplier `1/(1−0.8) = 5` ✓. AR(1) stationarity mapped correctly onto `|r| < 1` ✓.

### Quiz — 5 questions solved independently

| # | My answer | Stored | Match |
|---|---|---|---|
| 1 | only `r = 0.8` has `|r| < 1` (index 1) | 1 | ✓ |
| 2 | `a=2, d=3, n=10` → `5(4+27) = 155` | 155 | ✓ |
| 3 | `12/(3/4) = 16` (index 0) | 0 | ✓ |
| 4 | `300/0.06 = 5000` | 5000 | ✓ |
| 5 | AF `= 2.48685`, `PV = 248.6852` → `248.69` | 248.69 | ✓ |

Distractor arithmetic verified: Q3's `48 = 12/(1/4)` ✓ and `9 = 12 × ¾` ✓; Q1's `r = −1`
partial sums do oscillate `a, 0, a, 0, …` ✓; Q2's slip value `5(4+30) = 170` ✓.

### Findings on this page
`B-fc-hubs-a-004`, `B-fc-hubs-a-005`, `B-fc-hubs-a-006` — all low-severity optional improvements.
No mathematical error.

---

## Findings

### B-fc-hubs-a-001 — `derivative-applications.html`, Solution 4(c): the relative-error comparison is backwards, and the reason given is wrong
**Severity:** medium · **Classification:** confirmed-defect · **fixIsObvious:** false

The page writes:

> "\(x^{10}\) is convex near \(1\) … the estimate 1.2 undershoots the true 1.218994, and the
> relative error (about 1.56%) is larger because tenth powers amplify the 2% move: curvature
> matters more the further you lean on the tangent."

Part (c) explicitly asks the student to compare *both* parts, so "larger" reads as "larger than in
part (a)". Recomputed at 25 digits:

| part | linearisation | true value | absolute error | relative error |
|---|---|---|---|---|
| (a) `ln 1.05` | 0.05 | 0.048790164 | 0.001209836 | **2.4797 %** |
| (b) `1.02¹⁰` | 1.2 | 1.218994420 | 0.018994420 | **1.5582 %** |

So the `x¹⁰` relative error (1.56 %) is *smaller* than the `ln` relative error (2.48 %), not larger.
The **absolute** error is larger (by a factor of ~15.7), and that is presumably what was meant.

The stated reason is also wrong. "The further you lean on the tangent" cannot be the explanation:
part (b) leans *less* far (`Δx = 0.02`) than part (a) (`Δx = 0.05`). The real driver is the size of
the second derivative:

- (a) `½·|f''(1)|·(0.05)² = ½·1·0.0025 = 0.00125` vs actual `0.001210`
- (b) `½·g''(1)·(0.02)² = ½·90·0.0004 = 0.018` vs actual `0.018994`

`g''(1) = 90` is ninety times `|f''(1)| = 1`; that, not the step size, is why (b)'s absolute error
dominates. As written the passage teaches the learner an incorrect rule of thumb about when
linearisation degrades — which matters, because the very next sentence exports this reasoning to
bond duration and convexity.

**Proposed fix** (needs a second opinion because it rewrites the pedagogy, not just a number):
replace "and the relative error (about 1.56%) is larger because tenth powers amplify the 2% move:
curvature matters more the further you lean on the tangent" with something like "and the *absolute*
error, 0.019, is about fifteen times part (a)'s 0.0012 even though the step is smaller — because the
curvature is far greater: `g''(1) = 90` against `|f''(1)| = 1`, and the tangent-line error is
governed by `½f''(a)(x−a)²`".

---

### B-fc-hubs-a-002 — `derivative-applications.html`, difficult example Step 6: `x₃` and `x₄` agree to four decimal places, not five
**Severity:** low · **Classification:** confirmed-defect · **fixIsObvious:** true

> "*Step 6 — stop and report.* \(x_3\) and \(x_4\) agree to five decimal places…"

`x₃ = 0.682340`, `x₄ = 0.682328`; `|x₃ − x₄| = 1.2 × 10⁻⁵`. Rounded to five decimal places they are
`0.68234` and `0.68233` — different. Agreement holds at four decimal places (`0.6823`), since
`1.2 × 10⁻⁵ < 0.5 × 10⁻⁴` but `> 0.5 × 10⁻⁵`.

(The identical phrase in Solution 5 *is* correct there: `x₂ = 3.162281` vs `√10 = 3.162278`, gap
`3.3 × 10⁻⁶`, both rounding to `3.16228`. So only this one instance is wrong.)

**Proposed fix:** `agree to five decimal places` → `agree to four decimal places`.

---

### B-fc-hubs-a-003 — `derivative-applications.html`, Newton steps 4–6: values labelled "to 6 d.p." are evaluated at the un-rounded iterate, not at the displayed one
**Severity:** low · **Classification:** optional-improvement · **fixIsObvious:** false

Step 4 states `g(0.686047) = 0.008941` and `g'(0.686047) = 2.411979` "(both to 6 d.p.)". Evaluated
literally at `x = 0.686047` the values are `0.008942` and `2.411981`. The page's numbers are the
values at the *un-rounded* `x₂ = 0.6860465116…` (`0.00894104`, `2.41197945`). Step 5 has the same
pattern (`g(0.682340)`: stated `0.000028`, actual at the displayed abscissa `0.000029`;
`g'`: stated `2.396762`, actual `2.396764`), as does Step 6's `g(x₄) ≈ 3 × 10⁻¹⁰` (true at the
un-rounded `x₄ = 0.6823278039`, whereas `g(0.682328) = 4.7 × 10⁻⁷`).

Nothing downstream is affected — repeating the iteration entirely at 6 d.p. still gives
`x₃ = 0.682340` and `x₄ = 0.682328` — and this is the ordinary artefact of carrying full precision
while displaying rounded iterates. But the explicit parenthesis "(both to 6 d.p.)" asserts something
that is not true of the displayed abscissa, and a learner re-doing it on a calculator will get
`0.008942` and wonder where they went wrong.

**Proposed fix** (judgement — several acceptable wordings): either add a sentence that the iteration
is carried at full precision and only displayed to 6 d.p., or restate the values as computed at the
displayed iterate (`0.008942 / 2.411981`, `0.000029 / 2.396764`), which changes `x₃`/`x₄` not at all.

---

### B-fc-hubs-a-004 — `sequences-series.html`, quiz Q5 explanation: the three rounded present values do not sum to the stated total
**Severity:** low · **Classification:** optional-improvement · **fixIsObvious:** false

> "Direct check: \(\frac{100}{1.1} + \frac{100}{1.21} + \frac{100}{1.331} = 90.91 + 82.64 + 75.13 =
> 248.69\) ✓"

`90.91 + 82.64 + 75.13 = 248.68`, not `248.69`. The exact terms are `90.909091 + 82.644628 +
75.131480 = 248.685199`, which correctly rounds to `248.69` — so the stored answer `248.69` is
right (I solved the question independently and got `248.6852`), but the displayed addition as
printed does not reconcile, which is exactly the kind of thing this page's own "sanity-check"
discipline tells the learner to chase down.

**Proposed fix** (judgement): show a third decimal (`90.909 + 82.645 + 75.131 = 248.685`) or write
`≈ 248.69`.

---

### B-fc-hubs-a-005 — `sequences-series.html`, "What the idea means": the £36 illustration does not match the worked example it foreshadows, and its first term is undefined
**Severity:** low · **Classification:** optional-improvement · **fixIsObvious:** false

> "Take £36 and repeatedly add a third of the previous addition: the additions shrink so quickly that
> the total creeps towards a ceiling it never crosses."

Two problems. (i) On the first step there is no "previous addition", so the instruction has no
well-defined starting point. (ii) Read as "first term £36, ratio ⅓", the ceiling is
`36/(1−⅓) = £54`. Worked example 3, two screens later, is `24 + 8 + 8/3 + … = 36` — the ceiling
*there* is £36, which strongly suggests the intended sentence was "take £24…", with £36 as the
ceiling being previewed. As written, the illustration is not false (nothing numeric is asserted) but
it does not foreshadow the worked example, which appears to be its purpose.

**Proposed fix** (needs a decision on intent): e.g. "Start with £24 and repeatedly add a third of the
last amount added — 24, then 8, then 8/3, … The additions shrink so fast that the running total
creeps towards a ceiling of £36 that it never crosses." (This is exactly worked example 3.)

---

### B-fc-hubs-a-006 — `sequences-series.html`, quiz Q3: one distractor is left unexplained
**Severity:** low · **Classification:** optional-improvement · **fixIsObvious:** false

Choices are `["16", "48", "15", "9"]`; the explanation accounts for `48` ("divides by `r` instead of
`1−r`" — verified: `12/(1/4) = 48`) and for `9` ("multiplies by `1−r`" — verified: `12 × ¾ = 9`)
but says nothing about `15`, even though `patterns[2] = "algebra-slip"` asserts a diagnosis for it.
`15 = 12 × (1 + ¼)` (or `12 + 3`, i.e. stopping after two terms). Every other MC explanation in this
batch names the origin of every distractor, so this is a lone completeness gap rather than an error.

**Proposed fix** (judgement): append one clause, e.g. "and 15 is `a(1+r)` — the first two terms only,
rather than the whole tail."

---

## Non-findings deliberately not reported

For the record, the following were checked and judged **not** defects, so that a later pass does not
re-open them:

- **Rounded intermediate chains that display a slightly different quotient.** e.g.
  `0.21647/0.05 = 4.32948` in the bond example (literal division gives `4.3294`; the true annuity
  factor is `4.3294767`, so the printed result is the correctly-rounded true value), and the same in
  Solution 6(b) (`0.54361/0.04 = 13.59033`, true `13.5903263`). Rounding is presented consistently
  and every final answer is correct to the stated precision.
- **`multivariable.html`** describing the isoquant slope `dK/dL = −25/64` as "the marginal rate of
  technical substitution". Textbooks split on whether MRTS is the slope or its magnitude; both
  conventions are in wide use and the page's number and economics are right.
- **`differentiation.html`** calling the derivative "the fast, unit-free approximation" to the
  discrete increment. Read as "free of a choice of discrete unit size" this is coherent; the units
  (£ per unit) are stated correctly two lines earlier.
- **`derivative-applications.html`** inflection heights `≈ 0.191` and `≈ 0.384`: the exact values are
  `0.1910182` and `0.3835370`, which round to those figures at 3 d.p.
- Badge-class cosmetics (`class="badge core"` carrying the text "Support lesson" on
  `functions-graphs.html` and `sequences-series.html`) — presentational, outside subject-matter scope.
- British spelling, `&lt;` inside KaTeX (FIX-01), and pedagogical simplifications that are flagged as
  such (e.g. "the test is silent when `D = 0`").
