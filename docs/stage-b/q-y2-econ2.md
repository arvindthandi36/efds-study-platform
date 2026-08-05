# Stage B answer-key re-solve — batch `q-y2-econ2`

**Scope:** the five embedded quizzes on the Econometrics 2 lesson pages under
`content/year-2/econometrics-2/` — 25 questions in total (5 per page).
Prose mathematics on these pages was checked in phase A6; this pass re-solves the
quiz **answer keys** independently.

**Date:** 5 August 2026
**Mode:** read-only. No file under `content/` was edited; `tools/build.py` was not run.

## Method

Each page carries exactly one `<script type="application/json">` quiz block
(`grep -c` confirms one per page; the surrounding container is
`<div class="quiz" data-module="y2-econometrics-2">`, graded by `js/quiz.js`).

The five blocks were extracted to a scratchpad and split into two files each:
a **stems-only** copy with `answer`, `explain` and `patterns` stripped, and the
full copy. Every question was solved from the stems-only copy — with `python3`
(`math`, `numpy`, `scipy.stats`, `scipy.optimize`) for anything quantitative —
before the full copy was opened. Lesson prose was consulted only afterwards, and
only to confirm that `explain` text quoting the page's simulations quotes it correctly.

Grading semantics used when judging tolerances: `js/quiz.js:117-118` applies an
**absolute** tolerance, `Math.abs(val - q.answer) <= tol`.

| Page | Questions | Solved independently | Key disagreements |
|---|---|---|---|
| `lesson-01-time-series-foundations.html` | 5 | 5 | 0 |
| `lesson-02-ar-ma-arma-box-jenkins.html` | 5 | 5 | 0 |
| `lesson-03-inference-under-dependence.html` | 5 | 5 | 0 |
| `lesson-04-unit-roots-spurious-cointegration.html` | 5 | 5 | 0 |
| `lesson-05-forecasting-evaluation.html` | 5 | 5 | 0 |
| **Total** | **25** | **25** | **0** |

**Result: every stored answer key is correct.** Two low-severity defects were found
in `explain` prose (recorded as B-q-y2-econ2-001 and -002); neither changes a key.
No tolerance admits a trap value, and every `patterns` array is structurally valid.

---

## 1. `lesson-01-time-series-foundations.html` — `y2-econometrics-2-l01-check`

| # | Question | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | `ρ̂₁` from `Σ(yₜ−ȳ)²=48`, `Σ(yₜ−ȳ)(yₜ₋₁−ȳ)=30`, T=12 | `30/48 = 0.625` | `0.625` | agree |
| 2 | Weakly stationary but NOT ergodic for the mean | `yₜ = a + εₜ`, `a` drawn once → index **1** | `1` | agree |
| 3 | ACF of returns inside band, ACF of squares 0.30 | white noise but not independent → index **1** | `1` | agree |
| 4 | `Var(y₃₀ − y₁₂)`, driftless RW, `σ²=2.5` | `18 × 2.5 = 45` | `45` | agree |
| 5 | `Ω` with `γ₀=9`, `ρ_k = 0.8^k` | `9·(1.8/0.2) = 81` | `81` | agree |

Working notes.
Q1: the divisor `T` cancels between `γ̂₁` and `γ̂₀`; `30/12 = 2.5`, `48/12 = 4`, ratio `0.625`.
Q4: `y₃₀ − y₁₂ = Σ_{s=13}^{30} ε_s`, exactly `30 − 12 = 18` uncorrelated shocks.
Q5: `Ω = γ₀[1 + 2Σ_{k≥1}0.8^k] = 9[1 + 2(4)] = 81`; cross-checked by direct
summation to k=2000 (`81.00000000000003`).

Tolerances. Q1 `0.005` — the classic `T−k` slip gives `(30/11)/4 = 0.681818`,
`0.0568` away, correctly excluded. Q4 `0.01` — the traps `75` (30 shocks) and
`6.708` (standard deviation) are far outside. Q5 `0.05` — the traps `45`
(dropping the factor 2) and `99` (summing from `k=0`) are far outside.

