# Stage B answer-key verification — batch `q-fc-probability`

Verifier: independent Stage B pass, quiz answer keys only. Read-only: no page under
audit was modified, and `tools/build.py` was not run.

**Scope** — every embedded quiz on every page under `content/foundation-companion/probability/`.
Each page carries exactly one `<script type="application/json">` quiz block (confirmed by
grep: one `<div class="quiz">` + one JSON block + one `js/quiz.js` include per page).

| Page | Quiz id | Questions |
|---|---|---|
| `content/foundation-companion/probability/lesson-01-axioms-counting.html` | `fc-probability-l01-check` | 5 |
| `content/foundation-companion/probability/lesson-02-conditional-independence.html` | `fc-probability-l02-check` | 5 |
| `content/foundation-companion/probability/lesson-03-bayes-base-rates.html` | `fc-probability-l03-check` | 5 |
| `content/foundation-companion/probability/lesson-04-discrete-random-variables.html` | `fc-probability-l04-check` | 5 |
| `content/foundation-companion/probability/lesson-05-expectation-variance-proofs.html` | `fc-probability-l05-check` | 5 |
| `content/foundation-companion/probability/lesson-06-simulation-python.html` | `fc-probability-l06-check` | 5 |
| **Total** | | **30** |

**Method.** The 30 stems, `type`, `choices` and `tolerance` fields were extracted to a
scratch file *with `answer`, `explain` and `patterns` stripped out*. Every question was
then solved from the stem alone — quantitative ones in `python3` — and my 30 answers were
written to disk (`mine.json`) before any stored key, explanation or surrounding lesson
prose was read. Only then were the stored keys revealed and compared. Separately, every
numeric assertion inside every `explain` string was recomputed from first principles, and
the `patterns`/`pattern` metadata was validated against `data/mistake-patterns.js`.

**Headline: 30 of 30 keys agree. Zero disagreements. Zero findings.** No explanation
computes a quantity other than the one keyed; no tolerance admits a classic trap value;
all pattern metadata is well-formed and resolves.

---

## Metadata conventions confirmed

`js/quiz.js` lines 112–124 show the engine's contract, and it distinguishes the two fields:

- multiple-choice questions use `patterns` — an array parallel to `choices`, indexed by the
  learner's chosen index (`q.patterns[given]`);
- numeric questions use `pattern` — a single scalar id applied whenever the entry misses
  tolerance (`q.pattern`).

All 18 MC questions in scope carry a `patterns` array of length 4 against 4 `choices`, with
`null` at the keyed index and every non-null id resolving in `data/mistake-patterns.js`.
All 12 numeric questions carry a scalar `pattern` that resolves. **No metadata defects.**
Tolerance is applied as an absolute band (`js/quiz.js` line 117), which is how the trap
analysis below is framed.

---

## Lesson 01 — Sample spaces, axioms and counting (`fc-probability-l01-check`)

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | numeric | `C(10,4) = 5040/24 = 210` | `210` (tol 0.5) | **agree** |
| 2 | mc | `P(A∩B) = 0.6+0.5−0.9 = 0.2` → index 1 | index 1 (`0.2`) | **agree** |
| 3 | numeric | `1 − (5/6)^4 = 671/1296 = 0.51774691…` → `0.5177` | `0.5177` (tol 0.002) | **agree** |
| 4 | mc | roles distinct ⇒ ordered: `P(9,3) = 9·8·7 = 504` → index 2 | index 2 | **agree** |
| 5 | mc | pair-counting: `C(23,2) = 253` comparisons → index 0 | index 0 | **agree** |

