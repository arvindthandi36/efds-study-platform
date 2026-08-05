# Stage B — fixes applied, scope 7

Applied by the scope-7 fix agent. Six defect ids, eleven edits across eleven files.
No `data/generated.js`, `data/assessments.js`, or `data/parts/` file was touched.
`tools/build.py` was NOT run (orchestrator runs it once at the end).

Every anchor was grepped before editing and confirmed to occur exactly once with the
expected bytes. Every edited region was re-read after editing.

---

## B-y2-cf-b-002 — status: applied (2 edits)

**File:** `/Users/arvindthandi/efds-study-platform/content/year-2/corporate-finance/lesson-08-python-portfolio-analytics.html`

### Edit 1 — line 24, `<p class="lesson-meta">`

OLD (exact):
```
Lesson 8 of 8 · ~75 minutes
```
NEW (exact):
```
Lesson 8 of 9 · ~75 minutes
```

### Edit 2 — line 560, "Next action" paragraph

OLD (exact):
```
This is the final lesson of the module — return to the <a href="../corporate-finance-and-capital-markets.html">Corporate Finance and Capital Markets hub</a> for the problem set, formula sheet and timed assessment. Previous: <a href="lesson-07-market-efficiency-factors.html">Market efficiency and factor models</a>.
```
NEW (exact):
```
Next lesson: <a href="lesson-09-payout-capital-structure.html">Payout policy and capital structure</a> — payout policy, capital structure and the WACC under leverage. You can also return to the <a href="../corporate-finance-and-capital-markets.html">Corporate Finance and Capital Markets hub</a> for the problem set, formula sheet and timed assessment. Previous: <a href="lesson-07-market-efficiency-factors.html">Market efficiency and factor models</a>.
```

**Post-edit verification**
- Line 24 now reads `<p class="lesson-meta">Corporate Finance and Capital Markets · Lesson 8 of 9 · ~75 minutes · coding lesson</p>`. U+00B7 middle-dot separators preserved.
- Line 560 re-read in full. The OLD string was a strict prefix of the line; the trailing sentence
  (`Then return to <a href="../../../plan.html">your main plan</a> to log progress and let the
  readiness engine update your route.`) is intact and untouched.
- Tag balance on line 560: `<p>` 1 / `</p>` 1; `<a ` 4 / `</a>` 4. Em dash U+2014 preserved.
- New link target verified to exist on disk:
  `content/year-2/corporate-finance/lesson-09-payout-capital-structure.html`.
- `grep -c "final lesson of the module"` on the file now returns 0.

---

## B-y2h-3-004 — status: applied (1 edit)

**File:** `/Users/arvindthandi/efds-study-platform/content/year-2/econometrics-1.html`

**Location:** line 84, topic-checklist trailing note (`<p class="muted">`)

OLD (exact):
```
The eight lessons here cover the regression-and-inference core
```
NEW (exact):
```
The nine lessons here cover the regression-and-inference core
```

**Post-edit verification**
- Line 84 re-read: `<p class="muted">The nine lessons here cover the regression-and-inference core (the first two topics in depth, …)`. Remainder of the paragraph byte-identical, em dash U+2014 preserved.
- Per the second reviewer's corrected scope, line 37 (overview arc) was **not** touched, and
  line 38 (`the same eight questions`, a different eight) was **not** touched. Confirmed by
  the targeted anchor, which matched only line 84.

---

## B-y2-econ1-a-004 — status: applied (8 edits, one per file)

Separator confirmed as U+00B7 MIDDLE DOT on disk in all eight files (not the ASCII hyphen the
first verifier transcribed). Each old string occurred exactly once in its file; the replacement
was performed with a Python script that aborts on any count != 1. All eight reported `ok`.

| File | OLD | NEW |
|---|---|---|
| `content/year-2/econometrics-1/lesson-01-regression-question.html` | `Econometrics 1 · Lesson 1 of 8 · ~40 minutes` | `Econometrics 1 · Lesson 1 of 9 · ~40 minutes` |
| `content/year-2/econometrics-1/lesson-02-simple-ols.html` | `Econometrics 1 · Lesson 2 of 8 · ~55 minutes` | `Econometrics 1 · Lesson 2 of 9 · ~55 minutes` |
| `content/year-2/econometrics-1/lesson-03-multiple-regression-ovb.html` | `Econometrics 1 · Lesson 3 of 8 · ~55 minutes` | `Econometrics 1 · Lesson 3 of 9 · ~55 minutes` |
| `content/year-2/econometrics-1/lesson-04-inference.html` | `Econometrics 1 · Lesson 4 of 8 · ~50 minutes` | `Econometrics 1 · Lesson 4 of 9 · ~50 minutes` |
| `content/year-2/econometrics-1/lesson-05-functional-form.html` | `Econometrics 1 · Lesson 5 of 8 · ~45 minutes` | `Econometrics 1 · Lesson 5 of 9 · ~45 minutes` |
| `content/year-2/econometrics-1/lesson-06-heteroskedasticity.html` | `Econometrics 1 · Lesson 6 of 8 · ~45 minutes` | `Econometrics 1 · Lesson 6 of 9 · ~45 minutes` |
| `content/year-2/econometrics-1/lesson-07-python-implementation.html` | `Econometrics 1 · Lesson 7 of 8 · ~60 minutes · coding lesson` | `Econometrics 1 · Lesson 7 of 9 · ~60 minutes · coding lesson` |
| `content/year-2/econometrics-1/lesson-08-causality-preview.html` | `Econometrics 1 · Lesson 8 of 8 · ~45 minutes` | `Econometrics 1 · Lesson 8 of 9 · ~45 minutes` |

