# Independent review — Introduction to Data Science R strand (BUSI40003)

**Reviewer:** independent (did not author the drafts).
**Date:** 7 August 2026.
**Scope:** five draft lessons under `wipdrafts/content/year-1/introduction-to-data-science/` plus
`wipdrafts/tools/run_r_examples.py` and `wipdrafts/tools/run_code_examples.py`.
**Environment:** Rscript 4.5.2 (2025-10-31), dplyr 1.2.0, macOS. Every R code block was extracted
from the HTML and executed with `Rscript --vanilla`; actual stdout was compared with the embedded
`expected-output` blocks **character-for-character** (stricter than the platform gate, which
right-strips and does containment matching). Every quiz question was solved from the stem before
the stored key was read. Baseline for topic/outcome claims: `docs/repair/research-y1.md` and the
`officialProvenance` block for BUSI40003 in `data/curriculum-research.json` (S3 p.32, retrieved
2026-08-06).

---

## Summary of verdicts

| File | Verdict | Blocks run | Exact match | Quiz agreement |
|---|---|---|---|---|
| lesson-01-r-rstudio-and-vectors.html | integrate-with-fixes | 3/3 exit 0 | 0/3 (trailing spaces only) | 6/6 |
| lesson-02-matrices-lists-and-data-frames.html | integrate-with-fixes | 5/5 exit 0 | 5/5 | 6/6 (Q5 flawed, see below) |
| lesson-03-control-flow-functions-and-debugging.html | integrate-with-fixes | 5/5 exit 0 | 5/5 | 6/6 |
| lesson-04-importing-cleaning-and-reshaping.html | integrate-with-fixes | 5/5 exit 0 | 5/5 | 6/6 |
| lesson-05-exploratory-analysis-and-visualisation.html | **reject** | **0 blocks exist** | — | 6/6 |
| tools/run_r_examples.py | integrate | — | — | — |
| tools/run_code_examples.py | integrate | — | — | — |

The platform gate itself (`python3 tools/run_r_examples.py 'content/.../*.html'` from the drafts
root) reports: *R code blocks: 18 executed (18 passed, 0 failed), 0 skipped* — note that count is
3+5+5+5 from lessons 1–4 and **zero from lesson 5**, which is the headline defect.

---

## Tools

### run_r_examples.py (new) — integrate

Executed against all five drafts: 18 blocks run, 18 pass. Skips gracefully (exit 0, message) when
Rscript is absent, so the gate cannot fail on an R-less machine. Blocks are run as independent
programs, which matches how the lessons are written (each block re-creates its inputs — verified,
since my strict harness also ran them independently and all succeeded). Comparison is
right-stripped, blank-line-dropping containment — consistent with the platform's Python runner.
Cosmetic nit only: the summary line counts language-skips under "skipped as non-runnable".

### run_code_examples.py — integrate; **the draft diverges from main, and the divergence is required**

Main does **not** already contain the language-detection change. The diff is exactly: a docstring
note, an `OPEN_TAG` regex, a new `is_python_block(src, start)` helper, and the extra condition in
the skip test. Evidence both ways:

- Main's runner pointed at the R drafts: **8 failures** (`SyntaxError: invalid syntax` on R blocks,
  plus a `NameError` from a fragment it half-parses). The R lessons cannot land on main without
  this change or the Python gate breaks.
- Draft runner on the R drafts: `0 executed, 18 skipped` — correct.
- Regression check on existing Python content (`content/year-1/introduction-to-data-science.html`
  and `content/year-1/data-structures-and-algorithms/*.html`): main and draft produce identical
  results (4 executed, 4 passed, 4 skipped). Blocks with no `language-` class are still treated as
  Python, so all legacy content is unaffected.

---

## Lesson 1 — R and RStudio: the vector as the unit of thought

**Verdict: integrate-with-fixes.**
**Official topic slugs served:** `r-programming-fundamentals`, `rstudio-environment`, part of
`programming-style-and-technique` — accurate against the corrected baseline (all three slugs trace
to the published five-bullet content list).

