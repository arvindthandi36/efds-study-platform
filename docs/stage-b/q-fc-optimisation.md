# Stage B — independent answer-key re-solve: `content/foundation-companion/optimisation/`

**Scope.** All 6 pages under `content/foundation-companion/optimisation/`, one embedded quiz
block per page (`<script type="application/json">`), 5 questions each = **30 questions**
(20 multiple-choice, 10 numeric).

**Method.** Each quiz block was extracted to JSON and printed in a *blind* view that suppressed
`answer`, `explain` and `patterns`. Every question was solved from the stem alone — numeric ones
recomputed with `python3`/`sympy` — before the stored key was revealed. Lesson prose was read only
afterwards, and only to audit cross-references made by `explain` texts. Nothing was edited;
`tools/build.py` was not run.

**Headline.** **30/30 stored keys agree with the independent solve. Zero disagreements.**
Two structural defects were found that are not wrong answers: a key-position leak (all 20 MC keys
sit at index 0 and the engine does not shuffle), and two out-of-domain mistake-pattern tags.

Pages checked:

| # | File |
|---|---|
| 1 | `lesson-01-one-variable-routine.html` |
| 2 | `lesson-02-stationary-points-several-variables.html` |
| 3 | `lesson-03-hessian-test-derived.html` |
| 4 | `lesson-04-convexity-global-optima.html` |
| 5 | `lesson-05-lagrange-multipliers.html` |
| 6 | `lesson-06-numerical-optimisation-python.html` |

---

## Lesson 01 — the one-variable routine (`fc-optimisation-l01-check`)

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | mc | Stationary points **+** points where `f'` fails to exist **+** both endpoints — the EVT guarantees existence, not location; a kink (`|x|`) hides an extremum with no stationary point | `0` (same) | **agree** |
| 2 | numeric | `R' = 120 − 8Q = 0 → Q* = 15`; `R'' = −8 < 0`; stem asks for the **value**: `R(15) = 1800 − 900 = 900` | `900`, tol `0.01` | **agree** |
| 3 | mc | `f''(c) = 0` is silence — apply the first-derivative sign test (`x⁴` min, `x³` terrace both have `f''(0)=0`) | `0` (same) | **agree** |
| 4 | numeric | `f' = 3x²−3 = 0 → x = ±1`; only `x=1 ∈ [0,2]`. `f(0)=0`, `f(1)=−2`, `f(2)=2` → min `−2` | `-2`, tol `0.01` | **agree** |
| 5 | mc | `π' = MR − MC`, so `π'' < 0 ⟺ MR' < MC'`: MR cuts MC **from above** | `0` (same) | **agree** |

Explain audit: consistent throughout. Q2's explain names the trap (`15` = the maximiser, wrong
quantity) and the tolerance `0.01` does not admit it. Q4's explain arithmetic (`1−3=−2`, `8−6=2`)
verified. Patterns arrays: length 4, `null` at index 0, all ids resolve.

---

## Lesson 02 — stationary points in several variables (`fc-optimisation-l02-check`)

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | mc | `f_x = 0` **and** `f_y = 0` simultaneously (∇f = 0). "Gradient ⟂ contour" is a generic fact at every non-stationary point | `0` (same) | **agree** |
| 2 | numeric | `f_x = 2x−4 = 0 → x=2`; `f_y = 4y+4 = 0 → y=−1`; `f(2,−1) = 4+2−8−4 = −6` | `-6`, tol `0.01` | **agree** |
| 3 | mc | Dividing `3y(4x−3y)=0` by `y` assumes `y ≠ 0` → loses every point with `y = 0` | `0` (same) | **agree** |
| 4 | mc | Saddle: the level curve through the point crosses itself in an X (`z = x²−y²` → `y = ±x`) | `0` (same) | **agree** |
| 5 | numeric | `y = x³` and `x = y³ → x = x⁹ → x(x⁸−1)=0 → x ∈ {0, 1, −1}` (real). Points `(0,0), (1,1), (−1,−1)` → **3** | `3`, tol `0.01` | **agree** |

Sympy confirms Q5: 9 complex solutions, exactly 3 real. Q5's explain claim "the origin … is the
saddle" checks out (`f_xx f_yy − f_xy² = 0 − 16 < 0` at the origin).

