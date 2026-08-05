# Stage B subject-matter verification — batch `y2-cf-a`

**Scope:** four Year-2 Corporate Finance lessons, none previously given an independent
subject-matter check.

| # | File | Status |
|---|------|--------|
| 1 | `content/year-2/corporate-finance/lesson-02-annuities-npv-irr.html` | **clean** — no defects found |
| 2 | `content/year-2/corporate-finance/lesson-03-bonds-duration.html` | **clean** — one rounding item investigated and dismissed (see B-y2-cf-a-002) |
| 3 | `content/year-2/corporate-finance/lesson-04-risk-and-return.html` | **1 confirmed conceptual defect** (interpretation of covariance sign) |
| 4 | `content/year-2/corporate-finance/lesson-05-portfolio-theory.html` | **1 confirmed quantitative defect** in prose ("more than double"), plus 2 optional improvements |

**Method.** Every displayed number on all four pages was recomputed independently in
`python3` from the problem statement, never by re-tracing the page's own arithmetic.
All four embedded `<script type="application/json">` quiz blocks were parsed; all 20
questions were solved from the stem alone before the stored `answer` index or `explain`
text was read. All three `pyrunner` code blocks were extracted from the HTML,
un-escaped and executed, and their real stdout compared with the page's stated
expected output. Mistake-pattern ids in the quiz JSON were checked against
`data/mistake-patterns.js`; every referenced lesson file and module-hub link was
checked to exist.

Note on `&lt;` inside KaTeX: per FIX-01 this is the correct platform-wide encoding and
was not treated as a defect. Inside the JSON `<script>` blocks a raw `<` is the correct
form (script raw text is not entity-decoded) and all four files do it that way — also
not a defect.

---

## 1. `lesson-02-annuities-npv-irr.html`

### Derivations checked symbolically
- Finite geometric sum with `a = q = 1/(1+r)`, and the algebraic collapse
  `(1/(1+r))(1−(1+r)^−T) / ((1+r−1)/(1+r)) = (1−(1+r)^−T)/r` — correct.
- Growing perpetuity: ratio `q=(1+g)/(1+r)`, limit `C₁/(r−g)`, convergence condition
  `g < r` — stated with the condition every time it is used. Correct.
- `NPV'(r) = Σ −t·C_t/(1+r)^(t+1)` and the term-by-term derivative
  `f'(r) = −400(1+r)^−2 − 1000(1+r)^−3 − 1800(1+r)^−4` — both correct.
- IRR decision-rule equivalence stated only for a conventional (one-sign-change)
  stream — correctly hedged.

### Numbers recomputed (page value → my value)

**Simple example (perpetuity).** `500/0.04 = 12,500` ✓. Tail check `500·1.04⁻⁵⁰ = 70.356`
vs page "≈ £70" ✓. Annuity-due variant `500 + 12,500 = 13,000` ✓.

**Intermediate example (annuity, C=2000, T=10, r=6%).** `1.06¹⁰ = 1.7908476965` ✓;
`1.06⁻¹⁰ = 0.5583947769` ✓; `A = 7.3600870514` ✓; `PV = 14,720.1741` ✓;
sanity anchor `20,000·0.5583948 = 11,167.90` ✓ (page £11,168);
`FV = 26,361.5899` by both routes ✓; interest split `20,000 / 6,361.59` ✓.

**Difficult example (mortgage).** `r = 0.004`, `n = 300`; `1.004³⁰⁰ = 3.3121793309` ✓;
`1.004⁻³⁰⁰ = 0.3019160197` ✓; `A = 174.5209951` ✓; `C = 1,031.3945317` ✓ (page
£1,031.39 / £1,031.3945); total `309,418.3595` ✓; interest `129,418.36` ✓;
`129,418.36/180,000 = 71.90%` vs page "nearly 72%" ✓; `EAR = 1.004¹² − 1 = 4.9070%` ✓
(page 4.907%). Amortisation simulated 300 months: with £1,031.3945 the terminal balance
is **+£0.0183** (page: "within 2p of zero" ✓); with the rounded £1,031.39 it is
**+£2.6195** (page: "£2.62" ✓).

