# Stage B — independent answer-key re-solve: Year 1, Probability & Statistics

**Scope:** all embedded quizzes on `content/year-1/probability-and-statistics/` — 6 pages,
one `<script type="application/json">` quiz block each, 5 questions each = **30 questions**.

**Method.** For each question the stem, `choices`, units and stated rounding were extracted into a
stems-only file with `answer`, `explain` and `patterns` stripped. Every question was solved from the
stem alone (numerics with `python3` / `statistics.NormalDist`, plus Monte-Carlo where the stem's claim
is a simulation result). Only afterwards was the stored key read and compared. Lesson prose was
consulted only *after* an independent answer existed, and only to adjudicate one disagreement about an
`explain` text. **Read-only throughout — no file was modified and `tools/build.py` was not run.**

Grading semantics confirmed from `js/quiz.js:112-124`: numeric grading is **absolute**
(`Math.abs(val - q.answer) <= tol`), MC grading is exact index match; numeric questions carry a
singular `pattern`, MC questions a `patterns` array — matching the schema documented at `js/quiz.js:20-23`.

**Result: 30/30 answer keys agree. 0 answer-key disagreements. 1 defect found (in an `explain` text).**

---

## lesson-01-random-variables-discrete.html
Quiz id `y1-probability-and-statistics-l01-check`

| # | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | mc | `[0]` — a function Ω → ℝ | `0` | **agree** |
| 2 | numeric | Var(3·I_A + 1·I_B) = 9(0.08)(0.92) + 1(0.15)(0.85) = 0.6624 + 0.1275 = **0.7899** (£m)² | `0.7899` | **agree** |
| 3 | numeric | Poisson λ=2.5: 1 − P(X≤3) = 1 − 0.757576 = **0.242424** | `0.2424` | **agree** |
| 4 | mc | `[0]` — mean is Σpᵢ regardless; common factor inflates variance/tail | `0` | **agree** |
| 5 | numeric | Geometric(0.2), Var = (1−p)/p² = 20, sd = **4.472136** | `4.4721` | **agree** |

Notes.
- Q4 distractor `[3]` correctly rejected: for fixed mean, heterogeneity *lowers* variance
  (Σpᵢ(1−pᵢ) = np̄ − Σpᵢ² ≤ np̄(1−p̄) by Cauchy–Schwarz). The `explain` states this correctly.
- Tolerances safe. Q2 tol 0.0005 excludes the count-variance trap 0.2011 (named in `explain`);
  Q3 tol 0.002 excludes the off-by-one trap 0.108822 (verified: 1 − P(X≤4) = 0.108822 exactly as stated);
  Q5 tol 0.005 excludes the mean 5 and the variance 20.
- `patterns`: Q1/Q4 length 4, `null` at index 0, ids `notation-misread` / `conditions-ignored` all resolve.

## lesson-02-continuous-distributions-normal.html
Quiz id `y1-probability-and-statistics-l02-check`

| # | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | mc | `[0]` — density is probability per unit x; area = 10×0.1 = 1 | `0` | **agree** |
| 2 | numeric | k = 1/2 from ∫₀²kt dt = 2k = 1; E[T] = ∫₀² t²/2 dt = 8/6 = **1.333333** | `1.3333` | **agree** |
| 3 | numeric | 0.6 + 3.8·z₀.₀₁ = 0.6 + 3.8(−2.3263479) = **−8.240122** % | `-8.2401` | **agree** |
| 4 | mc | `[0]` — memorylessness, e^(−0.8) = 0.449329 | `0` | **agree** |
| 5 | numeric | E[S₁] = 100·exp(0.06 + 0.20²/2) = 100e^0.08 = **108.328707** | `108.3287` | **agree** |

Notes.
- Q3 tol 0.02 admits a table-rounded z = −2.33 (gives −8.254, off by 0.014) — same *method*, so this is
  benign. It excludes the sign-flip trap +9.4401 and the 1.96 trap −6.848.
