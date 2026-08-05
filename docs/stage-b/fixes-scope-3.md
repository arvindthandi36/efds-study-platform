# Stage B — scope 3 fixes applied

Scope: 5 defect ids, 8 individual edits, 2 files.
All anchors grepped before editing; each anchor occurred exactly once.
`data/generated.js` and `data/assessments.js` untouched. `tools/build.py` not run.

Post-edit `git diff --numstat` for the two files in scope: `2 2` (lesson-01) and
`6 6` (lesson-02), i.e. exactly 8 changed lines, at hunk headers `@@ -290`, `@@ -572`,
`@@ -321`, `@@ -439`, `@@ -675`, `@@ -750`, `@@ -790`, `@@ -809` — no collateral lines.

---

## B-fc-python-002 — applied (1 edit)

**File:** `/Users/arvindthandi/efds-study-platform/content/foundation-companion/python/lesson-01-numpy-vectorised-finance.html`
**Line:** 290 (checkpoint "Check your answer" after the intermediate example)

**OLD**
```
this weighting is the better-diversified of the two, and the negative \(\sigma_{23}\) is doing the work.
```

**NEW**
```
this weighting is the lower-variance of the two, and the work is done by its smaller weight on the high-variance commodity (the diagonal terms alone give \(0.0245\) against \(0.0322\)), not by the negative \(\sigma_{23}\), whose contribution is outweighed here by the positive \(\sigma_{12}\).
```

**Verification:** line 290 re-read; the preceding em dash (U+2014) and the `\(0.1732\)` KaTeX
before the replaced span are intact; single-backslash `\(` form preserved throughout the
inserted text (matches surrounding HTML). Sentence still terminates with `.</p>`.
Numbers in the new text agree with the brief's decomposition: diagonal-only 0.0245 (tilt)
vs 0.29/9 = 0.032222 → 0.0322 (equal weight); it is also consistent with the existing
line 289 breakdown on the same page (`\(\sigma_{12}\)` term +0.003 outweighing the
`\(\sigma_{23}\)` term −0.0024) and with Solution 3 at line 648.

## B-fc-python-001 — applied (1 edit)

**File:** `/Users/arvindthandi/efds-study-platform/content/foundation-companion/python/lesson-01-numpy-vectorised-finance.html`
**Line:** 572 (third trap box, `.std()` default)

**OLD**
```
— 8% on eight observations, 0.2% on 250.
```

**NEW**
```
— 8% on seven observations, 0.2% on 250.
```

**Verification:** line 572 re-read; leading em dash (U+2014) preserved, `\(\sqrt{n/(n-1)}\)`
immediately before it untouched, `0.2% on 250` unchanged. Now consistent with line 108 of
the same lesson ("a factor \(\sqrt{7/6} = 1.08\), which is 8% of your volatility number").

## B-fc-python-005 — applied (3 edits)

**File:** `/Users/arvindthandi/efds-study-platform/content/foundation-companion/python/lesson-02-pandas-returns-data.html`

### Edit 1 — line 439 (applied example)
**OLD**
```
the standard error of a Sharpe estimate on twelve observations is roughly \(\sqrt{(1 + \hat S^2/2)/n} \approx 0.77\), so the gap between 3.49 and 2.64 is well inside noise
```
**NEW**
```
the standard error of the annualised Sharpe estimate on twelve weekly observations is roughly \(\sqrt{(k + \hat S^2/2)/n} \approx 2.20\), so the gap between 3.49 and 2.64 is well inside noise
```

### Edit 2 — line 750 (Solution 3)
**OLD**
```
The approximate standard error of a Sharpe estimate is \(\sqrt{(1 + \hat S^2/2)/n}\); with \(\hat S = 2.7447\) that is \(\sqrt{(1 + 7.5332/2)/12} = \sqrt{0.397217} = 0.6303\), so a 95% interval runs roughly from 1.5 to 4.0
```
**NEW**
```
The approximate standard error of an annualised Sharpe estimate is \(\sqrt{(k + \hat S^2/2)/n}\); with \(\hat S = 2.7447\) that is \(\sqrt{(52 + 7.5332/2)/12} = \sqrt{4.647217} = 2.1557\), so a 95% interval runs roughly from \(-1.5\) to \(7.0\)
```

### Edit 3 — line 809 (interview answer)
**OLD**
```
because a Sharpe ratio from twelve observations carries a standard error of the order of 0.6,
```
**NEW**
```
because an annualised Sharpe ratio from twelve weekly observations carries a standard error of the order of 2,
```

