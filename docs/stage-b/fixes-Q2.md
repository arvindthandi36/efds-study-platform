# Stage B quiz-pass fixes — scope Q2

Applied 2026-08-05. Five defects in the Q2 brief, all applied. No `answer` index, `choices` length or `patterns` array length was altered. `data/generated.js` and `data/assessments.js` untouched; `tools/build.py` not run.

Grader rule used for every tolerance check (`js/quiz.js:118`):

```js
ok = raw !== '' && isFinite(val) && Math.abs(val - q.answer) <= tol;
```

---

## B-q-fc-statinf-001 — applied [low]

- **File:** `/Users/arvindthandi/efds-study-platform/content/foundation-companion/statistical-inference/lesson-04-confidence-intervals.html`
- **Location:** line 415, quiz `fc-statistical-inference-l04-check`, question index 3, `explain` field
- **Anchor check:** `grep -c "0.5041"` → 1 (unique in file); `grep -c "the half-width at 0.5041, missing the requirement"` → 1

**Old string**

```
49 would leave the half-width at 0.5041, missing the requirement
```

**New string**

```
49 would leave the half-width at 0.5040, missing the requirement
```

**Verification**

- Arithmetic: `1.95996 * 1.80 / sqrt(49) = 3.527928 / 7 = 0.5039897142857143` → **0.5040** to 4 dp. (With the fuller `z = 1.959964`: `0.5039907` → still 0.5040.)
- Sanity on the keyed answer, unchanged: `h(50) = 0.4989244 < 0.50`, so 50 is still the smallest n that meets the requirement; `n = (1.95996*1.80/0.50)^2 = 49.78510` confirms the surrounding text.
- Post-edit: `"0.5040" in explain` → True, `"0.5041" not in explain` → True.
- Quiz JSON re-parsed: OK, `id = fc-statistical-inference-l04-check`, 5 questions. `answer` still 50, `tolerance` still 0.5.
- Diff: exactly one line changed (415).

---

## B-q-y1-mathfound-002 — applied [medium]

- **File:** `/Users/arvindthandi/efds-study-platform/content/year-1/mathematical-foundations/lesson-03-sequences-series-taylor.html`
- **Location:** line 584, quiz `y1-mathematical-foundations-l03-check`, question index 2 (growing perpetuity)
- **Anchor check:** `grep -c '"answer": 7142.857143, "tolerance": 0.01,'` → 1

**Old string**

```
      "answer": 7142.857143, "tolerance": 0.01,
```

**New string**

```
      "answer": 7142.857143, "tolerance": 0.5,
```

**Verification — grader arithmetic at `answer = 7142.857143`, `tol = 0.5`**

| Candidate | \|val − answer\| | ≤ 0.5? |
|---|---|---|
| exact key 7142.857143 | 0.000000 | PASS |
| 2 dp 7142.86 | 0.002857 | PASS |
| 1 dp 7142.9 | 0.042857 | PASS |
| nearest pound 7143 | 0.142857 | **PASS** (was FAIL under 0.01 — the defect) |
| trap `C/r` 4166.67 | 2976.187143 | FAIL |
| trap D1-instead-of-D0 `250(1.025)/0.035 = 7321.428571` | 178.571428 | FAIL |
| trap g/r swap −7142.857143 | 14285.714286 | FAIL |

(Truncation 7142 gives 0.857143 → FAIL, which is correct: it is not a rounding of the answer.)

- Chose the brief's first option (0.5), matching `content/year-2/corporate-finance-and-capital-markets.html` perpetuity item. Stem left unmodified.
- `pattern` unchanged (`compounding-convention`); `answer` unchanged.
- Quiz JSON re-parsed: OK, `id = y1-mathematical-foundations-l03-check`, 5 questions.
- Diff: exactly one line changed (584).

---

## B-q-y1-mathfound-001 — applied [medium]

- **File:** `/Users/arvindthandi/efds-study-platform/content/year-1/mathematical-foundations/lesson-06-probability-modelling.html`
- **Location:** line 458, quiz `y1-mathematical-foundations-l06-check`, question index 0 (Bayes / base rate)
- **Anchor check:** `grep -c '"answer": 0.1091, "tolerance": 0.002,'` → 1

**Old string**

```
      "answer": 0.1091, "tolerance": 0.002,
```

**New string**

```
      "answer": 0.1091, "tolerance": 0.0005,
```

**Verification — grader arithmetic at `answer = 0.1091`, `tol = 0.0005`**

| Candidate | \|val − answer\| | ≤ 0.0005? |
|---|---|---|
| exact 6/55 = 0.10909091 | 0.0000091 | PASS |
| stem-requested 4 dp 0.1091 | 0.0000000 | PASS |
| 5 dp 0.10909 | 0.0000100 | PASS |
| 3 dp 0.109 | 0.0001000 | PASS |
| **trap** dropping P(not D): 0.018/0.168 = 0.10714286 | 0.0019571 | **FAIL** |
| trap rounded 0.1071 | 0.0020000 | FAIL |
| reversed conditional 0.9 | 0.7909000 | FAIL |
| prior 0.02 | 0.0891000 | FAIL |

Under the old `tol = 0.002` the trap value 0.10714286 graded **PASS** (0.0019571 ≤ 0.002) — that was the defect. It now fails.