**Code (3 blocks, all exit 0).** All three expected-output blocks differ from real stdout **only in
trailing whitespace**: `cat("label:", value, "\n")` emits a space before the newline (the argument
separator), and lesson 1's expected blocks have those trailing spaces stripped. Lessons 2–4 embed
the real trailing spaces and match exactly, so lesson 1 is the outlier. Invisible when rendered,
and it passes the platform gate (which right-strips) — but per the character-for-character
standard it is a defect. **Fix:** restore the trailing space on every `cat`-produced line of the
three expected-output blocks (lines 112–124, 157–175, 198–208), i.e. make them verbatim captures
as the other lessons do.

**Maths, all recomputed and correct:** returns −0.0341, 0.0227, −0.0123, 0.0320; mean 0.002059,
sd 0.030779 (and "fifteen times the drift" ≈ 14.95 ✓); coercion table; mean 13.9 = 41.7/3;
recycling 10 200 30 400 50 600; 0.1+0.2 stored value; 1:0 = c(1,0); cumprod 1.05, 1.029, 1.05987;
prod−1 = 0.05987 vs sum 0.06. Practice solutions verified: sum error message
`invalid 'type' (character) of argument` reproduced; 50/3 = 16.6667; g = 1.05987^(1/3)−1 =
0.019571 (R: 0.0195711); 41.7/3 vs 41.7/4.

**Quiz: 6/6 agreement** (blind: character; 16.6667; sum(is.na(x)); runs-twice; 0.05987; console).
All numeric keys and tolerances verified by execution.

**Provenance defect (shared with lessons 3–5, moderate).** Line 36–37:
- The box says the *"official module description in `data/curriculum-research.json`"* describes the
  module as *"taught in R with the Tidyverse"*. That sentence quotes the **platform's own editorial
  description**, not Imperial's. The official S3 p.32 wording is: "This module will use the
  statistical programming language R and the Tidyverse suite of packages".
- Line 37 states *"The topic list and learning outcomes are official"*. Per the platform's own
  `officialProvenance` block (recorded 6 Aug 2026) and `docs/repair/research-y1.md`, the recorded
  outcomes are **paraphrases**, the fifth outcome is **unpublished by Imperial**, and the 11-slug
  topic list is an **editorial expansion** of five published bullets. This sentence re-commits
  exactly the provenance error the Year-1 baseline correction fixed.

**Fix (old → new):**
- old: `the official module description in <code>data/curriculum-research.json</code> describes a practical first encounter with data science <em>taught in R with the Tidyverse</em>`
- new: `Imperial's published module description (2025-26 Year 1 Programme Handbook, S3 p.32, recorded in <code>data/curriculum-research.json</code>) states the module &quot;will use the statistical programming language R and the Tidyverse suite of packages&quot;`
- old: `The topic list and learning outcomes are official; the sequencing, examples and numbers are this platform's own.`
- new: `The topic slugs are this platform's study structure expanded from Imperial's five published content bullets (all traceable to them), and the learning outcomes are recorded as paraphrases; the sequencing, examples and numbers are this platform's own.`

**R idiom check:** clean. `seq_along` vs `1:length`, `is.na` vs `== NA`, `all.equal` vs `==`,
named indexing over positional — all taught correctly, and each claim is demonstrated by executed
output rather than asserted.

---

## Lesson 2 — Matrices, lists and data frames

**Verdict: integrate-with-fixes.**
**Official topic slugs served:** `r-programming-fundamentals`; portfolio material honestly badged
as cross-module coverage. Accurate.

**Code (5 blocks): all match character-for-character.** Hand checks all pass: ρ_BC = 0.018/0.045 =
0.4; w'Σw = 0.02596 term-by-term; σ_p = 0.161121; naive 0.22; gap 0.058879; solve() system
(2,3,−1); t.test t = 2.692308, p = 0.030982; tapply/aggregate 13.35/11.05; factor codes; level
sort. Practice solutions recomputed in R: 0.19 exact; 0.177764; min-var w₁ = 0.344828, sd
0.177142; M[2,3] = 8, dims 4×4, row sums 22/26/30.