**Applied example (NPV / Newton–Raphson).** `400/1.1 = 363.6364`, `500/1.21 = 413.2231`,
`600/1.331 = 450.7889`, `NPV(0.10) = 227.6484` ✓. Derivative at r₀:
`−330.5785 − 751.3148 − 1229.4242 = −2311.3175` ✓. Full Newton run from r₀ = 0.10
reproduces the page exactly: r₁ = **0.1984929**, r₂ = **0.2160367**, r₃ = **0.2164776**,
r₄ = **0.2164779**; residual column **227.6484 → 30.3823 → 0.7274 → 0.0004 → 0.0000**;
IRR = **21.6478%** ✓. f'(r₁) = −1731.7965 ✓, f'(r₂) = −1649.7715 ✓.

**Code block executed.** Output is byte-for-byte the page's stated "expected behaviour"
(same six iterations, `IRR = 21.6478%`). ✓

**Solutions 1–5.**
1. `6/0.05 = 120`; due `126`; shift cross-check `120×1.05 = 126` ✓.
2. `2.40/0.04 = 60`; `2.40/0.02 = 120`; the g = r = 7% divergence argument
   (`2.40(1.07)^{t−1}/(1.07)^t = 2.40/1.07`, constant, so no convergence) ✓.
3. `1.05⁻²⁰ = 0.3768894829` ✓; `A = 12.4622103` ✓; `C = 20,060.6468` ✓; 20-step fund
   simulation with £20,060.65 ends at **−£0.1059** (page: "within 11p" ✓), and at
   **6.4e−10** with the unrounded withdrawal ✓; `250,000×0.05 = 12,500 < C` ✓.
4. `NPV_A = 70.6447` ✓ (page 70.64); `NPV_B = 171.4678` ✓ (page 171.47).
   Quadratic reductions `16x²+16x−25 = 0` and `29x²+29x−50 = 0` both correct;
   `√1856 = 43.081318`, x = 0.8462912, IRR_A = **18.1626%** ✓;
   `√6641 = 81.492331`, x = 0.9050402, IRR_B = **10.4923%** ✓. Scale/NPV-versus-IRR
   resolution (choose B) is correct and correctly justified.
5. `1.06⁻⁵ = 0.7472582` ✓; `A = 4.2123638` ✓; `V₃ = 4,212.3638` ✓;
   `×1.06⁻³ = 3,536.7819` ✓; independent term-by-term `Σ_{t=4..8} 1000·1.06⁻ᵗ = 3,536.7819` ✓
   (the page's own cross-check). The t = 3 vs t = 4 timing warning is correct.

### Quiz — solved independently first (5/5 agreement)
| Q | My answer | Stored | Agree |
|---|-----------|--------|-------|
| 1 (mc, perpetuity dating) | "one period before the first payment" = idx 1 | 1 | ✓ |
| 2 (num, PV of 300×8yr @5%) | `A = 6.4632128`, PV = **1938.9638** | 1938.96 (tol 0.5) | ✓ |
| 3 (mc, g = 7% > r = 5%) | "formula does not apply / series diverges" = idx 1 | 1 | ✓ |
| 4 (num, IRR of −100, 60, 60) | `3x²+3x−5=0`, x = 0.8844373, IRR = **13.0662%** | 13.07 (tol 0.05) | ✓ |
| 5 (mc, NPV vs IRR ranking) | NPV = idx 1 | 1 | ✓ |

Explanations audited against the stems: Q2's distractor values (£2,035.91 due, £6,000
perpetuity) are both correct (`300×6.4632128×1.05 = 2035.912`, `300/0.05 = 6000`); Q4's
verification line `60/1.130662 + 60/1.130662² = 53.07 + 46.93 = 100.00` reproduces
(53.0663 + 46.9338 = 100.0000); Q5's cited figures (18.16% / 10.49%, £70.64 / £171.47)
match practice question 4 exactly.

