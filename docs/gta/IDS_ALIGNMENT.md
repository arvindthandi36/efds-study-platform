# BUSI40003 Introduction to Data Science — ground-truth alignment report

Date: 2026-12-19. Analyst: read-only pass over the owner's legitimate copies of the real course
materials in `/Users/arvindthandi/Downloads/Data science Beginingings /` (note trailing space in the
folder name) and the extracted sample exam under
`/private/tmp/claude-501/-Users-arvindthandi/a73f1aa7-88f1-449a-8d31-6121bc2fdfb0/scratchpad/gta/ids-sample-exam/`,
compared against the platform's IDS module (R strand lessons 01–05, hub, lesson registry, coverage,
problem set).

**Limitation (stated once):** every `.pdf` in the course pack is unreadable on this machine and was
skipped — that includes all 9 lecture decks, tutorial-slide batches, the group assignment brief
(`IDS_Group_Assignment.pdf`), `IDS_Exam.pdf`, and the handout-solution PDFs. The week-by-week map
below is built from the `.Rmd` handouts/tutorials (with solutions), the sample exam (Part I docx text
extracted, Part II `.Rmd`), `IDS_Datasets.md`, the CSVs, and the three `table*_Q2x.html` files.
Weeks 9–10 lecture/tutorial content exists only as PDFs, so that week is mapped by filename only.
Numeric values repeated from solutions below were independently recomputed with
`/usr/local/bin/Rscript` in the scratch directory (growth rates 1.604 / −11.031 / 7.597; median GDP
growth 2.163; S₁₀ = 385; 2021 weekly pay 542 — all confirmed).

---

## 1. Real course map

Module author of the materials: Dr. Gah-Yi Ban (handouts) with Ilse Cuevas Andrade (tutorials),
Imperial College Business School. Note: the 2025-26 handbook names a **new module leader (Fintan
Nagle)** — these materials are the prior delivery; see §4 caution about `IDS_Exam.pdf`.

### Week-by-week (handout = in-class exercises; tutorial = follow-up practical)