Patterns. Q2 and Q3 each have `patterns` of length 4 matching `choices`, `null`
at the keyed index 1, and the ids `conditions-ignored`, `notation-misread`,
`probability-misinterpretation` all resolve in `data/mistake-patterns.js`.
Q1/Q4/Q5 are numeric and carry the singular `pattern` (`algebra-slip`,
`units-scaling`, `algebra-slip`), all resolving.

Explanations. All five `explain` blocks compute the keyed quantity. One caveat is
recorded as **B-q-y2-econ2-002** (Q2's explain fixes `σ²_ε = 1`, which the stem
never states).

---

## 2. `lesson-02-ar-ma-arma-box-jenkins.html` — `y2-econometrics-2-l02-check`

| # | Question | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | `ρ₁` of MA(1) with `θ=0.8` | `0.8/1.64 = 0.487805 → 0.4878` | `0.4878` | agree |
| 2 | Correlogram identification | MA(2) → index **1** | `1` | agree |
| 3 | Yule–Walker `φ̂₂` from `ρ̂₁=0.6, ρ̂₂=0.5` | `(0.5−0.36)/(1−0.36) = 0.21875` | `0.21875` | agree |
| 4 | Which of two observationally equivalent MA(1)s is reported | the invertible `θ=0.5` → index **1** | `1` | agree |
| 5 | AIC/BIC selection, n=200 | AIC → AR(2), BIC → AR(1) → index **1** | `1` | agree |

Working notes.
Q2: ACF `0.53, 0.21, 0.01, 0.00` against a `±0.03` band cuts off after lag 2;
PACF `0.53, −0.09, −0.10, +0.09` is outside the band at every lag shown, i.e. it
tails off. That is the MA(2) signature. I additionally confirmed the item is
internally coherent: the Durbin–Levinson transform of the stated ACF gives a
PACF of `0.53, −0.0986, −0.0843, +0.0698`, within sampling noise of the stated
one, and `fsolve` finds an invertible MA(2) (`θ₁ = 0.5828`, `θ₂ = 0.3003`,
both MA roots of modulus 1.825) reproducing `ρ₁ = 0.53`, `ρ₂ = 0.21` exactly.
Q5, recomputed from the stem's own formulas:
`200 ln 1.02 = 3.960525`; AIC(1) `= 9.960525`, AIC(2) `= 0 + 8 = 8.000000`;
`ln 200 = 5.298317`; BIC(1) `= 19.855478`, BIC(2) `= 21.193269`. Every figure
printed inside choice 1 is right to the digits shown.

Tolerances. Q1 `0.001` — traps `0.8` (confusing `θ` with `ρ₁`) and
`θ/(1+θ) = 0.4444` are `0.31` and `0.043` away. Q3 `0.002` — the companion
`φ̂₁ = 0.46875` and the bare numerator `0.14` are far outside.

Patterns. Q2, Q4, Q5 each length 4, `null` at index 1, ids
`notation-misread` / `conditions-ignored` / `probability-misinterpretation` all resolve.
Q1, Q3 numeric with `pattern: algebra-slip`.

Explanations. Q1, Q3, Q4, Q5 are consistent with stem and key (Q3's aside
`φ̂₁ = 0.3/0.64 = 0.46875` and `φ̂₁+φ̂₂ = 0.6875` both check out; Q5's
`ln n > 2` for `n > e² ≈ 7.4` is right). Q2's explain contains a demonstrable
mischaracterisation of the stem's own numbers — **B-q-y2-econ2-001**.

---

## 3. `lesson-03-inference-under-dependence.html` — `y2-econometrics-2-l03-check`

| # | Question | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | Consequence of autocorrelated errors | consistent `β̂`; SE wrong only if the regressor is serially correlated too → index **2** | `2` | agree |
| 2 | Newey–West SE, `L=2` | `√(16/625) = 0.16` | `0.16` | agree |
| 3 | SE understatement factor, `φ_x=0.8`, `φ_u=0.75` | `√(1.6/0.4) = √4 = 2` | `2.0` | agree |
| 4 | DW = 2.02 with a lagged dependent variable | uninformative; use Breusch–Godfrey → index **3** | `3` | agree |
| 5 | 12,000 households in 12 regions | cluster on region, but `G=12` → `t_{G−1}` + wild bootstrap → index **1** | `1` | agree |

