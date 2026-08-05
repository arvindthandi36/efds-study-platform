# Stage B quiz-pass fixes — scope Q3

All 5 defects in the brief applied. No answer index, `choices` length, `patterns` length,
`answer` value or `tolerance` was changed anywhere in this scope (the brief specified no
tolerance changes). Structural equality against `HEAD` verified programmatically for all
five files: for every question, the tuple `(answer, tolerance, len(choices), len(patterns))`
is byte-for-byte unchanged. Every touched JSON block re-parses with `json.loads`.

---

## B-q-y2-econ2-001 — applied

- **File:** `/Users/arvindthandi/efds-study-platform/content/year-2/econometrics-2/lesson-02-ar-ma-arma-box-jenkins.html`
- **Location:** line 675, quiz `y2-econometrics-2-l02-check`, `questions[1]` (correlogram identification), `explain` field
- **Anchor check:** the substring occurred exactly once in the file before editing.

**Old string (replaced substring):**

```
Its PACF does not cut off: an invertible MA(1) is an AR(\\(\\infty\\)) with weights \\(-(-\\theta)^j\\), so the partial autocorrelations decay with alternating signs, exactly the \\(-0.09, -0.10, +0.09\\) pattern shown.
```

**New string:**

```
Its PACF does not cut off but trails away, here to \\(-0.09, -0.10, +0.09\\) — small, sign-varying values that decay rather than stopping. (In the \\(q=1\\) special case the algebra is explicit: an invertible MA(1) is an AR(\\(\\infty\\)) with weights \\(-(-\\theta)^j\\), so its partial autocorrelations decay with strictly alternating signs.)
```

Both halves of the brief's instruction are covered: the claim about the stem's numbers is
now MA(2)-correct ("trails away … sign-varying … decay rather than stopping", no assertion
of alternation and no assertion of monotone decay), and the `-(-\theta)^j` illustration is
retained but explicitly labelled as the `q=1` special case rather than as a description of
the stem's PACF.

**Post-edit verification**

- JSON block re-parses (`id: y2-econometrics-2-l02-check`).
- Em dash preserved as U+2014 (both the pre-existing one after "share no shocks" and the new
  one before "small, sign-varying"); confirmed by codepoint inspection of the line.
- Double-backslash `\\(` form preserved throughout (JSON quiz block).
- `answer: 1`, `choices` length 4, `patterns` length 4 unchanged.
- Rest of the `explain` (the AR(2)/ARMA(1,1)/random-walk sentence) untouched.

---

## B-q-y2-or-001 — applied

- **File:** `/Users/arvindthandi/efds-study-platform/content/year-2/operations-research/lesson-04-lagrange-kkt.html`
- **Location:** line 477, quiz `y2-operations-research-l04-check`, question 2 (`mc`, complete KKT system), final clause of `explain`
- **Anchor check:** `nabla U=(4,1)` occurred exactly once in the file.

**Old string:**

```
at the corner in question 1, \\(\\nabla U=(4,1)\\neq\\mathbf{0}\\).
```

**New string:**

```
at the corner in question 1, \\(\\nabla U=(2,1)\\neq\\mathbf{0}\\).
```

**Post-edit verification**

- Arithmetic: question 1 defines `U(x,y)=8x−x²+y−3y²` with corner optimum `(3,0)`, so
  `∇U(3,0) = (8−2·3, 1−6·0) = (2,1)`. This now agrees with question 1's own `explain` on
  the same page, which computes `λ = U_x(3,0) = 8−6 = 2`.
- JSON block re-parses. `answer: 0`, `choices` length 4, `patterns` length 4 unchanged.
- Grading unaffected — explain text only.

---

## B-q-y2-or-002 — applied

- **File:** `/Users/arvindthandi/efds-study-platform/content/year-2/operations-research/lesson-05-dynamic-programming-bellman.html`
- **Location:** line 644, quiz `y2-operations-research-l05-check`, question 3, `explain`
- **Anchor check:** `4.32` occurred exactly once in the file, on this line.

**Old string:**

```
Answering 4.32 computes only one extra period;
```

**New string:**

```
Answering 7.68 computes only one extra period;
```

Took the brief's first option (relabel the number to match the named mistake) rather than
the second (rewrite the sentence to describe the 1−β mix-up), as it is the smaller change
and keeps the companion clause about 3.68 parallel.

**Post-edit verification (python3)**

| expression | value |
|---|---|
| `r + rβ` = 4 + 4(0.92) — "one extra period" | **7.68** |
| `rβ` = 4(0.92) — "discounts the current payoff" | 3.68 (unchanged clause, correct) |
| `r(1 + (1−β))` = 4 + 0.32 | 4.32 (the old figure — a different error) |
| `r/(1−β)` = 4/0.08 | 50.0 (the key) |

- JSON block re-parses. `answer: 50`, `tolerance: 0.05` unchanged.
- Grading rule `|val − 50| ≤ 0.05`: 50 → PASS; 7.68 → FAIL; 4.32 → FAIL; 3.68 → FAIL.
  Distractor status of the new figure is the same as the old one, so grading is unaffected.

---

## B-q-y3-fe-001 — applied

- **File:** `/Users/arvindthandi/efds-study-platform/content/year-3/financial-engineering-and-stochastic-calculus/lesson-05-risk-neutral-valuation-monte-carlo.html`
- **Location:** line 585, quiz `y3-financial-engineering-and-stochastic-calculus-l05-check`, question 1 (risk-neutral probability), `pattern` field
- **Anchor check:** `"pattern": "wrong-limits"` occurred exactly once in the file.

