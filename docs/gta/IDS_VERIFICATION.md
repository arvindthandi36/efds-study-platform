# BUSI40003 Introduction to Data Science — independent verification of the GTA fixes

Date: 2026-12-19. Verifier: independent of the alignment analyst and the fixer; authored none of
the content under review. Scope: every item recorded in `docs/gta/IDS_FIXES_APPLIED.md` against
`docs/gta/IDS_ALIGNMENT.md`, the six lesson pages, the hub, the registry, the R mock, the two
shipped CSVs, `data/coverage.js` + `docs/coverage-overrides.json`, and `js/engine.js`. Course
materials read read-only from `/Users/arvindthandi/Downloads/Data science Beginingings /`
(`.Rmd`/`.md`/`.csv` plus the already-extracted sample-exam docx text; all PDFs skipped). Scripts
touching the course pack ran under `python3 -I` from the session scratch directory.
`tools/build.py` was not run by this verifier (the aggregates were already rebuilt by the
workflow before this pass: `data/generated.js` and `data/assessments.js` carry today's date and
contain the l06 and mock ids).

## Verdict

**Problems found — four, all minor; every blind-solved answer, executed output and prose number
otherwise checks out.** Nothing blocks use of the material. The four defects, each with an exact
minimal fix, are in §5. 19 of 19 blind-solved items agree with the stored answers.

## 1. Code re-execution

- Gate re-run: `python3 tools/run_r_examples.py "content/year-1/introduction-to-data-science/*.html"
  "content/year-1/introduction-to-data-science.html"` →
  **"R code blocks: 34 executed (34 passed, 0 failed), 0 skipped as non-runnable"** — matching the
  fixer's record. Block census confirmed: l01 4, l02 5, l03 5, l04 9, l05 8, l06 3 = 34; the hub
  has none (its YAML/git snippets are plain `<pre>`).
- Because the gate's comparator is substring-based (lenient), every `language-r` block carrying an
  `expected-output` section in lessons 01, 03, 04, 05 and 06 (29 blocks) was additionally
  re-executed directly with `/usr/local/bin/Rscript --vanilla` (R 4.5.2) and compared to the page
  **line-for-line, exactly** (ANSI stripped, trailing whitespace normalised). All 29 matched
  byte-for-byte, including the new blocks: lesson-01 dates, lesson-03's re-executed masking block
  (`identical: TRUE` for `%>%` vs `|>`), lesson-04's pipe/import/verbs/running-dataset blocks,
  lesson-05's ggplot-repertoire (`p1 layers: 3, vline 17.625`; medians `13.3 10.75`; slopes
  `0.2 0.64`), cut-quantile (`6 6 5 6`; breaks `296 367 427 468.5 571`; group 4) and two-sigma
  blocks (line C flagged), and all three lesson-06 blocks (including the `str_view` rendering and
  the heights pipeline).
- `python3 tools/check.py` → 222 HTML files, 196 quizzes, **QC clean** except the one pre-existing
  unrelated advisory (`econometrics-2/lesson-06`: 'trivially'). The two l06 registration notices
  the fixer reported are gone because the workflow has since rebuilt `data/generated.js`.
- JS loads under JavaScriptCore: registry + base module = **7 lessons** (overview + l01–l06; l02
  `[stretch]`, type still `"core"`); `assessments-ps-year1-a.js` = **5 problem sets**, mock
  100 marks / 120 min / 8 common errors. Lesson-06 quiz JSON parses (6 questions, short/numeric
  schema as in lesson-05). `docs/coverage-overrides.json` parses and matches `data/coverage.js`
  for the two changed entries.

## 2. Blind-solve results (per item; computed before reading any stored answer)

Question stems were extracted mechanically with answers masked; every item was solved by
execution (Rscript/python3) or on paper first, then compared.

### Lesson-06 quiz (6 items) — 6/6 agree

| # | My blind answer | Stored | Agree |
|---|---|---|---|
| 1 | detect→logical vector; subset→matching strings; view→printed marked matches (dev tool); match→matrix, full match col 1 + one col per group, NA rows | same | ✓ |
| 2 | `sum = 2` (TRUE TRUE FALSE FALSE, executed) | 2 | ✓ |
| 3 | `^`/`$` pin start/end; unanchored = search, anchored = validation; anchored belongs in validation | same | ✓ |
| 4 | `str_replace(x, "^(\\d{2})/(\\d{2})/(\\d{4})$", "\\3-\\2-\\1")` → `"2025-11-30"` (executed) | same call | ✓ |
| 5 | `str_replace` rewrites first match only; use `str_replace_all`; (stored adds the `" +"` refinement, correct) | same | ✓ |
| 6 | 5×30.48 + 10×2.54 = **177.8** cm | 177.8 | ✓ |