**Verification:** lines 439, 750 and 809 re-read. Single-backslash `\(`/`\)` form used in all
three (matches surrounding HTML prose — none of these lines is inside a JS string or a JSON
quiz block). Arithmetic in edit 2 re-checked: 52 + 7.5332/2 = 55.7666; 55.7666/12 = 4.647217;
sqrt = 2.15574 → 2.1557; 2.7447 ± 1.96 × 2.1557 = −1.4805 to 6.9699 → "roughly −1.5 to 7.0".
Trailing punctuation, the em dash after "7.0\)" on line 750 and the closing `</p>` on each line
are unchanged. Downstream sentences ("the point estimate carries almost no information",
"well inside noise", "makes most apparent rankings meaningless") remain correct and are now
understated rather than overstated, as the brief notes.

## B-fc-python-006 — applied (2 edits)

**File:** `/Users/arvindthandi/efds-study-platform/content/foundation-companion/python/lesson-02-pandas-returns-data.html`

### Edit 1 — line 321 ("Anatomy of the disaster")
**OLD**
```
The results are not absurd — <code>0.515865</code> against the correct <code>0.528365</code> —
```
**NEW**
```
The results are not absurd — <code>0.515865</code> for 8 March, where the correctly aligned ratio is <code>0.523159</code> —
```

### Edit 2 — line 675 (first trap box)
**OLD**
```
\(0.515865\) where the truth was \(0.528365\)
```
**NEW**
```
\(0.515865\) where the truth was \(0.523159\)
```

**Verification:** both lines re-read. Both em dashes (U+2014) on line 321 preserved; `<code>`
tags balanced (opened and closed around each figure). The printed output block above line 321
still shows `2024-03-15    0.528365` at line 311 — that value is the aligned ratio for
15 March and is untouched, so the page's printed listings remain self-consistent while the
prose no longer pairs it with the mis-dated 0.515865.

## B-fc-python-007 — applied (1 edit)

**File:** `/Users/arvindthandi/efds-study-platform/content/foundation-companion/python/lesson-02-pandas-returns-data.html`
**Line:** 790 (quiz question 3, `explain` string inside the JSON quiz block)

**OLD**
```
Step by step: 0.983779, then 1.015272, then 1.001910, then 1.032443.
```
**NEW**
```
Step by step: 0.983779, then 1.015268, then 1.001909, then 1.032443.
```

**Verification:** line 790 re-read. Edit is confined to plain text inside the JSON string —
no quotes, backslashes or braces introduced or removed, so the double-backslash `\\(` forms
elsewhere in the same string are untouched. `answer: 0.0324`, `tolerance: 0.0002` and
`pattern: "compounding-convention"` unchanged. The whole quiz block was re-parsed:

```
python3 - json.loads over the page's application/json script block  ->  1 block, parses OK (dict)
```

Values now agree with Solution 4 at line 756 (0.983779 × 1.032008 = 1.0152678 → 1.015268;
1.0152678 × 0.986842 = 1.0019089 → 1.001909).

---

## OBSERVATIONS (noticed, NOT fixed — out of scope)

1. **`k` is undefined on the page.** The corrected formula
   `\(\sqrt{(k + \hat S^2/2)/n}\)` now appears at lines 439 and 750 of
   `content/foundation-companion/python/lesson-02-pandas-returns-data.html`, but `k`
   (the annualisation factor, 52 here) is never introduced by name in either passage.
   The line-750 instance is partly self-explaining because the substitution
   `\(\sqrt{(52 + 7.5332/2)/12}\)` follows immediately; line 439 has no such cue.
   A future pass may want a four-word gloss such as "where \(k = 52\)". This is the
   brief's own prescribed wording, so it was applied verbatim and not altered.

2. **Line 750 still opens with "First, the sample: twelve observations."** After the fix the
   sentence mixes the two frequencies in adjacent clauses (twelve *weekly* observations
   feeding an *annualised* Sharpe). Not wrong, but the word "weekly" is absent from that
   opening clause where edits 1 and 3 now carry it. Left alone — outside the exact edit given.

3. **Line 321 prose vs. printed tail.** The paragraph now correctly names 8 March, but the
   printed aligned block immediately above it (lines ~308–311) begins at 15 March, so the
   reader cannot see the 0.523159 figure anywhere on the page. The claim is now true but
   unverifiable from the displayed output. No edit made — the brief specified prose only.