| Wk | Handout topic | Tutorial topic |
|---|---|---|
| 1 | Getting started: R Notebook / code chunks, arithmetic + BIDMAS, whitespace style, variables and `<-`, re-assignment, types (`handout01.Rmd`) | Variable naming, UK GDP growth-rate calc from scalar variables, **dates: `as.Date()` with `%Y %m %d %y %b` format codes**, built-in functions (`round`, `sqrt`, `floor`, `class`), `?help` (`Tutorial_week1.Rmd`) |
| 2 | Comparison operators, Booleans, vectors via `c()`, vectorised comparison, `as.Date(as.character())` on numeric date vectors, `is.na`/`which`, `data.frame(...)`, indexing `[ ]`/`$`/`append`, **`read.csv("./data/…", stringsAsFactors = F)`**, `View(head())`, `if…else` with `which()`, `for` loops with `nrow()`, `paste()`; then **the `%>%` pipe** with `select`, `filter`, `mutate` + `lag()`, `arrange(desc())` (`handout02.Rmd`) | `na.omit`, writing functions (`compute_s_n`: loop vs vectorised, S₁₀ = 385), leap-year subset via loop + nested `if` + `rbind` (`Tutorial_week2_*.Rmd`) |
| 3 | Tidyverse continued: **`cut()` + `quantile(probs = seq(0,1,0.25), type = 7)`** quartile binning, `arrange`, `group_by` + `summarise` + **`ungroup()` (house rule: always ungroup)**, `na.rm = T`, `summary()` + `parse_number()` (median growth 2.163) (`handout03.Rmd`) | `EuStockMarkets` (base): yearly group means; `LifeCycleSavings`: `pull()`, the dot `.$`, `case_when()`, `between()` (`Tutorial_week3_ex.Rmd`) |
| 4 | **ggplot2**: `geom_point`/`geom_line`, `aes` placement, `labs`, `theme(plot.title = element_text(...))`, **dual y-axis via scale factor + `scale_y_continuous(sec.axis = sec_axis(...))`**, GDP per capita (`handout04.Rmd`) | Scatter + colour by `case_when` category, `scale_color_manual`, `geom_smooth(method = "lm")` on `LifeCycleSavings` (`Tutorial_week4_exercise.Rmd`) |
| 5 | Histograms: `geom_histogram(bins=…)`, fill/colour/`linetype`, **`geom_vline(xintercept = mean())`**, `theme_minimal` customisation (`handout05.Rmd`) | Part 1: histogram + **`geom_density`** + `after_stat(density)`, alpha/fill. Part 2: **R Markdown mechanics — knit to PDF, headings, emphasis, chunk options `eval=FALSE`/`echo=FALSE`, YAML** (`Tutorial_week5_part2.Rmd`) |
| 6 | Data wrangling (tidy data): **`gather`, `spread`, `separate`, `unite`** on `dslabs` fertility/life-expectancy CSVs, `convert = TRUE` (`handout06.Rmd`) | Same verbs on ggplot2's `economics`; ONS England/Wales CSV clean-up (row slicing `[8:58, ]`, `colnames<-`, `as.numeric`), `rbind`, then **`inner_join`/`left_join`/`right_join`/`full_join` with `by = c(...)`** (`Tutorial_week6_exercise.Rmd`) |
| 7 | EDA: `head`/`str`, NA detection via `colSums(is.na(.))` and `apply` inside pipes, **custom IQR `detect_outlier()` function**, repairing corrupted columns from the original ONS CSVs with loops, `geom_smooth(method="lm")` trend line, **`geom_boxplot` by quartile group with `as.factor`** (`handout07.Rmd`) | `airquality` Ozone outliers: `rowid_to_column`, `drop_na`, quartiles/IQR/bounds, `if_else` flag, scatter with outliers in red (`Tutorial_week7_exercise.Rmd`) |
| 8 | **Data wrangling II — strings/regex** on `dslabs::reported_heights`: `str_detect`, `str_replace(_all)`, regex groups `\\1`, anchors, quantifiers `? *`, character classes (`handout08.Rmd`) | `str_trim`, `str_to_lower/upper/title`, `english::words` number-words, `extract()` vs `separate()`, full `convert_format`/`case_when`/`between` heights pipeline (`Tutorial_Week8.Rmd`) |
| 9–10 | Lecture 9 + "tut week 9/8" exist as PDFs only (unreadable). Revision `.Rmd`s: **`quantmod::getSymbols`** AAPL 2021 / BTC-USD 2022, `data.frame(date = index(x), coredata(x))`, daily returns via `mutate((Close - lag(Close))/lag(Close))`, `format(date, "%b")` + `factor(..., levels = month.abb)`, `lubridate::floor_date(unit="week")`, grouped weekly high/low/mean (`Exam_sample_questions*.Rmd`, `Revision_exercise*.Rmd`) | — |

### R style actually used (precise)

- **Pipe: magrittr `%>%` exclusively.** Every pipeline in every handout, tutorial and exam solution
  uses `%>%`. The native `|>` never appears in any course file.
- **Reading data: base `read.csv(..., stringsAsFactors = F)`** is the house idiom, including in the
  sample-exam solution. `readr::read_csv` appears only in week 6 for the `dslabs` extdata files. No
  `col_types`, no `na =` arguments, ever.
- **Reshaping: the superseded tidyr verbs** `gather`/`spread`/`separate`/`unite`/`extract` —
  `pivot_longer`/`pivot_wider` never appear.
- **Packages loaded in the materials:** `tidyverse`, `ggplot2` (loaded redundantly alongside
  tidyverse), `dplyr`, `stringr`, `tidyr`, `dslabs`, `english`, `quantmod`, `babynames`
  (lubridate used via tidyverse: `floor_date`, `weeks`).
- **Mix of base and tidyverse by design:** weeks 1–2 are pure base R (`which`, `for`, `if…else`,
  `rbind`, `append`, `nrow`, `paste`); weeks 2–8 switch to pipelines but keep base workhorses inside
  them (`cut`, `quantile(type=7)`, `apply`, `colSums`, `as.factor`, `as.Date`). Functions that
  dominate: `mutate`, `filter`, `select`, `group_by`+`summarise`+`ungroup`, `arrange`, `lag`,
  `pull`, `case_when`, `between`, the join family, `str_*`, `geom_point/line/histogram/vline/
  density/boxplot/smooth`, `labs`/`theme`.
- **House habits that mark an answer as "ours":** always `ungroup()` after grouped summaries;
  `na.rm = T` (abbreviated `T`/`F`); growth rate written `(x - lag(x))/lag(x) * 100`; quartile
  columns made with `cut(x, quantile(x, probs = seq(0,1,0.25), type = 7, na.rm = T),
  include.lowest = T, labels = F)`.

