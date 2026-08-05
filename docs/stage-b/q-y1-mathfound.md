# Stage B — independent answer-key re-solve: Year 1, Mathematical Foundations

**Scope:** all embedded quizzes on `content/year-1/mathematical-foundations/` — 6 pages,
one `<script type="application/json">` quiz block each, 5 questions each = **30 questions**.

**Method.** Each quiz block was extracted to JSON and printed **stems + `choices` + `tolerance` only**,
with `answer`, `explain` and `patterns` suppressed. Every question was solved from the stem alone
(`python3`, `numpy`, `sympy` for the quantitative ones). Only afterwards were the stored `answer`,
`explain` and `patterns` read and compared. Lesson prose was consulted only *after* an independent
answer existed, and only to adjudicate the one `explain` finding below.
**Read-only throughout — no file was modified and `tools/build.py` was not run.**

Grading semantics re-confirmed from `js/quiz.js:113-124`: numeric grading is **absolute**
(`var tol = (q.tolerance == null ? 1e-6 : q.tolerance); ok = ... Math.abs(val - q.answer) <= tol`),
MC grading is exact index match. Numeric questions carry a singular `pattern`, MC questions a
`patterns` array indexed by choice.

**Result: 30/30 answer keys agree. 0 answer-key disagreements. 3 findings, all in
`tolerance` / `explain` rather than in a key.**

---

## lesson-01-logic-sets-proof.html
Quiz id `y1-mathematical-foundations-l01-check`

| # | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | mc | `[2]` — ¬(∀x P) ≡ ∃x ¬P, and ¬(f(x) > 0) is f(x) ≤ 0, keeping the boundary | `2` | **agree** |
| 2 | mc | `[1]` — converse error; X ~ U{−1,0,1}, Y = X²: E[X]=0, E[XY]=E[X³]=0 ⇒ Cov=0, yet Y = g(X) | `1` | **agree** |
| 3 | numeric | Euler's polynomial: prime for n = 0…39; n = 40 gives 1681 = 41² ⇒ **40** | `40` | **agree** |
| 4 | mc | `[3]` — contrapositive ¬Q ⇒ ¬P is the only equivalent form | `3` | **agree** |
| 5 | mc | `[1]` — set equality *is* mutual inclusion, two element-chasing halves | `1` | **agree** |

Notes.
- Q3 verified by brute-force primality search over n = 0,1,2,…: first failure at n = 40.
  `explain`'s side remark checks out: 41² + 41 + 41 = 1763 = 41 × 43 ✓.
- Q3 tol 0.001 on an integer answer; the near-miss values 39 and 41 are excluded.
- Q1 `explain` is internally consistent: exactly two choices (`[0]`, `[3]`) keep the universal
  quantifier, and exactly one (`[1]`) "ends in f(x) < 0" — matches the choice array as written.
- `&gt;` / `&lt;` inside KaTeX throughout is correct per FIX-01.
- `patterns`: all four arrays length 4, `null` at the keyed index only, ids
  `notation-misread` / `conditions-ignored` both resolve in `data/mistake-patterns.js`.

## lesson-02-number-systems-reals.html
Quiz id `y1-mathematical-foundations-l02-check`

| # | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | mc | `[2]` — sup S = 1 unattained (no max); n = 1 gives 0, which is both inf and min | `2` | **agree** |
| 2 | mc | `[3]` — the contradiction is 2 \| p and 2 \| q, which only bites against "reduced" | `3` | **agree** |
| 3 | numeric | 3 − 2/n > 2.99 ⇔ 2/n < 0.01 ⇔ n > 200 ⇒ **201** (n = 200 gives exactly 2.99) | `201` | **agree** |
| 4 | mc | `[1]` — completeness separates ℝ from ℚ; {x ∈ ℚ : x > 0, x² < 2} has no sup in ℚ | `1` | **agree** |
| 5 | numeric | −3 ≤ 2x−5 ≤ 3 ⇒ 1 ≤ x ≤ 4, length **3** | `3` | **agree** |

Notes.
- Q1: ℕ must exclude 0 here (1 − 1/0 undefined), so the set has least element 0 at n = 1 — the key's
  asymmetric reading (sup not attained, inf attained) is the correct one.
- Q3 tol 0.001 correctly excludes the boundary trap 200, which `pattern: inequality-direction`
  and the `explain` both name.
- Q5 tol 0.001 excludes 4 (the right endpoint) and 1 (the left endpoint) — i.e. answering an endpoint
  instead of the length is graded wrong, as it should be.