Working notes.
Q2: Bartlett weights at `L=2` are `w₁ = 1 − 1/3 = 2/3`, `w₂ = 1 − 2/3 = 1/3`;
`Ŝ = 8 + 2[(2/3)(5) + (1/3)(2)] = 8 + 8 = 16`; the sandwich divides by
`(Σx̃²)² = 625`, so `Var = 0.0256` and `se = 0.16`.
Q3: with `x` and `u` both AR(1), the long-run variance of the score is
`σ²_x σ²_u (1+φ_xφ_u)/(1−φ_xφ_u)`, so the **variance** ratio is
`1.6/0.4 = 4` and the **standard error** ratio is `2`. The stem asks for the
standard-error factor, so `2` is right and `4` is the trap.
Q1: the inflation factor `1 + 2Σ_j ρ^x_j ρ^u_j` is a sum of products, hence
exactly 1 whenever either correlogram is zero at all non-zero lags — which is
what choice 2 asserts.

Tolerances. Q2 `0.005` — every wrong-method value is outside: no Bartlett
weights `√(22/625) = 0.187617` (`0.0276` away); dropping the factor 2
`√(12/625) = 0.138564`; `w_j = 1 − j/L` `√(13/625) = 0.144222` (`0.0158` away,
the nearest of them); dividing by `Σx̃²` instead of its square `0.8`.
Q3 `0.02` — the trap `4` is 2.0 away.

Patterns. Q1, Q4, Q5 each length 4, `null` at the keyed index (2, 3, 1
respectively), all ids resolve. Q2/Q3 numeric with `algebra-slip` /
`notation-misread`.

Explanations. All five agree with their keys, and every simulation figure quoted
in an `explain` matches the page prose it is drawn from: `5.03%` (line 130),
`52.14%` / `54.02%` (lines 304–305), `50.32%` / `51.75%` (line 363),
Moulton `1 + 0.5×19 = 10.5` predicting `54.5%` and clustering reaching `6.1%` at
`G=100` versus `11.6%` at `G=10` (lines 578–589). The theoretical factors quoted
in the prose are also reproduced by Q1's formula: `1 + 2(0.81/0.19) = 9.53` and
`1 + 2(0.9025/0.0975) = 19.51`.

---

## 4. `lesson-04-unit-roots-spurious-cointegration.html` — `y2-econometrics-2-l04-check`

| # | Question | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | DF statistic from `ρ̂=−0.045`, `se=0.021` | `−2.142857 → −2.1429` | `−2.1429` | agree |
| 2 | Why the DF limit is non-standard | integrated regressor, `Σy²_{t−1} ~ T²`, Brownian functional → index **0** | `0` | agree |
| 3 | Half-life at `α̂_y = −0.12` per month | `ln0.5 / ln0.88 = 5.422271 → 5.4223` | `5.4223` | agree |
| 4 | ADF on residual `−3.10` vs EG 5% `−3.34` | use EG; `−3.10 > −3.34`, no cointegration → index **0** | `0` | agree |
| 5 | ADF `−1.67` (c) vs `−8.78` (c+t) | detrend, do not difference → index **0** | `0` | agree |

Working notes.
Q3: the equilibrium error decays at `1 + α̂_y = 0.88` per month, so
`0.88^h = 0.5` and `h = ln0.5/ln0.88 = 5.42227098`, which rounds to `5.4223` at
the four decimal places the stem asks for.
Q5: differencing a trend-stationary `y_t = a + bt + u_t` gives
`Δy_t = b + (1−L)u_t`, whose MA polynomial has a root of exactly 1 — the
non-invertibility the correct choice names.

Tolerances. Q1 `0.005` — no competing method produces anything nearby.
Q3 `0.01` — the continuous-time approximation `ln2/0.12 = 5.776227` is `0.354`
away, the mean-lag answer `1/0.12 = 8.333` and the `ln0.5/ln0.12 = 0.3269` slip
much further. Both are correctly graded wrong.

Patterns. Q2, Q4, Q5 each length 4 with `null` at index 0; ids
`conditions-ignored`, `notation-misread`, `causal-misinterpretation` all resolve.
Q1/Q3 numeric with `conditions-ignored` / `algebra-slip`.

