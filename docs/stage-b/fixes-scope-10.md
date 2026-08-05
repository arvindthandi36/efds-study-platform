# Stage B fixes — scope 10

Applied 2026-08-05. Five defects, seven edits, four files. All anchors were grepped
before editing and each occurred exactly once in the repository.

No `data/generated.js`, `data/assessments.js`, or `data/parts/` file was touched.
`tools/build.py` was **not** run.

---

## B-y3h-7-001 — `content/year-3/development-economics.html` (line 151)

Core lesson 2, Solution 1, final sentence. One edit.

**OLD**
```
Halving the detectable effect from ~0.79 to 0.5 required 2.5 times the sample: precision is bought at a quadratic price.
```

**NEW**
```
Cutting the detectable effect from ~0.79 to 0.5 — a factor of 1.58 — required \(1.58^2 \approx 2.5\) times the sample: precision is bought at a quadratic price.
```

**Verification**
- Anchor count before edit: 1 (whole repo, excluding `docs/`).
- Line 151 re-read after edit; bytes match the intended replacement exactly.
- Em dashes are U+2014 as in the surrounding prose; KaTeX uses the single-backslash
  `\(` … `\)` form correct for HTML body text (this is not a JS string literal).
- The preceding arithmetic (`1003.52`, `1,004 households per arm`) was left untouched;
  1003.52/400 = 2.5088 and 1.58392² = 2.5088, so the sentence now agrees with both the
  computation above it and the formula-sheet note at line 215 ("halving the MDE
  quadruples \(n\)").

---

## B-y3h-4-002 — `content/year-3/economics-and-finance-of-climate-change.html` (lines 127–129)

Core lesson B, "Worked example (every number verified)". **Four edits**, all inside
lines 127–129.

**(1) OLD**
```
A Nordhaus-flavoured calibration takes \(\delta=0.1\%\), \(\eta=1.5\), \(g=2\%\): \(r = 0.001 + 1.5\times0.02 = 0.001+0.030 = 0.031\), i.e. 3.1%.
```
**(1) NEW**
```
A Nordhaus-flavoured calibration takes \(\delta=1.5\%\), \(\eta=1.45\), \(g=2\%\) (the DICE-2016R values): \(r = 0.015 + 1.45\times0.02 = 0.015+0.029 = 0.044\), i.e. 4.4%.
```

**(2) OLD**
```
parameter choices (\(\eta\), \(g\)) inside the same formula
```
**(2) NEW**
```
parameter choices (\(\delta\), \(\eta\), \(g\)) inside the same formula
```

**(3) OLD**
```
At 3.1%: \((1.031)^{50}=4.6019\) (4 d.p.), so \(PV = 1000/4.6019 = £217.30\) billion.
```
**(3) NEW**
```
At 4.4%: \((1.044)^{50}=8.6104\) (4 d.p.), so \(PV = 1000/8.6104 = £116.14\) billion.
```

**(4) OLD**
```
The ratio is \(499.00/217.30 = 2.30\): the lower discount rate makes the same physical damage worth 2.3 times more today
```
**(4) NEW**
```
The ratio is \(499.00/116.14 = 4.30\): the lower discount rate makes the same physical damage worth 4.3 times more today
```

**Verification**
- Each anchor occurred exactly once before its edit.
- Arithmetic in the new bytes re-derived independently with python3:
  `0.015 + 1.45*0.02 = 0.044`; `1.044**50 = 8.6104` (4 d.p.);
  `1000/8.6104 = 116.14`; `499.00/116.14 = 4.30`.
- Grepped the whole repo (excluding `docs/`) for `217.30`, `4.6019`, `3.1%`, `0.031`,
  `2.30`, `2.3 times`: after the edits **no** occurrence of the superseded figures
  remains anywhere, so no stale cross-reference was created.
- The Stern-flavoured branch (`\(\delta=0.1\%\)`, `\(\eta=1\)`, `\(g=1.3\%\)`, r = 1.4%,
  `2.0040`, `£499.00`) is unchanged, as specified.
- £ signs, en/em dashes and the single-backslash `\(` form all preserved; lines 127–129
  re-read after editing and match byte-for-byte.

---

## B-y3h-8-005 — `content/year-3/essential-skills-3.html` (line 280)

"Where this module sits" list, first bullet. One edit.

**OLD**
```
<a href="final-project-report.html">Final Project: Report</a> runs alongside; the professional-skills predecessor is
```

**NEW**
```
<a href="final-project-report.html">Final Project: Report</a> — the Spring &amp; Summer half of the capstone; the professional-skills predecessor is
```

**Verification**
- Anchor count before edit: 1.
- Line 280 re-read; the `<a href="final-project-report.html">` URL, the
  `<strong>Previous module (Year 3):</strong>` label and the trailing
  `<a href="../year-2/essential-skills-2.html">Essential Skills 2</a>` link are untouched.
- `&amp;` escape used (not a bare `&`), matching the `Spring &amp; Summer terms` badge
  form used on `final-project-report.html`.
- Em dash is U+2014.

---

## B-y3h-8-001 — `content/year-3/final-project-questions-and-methods.html` (line 130)

Core lesson 1, `<details class="solution"><summary>Solution 2</summary>`. One edit.

**OLD**
```
so as designed the study would more likely than not miss a real effect of the expected size (power below 80%).
```

**NEW**
```
so as designed the study has only about 65% power against a real effect of the expected size — well short of the conventional 80%.
```

**Verification**
- Anchor count before edit: 1.
- Line 130 re-read; the preserved sentence now reads "…the study has only about 65%
  power…" (the reviewer's corrected wording, which avoids the "so as designed the
  design has…" stutter of the original proposal).
- The MDE computation earlier in the same paragraph (`2.8016 × 0.84853 = 2.377`,
  "verified numerically: 2.3772") and the following remediation sentence are untouched.
- Em dash is U+2014.

---

## B-y3h-8-002 — `content/year-3/final-project-questions-and-methods.html` (line 289)

Confidence-check quiz, question 4 (numeric MDE), `explain` field. One edit.

**OLD**
```
Effects smaller than about 3.2 units would more likely than not be missed
```

**NEW**
```
Effects smaller than about 3.2 units would be detected less than 80% of the time
```

**Verification**
- Anchor count before edit: 1.
- Quiz JSON re-parsed after the edit:
  `python3 -c "import json,html,re; …"` over the single
  `<script type="application/json">` block — parses cleanly, keys `id`, `title`,
  `questions`.
- Confirmed unchanged by the parse: the numeric item still has `answer: 3.17`,
  `tolerance: 0.02`, `pattern: probability-misinterpretation`; the other numeric item
  still has `answer: 3`, `tolerance: 0.001`, `pattern: sign-error`.
- Double-backslash `\\(` KaTeX form inside the JSON string literal preserved throughout
  the untouched part of the field; the replaced clause contains no LaTeX.
- Em dash before "a design fact the proposal must confront" preserved (U+2014).

---

## OBSERVATIONS (noticed, not fixed — out of scope)

1. **`content/year-3/economics-and-finance-of-climate-change.html`, line 130 (Practice
   question 1).** The practice question asks the reader to compute the Ramsey rate for
   `\(\delta=0.5\%\)`, `\(\eta=2\)`, `\(g=1.5\%\)`. That is a third, unattributed
   calibration and is internally consistent, so nothing is now wrong; but it sits
   immediately after a worked example whose Nordhaus branch has just moved from
   δ = 0.1% to δ = 1.5%, and a reader may reasonably wonder which of the three δ values
   is "the" convention. Not a defect; flagged only because it is adjacent to the edit.

2. **`content/year-3/final-project-questions-and-methods.html`, line 130.** After the
   fix, the paragraph still opens the clause with "The expected effect, 2 hours, is
   *below* the minimum detectable effect, so…". The "so" now links a true premise to a
   true conclusion (below MDE ⇒ power < 80%), so this is correct as it stands. No edit
   made. Recording it because the causal connective is the exact spot where the original
   below-MDE ⇒ below-50%-power conflation lived, and a future editor tightening this
   sentence should keep the implication at the 80% threshold, not the 50% one.

3. **`content/year-3/essential-skills-3.html`, line 280.** The bullet is labelled
   "Previous module (Year 3)" and, after this fix, no longer claims co-running. The
   module that genuinely co-runs with Essential Skills 3 (Autumn) is Final Project:
   Questions and Methods (Autumn) per `data/curriculum-years.js`. The page does not
   mention that anywhere in the "Where this module sits" list. Adding it would be an
   improvement, not a correction, so it was not done.