- Q5 tol 0.05 excludes the median trap 100e^0.06 = 106.183655 (named in `explain`).
- Q2 tol 0.005 excludes the median √2 = 1.414214 (distance 0.081), which `explain` explicitly flags as a
  different number. Verified: CDF = t²/4 = 0.5 ⇒ t = √2.
- Q4 `explain` cross-check: uniform(0,5) has the same mean 2.5 and gives (5−4)/(5−2) = 1/3 = 0.333333 ✓.
- `patterns`: Q1/Q4 length 4, `null` at index 0, all ids resolve.

## lesson-03-joint-conditional-total-expectation.html
Quiz id `y1-probability-and-statistics-l03-check`

| # | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | mc | `[0]` — Cov = 0 but dependent (E[X]=0, E[X³]=0; P(0,0)=1/3 ≠ 1/9) | `0` | **agree** |
| 2 | numeric | Var = 0.36(400) + 0.16(144) + 2(0.6)(0.4)(72) = 201.6; sd = **14.198591** % | `14.1986` | **agree** |
| 3 | mc | `[0]` — 15.0 + 0.15(0.85)(3)² = 15.0 + 1.1475 = 16.1475 | `0` | **agree** |
| 4 | numeric | 0.20(5.5) + 0.50(4.0) + 0.30(2.166667) = 1.1 + 2.0 + 0.65 = **3.75** | `3.75` | **agree** |
| 5 | mc | `[0]` — within-group average + between-group variation | `0` | **agree** |

Notes.
- Q3 independently re-derived: E[Var] = 0.85(9)+0.15(49) = 15.0; Var(E) = 0.85(0.45)² + 0.15(−2.55)²
  = 1.1475, identical to the q(1−q)(u−v)² form used in the keyed choice.
- Q2 tol 0.02 excludes 16.8 (ρ=1 weighted average), 12.9244 (ρ=0) and 13.576 (dropped factor of 2 —
  `explain` quotes 13.6, correct to 1 dp).
- Q4 tol 0.01 excludes the unweighted average 3.888889 named in `explain` ✓.
- `patterns`: Q1/Q3/Q5 length 4, `null` at index 0, all ids resolve.

## lesson-04-sampling-lln-clt.html
Quiz id `y1-probability-and-statistics-l04-check`

| # | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | mc | `[0]` — kills the pairwise covariances | `0` | **agree** |
| 2 | numeric | (σ²/n)/k² = (2025/2500)/1.44 = 0.81/1.44 = **0.5625** | `0.5625` | **agree** |
| 3 | mc | `[0]` — VIF (1+φ)/(1−φ) = 9, SE ×3, coverage 2Φ(1.96/3)−1 = 0.4865 ≈ 49% | `0` | **agree** |
| 4 | numeric | T = (1.96/0.5)² = 3.92² = 15.3664 → **15.37** | `15.37` | **agree** |
| 5 | mc | `[0]` — LLN holds, CLT fails; α = 1.5 ⇒ rate n^−(1−1/α) = n^(−1/3) | `0` | **agree** |

Notes.
- Q2 `explain` CLT cross-check verified: SE = 45/50 = 0.9, z = 1.3333, 2(1−Φ) = 0.18242 ("0.1824" ✓),
  and 0.5625/0.1824 = 3.08 ("loose by about a factor of 3" ✓).
- Q3 coverage independently computed as 0.48646; `explain` quotes a simulated 0.486 ✓.
- Q4 `explain` side-values verified: (1.96/1.0)² = 3.8416 ✓, (1.96/0.3)² = 42.6844 ✓. Tol 0.05 excludes
  the √T trap 3.92.
- Q5 `explain` verified: 64^(1/3) = 4.00, 64^(1/2) = 8.00 ✓.
- The `&lt;` inside the Q1 KaTeX (`2\sum_{i&lt;j}`) is correct per FIX-01 — not reported.
- `patterns`: Q1/Q3/Q5 length 4, `null` at index 0, all ids resolve.

## lesson-05-estimation-mle.html
Quiz id `y1-probability-and-statistics-l05-check`

| # | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | numeric | MSE = Var + Bias² = 5 + 4 = **9** | `9` | **agree** |
| 2 | mc | `[0]` — bias −σ²/n, consistent, smaller MSE than s² | `0` | **agree** |
| 3 | numeric | p̂ = 0.035; SE = √(0.035·0.965/2400) = **0.0037514** → 0.00375 | `0.00375` | **agree** |
| 4 | mc | `[0]` — MoM unbiased, larger MSE, ~20% impossible estimates at n=5 | `0` | **agree** |
| 5 | numeric | 1.96/√(2n) ≤ 0.10 ⇒ n ≥ 192.08 ⇒ smallest whole number **193** | `193` | **agree** |

Notes.
- Q2 independently verified: MSE(MLE)/MSE(s²) = [(2n−1)/n²]/[2/(n−1)] < 1 for all n ≥ 1, since
  (2n−1)(n−1) = 2n²−3n+1 < 2n². The `explain` figures 0.500 / 0.360 / 0.333 σ⁴ at n = 5 check out
  (2/4, 9/25, 2/6), as do the simulated 7.95 / 5.74 / 5.33 at σ² = 4 (σ⁴ = 16).
- Q4 independently verified by simulation: MoM MSE = 1/(3n) = 0.0667θ² vs MLE 2/((n+1)(n+2)) = 0.0476θ²
  at n = 5, so MoM is indeed the larger; and P(2x̄ < max) at n = 5 came out **0.2004 ± 0.0006** over
  4×10⁶ samples, consistent with the choice's "about 20%". (`explain` quotes 0.2019 from its own
  200k-sample run — ≈1.7 SE from the true value, i.e. ordinary Monte-Carlo noise, not a defect.)
- Q3 tolerance checked against the classic trap: √(p̂/n) = 0.0038188 is 6.9×10⁻⁵ from the key, outside
  the 5×10⁻⁵ tolerance, so the wrong method is correctly rejected. Exact 0.0037514 is inside ✓.
- Q5 tol 0.5 (absolute) accepts only [192.5, 193.5], correctly rejecting a rounded-down 192 and the
  raw 192.08 — the stem does say "smallest whole number". Traps 385 and 50 named in `explain` verified.
- `patterns`: Q2/Q4 length 4, `null` at index 0, all ids resolve.

## lesson-06-correlation-to-regression.html
Quiz id `y1-probability-and-statistics-l06-check`

| # | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | numeric | S_xx = 80, S_xy = 100, β̂₁ = 100/80 = **1.25** | `1.25` | **agree** (but see B-q-y1-probstat-001) |
| 2 | mc | `[0]` — both normal equations, Σeᵢ = 0 and Σxᵢeᵢ = 0 | `0` | **agree** |
| 3 | numeric | t = (1.199179 − 1)/0.088595 = 0.199179/0.088595 = **2.2481969** | `2.2482` | **agree** |
| 4 | mc | `[0]` — OVB β₂δ = 1.5×0.8 = 1.20, does not shrink with n | `0` | **agree** |
| 5 | mc | `[0]` — R² = r², fraction of variation, not evidence of correctness | `0` | **agree** |

Notes.
- Q3 `explain` cross-checked independently: two-sided p against t₈ = **0.054721** ("0.0547" ✓);
  t₀.₉₇₅,₈ = 2.3060041 ✓; interval 1.199179 ± 2.306004(0.088595) = (0.994877, 1.403481)
  → "(0.9949, 1.4035)" ✓. Tol 0.002 excludes the β̂₁/se trap 13.5355.
- Q1 tol 0.005 excludes the uncorrected-sums trap 580/280 = 2.0714 and the reciprocal 0.8.
- Q5 distractor `[3]` correctly rejected: R² is scale-invariant in y.
- `patterns`: Q2/Q4/Q5 length 4, `null` at index 0, all ids resolve.

---

# Findings

## B-q-y1-probstat-001 — `explain` misidentifies the distractor 0.8 as the reverse regression slope
**Severity:** low · **Classification:** confirmed-defect · **Fix is obvious:** yes