- Correct method re-derived independently: `P(+) = 0.9(0.02) + 0.15(0.98) = 0.018 + 0.147 = 0.165`; `P(D|+) = 0.018/0.165 = 6/55 = 0.1090909`, agreeing with the stored key.
- `answer`, `explain` and `pattern` (`probability-misinterpretation`) unchanged.
- Quiz JSON re-parsed: OK, `id = y1-mathematical-foundations-l06-check`, 5 questions.
- Diff: exactly one line changed (458).

---

## B-q-y1-probstat-001 — applied [low]

- **File:** `/Users/arvindthandi/efds-study-platform/content/year-1/probability-and-statistics/lesson-06-correlation-to-regression.html`
- **Location:** line 541, quiz `y1-probability-and-statistics-l06-check`, question index 0, `explain` field (final clause)
- **Anchor check:** `grep -c 'answering 0.8 inverts the ratio and computes the regression of'` → 1 (line 541 only)

**Old string** (trailing fragment of the `explain`; file bytes carry double-backslash `\\(` because this sits inside a JSON quiz block)

```
answering 0.8 inverts the ratio and computes the regression of \\(x\\) on \\(y\\) instead."
```

**New string**

```
answering 0.8 inverts the ratio to \\(S_{xx}/S_{xy}\\); note this is NOT the regression of \\(x\\) on \\(y\\), whose slope is \\(S_{xy}/S_{yy}=100/248=0.403226\\) — the product of the two genuine slopes is \\(r^{2}=0.504032\\), not 1."
```

**Verification**

- Character forms: double-backslash `\\(` / `\\)` preserved throughout (JSON quiz block, not HTML prose). The dash introduced is em dash **U+2014**, matching the only non-ASCII character already present in this quiz block (`[0x2014]`).
- Arithmetic: `S_xy/S_yy = 100/248 = 0.4032258…` → 0.403226 (6 dp); `1.25 × 0.403226 = 0.5040323…` → 0.504032, which matches the `r^2 = 0.504032` the lesson computes at line 482 and is consistent with the lesson prose at line 150 ("the product of the two slopes is r^2 ≤ 1").
- `answer` (1.25), `tolerance` (0.005) and `pattern` (`algebra-slip`) untouched — confirmed by re-reading the parsed JSON.
- Quiz JSON re-parsed: OK, `id = y1-probability-and-statistics-l06-check`, 5 questions; decoded explain tail reads `…\(S_{xy}/S_{yy}=100/248=0.403226\) — the product of the two genuine slopes is \(r^{2}=0.504032\), not 1.`
- Diff: exactly one line changed (541).

---

## B-q-y2-gapfills-001 — applied [medium]

- **File:** `/Users/arvindthandi/efds-study-platform/content/year-2/corporate-finance/lesson-09-payout-capital-structure.html`
- **Location:** line 585, quiz `y2-cf-l09-check`, question index 4, `explain` field
- **Anchor check:** `grep -c 'P/E stayed at 6.6667'` → 1, and it is line 585. The lesson prose at line 464 uses the different phrasing `price–earnings ratio stayed at 6.6667` (en dash U+2013) and was therefore not matched and **not** edited — confirmed still present, count 1, after the edit.

**Old string**

```
In the worked payout example EPS rose from £3.00 to £3.75 while the P/E stayed at 6.6667 and wealth stayed at £2,500.
```

**New string**

```
In the worked payout example the buyback lifted EPS from £3.00 to £3.75 while the price stayed at £25.00, so the multiple fell from 8.3333 to 6.6667 — the reciprocal of the 1.25x EPS rise — and wealth stayed at £2,500.
```

**Verification**

- Arithmetic against the lesson's own worked example (prose lines 108–119): pre-payout price £25.00, EPS `300,000/100,000 = £3.00`, so P/E `25.00/3.00 = 8.3333`. Post-buyback price £25.00, EPS `300,000/80,000 = £3.75`, so P/E `25.00/3.75 = 6.6667`. EPS rise factor `3.75/3.00 = 1.25`; `8.3333/1.25 = 6.6667` — the multiple falls by exactly the reciprocal factor, which is what keyed choice 0 asserts. Wealth £2,500 unchanged in both policies.
- Character forms: `£` preserved (U+00A3); the two dashes introduced are em dash **U+2014**, matching the existing `— shares at the new price plus any cash received —` in the same `explain`. No `×` introduced (the file contains none; the brief's literal `1.25x` was used).
- `answer` still 0; `choices` still length 4; `patterns` still `[null, "notation-misread", "conditions-ignored", "notation-misread"]` — length and entries unchanged.
- Quiz JSON re-parsed: OK, `id = y2-cf-l09-check`, 5 questions.
- Diff: exactly one line changed (585).
- **Not applied:** the brief's explicitly "secondary and optional" rewording of keyed choice 0 (`falls by the same proportion that EPS rose` → `falls by the reciprocal factor`). Left alone under the minimal-edit rule; the choice text is not the defect and the brief marks the change optional.

---

## Overall post-edit checks

- All five quiz JSON blocks re-parsed with `json.loads` after editing: all OK, all 5 questions each, ids unchanged (`fc-statistical-inference-l04-check`, `y1-mathematical-foundations-l03-check`, `y1-mathematical-foundations-l06-check`, `y1-probability-and-statistics-l06-check`, `y2-cf-l09-check`).
- `git diff -U0` restricted to the five files shows exactly five changed lines (415, 584, 458, 541, 585) — one per defect, no collateral edits.
- No edits to `data/generated.js`, `data/assessments.js`; `tools/build.py` not executed.