**Explanation cross-checks.** Q1: `P(10,4) = 5040` and `5040/24 = 210` ✓; the stated
permutation/combination ratio `4! = 24` ✓. Q2: the disjointness rebuttal (`0.6+0.5 = 1.1 > 1`)
is sound ✓. Q3: the named trap `4 × 1/6 = 0.6667` ✓ and the Boole's-inequality direction is
correct. Q4: `C(9,3) = 84`, `504 = 84 × 3!` ✓, `9^3 = 729` ✓. Q5: I recomputed every figure —
`P(all different) = 0.4927`, `P(shared) = 0.5073` ✓; pair approximation `1 − e^(−253/365) = 0.50000` ✓;
`1 − (364/365)^23 = 0.06115` ✓ ("about eight times smaller": `0.5073/0.0612 = 8.3` ✓); and
`ln(0.5)/ln(364/365) = 252.65 → 253` people ✓.

**Tolerance.** Q1 band `[209.5, 210.5]` — the ordered trap `5040` is nowhere near it. Q3 band
`[0.5157, 0.5197]` — excludes `0.6667` (add-the-four trap), `0.4823` (`(5/6)^4`, the complement
returned unsubtracted) and `0.00077` (`(1/6)^4`). No method-blind pass.

---

## Lesson 02 — Conditioning, trees and independence (`fc-probability-l02-check`)

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | mc | `P(A∩B)=0` vs `P(A)P(B)=0.12` ⇒ dependent → index 1 | index 1 | **agree** |
| 2 | numeric | `(13/52)(12/51) = 1/17 = 0.0588235…` → `0.0588` | `0.0588` (tol 0.002) | **agree** |
| 3 | numeric | `0.5(0.005)+0.35(0.04)+0.15(0.18) = 0.0025+0.014+0.027 = 0.0435` | `0.0435` (tol 0.0005) | **agree** |
| 4 | mc | condition first: `0.25(0.09²)+0.75(0.02²) = 0.002325` → index 1 | index 1 | **agree** |
| 5 | mc | branches sum to 1, multiply along, add across → index 0 | index 0 | **agree** |

**Explanation cross-checks.** Q2: the with-replacement trap `(13/52)² = 0.0625` ✓ and the
direction of the error ("too high") ✓. Q3: unweighted-average trap `(0.005+0.04+0.18)/3 = 0.075` ✓;
the bracketing check (answer must lie in `[0.005, 0.18]`) holds. Q4: `0.002325/0.001406 = 1.6536`,
matching the stated "factor of 1.65" ✓; the induced conditional `0.002325/0.0375 = 0.062` ✓; the
1-based choice references ("choice 3" = `0.0375` marginal, "choice 4" = `0.09×0.02`) map correctly
onto indices 2 and 3 ✓. Q5: the `3/10 → 2/9 or 3/9` illustration is internally consistent.

**Tolerance.** Q2 is the one worth stating explicitly: band `[0.0568, 0.0608]`, and the classic
independence trap `0.0625` sits `0.0037` outside — **excluded**, with margin to spare. Q3 band
`[0.0430, 0.0440]` excludes `0.075`. No method-blind pass.

---

## Lesson 03 — Bayes' rule, odds and base rates (`fc-probability-l03-check`)

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | numeric | `0.009/(0.009+0.099) = 1/12 = 0.083333…` → `0.0833` | `0.0833` (tol 0.003) | **agree** |
| 2 | mc | `0.034/0.178 = 17/89 = 0.19101` → index 1 | index 1 | **agree** |
| 3 | numeric | prior odds `1/3`, ×6 → odds `2`, `p = 2/3 = 0.6667` | `0.6667` (tol 0.003) | **agree** |
| 4 | mc | transposed conditional / missing prior → index 1 | index 1 | **agree** |
| 5 | mc | `p* = G/(G+L) = 800/4800 = 0.1667` → index 1 | index 1 | **agree** |

