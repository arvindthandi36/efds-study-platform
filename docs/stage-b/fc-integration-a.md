# Stage B subject-matter verification — batch `fc-integration-a`

Verifier: independent Stage B pass. Date: 2026-08-05.
Mode: **read-only**. No content file was edited; `tools/build.py` was not run.

## Scope

| # | Page | Lines | Quiz id | Quiz Qs |
|---|------|-------|---------|---------|
| 1 | `content/foundation-companion/integration/lesson-01-riemann-sums.html` | 329 | `fc-integration-l01-check` | 4 |
| 2 | `content/foundation-companion/integration/lesson-02-antiderivatives-ftc.html` | 330 | `fc-integration-l02-check` | 5 |
| 3 | `content/foundation-companion/integration/lesson-04-substitution.html` | 299 | `fc-integration-l04-check` | 5 |
| 4 | `content/foundation-companion/integration/lesson-05-integration-by-parts.html` | 283 | `fc-integration-l05-check` | 4 |
| 5 | `content/foundation-companion/integration/lesson-08-densities-expected-values.html` | 327 | `fc-integration-l08-check` | 5 |

**Totals: 5 pages, 23 quiz questions independently solved, 0 disagreements with the stored answer keys.**

## Method

1. Read every page end to end: prose, definition/method/trap boxes, all worked examples,
   practice questions, every `<details class="solution">` block, checklists, interview
   paragraphs and the embedded quiz JSON.
2. Recomputed **every** numeric claim from first principles with `python3`
   (`fractions.Fraction` for exact rational work, `mpmath.quad` for independent
   numerical quadrature, `math` for transcendentals). No value was taken from the page's
   own arithmetic; each integral was evaluated by quadrature *and*, where the page states
   a closed form, by that closed form evaluated independently.
3. Solved each quiz question from the stem alone, wrote down my answer, and only then
   opened the stored `answer` index / value and the `explain` text.
4. Checked internal agreement: stem ↔ stored key ↔ explanation ↔ any displayed working.
5. Checked hypotheses of every theorem statement, and the economics/finance reasoning
   (direction of effects, stated conventions, causal claims).
6. Structural/tooling checks: JSON parse of every `<script type="application/json">`
   block; `answer` index within range; `patterns` array length equal to `choices` length;
   `patterns[answer] === null`; every mistake-pattern id resolvable in
   `data/mistake-patterns.js`; every `data-readiness-lesson` id present in
   `data/generated.js`; every internal link target present on disk; `tools/check.py`
   (read-only) run over the repo — reports "checked 186 HTML files, 160 quizzes / QC clean".

No page in this batch contains a table, a code block or an `expected-output` block, so
there was nothing to execute; there are no seeded simulations in this batch.

---

## Page 1 — Lesson 1, Riemann sums and the area idea

### Numbers recomputed (page value → my value)

**Simple example, `∫₀¹ x dx`, n = 4**
- Δx = 1/4 → 1/4 ✓
- `R₄ = (1/4+1/2+3/4+1)·1/4 = 10/16 = 0.625` → exact `Fraction(5,8)` = 0.625 ✓
- `L₄ = (0+1/4+1/2+3/4)·1/4 = 6/16 = 0.375` → `Fraction(3,8)` = 0.375 ✓
- exact area 0.5 by triangle; bracket `0.375 < 0.5 < 0.625` ✓; average = 0.5 ✓
  (trapezium rule is exact for a linear integrand — claim correct).

**Intermediate example, `∫₀² x² dx`**
- `R₄ = 30/8 = 3.75` → `Fraction(15,4)` = 3.75 ✓
- `Rₙ = 8/n³ · Σi² = 4(n+1)(2n+1)/(3n²) = (4/3)(2 + 3/n + 1/n²)` — algebra verified
  symbolically and numerically at n = 4, 10, 100.
- `R₄` via the closed form: `(4/3)(45/16) = 180/48 = 15/4 = 3.75` ✓
- `R₁₀ = 3.08` → 3.0800 ✓; `R₁₀₀ = 2.7068` → 2.706800 ✓; limit `8/3 ≈ 2.6667` ✓

