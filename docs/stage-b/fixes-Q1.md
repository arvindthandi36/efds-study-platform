# Stage B quiz-pass fixes — scope Q1

Applied 5 of 5 defects from `scratchpad/qfix/Q1.md`. No `answer` index, `choices` length or `patterns` array length was changed. `data/generated.js` and `data/assessments.js` untouched; `tools/build.py` not run.

Grader rule used throughout for numeric verification (js/quiz.js:118):
`ok = raw !== '' && isFinite(val) && Math.abs(val - q.answer) <= tol;`

---

## B-q-fc-misc-001 [medium] — tolerance admits the continuous-compounding trap

- **File:** `content/foundation-companion/exponents-logs/lesson-01-log-linearisation-elasticities.html`
- **Location:** line 353, quiz `fc-exponents-logs-l01-check`, Q4 (effective annual rate)
- **Status:** applied (1 edit)

**Old string**

```
      "answer": 0.0617, "tolerance": 0.0002,
```

**New string**

```
      "answer": 0.0617, "tolerance": 0.0001,
```

Anchor was unique in the file (the only other numeric tolerance, line 336, is `"answer": 0.035, "tolerance": 0.0005` and was not touched).

**Tolerance arithmetic** (python3, `abs(val - 0.0617) <= tol`, tol = 0.0001):

| value | what it is | distance from key | verdict |
|---|---|---|---|
| 0.0617 | keyed 4-dp answer (the requested form) | 0.00000000 | PASS |
| 0.06167781186449828 | exact `(1 + 0.06/12)**12 - 1` | 0.00002219 | PASS |
| 0.06168 | 5-dp rounding | 0.00002000 | PASS |
| 0.06183654654535964 | trap `e**0.06 - 1` (continuous compounding) | 0.00013655 | **FAIL (now rejected)** |
| 0.061837 | the same trap as printed in the explain text | 0.00013700 | **FAIL** |
| 0.06 | trap: nominal read as effective | 0.00170000 | FAIL (already rejected before) |

Note on marginal input: `0.0618` (the trap rounded to 4 dp) evaluates to distance `0.00010000000000000287` in IEEE-754, which is `> 0.0001`, so it also fails — same result in JS as in python3.

**Post-edit verification:** the quiz JSON block re-parses; Q4 now reads `answer 0.0617`, `tolerance 0.0001`, `pattern compounding-convention` (pattern unchanged).

---

## B-q-fc-misc-002 [low] — explain calls 10 the determinant after computing det = 6

- **File:** `content/foundation-companion/linear-algebra.html`
- **Location:** line 249, quiz `fc-linear-algebra-check`, Q2 (eigenvalues of [[5,2],[2,2]]), `explain`
- **Status:** applied (1 edit)

**Old string**

```
The pair \\(7\\) and \\(10\\) reports the trace and determinant themselves;
```

**New string**

```
The pair \\(7\\) and \\(10\\) reports the trace and the product of the diagonal entries — the determinant with the off-diagonal product forgotten;
```

**Post-edit verification:** JSON block re-parses. `answer` still `0`, `choices` still 4 entries, `patterns` still `[null, "notation-misread", "algebra-slip", "sign-error"]` (unchanged). The inserted dash is U+2014 (em dash), confirmed by codepoint check (`0x2014`); double-backslash `\\(` form preserved inside the JSON string. Rest of the sentence, including the trailing "a sign flip in the characteristic polynomial produces the negated pair.", is byte-identical.

---

## B-q-fc-multivariable-002 [low] — English word inside KaTeX delimiters

- **File:** `content/foundation-companion/multivariable/lesson-01-surfaces-level-curves.html`
- **Location:** line 246, quiz `fc-multivariable-l01-check`, Q5, `explain`
- **Status:** applied (1 edit)

**Old string**

```
Values change when you move \\(across\\) level curves,
```

**New string**

```
Values change when you move <em>across</em> level curves,
```

**Post-edit verification:** JSON block re-parses; the explain now reads "Values change when you move `<em>across</em>` level curves, and contour spacing measures...". This matches the convention already used in the lesson prose at line 150 of the same file (`what changes <em>across</em> level curves is the value`), which was left untouched. No other math segment in the file was altered; the em dash earlier in the same string (U+2014) is preserved.