Cross-reference audit: Q3's explain asserts "in the lesson's difficult example the `y = 0` case
contains the only local maximum" — matches the page's own pitfall paragraph (line 176: dividing by
`y` "would discard `(5,0)` and `(−5,0)`, including the only local maximum"), and the difficult
example at line 126 does have `f_y = 3y(4x−3y)`. Consistent.

---

## Lesson 03 — the Hessian test, derived (`fc-optimisation-l03-check`)

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | mc | `D = (2)(8) − 3² = 7 > 0` with `f_xx = 2 > 0` → local minimum | `0` (same) | **agree** |
| 2 | mc | Completing the square: `Q = A(h + (B/A)k)² + (D/A)k²`, both weights positive → every direction rises | `0` (same) | **agree** |
| 3 | numeric | `AC − B² = (1)(1) − 3² = −8` | `-8`, tol `0.01` | **agree** |
| 4 | mc | `D = 0` → max, min, neither, or a line of optima are all possible; only inspection decides | `0` (same) | **agree** |
| 5 | mc | `D = 0 ⟺ Σ(x_i − x̄)² = 0 ⟺` all `x_i` equal → slope unidentified, a whole line of `(β₀,β₁)` fits | `0` (same) | **agree** |

Independent check of the Q5 **stem's** own formula: `SSR` has `∂²/∂β₀² = 2n`,
`∂²/∂β₁² = 2Σx_i²`, `∂²/∂β₀∂β₁ = 2Σx_i`, so
`D = 4nΣx_i² − 4(Σx_i)² = 4n Σ(x_i − x̄)²` ✓ — the stem is correct as stated.

Q3 explain audit: the completed square `Q = (h+3k)² − 8k²` is right (positive along `k = 0`,
negative along `h = −3k`), and the stated trap "using 6 gives −35" is right (`1 − 36 = −35`).
Tolerance `0.01` admits neither `−35` nor `+8`.

Q2 explain refers to distractors as "choice 2" and "choice 3" (1-indexed). With no shuffling in
`js/quiz.js` these resolve to array indices 1 and 2, which are indeed the per-variable argument and
the "determinant is positive by definition" claim — internally consistent **as long as the choice
order is never changed** (see finding 001).

Q4 explain's three witnesses all verified: `x⁴+y⁴` (strict min, `D=0`), `x²+y³` (neither, `D=0`),
`(x−y)²` (line of non-strict minima, `D = 4−4 = 0`).

---

## Lesson 04 — convexity and global optima (`fc-optimisation-l04-check`)

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | mc | Concave: `f((1−t)a+tb) ≥ (1−t)f(a)+tf(b)` — graph on or above every chord | `0` (same) | **agree** |
| 2 | numeric | Strictly convex (`f_xx=2, f_yy=4, f_xy=0, D=8>0` everywhere); FOCs give `(2,−1)`; value `−6` | `-6`, tol `0.01` | **agree** |
| 3 | mc | Tangent-plane characterisation: `f(b) ≤ f(x*) + ∇f(x*)·(b−x*)`, and `∇f(x*) = 0` kills the linear term → global | `0` (same) | **agree** |
| 4 | mc | "At most one maximiser — but possibly none" (`ln x`, `−e^{−x}` are strictly concave with no maximiser) | `0` (same) | **agree** |
| 5 | numeric | `E[u] = (√36 + √100)/2 = (6+10)/2 = 8`; `√CE = 8 → CE = 64` | `64`, tol `0.01` | **agree** |

Distractor check on Q4: "`f''` must be negative at every point" is false — `−x⁴` is strictly concave
with `f''(0) = 0`; the explain says exactly this. Q5's explain names the classic trap `68`
(expected **wealth**) and identifies the `68 − 64 = 4` risk premium; tolerance `0.01` excludes `68`.

Note Q2 deliberately re-uses lesson 02 Q2's function with a stronger question (global vs stationary);
this is pedagogically intended, not a duplication defect — the explain adds the convexity certificate
that lesson 02's could not.

---

