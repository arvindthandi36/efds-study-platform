# A6 fixes applied — scope: foundations-maths

One defect in brief; one edit applied.

---

## A6-FOUN-001 — status: applied

- **File:** `/Users/arvindthandi/efds-study-platform/content/year-1/mathematical-foundations/lesson-03-sequences-series-taylor.html`
- **Location:** line 411 (single `<p>` following the `expected-output` block at lines 402–410)
- **Defect:** the prose mis-stated both the unit conversion of the 1 bp first-order error (`0.000037` price units on a face of 100 = 0.0037 pence, not "four hundredths of a penny") and the ratio to the 100 bp error (`0.36 / 0.000037 ≈ 9.7 × 10³`, i.e. ~10⁴, not "a hundred times"), the latter contradicting the same sentence's own "hundred-fold larger shock squared" clause.

**Exact old string (1 occurrence confirmed before editing):**

```
— four hundredths of a penny on a hundred pounds — and at 100 basis points it is \(0.36\), roughly a hundred times larger
```

**Exact new string:**

```
— under four thousandths of a penny on a hundred pounds — and at 100 basis points it is \(0.36\), roughly ten thousand times larger
```

**Post-edit verification:**

- Pre-edit anchor count via Python exact-substring match: `1`. Post-edit: old string count `0`, new string count `1`.
- Surrounding bytes re-read: `…first-order error is \(0.000037\) — under four thousandths of a penny on a hundred pounds — and at 100 basis points it is \(0.36\), roughly ten thousand times larger for a hundred-fold larger shock squared, exactly as a quadratic remai…`
- Character forms preserved: both flanking dashes verified as U+2014 EM DASH by codepoint inspection; LaTeX delimiters remain the single-backslash HTML form `\(` / `\)` (this is an HTML file, not a JS string literal).
- File line count unchanged (645 newlines); `git diff` for this file shows exactly one line changed, one insertion / one deletion, no other hunks.
- No numbers, ids, URLs, or table values touched — lines 402–410 (`0.000037`, `0.361648`, `-0.013341`, etc.) are byte-identical, as are the "factor of 27" and par-bond paragraphs.
- No `data/parts/`, `data/generated.js`, or `data/assessments.js` file was touched; `tools/build.py` was **not** run.

---

## OBSERVATIONS (noticed, not fixed)

1. The phrase "four hundredths of a penny" still appears in
   `content/year-3/derivatives-and-structured-products/lesson-03-black-scholes-implied-vol-surface.html`.
   This is **correct there** and was deliberately left alone: per the auditor's note, that usage is
   `0.000417 × 100 = 0.0417` pence on a ~GBP 5.20 option price, and it independently corroborates the
   price-units-are-pounds convention that convicted the year-1 sentence.
2. `git diff` at the time of this edit also showed modifications in three `content/year-2/econometrics-2/`
   lesson files. These are **not mine** — they were pre-existing in the working tree (presumably another
   A6 scope working in parallel). I made no changes outside the single line above.
3. No new defects found in the edited region: the "factor of 27" claim checks out
   (`0.361648 / 0.013341 = 27.1`), and the amended "ten thousand times" is now consistent with the
   sentence's own "hundred-fold larger shock squared" (`100² = 10⁴`).