---

## B-q-fc-multivariable-001 [medium] — wrong trap value attributed to the exponent-swap error

- **File:** `content/foundation-companion/multivariable/lesson-04-multivariable-chain-rule.html`
- **Location:** line 335, quiz `fc-multivariable-l04-check`, Q4 (growth accounting, Y = A K^0.3 L^0.7)
- **Status:** applied (1 edit)

**Old string**

```
\\(3.5\\) from applying \\(\\alpha\\) to the wrong input.
```

**New string**

```
\\(5.1\\) from applying \\(\\alpha\\) to the wrong input.
```

**Arithmetic check** (python3, with g_A = 1, g_K = 5, g_L = 2):

- keyed: `1 + 0.3*5 + 0.7*2 = 3.9` (matches stored `answer: 3.9`)
- exponents applied to the wrong inputs: `1 + 0.7*5 + 0.3*2 = 5.1` — the value the named error actually produces
- unweighted sum: `1 + 5 + 2 = 8` (the first trap in the same sentence, verified correct)
- `0.7*5 = 3.5` is an isolated term, not a total, so the old text pointed at an unreachable answer

**Post-edit verification:** JSON block re-parses; `answer` still `3.9` and `tolerance` still `0.01`, `pattern` still `algebra-slip`. The first trap sentence ("An answer of \\(8\\) comes from adding the raw growth rates unweighted") is unchanged.

---

## B-q-fc-optimisation-002 [low] — integration-substitution pattern tagged on Python distractors

- **File:** `content/foundation-companion/optimisation/lesson-06-numerical-optimisation-python.html`
- **Location:** quiz `fc-optimisation-l06-check` (script block starting line 490); Q1 `patterns[1]` (line 499, the "1.0" distractor) and Q2 `patterns[3]` (line 505, "The loop needs more iterations")
- **Status:** applied (2 edits)

Replacement ids confirmed present in `data/mistake-patterns.js` before editing:
- `code-syntax` (line 18, "Code syntax mistakes")
- `conditions-ignored` (line 13, "Using formulas without checking conditions")

**Edit 1 — Q1 (old string, unique in file)**

```
      "patterns": [null, "wrong-limits", "conditions-ignored", "code-syntax"],
```

**New string**

```
      "patterns": [null, "code-syntax", "conditions-ignored", "code-syntax"],
```

**Edit 2 — Q2 (old string, unique in file)**

```
      "patterns": [null, "conditions-ignored", "notation-misread", "wrong-limits"],
```

**New string**

```
      "patterns": [null, "conditions-ignored", "notation-misread", "conditions-ignored"],
```

**Post-edit verification:** JSON block re-parses; both arrays still have length 4 with `null` in slot 0, and both `answer` values are still `0` with 4 choices each. `wrong-limits` no longer appears anywhere in this file, so no distractor in this Python lesson can now surface substitution/definite-integration advice or push those topics into the revision queue (js/engine.js:373-382).

Repeated ids within one `patterns` array (`code-syntax` twice in Q1, `conditions-ignored` twice in Q2) match existing platform usage elsewhere in scope, e.g. `["units-scaling","units-scaling","units-scaling"]` in `fc-exponents-logs-l01-check` Q2 and `[null,"conditions-ignored","conditions-ignored","conditions-ignored"]` in Q4 of this same quiz.

The brief's parenthetical noting that a dedicated off-by-one / loop-count pattern would be the cleanest fix was **not** acted on: adding an entry to `data/mistake-patterns.js` is a taxonomy change outside this scope.

---

## Whole-scope verification

- All five edited files: every `<script type="application/json">` quiz block re-parses with `json.loads` (ids `fc-exponents-logs-l01-check`, `fc-linear-algebra-check`, `fc-multivariable-l01-check`, `fc-multivariable-l04-check`, `fc-optimisation-l06-check`).
- `git diff -U0` over the five files shows exactly 6 changed lines and nothing else. Other modified paths in `git status` predate this scope and were not touched here.
- No element ids, URLs, `answer` indices, `choices` lengths or `patterns` array lengths changed.