Explanations. Consistent throughout. Q1's aside `φ̂ = 1 + ρ̂ = 0.955` is right,
and the point that `−2.1429` rejects against `−1.96` but not against the DF
value `−2.86` is exactly the trap the item is built around. Q2's
`E[Σ y²_{t−1}] = σ²T(T−1)/2` is the correct order-`T²` statement.

---

## 5. `lesson-05-forecasting-evaluation.html` — `y2-econometrics-2-l05-check`

| # | Question | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | `Var(e_{T+3})`, AR(1) `φ=0.5`, `σ²=9` | `9(1+0.25+0.0625) = 11.8125` | `11.8125` | agree |
| 2 | Why the conditional mean is MSE-optimal | variance decomposition, cross term vanishes → index **0** | `0` | agree |
| 3 | DM statistic, `d̄=−0.35`, `s_d=1.40`, `H=64` | `−0.35/(1.40/8) = −2.0` | `−2.0` | agree |
| 4 | Which full-sample step is a genuine look-ahead | AIC lag selection on the whole sample → index **0** | `0` | agree |
| 5 | Rising in-sample `R²`, U-shaped out-of-sample RMSE | `R²` ranks flexibility, not forecast value → index **0** | `0` | agree |

Working notes.
Q1: `e_{T+3} = ε_{T+3} + φε_{T+2} + φ²ε_{T+1}`, so the variance is
`σ²(1+φ²+φ⁴) = 11.8125`; equivalently `σ²(1−φ⁶)/(1−φ²) = 9(0.984375)/0.75`.
Q3: at h=1 the loss differences are serially uncorrelated, so
`se(d̄) = 1.40/√64 = 0.175` and `DM = −2.0`.
Q4: the discriminating qualifier is "of a **linear** AR model" — full-sample
standardisation is an affine rescaling under which OLS with an intercept is
equivariant, so it does not alter the forecasts, whereas order selection that
has seen the evaluation window does.

Tolerances. Q1 `0.01` — the nearest wrong-method value is `9(1+φ²+φ⁴+φ⁶) =
11.953125`, `0.1406` away; `σ²(1+φ+φ²) = 15.75`, `h·σ² = 27` and the one-step
`9` are far outside. Q3 `0.01` — `d̄/s_d = −0.25` and `d̄/(s_d/H) = −16` are far
outside, and the Harvey–Leybourne–Newbold-corrected `−1.984313` is `0.0157`
away, i.e. correctly graded wrong given the stem's explicit "before any
small-sample correction".

Patterns. Q2, Q4, Q5 each length 4 with `null` at index 0; ids
`notation-misread`, `conditions-ignored`, `data-leakage`,
`probability-misinterpretation` all resolve.
Q1/Q3 numeric with `algebra-slip`.

Explanations. All five agree with their keys and their arithmetic checks out:
`γ₀ = 9/0.75 = 12` with `11.8125/12 = 98.4375%` (Q1); lognormal median `1.0000`
versus mean `e^{0.5} = 1.648721` (Q2); HLN factor `√(63/64) = 0.992157` giving
`−1.984313` against `t_{0.975,63} = 1.998341`, which is indeed a verdict that
flips (Q3).

---

## Structural validation (all 25 questions)

A script checked, for every question: `patterns` present iff `type == "mc"`;
`len(patterns) == len(choices)`; `patterns[answer] is None`; no `null` at any
non-keyed index; every non-null id present in `data/mistake-patterns.js`; and
for numerics, a singular `pattern` that resolves. **All 25 pass with no
exceptions.** The 14 valid ids were parsed straight out of
`data/mistake-patterns.js`.

---

## Findings

### B-q-y2-econ2-001 — low — `explain` mischaracterises the stem's own PACF

**File:** `content/year-2/econometrics-2/lesson-02-ar-ma-arma-box-jenkins.html`
(quiz block from line 657, question index 1)

The stem gives a PACF of `+0.53, −0.09, −0.10, +0.09`. The explanation says:

> an invertible MA(1) is an AR(∞) with weights `−(−θ)^j`, so the partial
> autocorrelations decay with alternating signs, exactly the `−0.09, −0.10, +0.09`
> pattern shown

Two things are wrong with that sentence, and both are checkable against the stem.
(i) `−0.09, −0.10, +0.09` does not alternate in sign (two consecutive negatives)
and does not decay in magnitude from lag 2 to lag 3 (`0.10 > 0.09`).
(ii) The identified model is an **MA(2)**, and the MA(1) formula being invoked,
`φ_kk = −(−θ)^k(1−θ²)/(1−θ^{2(k+1)})`, gives the strictly alternating sequence
`+, −, +, −` for `θ > 0` — which is precisely *not* the pattern shown. The stem's
numbers are in fact right for an MA(2): Durbin–Levinson applied to the stem's ACF
`0.53, 0.21, 0.01, 0.00` returns `0.53, −0.0986, −0.0843, +0.0698`, matching the
stated PACF to sampling noise, and the generating MA(2) is `θ₁ = 0.5828`,
`θ₂ = 0.3003` (both roots of modulus 1.825, so invertible). So the item and its
key are sound; only the justifying sentence is wrong.

**Effect:** a student who checks the claim against the numbers in front of them
finds it false, and the "alternating signs" rule they take away is an MA(1) rule
being applied to an MA(2).

**Proposed fix:** replace the clause with an MA(2)-correct statement, e.g. "its
PACF does not cut off but decays, here to `−0.09, −0.10, +0.09` — small,
sign-varying values that trail off rather than stopping", and if the MA(1)
`−(−θ)^j` illustration is kept, mark it explicitly as the q=1 special case rather
than as a description of the numbers shown.

### B-q-y2-econ2-002 — low — `explain` uses a shock variance the stem does not give

**File:** `content/year-2/econometrics-2/lesson-01-time-series-foundations.html`
(quiz block from line 573, question index 1)

The stem describes `y_t = a + ε_t` with `a ~ N(0,1)` drawn once and "`ε_t` is
independent white noise" — no variance is stated for `ε_t`. The explanation then
asserts `Var(y_t) = 1 + 1 = 2` and "`ρ_k = 0.5` at every lag". Both numbers hold
only under the unstated `σ²_ε = 1`; in general `Var(y_t) = 1 + σ²_ε` and
`ρ_k = 1/(1+σ²_ε)`.

**Effect:** the keyed answer is unaffected — weak stationarity and the failure of
ergodicity hold for any `σ²_ε` — but a student who carries `σ²_ε` through, as the
stem invites, gets different numbers from the explanation and cannot tell which
of the two is in error.

**Proposed fix:** either state `σ²_ε = 1` in the stem, or write the explanation
in terms of `σ²_ε` (`Var(y_t) = 1 + σ²_ε`, `γ_k = 1` for `k ≥ 1`,
`ρ_k = 1/(1+σ²_ε)`, constant in `k`), which makes the non-decay point more
sharply anyway.

---

## Not findings

Recorded so a later pass does not re-litigate them.

- `&lt;` inside KaTeX in lesson 04 question index 3 (`\(-3.10&gt;-3.34\)`) is the
  platform-wide correct encoding per FIX-01.
- Lesson 03 question index 0, choice 2, carries the qualifier "but only if the
  REGRESSOR is also serially correlated". This is right, not an overstatement:
  the inflation factor `1 + 2Σ_j ρ^x_j ρ^u_j` is identically 1 when the regressor
  correlogram vanishes, and the page's own simulation confirms it (5.03% rejection
  at `φ_x = 0`, `φ_u = 0.9`).
- Lesson 05 question index 2's tolerance of `0.01` excludes the HLN-corrected
  `−1.9843`. That is correct behaviour, not a defect, because the stem says
  "before any small-sample correction"; the `explain` supplies the corrected value
  separately.
- Lesson 04 question index 2's `explain` calls `1/0.12 = 8.33` "the mean lag of a
  geometric decay". The mean lag of a decay with retention 0.88 is `0.88/0.12 =
  7.33` and `8.33` is the expected total duration; the sentence is loose but it
  labels a trap value rather than making a claim the student must use, and the
  key is unaffected.