- Q4 `explain`'s construction check: r = 1.4 ⇒ (2r+2)/(r+2) = 1.411765 > 1.4 with square 1.99307 < 2 ✓.
- `patterns`: Q1/Q2/Q4 length 4, `null` at keyed index only, all ids resolve.

## lesson-03-sequences-series-taylor.html
Quiz id `y1-mathematical-foundations-l03-check`

| # | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | numeric | 5/(n+2) < 0.01 ⇔ n > 498 ⇒ **499** (n = 498 gives exactly 0.01, failing strictness) | `499` | **agree** |
| 2 | mc | `[3]` — converse of the divergence test is false; harmonic series is the witness | `3` | **agree** |
| 3 | numeric | Growing perpetuity C/(r−g) = 250/(0.06 − 0.025) = 250/0.035 = **7142.857143** | `7142.857143` | **agree** |
| 4 | mc | `[2]` — ξ is an unknown point in (a, x); bound the remainder by sup\|f⁽ⁿ⁺¹⁾\| | `2` | **agree** |
| 5 | numeric | P₂(0.10) = 0.10 − 0.005 = **0.095** (exact ln 1.1 = 0.09531018) | `0.095` | **agree** |

Notes.
- Q1 `explain`'s floating-point aside verified exactly: `(3*498+1)/500 - 3` evaluates to
  `-0.009999999999999787`, so a naive numerical `< 0.01` search does wrongly accept 498.
- **Q3 tolerance is too tight — see finding `B-q-y1-mathfound-002`.** The key value is fine.
- Q3 traps are safely excluded: C/r = 4166.67 and the D₁-instead-of-D₀ reading 250(1.025)/0.035 =
  7321.43 are both far outside; so is the g/r swap −7142.86.
- Q5 tol 0.0005 excludes the first-order answer 0.100 (named in `explain`) and the sign-slip 0.105.
  The exact ln 1.1 = 0.09531 does fall inside, but it rounds to 0.095 at the stem's stated 3 d.p., so
  this admits a *better* answer, not a wrong method — benign.
- Q4 `explain` re-derivation checks: f‴(x) = 2/(1+x)³ ⇒ R₂ = r³/(3(1+ξ)³) < r³/3 = 0.000333 at r = 0.1,
  against actual error 0.000310 ✓.
- `patterns`: Q2/Q4 length 4, `null` at keyed index only; singular `pattern` on Q1/Q3/Q5
  (`notation-misread`, `compounding-convention`, `compounding-convention`) all resolve.

## lesson-04-matrices-elimination-rank.html
Quiz id `y1-mathematical-foundations-l04-check`

| # | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | mc | `[0]` — the row asserts 0 = 3; rank[A\|b] > rank A, so b ∉ col(A): no solution | `0` | **agree** |
| 2 | numeric | R₂ = 2R₁; R₃ independent of R₁ ⇒ rank **2** (confirmed `np.linalg.matrix_rank` = 2) | `2` | **agree** |
| 3 | numeric | Rank–nullity on **columns**: 9 − 6 = **3** (40 rows irrelevant) | `3` | **agree** |
| 4 | mc | `[0]` — col₃ = col₂/1000, so rank 2, XᵀX singular, coefficients unidentified, fits unique | `0` | **agree** |
| 5 | mc | `[0]` — row rank = column rank, via A = CR | `0` | **agree** |