**Difficult example, `∫₀¹ x³ dx`**
- `Rₙ = (n+1)²/(4n²)` verified against direct summation at n = 4, 10, 100:
  `25/64 = 0.390625` ✓, `121/400 = 0.3025` ✓, `10201/40000 = 0.255025` ✓
- error expansion `1/4 + 1/(2n) + 1/(4n²)`: at n = 4 the error is 0.140625 =
  1/8 + 1/64 ✓; the "halves as n doubles" claim checks out (n = 8 error 0.06640625).
- `∫₀¹ √x dx = 2/3` (stated in solution 4) ✓

**Applied example, r(t) = 100 + 20t on [0,10], n = 5**
- r(0..10) = 100, 140, 180, 220, 260, 300 ✓ (all six recomputed)
- `L₅ = 900 × 2 = 1800` ✓; `R₅ = 1100 × 2 = 2200` ✓
- exact trapezium `(100+300)/2 × 10 = 2000` ✓ (independent quadrature: 2000.0)
- average of L and R = 2000 ✓; units reasoning (£k/day × days = £k) correct.

**Solutions**
- S1 `4 − x²` on [0,2], n = 4: values 4, 15/4, 3, 7/4 and 15/4, 3, 7/4, 0 all recomputed;
  `L₄ = 25/4 = 6.25` ✓, `R₄ = 17/4 = 4.25` ✓; true value `16/3 ≈ 5.333` ✓ and it does lie
  between them; the "decreasing ⇒ left overestimates" direction is correct (f′ = −2x ≤ 0).
- S2 midpoint sum for 1/x on [1,3], n = 4: midpoints 5/4, 7/4, 9/4, 11/4 ✓; values
  4/5, 4/7, 4/9, 4/11 ✓; common denominator 5·7·9·11 = 3465 ✓; numerators 693, 495, 385,
  315 ✓ summing to 1888 ✓; `M₄ = 3776/3465 = 1.08975469…` → page's 1.0898 ✓;
  `ln 3 = 1.09861229`, error 0.0088576 → page's "about 0.0089" ✓.
  (I also checked the accompanying claim that midpoints beat endpoints here: L₄ = 1.2833,
  R₄ = 0.95, errors 0.185 and 0.149 versus 0.0089 — claim correct.)
- S3 `∫₀¹(3x²+1)dx`: `Rₙ = 2 + 3/(2n) + 1/(2n²)` verified; `R₁₀ = 2.155` ✓; limit 2 ✓.
- S4 recognition of `lim (1/n)Σ√(i/n)` as `∫₀¹√x dx` — correct; the parenthetical value
  2/3 is correct.
- S5 trading desk: `L₅ = 11.1 × 2 = 22.2` ✓, `R₅ = 11.4 × 2 = 22.8` ✓; every stepwise
  partial sum in the page (3.0, 5.6, 8.7, 11.1 and 4.4, 7.5, 9.9, 11.4) recomputed and
  correct. The conclusion — that bracketing does **not** follow because the sampled rate
  is non-monotone (rises 1.2→3.1 then falls to 1.5) — is correct and well argued.

### Quiz — independent solve

| Q | Type | My answer (solved from stem) | Stored | Match |
|---|------|------------------------------|--------|-------|
| 1 | mc | Δx = (4−1)/6 = 0.5 → index 0 | 0 | ✓ |
| 2 | numeric | (0.25+1)×0.5 = 0.625 | 0.625, tol 0.001 | ✓ |
| 3 | mc | `∫₀¹ f` → index 0 | 0 | ✓ |
| 4 | mc | increasing ⇒ Lₙ ≤ ∫ ≤ Rₙ → index 1 | 1 | ✓ |

Distractor diagnostics also verified: 4/6 = 0.6667, b−a = 3, 6/3 = 2 (Q1); the left sum
0.125 named in Q2's explanation is correct.

**Verdict: sound.** No defect found on this page.

---

## Page 2 — Lesson 2, Antiderivatives and the Fundamental Theorem

### Numbers recomputed

- Simple example `∫₀² x² dx = 8/3 ≈ 2.6667` ✓ (quadrature 2.6666667); the cross-reference
  to lesson 1's `Rₙ = (4/3)(2+3/n+1/n²)` is consistent with what lesson 1 actually derives.