**Old string:**

```
      "answer": 0.518519, "tolerance": 0.0005,
      "pattern": "wrong-limits",
```

**New string:**

```
      "answer": 0.518519, "tolerance": 0.0005,
      "pattern": "algebra-slip",
```

(The `answer`/`tolerance` line is included only to make the anchor unambiguous; it is
identical on both sides and was not modified.)

**Post-edit verification**

- Replacement id exists: `data/mistake-patterns.js` line 14 —
  `{ id: 'algebra-slip', name: 'Algebra mistakes', … revisionTopics: ['algebra'] }`.
- Matches the structurally identical hedge-ratio question on lesson 01
  (`content/year-3/financial-engineering-and-stochastic-calculus/lesson-01-…`, line 491),
  which is tagged `"pattern": "algebra-slip"`.
- JSON block re-parses. `answer: 0.518519` and `tolerance: 0.0005` unchanged.
- Grading rule `|val − 0.518519| ≤ 0.0005`: 0.518519 → PASS; 0.5185 → PASS; 0.5186 → PASS;
  the inverted-fraction trap 1.928571 → FAIL. Unchanged by this edit (metadata only).

---

## B-q-y3-ipm-001 — applied (option (a): explain made honest about the rounding)

- **File:** `/Users/arvindthandi/efds-study-platform/content/year-3/investment-and-portfolio-management/lesson-05-fixed-income-risk-var-attribution.html`
- **Location:** line 745, quiz `y3-investment-and-portfolio-management-l05-check`, question 4 (expected shortfall), `explain`
- **Anchor check:** the substring occurred exactly once in the file.

Chose option (a) over option (b): option (b) would have altered the stem's `φ(2.326348)=0.026652`,
which is the value the surrounding page uses in at least seven other places (lines 39, 226,
250, 253, 264, 648, 681, 697), so raising it only inside the quiz would have created a new
inconsistency. Option (a) confines the change to the explain string.

**Old string:**

```
The multiplier is \\(\\phi(z)/(1-\\alpha)=0.026652/0.01=2.665214\\), so \\(\\mathrm{ES}_{99}=70{,}546.44\\times2.665214=£188{,}021.37\\).
```

**New string:**

```
The multiplier is \\(\\phi(z)/(1-\\alpha)=0.026652/0.01=2.6652\\), or \\(2.6652134\\) with \\(\\phi\\) unrounded, so \\(\\mathrm{ES}_{99}=70{,}546.44\\times2.6652134=£188{,}021.32\\).
```

Deviation from the brief's literal suggested text: the brief wrote the unrounded multiplier
as `2.665213` and the product as `£188,021.32`, but `70546.44 × 2.665213 = 188021.28899`,
which rounds to £188,021.29, not £188,021.32 — i.e. that pairing would have replaced one
false identity with another. Using `2.6652134` (the true `φ(z)/0.01 = 2.66521343937…`
truncated to 8 s.f.) makes both stated equalities true and lands on the brief's intended
£188,021.32.

**Post-edit verification (python3)**

- `φ(2.326348) = exp(−z²/2)/√(2π) = 0.02665213439371978`, so `φ(z)/0.01 = 2.665213439…`.
- `0.026652/0.01 = 2.6652` exactly — the first stated equality is now true.
- `70546.44 × 2.6652134 = 188021.317210296` → **£188,021.32** — the second stated equality
  is now true to the quoted precision.
- Nearest pound of that product is 188021, i.e. the stored key.
- The trailing `1.145665` ratio was left untouched: with the unrounded multiplier the ratio
  is `2.665213439/2.326348 = 1.1456641`, which the page rounds to 1.145665 in all seven
  other places; the brief's prescribed edit did not cover this clause, so it was left alone
  under minimality.
- `£` preserved as U+00A3 in both occurrences on the line.

**Grading arithmetic — `answer: 188021`, `tolerance: 80` (UNCHANGED, no tolerance edit in this scope)**

Rule `|val − 188021| ≤ 80`:

| value | source | result |
|---|---|---|
| 188021 | stored key | PASS (0 ≤ 80) |
| 188021.32 | unrounded φ, full precision | PASS (0.32 ≤ 80) |
| 188020.371888 | stem's rounded φ = 0.026652 followed literally | PASS (0.628 ≤ 80) |
| 188020 | that value to nearest pound | PASS (1 ≤ 80) |

Both the key and the stem-literal computation grade as correct, as before. No answer-key or
tolerance change was needed or made.

---

## Files touched

1. `/Users/arvindthandi/efds-study-platform/content/year-2/econometrics-2/lesson-02-ar-ma-arma-box-jenkins.html`
2. `/Users/arvindthandi/efds-study-platform/content/year-2/operations-research/lesson-04-lagrange-kkt.html`
3. `/Users/arvindthandi/efds-study-platform/content/year-2/operations-research/lesson-05-dynamic-programming-bellman.html`
4. `/Users/arvindthandi/efds-study-platform/content/year-3/financial-engineering-and-stochastic-calculus/lesson-05-risk-neutral-valuation-monte-carlo.html`
5. `/Users/arvindthandi/efds-study-platform/content/year-3/investment-and-portfolio-management/lesson-05-fixed-income-risk-var-attribution.html`

`git diff` over these five paths shows exactly five changed lines, one per defect, with no
collateral edits. `data/generated.js` and `data/assessments.js` were not touched and
`tools/build.py` was not run.