**Explanation cross-checks.** Q1: the natural-frequency retelling is exact — of 10,000, `100`
affected with `90` positive, `9,900` unaffected with `990` positive, `90/1080 = 0.0833` ✓, and
`990/90 = 11` ("eleven times") ✓. Q2: the branch products `0.034` and `0.144` ✓, and the choice
text's own count claim ("144 good for every 34 bad") reproduces per 1,000 applicants ✓. Q3: the
named slip `0.25 × 6 = 1.5 > 1` ✓, and the impossibility argument is the right diagnostic. Q4:
the worked prosecutor's-fallacy numbers check — prior odds `≈ 1/2,000,000`, LR `10^6`, posterior
odds `0.5`, `P(guilty | match) = 0.5/1.5 = 1/3` ✓, and `1,999,999 × 10^−6 ≈ 2` chance matches ✓.
Q5: `800 − 4800p = 0` at `p* = 1/6` ✓, and the named trap `G/L = 800/4000 = 0.20` correctly
diagnoses choice index 0 ✓.

**Tolerance.** Q1 band `[0.0803, 0.0863]` — excludes the sensitivity-as-posterior trap `0.90`
and the `0.5` guess. Q3 band `[0.6637, 0.6697]` — excludes the probability-times-LR trap `1.5`.

---

## Lesson 04 — Discrete random variables and the binomial family (`fc-probability-l04-check`)

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | mc | `C(6,4)/2^6 = 15/64 = 0.234375` → index 0 | index 0 | **agree** |
| 2 | numeric | `np(1−p) = 10(0.2)(0.8) = 1.6` | `1.6` (tol 0.01) | **agree** |
| 3 | numeric | `e^−3 · 3²/2! = 4.5 e^−3 = 0.22404181` → `0.2240` | `0.224` (tol 0.002) | **agree** |
| 4 | mc | memoryless: `0.9^17/0.9^12 = 0.9^5 = 0.59049` → index 0 | index 0 | **agree** |
| 5 | mc | `n` large, `p` small, `np` fixed → index 0 | index 0 | **agree** |