## Lesson 05 — Lagrange multipliers (`fc-optimisation-l05-check`)

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | mc | Investigate `∇g = 0` (constraint qualification failure) or a domain corner — places the Lagrange system never reports | `0` (same) | **agree** |
| 2 | numeric | `y = 4λ`, `x = λ → y = 4x`; `4x + 4x = 16 → x=2, y=8`; `λ = x = 2`. Envelope check: `U*(m) = m²/16`, `dU*/dm = m/8 = 2` at `m=16` | `2`, tol `0.01` | **agree** |
| 3 | mc | `μ = dV*/dt`: +1 point of target return costs ≈1 unit of minimised variance | `0` (same) | **agree** |
| 4 | numeric | `1 = λK`, `1 = λL → L = K = 10`, `C = 20`; `λ = 1/K = 0.1`. Envelope check: `C*(c) = 2√c`, `dC*/dc = 1/√c = 0.1` at `c = 100` | `0.1`, tol `0.005` | **agree** |
| 5 | mc | Substitution fails on multi-branch constraints (circles), several constraints, or when the shadow price is wanted | `0` (same) | **agree** |

Cross-reference audit of Q3's explain ("It is not the variance itself (that was 3)"): the page's
worked portfolio problem (lines 190–203) gives `w = (½, ¾, −¼)`, `λ = −6`, `μ = 1` and variance
`2(0.25) + 4(0.5625) + 4(0.0625) = 3` ✓, with `V*(t)` differentiated to `(t−8)/4 = μ` at `t = 12` ✓.
The keyed choice's "roughly 1 unit" matches the page's own numerical nudge (`V*(12.1) = 3.10125`).

Tolerance audit on Q4: `±0.005` around `0.1` spans `[0.095, 0.105]`. The named trap `20` (the
minimum cost) and the other plausible slips (`10`, `0.05`) all fall outside — no wrong method is
graded correct.

---

## Lesson 06 — numerical optimisation in Python (`fc-optimisation-l06-check`)

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | mc | `x ← x − 0.25(2x) = 0.5x`; `4 → 2 → 1 → 0.5` after three passes → **0.5** | `0` (= "0.5") | **agree** |
| 2 | mc | `+η∇f` (ascent) or an over-large `η` — either way the "f must fall" rule caught a real bug | `0` (same) | **agree** |
| 3 | numeric | Factor `1 − ηa = 1 − 20η`; convergence iff `|1 − 20η| < 1 → 0 < η < 2/20 = 0.1` | `0.1`, tol `0.001` | **agree** |
| 4 | mc | Only numerical **stationarity** — could be a saddle or the wrong basin; classification and globality need separate evidence | `0` (same) | **agree** |
| 5 | mc | Bounds on `w₁`, `w₃` bind; slack bound on `w₂` carries a zero multiplier; the ban costs 1 variance unit | `0` (same) | **agree** |

Q3 tolerance audit: `±0.001` around `0.1` excludes both named traps — `1/a = 0.05` (the one-step
factor) and `2/10 = 0.2` (using the coefficient `10` rather than the curvature `20`). Good.
The explain's "the lesson's `η = 0.11` run grew 20% per step" is verified: `1 − 20(0.11) = −1.2`.

Q5 cross-reference audit against the page: line 309 gives `w = (½, ¾, −¼)`, variance 3; line 345
gives the bounded re-solve `w = (0,1,0)`, variance 4, and the same complementary-slackness reading.
The explain's return check `8(0) + 12(1) + 4(0) = 12` ✓ (and the unbounded weights also satisfy
`8(0.5) + 12(0.75) + 4(−0.25) = 12`, summing to 1 ✓).

---

## Structural / mechanical audit

**JSON integrity.** All 6 blocks parse. No string in any block contains a control character —
i.e. no KaTeX macro has been silently eaten by a valid-but-unintended JSON escape
(`\b`→BS, `\f`→FF, `\n`, `\r`, `\t`). `\\bar{x}`, `\\sum`, `\\frac`, `\\nabla` etc. are all
correctly double-escaped. `&lt;` inside KaTeX is correct per FIX-01 and was not flagged.

**Patterns arrays.** All 20 MC questions carry a `patterns` array of length 4 with `null` at
exactly the keyed index and a non-null id at all three distractors. All 10 numeric questions carry
the singular `pattern` field, matching the schema documented at `js/quiz.js:20-23`. **Every id in
all 6 pages resolves** against `data/mistake-patterns.js`. No length mismatches, no stray nulls.

**Tolerances.** All 10 numeric tolerances (`0.01` ×8, `0.005`, `0.001`) were checked against the
trap value each question's own explain names, plus the obvious alternative-method values. **None is
wide enough to grade a wrong method correct.**