- Intermediate `∫₁⁴ (3√x − 2/x²) dx`: antiderivative `2x^{3/2} + 2/x` verified by
  differentiation; `F(4) = 16 + 1/2 = 33/2` ✓, `F(1) = 4` ✓, result `25/2 = 12.5` ✓
  (independent quadrature: 12.5). Bound check "answer between 0 and 6×3 = 18" is valid
  (integrand min 1 at x = 1, max 5.875 at x = 4).
- Difficult example `g(x) = ∫₀^{x²} e^{−t²}dt`, `g′(x) = 2x e^{−x⁴}` ✓. The stated
  numerical check `g′(1) = 2e⁻¹ ≈ 0.7358`: my symmetric difference quotient on a
  numerically evaluated integral gives 0.7357589 — matches to 4 dp as claimed ✓.
- Applied PV: `20000(1 − e^{−0.5})`. `e^{−0.5} = 0.6065306597` ✓ (page: 0.606531);
  `F(10) = −12130.61` ✓ (−12130.6132); `PV = 7869.39` ✓ (7869.3868). Quadrature of
  `∫₀¹⁰1000e^{−0.05t}dt` gives 7869.3868 ✓. The "about 21% below £10,000" claim: the
  true shortfall is 21.306% ✓. The generalisation `PV = (c/r)(1 − e^{−rT})` is correct
  and consistent with c = 1000, r = 0.05.
- Trap: `[−1/x]₋₁¹ = (−1) − (+1) = −2` — the page's arithmetic for the *wrong* method is
  itself correctly executed (that is the point of the trap) ✓, and the diagnosis (FTC
  part 2's continuity hypothesis fails at the interior point 0; the integral is improper
  and diverges to +∞) is correct.
- S1: `F(x) = x³/3 − 2x² + 3x`; `F(3) = 0` ✓, `∫₀³ = 0` ✓ (quadrature ≈ 0);
  `F(1) = 4/3` ✓; `∫₀¹ = 4/3`, `∫₁³ = −4/3` ✓ (quadrature ±1.3333333); unsigned area
  8/3 ✓; factorisation `(x−1)(x−3)` and the sign pattern ✓.
- S2: `∫₁^e dx/x = 1` ✓; bound check 1/e = 0.36788, e−1 = 1.71828, product 0.63212 ✓.
- S3: `h′(x) = ln(x²)·2x = 4x ln x` ✓; claimed numerical check `h′(2) = 8 ln 2 ≈ 5.5452`
  — my difference quotient on the numerically evaluated integral gives 5.5451774, and
  `8 ln 2 = 5.5451774` ✓, agreeing to 4 dp exactly as the page claims.
- S4: `F(q) = q³ − 6q² + 20q`; `F(6) = 120` ✓, `F(2) = 24` ✓, `ΔC = 96` ✓
  (quadrature 96.0). Sanity numbers MC(2) = 8, MC(4) = 20, MC(6) = 56 ✓, and MC really is
  monotone increasing on [2,6] (MC′ = 6q − 12 ≥ 0 there), so the £32–£224 bracket is
  legitimate.
- S5: reasoning about the invalid application and the positivity argument — correct.

### Quiz — independent solve

| Q | Type | My answer | Stored | Match |
|---|------|-----------|--------|-------|
| 1 | numeric | `∫₀¹(2x+3) = 1+3 = 4` | 4 | ✓ |
| 2 | mc | `3cos(9x²)` → index 0 | 0 | ✓ |
| 3 | mc | FTC inapplicable, diverges → index 2 | 2 | ✓ |
| 4 | mc | `½e^{2x}+C` → index 2 | 2 | ✓ |
| 5 | numeric | `∫₀²(3x²−2x) = 8−4 = 4` | 4 | ✓ |

Distractor diagnostics verified: `d/dx cos(9x²) = −18x sin(9x²)` ✓ (Q2); the "x³ + x²
at 2 gives 12" slip ✓ (Q5).

Hypothesis check: FTC part 1 is stated with continuity on [a,b] and differentiability on
(a,b) — correct and appropriately conservative; part 2 with "F any antiderivative on
[a,b]" — correct. The "two antiderivatives differ by a constant *on an interval*"
qualification is present, which is the hypothesis students usually lose.