Side-claims in the mark schemes verified by execution: `[A-Z]*` passes all four skus; `[A-Z]?`
passes `"A-1"` and `"-9"` only — both match worked example 2's executed output.

### Lesson-06 practice (4 items) — 4/4 agree

1. `TRUE TRUE FALSE FALSE FALSE` (executed); `[A-Za-z]{1,2}` admits `"aa12"` **and** `"Aa12"`
   (executed) — stored solution says exactly this. ✓
2. `"Jane Smith"`; `"Smith"` returned **unchanged** on no match (executed). ✓
3. trim + lower → 2 distinct values; `sum(str_detect(clean, "^ok$"))` = **3**; stored also
   correctly rules out `str_count()`. ✓
4. `extract(..., regex = "Q(\\d)-(\\d{4})", convert = TRUE)` → integer 3/1, 2024/2025;
   `separate(sep = "-")` leaves `"Q3"`/`"Q1"` as text (executed). ✓

### R mock (9 items) — 9/9 agree

Part I (prose, solved on paper from the alignment evidence): principle list, question-to-plot map
and the four function behaviours all match the stored model answers; the stored chart-critique
arithmetic is right (drawn 36 vs 12 = ratio 3 for a true 516/492 = 1.049, i.e. 4.9%).

Part II (pipelines written independently against the shipped CSV, then compared):

| Q | My independent result | Stored | Agree |
|---|---|---|---|
| 4 | tail rows 2017–2022; 23 obs. of 3 int | same | ✓ |
| 5 | GDP_bn 1627.4/1662.6/1692.0; cols Year, Weekly_pay, GDP_bn | same | ✓ |
| 6 | Flagged **Audio and Toys** (online ahead); Audio 459.1 vs 304.1+121.5=425.6; Kitchen gap 52.0 < 129.8 | same, loop output matches my run verbatim | ✓ |
| 7 | 23 rows drawn; panel y-range 282.25–584.75 (= 282.2/584.8 under R rounding); 571/296 = 1.93 | same | ✓ |
| 8 | 9 + 10 → 10 rows; unmatched West/2022 (NA growth); r = **0.3929** | same | ✓ |
| 9 | `King|Queen` matches incl. *Kingdom of Rust*; props 0.50/0.50/0.50/0.25 → 0.50/**0.25**/0.50/0.25 after `\b`; apostrophe forms still match | same; stored `str_view` output matches my run character-for-character | ✓ |

The stored Part II solution code was also executed **verbatim**: the Q6(b) loop, Q9(a) `str_view`
and Q9(b) table reproduce the stored text exactly. The one discrepancy found is Q6(a)'s displayed
summary table (defect D1 below).

## 3. Numbers, datasets and claims

- **Growth anchors recomputed from the shipped CSV by this verifier:** 2019 **+1.604**, 2020
  **−11.031**, 2021 **+7.597** (and 2022 +4.102 as displayed), median **2.163**, 2021 weekly pay
  **542** — all as quoted on lesson-04 and in both reports.
- **CSVs:** `assets/data/uk_gdp_and_weeklyWage.csv` and `assets/data/ONS-England_population.csv`
  are **byte-identical** to the course-pack originals (`cmp`). The 23-row table inlined in
  lesson-04's running-dataset block is **line-for-line identical** to the shipped CSV (the fixer's
  item-15 concern is closed). The mini-ONS rows inlined in the import-idiom block (56287000 /
  56550000 / 56536400) match the real file; the `[8:58, ]` claim verified: data-frame rows 8–58
  hold 1971–2021 (51 rows), rows 1–7 are the metadata.
- **Pipes:** `identical()` equivalence of `%>%` and `|>` pipelines verified by execution in both
  lesson-03 and lesson-04 blocks; `sales %>% .$revenue` and `%>% apply(., 2, f)` work;
  `sales |> .$revenue` and the bare-`.` form fail under `|>` as claimed. One over-strong comment
  found (D2).
- **Reshaping bridge:** mapping table semantics (`gather(df, key, value, cols)` ↔
  `pivot_longer`; `spread(df, key, value)` ↔ `pivot_wider`; `separate`/`unite`/`extract`
  unchanged) confirmed by the executed block: 9 = 9 rows, same-rows-different-order TRUE, spread
  and unite round trips TRUE, `convert = TRUE` re-typing shown.
