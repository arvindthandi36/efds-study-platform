# Stage B subject-matter verification — batch `fc-hubs-c`

Verifier: independent Stage B pass. Date: 2026-08-05.
Mode: **read-only**. No content file was edited; `tools/build.py` was not run.
(`tools/check.py` and `tools/run_code_examples.py` were executed — both are read-only
static/QC tools that write nothing into the repo.)

## Scope

| # | Page | Lines | Quiz id(s) | Quiz Qs |
|---|------|-------|-----------|---------|
| 1 | `content/foundation-companion/exponents-logs.html` | 338 | `fc-exponents-logs-check` | 5 |
| 2 | `content/foundation-companion/descriptive-statistics.html` | 405 | `fc-descriptive-statistics-check` | 5 |
| 3 | `content/foundation-companion/integration.html` | 268 | `fc-integration-quiz-1`, `fc-integration-quiz-2` | 12 |
| 4 | `content/foundation-companion/statistical-inference.html` | 227 | `fc-statistical-inference-quiz` | 5 |
| 5 | `content/foundation-companion/python.html` | 524 | `fc-python-check` | 5 |

**Totals: 5 pages, 32 quiz questions independently solved, 0 disagreements with the stored
answer keys, 8 findings (6 confirmed defects, 2 optional improvements).**

## Method

1. Read every page end to end: prose, badge rows, lesson rosters, topic checklists,
   definition / method / trap boxes, every worked example, every practice question, every
   `<details class="solution">` block, formula sheets, tables, checklists, bridge and
   interview paragraphs, resource lists, and the embedded quiz JSON.
2. Recomputed **every** numeric claim from first principles with `python3`
   (`math`, `scipy.stats` for t/normal quantiles and tail areas, `scipy.integrate.quad`
   for independent quadrature, exact integer/rational arithmetic where the page's working
   is exact). No value was taken from the page's own arithmetic. Where the page states
   both a closed form and a decimal, both were checked independently.
3. **Executed every runnable code block and every `pyrunner` textarea** on
   `python.html` and `descriptive-statistics.html` and diffed the real stdout against the
   `<pre class="expected-output">` block character by character.
4. Solved each quiz question from the stem alone, wrote down my answer, and only then
   opened the stored `answer` index / value and the `explain` text.
5. Checked internal agreement: stem ↔ stored key ↔ explanation ↔ any displayed working ↔
   distractor rationales.
6. Checked definitions, theorem hypotheses, and the economics/finance reasoning
   (direction of effects, stated conventions, causal claims, compounding conventions).
7. Structural checks: JSON parse of every `<script type="application/json">` block;
   `answer` index in range; `patterns` length == `choices` length; `patterns[answer] === null`;
   every mistake-pattern id resolvable in `data/mistake-patterns.js`; numeric questions carry
   a `tolerance`; module ordering in `data/curriculum.js` cross-checked against the pages'
   "next/previous" navigation claims; `tools/check.py` run (reports
   "checked 186 HTML files, 160 quizzes / QC clean"); `tools/run_code_examples.py` run over
   these five pages (reports "12 executed (12 passed, 0 failed), 6 skipped as non-runnable").

Note on FIX-01: `&lt;` inside KaTeX (e.g. `\(a&gt;0\)`, `\(2^2 = 4 &lt; 5 &lt; 8\)`) is correct
and was not treated as a defect anywhere in this batch.