**Verdict: sound.** No defect found on this page.

---

## Page 3 — Lesson 4, Integration by substitution

### Numbers recomputed

- Simple `∫₀¹2x(x²+1)³dx`: u-limits 1→2 ✓; `[u⁴/4]₁² = 15/4 = 3.75` ✓ (quadrature 3.75);
  the differentiation check reproduces the integrand ✓.
- Intermediate `∫₀²x/(x²+4)dx`: u-limits 4→8 ✓; `½ln(8/4) = ½ln2 = 0.34657` ✓
  (quadrature 0.34657359). Sanity check: `d/dx[x/(x²+4)] = (4−x²)/(x²+4)²` ✓ — correct
  quotient-rule derivative, non-negative on [0,2]; max value 2/8 = 0.25 at x = 2 ✓; bound
  0 < 0.347 < 0.5 ✓.
- Difficult `∫₋₁³ x√(2x+3)dx`: u-limits 1→9 ✓; `x = (u−3)/2`, `dx = du/2` ✓;
  `¼∫₁⁹(u^{3/2} − 3u^{1/2})du` ✓; at u = 9 the bracket is `(2/5)243 − 54 = 43.2 = 216/5` ✓;
  at u = 1 it is `2/5 − 2 = −8/5` ✓; `¼ · 224/5 = 56/5 = 11.2` ✓ (quadrature 11.2).
  Sanity remarks (negative only on (−1,0); right-end value 3√9 = 9) verified.
- Applied PV of a growing dividend: `0.02 − 0.05 = −0.03` ✓; `PV = (100/0.03)(1−e^{−0.3})`;
  `e^{−0.3} = 0.7408182` ✓ (page 0.740818), `1 − e^{−0.3} = 0.2591818` ✓ (page 0.259182),
  `3333.33 × 0.259182 = 863.94` ✓ (quadrature of the original integrand: 863.93926).
  Nominal (undiscounted) total `∫₀¹⁰100e^{0.02t}dt = 1107.01`, so "well over £1,000" ✓.
  The Gordon-growth limit `C₀/(r−g)` as T → ∞ is correct here (r = 0.05 > g = 0.02).
- S1 `(x³−7)⁵/5 + C` ✓ (differentiation check reproduces `3x²(x³−7)⁴`).
- S2 `(e−1)/2 = 0.8591409` ✓ (quadrature 0.8591409).
- S3 `∫₁^e (ln x)²/x dx = 1/3` ✓ (quadrature 0.3333333); the differentiation check ✓.
- S4 `∫₀⁴ x/√(1+2x)dx`: bracket at u = 9 is `18 − 6 = 12` ✓, at u = 1 is `−4/3` ✓,
  `¼ · 40/3 = 10/3 ≈ 3.333` ✓ (quadrature 3.3333333).
- S5 exponential demand: `P* = 200e⁻¹ = 73.5759` ✓; gross benefit
  `2000(1−e⁻¹) = 1264.2411` ✓ (quadrature 1264.2411); spending `2000e⁻¹ = 735.7589` ✓;
  `CS = 2000 − 4000e⁻¹ = 528.4822` ✓ — page's 528.48 ✓. Surplus definition
  (area under inverse demand up to Q* minus P*Q*) is the standard one and matches lesson 3.

### Quiz — independent solve

| Q | Type | My answer | Stored | Match |
|---|------|-----------|--------|-------|
| 1 | mc | u = x⁴+1 → index 1 | 1 | ✓ |
| 2 | mc | u-limits 1 and 5 → index 1 | 1 | ✓ |
| 3 | numeric | `∫₃⁴u²du = 37/3 = 12.3333` | 12.333, tol 0.01 | ✓ |
| 4 | numeric | `1 − e⁻² = 0.8646647` | 0.8647, tol 0.001 | ✓ |
| 5 | mc | differentiate F(g(x)) → index 0 | 0 | ✓ |

Q1's explanation checks out: `¼∫u⁶du = u⁷/28`, and `d/dx (x⁴+1)⁷/28 = x³(x⁴+1)⁶` ✓.
Q3's named wrong-limits result `∫₀¹u²du = 1/3` ✓.