**Explanation cross-checks.** Q1: the single-pattern trap `(1/2)^4 = 0.0625` and the `C(6,4) = 15`
patterns are both stated correctly ✓. Q2: `√1.6 = 1.2649` ("1.265") ✓, mean `= 2` ✓, and the
maximum-at-`p=½` claim `n/4 = 2.5` ✓. Q3: the drop-the-factorial trap `9e^−3 = 0.44808` ✓ (page
says 0.4481), and the `e^−2` mix-up is correctly characterised as a rate/count confusion. Q4:
`0.9^17 = 0.16677` ✓ (page 0.1668) and `0.9^5 − 0.9^12 = 0.30806` ✓ (page's distractor 0.3081);
the conditional cancellation is stated correctly. Q5: the `(1 − λ/n)^n → e^−λ` derivation sketch
is correct, and the contrast (`p ≈ ½` ⇒ normal, not Poisson) is right.

**Tolerance.** Q2 band `[1.59, 1.61]` — excludes the mean `2` and the sd `1.2649`, which are the
two traps the explanation itself names. Q3 band `[0.222, 0.226]` — excludes `0.4481` (no `k!`),
`0.6090` (`e^−2`) and `0.4232` (`P(X ≤ 2)` instead of `P(X = 2)`).

---

## Lesson 05 — Expectation, variance, covariance and portfolios (`fc-probability-l05-check`)

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | mc | linearity: `2(5)+3(3) = 19`, no independence needed → index 0 | index 0 | **agree** |
| 2 | numeric | `9(4)+4(9)+2(3)(−2)(2) = 36+36−24 = 48` | `48` (tol 0.01) | **agree** |
| 3 | numeric | `0.25(400)+0.25(100)+2(0.5)(0.5)(100) = 100+25+50 = 175` %² | `175` (tol 0.5) | **agree** |
| 4 | mc | `Cov(X,X²) = E[X³] − E[X]E[X²] = 0 − 0 = 0`, still dependent → index 0 | index 0 | **agree** |
| 5 | mc | LOTUS: `E[X²] = 91/6 ≈ 15.17` → index 0 | index 0 | **agree** |

**Explanation cross-checks.** Q2: `ab = −6` so `2ab·Cov = −24` ✓; the two named traps (`+12`
sign error, and `72` from dropping the covariance term) both reproduce ✓. Q3: `σ₁₂ = 0.5·20·10 = 100` ✓,
`√175 = 13.2288` ✓ (page 13.23), and the `125` trap (correlation used in place of covariance) ✓.
Q4: `E[Y] = 2/3` and `Cov = 0 − 0·(2/3) = 0` ✓; the "linear association only" reading is correct.
Q5: `(1+4+9+16+25+36)/6 = 91/6 = 15.1667` ✓, and the stated gap `91/6 − 49/4 = 35/12 = 2.91667`
is exactly `Var(X)` for a fair die ✓ — the explanation's Jensen-gap identity is right.

**Tolerance.** Q2 band `[47.99, 48.01]` — excludes `72` (no covariance) and `96` (sign flip).
Q3 band `[174.5, 175.5]` — excludes `125` (correlation-for-covariance), `225` (`ρ` treated as 1)
and `13.23` (standard deviation returned instead of variance). Units are pinned by the stem
("in percent-squared"), so the decimal-form trap `0.0175` is also excluded.

---

## Lesson 06 — Monte Carlo, standard errors and simulation bugs (`fc-probability-l06-check`)

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | numeric | `√(0.25/10000) = √(2.5×10^−5) = 0.005` | `0.005` (tol 0.0002) | **agree** |
| 2 | mc | half-open `[1,7)` ⇒ 1–6 → index 0 | index 0 | **agree** |
| 3 | mc | generator reseeded inside the loop ⇒ 1,000 identical values → index 0 | index 0 | **agree** |
| 4 | mc | 8 SE at `N = 10^6` ⇒ bias, not noise → index 0 | index 0 | **agree** |
| 5 | numeric | `N = 0.25·0.75·(1.96/0.005)² = 0.1875 × 153,664 = 28,812` → `28.8` k | `28.8` (tol 1.5) | **agree** |

**Explanation cross-checks.** Q1: the two named traps (`2.5×10^−5` from dividing without the
root, `0.5` from not dividing at all) are both correct ✓, and the 95% half-width `1.96 × 0.005 = 0.0098` ✓.
Q2: the off-by-one illustration checks out — I recomputed the 23-person shared-birthday probability
under a 364-day year as `0.5083` against the correct `0.5073` ✓, exactly as the page states.
Q3: the sample sd of a constant list is `0.0` and the Uniform(0,1) reference `√(1/12) = 0.288675` ✓
(page 0.2887). Q4: the "noise moves, bias does not" reseeding test is the right diagnostic and the
"larger `N` makes bias look worse in SE units" claim is correct. Q5: `392² = 153,664`,
`0.1875 × 153,664 = 28,812` ✓, and the halved-half-width follow-up `0.1875 × (1.96/0.0025)² = 115,248`
✓ (page "roughly 115,000").

**Tolerance — Q5 examined closely.** Band `[27.3, 30.3]` on an answer of `28.8`. This band does
admit `30.0`, the value obtained by rounding `z` from `1.96` to `2`. That is *not* a defect: the
stem asks "roughly how many replications", and `z ≈ 2` is a legitimate approximation of the same
method, not a different one. Every genuine method error is excluded: `38.4` (using `p = 0.5` instead
of the stated `p ≈ 0.25`), `7.5` (omitting the `z` factor entirely, i.e. a one-SE band), and `115.2`
(treating `0.005` as the full width rather than the half-width). Q1 band `[0.0048, 0.0052]` excludes
`2.5×10^−5`, `0.5` and the half-width `0.0098`.

---

## Summary

- **Questions solved independently:** 30 / 30
- **Disagreements with the stored key:** 0
- **`explain` inconsistencies (explanation computing a different quantity from the key or stem):** 0
- **Tolerance bands admitting a classic trap value:** 0
- **`patterns` / `pattern` metadata defects (length, null-at-key, unresolved id):** 0
- **Findings raised:** none

Every numeric claim inside every explanation on these six quizzes was recomputed from
scratch and reproduces. This batch closes the Stage B answer-key coverage gap for
`content/foundation-companion/probability/` with no defects to fix.