---

## Findings

### B-q-fc-optimisation-001 — every MC key in the module sits at index 0, and the engine does not shuffle
**Severity: medium · confirmed-defect**

All **20/20** multiple-choice questions across all six optimisation quizzes have `"answer": 0`.
`js/quiz.js` renders choices in stored order —

```js
(q.choices || []).forEach(function (c, j) {
  html += '<label class="choice"><input type="radio" name="q' + i + '" value="' + j + '">…
```

— and the only `shuffle`/`Math.random` in `js/` lives in `js/flashcards.js`, not the quiz engine.
So a student who always picks the first option scores **20/20 on the MC portion of every lesson in
this module** without reading a single stem.

This is anomalous for the folder, not merely the platform norm. Answer-index distribution:

| Scope | MC questions | at index 0 |
|---|---|---|
| `optimisation/` | 20 | **20 (100%)** |
| rest of platform | 430 | 206 (47.9%) |
| e.g. `integration/` | 28 | 10 (35.7%) |
| e.g. `year-2/corporate-finance/` | 22 | 3 (13.6%) |

Under the platform's own empirical index-0 rate the run has probability `0.479²⁰ ≈ 7×10⁻⁷`.
A secondary leak compounds it: the keyed choice is also the **longest** option in 16/20 questions
(median keyed length 100 characters, vs 37 for the 60 distractors, measuring after stripping KaTeX
markup), so the "pick the longest, most-hedged answer" heuristic converges on the same index.

*Proposed fix:* permute the `choices` array (and the matching `patterns` array, keeping `null`
aligned with the new keyed index) on roughly three-quarters of the 20 questions, to a spread
comparable to `integration/`. **Two edits must move with the choices**: lesson-03 Q2's explain
refers to distractors positionally as "choice 2" and "choice 3", and lesson-06 Q1's explain
attributes specific slips to specific values ("Answering 1.0 runs the loop only twice"); the former
must be rewritten to name the claims rather than positions. Because of that coupling the fix is
mechanical but **not** blind-safe.
`fixIsObvious: false`

### B-q-fc-optimisation-002 — `wrong-limits` (an integration-substitution pattern) tags two Python distractors
**Severity: low · confirmed-defect**

`lesson-06-numerical-optimisation-python.html`, Q1 `patterns[1]` and Q2 `patterns[3]` are both
tagged `wrong-limits`. That id resolves, but `data/mistake-patterns.js` defines it as:

```js
{ id: 'wrong-limits', name: 'Incorrect integration limits',
  advice: 'When substituting, transform the limits at the same time as the variable — never carry old limits into a new variable.',
  revisionTopics: ['substitution', 'definite-integration'] }
```

`js/quiz.js:132-136` prints that `advice` verbatim under "Pattern to watch:" and logs the id;
`js/engine.js:373-382` then pushes `revisionTopics` into the targeted-revision queue once the id is
logged twice. So a student who miscounts the loop iterations in a gradient-descent question
(answering `1.0` instead of `0.5`), or who thinks a diverging run "needs more iterations", is told to
revise **integration by substitution and definite integration** — neither of which appears anywhere
in this lesson.

The tag is an outlier by the platform's own usage: 11 of the 22 `wrong-limits` uses are in
`foundation-companion/integration/`, and the platform's other Python lesson family
(`foundation-companion/python/`, 16 pattern tags) never uses it once — it reaches for `code-syntax`.

*Proposed fix:* retag both distractors. `code-syntax` is the nearest existing fit for Q1's
off-by-one (though its advice, "read the full traceback bottom-up", is aimed at errors that raise);
`conditions-ignored` fits Q2's "needs more iterations" reading, since the student is ignoring the
`|1 − ηa| < 1` stability condition. Adding a dedicated `off-by-one` / loop-count pattern to
`data/mistake-patterns.js` would be the cleaner fix, but that is a taxonomy change beyond this page.
`fixIsObvious: false`

---

## Summary

- Pages checked: **6**
- Questions independently re-solved: **30** (20 mc, 10 numeric)
- Disagreements with the stored key: **0**
- `explain`-vs-key inconsistencies: **0**
- Tolerance defects: **0**
- `patterns` structural defects (length / null-at-key / unresolved id): **0**
- Other findings: **2** (key-position leak; two out-of-domain pattern tags)