**Verdict: sound arithmetic and correct method throughout.** One low-severity wording
issue in a quiz explanation (finding B-fc-integration-a-002).

Note on markup: lines 119 and 131 carry raw `<` inside inline maths (`\(x<0\)`,
`\(e^{-0.3} < 1\)`). This is **not** a defect: `tools/fix_katex_lt.py` (FIX-01)
deliberately leaves `<` alone when it is followed by a digit, backslash or space, because
HTML5 only enters the tag-open state on `<` followed by a letter, `/`, `!` or `?`.
Verified against the tool's own source before dismissing.

---

## Page 4 — Lesson 5, Integration by parts

### Numbers recomputed

- Simple `∫xe^x dx = (x−1)e^x + C` ✓; the product-rule verification is correct.
- Intermediate `∫ln x dx = x ln x − x + C` ✓; `∫₁^e ln x dx = 0 − (−1) = 1` ✓
  (quadrature 1.0000000).
- Difficult `I = ∫e^x cos x dx = ½e^x(sin x + cos x) + C` ✓; every sign in the two-pass
  derivation checked; the verification `½[e^x(sin+cos) + e^x(cos−sin)] = e^x cos x` ✓.
  The warning about keeping the same role assignment across both passes is correct.
- Applied PV of `(100 + 20t)e^{−0.05t}` on [0,10]:
  - `I₁ = 20(1 − e^{−0.5}) = 7.8693868` ✓ (quadrature 7.8693868); page prints 7.8694 ✓
  - `I₂ = −200e^{−0.5} + 20 I₁ = 36.0816042` ✓ (quadrature 36.0816042); page prints 36.08
    and later 36.0816 ✓
  - `PV = 100(7.8694) + 20(36.0816) = 786.94 + 721.63 = 1508.57` ✓
    (quadrature of the whole integrand: 1508.5708)
  - I additionally checked the undiscounted split, since the page's interpretation turns
    on it: level part `100 × 10 = 1000`, growth part `∫₀¹⁰20t dt = 1000` — exactly equal.
    So the discounted gap (786.94 vs 721.63) is entirely a discounting effect. See
    finding B-fc-integration-a-003 on the wording of that sentence.
  - Two displayed intermediate products do not reproduce at the precision shown
    (finding B-fc-integration-a-001).
- S1 `x sin x + cos x + C` ✓ (verification correct).
- S2 `(x³/3)ln x − x³/9 + C` ✓ (verification correct).
- S3 `∫₀¹xe^{−x}dx = 1 − 2/e = 0.2642411` ✓ (quadrature 0.2642411); page's 0.2642 ✓;
  `2/e = 0.735759` ✓.
- S4 `∫e^{2x}sin x dx = e^{2x}(2sin x − cos x)/5 + C` ✓ — I re-derived the loop
  independently and checked the collection step `(5/4)I = (e^{2x}/4)(2sin x − cos x)`;
  the differentiation check in the page is correct. Definite cross-check on [0,1]:
  closed form 1.8886057 = quadrature 1.8886057 ✓.
- S5 `(x²−2x+2)e^x + C`; `∫₀¹x²e^x dx = e − 2 = 0.7182818` ✓ (quadrature 0.7182818);
  page's 0.7183 ✓.

### Quiz — independent solve

| Q | Type | My answer | Stored | Match |
|---|------|-----------|--------|-------|
| 1 | mc | u = ln x, dv = x dx → index 0 | 0 | ✓ |
| 2 | numeric | `e − (e−1) = 1` | 1, tol 0.001 | ✓ |
| 3 | mc | `x ln x − x + C` → index 1 | 1 | ✓ |
| 4 | numeric | `[x sin x + cos x]₀^π = −1 − 1 = −2` | −2, tol 0.001 | ✓ |

Quadrature confirms Q2 = 1.0 and Q4 = −2.0. Q4's explanatory claim that the integrand is
negative on (π/2, π) and that this region dominates is correct.

**Verdict: mathematically sound.** Two low-severity presentation findings
(B-fc-integration-a-001, B-fc-integration-a-003).

---

## Page 5 — Lesson 8, Probability densities and expected values

### Numbers recomputed