**Defect 1 — quiz Q5 misstates verified behaviour (the stem's own case errors).** I executed the
stem's exact expression:

```r
sales[sales$revenue > 12]
# Error: undefined columns selected
```

The 8-element logical against 3 columns **raises an error**; it does not "return some column
subset". The keyed choice (single index = column selection, "does not filter rows at all") is
mechanically right, but the explanation's claim *"The logical vector is recycled against the three
columns, so the expression returns some column subset rather than the intended row filter —
nonsense, but often not an error"* is false for this case (recycling only happens when the logical
is no longer than `ncol`), and distractor 3 ("Raises 'undefined rows selected' and stops") is a
near-miss of the true outcome — a student who runs the code sees an error raised and may
justifiably pick it. **Fix (minimal):**
- choice old: `Raises 'undefined rows selected' and stops`
- choice new: `Returns the revenue column as a data frame, with the other columns dropped`
- explain old: `The logical vector is recycled against the three columns, so the expression returns some column subset rather than the intended row filter — nonsense, but often not an error.`
- explain new: `Here the 8-value logical is longer than the 3 columns, so R stops with 'undefined columns selected' — an error about COLUMNS, which is itself the diagnostic: the filter never touched the rows. With a logical no longer than the column count, R would instead recycle it and silently return columns.`
  (Any rewrite is acceptable provided the explanation matches the executed behaviour and no
  distractor describes the true outcome more nearly than the key.)

**Defect 2 — broken link.** Line 185 links
`lesson-06-statistical-procedures-and-reproducible-reports.html`, which does not exist in the
draft set or on main. Fix: create lesson 6 before integration, or repoint the sentence at the
module hub's reproducibility mini-lesson.

**Quiz: 6/6 agreement** (blind: 0.19; `fit[["coefs"]]`; %*% vs *; 6; column-selection; droplevels).
Q1 distractor arithmetic verified (0.0325 → 0.180278). Q4 level-code sum verified = 6.

**R idiom check:** clean and unusually careful — `drop = FALSE`, `as.numeric(as.character(factor))`,
`droplevels`, `outer` vs recycling division, `solve(A, b)` over `solve(A) %*% b` all correct.

---

## Lesson 3 — Control flow, functions, packages and debugging

**Verdict: integrate-with-fixes.**
**Official topic slugs served:** `r-programming-fundamentals`, `programming-style-and-technique`.
Accurate.

**Code (5 blocks): all match character-for-character** (including the captured error messages and
the masking demonstration; the dplyr startup message correctly appears on stderr only, and the
lesson correctly quotes it in a separate non-executed `<pre>`). Hand checks pass: peaks
100,104,104,110,110,118,118; d₃ = −0.057692; d₇ = −0.050847; Sharpe before/after 2.543701;
weekly 5.295136; zero-rf 3.29739 (R: 3.2973900); sd(x−c) = sd(x) point is correct. Practice
solutions verified: drawdowns 0,0,−0.054545,0,−0.1; total growth 0.059870; g = 0.019571.

**Defect 1 — quiz Q4 explanation contains two wrong intermediates.** The monthly Sharpe is
mean/sd = 0.00875/0.009192388 = **0.951875** (R: 0.95187451), not 0.951697; and 12× it is
**11.4225**, not 11.4204. The final key (3.2974, tol 0.002) is correct — 3.464102 × 0.951875 =
3.297390 ✓ (3.464102 × 0.951697 would give 3.29678, which does not equal the 3.297390 the explain
itself states). **Fix:** explain old `3.464102 × 0.951697 = 3.297390` → new
`3.464102 × 0.951875 = 3.297390`; old `gives 0.951697, the monthly figure` → new
`gives 0.951875, the monthly figure`; old `gives 11.4204` → new `gives 11.4225`.

**Defect 2 — broken link.** Line 201: same phantom `lesson-06-...html` (reproducibility footnote).
Same fix as lesson 2.