**File:** `content/year-1/probability-and-statistics/lesson-06-correlation-to-regression.html`
**Location:** line 541, quiz `y1-probability-and-statistics-l06-check`, question 1, `explain` field.
The keyed answer (1.25) is **correct** — this is a defect in the feedback text only.

**Offending text (final clause):**
> "…answering 0.8 inverts the ratio and computes the regression of \\(x\\) on \\(y\\) instead."

**Why it is wrong.** 0.8 = S_xx/S_xy = 80/100 is the *reciprocal* of the y-on-x slope, which is not the
x-on-y slope. The regression of x on y has slope S_xy/S_yy. The lesson's own worked exercise at
line 469/480 uses this exact dataset and supplies Σy² = 1400, giving S_yy = 1400 − 96²/8 = 248, so:

| Quantity | Value |
|---|---|
| slope of y on x = S_xy/S_xx | 100/80 = **1.25** |
| reciprocal S_xx/S_xy (the distractor) | 80/100 = **0.8** |
| **true slope of x on y = S_xy/S_yy** | 100/248 = **0.403226** |

The `explain` therefore names a value that is off by a factor of ~2 from the quantity it claims to compute.

**It also contradicts the same lesson's prose.** Line 150 states: "the product of the two slopes is
\\(r^{2}\\leq1\\)". Checking both readings:
- true: 1.25 × 0.403226 = **0.504032** = r², matching r² = 0.504032 computed at line 482 ✓
- as claimed in `explain`: 1.25 × 0.8 = **1.0**, which would imply r = ±1, i.e. a perfect fit — but this
  sample has r = 0.709952. Contradiction.

So the sentence teaches the exact misconception (reverse regression = reciprocal slope) that the lesson
prose at line 150 was written to dispel, and it does so in the immediate-feedback path that a student
sees on getting the question wrong (`js/quiz.js:130`).

**Proposed fix (text only — no key, tolerance or pattern change):** replace the final clause with
something on the lines of: "…answering 0.8 inverts the ratio to \\(S_{xx}/S_{xy}\\); note this is *not*
the regression of \\(x\\) on \\(y\\), whose slope is \\(S_{xy}/S_{yy}=100/248=0.403226\\) — the product of
the two genuine slopes is \\(r^{2}=0.504032\\), not 1."

---

# Items checked and found clean (no findings raised)

- **Answer keys:** 30/30 agree with an independent from-scratch solve. No disagreements.
- **`explain` ↔ key ↔ stem consistency:** 29/30 clean. Every numeric side-value quoted inside an
  `explain` (traps, comparison figures, simulation results, critical values, p-values, intervals) was
  independently recomputed and matched. The single exception is B-q-y1-probstat-001.
- **Tolerances:** all 15 numeric questions were tested against the trap value(s) their own `explain`
  names, plus the obvious method errors. No tolerance admits a wrong *method*. The two tightest cases
  were checked explicitly: l05 Q3 (√(p̂/n) trap sits 6.9×10⁻⁵ away against a 5×10⁻⁵ tolerance — correctly
  excluded) and l02 Q3 (a table-rounded z = −2.33 is admitted, but that is the same method, not a
  different one).
- **Rounding:** every stem that states a rounding has a stored key at that precision
  (l04 Q2 4dp, l04 Q4 2dp, l05 Q3 5dp, l05 Q5 whole number, l06 Q3 4dp).
- **`patterns` arrays:** all 15 MC questions have `patterns` of length 4 = `len(choices)`, `null` at the
  keyed index and non-null at every other index. All 15 numeric questions use the singular `pattern`
  field per the `js/quiz.js:20-23` schema. **Every pattern id in scope resolves** in
  `data/mistake-patterns.js` (ids used: `algebra-slip`, `causal-misinterpretation`,
  `compounding-convention`, `conditions-ignored`, `notation-misread`, `probability-misinterpretation`,
  `sign-error`, `units-scaling`, `wrong-limits`).
- **Coverage:** each page carries exactly one `application/json` block; no quiz content was missed.
- `&lt;` inside KaTeX (e.g. l04 Q1 `2\sum_{i&lt;j}`) treated as correct per FIX-01.