- **Other prose arithmetic spot-checked from premises:** 5830.5/5 = 1166.1; 4535.5/5 = 907.1;
  4580.5/4 = 1145.125 (gap 238.025); 97600/2510 = 38.884462 vs mean-of-ratios 38.707766 (gap
  0.176696); dates 19+28+1 = 48 days; two-sigma hand-checks 39.90+1.96×4.489 = 48.70 and line-A
  gap 3.42; mock marks 20+8+12 = 40 and 4+4+18+8+10+16 = 60; sample-exam string weighting
  12+16 = 28/100; South–North employment gap ≈ 6 points. All correct.
- **Coverage:** hub claim "six lessons serve 7 of the 11 recorded topic slugs" verified (11 slug
  keys exist; 7 listed as served; statistical-procedures separately marked partial).
  `statistical-procedures-in-r` and `reproducible-reporting-markdown` read `partially_taught` in
  both `data/coverage.js` and `docs/coverage-overrides.json`, with the remaining `lm()`/`t.test()`
  and no-executed-render gaps stated. The wrangling entry lists l04 + l06.
- **Links:** `assessments.html#problem-sets` resolves (the id is emitted by `js/render.js` line
  438; 43 pre-existing uses of the same anchor). CSV links use correct relative paths from each
  page.

## 4. Labels, relabel semantics, and additions-only

- **Provenance lines:** present on every new section/lesson — lesson-01 WE4, lesson-03's "Two
  pipes" paragraph, lesson-04's three new sections and running-dataset section, lesson-05's three
  new sections, lesson-06's provenance box, hub ML3 knit section and revision-priority note,
  lesson-02's relabel paragraph, the registry's l06 summary and header comment, and the mock
  brief. All say "authored in GTA batch, pending independent verification"; none claims to be
  official text, and the mock brief states explicitly that nothing reproduces the sample exam.
- **New-module-leader caution:** present beside every exam-**format** claim (structure / points /
  minutes / submission): hub "How this module is assessed", hub ML3 knit section, lesson-05
  eight-principles and two-sigma provenance lines, lesson-06 provenance and "Why this matters",
  the mock brief, and the registry l06 summary. One borderline gap in lesson-04's exam-idiom
  sentences recorded as D4 (nit).
- **Lesson-02 relabel:** the diff to the lesson page is exactly one inserted paragraph; the
  registry change is the summary prefix plus `stretch: true` with `type: "core"` kept. Verified in
  `js/engine.js`: `stretch` affects only the readiness-map grouping (line 221: ready+stretch →
  "Optional stretch"), exclusion from the reinforce/apply picks (lines 285–288) and eligibility
  for the optional stretch slot (line 300); `scoreLesson` penalises only `type === "extension"`
  (the cited line ~245), which was correctly **not** set. No quiz scoring, answer keys or
  readiness-status semantics change. The fixer's engine citations are accurate.
- **Additions-only:** confirmed with `git diff HEAD` over the IDS files — every deleted line is a
  disclosed replacement (hub roster line, hub coverage paragraph, the false "without a computer"
  assessment sentence, extended learning objectives, lesson-03's re-executed expected output,
  lesson-05 related/next-action lines, coverage notes/statuses, l02/l05 summaries, registry
  header, Python PS brief, `stretch: false`). No existing ids, slugs, URLs, questions, answers or
  array entries were removed. Lessons array 6→7, problemSets 4→5, as recorded.

## 5. Defects (each with the exact minimal fix)

**D1 — mock Q6(a): displayed output is not the verbatim stdout of the displayed code.**
`data/parts/assessments-ps-year1-a.js`, mock `solutionsHtml`, question 6(a). The displayed
pipeline ends at `ungroup()` with no print or rounding, yet the output `<pre>` shows `s` to one
decimal place (`50.7`, `35.7`, …). Running the shown code and printing gives `50.69177` etc., so
the "outputs are real" header claim fails for this one block (the `m` column is exact either way).
Minimal fix — in the Q6(a) code block, old:
`  ungroup()</code></pre>` → new:
`  ungroup()\nprint(as.data.frame(stats %>% mutate(s = round(s, 1))))</code></pre>`
(verified: this line reproduces the stored table character-for-character).