### Datasets actually used

- **Core running dataset:** `uk_gdp_and_weeklyWage.csv` (Year, Weekly_pay, GDP_m; 23 rows,
  2000–2022) and variants `…2.csv`/`…_Pop.csv` (adds Population), `…_na.csv` (has NAs). Nearly every
  handout re-derives `GDP_growth_rate` on it.
- **ONS originals** with 7 junk metadata rows before data: `ONS_UK_GDP.csv` (quarterly, sliced
  `[8:82,]`), `ONS_UK_population.csv`, `ONS-England_population.csv`, `ONS-Wales_population.csv`
  (sliced `[8:58,]`), `ONS-England-Wales_GDP_GrowthRate.csv` (messy multi-column, join practice).
- **Built-ins:** `EuStockMarkets`, `LifeCycleSavings`, `airquality`, ggplot2 `economics`,
  `dslabs` (`fertility-…csv`, `life-expectancy-and-fertility-…csv`, `reported_heights`),
  `babynames` package.
- **Exam datasets:** `employment_rates_by_graduate_type_200723.csv` (102×15),
  `yearly_salaries_by_gender2_200723.csv` (306×11).
- **Group assignment data:** three Our World in Data CSVs (continents, gdp-per-capita-worldbank,
  youth-NEET) per `IDS_Datasets.md`; brief itself is a PDF (unread).
- **Large:** `flights.zip` (flights.csv, not profiled here).

### Assessment style (sample exam + exam-type questions)

Two-part final (60% of module; the other 40% is the group presentation/report):

- **Part I — closed book, WiseFlow, 40 points / 40 minutes.** Written answers, no computer. The
  sample has three questions: Q1 critique a newspaper chart against the **"8 principles of
  graphical excellence"** (4 + 16 points — half of Part I); Q2 how to explore *variation* in one
  variable and *covariation* for each variable-type pairing (8 points); Q3 explain what
  `str_detect()`, `str_view()`, `str_match()`, `str_subset()` do (12 points).
- **Part II — partially open book (pre-downloaded materials only), in R/RStudio, 60 points / 80
  minutes; submit the `.Rmd` and a compiled PDF.** Six questions on two supplied CSVs plus
  `babynames`: load with `read.csv(..., stringsAsFactors = F)` + `tail` (4); `mutate` a scaled
  column then `select(-col)` (4); grouped mean/sd then a **for-loop significance check using the
  rule mean_M > mean_F + 1.96·√(sd_M² + sd_F²)** with `filter`+`pull` and `paste` output (18, of
  which 14 for the loop question); time-series `ggplot` by group + "comment on what you observe"
  (8); `full_join` then correlation scatter + comment (10); `str_view`/`str_detect` name-matching
  and a grouped proportion plot over years + comment (16).
- Interpretive marks are real: three Part II questions end in "comment on what you observe", and
  Part I is entirely prose. Plot questions expect titles/axis labels/legend (`labs`, `ggtitle`,
  `scale_color_discrete(name=…)`) as part of "graphical excellence".
- The exam-type practice question (`Exam_sample_questions.Rmd`) is a quantmod AAPL daily-returns
  build + month-factor ggplot + graphical-excellence commentary — same shape as Part II.

---

## 2. Alignment table — platform R strand vs real course