- Simple, `f = 3x²` on [0,1]: normalisation 1 ✓; `P(X ≤ ½) = 1/8 = 0.125` ✓;
  `E[X] = 3/4 = 0.75` ✓ (all three by independent quadrature).
- Intermediate, `f = 2e^{−2x}` on [0,∞): normalisation 1 ✓; `P(X > 1) = e^{−2} = 0.1353353`
  ✓ (page 0.1353, "about 13.5%" ✓); `E[X] = 0.5` ✓. The by-parts working
  `−Re^{−2R} − ½e^{−2R} + ½` is algebraically correct, including the sign flip from
  `−∫v du`.
- Difficult, Rayleigh `f = xe^{−x²/2}` on [0,∞):
  - (a) `∫₀^R = 1 − e^{−R²/2} → 1` ✓ (quadrature over [0,∞) = 1.0)
  - (b) `F(x) = 1 − e^{−x²/2}`; FTC check `F′ = xe^{−x²/2}` ✓
  - (c) `m = √(2 ln 2) = 1.1774100` ✓ (page 1.1774)
  - (d) `E[X²] = ∫₀^∞ 2u e^{−u} du = 2` ✓ (direct quadrature of `x³e^{−x²/2}` = 2.0);
    the by-parts working `−2Re^{−R} − 2e^{−R} + 2` is correct
  - sanity: `√2 = 1.4142` ✓. The identification with the magnitude of 2-D noise is correct
    (Rayleigh with σ = 1: median σ√(2ln2), E[X²] = 2σ²).
- Applied credit-risk, `f(ℓ) = 2(1−ℓ)` on [0,1]:
  - normalisation `[2ℓ − ℓ²]₀¹ = 1` ✓
  - (a) `E[L] = 1 − 2/3 = 1/3 = 0.3333` ✓ (quadrature 0.3333333)
  - (b) `P(L > 0.5) = 1 − 0.75 = 0.25` ✓ (quadrature 0.25)
  - (c) numerator `1/3 − (1/4 − 1/12) = 1/3 − 1/6 = 1/6` ✓ (quadrature 0.1666667);
    `(1/6)/(1/4) = 2/3 = 0.6667` ✓ (direct ratio 0.6666667). Every intermediate fraction
    in the displayed chain (including `(2/3)(1/8) = 1/12` and `(3−1)/12`) is correct.
  - the claim "the average loss doubles" is *exactly* right: 1/3 → 2/3; and 0.667 ∈ (0.5,1)
    as the page's own sanity check requires ✓. The expected-shortfall framing is accurate.
- S1 `f = x/2` on [0,2]: normalisation 1 ✓; `P(X ≤ 1) = 1/4` ✓; `E[X] = 4/3 = 1.3333` ✓.
- S2 `f = ce^{−3x}`: `c = 3` ✓; `P(X > 1/3) = e⁻¹ = 0.3678794` ✓ (page 0.3679);
  `E[X] = 1/3` ✓.
- S3 `f = cxe^{−x²}`: `∫₀^∞ xe^{−x²}dx = ½` so `c = 2` ✓; `F(x) = 1 − e^{−x²}` ✓;
  `m = √(ln 2) = 0.8325546` ✓ (page 0.8326); `E[X²] = ∫₀^∞ ue^{−u}du = 1` ✓ (quadrature 1.0).
- S4 Cauchy: normalisation 1 ✓ (quadrature over ℝ = 1.0); the divergence argument
  `∫₀^R x/(π(1+x²))dx = ln(1+R²)/(2π) → ∞` verified symbolically and numerically
  (R = 10⁶ gives 4.3976, matching `ln(1+10¹²)/(2π)`). The statement that E[X] *does not
  exist* (rather than "is zero by symmetry") is the correct one.
- S5 Beta(2,2), `f = 6x(1−x)`: normalisation 1 ✓; `E[X] = 1/2` ✓; `E[X²] = 3/2 − 6/5 =
  3/10 = 0.3` ✓ (quadrature 0.3); `Var = 0.3 − 0.25 = 0.05` ✓ — and this matches the
  closed-form Beta variance `αβ/((α+β)²(α+β+1)) = 4/(16·5) = 0.05`.

