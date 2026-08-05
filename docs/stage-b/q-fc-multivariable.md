# Stage B — independent answer-key re-solve: `content/foundation-companion/multivariable/`

**Method.** Question stems, `choices`, `type` and `tolerance` were machine-extracted into a
scratch file with `answer`, `explain`, `patterns` and `pattern` stripped out. Every question was
then solved from the stem alone (numerics via `python3`) before the stored key was read.
Only afterwards were keys, explanations and pattern arrays compared.

**Scope.** 6 pages, 6 quiz blocks (one `<script type="application/json">` per page), 29 questions.
No other embedded question data exists on these pages.

**Headline.** 29 / 29 keyed answers agree with my independent solution. Zero key disagreements.
Two defects found in supporting metadata (one explanation arithmetic claim, one KaTeX markup slip).

Grading semantics checked against `js/quiz.js:117-118`: `tolerance` is an **absolute** band
(`Math.abs(val - q.answer) <= tol`), default `1e-6`. `js/quiz.js:156,175` call `EFDS.renderMath`
over the feedback container, so `explain` strings are KaTeX-rendered.

---

## lesson-01-surfaces-level-curves.html — `fc-multivariable-l01-check`

| # | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | mc | `x²+y²=25` ⇒ circle radius √25 = 5 → idx 1 | 1 | **agree** |
| 2 | numeric | `U(4,3)=12`; `xy=12`; `x=6 ⇒ y=2` | 2 (tol 0.001) | **agree** |
| 3 | mc | crowded contours = same Δc over short distance = steep → idx 0 | 0 | **agree** |
| 4 | numeric | `20√(KL)=600 ⇒ √(KL)=30 ⇒ KL=900`; `L=15 ⇒ K=60` | 60 (tol 0.01) | **agree** |
| 5 | mc | `f` constant along a level curve by definition → idx 1 | 1 | **agree** |

Explanation checks: Q1 trap arithmetic `25+25=50≠25` correct. Q4 trap `K=900/15` vs `30/15=2` correct.
Patterns arrays: lengths 4/4, `null` at keyed index, all ids resolve.

**Defect B-q-fc-multivariable-002** — Q5 `explain` (line 246) contains
`Values change when you move \\(across\\) level curves`. The English word `across` is wrapped in
math delimiters and will be rendered by KaTeX as six juxtaposed italic variables with math spacing.
The lesson prose at line 150 of the same file expresses the identical idea correctly as
`<em>across</em>`. This is the only plain-English-word-in-math-mode instance in any explanation
across all six in-scope quizzes.

---

## lesson-02-partial-derivatives-first-principles.html — `fc-multivariable-l02-check`

| # | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | mc | `∂/∂y(x³y²+2x) = 2x³y` → idx 0 | 0 | **agree** |
| 2 | numeric | limit = `f_x(3,2) = 2xy = 12` | 12 (tol 0.01) | **agree** |
| 3 | mc | Young: `f_xy = f_yx` → idx 0 | 0 | **agree** |
| 4 | numeric | `f_x=4, f_y=3`; `df = 4(0.1)+3(0.2) = 1.0` | 1.0 (tol 0.001) | **agree** |
| 5 | mc | `f(a,b) + f_x(a,b)h + f_y(a,b)k` → idx 0 | 0 | **agree** |

Explanation checks: Q2 expansion `2(3+h)² = 18+12h+2h²`, quotient `12+2h → 12` — correct.
Q4 stated exact change `2.1² + 1.2³ − 5 = 4.41 + 1.728 − 5 = 1.138`, gap `0.138` — verified.
Q1 trap `6x²y` = `3x²·2y` (differentiating both variables) — consistent.
Tolerance check Q4: the classic trap here is the exact change 1.138; `tol = 0.001` excludes it. Good.
Patterns arrays valid throughout.

---

## lesson-03-gradient-directional-derivatives.html — `fc-multivariable-l03-check`

| # | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | numeric | `∇f=(6,8)`, `u=(0,1)` unit ⇒ `D_u f = 8` | 8 (tol 0.01) | **agree** |
| 2 | mc | `‖∇f‖` = max directional derivative → idx 0 | 0 | **agree** |
| 3 | numeric | `‖(5,12)‖ = √169 = 13` | 13 (tol 0.01) | **agree** |
| 4 | mc | gradient ⟂ level curve → idx 1 | 1 | **agree** |
| 5 | mc | `∇f·(2,3)/√13` → idx 1 | 1 | **agree** |

Explanation checks: Q1 trap values 6 (`f_x`) and 10 (`‖(6,8)‖`) both verified.
Q3 traps 17 (sum) and 12 (max component) verified. Q5 claim that the raw dot product is inflated
by `√13` is exactly right. Tolerances 0.01 exclude every named trap. Patterns arrays valid.

---

## lesson-04-multivariable-chain-rule.html — `fc-multivariable-l04-check`

| # | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | mc | `f_x ∂x/∂s + f_y ∂y/∂s` → idx 0 | 0 | **agree** |
| 2 | numeric | `z_x y' route`: `4(2)+1(3) = 11`; substitution check `z=3t³+t²`, `z'(1)=11` | 11 (tol 0.01) | **agree** |
| 3 | mc | `dy/dx = −F_x/F_y` → idx 0 | 0 | **agree** |
| 4 | numeric | `g_Y = 1 + 0.3(5) + 0.7(2) = 3.9` %/yr | 3.9 (tol 0.01) | **agree** |

**Defect B-q-fc-multivariable-001** — Q4 `explain` ends:
`An answer of \\(8\\) comes from adding the raw growth rates unweighted; \\(3.5\\) from applying
\\(\alpha\\) to the wrong input.`

The first trap checks out (`1+5+2 = 8`). The second does not. "Applying α to the wrong input"
means swapping the exponents, i.e. `g_A + 0.7 g_K + 0.3 g_L = 1 + 3.5 + 0.6 = **5.1**`, not 3.5.
I enumerated every plausible mis-weighting of `(g_A, g_K, g_L) = (1, 5, 2)`:

```
2.900  0.3gK + 0.7gL              (drops g_A)
3.500  0.5gK + 0.5gL              (equal weights AND drops g_A)
3.500  0.7 x gK alone             (an isolated term, not a total)
3.900  gA + 0.3gK + 0.7gL         <- keyed answer
4.100  0.7gK + 0.3gL              (swap AND drops g_A)
5.100  gA + 0.7gK + 0.3gL         <- what "alpha on the wrong input" actually gives
8.000  gA + gK + gL               (unweighted; matches the other trap)
```

3.5 is only reachable by a *different* error (equal 0.5/0.5 weights combined with dropping `g_A`)
or by quoting the isolated term `0.7 × 5`. The stated cause→value link is wrong. The keyed answer
3.9 is unaffected. Suggested fix: change `3.5` to `5.1`, or restate the cause as
"using equal weights and forgetting technology growth" for 3.5.

Other checks: Q2 explanation's two-route agreement verified. Q3 perpendicularity anchor is sound.
Tolerance 0.01 on Q4 excludes 5.1, 3.5, 2.9 and 8 — a wrong method is not graded correct.
Patterns arrays valid (4/4, `null` at keyed index, ids resolve).

---

## lesson-05-stationary-points-second-order.html — `fc-multivariable-l05-check`

| # | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | mc | `D = 6·2 − 4² = −4 < 0` ⇒ saddle → idx 0 | 0 | **agree** |
| 2 | numeric | `x=2, y=−1`; `f = 4+3−8−6 = −7` | −7 (tol 0.01) | **agree** |
| 3 | mc | `f_x=f_y=0` kills the gradient term → idx 0 | 0 | **agree** |
| 4 | numeric | `D = (−3)(−5) − 2² = 15 − 4 = 11` | 11 (tol 0.01) | **agree** |
| 5 | mc | `D=0` ⇒ test silent, inspect along lines → idx 0 | 0 | **agree** |