Notes.
- Q2 tol 0.001 excludes both traps named in `explain` (3 = matrix size, 1 = missing R₃'s independence).
- Q3 tol 0.001 excludes 34 (row count) and 6 (the rank itself).
- Q4 `explain`'s rank–nullity step is right: 3 columns − rank 2 ⇒ dim ker(X) = 1 ✓.
- `patterns`: Q1/Q4/Q5 length 4, `null` at index 0 only, ids `conditions-ignored`,
  `notation-misread`, `algebra-slip` all resolve.

## lesson-05-eigenvalues-quadratic-forms.html
Quiz id `y1-mathematical-foundations-l05-check`

| # | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | numeric | λ² − 7λ + 6 = 0 ⇒ λ ∈ {1, 6}; larger = **6** (tr = 7 ✓, det = 6 ✓) | `6` | **agree** |
| 2 | mc | `[0]` — D₁ < 0, D₂ > 0 alternates ⇒ negative definite | `0` | **agree** |
| 3 | numeric | wᵀΣw = (Σ all entries)/9 = 0.3825/9 = **0.0425** | `0.0425` | **agree** |
| 4 | mc | `[0]` — πP = π is a **left** eigenvector for λ = 1, normalised to sum 1 | `0` | **agree** |
| 5 | mc | `[0]` — λ = −0.8 < 0 ⇒ some w has wᵀCw < 0; not a valid correlation matrix | `0` | **agree** |

Notes.
- Q3 arithmetic re-derived two ways: diagonal 0.1925 + 2(0.095) = 0.3825, ÷9 = 0.0425; and
  `w @ S @ w` = 0.0425. Σ is genuinely PSD (eigenvalues 0.02578, 0.03000, 0.13672), so the stem is
  internally consistent. tol 0.0002 excludes the diagonal-only average 0.064167 named in `explain`.
- Q1 tol 0.001 excludes the trace 7 and the diagonal product 10.
- Q5 `explain` determinant check: 1.9 × 1.9 × (−0.8) = −2.888 ≠ 0, so "not singular" is right ✓.
  Trace 3.0 is consistent with a 3 × 3 correlation matrix, so the stem is well posed.
- **Q2 `explain` over-specifies the eigenvalues — see finding `B-q-y1-mathfound-003`.**
  The keyed answer is correct.
- `patterns`: Q2/Q4/Q5 length 4, `null` at index 0 only; singular `pattern` on Q1/Q3
  (`sign-error`, `units-scaling`) resolve.

## lesson-06-probability-modelling.html
Quiz id `y1-mathematical-foundations-l06-check`

| # | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | numeric | P(+) = 0.9(0.02) + 0.15(0.98) = 0.165; P(D\|+) = 0.018/0.165 = 6/55 = **0.109091 → 0.1091** | `0.1091` | **agree** |
| 2 | mc | `[0]` — disjoint with positive probability ⇒ P(A\|B) = 0 ≠ P(A) ⇒ dependent | `0` | **agree** |
| 3 | numeric | R′ = 2r − 4r² = 2r(1 − 2r); r = ½ has R″ = −2 < 0 and R(½) = 5/12 > R(0) = 1/3 ⇒ **0.5** | `0.5` | **agree** |
| 4 | mc | `[0]` — replication price 7.84; real-world p never enters | `0` | **agree** |
| 5 | mc | `[0]` — optimise the cost the bank actually pays, not accuracy | `0` | **agree** |

Notes.
- **Q1 tolerance admits a classic wrong method — see finding `B-q-y1-mathfound-001`.**
  The keyed value 0.1091 is correct.
- Q3 solved symbolically with `sympy`: critical points {0, ½}, R″(0) = 2 > 0 (min), R″(½) = −2 < 0 (max),
  R(½) = 5/12 ≈ 0.4167 vs R(0) = 1/3. tol 0.01 excludes the other critical point 0 and the
  inflection r = 0.25.
- Q4 `explain` fully re-derived: Δ = (20 − 0)/(120 − 90) = 2/3; borrowing 60/1.02 = 58.8235;
  cost = (2/3)(100) − 58.8235 = 7.8431 → 7.84 ✓. Risk-neutral q = (102 − 90)/30 = 0.4 ✓.
  Real-world expected discounted payoff = 0.6(20)/1.02 = 11.7647 → 11.76 ✓. Arbitrage 3.92 ✓.
- Q5 `explain`'s "63% extra expected cost" checks: 0.3472/0.2129 = 1.6308 ✓.
- `patterns`: Q2/Q4/Q5 length 4, `null` at index 0 only, ids `probability-misinterpretation`,
  `causal-misinterpretation`, `conditions-ignored`, `notation-misread` all resolve; singular
  `pattern` on Q1/Q3 (`probability-misinterpretation`, `algebra-slip`) resolve.

---

## Findings

### `B-q-y1-mathfound-001` — medium — tolerance admits the classic Bayes trap
`content/year-1/mathematical-foundations/lesson-06-probability-modelling.html`, quiz
`y1-mathematical-foundations-l06-check`, Q1 (`"answer": 0.1091, "tolerance": 0.002`).

The stem asks for P(default | flagged) **"to 4 decimal places"**. The correct value is
0.018/0.165 = 6/55 = **0.1090909**. The commonest wrong method on this question is dropping the
P(not default) = 0.98 weight from the law of total probability, i.e. computing

    0.018 / (0.018 + 0.15) = 0.018/0.168 = 0.1071429

That value sits **0.0019481 from the key — inside the 0.002 window — and is graded correct.**
Because the prior is 0.02, the two denominators (0.165 vs 0.168) are close, so this question is
unusually exposed to that slip; the tolerance therefore certifies precisely the misconception the
question exists to test. The `explain` names only the reversed-conditional trap (0.9), which the
tolerance does correctly exclude.

Proposed fix: tighten `"tolerance"` to `0.0005`, matching both the stem's stated 4 d.p. and the
platform's practice for 4-d.p. answers (e.g. `lesson-01-learning-problem-bias-variance.html`
`0.0531 / 0.0005`). `0.001` would also exclude the trap, but `0.0005` is the better match to the stem.
No change to `answer`, `explain` or `pattern`.

