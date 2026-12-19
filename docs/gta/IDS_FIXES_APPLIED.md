# BUSI40003 Introduction to Data Science — GTA fixes applied

Date: 2026-12-19. Fixer: implementation pass over the 16-item fix list in
`docs/gta/IDS_ALIGNMENT.md`. All new content is labelled on-page:
*"ground-truth aligned, December 2026 — serves <real-course week/exam part>,
authored in GTA batch, pending independent verification"*, and every place an
exam-format claim is made carries the new-module-leader (2025-26) caution.
British English throughout. Nothing was deleted: the Python strand, the
lesson-02 enrichment material and all pre-existing ids, slugs, URLs, answer
keys and array entries are preserved; the work is additions and relabels only.

**Copyright/integrity:** the real course materials were used as verification
evidence only. No handout/tutorial/exam prose, question text or solution text
was copied or reworded. New sections and the mock use fresh examples and fresh
questions in the course's *formats* (function names, call shapes, mark-scheme
structure and dataset column names are facts, not expression). The two
datasets copied in (`uk_gdp_and_weeklyWage.csv`, `ONS-England_population.csv`)
are ONS-derived public teaching data — Crown copyright, used under the Open
Government Licence v3.0, with the OGL attribution stated at every point of use
(lesson-04 twice, lesson-05 once, mock brief once).

## Execution environment

Every R snippet written in this batch was executed with
`/usr/local/bin/Rscript --vanilla` under **R 4.5.2** (dplyr 1.2.0,
tidyr 1.3.2, stringr 1.6.0, ggplot2 4.0.2, readr 2.2.0, tidyverse 2.0.0) in
the scratch directory
`/private/tmp/claude-501/-Users-arvindthandi/a73f1aa7-88f1-449a-8d31-6121bc2fdfb0/scratchpad/gta/ids-fix/`
(scripts `b01_dates.R`, `b03_masking.R`, `b04_pipe.R`, `b04_import.R`,
`b04_verbs.R`, `b04_ukgdp.R`, `b05_ggrep.R`, `b05_cut.R`, `b05_rule.R`,
`b06_four.R`, `b06_regex.R`, `b06_heights.R`, `b06_practice.R`,
`mock_q12.R`, `mock_q3.R`, `mock_q4.R`, `mock_q5.R`, `mock_q6.R`,
`verify_growth.R`). Every expected-output block on the pages is pasted
captured stdout. The report's headline numbers were re-verified against the
real CSV before being quoted: growth 2019 +1.604 / 2020 −11.031 /
2021 +7.597 (%), median 2.163, 2021 weekly pay 542. The dslabs, quantmod,
english and babynames packages were **not** needed: all examples were designed
around available packages, so no adaptation note applies.

## Item-by-item record