Explanation checks: Q2's parenthetical second-order check (`f_xx=2, f_yy=6, f_xy=0, D=12>0`,
minimum, global since the second partials are constant) is correct.
Q4's `−15` refers to the mis-signed *product* `(−3)(−5)`, not to a final `D`; reading it that way
the sentence is consistent.
Q5's counterexample pair verified: `x²+y⁴` has `f_xx=2, f_yy=12y²=0, f_xy=0` at the origin so
`D=0` and it is a strict minimum; `x²+y³` has `f_xx=2, f_yy=6y=0, f_xy=0` so `D=0` and `y³` changes
sign along the `y`-axis, so it is neither. Second partials do match at the origin. Claim holds.
Patterns arrays valid.

---

## lesson-06-gradient-descent-least-squares.html — `fc-multivariable-l06-check`

| # | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | mc | `θ ← θ − η∇f(θ)` → idx 0 | 0 | **agree** |
| 2 | numeric | `∇f(2,1)=(4,2)`; new point `(1, 0.5)`; loss `1 + 0.25 = 1.25` | 1.25 (tol 0.001) | **agree** |
| 3 | mc | shrinking η by 100× did not help ⇒ sign flip or wrong gradient → idx 0 | 0 | **agree** |
| 4 | numeric | `S_xy=3, S_xx=2 ⇒ β₁ = 1.5` | 1.5 (tol 0.01) | **agree** |
| 5 | mc | central difference audits a hand-derived gradient → idx 0 | 0 | **agree** |

Explanation checks: Q2's structural cross-check (`contraction factor 1−2η = 0.5`, so loss scales by
`0.25`; initial loss `2²+1² = 5`; `5 × 0.25 = 1.25`) is correct and agrees with the direct route.
Q4's stored sums verified independently: `n=3, Σx=3, Σy=8, Σx²=5, Σxy=11`; normal equations
`3β₀+3β₁=8`, `3β₀+5β₁=11`; subtracting gives `2β₁=3`, `β₁=1.5`, `β₀=7/6` — all as stated.
Patterns arrays valid.

---

## Cross-cutting checks

**Pattern integrity — clean.** Machine-validated all 6 quizzes: every `mc` question carries a
`patterns` array of the same length as `choices` (all 4/4), with exactly one `null` and that `null`
sitting at the keyed index; every non-null id resolves against `data/mistake-patterns.js`. Every
`numeric` question carries a singular `pattern` string (the shape `js/quiz.js:119` expects) and all
of those ids resolve too. No orphan ids, no misplaced nulls, no length mismatches.

**Tolerance integrity — clean.** All 12 numeric questions use an absolute tolerance of 0.001 or
0.01. For every question I computed the trap values named in its own explanation plus the obvious
method errors; none falls inside the band. The nearest approach is L02 Q4 (answer 1.0, exact change
1.138, band ±0.001) and L04 Q4 (answer 3.9, nearest trap 2.9, band ±0.01). No wrong method is
graded correct anywhere in scope.

**KaTeX.** `&lt;` inside KaTeX is correct platform-wide (FIX-01) and was not flagged. The only
markup issue is the `\(across\)` math-mode wrapping in L01 Q5 (B-q-fc-multivariable-002).

## Findings

| id | severity | file | summary |
|---|---|---|---|
| B-q-fc-multivariable-001 | medium | lesson-04-multivariable-chain-rule.html | Q4 explanation attributes the value 3.5 to "applying α to the wrong input"; that error actually yields 5.1 |
| B-q-fc-multivariable-002 | low | lesson-01-surfaces-level-curves.html | Q5 explanation wraps the English word "across" in KaTeX math delimiters |

Key disagreements: **none** (0 / 29).