### `B-q-y1-mathfound-002` — medium — tolerance too tight for a money answer with no stated rounding
`content/year-1/mathematical-foundations/lesson-03-sequences-series-taylor.html`, quiz
`y1-mathematical-foundations-l03-check`, Q3 (`"answer": 7142.857143, "tolerance": 0.01`).

The stem is "…Give its present value in pounds." — it states **no rounding**. With absolute
tolerance 0.01 the grader accepts only answers given to at least 2 d.p.:

| student answer | \|diff\| | graded |
|---|---|---|
| 7142.857 | 0.000143 | ✓ |
| 7142.86 (nearest penny) | 0.002857 | ✓ |
| 7142.9 | 0.042857 | ✗ |
| **7143 (nearest pound)** | **0.142857** | **✗** |

So a student who does the mathematics perfectly and reports £7,143 — the natural precision for an
answer requested "in pounds" — is marked wrong. This is out of line with every comparable money
question on the platform: the directly analogous
`content/year-2/corporate-finance-and-capital-markets.html` item, "A perpetuity pays £300 … Compute
its present value in pounds", carries `"answer": 5000, "tolerance": 0.5`; `"Compute the present value
in pounds of £1,210 received in two years"` also uses `0.5`. Where a stem *does* say "(2 decimal
places)" the platform uses `0.05` (`lesson-01-time-value-of-money.html`), still 5× looser than here.

Proposed fix: set `"tolerance": 0.5` (matching the corporate-finance perpetuity item), **or** keep the
tight tolerance and add "(2 decimal places)" to the stem. Widening to 0.5 keeps every named trap
excluded: C/r = 4166.67, the D₁ reading 7321.43, and the g/r swap −7142.86 are all thousands away.

### `B-q-y1-mathfound-003` — low — `explain` asserts eigenvalues the stem does not determine
`content/year-1/mathematical-foundations/lesson-05-eigenvalues-quadratic-forms.html:496`, quiz
`y1-mathematical-foundations-l05-check`, Q2.

The stem gives only "leading principal minors D₁ = −3 and D₂ = 5". The `explain` says the form is
negative definite "— both eigenvalues are negative (**they are** (−5 ± √5)/2 ≈ −1.382 and −3.618)".
Negativity of both eigenvalues *is* determined by the minors; the two specific values are **not**.
D₁ and D₂ pin down a₁₁ = −3 and a₁₁a₂₂ − a₁₂² = 5, a one-parameter family:

| matrix | D₁ | D₂ | eigenvalues |
|---|---|---|---|
| [[−3, 1], [1, −2]] | −3 | 5 | −3.618, −1.382 ← the values quoted |
| [[−3, 0], [0, −5/3]] | −3 | 5 | −3.000, −1.667 |

The quoted pair comes from the worked example q₃(x,y) = −3x² + 2xy − 2y² earlier in the same lesson
(line 225 and the code output at line 350), so the numbers are not wrong — but presented as "they
are", they will contradict a student who legitimately constructs a different matrix from the stem and
checks. Keyed answer `0` (negative definite) is unaffected and correct.

Proposed fix: change the parenthetical to name its source, e.g. "(for instance the lesson's
q₃ = −3x² + 2xy − 2y², with matrix [[−3, 1], [1, −2]], has eigenvalues (−5 ± √5)/2 ≈ −1.382 and
−3.618)", or simply drop it. `answer` and `patterns` unchanged.

---

## Summary

| page | questions | agree | disagree |
|---|---|---|---|
| lesson-01-logic-sets-proof | 5 | 5 | 0 |
| lesson-02-number-systems-reals | 5 | 5 | 0 |
| lesson-03-sequences-series-taylor | 5 | 5 | 0 |
| lesson-04-matrices-elimination-rank | 5 | 5 | 0 |
| lesson-05-eigenvalues-quadratic-forms | 5 | 5 | 0 |
| lesson-06-probability-modelling | 5 | 5 | 0 |
| **total** | **30** | **30** | **0** |

Structural checks (all 30 questions, scripted): every MC `patterns` array has the same length as its
`choices` array, carries `null` at the keyed index and only there, and every non-null id resolves in
`data/mistake-patterns.js`; every numeric question carries a singular `pattern` whose id resolves; no
question mixes the two fields. **Zero structural defects.**