| Platform item | Real-course counterpart | Verdict |
|---|---|---|
| Lesson 01 (R/RStudio, vectors, indexing, NA, coercion) | Weeks 1–2 handouts/tutorials | **Taught-but-divergent.** Vectors/NA/indexing align; platform omits the week-1 date material (`as.Date` + format codes) and the R-Notebook/code-chunk framing; platform adds coercion hierarchy/floating-point depth the course never touches. |
| Lesson 02 (matrices, lists, three brackets, `solve`, portfolio variance, `t.test`) | — none. The course never teaches matrices, lists, `outer`, `solve`, or `t.test` | **Platform-teaches-but-course-does-not** (candidate enrichment relabel). Only its data-frame/factor sections correspond to week 2. |
| Lesson 03 (control flow, functions, packages/masking, debugging) | Week 2 loops/conditionals, Tutorial week 2 functions | **Taught-and-aligned** in substance (loops, functions, dplyr `filter`/`lag` masking is genuinely useful here); divergent in idiom (course writes `for (i in 1:nrow(df))` with `which()`/`paste()`, platform prefers `seq_along`/vectorisation-first). |
| Lesson 04 (readr typed import, cleaning, six verbs, pivots, joins) | Weeks 2–3 verbs, week 6 reshaping/joins, week 7 cleaning | **Taught-but-divergent, badly on idiom.** Verbs/joins/tidy-data align conceptually. But: platform uses native `|>` (21×) and never shows `%>%`; teaches `pivot_longer`/`pivot_wider` (13 mentions) where the course drills `gather`/`spread`/`separate`/`unite`/`extract`; leads with `readr::read_csv` + `col_types` where the course (and exam solution) use `read.csv(..., stringsAsFactors = F)`; uses invented store data instead of `uk_gdp_and_weeklyWage`. |
| Lesson 05 (summaries, type-7 quartiles, Tukey fences, Anscombe, correlation, one ggplot interrogated, skew/logs) | Week 3 summaries, week 5 histograms, week 7 EDA/outliers | **Taught-but-divergent.** Quartiles/IQR/outliers align well (course's `detect_outlier` is exactly Tukey fences). Missing: `cut()` binning, histogram styling + `geom_vline` + `geom_density`, `geom_boxplot` by group, `geom_smooth`, dual-axis `sec_axis`, and the 8-principles vocabulary the exam marks against. Platform's Anscombe/Spearman/geometric-mean content is enrichment beyond the course. |
| Hub mini-lessons 1–2 (tidy data, EDA — verified in Python) + Python strand + `ps-y1-introduction-to-data-science` (Python) | Whole course is R | **Taught-but-divergent (language).** Already disclosed on the hub; fine as transfer material, wrong as exam practice. |
| Hub mini-lesson 3 (Git, Markdown, storytelling) | No git anywhere in handouts/tutorials/exam; Markdown IS taught (week 5 part 2) and exam-critical (.Rmd + knit submission) | **Split verdict:** Git = handbook-only, not in taught materials or exam → deprioritise for January. Markdown/knitting = **taught-in-course-but-missing-on-platform** (platform has no YAML/chunk-options/knit workflow; coverage.js already says `partially_taught`). |
| Coverage `statistical-procedures-in-r` = `uncovered` | Course's only statistical procedures: the 1.96·√(sd²+sd²) comparison rule (14 exam points) and `geom_smooth(method="lm")` | **Taught-in-course-but-missing-on-platform** — the gap is smaller and more specific than the coverage note implies. |
| — (nothing on platform) | Week 8 + exam: stringr/regex string processing | **Taught-in-course-but-missing-on-platform.** Worth ~12/40 Part I + 16/60 Part II points in the sample exam. Biggest single gap. |
| — (nothing on platform) | Weeks 9–10 revision: quantmod `getSymbols` returns workflow; dates with `format(date,"%b")`, `floor_date` | **Taught-in-course-but-missing-on-platform** (moderate priority — it's the rehearsal vehicle for Part II). |

---

## 3. Divergences that matter for a January exam

Concrete, in rough order of damage:

1. **Pipe operator.** The course writes `%>%` in essentially every chunk; the platform strand never
   shows `%>%` once (native `|>` only). A learner drilled here will still read the exam's partial
   code (`emp_rates <- ???` completion style) but will produce answers in an idiom the marker has
   never taught — and, worse, may not recognise `%>%`-specific habits like the dot placeholder
   (`.$sr`, `apply(., …)`, week 3/7).
2. **Reshaping verbs.** Exam-adjacent drills use `gather(wide_data, year, fertility, \`1960\`:\`2015\`)`,
   `spread`, `separate(..., extra = "merge")`, `unite`, `extract(x, c("feet","inches"), regex=…)`.
   The platform teaches only `pivot_longer`/`pivot_wider`. Conceptually equivalent, syntactically
   alien on paper.
3. **String processing is absent from the platform.** Part I Q3 (12 pts) asks for prose
   explanations of four `stringr` functions; Part II Q6 (16 pts) requires `str_detect`/`str_view`
   with a regex alternation and a grouped proportion plot. 28/100 sample-exam points touch a topic
   with zero platform coverage.
4. **Graphical excellence.** Part I Q1 is 20/40 points for critiquing a chart against the named
   8 principles (substance, no distortion, information-dense, coherence, encourage comparisons,
   broad-to-fine, clear purpose, alignment with verbal description). The platform teaches honest-
   chart instincts (truncated axes etc.) but never the taxonomy the mark scheme names.
5. **EDA vocabulary.** Part I Q2 (8 pts) asks "how to explore variation / covariation" by variable
   type — histogram/density; boxplot-by-group; count/tile; scatter. Platform lesson-05 computes all
   the right things but never teaches this question-to-plot mapping, and has no `geom_boxplot`.
6. **Import idiom.** Exam solution line: `read.csv("…", stringsAsFactors = F)`. Platform leads with
   `readr::read_csv` + declared `col_types` and treats base-R reading as the mistake. For exam
   purposes the taught line is the expected answer; the platform's stance should be reframed, not
   reversed.
7. **The 1.96-rule significance loop.** Part II Q3b (14 pts, the single biggest code question)
   expects a `for` loop over group labels with `filter`+`pull` and
   `mean_M > mean_F + 1.96*sqrt(sd_M^2 + sd_F^2)`. The platform's only statistical comparison is a
   pooled-variance t-test — in Python. Different formula, different language, different shape.
8. **ggplot surface area.** Course-expected: `labs`/`ggtitle`/`xlab`/`ylab`,
   `scale_color_discrete(name=…)`, colour-by-factor lines, `geom_vline(aes(xintercept=mean(…)))`,
   `geom_density` overlay, `geom_boxplot` with `as.factor`, `geom_smooth(method="lm")`, dual axis
   via `sec_axis`. Platform lesson-05 renders one line-plus-point figure and histograms.
9. **R Markdown workflow.** The exam is submitted as `.Rmd` + knitted PDF; week 5 part 2 teaches
   knit, chunk options `eval=FALSE`/`echo=FALSE`, heading levels. Platform has no .Rmd workflow
   anywhere (coverage honestly says so).
10. **Dates.** `as.Date` format codes are week-1 material and reappear in revision
    (`format(date, "%b")`, `month.abb`, `floor_date`). Absent from the platform strand.
11. **`cut()` + `quantile(type=7)` binning.** The course's signature move (weeks 3,4,5,7), absent
    from the platform (lesson-05 teaches type-7 arithmetic but never `cut`).
12. **Hub assessment text is wrong on the exam format.** It says the written exam tests concepts
    "without a computer". The real Part II is 60 of 100 points *at a computer in RStudio*. This
    materially misdirects revision strategy.

## 4. Exam-calibration findings

What the real exam asks (sample exam, both parts, plus exam-type/revision Rmds):

- **Write code** (dominant, Part II): complete or author short tidyverse pipelines on supplied CSVs;
  one `for` loop; one join; one regex filter; three plots. Partial scaffolds (`??? `) appear in
  teaching materials, but the sample Part II gives mostly empty chunks.
- **Interpret results** (recurring): "comment on what you observe" carries marks on at least three
  Part II questions; model comments are 2–4 sentences about trend/volatility/renewed-interest.
- **Short conceptual answers** (Part I): chart critique against named principles, EDA taxonomy,
  explain-what-this-function-does.
- **Predict output: essentially absent.** No "what does this print" questions anywhere in the
  sample exam or exam-type sheets.
- Mark weighting is printed per question (4/4/18/8/10/6/10 in Part II; 20/8/12 in Part I).

How platform IDS practice compares:

- Lesson Practice sections are **predict-output and compute-by-hand** items (coercion outcomes,
  portfolio sd to six decimals, Tukey fences by hand) — excellent rigour, but it rehearses a
  question format the exam does not use, on finance examples the course does not use.
- The only problem set is **Python** (pandas/NumPy/git/t-test). Its own brief discloses the
  language mismatch. There is no R-language practice set, no "comment on this plot" item, no
  Part-I-style prose drill, and no mock in the 40-closed + 60-open structure.
- **Caution needing second review:** the downloads include `IDS_Exam.pdf` (unreadable) alongside
  `table_Q21_summary.html`, `table1_Q22.html`, `table2_Q23.html` — rendered regression tables
  (night-light radiance on manufacturing employment, interaction terms, significance stars,
  population controls; Indian SHRID data). Question numbers ≥21 and regression interpretation do
  not match the sample exam's shape or anything in the 2024-25 handouts. If these belong to the
  **current (2025-26, new module leader) exam**, the January paper may also test reading a
  regression table — something neither the old materials nor the platform teach. Someone with PDF
  access should check `IDS_Exam.pdf` before finalising the fix list.

---

## 5. Fix list

Smallest sufficient repairs. Types: relabel / section edit / new section / new practice /
dataset swap. Targets are exact files. Items marked ⚑ need second review.

1. **Section edit — hub exam-format correction.**
   `content/year-1/introduction-to-data-science.html`, section "How this module is assessed":
   replace the "without a computer" sentence with the two-part structure (Part I closed-book
   written, 40 pts/40 min; Part II open-book **in R/RStudio**, 60 pts/80 min, submit `.Rmd` +
   compiled PDF; only pre-downloaded materials allowed). Highest value-per-byte fix.
2. **Section edit — pipe idiom.**
   `content/year-1/introduction-to-data-science/lesson-04-importing-cleaning-and-reshaping.html`:
   where the native pipe is introduced, add a short block: the course materials and exam solutions
   use magrittr `%>%` (loaded with tidyverse), `x %>% f(y)` ≡ `x |> f(y)`, plus the two
   `%>%`-only habits that appear in the course (`.` placeholder, `.$col`). Echo one example
   pipeline in `%>%` form. Also add one `%>%` sighting to lesson-03's masking example if trivial.
3. **Section edit — reshaping verb bridge.** Same file (lesson-04), pivot section: add a mapping
   table `gather`↔`pivot_longer`, `spread`↔`pivot_wider`, plus two-line introductions of
   `separate`, `unite`, `extract` with the course's own call shapes. State plainly that BUSI40003
   materials use the older verbs and both must be readable.
4. **Section edit — import idiom reframe.** Same file (lesson-04), reading section: keep the typed
   `read_csv` teaching but add the course house-call `read.csv(file, stringsAsFactors = F)` as
   "what the module and its exam solutions write", including the `./data/` project-relative path
   convention and the ONS skip-the-metadata-rows pattern (`[8:58, ]`, `colnames<-`, `as.numeric`).
5. **New section — stringr and regex.** Biggest gap (≈28/100 sample-exam points).
   Add to `lesson-04-…html` (it is the wrangling lesson) or — ⚑ preferable but larger — a new
   `lesson-06-strings-and-regex.html` + registry entry in
   `data/parts/module-y1-introduction-to-data-science.lessons.js` + coverage touch in
   `data/coverage.js`. Must cover: `str_detect/str_view/str_match/str_subset` (the four Part I
   names), `str_replace(_all)`, `str_trim`, `str_to_lower`, groups `\\1`, anchors `^ $`,
   quantifiers `? * {1,2}`, a mini reported-heights-style cleanup, and `extract()`.
   ⚑ Flagged: lesson-count change ripples into hub roster text and coverage; needs a decision.
6. **New section — graphical excellence + EDA taxonomy.**
   `content/year-1/introduction-to-data-science/lesson-05-exploratory-analysis-and-visualisation.html`:
   (a) the 8 principles by name with a one-line gloss each and one worked chart critique (the
   platform's truncated-axis example can be re-used as the specimen); (b) the variation/covariation
   question-to-plot mapping (one numeric → histogram/density; cat×num → boxplot by group; cat×cat →
   counts/tile; num×num → scatter). These are Part I Q1+Q2 = 28/40 closed-book points.
7. **New section — course ggplot repertoire.** Same file (lesson-05): histogram with
   `geom_vline(aes(xintercept = mean(x)))` and `geom_density`, `geom_boxplot` with `as.factor`
   groups, `geom_smooth(method = "lm")`, `labs`/`scale_color_discrete(name=)`; one sentence noting
   the course's `cut(x, quantile(x, …, type = 7), include.lowest = T, labels = F)` quartile-column
   idiom and the dual-axis `sec_axis` trick (recognition level is enough for the last).
8. **New section (small) — the 1.96 comparison rule.** Lesson-05 "Interpretation" area or a short
   worked example: grouped mean/sd with `summarise`, then the loop +
   `1.96*sqrt(sd1^2 + sd2^2)` decision print — exactly the Part II Q3b shape, in R with `%>%`.
   Also: **section edit** to the `statistical-procedures-in-r` note in `data/coverage.js`
   (status can move to `partially_taught` once this lands — ⚑ only alongside the section, never
   before).
9. **Section edit — dates.**
   `content/year-1/introduction-to-data-science/lesson-01-r-rstudio-and-vectors.html`: add a short
   `as.Date` block (format codes `%Y %m %d %y %b`, character-vs-numeric input, one
   `format(date, "%b")` + `month.abb` factor line). Week-1 material, reappears in revision sheets.
10. **New section — R Markdown workflow.** Hub Mini-lesson 3
    (`content/year-1/introduction-to-data-science.html`): add the knit-to-PDF workflow — YAML
    header fields seen in the course files, chunk naming, `eval=FALSE`/`echo=FALSE`, and the exam
    requirement to submit `.Rmd` + compiled PDF. Then update the `reproducible-reporting-markdown`
    note in `data/coverage.js`.
11. **Relabel — lesson 02 matrices/lists as enrichment.**
    `data/parts/module-y1-introduction-to-data-science.lessons.js`: the course teaches no matrix
    algebra, lists, `solve()` or `t.test()`. Keep the lesson (good quant enrichment) but mark it —
    summary prefix "Enrichment beyond BUSI40003 as taught:" and/or `stretch: true` — so January
    revision time is not spent there. ⚑ Flagged: field semantics (`stretch`/`type`) should be
    confirmed against how the UI renders them.
12. **Relabel — Git de-emphasis for exam prep.** No git/GitHub appears in any taught handout,
    tutorial or exam file; it is handbook content only. Smallest fix: one sentence in hub
    Mini-lesson 3 ("in the taught materials and sample exam, version control is not assessed;
    Markdown submission is") and keep coverage as-is. ⚑ Flagged: the handbook bullet still names
    Git, so do not strip the teaching — only the revision-priority signal.
13. **New practice — R-language mock in the real format.**
    `data/parts/assessments-ps-year1-a.js` (append a second problem set, or a new part file +
    `tools/build.py` registration — ⚑ build wiring needs checking since tools/build.py must not be
    run by this analyst): Part-I-style prose items (chart critique via the 8 principles, EDA
    taxonomy, explain four `str_*` functions) + Part-II-style pipeline items on a
    salaries/employment-shaped table (mutate-and-drop column, grouped mean/sd, 1.96 loop, join,
    time-series plot + comment, regex filter + proportion plot). Reuse question *shapes*, not the
    sample exam's text or data values.
14. **Section edit — existing Python problem set brief.** Same file: one added sentence pointing
    R-first revisers to the new R mock (after #13 exists), keeping the Python set as transfer
    practice.
15. **Dataset swap (light touch).** Lesson-04's worked pipeline examples: thread
    `uk_gdp_and_weeklyWage` (Year / Weekly_pay / GDP_m, 2000–2022) and the course's
    `GDP_growth_rate = (GDP_m - lag(GDP_m)) / lag(GDP_m) * 100` into at least one worked example
    (values verified: 2019 +1.604%, 2020 −11.031%, 2021 +7.597%, median 2.163%). Keeps the store
    data where it serves the ratio-trap point; adds the dataset every exam-season memory will be
    anchored to. File: `lesson-04-importing-cleaning-and-reshaping.html`.
16. ⚑ **Second-review item, no edit yet:** have someone with PDF access read `IDS_Exam.pdf` (and
    lecture batches 6–9) to confirm or rule out regression-table interpretation (cf. the Q21–Q23
    tinytable HTMLs) in the current year's assessment, and to check the week-9 lecture topic. If
    confirmed, a further new section (reading `lm` output: coefficients, SEs, stars, interactions,
    R²) becomes a high-priority addition that nothing in this fix list yet covers.

**Count by type:** section edits 7 (items 1,2,3,4,9,14,15-part), new sections 5 (5,6,7,8,10),
new practice 1 (13), relabels 2 (11,12), dataset swap 1 (15), second-review/no-edit 1 (16).
Flagged for second review: 5, 8, 11, 12, 13, 16.

## 6. Copyright note

This report quotes only minimal identifying fragments of the course materials: individual function
names and call signatures, column/dataset names, question formats, point values, and single short
identifying phrases (e.g. the eight principle names, one solution line of code at most per item).
No paragraphs of handout prose, no complete questions, no complete solutions, and no dataset
contents beyond header names and a handful of verified single values are reproduced. The report is
analysis of the materials, not a substitute for them.