### Quiz — independent solve

| Q | Type | My answer | Stored | Match |
|---|------|-----------|--------|-------|
| 1 | mc | "f ≤ 1" is not required → index 2 | 2 | ✓ |
| 2 | numeric | `1 − 1/8 = 0.875` | 0.875, tol 0.001 | ✓ |
| 3 | mc | `E[X] = 1/λ = 0.25` → index 1 | 1 | ✓ |
| 4 | mc | `P(2 ≤ X ≤ 2+Δ) ≈ 1.4Δ` → index 1 | 1 | ✓ |
| 5 | numeric | `[x³/6]₀² = 4/3 = 1.3333` | 1.3333, tol 0.01 | ✓ |

Q3's distractor gloss verified: `Var(Exp(4)) = 1/λ² = 0.0625` ✓. Q2's named slip
`P(X ≤ ½) = 0.125` ✓. Q5's named slip `∫₀²(x/2)dx = 1` ✓.

Conceptual claims checked and found correct: density is a rate not a probability;
`P(X = a) = 0`; densities may exceed 1; the units test ("per year" cannot be a
probability); `F′ = f` wherever f is continuous; `E[g(X)] = ∫g f` without finding the
distribution of g(X); absolute convergence caveat on expectations.

**Verdict: sound.** No defect found on this page.

---

## Findings

### B-fc-integration-a-001 — L05 applied example: two displayed products do not reproduce at the precision shown
**Severity: low. Classification: optional-improvement. fixIsObvious: false.**

File: `content/foundation-companion/integration/lesson-05-integration-by-parts.html`, line 127
(and the same pattern at line 131).

Line 127 reads: *"With \(e^{-0.5} \approx 0.6065\): \(I_1 \approx 20 \times 0.3935 = 7.8694\)."*

`20 × 0.3935 = 7.8700`, not 7.8694. The **final** value is correct — the true
`I₁ = 20(1 − e^{−0.5}) = 7.86938681`, which rounds to 7.8694 — so the page is carrying
full precision internally and displaying a 4-dp intermediate that does not regenerate it.
Same pattern at line 131: `−200 × 0.6065 = −121.300`, but the page prints `−121.31`
(correct at full precision: `−200e^{−0.5} = −121.30613`).

Nothing downstream is wrong (I₂ = 36.0816042 and PV = 1508.5708 are both exact to the
digits shown), and this is common textbook practice, so it is presentation only. If it is
worth touching, the cleanest fix is to show the intermediate to matching precision:
`20 \times 0.393469 = 7.8694` and `-200(0.606531) = -121.31`. Marked not-obvious because
there are two defensible fixes (raise the displayed precision, or lower the displayed
result to 7.870 / −121.30), and choosing changes what other lines must say.

### B-fc-integration-a-002 — L04 quiz Q4 explanation calls `xe^{−x²/2}` "the standard normal density's radial part"
**Severity: low. Classification: optional-improvement. fixIsObvious: false.**

File: `content/foundation-companion/integration/lesson-04-substitution.html`, line 252
(quiz `fc-integration-l04-check`, question index 3, `explain` field).

Text: *"This integrand is, up to a constant, the standard normal density's radial part —
the same manoeuvre reappears in lesson 8."*