**Verdict: no defects.** 34 displayed quantities recomputed, 5 quiz items solved,
1 code block executed — all agree.

---

## 2. `lesson-03-bonds-duration.html`

### Derivations checked
`dP/dy = −(1/(1+y))Σ t·CF_t(1+y)^−t`, `D_mod = D_mac/(1+y)`,
`d²P/dy² = Σ t(t+1)CF_t(1+y)^{−t−2} > 0`, and the second-order Taylor form
`ΔP/P ≈ −D_mod·Δy + ½C(Δy)²` — all correct, with the chain-rule inner derivative
correctly identified as 1. Zero-coupon closed forms `D_mod = n/(1+y)`,
`C = n(n+1)/(1+y)²` — correct.

### Numbers recomputed
**Simple example (3y, 5% coupon, y = 4%).** `4.807692 / 4.622781 / 93.344618`,
`P = 102.775091` ✓ (all four figures to 6 d.p.).

**Intermediate example.** Time-weighted PVs `4.807692 / 9.245562 / 280.033854`,
sum `294.087107` ✓; `D_mac = 2.8614629` ✓; weights `0.04678 / 0.04498 / 0.90824`
✓ (page 0.0468 / 0.0450 / 0.9082); `D_mod = 2.7514066` ✓;
first-order `ΔP = −1.4138803` ✓ (page −1.4139); DV01 `0.0282776` ✓ (page 0.0283);
exact reprice at 4.5% = `101.3744822`, ΔP = **−1.4006089** ✓; error 0.013271 ✓
(page "about 0.0133"); 0.013271/1.400609 = **0.948%** vs page "off by under 1%" ✓.

**Difficult example (10y zero, y = 5%).** `1.05¹⁰ = 1.628894627`, `P = 61.391325` ✓;
`D_mod = 9.523810` ✓; `C = 110/1.1025 = 99.773243` ✓; first-order term −0.095238 ✓,
convexity term +0.004989 ✓, dur+conv −9.0249% ✓; exact `P(6%) = 55.839478`,
ΔP/P = **−9.04337%** ✓ (page −9.0434%); price-terms errors **−0.29494** and **+0.011342**
✓ (page −0.2949, +0.0113); fraction of error removed **96.15%** ✓ (page "about 96%");
downside: `P(4%) = 67.556417`, exact **+10.04228%** ✓, approximation +10.0227% ✓.

**Applied example (immunisation).** `1.05⁸ = 1.477455444`, `PV_L = 676,839.3620` ✓;
`w₃ = 4/9`, `w₁₂ = 5/9` ✓ (the linear solve `−9w₃ = −4` is right);
money `300,817.4942 / 376,021.8678` ✓; `F₃ = 348,233.8518`,
`F₁₂ = 675,281.2500` ✓. Stress at 6%: assets `292,383.8569 + 335,594.0930 = 627,977.9500`,
liability `627,412.3713`, surplus **+565.5787** ✓. Stress at 4%: assets
`309,578.6262 + 421,778.6764 = 731,357.3026`, liability `730,690.2050`,
surplus **+667.0976** ✓ (page +667.09, consistent with its own displayed 2-d.p. parts).
Barbell convexity `(4/9)(12/1.1025) + (5/9)(156/1.1025) = 83.44671` ✓;
bullet `72/1.1025 = 65.30612` ✓. The positive-surplus-in-both-directions explanation
(matched value and slope, curvature decides) is correct, and the "honest limitations"
paragraph correctly restricts the result to small parallel shifts of a flat curve.

**B-y2-cf-a-002 — investigated and dismissed (false positive).** The 4% stress prints
`309,578.62` where the exact value is `309,578.6262`, which rounds half-up to
`309,578.63`; every other figure on the page rounds half-up, so this looked like a slip.
It is not one: the row is displayed as an addition, `309,578.62 + 421,778.68 =
731,357.30`, and the true total (`731,357.3026`) itself rounds to `731,357.30`. Rounding
the first component up would make the displayed parts sum to `731,357.31` and break the
visible arithmetic. The author's choice keeps the displayed line self-consistent, and the
total and surplus are both correct to the penny. **Not a defect — do not "fix" it.**