Note on the Python runtime: `js/pyrunner.js` loads Pyodide v0.26.2 (CPython 3.12). The
local interpreter used for verification is CPython 3.14, whose `ZeroDivisionError` message
was unified to `division by zero`. `python.html` Solution 2 quotes
`ZeroDivisionError: float division by zero`, which is the correct message under CPython
≤ 3.13 and therefore under the Pyodide runner the page actually uses (confirmed against
the machine's Python 3.9.6, which prints `float division by zero`). **Not a defect.**

---

## Page 1 — `exponents-logs.html`

### Numbers recomputed (page value → my value)

**Prose, the definition of e (§ What the idea means)**
- `(1 + 1/1000)^1000 = 2.7169` → 2.7169239322 ✓
- `(1 + 1/10^6)^(10^6) = 2.7182805` → 2.71828046910, rounds to 2.7182805 ✓
- `2^10 = 1024` ✓; "double the exponent and you square the result" ✓ (`a^{2x} = (a^x)^2`)
- `log_2 8 = 3` ✓

**Worked example 1**
- `2^3·2^4/2^5 = 2^2 = 4` ✓ (exact: 128/32 = 4)
- `2^x = 32 ⇒ x = 5` ✓; one-to-one justification correct for `b>0, b≠1`

**Worked example 2**
- `5·3^{2x} = 45 ⇒ 3^{2x} = 9 = 3^2 ⇒ x = 1`; check `5·9 = 45` ✓
- `t = ln2/ln1.06 = 11.8957… ≈ 11.90` → 11.8956610459 ✓
- `1.06^{11.8957} = 2.0000` → 2.0000045396 ✓
- rule of 72: `72/6 = 12` ✓ (see finding B-fc-hubs-c-007 on the *characterisation* of the rule)

**Worked example 3**
- `y² − 5y + 4 = (y−1)(y−4)`; roots 1, 4; `2^x = 1 ⇒ x = 0`, `2^x = 4 ⇒ x = 2` ✓
- checks: `4^0 − 5·2^0 + 4 = 0` ✓, `4^2 − 5·2^2 + 4 = 16 − 20 + 4 = 0` ✓

**Worked example 4 — log returns**
- simple returns `+10%` and `(99−110)/110 = −10%` (exactly −0.1) ✓
- `1.10 × 0.90 = 0.99`, a 1% loss ✓
- `ln(1.10) = 0.09531` → 0.0953101798 ✓
- `ln(0.90) = −0.10536` → −0.1053605157 ✓
- sum `= −0.01005` → −0.0100503359 ✓
- `ln(0.99) = −0.01005` → −0.0100503359 ✓ (identical to machine precision)
- `ln(1.05) = 0.04879` → 0.0487901642 ✓

**Log scales / elasticity preview**
- `ln(1.03) = 0.02956` → 0.0295588022 ✓, "≈ 0.0296" ✓
- elasticity reading of `ln Q = 4 − 1.5 ln P` as `d ln Q / d ln P = −1.5` ✓

**Common trap** — `ln(1+1) = ln 2 = 0.693` vs `ln1 + ln1 = 0` ✓

**Complete solutions**
- S1: `(x³y²)²/(x⁴y) = x²y³`; numeric check at `x=2, y=3`: `5184/48 = 108` and `4·27 = 108` ✓
- S2: `2^{3x−1} = 2^4 ⇒ x = 5/3` ✓
- S3: `x² − 2x − 8 = 0 ⇒ x = 4 or −2`; domain `x>2` rejects −2 ✓
- S4: `3^{2x} = 3^{3(x−1)} ⇒ x = 3`; `9³ = 27² = 729` ✓
- S5: `ln3/ln1.04 = 28.0110… ≈ 28.01` → 28.0110227566 ✓; `1.04^{28.011} = 3.0000` → 2.99999732 ✓;
  the caveat "with annual compounding the balance first exceeds triple at the end of year 29"
  is exactly right: `1.04^28 = 2.99870 < 3 < 3.11865 = 1.04^29` ✓
- S6: `ln5/ln2 = 2.321928… ≈ 2.322` ✓; the bracket `4 < 5 < 8` sense-check is sound ✓
- S7: `y = 10^{0.3}·100^x`, `10^{0.3} = 1.99526… → 1.995` (4 s.f.) ✓

**EFDS bridge**
- `100(1.06)² = £112.36` ✓
- `100e^{0.1} = £110.52` → 110.5170918 ✓
- `e^{rs}e^{rt} = e^{r(s+t)}` ✓

### Quiz — 5 questions solved independently, 5/5 agreement

| Q | My answer (from the stem alone) | Stored | Agree |
|---|---|---|---|
| 1 | `2^x·4^x = 2^x·2^{2x} = 2^{3x} = 8^x` → index 0 | 0 | ✓ |
| 2 | `ln(a/b²) = ln a − 2 ln b` → index 0 | 0 | ✓ |
| 3 | `log₁₀500 = 2.6989700` → 2.699 | 2.699 (tol 0.002) | ✓ |
| 4 | `t = ln2/0.02 = 34.657359` → 34.66 | 34.66 (tol 0.02) | ✓ |
| 5 | `ln(126/120) = ln1.05 = 0.048790` → 0.0488, index 1 | 1 | ✓ |

Explanation cross-checks: Q1's `4·16 = 64 = 8²` ✓; Q4's alternative
`ln2/ln1.02 = 35.0027888 ≈ 35.00` ✓; Q5's "the log return is always slightly smaller than a
positive simple return" ✓ (`ln(1+x) < x` for `x > 0`). One distractor rationale is
numerically off by a unit in the last place — see B-fc-hubs-c-006.

### Verdict
Mathematically sound. Two low-severity findings (006, 007); nothing that would teach a wrong
method or a wrong concept.

---

## Page 2 — `descriptive-statistics.html`

### Numbers recomputed

**Simple example — café takings**
- sum `210+195+220+205+215+200+980 = 2225` ✓; `x̄ = 2225/7 = 317.857142…` → 317.86 ✓
- median (n=7, 4th sorted value) = 210 ✓
- `2225/7 − 220 = 97.857…` → "£97.86 above" and "no non-festival day came within £97 of it" ✓
  (the phrase "above *every* ordinary day" is a compression of "at least £97.86 above each",
  clarified by the very next clause — treated as style, not a defect)
- drop the festival day: `1245/6 = 207.50` ✓; mean falls by `317.857 − 207.50 = 110.36` → "£110" ✓;
  median moves 210 → 207.5, "barely moved" ✓
- `15 × 7 = 105`… (analogous total check for the mean) — here `317.857 × 7 = 2225` ✓

**Intermediate example — eight exam marks**
- sum 480, `x̄ = 60` ✓
- deviations `−6, 1, −12, 10, 5, −2, 13, −9`, sum 0 ✓ (recomputed each cell)
- squares `36, 1, 144, 100, 25, 4, 169, 81`, sum 560 ✓ (recomputed each cell)
- `s² = 560/7 = 80`, `s = √80 = 4√5 ≈ 8.94` → 8.9442719 ✓
- median `(58+61)/2 = 59.5`; `Q1 = 52.5`, `Q3 = 67.5`, IQR 15 ✓
- NumPy claim: `np.percentile([54,61,48,70,65,58,73,51], 25) = 53.25`,
  `…75) = 66.25`, IQR = 13.0 ✓ **executed against NumPy**

**Difficult example — correlation by hand**
- `x̄ = 3`, `ȳ = 4` ✓
- `d_x = −2,−1,0,1,2` (sum 0) ✓; `d_y = −2,−1,1,0,2` (sum 0) ✓
- `d_xd_y = 4,1,0,0,4` sum 9 ✓; `d_x² = 4,1,0,1,4` sum 10 ✓; `d_y² = 4,1,1,0,4` sum 10 ✓
- `s_xy = 9/4 = 2.25` ✓; `r = 9/√(10·10) = 0.9` ✓
- interpretation "portfolio 3 out-earned portfolio 4 despite its lower risk score" ✓
  (3: x=3,y=5; 4: x=4,y=4)
- **the products-row narration miscounts** — see B-fc-hubs-c-003

**Applied EFDS example — twelve months, two funds** (every figure recomputed)
- ΣE = 6.6, `ē = 0.55` ✓; ΣB = 4.6, `b̄ = 0.3833…` → "≈ 0.38" and "0.38ᐧ3" ✓
- sorted series both match the page's listings exactly ✓
- median E `(1.2+1.6)/2 = 1.4` ✓; median B `(0.4+0.6)/2 = 0.5` ✓
- `Σ(e−ē)² = 74.69` ✓ (exact); `s_E² = 74.69/11 = 6.79` ✓; `s_E = 2.60576` → 2.61 ✓
- `Σ(b−b̄)² = 2.776667` → "≈ 2.7767" ✓; `s_B² = 0.2524242` → "≈ 0.2524" ✓; `s_B = 0.502418` → 0.50 ✓
- "about five times further": `2.60576/0.502418 = 5.186` ✓
- quartiles E: `Q1 = −1.05`, `Q3 = 2.25`, IQR 3.30 ✓; B: `Q1 = 0.00`, `Q3 = 0.75`, IQR 0.75 ✓
- lower Tukey fence E `= −1.05 − 1.5(3.30) = −6.00` ✓, so −5.6 is inside ✓
- skewness `g₁ = m₃/m₂^{3/2} = −1.11856` → "≈ −1.12" ✓
- excess kurtosis `g₂ = m₄/m₂² − 3 = +0.524762` → "≈ +0.52" ✓
- crash month `(−5.6 − 0.55)² = 37.8225` ✓; `37.8225/74.69 = 50.639%` → "50.6%" ✓
- `Σ(e−ē)(b−b̄) = −11.72` ✓; covariance `−11.72/11 = −1.06545` → "≈ −1.065" ✓
- `√(74.69 × 2.7767) = 14.401` ✓ and `74.69 × 2.7767 = 207.389` ✓;
  `r = −11.72/14.401 = −0.81383` → "≈ −0.81" ✓
- `Π(1 + eᵢ/100) = 1.06402` → "1.0640" ✓, so 6.40% against `12 × 0.55 = 6.6%` ✓
- **pyrunner block executed verbatim**; output was
  `Equity: mean 0.55  median 1.40  sd 2.61  Q1 -1.05  Q3 2.25  IQR 3.30` /
  `Bond  : mean 0.38  median 0.50  sd 0.50  Q1 0.00  Q3 0.75  IQR 0.75` /
  `cov -1.065 %^2   r -0.814` / `12 x mean = 6.60%   compounded = 6.40%` — every figure
  agrees with the prose, and the median-halves indexing in the code (`lo[2], lo[3]`) matches
  the convention the definition box states ✓

**How summaries mislead**
1. salaries sum `= 467`, mean 46.7, median `(30+32)/2 = 31` ✓; nine of ten below the mean ✓
2. `y = x²` cross products `−4 + 1 + 0 − 1 + 4 = 0`, so `r = 0` ✓; Anscombe description accurate ✓
3. Simpson: `45/50 = 90%`, `60/150 = 40%`, `105/200 = 52.5%`; `130/150 = 86.67%`, `15/50 = 30%`,
   `145/200 = 72.5%` ✓; A wins both regimes, B wins overall by exactly 20 pp ✓; the mechanism
   (B loaded onto the high-base-rate regime) is correctly diagnosed ✓
4. `+50%/−50%`: mean 0%, `100 × 1.5 × 0.5 = 75` ✓; geometric `√0.75 − 1 = −13.397%` → "≈ −13.4%" ✓
5. drop the crash month: mean `0.55 → 1.10909` → "1.11" ✓, sd `2.61 → 1.82836` → "1.83" ✓

**Common mistake / diagnosis**
- `560/8 = 70` vs `560/7 = 80`, "12.5% too small" ✓ (`10/80 = 12.5%`)
- range `73 − 48 = 25` ✓; `√80 ≈ 8.94` ✓
- `numpy.std` defaults to `ddof=0`, `statistics.stdev` uses `n−1` ✓ (both verified)

**Complete solutions**
- S1: sum 105, mean 15, median 10, mode 8 ✓; excluding 45, `60/6 = 10` ✓; `15 × 7 = 105` ✓
- S2: sum 39, `x̄ = 6.5`; squares `6.25, 0.25, 0.25, 6.25, 2.25, 2.25` sum 17.5 ✓;
  `s² = 3.5`, `s = 1.8708` → 1.87 ✓; below the range of 5 ✓
- S3: median 21; `Q1 = 16`, `Q3 = 26`, IQR 10; fences 1 and 41; 45 flagged ✓
- S4: `x̄ = 4`, `ȳ = 8`; `d_xd_y = −6,0,1,−9` sum −14 ✓; `Σd_x² = 20`, `Σd_y² = 14` ✓;
  `r = −14/√280 = −0.83666` → "≈ −0.84" ✓; `√280 = 16.7332` → "16.733" ✓;
  "analyst 3 running against the trend" ✓ (analyst 2: 3 yr / 8 errors; analyst 3: 5 yr / 9 errors)
- S5: `ȳ = 2(2.5) − 0.1 = 4.9` ✓; `s_y = 2(1.2) = 2.4` ✓; correlation unchanged, with the correct
  reason (positive scaling cancels in the ratio; shift drops out of every deviation) ✓
- S6: mean 0% ✓; `1.1·0.9·1.1·0.9 = 0.9801`, `−1.99%` ✓; `0.9801^{1/4} = 0.99^{1/2} = 0.994987`,
  `g ≈ −0.50%` ✓; "a loss of 10% needs a gain of 11.1% to repair" ✓ (`1/0.9 = 1.1111`)

**EFDS bridge**
- `2.61 × √12 = 9.0266` → "≈ 9.0%" ✓
- `β̂ = s_xy/s_x²` ✓; CAPM beta = sample covariance ÷ sample variance ✓
- both year-2 lesson links resolve on disk ✓

### Quiz — 5 questions solved independently, 5/5 agreement

| Q | My answer | Stored | Agree |
|---|---|---|---|
| 1 | sorted 3,5,8,12 → `(5+8)/2 = 6.5` → index 0 | 0 | ✓ |
| 2 | mean 5, Σ(dev²) = 20, `s² = 20/3 = 6.67` → index 0 | 0 | ✓ |
| 3 | `1.20 × 0.90 = 1.08` → +8.0 | 8 (tol 0.1) | ✓ |
| 4 | "no *linear* association; nonlinear still possible" → index 0 | 0 | ✓ |
| 5 | sd triples, correlation unchanged → index 0 | 0 | ✓ |

Explanation cross-checks: Q1's mean `28/4 = 7` ✓; Q2's `√(20/3) = 2.582` → "2.58" ✓;
Q4's `y = x²` counter-example is exactly the one used in the misleading-summaries section ✓;
Q5's "the variance … is multiplied by 9" ✓.

### Verdict
Statistically and financially sound; every one of the ~70 numbers on the page reproduces.
Two findings (003, 004), both low severity: one interpretive miscount, one stale navigation claim.

---

## Page 3 — `integration.html`

This is a hub/reference page: a formula sheet plus two quizzes. No worked examples, no code.

### Formula sheet — all 19 rows checked against their standard statements
Definite-integral definition (with the correct "any sample point" and continuity note);
power rule with `n ≠ −1`; `∫dx/x = ln|x| + C` covering the `n = −1` gap; `∫e^{ax}dx = e^{ax}/a`
with `a ≠ 0`; sine/cosine with the sign warning; FTC part 1 including the chain-rule form
`f(u(x))u′(x)`; FTC part 2 with "F any antiderivative"; linearity; additivity and orientation
reversal; substitution with the limit-transformation note; parts; partial fractions including the
repeated-factor form and the divide-first condition; the p-test (`converges iff p > 1`, value
`1/(p−1)`, `ln x` at `p = 1`); `∫₀^∞ e^{−λx}dx = 1/λ` for `λ > 0`; density conditions;
`E[X]`, `E[g(X)]` with absolute convergence noted; `Var(X) = E[X²] − (E[X])²`;
consumer surplus `CS = ∫₀^{Q*}D(Q)dQ − p*Q*`; Monte Carlo estimator with `SE ≈ s/√n`.
**All correct, all conditions present.** (The FTC rows do not restate continuity of `f` in
their own condition cell, but the definition row above establishes it and this is the
conventional presentation for a foundation formula sheet — not raised as a finding.)

### Mid-module quiz — 6 questions solved independently, 6/6 agreement

| Q | My working | My answer | Stored | Agree |
|---|---|---|---|---|
| 1 | `Δx = 0.5`; right endpoints 0.5,1,1.5,2; `f` = 0.25,1,2.25,4; sum 7.5; `×0.5 = 3.75` | index 2 | 2 | ✓ |
| 2 | FTC-1 with `u = x²`: `cos(x²)·2x` | index 1 | 1 | ✓ |
| 3 | `F = x² − 2x^{3/2}`; `F(4) = 0`, `F(1) = −1`; difference 1 (quadrature: 1.0000000) | 1 | 1 | ✓ |
| 4 | `∫₀⁶(100−Q²)dQ = 528`; `p*Q* = 384`; `CS = 144` | index 0 | 0 | ✓ |
| 5 | `u = x²`: `½∫₀¹e^u du = ½(e−1) = 0.8591409` (quadrature: 0.8591409) | index 0 | 0 | ✓ |
| 6 | `u = x²+1`: `½ln5 = 0.8047190` (quadrature: 0.8047190) | 0.805 | 0.805 | ✓ |

Distractor rationales verified: left endpoints give `1.75` ✓; the exact area is `8/3 = 2.667` ✓;
dropping `Δx` gives `7.5` ✓; `600 − 384 = 216` ✓; `e/2` is the antiderivative `½e^{x²}` at the
upper limit only ✓; `ln5 = 1.6094` ✓.

### End-of-module quiz — 6 questions solved independently, 6/6 agreement

| Q | My working | My answer | Stored | Agree |
|---|---|---|---|---|
| 1 | parts, `v = ½e^{2x}`: `(x/2 − ¼)e^{2x} + C`; differentiated back numerically at x=1.3 (17.502859 vs `xe^{2x}` = 17.502859) | index 0 | 0 | ✓ |
| 2 | `[x ln x − x]₁^e = 0 − (−1) = 1` (quadrature: 1.0000000) | 1 | 1 | ✓ |
| 3 | `[ln(x+1) − ln(x+2)]₀¹ = ln(4/3) = 0.2876821` (quadrature: 0.2876821) | index 0 | 0 | ✓ |
| 4 | `∫₁^R x^{−p} = (R^{1−p}−1)/(1−p)`; converges iff `p > 1` | index 0 | 0 | ✓ |
| 5 | `P(X>1) = e^{−2} = 0.1353353` | 0.1353 | 0.1353 | ✓ |
| 6 | error `∝ 1/√n`; halving needs `4n` | index 1 | 1 | ✓ |

Distractor rationales verified: `xe^{2x} − ½e^{2x}` corresponds to `v = e^{2x}` ✓;
`ln(2/3)` is what you get if the lower limit is forgotten ✓; `p = 1` gives `ln R → ∞`
so `p ≥ 1` is wrong ✓; doubling `n` divides the error by `√2 ≈ 1.41` ✓;
"each extra decimal digit costs 100× the draws" ✓ (10× error reduction ⇒ 100× n).

### Verdict
The mathematics is exact throughout — 12/12 quiz questions independently confirmed, 19/19
formula-sheet rows correct with their hypotheses. Two navigational/consistency findings
(005, 008), neither mathematical.

---

## Page 4 — `statistical-inference.html`

### Formula sheet — checked line by line
`E[X̄] = μ`, `Var(X̄) = σ²/n`, `SE = σ/√n` estimated by `s/√n` ✓ (i.i.d. stated);
weak LLN ✓; CLT with "any population with finite variance" ✓;
`Bias = E[θ̂] − θ`, `MSE = Var + Bias²` ✓; `E[Σ(Xᵢ−X̄)²] = (n−1)σ²` ✓;
MLEs — Bernoulli `p̂ = x̄`, Poisson `λ̂ = x̄`, Exponential `λ̂ = 1/x̄`,
Normal `μ̂ = x̄`, `σ̂² = (1/n)Σ(xᵢ−x̄)²` ✓ (all four re-derived);
invariance `g(θ̂)` ✓; asymptotic `θ̂ ≈ N(θ, 1/(nI(θ)))` with per-observation
`I(θ) = −E[∂²ℓ₁/∂θ²]` and `SE = 1/√(nI(θ̂))` ✓ — the per-observation convention is
internally consistent with the `n` in the denominator;
the three CIs ✓; sample size `n ≥ (z_{α/2}σ/E)²` ✓;
z, t and proportion test statistics ✓ with the correct note that `p₀` (not `p̂`) enters the
null standard error;
one-sided power `1 − Φ(z_α − δ√n/σ)` ✓ and `n ≥ ((z_α+z_β)σ/δ)²` ✓;
`PPV = π(1−β)/[π(1−β) + (1−π)α]` ✓; `P(≥1 of m null tests significant) = 1 − (1−α)^m` ✓.

Critical values recomputed with `scipy.stats.norm.ppf`:
`z_{0.05} = 1.6448536` → 1.6449 ✓; `z_{0.025} = 1.9599640` → 1.9600 ✓;
`z_{0.005} = 2.5758293` → 2.5758 ✓.

### The end-to-end worked example (n = 40, x̄ = 34.6, s = 6.4, μ₀ = 32)
- `√40 = 6.3245553` → "6.3246" ✓
- `SE = 6.4/√40 = 1.0119289` → "1.0119 (4 d.p.)" ✓
- `t_{0.025,39} = 2.0226909` (scipy) → "2.0227 (4 d.p.)" ✓
- "about 3% wider" → `2.0226909/1.9599640 = 1.0320`, i.e. 3.2% ✓
- margin `2.0227 × 1.0119 = 2.0468193` → "2.0468" ✓
- CI `(32.5531807, 36.6468193)` → "(32.55, 36.65)" ✓
- `t = 2.6/1.0119289 = 2.5693506` → "2.5694 (4 d.p.)" ✓
- two-sided p-value from `t₃₉` = 0.014127277 → "0.0141 (4 d.p.)" ✓, and `0.0141 < 0.05` ✓
- shortfall interval `(0.5531807, 4.6468193)` → "0.55 and 4.65" ✓, and the follow-on remark
  about "a shortfall of half a minute" matches the lower endpoint ✓
- sample size: `(1.9599640 × 6.4/1.0)² = (12.5438)² = 157.352` → "157.35, so n = 158" ✓
  (with the rounded `z = 1.9600` it is 157.352 as well) ✓
- "nearly four times the current sample" → `158/40 = 3.95` ✓
- the duality remark (two-sided test ⇔ interval excluding μ₀) is correct, and the caveat about
  the independence assumption is well placed ✓

### Common-mistakes box
- PPV arithmetic: `0.1×0.8 / (0.1×0.8 + 0.9×0.05) = 0.08/0.125 = 0.64` → "only 64% likely" ✓
- "a p-value is `P(data at least this extreme | H₀)`, never `P(H₀ | data)`" ✓
- "a test can produce evidence against H₀ but never for it" ✓ — correct framing, and the
  remedy offered (report the interval) is the right one
- the `σ` vs `σ/√n` standardisation trap ✓

### Quiz — 5 questions solved independently, 5/5 agreement

| Q | My answer | Stored | Agree |
|---|---|---|---|
| 1 | "how X̄ would vary across all samples of size n" → index 0 | 0 | ✓ |
| 2 | `18/√81 = 18/9 = 2` | 2 (tol 0.01) | ✓ |
| 3 | `(n−1)σ²/n = 19×10/20 = 9.5` | 9.5 (tol 0.01) | ✓ |
| 4 | coverage is a property of the procedure → index 0 | 0 | ✓ |
| 5 | `80/(80+45) = 0.64` → index 0 | 0 | ✓ |

Explanation cross-checks: Q2's `18/81 = 0.2222` and "overstates precision ninefold" ✓;
Q3's "short of σ² by exactly σ²/n = 0.5" ✓; Q4's "roughly six times wider" ✓
(`6.4/1.0119 = 6.32`, and the exact prediction-interval factor `√(1+1/40) = 1.0124` leaves the
ratio at 6.24 — "roughly six" is right); Q5's `40/85 = 0.470588` ✓.

### Verdict
**Clean.** Every number on this page reproduces to the stated precision, every formula carries
its hypotheses, the frequentist interpretation is stated correctly in all four places it appears,
and the quiz keys and explanations agree with the stems. **No findings.**

---

## Page 5 — `python.html`

### Code executed
`tools/run_code_examples.py` over this page plus my own verbatim re-execution of every
`<pre><code>` block and every `pyrunner` textarea. **12 blocks executed, 12 passed, 6 skipped
as deliberately non-runnable (fragments and the two-bug debugging exercise).**

| Block | Expected output on the page | Real stdout | Match |
|---|---|---|---|
| Simple example | `<class 'int'> <class 'float'>` / `Start:   £2500` / `After 10 years at 4%: £3700.61` | identical | ✓ |
| Intermediate example | `months: 8, negative: 3` / `worst month: -5.2%` / `growth factor: 0.9949` / `overall return: -0.51%` | identical | ✓ |
| Difficult example | `steady: mean 0.0100, sd 0.0013, 6 of 6 months positive` / `lively: mean 0.0200, sd 0.0645, 3 of 6 months positive` | identical | ✓ |
| Drawdown | `final price: 103.0` / `highest peak: 108.0` / `maximum drawdown: 11.1%` | identical | ✓ |
| Small task | `year 1: £1030.00` … `year 5: £1159.27` | identical | ✓ |
| Medium task | `{'AAPL': 3, 'MSFT': 2, 'VOD': 1}` + three lines | identical | ✓ |
| Challenge task | `portfolio value: £4868.25` / `AAPL: 51.9%` / `MSFT: 43.7%` / `VOD: 4.4%` | identical | ✓ |
| Debug — traceback | `TypeError: can only concatenate str (not "float") to str` | identical | ✓ |
| Debug — stage 1 | `Final pot: £3600.15` | identical | ✓ |
| Debug — corrected | `Final pot: £3972.15` | identical | ✓ |
| Solutions 1, 2, 3, 4, 5, 6 | `[1, 4, 1]/9/[3, 4, 5]`; `15.0%/-7.0%`; `12 2.0122`; `{'AAPL': 210.5, 'MSFT': 425.25}`; `100.4/100.4`; `[1, 2, 3] [1, 2]` | identical | ✓ |

### Numeric and narrative claims recomputed
- `2500 × 1.04^10 = 3700.6058` → £3700.61 ✓
- 8% variant: `2500 × 1.08^10 = 5397.3125` → "£5,397.31" ✓, and "not double the 4% outcome"
  ✓ (double would be £7,401.22). **But the excess over the start is £2,897.31, not "more than
  £2,900"** — B-fc-hubs-c-001.
- intermediate example trace: `1.0 × 1.021 = 1.021` ✓, `1.021 × 0.966 = 0.986286` ✓;
  raw growth 0.99487129 → `0.9949` ✓ and `−0.51%` ✓; "five of eight months were positive" ✓
- difficult example: `steady` mean 0.01, population sd 0.00129099 → `0.0013` ✓;
  `lively` mean 0.02, population sd 0.06454972 → `0.0645` ✓; "twice the mean return" ✓;
  "fifty times the standard deviation" → ratio **exactly 50.000** ✓
- drawdown: `(108 − 96)/108 = 0.111111` → 11.1% ✓; ends at 103, "up 3% overall" ✓;
  the "move the 96 to the end" experiment **executed**: still 11.1% ✓; monotone-rising series
  gives 0.0% ✓
- small task: `1030.00 × 1.03 = 1060.90` ✓; `range(1,6)` yields 1–5 ✓
- challenge task: `12 × 210.50 = 2526.00`, `5 × 425.25 = 2126.25`, `300 × 0.72 = 216.00`,
  total `4868.25` ✓; `2526.00/4868.25 = 0.518872` → 51.9% ✓; weights sum to 1 ✓;
  adding `"BARC": 50` **executed** — prints the warning and leaves the total at £4,868.25 ✓
- debugging task: the buggy loop really does produce 3600.15
  (1200.05 → 2400.10 → 3600.15), and the "15 pence after three years" diagnosis of
  `total * 1 + rate` is exactly right ✓; the corrected hand trace
  `1260.00 → 2583.00 → 3972.15` ✓; closed form `1200(1.05³+1.05²+1.05) = 3972.15` ✓.
  **The informal derivation of the target is wrong as written** — B-fc-hubs-c-002.
- Solution 2: `12/80 = 0.15` ✓, `−3.5/50 = −0.07` ✓; `ZeroDivisionError` message correct for
  the Pyodide runtime (see the runtime note above) ✓
- Solution 3: `1.06^11 = 1.8982986` → "1.8983" ✓; `1.06^12 = 2.0121965` → "2.0122" ✓;
  rule-of-72 cross-check `72/6 = 12` ✓
- Solution 4: `210.50` really does display as `210.5` ✓ — the prediction detail is right
- Solution 5: `IndexError: list index out of range` ✓, both fixes print `100.4` ✓
- Solution 6: aliasing/copy semantics ✓

### Language claims checked
`int` arbitrary precision ✓; `float` 64-bit with the `0.1+0.2` caveat ✓; `str` immutable ✓;
`/` always float, `10/4 = 2.5`, `10//4 = 2` ✓; `3 * "ab"` repeats ✓; `"£" + 5` raises ✓;
`range(a,b)` excludes `b` ✓; slices `xs[i:j]` take `i…j−1` ✓; `xs[-1]` last ✓;
`d[k]` raises `KeyError`, `d.get(k, default)` does not ✓; function locals ✓;
implicit `None` return ✓; traceback read bottom-up ✓; `y = x` aliases, `.copy()`/`list(x)`
copy ✓; `a is b` identity test ✓. All verified by execution where executable.

### Quiz — 5 questions solved independently, 5/5 agreement

| Q | My answer (predicted before running) | Verified by running | Stored | Agree |
|---|---|---|---|---|
| 1 | `len(x)` is 4 → index 1 | prints `4` | 1 | ✓ |
| 2 | `2.5 2` → index 0 | prints `2.5 2` | 0 | ✓ |
| 3 | `1+2+3+4 = 10` | prints `10` | 10 | ✓ |
| 4 | `.get("GOOG", 0)` → `0` → index 0 | prints `0` | 0 | ✓ |
| 5 | `"ab" * 2 = "abab"` → index 0 | prints `abab` | 0 | ✓ |

Distractor rationales all correct, including Q5's contrast between legal `str * int` repetition
and illegal `str + int` concatenation.

### Navigation claim checked
"This is the final module of the foundation companion sequence" — confirmed against
`data/curriculum.js`, where `fc-python` is the last of the 18 foundation-companion modules ✓.

### Verdict
Every executable output on the page is genuine. Two prose findings (001, 002), both arithmetic
narration around otherwise-correct code and closed forms.

---

## Findings

### B-fc-hubs-c-001 — `python.html` line 138 — the 8% comparison overstates the gain
**Severity: medium. Classification: confirmed-defect.**

Page text: "the true value at 8% is £5,397.31, **more than £2,900 above** the £2,500 start yet
*not* double the 4% outcome of £3,700.61."

Recomputed: `2500 × 1.08**10 = 5397.312493…`, so the gain over the £2,500 start is
`5397.3125 − 2500 = 2897.3125`, i.e. **£2,897.31 — which is £2.69 *below* £2,900, not above it.**
(The £5,397.31 figure itself and the "not double £3,700.61" claim are both correct;
double would be £7,401.22.)

Proposed fix (one string, in the `<p><strong>Try it live.</strong>` paragraph):
`more than £2,900 above the £2,500 start` → `nearly £2,900 above the £2,500 start`.
`fixIsObvious: false` — "nearly", "almost", or "£2,897 above" are all defensible and the
choice is editorial.

### B-fc-hubs-c-002 — `python.html` line 315 — the debugging task's target derivation does not reach its own answer
**Severity: medium. Classification: confirmed-defect.**

Page text: "£1,200 deposited at the start of each year, growing at 5%: after three years the
pot should hold \(((1200 \times 1.05) + 1200) \times 1.05\) **grown one more year**, i.e.
\(1200 \times 1.05^3 + 1200 \times 1.05^2 + 1200 \times 1.05 = 3972.15\)."

Recomputed: `((1200 × 1.05) + 1200) × 1.05 = 2583.00`, and "grown one more year" gives
`2583.00 × 1.05 = 2712.15` — **not 3972.15**. The displayed intermediate expression only
accounts for two of the three deposits; the third `+ 1200` is missing before the final growth
step. The closed form quoted immediately afterwards *is* correct
(`1200(1.05³ + 1.05² + 1.05) = 3972.15`, confirmed), as is the hand trace in the solution
(`1260.00 → 2583.00 → 3972.15`). So the defect is confined to the narrated derivation — but it
is exactly the number the learner is told to hold in mind before debugging, and a learner who
follows the narration literally computes £2,712.15 and then "confirms" a bug that is not there.

Proposed fix: `\(((1200 \times 1.05) + 1200) \times 1.05\) grown one more year, i.e.` →
`\((((1200 \times 1.05) + 1200) \times 1.05 + 1200) \times 1.05\), i.e.`
`fixIsObvious: false` — the sentence can also be repaired by deleting the intermediate
expression entirely and keeping only the closed form; that is an editorial call.

### B-fc-hubs-c-003 — `descriptive-statistics.html` line 152 — products row miscounted, and "months" for "portfolios"
**Severity: low. Classification: confirmed-defect.**

Page text: "Reading the products row: portfolios 1 and 2 sit below both means …, portfolio 5
sits above both … — **four of five months** of evidence point the same way, and no pair pulls
strongly against."

Recomputed products row: `d_x d_y = 4, 1, 0, 0, 4`, summing to 9 — which is exactly what the
page's own table states. Only **three** of the five portfolios contribute
a positive product; portfolios 3 and 4 contribute **zero** (portfolio 3 has `d_x = 0`,
portfolio 4 has `d_y = 0`), so they supply no directional evidence at all. "Four of five" is
therefore wrong on the count, and the dataset is five *portfolios*, not months — the word
"months" is imported from the neighbouring fund example.

Proposed fix: `— four of five months of evidence point the same way, and no pair pulls strongly
against.` → `— three of the five portfolios point the same way and the remaining two are
neutral (each sits exactly on one of the two means), with nothing pulling against.`
`fixIsObvious: false` — requires rewording, and the replacement changes what the sentence
asserts about the evidence.

### B-fc-hubs-c-004 — `descriptive-statistics.html` line 376 — stale "not yet published" claim about the Python module
**Severity: low. Classification: confirmed-defect.**

Page text: "The next module in the foundation sequence is Python foundations, **which is not
yet published**, so continue via the foundation companion hub."

`content/foundation-companion/python.html` exists (524 lines, four published lessons, badge
"Content: reviewed"), and `data/curriculum.js` places `fc-python` immediately after
`fc-descriptive-statistics`. Both `statistical-inference.html` and the hub link to it directly.
The claim is stale and sends the reader on a detour past a page that is ready for them.

Proposed fix: `The next module in the foundation sequence is Python foundations, which is not
yet published, so continue via the <a href="../../foundation.html">foundation companion hub</a>.`
→ `The next module in the foundation sequence is <a href="python.html">Python foundations</a>.`
`fixIsObvious: false` — the replacement rewrites a sentence and drops a link to the hub; worth
a second opinion on how much of the original sentence to keep.

### B-fc-hubs-c-005 — `integration.html` line 37 — "nine lessons" contradicts the ten listed
**Severity: low. Classification: confirmed-defect.**

The module overview says "It runs the full journey in **nine lessons**", but the
"Lessons in recommended order" list has **ten** entries (Lesson 10, "Unbounded integrands and
failing expectations", added in the depth upgrade and described in the `muted` paragraph at
line 70), and the assessment section refers to a "cumulative module test … samples **all ten
lessons**". The overview sentence was not updated with the rest of the page.

Proposed fix: `It runs the full journey in nine lessons:` → `It runs the full journey in ten
lessons:`. `fixIsObvious: false` — the sentence that follows narrates an arc that ends at
Monte Carlo (Lesson 9), so a careful fix either extends the arc description to mention the
Type II / failing-expectations material or rephrases as "in nine core lessons plus a depth
extension". That is a content judgement.

### B-fc-hubs-c-006 — `exponents-logs.html` lines 280 and 283 — distractor labelled `e^{0.05}−1` is off by one in the last place
**Severity: low. Classification: confirmed-defect.**

The quiz offers the distractor `\(0.0512\)` and explains: "0.0512 is \(e^{0.05}-1\), the
conversion run in the wrong direction." Recomputed: `exp(0.05) − 1 = 0.0512710964`, which to
the four decimal places used by every other option in the question is **0.0513**, not 0.0512.
The correct key (0.0488) and its reasoning are unaffected; the defect is that the stated
identity between the distractor value and `e^{0.05}−1` is false at the question's own precision,
so a learner who checks it finds a mismatch.

Proposed fix (two coordinated edits): in `choices`, `"\\(0.0512\\)"` → `"\\(0.0513\\)"`; in
`explain`, `0.0512 is \\(e^{0.05}-1\\)` → `0.0513 is \\(e^{0.05}-1\\)`.
`fixIsObvious: false` — the alternative repair (leave the choice at 0.0512 and reword the
explanation to say "close to `e^{0.05}−1`") is equally defensible, and changing a stored choice
string is not a purely typographical act.

### B-fc-hubs-c-007 — `exponents-logs.html` line 139 — the rule of 72 is not the first-order approximation
**Severity: low. Classification: optional-improvement.**

Page text: "(The "rule of 72" estimate, \(72/6 = 12\) years, agrees closely — **that rule is a
first-order approximation of exactly this calculation**.)"