The maths of the question is entirely correct (`∫₀² xe^{−x²/2}dx = 1 − e^{−2} = 0.8646647`,
stored key 0.8647 — verified). The issue is the gloss. A *univariate* standard normal
density has no "radial part"; `r e^{−r²/2}` is the density of the radius of a *bivariate*
standard normal — i.e. the Rayleigh density. Lesson 8 states this correctly ("Rayleigh-type
density … the magnitude of two-dimensional noise"), so the two pages describe the same
object with different levels of precision, and a learner meeting the phrase here could
reasonably conclude that `xe^{−x²/2}` is proportional to the standard normal density,
which it is not.

Suggested rewording: "This integrand is the Rayleigh density — the distribution of the
magnitude of two-dimensional standard normal noise — and the same manoeuvre reappears in
lesson 8." Not obvious because it is a rewrite, not an arithmetic correction.

### B-fc-integration-a-003 — L05 applied example: the causal clause explaining the growth term reads backwards
**Severity: low. Classification: optional-improvement. fixIsObvious: false.**

File: `content/foundation-companion/integration/lesson-05-integration-by-parts.html`, line 134.

Text: *"the growth term contributes £721.63 — almost as much as the level term — because
growth arrives most strongly in later years, where discounting bites hardest, and parts is
precisely the tool that prices that trade-off."*

The numbers are right (level 786.94, growth 721.63, both verified). The economics is also
right under one reading, and wrong under the other, and the sentence does not disambiguate:

- Undiscounted, the two components are **exactly equal**: `100 × 10 = 1000` and
  `∫₀¹⁰ 20t dt = 1000` (I computed both). The growth component ends up *smaller* after
  discounting (721.63 < 786.94) **precisely because** it is back-loaded and discounting
  bites hardest late. Read as "almost as much as (but less than) the level term, because…",
  the clause is correct.
- Read the other way — "the growth term is large *because* discounting bites hardest in
  later years" — the clause asserts the wrong direction: heavier late discounting *reduces*
  the growth term's contribution.

Because the sentence is the page's stated "reading worth internalising", the ambiguity is
worth removing. Suggested rewording: "…undiscounted, the level and growth halves are both
£1,000; after discounting the growth half is worth *less* (£721.63 vs £786.94), because
growth arrives most strongly in later years, where discounting bites hardest — and parts
is precisely the tool that prices that trade-off." Not obvious: it is a rewrite that
changes what the passage teaches, so it needs a second opinion.

## Notes that are NOT findings (checked and dismissed)

- **Raw `<` in maths on lesson 4 (lines 119, 131).** Deliberate: `tools/fix_katex_lt.py`
  only escapes `<` followed by a letter, `/`, `!` or `?`, because only those enter the
  HTML5 tag-open state. `x<0` and `< 1` render correctly. Not a defect.
- **`patterns` arrays containing `null` at some *wrong*-answer indices** (L01 Q4 idx 2,
  L05 Q1 idx 1–2, L08 Q3 idx 2). `js/quiz.js` line 124 reads `q.patterns[given] || null`,
  so a null is handled; it just means no mistake pattern is logged for that distractor.
  A small missed diagnostic opportunity, not an error. (L08 Q3's explanation likewise does
  not say where the distractor "2" comes from.)
- **L01 definition box defines integrability via regular partitions only.** This is the
  standard first-course (Stewart-style) simplification; the general definition uses mesh
  → 0 over arbitrary partitions. The page also correctly quotes the continuity ⇒
  integrability theorem as stated-not-proved. Acceptable pedagogy, not a defect.
- **L08 definition box presents `Var(X) = E[X²] − (E[X])²`** rather than `E[(X−μ)²]`. The
  identity is true and the method box labels it "the shortcut". Not a defect.
- **L01 applied example, step 6 cites "step 4 of the method" for units discipline**, while
  the method box states units in step 5 (step 4 is the multiplication by Δx that produces
  those units). Both readings are defensible; not worth changing.
- **L02 practice question 1 says "explain the meaning of the sign of your answer"** when
  the answer is 0. Loose but harmless — the solution ("a signed area of zero") makes the
  intent clear.
- **L04 intermediate example calls the integrand "positive … on [0,2]"** when it is 0 at
  x = 0. Harmless.
- **British spellings, `£`/`£k` unit conventions, rounding to 4 dp** — consistent
  throughout; not defects.
- **Structural checks all clean**: 5/5 quiz JSON blocks parse; 23/23 `answer` values in
  range and with `patterns[answer] === null`; all 9 referenced mistake-pattern ids exist in
  `data/mistake-patterns.js`; all 5 `data-readiness-lesson` ids exist in
  `data/generated.js`; all internal lesson/prerequisite/project links resolve on disk;
  `tools/check.py` reports "QC clean".

## Bottom line

Lessons 1, 2 and 8 are clean on every count I could test. Lesson 4 is mathematically clean
with one imprecise gloss in a quiz explanation. Lesson 5 is mathematically clean with one
presentation nit and one ambiguous causal sentence. **No arithmetic error, no wrong quiz
key, and no incorrect definition or theorem statement was found anywhere in this batch.**