**Fragility note (not a defect, flag for maintenance):** the expected output pins
`dplyr version: 1.2.0`. Deliberate (the prose is about recording versions), but the R gate will
fail this block on any dplyr upgrade. Acceptable if the team accepts re-capturing on upgrade;
otherwise wrap the version line in the runner's VOLATILE convention.

**Quiz: 6/6 agreement** (blind: −0.1; runs-twice; masking; 3.2975 vs key 3.2974 within tol;
unchanged; investigate-warning).

**R idiom check:** clean. Preallocation, `seq_along`, `if` vs `ifelse` (with the R ≥4.2 error
behaviour stated correctly), lazy defaults, copy-on-modify, `stats::`/`dplyr::` qualification,
tryCatch hazard — all correct, all demonstrated by execution.

---

## Lesson 4 — Importing, cleaning and reshaping

**Verdict: integrate-with-fixes** (one provenance-wording fix; code and quiz are clean).
**Official topic slugs served:** `reading-and-preprocessing-data`, `data-wrangling-with-tidyverse`.
Accurate.

**Code (5 blocks): all match character-for-character.** This includes the readr guessing-vs-declaring
demonstration (literal `I()` data), the trim_ws phantom branch, parse_number, the
grouped-mutate share check, both pivots with an asserted round trip, and the join row-count/revenue
demonstrations. Hand checks all pass: 5830.5/5 = 1166.1; 4535.5/5 = 907.1; 4580.5/4 = 1145.125;
North 41.0/13.666667, South 34.4/11.466667; mean prices 40.90305/37.31766 recomputed from raw
figures; 97600/2510 = 38.884462 vs mean-of-ratios 38.707766 (gap 0.176696); all six growth rates
(−0.063048, 0.090680, −0.149820, −0.010103, 0.027273, −0.044248); yearly means 2694, 2382.667,
2450.667; join totals 510/445/790 and rows 5/4/7; solution 1's 971.75 and "16.7% understatement"
(194.35/1166.1 = 0.16667 ✓).

**Provenance wording defect (same class as lesson 1).** Line 34 claims the lesson *"carries the
official learning outcome 'transform raw data into clean, analysis-ready datasets'"*. That quoted
text is the **platform's paraphrase**; Imperial's published outcome (S3 p.32) is "Apply data
wrangling methods to synthesise usable data sets." **Fix:** old
`it is the lesson that carries the official learning outcome <em>&quot;transform raw data into clean, analysis-ready datasets&quot;</em>` →
new `it is the lesson that carries Imperial's published outcome &quot;Apply data wrangling methods to synthesise usable data sets&quot; (recorded on this platform as &quot;transform raw data into clean, analysis-ready datasets&quot;)`.

**Quiz: 6/6 agreement** (blind: character-column; 38.884462; within-store shares; 9; duplicated
key; flag-and-investigate).

**R idiom check:** clean — `col_types`/`na` contracts, `stringsAsFactors` handled, `if_else(missing=)`
correctly explained, `ungroup()` discipline, `lag()` ordering caveat, `relationship = "many-to-many"`
used deliberately to force the failure. Nothing teaches a wrong habit.

---

## Lesson 5 — Exploratory analysis and visualisation

**Verdict: REJECT (return to author; recoverable).**

**Blocking defect: the lesson contains no R code at all.** Where each of the five worked examples
should have its code and expected output, the file has placeholder comments:
`<!--RBLOCK:l05-01-->` (line 78), `l05-02` (85), `l05-03` (92), `l05-04` (100), `l05-05` (122).
Meanwhile the meta description and provenance box claim *"Every example executed with Rscript
under R 4.5.2 and the real output shown"* and *"one figure is written to a file and deleted, to
prove it renders without error"*, and the prose repeatedly says "the code shows…". As drafted the
page's central promise is false, and the R gate silently runs zero blocks from it. The lesson must
not integrate until the five blocks are written, executed, and their real output embedded.