The first-order approximation of `ln 2 / ln(1+r)` is `ln 2 / r = 0.6931/r`, i.e. a "rule of
69.3". The number 72 is a deliberate upward adjustment chosen because it has many divisors and
because it happens to fit better at the mid-single-digit rates people actually use (at `r = 6%`
the exact answer is 11.896 years, the rule of 72 gives 12.00 and the rule of 69.3 gives 11.55).
Calling 72 "a first-order approximation" tells the learner something that is not quite true, and
this page is the one place in the platform that explains where the rule comes from.

Proposed fix: `— that rule is a first-order approximation of exactly this calculation.)` →
`— the first-order approximation is \(\ln 2/r \approx 0.693/r\), a "rule of 69.3"; 72 is the
conventional round-up, chosen because it divides easily and happens to track the exact answer
more closely at the mid-single-digit rates in common use.)`
`fixIsObvious: false` — this rewrites a conceptual claim.

### B-fc-hubs-c-008 — `integration.html` lines 69 and 115 — quiz timing advice disagrees with the quiz's own coverage
**Severity: low. Classification: optional-improvement.**

Line 69: "Take the mid-module quiz **after Lesson 5**". Line 115: the mid-module quiz "**Covers
Lessons 1–4**: Riemann sums, the Fundamental Theorem, definite integrals, consumer surplus and
substitution" — and the end-of-module quiz then covers Lessons 5–9. The two statements are not
contradictory in coverage (nothing is skipped or duplicated), but the advice sends the learner
past a lesson the quiz does not test, which is the wrong feedback point.