**Code block executed.** Real stdout: `price: 102.775091`, `Macaulay duration: 2.861463`,
`modified duration: 2.751407`, `convexity: 10.412662`,
`duration + convexity estimate: -1.400503`, `exact change: -1.400609` — identical to the
six values the prose promises. ✓ (The code's `C` uses `(1+y)**t` with a `(1+y)**2`
divisor, algebraically the same as `(1+y)**(t+2)`.)

**Solutions 1–5.**
1. At 6%: `6.603774 / 6.229975 / 5.877335 / 84.754022`, sum `103.4651056` ✓;
   `a₄|6% = 3.4651056` ✓, annuity route `103.465108` (page correctly attributes the
   2e−6 gap to the displayed factor's rounding) ✓. At 8%: `a = 3.3121268` ✓,
   `96.687874` both routes ✓. Par anchor at y = 7% ✓.
2. `P = 105.1541940` ✓; `D_mac = 2.7423602` ✓; `D_mod = 2.5392224` ✓;
   estimate `+0.6675247` ✓; exact at 7.75% = `105.8247249`, change **+0.6705310** ✓
   (page +0.6705); shortfall 0.0030 ✓; 0.0030/0.6705 = 0.45% vs "within half a percent" ✓.
3. Perpetuity `D_mod = 1/y`, `D_mac = (1+y)/y = 21` at 5% ✓ — correct standard result,
   correctly derived.
4. `P = 90.7029478` ✓; `D_mod = 1.9047619`, `C = 5.4421769` ✓; approximations
   −1.9048% and −1.8776% ✓; exact `88.9996440`, **−1.87789%** ✓ (page −1.8779%);
   price errors **−0.024406** and **+0.000265** ✓ (page −0.0244, +0.0003).
5. Correct convention: `1.941748 / 1.885192 / 1.830283 / 90.625679`, `P = 96.2829016` ✓;
   annuity cross-check `a₄|3% = 3.7170984`, `96.2829016` ✓. Misreading:
   `√1.06 − 1 = 0.02956301`, `P = 96.4416159` ✓, error **0.1587143** ✓ (page 0.158714,
   "16 pence"); `2 × 2.9563% = 5.9126%`, i.e. 8.74 bp vs page "nearly 9 basis points" ✓;
   EAR `1.03² − 1 = 6.09%` ✓.

### Quiz — solved independently first (5/5 agreement)
| Q | My answer | Stored | Agree |
|---|-----------|--------|-------|
| 1 (num, 2y 6% coupon @5%) | 5.714286 + 96.145125 = **101.859410** | 101.8594 | ✓ |
| 2 (mc, D_mod formula) | `D_mac/(1+y)` = idx 1 | 1 | ✓ |
| 3 (num, 5y zero @4%) | 5/1.04 = **4.807692** | 4.8077 | ✓ |
| 4 (mc, higher convexity, same price & duration) | outperforms both ways = idx 0 | 0 | ✓ |
| 5 (mc, "6% semi-annual") | 3% per half-year, EAR 6.09% = idx 1 | 1 | ✓ |

Explanations are internally consistent with their stems and with the body of the lesson
(Q2's "maturity over 1+y is correct only for a zero" is right; Q4's `(Δy)²`-positivity
argument is right; Q5's "1.5% would correspond to quarterly periods" is right).

**Verdict: sound, no defects.** ~70 displayed quantities recomputed, 5 quiz items solved,
1 code block executed; every one agreed.

---

## 3. `lesson-04-risk-and-return.html`

### Numbers recomputed
**Simple example.** `μ = 6.4%` ✓; deviation check sums to 0 ✓; weighted squares
`53.792 + 0.080 + 40.368 = 94.24 %²` ✓; shortcut `E[R²] = 135.2`, `μ² = 40.96`,
difference `94.24` ✓; `σ = √94.24 = 9.707729%` ✓ (page 9.7077).

**Intermediate example.** `μ_B = 2.6%` ✓; `Var(B) = 6.84 %²` ✓; `σ_B = 2.615339%` ✓;
paired products `9.84 / −0.96 / −41.76`, weighted `1.968 / −0.48 / −12.528`,
`Cov = −11.04 %²` ✓; `ρ = −11.04/25.38897 = −0.434834` ✓ (page −0.4348).

*The interpretation sentence in Step 6 is wrong* — see finding **B-y2-cf-a-001**.

**Difficult example.** Derivation of `E[aX+bY]` and `Var(aX+bY)` — each step named
correctly (linearity, centring, binomial expansion, linearity again). Numerically:
portfolio state returns `−4 / 5.5 / 8.5` ✓; `μ_P = 4.5%` ✓; direct variance
`14.45 + 0.50 + 4.80 = 19.75 %²` ✓; formula route `23.56 + 1.71 − 5.52 = 19.75` ✓;
`σ_P = √19.75 = 4.444097%` ✓ (page 4.4441); weighted-average vol
`6.161534%` ✓; gap **1.717437** vs page "1.72 percentage points" ✓. The claim that
volatilities average only at ρ = +1 is correct.

**Applied example.** mean 1.0%/month ✓; deviations sum 0 ✓; `Σd² = 14.08`,
`s² = 2.816 %²`, `s = 1.6780942%` ✓; annualised mean 12.0% ✓;
`s·√12 = 5.8130887%` = `√33.792` ✓; Sharpe `10/5.8130887 = 1.7202559` ✓ (page 1.7203).
The `n−1` justification and the honest-assumptions paragraph (iid, vol clustering,
arithmetic-vs-geometric mean, tiny sample) are correct.

**Code block executed.** Real stdout: `monthly mean: 1.0 monthly sd: 1.678094`,
`annualised mean: 12.0`, `annualised vol: 5.813089`, `Sharpe ratio: 1.7203` — exactly
the five numbers the prose promises. ✓

**Common-mistake box.** `1.6781 × 12 = 20.137%` ✓ (page 20.14); Sharpe under the error
`10/20.137 = 0.4966` ✓ (page 0.50); inflation factor √12 = 3.4641 ✓.

**Solutions 1–5.**
1. `μ = 2.3%` ✓; weighted squares `15.987 + 0.036 + 17.787 = 33.81 %²` ✓;
   shortcut `39.1 − 5.29 = 33.81` ✓; `σ = 5.814637%` ✓ (page 5.8146).
2. `μ_X = μ_Y = 4%`; `Var X = 64`, `Var Y = 4`; `Cov = −16`; `ρ = −1` ✓.
   `V(w) = 100w² − 40w + 4 = (10w − 2)²` — expansion verified term by term ✓;
   `w = 0.2` ✓; state-by-state verification gives 4.0% in both states ✓;
   `8w = 2(1−w) ⇒ w = 0.2` ✓; the "|ρ| < 1 ⇒ risk can be reduced but not eliminated"
   statement is correct.
3. Proofs of `Cov(X,X) = Var(X)`, `Cov(X,Y) = E[XY] − μ_Xμ_Y`,
   `Cov(aX,bY) = ab·Cov(X,Y)` and correlation invariance — each step correctly named;
   the `a, b > 0` hypothesis is stated where it is needed (`σ_{aX} = aσ_X`). ✓
4. mean 0.5% ✓; `Σd² = 19.42`, `s² = 3.884`, `s = 1.9707866%` ✓;
   annual mean 6.0% ✓; `√46.608 = 6.8270052%` ✓; `1.970787 × 12 = 23.6494%` ✓;
   ratio 3.4641 ✓.
5. `−0.001104 / (0.097077 × 0.026153) = −0.4348` ✓, matching the percent-unit answer;
   the denominator 0.0025389 ✓.

### Quiz — solved independently first (5/5 agreement)
| Q | My answer | Stored | Agree |
|---|-----------|--------|-------|
| 1 (num, expected return) | −2 + 2 + 3 = **3%** | 3 | ✓ |
| 2 (num, covariance) | both state products −12 ⇒ **−12 %²** | −12 | ✓ |
| 3 (mc, correlation properties) | unit-free, in [−1,1] = idx 1 | 1 | ✓ |
| 4 (num, annualise 2% monthly vol) | `√48 = ` **6.9282%** | 6.9282 | ✓ |
| 5 (mc, portfolio variance) | `w₁²σ₁² + w₂²σ₂² + 2w₁w₂σ₁₂` = idx 2 | 2 | ✓ |

Explanations verified: Q1's distractor `(−8+4+12)/3 = 2.67` ✓; Q3's statement that
ρ = 0 does not imply independence (with the `Y = X²` counterexample) is correct;
Q5's remark that choice (b) is the truth only at ρ = +1 is correct.

### Finding
**B-y2-cf-a-001 — Intermediate example, Step 6 misattributes the negative covariance.**
The page says: *"the bond fund tends to deliver its best returns in exactly the state
(recession) where the equity fund is losing money — the boom-state product −12.528
dominates the sum."* Both halves cannot be true, and the first half is false on this
data:

| state | R_B | dev_A | dev_B | product | weighted |
|-------|-----|-------|-------|---------|----------|
| recession | 2% | −16.4 | **−0.6** | +9.84 | **+1.968** |
| normal | **5% (B's best)** | −0.4 | +2.4 | −0.96 | −0.480 |
| boom | −1% | +11.6 | −3.6 | −41.76 | **−12.528** |

B's best return is 5% in the *normal* state, not 2% in recession; and in recession B is
*below* its own mean (2 < 2.6), so the recession state contributes **positively**
(+1.968) to the covariance. The entire negative sign comes from the boom state — which
is what the second half of the same sentence says. A learner told "the sign is the
economics" and then handed a false reading of which state produces the sign is being
taught the wrong diagnostic habit. Severity medium; the fix is a rewrite of the clause
(e.g. "the bond fund's worst state (boom, −1%) is exactly the equity fund's best"),
so it needs a second opinion rather than a mechanical substitution.

**Otherwise verdict: sound.** ~55 displayed quantities recomputed, 5 quiz items solved,
1 code block executed.

---

## 4. `lesson-05-portfolio-theory.html`

### Derivations checked
`V'(w) = 2wσ_A² − 2(1−w)σ_B² + 2σ_AB(1−2w)`, the first-order condition, and
`w* = (σ_B² − σ_AB)/(σ_A² + σ_B² − 2σ_AB)` — algebra verified line by line.
Second-order condition `V'' = 2(σ_A²+σ_B²−2σ_AB) ≥ 2(σ_A−σ_B)² ≥ 0` with the stated
degenerate case (ρ = 1 *and* σ_A = σ_B) — correct, and the hypothesis is not skipped.
ρ = −1 specialisation `w* = σ_B/(σ_A+σ_B)`, `V = (wσ_A − (1−w)σ_B)²` — correct.
ρ = +1 specialisation `V = (wσ_A + (1−w)σ_B)²`, `w* = σ_B/(σ_B−σ_A) > 1` (shorting) —
correct, including the long-only monotonicity claim.
GMV in matrix form `Σ⁻¹1/(1ᵀΣ⁻¹1)` and the equivalent solve `Σz = 1`, normalise —
correct.

### Numbers recomputed
**Simple example.** ρ = +1: `9 + 25 + 30 = 64`, σ = 8% = the weighted average ✓.
ρ = 0.2: `9 + 25 + 6 = 40`, σ = **6.324555%** ✓ (page 6.3246); reduction
`8 − 6.3246 = 1.6754` vs page "1.68 percentage points" ✓. ρ = −1: `9 + 25 − 30 = 4`,
σ = 2% = a quarter of 8% ✓.

**Intermediate example.** σ_AB = 40 ✓. Full table recomputed independently:

| w | 1.0 | 0.8 | 0.6 | 0.4 | 0.2 | 0.0 |
|---|-----|-----|-----|-----|-----|-----|
| mean (mine) | 5.00 | 6.00 | 7.00 | 8.00 | 9.00 | 10.00 |
| variance (mine) | 64 | 69.76 | 106.24 | 173.44 | 271.36 | 400 |
| vol (mine) | 8.0000 | 8.3522 | 10.3073 | 13.1697 | 16.4730 | 20.0000 |

Every cell matches the page. `w* = 360/384 = 0.9375` ✓; `V(w*) = 56.25 + 1.5625 +
4.6875 = 62.5` ✓; shortcut `24000/384 = 62.5` ✓; `σ_min = 7.905694%` ✓ (page 7.9057);
`μ(w*) = 5.3125%` ✓. Part (c)'s dominance argument ((7.91, 5.31) beats (8.00, 5.00))
is correct.

**Difficult example (d).** `w* = 0.9375` with V(0.9375) = 62.5 < V(1) = 64 < V(0.8) =
69.76 ✓.

**Applied example.** `w* = 17.88/123.16 = 0.1451770` ✓ (page 0.1452);
`σ²_min = (644.6016 − 121.8816)/123.16 = 4.2442351 %²` ✓; `σ_min = 2.0601542%` ✓
(page 2.0602) — genuinely below σ_B = 2.6153% ✓; `μ_p = 3.1516726%` ✓ (page 3.1517).
Comparison with 50/50: mean gap `4.5 − 3.1517 = 1.3483` ✓ ("1.35 points"),
vol gap `4.4441 − 2.0602 = 2.3839` ✓ ("2.38 points"); both portfolios are indeed on the
upper branch ✓. Estimation-error caveat is appropriate.

**Code block executed.** Real stdout: `w* = 0.145177   sd = 2.060154 %   mean = 3.151673 %`
and `grid minimum at w = 0.145` — exactly the three numbers the prose promises, and the
grid search independently confirms the closed form. ✓

**Common-mistake box.** Dropping the cross term: `0.1452²(94.24) = 1.98687`,
`0.8548²(6.84) = 4.99787`, total `6.984 %²`, sd `2.6428%` ✓ (page 1.986 / 4.998 / 6.98 /
2.64). The direction analysis (overstates risk when Cov < 0, understates when Cov > 0)
is correct.

**Solutions 1–5.**
1. σ_AB = 8.4 ✓; mean 6.0% ✓; `3.24 + 7.84 + 4.032 = 15.112` ✓;
   σ = **3.887416%** ✓ (page 3.8874); weighted average 4.6%, gap **0.71256** ✓;
   the ρ = 1 check `2(0.24)(21) = 10.08`, `21.16 = 4.6²` ✓.
2. σ_AB = 3 ✓; `w* = 6/28 = 0.214286` ✓; substitution route (exact w)
   `1.147959 + 5.556122 + 1.010204 = 7.714286` ✓ (page 1.1480 / 5.5561 / 1.0102 —
   consistent with carrying 4 d.p.); shortcut `216/28 = 7.714286` ✓;
   σ = **2.777460%** ✓ (page 2.7775); saving vs all-B `3 − 2.7775 = 0.2225` ✓.
3. σ_AB = −27 ✓; `w* = 36/144 = 0.25` ✓; `σ²_min = (729 − 729)/144 = 0` ✓;
   `9w = 3(1−w) ⇒ w = 0.25` ✓; `σ_B/(σ_A+σ_B) = 3/12 = 0.25` ✓.
4. `σ_p² = 100/n`; n = 2 → 50, σ = **7.071068%** ✓; n = 25 → 4, σ = 2% ✓.
   Equicorrelated case `σ²/n + (1−1/n)ρσ² → ρσ² = 30 %²`, floor
   `√30 = 5.477226%` ✓; the systematic/idiosyncratic reading and the forward link to
   CAPM are correct.
5. `10 − 5w = 8 ⇒ w = 0.4` ✓; `10.24 + 144 + 19.2 = 173.44` ✓;
   σ = **13.169662%** ✓, matching the table row.

*The final sentence of Solution 5 is wrong* — see finding **B-y2-cf-a-003**.

### Quiz — solved independently first (5/5 agreement)
| Q | My answer | Stored | Agree |
|---|-----------|--------|-------|
| 1 (num, covariance from ρ) | −0.25 × 8 × 5 = **−10 %²** | −10 | ✓ |
| 2 (num, 50/50 uncorrelated 6% & 8%) | `9 + 16 = 25` ⇒ **5%** | 5 | ✓ |
| 3 (mc, frontier statements) | lower branch is dominated = idx 1 | 1 | ✓ |
| 4 (num, min-variance weight) | `(4−2)/(16+4−4) = 2/16 =` **0.125** | 0.125 | ✓ |
| 5 (mc, ρ = +1 long-only) | achieves nothing; vol is the weighted average = idx 1 | 1 | ✓ |

Explanations verified: Q3's "93.75/6.25 split beats 100/0" matches the intermediate
example ✓; Q4's distractor `(16−2)/16 = 0.875` is indeed the weight on B ✓;
Q5's `(wσ_A − (1−w)σ_B)²` attribution to ρ = −1 is correct ✓.

### Findings
**B-y2-cf-a-003 — Solution 5, "more than double the minimum-variance portfolio's risk".**
The sentence compares *volatilities* (it quotes 7.91%), and 13.1697 / 7.9057 = **1.666**,
not more than 2. The claim is true only of the *variances* (173.44 / 62.5 = 2.775), which
the sentence does not reference. Severity low-to-medium (a stated numerical relation
that a learner can and should check).

**B-y2-cf-a-004 (optional) — "The efficient set runs from w* = 0.9375 down to w = 0
(all B)."** The page's own definition box defines the frontier over `w ∈ ℝ` and says
explicitly that `w < 0 or w > 1` means a short position; with shorting, portfolios with
w < 0 have higher mean *and* are efficient, so the efficient set does not stop at w = 0.
The sentence is right under a long-only restriction that is never stated here (it *is*
stated for the ρ = +1 case in the difficult example). Low severity, wording change only.

**B-y2-cf-a-005 (optional) — stale lesson counter.** The meta line reads "Lesson 5 of 8"
but the module now contains nine lessons (`lesson-09-payout-capital-structure.html`, and
the hub itself says the cumulative test "samples all nine lessons"). Platform-wide:
lessons 6, 7 and 8 carry the same "of 8" label and are outside this batch, so any fix
should be made module-wide, not just here.

**Otherwise verdict: sound.** ~60 displayed quantities recomputed (including every cell
of the frontier table), 5 quiz items solved, 1 code block executed.

---

## Batch totals

- Pages fully verified: **4**
- Quiz questions independently solved before reading the key: **20**
- Disagreements with stored answer keys: **0**
- Code blocks extracted and executed against their stated expected output: **3** (all
  matched exactly)
- Distinct displayed numerical quantities recomputed from first principles: **~220**
- Confirmed defects: **2** — one conceptual (L04 Step 6 covariance interpretation), one
  quantitative-in-prose (L05 Solution 5 "more than double")
- Optional improvements: **2** (both in L05, both wording/metadata)
- Investigated and dismissed as false positives: **1** (L03 applied-example rounding)
- Tooling defects: 0. Quiz-JSON structural problems: 0. Unknown mistake-pattern ids: 0.
  Broken internal links: 0.

Nothing in the mathematics, the derivations, the quiz keys or the executable code
required correction. The two substantive findings are both in *prose interpretation of
correctly computed numbers*, which is exactly the class of error that arithmetic-only
checking (Stage A) cannot catch.