**D2 — lesson-04 pipe block, over-strong comment about the native pipe.**
`content/year-1/introduction-to-data-science/lesson-04-importing-cleaning-and-reshaping.html`,
final comment of the `%>%` block. Old: `# The native pipe rejects both habits: a bare _
placeholder needs a named argument, and |> cannot pipe into $.` The second clause is false on
R ≥ 4.3: `sales |> _$revenue` works (verified under R 4.5.2, the version badged on the page).
Minimal fix: change `and |> cannot pipe into $` to `and |> cannot pipe into .$ (R 4.3+'s _$col
is the nearest native spelling)`. The surrounding prose ("Neither habit works under the native
pipe") is about the `.`-based habits and is correct as written.

**D3 — lesson-01 WE4 intro, underivable number (nit).**
`lesson-01-r-rstudio-and-vectors.html`, WE4 opening paragraph: "January and December are 45
characters of nothing to R". The figure 45 has no derivable basis from any premise on the page
(it is not the day gap, a string length, or a character-code difference). Minimal fix: replace
the clause with `and month names are just characters to R`.

**D4 — lesson-04 exam-idiom sentences lack the new-leader hedge (nit; the mandated format-claim
check itself passes).** Three confident claims about the exam's idiom — "in the exam the taught
line is the expected answer" (import section), "the exam paper's partially-written pipelines will
be in `%>%`" (pipe section), "on an exam paper the older spellings are the ones you will read"
(reshaping section) — carry GTA provenance but not the 2025-26 new-leader caution that every
points/structure claim in the batch carries. Minimal fix (one edit suffices): in the pipe
section, change "because the exam paper's partially-written pipelines will be in `%>%`" to
"because the prior delivery's sample paper writes its partially-completed pipelines in `%>%`
(new module leader for 2025-26, so indicative)".

Rejected as non-defects after checking: the sample-exam-shaped `4/4/18/8/10/6/10` vs the mock's
merged 16-point final question (disclosed); the pre-existing hub ML3 practice item's 13.9→13.35
figures (unchanged by this batch); the `assessments.html#problem-sets` anchor (emitted at render
time); the Q7 "282.2 to 584.8" phrasing (consistent with R's round-half-even on 282.25/584.75).

## 6. Copyright audit

Method: 8-gram and 6-gram token-overlap scans of every changed/new platform file against **every**
`.Rmd`/`.md` in the course pack (all copies, including `IDS_COMPLETE_FINAL`), plus manual
side-by-side comparison of the mock against the sample exam (Part I docx text and Part II `.Rmd`,
both read from the pre-existing scratch extraction) and of lesson-06's pipeline against
`Tutorial_Week8(_soln).Rmd`. Over 15 passages compared, including all nine mock questions.

Findings — **clean**:
- The only n-gram overlaps anywhere are: (a) the OGL-licensed dataset rows themselves (inlined
  23-row table ↔ `IDS_Datasets.md`); (b) the course's one-line growth-rate `mutate()` and the
  `cut(quantile(..., type = 7), include.lowest = T, labels = F)` idiom — both deliberately echoed,
  labelled on-page as the course's own call shapes, and both single function-call facts rather
  than expression; (c) the `extract(..., c("feet", "inches"), regex = "(\\d)'(\\d{1,2})")` call
  shape in lesson-06 — same column names and regex as the course's heights exercise, on invented
  data; a call-shape fact, noted here for completeness.
- Mock vs sample exam: every question is format-matched and content-fresh — different dataset
  (the OGL teaching CSV plus three invented in-question tables; the exam's two CSVs were *not*
  copied to the platform), different scenarios (retailer chart vs newspaper chart; employee
  records; sales channels vs gender pay; regions/jobs vs graduates; film titles vs babynames),
  different wording throughout. The eight principle *names* match the sample exam's list — they
  are the taught taxonomy the exam names, i.e. facts; all glosses and the worked critique are
  own-words on the platform's own specimen.
- Lesson-06's heights pipeline shares only the task shape with the course's: different data
  (9 invented entries vs `dslabs::reported_heights`), different units (cm vs inches), different
  mechanism (`case_when` + `str_match` arithmetic vs `convert_format` replace-chains +
  `words_to_numbers`).
- No handout/tutorial/solution prose sentence appears, copied or closely paraphrased, anywhere in
  the new material (zero prose n-gram hits; the only 6-gram hit in the mock is the module title).

## 7. Open item

Item 16 of the alignment report remains open and untouched, correctly: someone with PDF access
must read `IDS_Exam.pdf` (and lecture batches 6–9) to confirm or rule out regression-table
interpretation in the current year's assessment. Every exam-format claim in this batch already
carries the new-leader caution partly for that reason.