| # | Type | Status | Where |
|---|------|--------|-------|
| 1 | Section edit — hub exam format | **Applied** | `content/year-1/introduction-to-data-science.html`, "How this module is assessed": the false "without a computer" sentence replaced with the two-part structure (Part I closed-book 40 pts/40 min; Part II partially open book **in R/RStudio**, 60 pts/80 min, pre-downloaded materials only, submit `.Rmd` + compiled PDF), explicit "majority of marks are earned at a computer writing R", format caution naming the new module leader, and a pointer to the new R mock. |
| 2 | Section edit — pipe idiom | **Applied** | `lesson-04-importing-cleaning-and-reshaping.html`: new section "The pipe BUSI40003 writes: `%>%`" with an executed block proving `identical()` of `|>` and `%>%` pipelines and demonstrating the two `%>%`-only habits the course uses (`.` placeholder in `apply(., 2, f)`; `.$col`, with `pull()` named as the tidier spelling), plus the `ungroup()` house-rule note; formal-definitions box amended to name both pipes. Lesson-03's masking worked example extended with a `%>%` pipeline checked `identical()` against the `|>` one (code + expected output re-executed), plus a "Two pipes, one pipeline" paragraph with GTA provenance. |
| 3 | Section edit — reshaping verb bridge | **Applied** | `lesson-04`: new section "The course's reshaping verbs: `gather`, `spread`, `separate`, `unite`, `extract`" — mapping table old↔modern, executed block showing `gather`/`pivot_longer` row-equivalence (same 9 rows, different order), `spread` round trip, `separate(convert = TRUE)`, `unite` round trip and `extract()` with regex groups; states plainly that BUSI40003 materials use the older verbs ("superseded, not deprecated") and both must be readable. |
| 4 | Section edit — import idiom reframe | **Applied** | `lesson-04`: new section "What BUSI40003 itself writes: `read.csv(..., stringsAsFactors = F)`" after worked example 1 — keeps the typed `read_csv` teaching, adds the house call with the abbreviated `F`, the `./data/` project-relative convention, and an executed ONS skip-the-metadata demo (slice → `colnames<-` → `as.numeric`), with the real file's `[8:58, ]` slice stated in prose. Links both platform-hosted CSVs with OGL attribution. |
| 5 | New section → **new lesson** (⚑ larger option taken) | **Applied** | New `content/year-1/introduction-to-data-science/lesson-06-strings-and-regex.html` (3 executed R blocks, all required content: `str_detect`/`str_view`/`str_match`/`str_subset`, `str_replace(_all)`, `str_trim`, `str_to_lower/upper/title`, groups + `\1` backreferences, anchors `^ $`, quantifiers `? * {1,2}`, alternation, `\b` word boundaries, a fresh-data heights-style free-text→numeric pipeline with `case_when`/`between`, and `extract()`); 4 practice items with R-verified solutions; 6-question answer-generation quiz (`y1-introduction-to-data-science-l06-quiz`, parses). Registered in `data/parts/module-y1-introduction-to-data-science.lessons.js` (id `y1-introduction-to-data-science-l06`, `officialTopics: ["data-wrangling-with-tidyverse"]`); hub roster + coverage paragraph updated; `data/coverage.js` wrangling entry gains l06. Ripple into roster text handled (fix-list flag). |
| 6 | New section — graphical excellence + EDA taxonomy | **Applied** | `lesson-05`: "The eight principles of graphical excellence — the vocabulary the module marks against" — the eight named principles each with an own-words gloss, a full worked critique of the lesson's own truncated-axis specimen (principle → feature → consequence, including what passes), and the variation/covariation question-to-plot table (1 numeric → histogram/density; 1 categorical → counts; cat×num → boxplot per group; cat×cat → counts/tile; num×num → scatter). Exam-weight claims carry the new-leader caution. |
| 7 | New section — course ggplot repertoire | **Applied** | `lesson-05`: "The course's ggplot repertoire" — executed block building and interrogating histogram + `geom_density` + `geom_vline(aes(xintercept = mean(x)))`, `geom_boxplot` with `as.factor`, `geom_smooth(method = "lm")` with `scale_color_discrete(name=)` (slopes 0.2/0.64 recovered from the built object; all three figures rendered to file and deleted); second executed block for the `cut(x, quantile(x, probs = seq(0,1,0.25), type = 7, na.rm = T), include.lowest = T, labels = F)` quartile idiom on the real Weekly_pay column (groups 6/6/5/6); `sec_axis` dual-axis construction covered at recognition level with a pointer to the existing dual-axis trap box. |
| 8 | New section — 1.96 comparison rule (⚑) | **Applied** | `lesson-05`: "A first statistical procedure in R: the two-sigma comparison screen" — executed `%>%` pipeline (grouped mean/sd, `ungroup()`) then a `for` loop over group labels with `filter() %>% pull()` and the `1.96*sqrt(s1^2+s2^2)` decision printed via `paste()`, on fresh invented shift-output data (seeded, reproducible; one group flagged, hand-check shown). Explicitly states the rule uses raw sds, not standard errors (no √n), and is a screen, not a test. Coverage status for `statistical-procedures-in-r` moved `uncovered` → `partially_taught` **only alongside** this section, in both `data/coverage.js` and `docs/coverage-overrides.json` (the generator's source of truth), with the remaining `lm()`/`t.test()` gap kept on record. |
| 9 | Section edit — dates | **Applied** | `lesson-01`: new "Worked example 4 — dates: text until you say otherwise" — executed `as.Date()` block covering format codes `%Y %y %m %d %b`, character vs numeric input (`as.Date(as.character(20260112), "%Y%m%d")`), date arithmetic (48 days, verified by hand in prose), and `format(date, "%b")` + `factor(levels = month.abb)`; learning objectives extended. |
| 10 | New section — R Markdown workflow | **Applied** | Hub Mini-lesson 3: new "The R Markdown knit workflow — what the module actually submits" — YAML header skeleton, heading/emphasis markup, named chunks, `echo=FALSE`/`eval=FALSE` chunk options, knit/`rmarkdown::render` to PDF in a fresh session, the exam's submit-`.Rmd`-plus-PDF requirement (with new-leader caution), and a rehearsal exercise. `reproducible-reporting-markdown` note updated in `data/coverage.js` + `docs/coverage-overrides.json` (status stays `partially_taught`; remaining gap — no full worked `.Rmd` lesson with executed render — kept honest). |
| 11 | Relabel — lesson 02 enrichment (⚑) | **Applied** | `data/parts/module-y1-introduction-to-data-science.lessons.js`: l02 summary now opens "Enrichment beyond BUSI40003 as taught (…deprioritise for January exam revision…)" and `stretch: true` set. Field semantics confirmed against the UI before the change: in `js/engine.js`, `stretch: true` routes a ready lesson into the "Optional stretch" recommendation slot and out of the reinforce/apply picks (lines 219–301) — exactly the deprioritise-without-removing intent; `type` left `"core"` deliberately, because `type: "extension"` would additionally change readiness scoring (engine line 245), which the report did not ask for. A matching reader-facing relabel paragraph added to lesson-02's provenance box. Lesson content untouched. |
| 12 | Relabel — Git de-emphasis (⚑) | **Applied** | Hub Mini-lesson 3, end of the Git workflow subsection: one revision-priority note — version control is not assessed in the taught materials or sample exam, Markdown submission is; teaching kept, coverage entry for `version-control-git-github` left as-is per the report. |
| 13 | New practice — R mock in the real format (⚑) | **Applied** | `data/parts/assessments-ps-year1-a.js`: appended `ps-y1-introduction-to-data-science-r-mock` (100 marks, 120 min) in the real two-part shape — Part I closed book 40/40 (chart critique naming the 8 principles 20; variation/covariation taxonomy 8; explain `str_detect`/`str_subset`/`str_match`/`str_replace_all` 12) and Part II open book in RStudio 60/80 with the sample paper's question shapes on fresh data (course-idiom `read.csv` load + `tail`/`str` 4; `mutate` scaled column + `select(-col)` 4; grouped mean/sd + 1.96 `for`-loop screen 18; time-series plot + comment 8; `full_join` + scatter + correlation + comment 10; `str_view`/`str_detect` alternation + grouped proportion + plot + word-boundary refinement + comment 16). All Part II solutions executed; outputs pasted verbatim (flagged categories Audio/Toys; join 9+10→10 rows with West/2022 unmatched; r = 0.3929; proportions 0.50/0.50/0.50/0.25 → 0.50/0.25/0.50/0.25 after `\b`). Build wiring checked: `tools/build.py` globs `data/parts/assessments-*.js`, so appending to this existing part file needs no registration edit and `build.py` was not run. Fresh questions/data throughout; format provenance + new-leader caution in the brief. |
| 14 | Section edit — Python PS brief | **Applied** | Same file: one sentence added to `ps-y1-introduction-to-data-science`'s brief pointing R-first revisers to the R mock and keeping the Python set as Year-2 transfer practice. |
| 15 | Dataset swap (light touch) | **Applied** | `assets/data/uk_gdp_and_weeklyWage.csv` and `assets/data/ONS-England_population.csv` copied from the course pack (byte-identical; OGL attribution added at each point of use). `lesson-04` gains "The module's running dataset: `uk_gdp_and_weeklyWage`…" — the full 23-row table inlined via `read.csv(text = …, stringsAsFactors = F)` so the block self-executes, the course's exact derived-column line `GDP_growth_rate = (GDP_m - lag(GDP_m)) / lag(GDP_m) * 100`, and the verified anchors 2019 +1.604 / 2020 −11.031 / 2021 +7.597 / median 2.163 printed as real output. The invented store data stays where it serves the ratio-trap point, as specified. The lesson-05 quartile block (item 7) also runs on the real Weekly_pay column. An early draft of the inline table contained mistyped mid-table values; it was caught by cross-checking against the real CSV and regenerated programmatically from the file — worth the independent verifier re-diffing the inline block against `assets/data/uk_gdp_and_weeklyWage.csv`. |
| 16 | ⚑ Second-review, **no-edit** | **Not edited (as instructed)** | Still open: someone with PDF access must read `IDS_Exam.pdf` (and lecture batches 6–9) to confirm or rule out regression-table interpretation (the Q21–Q23 tinytable HTMLs) in the current year's assessment and the week-9 lecture topic. If confirmed, a reading-`lm`-output section (coefficients, SEs, stars, interactions, R²) becomes a high-priority addition that nothing in this batch covers. Every exam-format claim added in this batch already carries the new-leader caution partly for this reason. |

## Files changed

- `content/year-1/introduction-to-data-science.html` — items 1, 5 (roster + coverage paragraph), 10, 12; lesson-02 roster line relabel.
- `content/year-1/introduction-to-data-science/lesson-01-r-rstudio-and-vectors.html` — item 9.
- `content/year-1/introduction-to-data-science/lesson-02-matrices-lists-and-data-frames.html` — item 11 (provenance relabel paragraph only).
- `content/year-1/introduction-to-data-science/lesson-03-control-flow-functions-and-debugging.html` — item 2 (block re-executed; expected output updated).
- `content/year-1/introduction-to-data-science/lesson-04-importing-cleaning-and-reshaping.html` — items 2, 3, 4, 15; objectives + one common-mistakes bullet.
- `content/year-1/introduction-to-data-science/lesson-05-exploratory-analysis-and-visualisation.html` — items 6, 7, 8; objectives, related-lessons and next-action updates.
- `content/year-1/introduction-to-data-science/lesson-06-strings-and-regex.html` — **new** (item 5).
- `data/parts/module-y1-introduction-to-data-science.lessons.js` — items 5, 11 (l06 entry; l02 relabel; header comment).
- `data/parts/assessments-ps-year1-a.js` — items 13, 14.
- `data/coverage.js` — items 5, 8, 10 (wrangling lessons list; statistical-procedures status+note; markdown note). NB the file is generator-owned; the matching curated source `docs/coverage-overrides.json` was updated in lockstep so `tools/gen_coverage.py` reproduces these entries after the next build registers l06.
- `docs/coverage-overrides.json` — items 8, 10 (same two entries).
- `assets/data/uk_gdp_and_weeklyWage.csv`, `assets/data/ONS-England_population.csv` — **new** (item 15; OGL).
- `docs/gta/IDS_FIXES_APPLIED.md` — this record.

Not touched, per the rules: `data/generated.js`, `data/assessments.js`, `tools/build.py` (not run), all answer keys/ids/slugs/URLs of existing material, and every existing array entry (additions only — verified: lessons array grew 6→7, problemSets 4→5).

## Gates run

- `python3 tools/run_r_examples.py "content/year-1/introduction-to-data-science/*.html" "content/year-1/introduction-to-data-science.html"` →
  **"R code blocks: 34 executed (34 passed, 0 failed), 0 skipped as non-runnable."**
  (Baseline before this batch, counted from git HEAD, was 23 R blocks across lessons 01–05; the batch added 11 executable blocks — 1 in lesson 01, 4 in lesson 04, 3 in lesson 05, 3 in the new lesson 06 — and modified one existing lesson-03 block, giving 34, all passing.)
- `python3 tools/check.py` → 222 HTML files, 196 quizzes checked. Exactly the expected pre-build state: **2 problems, both the registration notice for the new id** `y1-introduction-to-data-science-l06` not yet in `data/generated.js` (once from `data-readiness-lesson`, once from `data-lesson-complete`; resolved by the next `tools/build.py` run, which this batch was barred from executing), plus the one pre-existing unrelated advisory (`econometrics-2/lesson-06`: 'trivially'), which predates this batch.
- JS parse checks (JavaScriptCore `jsc`): `module-y1-introduction-to-data-science.js` + `.lessons.js` load cleanly (7 lessons registered, l02 `[stretch]`, l06 present); `assessments-ps-year1-a.js` loads cleanly (5 problem sets, mock = 100 marks/120 min, 8 common errors).
- JSON parse checks: lesson-06 quiz block parses (6 questions, answer-generation schema copied from lesson-05 — `short`/`numeric` with `marks`, `hint`, `markScheme`, `model`/`solution`, `explain`; no MCQs); `docs/coverage-overrides.json` re-parses; the `EFDS.coverage` object in `data/coverage.js` re-parses as JSON.

## New practice items verified

Mock Part II solutions all executed end-to-end in the scratch directory with the
real CSV present under `./data/`: Q4/Q5 outputs (tail, str, mutate+select),
Q6's grouped table and loop verdicts (Audio and Toys flagged; Audio hand-check
459.1 > 425.6 and Kitchen counter-check 52.0 < 129.8 both stated in the model
answer), Q7's `ggplot_build` row count (23) and y-range (282.2–584.8) plus the
296→571 factor 1.93, Q8's 9+10→10 rows, West/2022 NA row and r = 0.3929, and
Q9's `str_view` output (which deliberately surfaces the Kingdom-of-Rust false
positive), proportions before and after the `\b` refinement. Lesson-06's four
practice solutions were additionally executed as a batch (`b06_practice.R`).
Lesson quizzes: every numeric answer in the new l06 quiz traces to executed
output (sum = 2; 177.8 cm) or arithmetic shown in the solution.

## For the independent verifier

1. Re-run both gates above; after a `tools/build.py` run, `tools/check.py`
   should go fully clean and `tools/gen_coverage.py`/`check_coverage.py` should
   reproduce the three IDS coverage entries from the updated overrides.
2. Diff the inline 23-row table in lesson-04's running-dataset block against
   `assets/data/uk_gdp_and_weeklyWage.csv` (see item 15 note).
3. Spot-check the no-copying rule: the new heights pipeline, mock questions
   and all prose against the course `.Rmd`s — shapes should match, text and
   data values should not (except the shared public dataset and function/column
   names).
4. Item 16 remains open and is the one thing in the alignment report this
   batch could not progress.
