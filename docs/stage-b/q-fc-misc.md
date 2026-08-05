# Stage B — independent answer-key re-solve: foundation-companion miscellaneous pages

Scope: every embedded quiz on
`content/foundation-companion/algebra/`,
`content/foundation-companion/exponents-logs/`,
`content/foundation-companion/functions-graphs/`,
`content/foundation-companion/limits-continuity/`,
`content/foundation-companion/linear-algebra.html`,
`content/foundation-companion/integration/lesson-10-improper-type-ii-and-failures.html`.

7 pages, 1 quiz block each, 5 questions each = **35 questions**.

Method: stems + `choices` + `tolerance` were extracted to a scratch file with `answer`,
`explain` and `patterns` stripped out; each question was solved from the stem alone
(sympy/numpy/exact fractions for the quantitative ones); only then were the stored keys
read and compared. Grading semantics were confirmed against `js/quiz.js:117-124`
(`Math.abs(val - q.answer) <= tol` for numeric; `given === q.answer` for MC;
`q.patterns[given] || null` for diagnosis).

**Result: 35/35 keys agree with my independent answers. 0 wrong keys.**
Three secondary defects found (one tolerance, one `explain`, one presentation).

---

## 1. `content/foundation-companion/algebra/lesson-01-completing-the-square.html`
Quiz `fc-algebra-l01-check`

| Q | My independent answer | Stored key | Verdict |
|---|---|---|---|
| 1 | `2(x²−6x)+7 = 2[(x−3)²−9]+7 = 2(x−3)²−11` → choice **[0]** | 0 | **agree** |
| 2 | π = (100−2Q)Q−20Q−50 = −2Q²+80Q−50; π′=0 → **Q\*=20** (π=750) | 20 | **agree** |
| 3 | The square-root step (`u²=k` has two solutions) → choice **[0]** | 0 | **agree** |
| 4 | `(x−3)²+4`, no real roots, min 4 at x=3 → choice **[0]** | 0 | **agree** |
| 5 | b\* = 66/28 = 33/14 = 2.357142857 → **2.3571** (4 dp) | 2.3571 | **agree** |

Cross-check on Q5: 33/14 is also S_xy/S_xx = (2+10+21)/(1+4+9), and
S(b)=Σy²−2bΣxy+b²Σx² = 78−66b+14b² reproduces the stated quadratic exactly.

`explain` checks: Q1 distractor diagnoses verified (choice 1 = forgetting to multiply
the compensating −9 by the outer 2 → −9+7 = −2 ✓; choice 2 = halving the original −12 ✓;
choice 3 = leaving the 2 inside ✓). Q2 traps verified: 25 maximises revenue
(100−4Q=0) ✓, 40 is where π returns to −50 ✓. Q5 completion of the square gives
minimum 3/14 = 0.2143 ✓. Tolerances 0.01 / 0.001 exclude every named trap.
`patterns` arrays: length 4 = 4 choices, `null` at the keyed index, all ids resolve.

## 2. `content/foundation-companion/algebra/lesson-02-polynomials-factor-theorem.html`
Quiz `fc-algebra-l02-check`

| Q | My independent answer | Stored key | Verdict |
|---|---|---|---|
| 1 | Divisor x+2 ⇒ a=−2; P(−2) = −24+8+14+5 = **3** | 3 | **agree** |
| 2 | Factor theorem is an iff → choice **[0]** | 0 | **agree** |
| 3 | Insert the missing 0x²; quadratic divisor ⇒ remainder `Rx+S` → choice **[0]** | 0 | **agree** |
| 4 | Multiplicity 2 ⇒ touches and turns back → choice **[0]** | 0 | **agree** |
| 5 | Must have deg N < deg D → choice **[0]** | 0 | **agree** |

`explain` checks: Q1 trap P(+2) = 24+8−14+5 = 23 ✓ and is excluded by tol 0.001.
Q3 explain's claim that the divisor equals 2 at x=1 ✓ and has discriminant 1−8 = −7 ✓.
Q4: (x−3)²(x+2) expands to x³−4x²−3x+18, matching the stem ✓.
`patterns` arrays all well-formed; all ids resolve.

## 3. `content/foundation-companion/exponents-logs/lesson-01-log-linearisation-elasticities.html`
Quiz `fc-exponents-logs-l01-check`

| Q | My independent answer | Stored key | Verdict |
|---|---|---|---|
| 1 | (1.15)(0.90)−1 = **0.035** | 0.035 | **agree** |
| 2 | log-lin: ≈8%, exactly 100(e^0.08−1)=8.33% → choice **[0]** | 0 | **agree** |
| 3 | Growth factors multiply; ln turns product into sum → choice **[0]** | 0 | **agree** |
| 4 | (1+0.06/12)¹²−1 = 0.06167781 → **0.0617** (4 dp) | 0.0617 | **agree** |
| 5 | Log returns + zero serial correlation kills the covariance terms → choice **[0]** | 0 | **agree** |

`explain` checks: Q1 ln1.15+ln0.90 = 0.139762−0.105361 = 0.034401 ✓ and e^0.034401−1 = 0.035 ✓.
Q2 100(e^0.08−1) = 8.3287 ≈ 8.33 ✓.