**Post-edit verification**
- Line 24 of each of the eight files re-read and printed via `repr()`; all show `Lesson N of 9`
  with U+00B7 separators and the original `~NN minutes` / `· coding lesson` suffixes intact.
- `grep -rn "Lesson [0-9] of 8" content/year-2/econometrics-1/ content/year-2/econometrics-1.html`
  now returns no matches.
- Only the digit `8` → `9` changed in each line; no other bytes differ.

---

## B-y2-econ1-b-001 — status: applied (1 edit)

**File:** `/Users/arvindthandi/efds-study-platform/content/year-2/econometrics-1/lesson-05-functional-form.html`

**Location:** line 109, Intermediate example Step 3

OLD (exact):
```
The male–female difference in logs at education level
```
NEW (exact):
```
The female–male difference in logs at education level
```

**Post-edit verification**
- Line 109 now reads: `<p><strong>Step 3 — the gender gap at a given education level.</strong> The female–male difference in logs at education level \(e\) is \( -0.227 - 0.0056\,e \). Evaluate it:</p>`
- Separator codepoint in `female–male` programmatically checked: **U+2013** (en dash), matching
  the original. Em dash U+2014 in the `<strong>` heading untouched.
- Single-backslash `\(…\)` KaTeX delimiters preserved (this is an HTML file, not a JS string).
- The downstream figures (−23.80%, −25.49%, −27.14%) are female-relative-to-male and now agree
  with the label. No numbers were changed.

---

## B-y2-econ1-b-002 — status: applied (1 edit)

**File:** `/Users/arvindthandi/efds-study-platform/content/year-2/econometrics-1/lesson-08-causality-preview.html`

**Location:** line 135, Applied EFDS example Step 2

OLD (exact):
```
Card and Krueger's regression-adjusted estimate was essentially the same, about 2.76 with a standard error of about 1.36
```
NEW (exact):
```
Card and Krueger's own difference-in-differences on the unrounded data was 2.76, with a standard error of about 1.36
```

**Post-edit verification**
- Line 135 re-read in full. The clause that follows (`: a t-statistic of \( 2.76/1.36 \approx 2.03 \),
  just clearing the 5% bar.`) is unchanged and remains arithmetically correct for the quoted
  2.76/1.36 pair, which is now correctly attributed to the unadjusted DiD.
- Tag balance: `<p>` 1 / `</p>` 1; `<em>rose</em>` intact. Em dash U+2014 preserved.
- KaTeX `\( … \)` single-backslash form preserved.
- No numbers were altered.

---

## B-y2h-5-001 — status: applied (1 edit)

**File:** `/Users/arvindthandi/efds-study-platform/content/year-2/essential-skills-2.html`

**Location:** line 242, Recommended textbooks and reading

OLD (exact):
```
facts, feelings, identity
```
NEW (exact):
```
what happened, feelings, identity
```

**Post-edit verification**
- Line 242 now reads: `<li><strong>Stone, Patton &amp; Heen, <em>Difficult Conversations</em></strong> — the best practical treatment of why hard conversations derail (the "three conversations": what happened, feelings, identity) and how to hold them.</li>`
- `&amp;` entity preserved; em dash U+2014 preserved; `<li>`/`<strong>`/`<em>` nesting unchanged.
- Anchor was unique (count 1) before the edit, so no other occurrence of the phrase was affected.

---

## Global checks

- Files edited: 11. No `.js` file was edited, so no quote/brace balance check was required.
- No quiz JSON block was inside any edited region, so no JSON re-parse was required — all
  eleven edits are in prose, `lesson-meta`, or reading-list markup.
- No element id, URL, file name, quiz `answer` index, `choices`/`patterns` array, or navigation
  structure was changed. The one new URL (`lesson-09-payout-capital-structure.html`) is an added
  forward link mandated by B-y2-cf-b-002, and its target was verified to exist.
- `data/generated.js`, `data/assessments.js` and `data/parts/` untouched. `tools/build.py` not run.

---

## OBSERVATIONS (noticed, NOT fixed — out of scope)

1. **`content/year-2/corporate-finance/lesson-05-portfolio-theory.html` line 24 still says
   "Lesson 5 of 8".** Same defect family as B-y2-cf-b-002 but not listed in this brief. After my
   edit the module's four `lesson-meta` lines read: lesson-05 "of 8", lesson-06 "of 9",
   lesson-07 "of 9", lesson-08 "of 9" — so lesson-05 is now the sole outlier in Corporate Finance
   and Capital Markets. Recommend routing to whichever scope owns the CF counter family.

2. **Corporate Finance lessons 01–04 and 09 carry no `lesson-meta` line at all.** Only lessons
   05–08 have one, so the "Lesson N of 9" counter is absent for five of the nine pages.

3. **`content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-out.html` carries no
   `lesson-meta` line.** Noted in the B-y2-econ1-a-004 evidence itself; adding one was not part
   of the specified edit, so it was left alone. The module now reads "Lesson 1–8 of 9" with the
   ninth page unlabelled.

4. **`content/year-2/econometrics-1.html` line 37 overview arc still stops at Lesson 8** ("It
   closes with heteroskedasticity-robust inference, a complete regression project in Python, and
   a preview of the causal designs") and never mentions the matrix-OLS/FWL lesson. The second
   reviewer explicitly downgraded this to optional and instructed that it not be applied; recorded
   here only so it is not lost.