**The good news — every independently checkable prose number verifies against real R runs**, so
the missing blocks are reconstruction, not rework:
- Waits 12,15,14,13,16,14,15,42: mean 17.625, median 14.5, sd 9.9274; type-7 Q1/Q3 = 13.75/15.25;
  hinges 13.5/15.5; fences 11.5/17.5; excluding 42: mean 14.1429, sd 1.3452, median 14. ✓
- Anscombe (ships with R): r's 0.8164/0.8162/0.8163/0.8165, set-4 slope 0.4999,
  cor(y2, x2²) = 0.718, set-3 max |residual| = 3.2411 vs sd(y3) = 2.0304. ✓
- WE3: cor(x, x²) = 0 exactly for x = −2..2; the "Pearson 0.9053, Spearman 1" example is
  reproduced by `u <- 1:8; v <- exp(u/2)` (cor = 0.9053) — the author should confirm that was the
  intended data. The ten-point r = 0.7035 → 0.9817 / ρ = 0.7826 example is **unverifiable without
  the code** and must be checked when the block is restored.
- WE4: ggplot_build y-range 9.535/15.365 equals the data range 9.8–15.1 with the default 5%
  expansion (checked by hand); histogram counts 6,1,0,0,0,0,1 under right-closed (10,15] bins. ✓
- WE5: houses 120…950: mean 287.8571, median 180, sd 294.5881, skewness 1.9665 (m₃/m₂^1.5),
  log-skew 1.5864, geometric mean 220.8138, 950/2015 = 47.1%. ✓
- The waiting-times dataset does appear once in the platform's Python problem set (assessments.js),
  as claimed.

**Also fix on resubmission:**
- Broken links to `lesson-06-statistical-procedures-and-reproducible-reports.html` at lines 257
  (Related lessons) and 264 (Next action).
- Provenance box: *"carrying the official learning outcomes 'detect patterns and trends…' and
  'design and produce informative data visualisations'"* — both are platform paraphrases; Imperial
  publishes "Discover patterns and trends from data" and "Generate insightful visual
  representations of data". Same fix pattern as lesson 4.

**Quiz: 6/6 agreement** (blind: 17.5; Anscombe; r = 0 linear-only; ratio 2; influence; right-closed
bins). Q1's distractor arithmetic verified (hinge fence 18.5; mean+1.5s route ≈ 30.1). Practice
solutions verified in full.

---

## Strand-level observations

1. **Official-topic coverage gap.** The five drafts cover 7 of the 11 recorded slugs. Not covered:
   `version-control-git-github`, `statistical-procedures-in-r`, `reproducible-reporting-markdown`,
   `data-storytelling`. Three lessons link to a "lesson 6: statistical procedures and reproducible
   reports" that was never delivered — evidently the intended carrier of at least two of these.
   Either deliver lesson 6 (and possibly a lesson 7 for Git/storytelling) or remove the forward
   references and record the gap in the module hub.
2. **R/Python labelling requirement: met.** Every lesson badges "R strand", states R as the
   EFDS-aligned delivery with evidence, and keeps Python as enrichment ("both strands are kept").
   Note the lessons refer readers to "the two-strand explanation" on the module hub; the hub on
   main has not been updated with that section (no hub changes are in these drafts), so either the
   hub update ships in the same batch or the wording should soften.
3. **Duplicates: none.** No existing platform lesson teaches R (`content/year-1/introduction-to-data-science/`
   does not exist on main). The conceptual overlap with the hub's Python mini-lessons and the
   descriptive-statistics companion is the deliberate two-strand design, and the drafts
   cross-reference those pages rather than repeating them (lesson 2/3/4 explicitly reconcile
   figures — 13.35/11.05 — across tapply, aggregate, dplyr and the hub's Python, which is good
   practice, not duplication).
4. **Consistency niceties verified:** quiz IDs unique platform-wide; readiness IDs follow the
   `y1-<module>-lNN` convention; all mistake-pattern slugs exist in `data/mistake-patterns.js`;
   quiz JSON parses in all five files; all other internal links resolve against main.