> **DEFECT B-q-fc-misc-001 — Q4 tolerance admits the continuous-compounding trap.**
> See findings below.

`patterns` arrays all well-formed; all ids resolve.

## 4. `content/foundation-companion/functions-graphs/lesson-01-rational-functions-asymptotes.html`
Quiz `fc-functions-graphs-l01-check`

| Q | My independent answer | Stored key | Verdict |
|---|---|---|---|
| 1 | (x−1)(x+1)/[(x−2)(x+1)] ⇒ VA at x=2, hole at x=−1 → choice **[0]** | 0 | **agree** |
| 2 | Equal degrees ⇒ y = 3/2 → choice **[0]** | 0 | **agree** |
| 3 | (x²+4x+1)÷(x+1) = x+3 remainder −2 ⇒ **a = 3** | 3 | **agree** |
| 4 | Hole at x=3, height (x+3)/(x+4) = 6/7 = **0.857142857** | 0.857142857 | **agree** |
| 5 | Yes; (3x²−6x)/(x²+4) meets y=3 at x=−2 → choice **[0]** | 0 | **agree** |

`explain` checks: Q1 hole height (−1−1)/(−1−2) = 2/3 ✓. Q2 distractor −5/7 is indeed the
ratio of the wrong pair of coefficients ✓. Q3 verification (x+3)(x+1)−2 = x²+4x+1 ✓; the
named trap 4 is excluded by tol 0.001. Q5 crossing solved independently: −6x = 12 ⇒ x = −2,
f(−2) = 24/8 = 3 ✓.

> **B-q-fc-misc-003 (minor) — Q4 stem asks for four decimal places but the key stores
> 0.857142857**, which is what the "The answer is …" feedback string prints. See below.

`patterns` arrays all well-formed; all ids resolve.

## 5. `content/foundation-companion/limits-continuity/lesson-01-continuity-theorems.html`
Quiz `fc-limits-continuity-l01-check`

| Q | My independent answer | Stored key | Verdict |
|---|---|---|---|
| 1 | ε first, δ built in response → choice **[0]** | 0 | **agree** |
| 2 | 4\|x−3\| < 0.02 ⇒ **δ = 0.005** | 0.005 | **agree** |
| 3 | Removable; limit 6, g(3) undefined → choice **[0]** | 0 | **agree** |
| 4 | IVT needs continuity on the whole closed interval; pole at 0.5 → choice **[0]** | 0 | **agree** |
| 5 | 0.2/2ᵏ < 0.001 ⇒ 2ᵏ > 200 ⇒ **k = 8** (2⁷ ⇒ 0.0015625; 2⁸ ⇒ 0.00078125) | 8 | **agree** |

`explain` checks: Q1's worked example δ=ε/5 for f(x)=5x−3 ✓. Q2's trap 0.08 (multiplying
instead of dividing) is excluded by tol 0.0005. Q4's endpoint values f(0)=−2, f(1)=2 ✓,
and the claim that no such c exists ✓. Q5 tolerance 0.4 spans [7.6, 8.4] — admits only
the integer 8; the near-miss 7 is excluded.
`patterns` arrays all well-formed; all ids resolve.

## 6. `content/foundation-companion/linear-algebra.html`
Quiz `fc-linear-algebra-check`

| Q | My independent answer | Stored key | Verdict |
|---|---|---|---|
| 1 | col₂ = 2·col₁ ⇒ rank **1** → choice **[1]** | 1 | **agree** |
| 2 | tr=7, det=6 ⇒ λ²−7λ+6=0 ⇒ **6 and 1** → choice **[0]** | 0 | **agree** |
| 3 | Σw = (3,3); wᵀΣw = **6** | 6 | **agree** |
| 4 | (a·y)/(a·a) = 10/5 = **2** | 2 | **agree** |
| 5 | Sylvester: a₁₁>0 and det A>0 → choice **[0]** | 0 | **agree** |

`explain` checks: Q3's expansion 2+2+2 = 6 ✓. Q4's residual orthogonality check
(2,−1)·(1,2) = 0 ✓. Q5's counter-examples verified: [[1,2],[2,1]] has eigenvalues 3, −1
with trace 2 ✓; −I has det 1 with both eigenvalues −1 ✓.

> **DEFECT B-q-fc-misc-002 — Q2 `explain` calls 10 "the determinant" two sentences after
> computing det = 6.** See findings below.

Q1 note (not a defect): `patterns` is `[null, null, 'conditions-ignored', 'notation-misread']`
with the key at index 1, so there is a second `null` at index 0. This is permitted — the
engine reads `q.patterns[given] || null` (`js/quiz.js:124`), it never infers the key from
the null — and the same shape is used deliberately in `js/onboarding.js:39,49`. Array
length 4 matches 4 choices and the keyed index is `null` as required.

## 7. `content/foundation-companion/integration/lesson-10-improper-type-ii-and-failures.html`
Quiz `fc-integration-l10-check`