Proposed fix: `Take the mid-module quiz after Lesson 5, and the end-of-module quiz after Lesson 9.`
→ `Take the mid-module quiz after Lesson 4, and the end-of-module quiz after Lesson 9.`
`fixIsObvious: false` — the alternative is to widen the mid-module quiz's stated coverage to
Lessons 1–5, which is also reasonable; either way this is a curriculum-sequencing decision.

---

## Things checked and deliberately *not* raised

- `&lt;` and `&gt;` inside KaTeX on all five pages — correct per FIX-01, not defects.
- British spellings (`summarise`, `optimisation`, `annualised`) — house style.
- `ZeroDivisionError: float division by zero` in `python.html` Solution 2 — correct for the
  Pyodide 0.26.2 / CPython 3.12 runtime the page actually uses; only CPython ≥ 3.14 differs.
- Rounded-then-elided decimals (`11.8957…`, `34.6574…`) alongside truncated-then-elided ones
  (`28.0110…`, `2.321928…`) on `exponents-logs.html` — a presentation inconsistency of one
  digit, with no effect on any stated answer.
- "The mean of £317.86 is £97.86 above every single ordinary day" on
  `descriptive-statistics.html` — literally it is *at least* £97.86 above each ordinary day; the
  next clause states the intended claim precisely.
- `integration.html`'s FTC rows not restating continuity of `f` in their own condition cell —
  established by the definition row above and conventional for a formula sheet at this level.
- `integration.html`'s topic checklist having nine entries for ten lessons — it tracks
  curriculum *topics*, not lessons, and `tools/check.py` confirms the slugs match
  `data/curriculum.js` exactly.
- Null entries in distractor slots of `patterns` arrays — `js/quiz.js` line 124 handles them
  gracefully (`q.patterns[given] || null`), so no mistake pattern is simply logged.
- Study-hour badges (≈ 3 / 5 / 22 / 10 / 8 hours) — estimates, not verifiable claims.

## Tooling status

- `tools/check.py`: **QC clean** — 186 HTML files, 160 quizzes, all internal links resolve.
- `tools/run_code_examples.py` over the five pages: **12 executed, 12 passed, 0 failed,
  6 skipped as non-runnable.**
- Own structural pass over all 5 quiz JSON blocks (32 questions): every `answer` in range,
  every `patterns` array the same length as its `choices`, `patterns[answer] === null`
  everywhere, every mistake-pattern id resolvable in `data/mistake-patterns.js`, every numeric
  question carrying a `tolerance`. **No tooling defects.**