| Q | My independent answer | Stored key | Verdict |
|---|---|---|---|
| 1 | ∫₀¹x^(−p)dx converges iff **p < 1** → choice **[0]** | 0 | **agree** |
| 2 | [2√x]₀⁹ = **6** | 6 | **agree** |
| 3 | Diverges; pole at x=1 inside the interval, FTC inapplicable → choice **[0]** | 0 | **agree** |
| 4 | ∫₀¹ c·x^(−1/2)dx = 2c = 1 ⇒ **c = 0.5** | 0.5 | **agree** |
| 5 | E[X] = ∫₁^∞ dx/x diverges → choice **[0]** | 0 | **agree** |

`explain` checks: Q1's truncated antiderivative 1/(1−p) − t^(1−p)/(1−p) ✓ and the p=1
log case ✓. Q2's cross-check 9^(1/2)/(1/2) = 6 ✓. Q3's right-hand piece
−1/2 + 1/(t−1) → +∞ ✓ and the positivity tell ✓. Q5's median claim: F(x)=1−1/x, so
F(2)=0.5 ✓; the density check ∫₁^∞ x^(−2)dx = 1 ✓. Tolerances 0.01/0.001 exclude the
obvious half-value traps (3 for Q2, 1 for Q4).
`patterns` arrays all well-formed; all ids resolve.

---

## Global structural checks

* All 21 MC `answer` indices are in range for their `choices` array.
* All 21 `patterns` arrays have length equal to their `choices` array.
* All 21 `patterns` arrays carry `null` at the keyed index.
* All pattern ids used (`algebra-slip`, `notation-misread`, `conditions-ignored`,
  `sign-error`, `units-scaling`, `probability-misinterpretation`) and all singular
  numeric `pattern` ids (`algebra-slip`, `sign-error`, `compounding-convention`,
  `conditions-ignored`) resolve in `data/mistake-patterns.js`.
* 14 numeric questions: every one had its named traps tested against
  `Math.abs(val - answer) <= tolerance`. Only one fails (finding 001).

---

## Findings

### B-q-fc-misc-001 — medium — confirmed defect
**File:** `content/foundation-companion/exponents-logs/lesson-01-log-linearisation-elasticities.html`
**Location:** quiz `fc-exponents-logs-l01-check`, Q4 (effective annual rate), `tolerance` field.

The key is `answer: 0.0617`, `tolerance: 0.0002`. The grader accepts anything within
[0.0615, 0.0619]. The continuously-compounded value `e^0.06 − 1 = 0.0618365` sits
0.00013655 from the key, so **it is graded correct** — yet the question's own `explain`
text names it as a wrong method: *"answering e^{0.06} − 1 = 0.061837 treats a
monthly-compounded rate as continuously compounded, which is close but is a different
account."* The whole point of the question is the compounding convention (it is tagged
`pattern: 'compounding-convention'`), and the tolerance lets the convention error through.

The other named trap, 0.06, is correctly excluded (distance 0.0017).

**Fix:** tighten `tolerance` from `0.0002` to `0.0001`. Verified: this excludes 0.0618365
(distance 0.00013655 > 0.0001) while still accepting the unrounded exact value
0.06167781 (distance 0.0000222 < 0.0001) and the requested 4-dp answer 0.0617.

### B-q-fc-misc-002 — low — confirmed defect (explain text)
**File:** `content/foundation-companion/linear-algebra.html`
**Location:** quiz `fc-linear-algebra-check`, Q2 (eigenvalues of [[5,2],[2,2]]), `explain`.

The explanation computes `determinant = 5·2 − 2·2 = 10 − 4 = 6`, then two sentences later
says of distractor [1]: *"The pair 7 and 10 reports the trace and determinant themselves."*
The determinant is 6, not 10. 10 is the product of the diagonal entries — i.e. the
determinant computed **without** subtracting the off-diagonal product, which is precisely
the mistake that generates that distractor. As written the sentence contradicts the
explanation's own arithmetic and, worse, re-teaches det = a₁₁a₂₂.

The keyed answer (index 0, "6 and 1") is correct; only the explanation is wrong.

**Fix:** replace "reports the trace and determinant themselves" with something like
"reports the trace and the product of the diagonal entries — the determinant with the
off-diagonal product forgotten".

### B-q-fc-misc-003 — low — optional improvement
**File:** `content/foundation-companion/functions-graphs/lesson-01-rational-functions-asymptotes.html`
**Location:** quiz `fc-functions-graphs-l01-check`, Q4, `answer` field.

The stem says *"Give its y-coordinate to four decimal places"* but stores
`answer: 0.857142857`. Grading is unaffected (`tolerance: 0.001` accepts 0.8571), but
`js/quiz.js:128` prints the raw key in the feedback — a student who correctly followed the
instruction and typed 0.8571 and got it wrong for some other reason would be told "The
answer is 0.857142857", in a format the stem told them not to use. The sibling question
`fc-algebra-l01-check` Q5 uses the same "four decimal places" phrasing and correctly
stores the rounded `2.3571`, so this is an inconsistency with the platform's own
convention rather than a matter of taste.

**Fix:** store `answer: 0.8571` (tolerance 0.001 still accepts the exact 6/7 = 0.857143,
distance 0.0000429).
