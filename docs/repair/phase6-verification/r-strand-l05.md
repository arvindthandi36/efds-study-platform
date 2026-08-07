# Phase 6 independent verification — scope `r-strand-l05`

**Verifier:** independent (did not author this material). **Date:** 2026-08-08.
**Scope:** `content/year-1/introduction-to-data-science/lesson-05-exploratory-analysis-and-visualisation.html` (459 lines, read end to end), its registration entry in `data/parts/module-y1-introduction-to-data-science.lessons.js`, its roster row on `content/year-1/introduction-to-data-science.html` (line 101 plus the R-strand roster block), and the `data/coverage.js` entries citing l05.

**Verdict: DEFECTS_FOUND — 3 CONFIRMED_DEFECT (all prose/honesty; no wrong executed number, no quiz error, no provenance mismatch), 3 MINOR.**

---

## 1. R code execution (protocol 3)

`python3 tools/run_r_examples.py content/.../lesson-05-...html` → **5 executed, 5 passed, 0 failed, 0 skipped** (Rscript 4.5.2, ggplot2 4.0.2 — both version claims on the page verified against the installed toolchain: `Rscript --version` = 4.5.2 (2025-10-31), `packageVersion("ggplot2")` = 4.0.2).

Because the platform runner matches loosely (per-line substring), I additionally re-ran all five blocks myself and diffed stdout against the `expected-output` blocks **byte-for-byte** (including trailing spaces): **all 5 blocks EXACT MATCH**. The header comment's claim that "the expected-output blocks are verbatim captured stdout" is therefore TRUE.

No pyrunner/interactive blocks exist on this page (the `js/pyrunner.js` include is the standard page scaffold; no `.pyrunner` div).

## 2. Numeric recomputation (protocol 2)

Every printed number recomputed from first principles in python3 (script kept in session scratchpad, `recompute_l05.py`). Results:

| # | Claim (location) | Recomputed | Status |
|---|---|---|---|
| 1 | WE1: n=8, sum 141, mean 141/8=17.625, median 14.5, sd 9.9274 | 17.625 / 14.5 / 9.92736→9.9274 | OK |
| 2 | WE1: type-7 Q1=13.75 via h=(8−1)(0.25)+1=2.75, x(2)+0.75(x(3)−x(2))=13.75 | 2.75; 13.75 | OK |
| 3 | WE1/Sol 1: type-7 Q3=15.25 via h=6.25, 15+0.25(1) | 6.25; 15.25 | OK |
| 4 | WE1: IQR 1.5; fences 13.75−2.25=11.5 and 15.25+2.25=17.5; only 42 flagged | 1.5; 11.5; 17.5; {42} | OK |
| 5 | WE1: Tukey hinges 13.5 and 15.5 (medians of half-samples) | 13.5, 15.5 | OK |
| 6 | WE1: excluding 42 → mean 99/7=14.1429, sd 1.3452, median 14 | 14.1429; 1.34519→1.3452; 14 | OK |
| 7 | WE1: 42 carries 42/141=29.8% of the total | 0.29787→29.8% | OK |
| 8 | WE1: "sd of 9.9274 is nearly two-thirds of the mean" | 9.9274/17.625=**0.5633** | **DEFECT — see D3** |
| 9 | Assumptions box: exclusion moves the mean by 3.48 min | 17.625−14.1429=3.4821 | OK |
| 10 | Formal defs: ~0.7% of a normal sample outside Tukey fences | fence z=2.698, 2(1−Φ)=0.698% | OK |
| 11 | WE2 table: all four sets mean x 9.00, mean y 7.50; r .8164/.8162/.8163/.8165; intercept 3.00; slope .5001/.5000/.4997/.4999; R² .667/.666/.666/.667 | identical to 4 dp from Anscombe values | OK |
| 12 | WE2: cor(y2, x2²)=0.718 | 0.718 | OK |
| 13 | WE2: set 3 max abs residual 3.2411 vs sd(y3) 2.0304 | 3.2411; 2.0304 | OK |
| 14 | WE2: set 4 has 2 distinct x (ten at one x, one far right) | {8×10, 19×1} | OK |
| 15 | WE2 prose: set 2 is a downward-curving (concave) arc; n=11 each | y2 rises to x=11 then falls; n=11 | OK |
| 16 | WE3: pearson(x,x²)=0 and spearman=0 on x=−2..2 | 0.0; 0.0 (tie-corrected ranks) | OK |
| 17 | WE3: pearson(u,e^{u/2})=0.9053; spearman 1; pearson after log 1 | 0.9053; 1.0; 1.0 | OK |
| 18 | WE3: ten points r=0.7397, ρ=0.7455; with (40,40): r=0.9984, ρ=0.8091 | 0.7397; 0.7455; 0.9984; 0.8091 | OK |
| 19 | WE3: revision r=0.997459, slope 2.8, intercept 46.6, R²=0.994924 | all four exact | OK |
| 20 | WE3: "same figures the module hub derives by hand" | hub ML2: 112/40=2.8, 63.4−16.8=46.6, r≈0.997 — same data (2,4,6,8,10)/(52,58,63,70,74) | OK |
| 21 | WE4: y.range 9.535–15.365 = data range 9.8–15.1 ± 0.05×5.3=0.265 | 0.265; 9.535; 15.365 | OK |
| 22 | WE4: 8 rows drawn = all eight store-months | 8 | OK |
| 23 | WE4: right-closed bins (10,15]… → counts 6,1,0,0,0,0,1, sum 8; left-closed would give 4,3,… | simulated both conventions: 6,1,0,0,0,0,1 vs 4,3,0,0,0,0,1 | OK |
| 24 | WE5: sum 2015, mean 2015/7=287.8571, median 180, sd 294.5881 | all exact | OK |
| 25 | WE5: 6 of 7 prices below the mean; top sale 950/2015=0.4715 (47.15%, "47%" in Sol 4) | 6/7; 0.4715 | OK |
| 26 | WE5: g1 skewness 1.9665; after log 1.5864; geometric mean 220.8138 | 1.9665; 1.5864; 220.8138 | OK |
| 27 | WE5: ordering median 180 < geometric 220.8138 < mean 287.8571 | holds | OK |
| 28 | WE5/quiz: truncated axis — true ratio 1.1, drawn (110−90)/(100−90)=2 | 1.1; 2.0 | OK |
| 29 | Quiz Q1 explain: hinge-based fence 18.5; Q3+1.5s=30.1 | 15.5+1.5(2)=18.5; 15.25+1.5(9.9274)=30.1411 | OK |
| 30 | Interview: mean 288 / median 180; Pearson 0.74→0.998, Spearman 0.81 | 287.86→288; consistent with #18 | OK |
| 31 | Hub roster claim "five lessons serve 7 of the 11 recorded topic slugs" | union of officialTopics across l01–l05 = 7 distinct slugs of 11 | OK |

**Numbers checked: 44 individual figures across 31 claim groups; 0 wrong.** (Item 8 is a verbal ratio characterisation, counted under defects, not as a wrong printed number.)

## 3. Blind quiz solves (protocol 4)

Extracted stems + choices only via script, solved independently (numerics in python3), then compared with stored keys:

| Q | Type | My solve | Stored key | Agreement |
|---|---|---|---|---|
| 1 | numeric | type-7 Q3=15.25, IQR=1.5 → upper fence **17.5** | 17.5 ± 0.001 | AGREE |
| 2 | mc | Anscombe: nothing follows about shape → **[1]** | 1 | AGREE |
| 3 | mc | computed r = exactly 0, linear-only → **[2]** | 2 | AGREE |
| 4 | numeric | (110−90)/(100−90) = **2** | 2 ± 0.001 | AGREE |
| 5 | mc | extreme point drives Pearson; report both + scatter → **[1]** | 1 | AGREE |
| 6 | mc | right-closed (10,15] default (verified by executed counts 6,1,… vs left-closed 4,3,…) → **[3]** | 3 | AGREE |

**6/6 agreement.** Structure: quiz JSON parses; every MC `patterns` array has length == choices (4/4), `null` exactly at the answer index, all distractors tagged; numeric items carry `pattern` + `tolerance`; all answers in range; all pattern slugs (`conditions-ignored`, `units-scaling`, `probability-misinterpretation`, `notation-misread`, `code-syntax`, `data-leakage`) exist in `data/mistake-patterns.js`. Explanation arithmetic (18.5, 30.1, counts 6,1,0,0,0,0,1, ratios) all verified — see table items 23, 28, 29. MC key positions [1,2,1,3] — varied, none at 0 (MINOR note M3).

## 4. Provenance (protocol 5)

- "Discover patterns and trends from data" and "Generate insightful visual representations of data", cited to 2025-26 Year 1 Programme Handbook S3 p.32 → **byte-match** `docs/repair/research-y1.md` lines 254–255 (published Learning Outcomes 2 and 3, S3 p.32). OK.
- Platform-recorded versions "detect patterns and trends through exploratory data analysis" / "design and produce informative data visualisations" → match `data/curriculum-research.json` `curriculum.years[0].modules[2].learningOutcomes[1..2]` (case of first letter only differs, mid-sentence quotation — MINOR M1). `handbookLocation: "S3 p.32"` matches the lesson's citation. The lesson's framing (published outcomes vs platform paraphrase) is exactly consistent with the `officialProvenance.learningOutcomes.classification: "official-topic-paraphrase"` record. OK.
- Registration file comment: handbook "will use the statistical programming language R and the Tidyverse suite of packages" → byte-match inside the S3 p.32 description in `research-y1.md`; "a first-hand Imperial student account (19 March 2025)... introduces programming in R" → byte-match `docs/EFDS_STUDENT_EVIDENCE_REGISTER.md` entry 6 (Imperial Business School student blog, 19 March 2025, verbatim claim "this module introduces programming in R"). OK.

## 5. Registration + roster (scope-specific)

- `data/parts/module-y1-introduction-to-data-science.lessons.js` lines 73–85: id `y1-introduction-to-data-science-l05`, correct URL, `type: "core"`, `estMinutes: 60`, `officialTopics: ["exploratory-data-analysis","data-visualisation"]`, summary figures (r 0.7397→0.9984 etc.) all match the page; honestly carries "authored in the integration batch, pending independent verification". OK.
- Hub roster row (hub line 101): title, link, "core · 60 min", `data-lesson-state` id — all match registry and page. The roster's "Coverage, stated honestly" paragraph and the page's own ids (`data-page-id`, `data-readiness-lesson`, `data-lesson-complete`, quiz id, `data-module`/`data-subject`) are mutually consistent and follow the l01–l04 conventions. OK.

## 6. Coverage truth (protocol 6)

`data/coverage.js`: exactly two entries cite l05 — `y1-introduction-to-data-science/exploratory-data-analysis` and `.../data-visualisation`, both `status: "substantively_taught"`, note "lesson(s) declare this official topic via officialTopics". TRUE: the lesson exists, declares exactly those two slugs, and teaches both substantively (five executed worked examples on EDA; grammar-of-graphics + chart-choice + chart-defect material on visualisation). No coverage entry overstates l05. `statistical-procedures-in-r` is recorded `uncovered` and `version-control-git-github` / `reproducible-reporting-markdown` `partially_taught` — which exposes defect D1 below.

## 7. Links + structure (protocol 7)

All 27 internal hrefs/srcs resolve on disk (lesson-01/04, module hub, foundation companion, probability-and-statistics, year-2 econometrics-1 and machine-learning, plan.html, all data/js/css assets). 8 external links, all to the standard reliable-resource domains. HTML tag balance: clean (parser: no mismatches, nothing unclosed). Quiz JSON parses. KaTeX: 177 `\(` balanced by 177 `\)`, one `$$` pair — no, zero `\[ \]` delimiters anywhere, no raw `<`/`>` inside any math span (page or quiz JSON; comparisons use `&lt;` entities), quiz math uses `\\(...\\)` only.

## 8. Honesty (protocol 8)

Every worked example is badged "Classification: official EFDS topic"; no fabricated sections; the undelivered lesson-6 forward references that sank the previous draft are gone; the waits dataset's claimed appearance "in this module's Python problem set" is TRUE (`data/parts/assessments-ps-year1-a.js` line 132 / `data/assessments.js` line 3211, same eight values); the house prices and revision figures claimed to be "from the module hub" are TRUE (hub Mini-lesson 2). Two honesty overstatements found — D1, D2.

---

## Findings

### CONFIRMED_DEFECT

**D1 — Next action overstates what hub Mini-lesson 3 covers (coverage honesty).**
File: `content/year-1/introduction-to-data-science/lesson-05-exploratory-analysis-and-visualisation.html`, line 431.
The sentence claims all four unreached topics — "statistical procedures in R, reproducible reporting with Markdown, Git/GitHub and data storytelling — are covered in outline by the module hub's reproducibility mini-lesson". Hub Mini-lesson 3 (hub lines 228–267) contains no statistical-procedures material at all; the hub's own roster paragraph says ML3 covers "the Git, Markdown and storytelling material in outline" with "the remaining gap... recorded"; and `data/coverage.js` records `statistical-procedures-in-r` as `status: "uncovered"` ("no lesson declares this topic and no curated decision recorded"). The lesson's own Related-lessons line 424 states it correctly ("a full R-strand lesson on statistical procedures and reproducible reports has not yet been delivered"). Line 431 claims coverage that does not exist.
Fix (old → new), line 431:
- old: `The official topics it does not reach &mdash; statistical procedures in R, reproducible reporting with Markdown, Git/GitHub and data storytelling &mdash; are covered in outline by the <a href="../introduction-to-data-science.html">module hub's reproducibility mini-lesson</a>, and the coverage gap is recorded honestly on the hub roster.`
- new: `The official topics it does not reach &mdash; reproducible reporting with Markdown, Git/GitHub and data storytelling &mdash; are covered in outline by the <a href="../introduction-to-data-science.html">module hub's reproducibility mini-lesson</a>; statistical procedures in R remain uncovered, and the coverage gap is recorded honestly on the hub roster.`

**D2 — Related lessons credits hub Mini-lesson 2 with "a runnable block" it does not have.**
File: same, line 427.
`<li>... Module hub, mini-lesson 2</a> &mdash; the same EDA material with the Python translation and a runnable block.</li>` — the module hub contains exactly one runnable block (`<div class="pyrunner">`, hub line 164), and it sits in **Mini-lesson 1** (tidy data / wrangling verbs, sales data), not Mini-lesson 2. ML2 (hub lines 195–227) has a hand-worked example headed "Worked example (verified in Python)" and shows no Python code and no runnable block. Both "the Python translation" and "a runnable block" are false as descriptions of ML2.
Fix (old → new), line 427:
- old: `&mdash; the same EDA material with the Python translation and a runnable block.`
- new: `&mdash; the same EDA material worked by hand and verified in Python.`

**D3 — "nearly two-thirds" misstates a ratio the page itself supplies (56.3%).**
File: same, line 108.
"The standard deviation of \(9.9274\) is nearly two-thirds of the mean" — 9.9274/17.625 = 0.5633, i.e. 56.3%, which is "more than half", not "nearly two-thirds" (66.7%; the sd is only 84% of the way to two-thirds of the mean). (Reading it against the outlier-free mean 14.1429 would give 70.2%, but that mean is not introduced until two sentences later and the whole-sample sd belongs with the whole-sample mean.) Low severity, but it is a wrong quantitative characterisation on a page whose premise is that every number is verified.
Fix (old → new), line 108:
- old: `The standard deviation of \(9.9274\) is nearly two-thirds of the mean, which is a second signal that one value dominates.`
- new: `The standard deviation of \(9.9274\) is more than half the mean, which is a second signal that one value dominates.`

### MINOR (no action required)

**M1** — Provenance box, line 38: platform-recorded outcome texts quoted with lowercase first letters ("detect...", "design...") where `curriculum-research.json` capitalises them ("Detect...", "Design..."). Case-only, mid-sentence quotation; content byte-identical otherwise.

**M2** — Related lessons, line 424: "the reproducibility, Git and data-storytelling material that follows this lesson in the official topic list" — in the platform's recorded 11-slug list, `version-control-git-github` (slot 4) precedes this lesson's slugs (slots 7–8); in Imperial's published five-bullet content list the Git bullet does follow the visualisation bullet, so the claim is defensible under the published ordering. Ambiguous, not wrong.

**M3** — MC answer key positions are [1,2,1,3]: varied, but no correct answer at index 0 across the four MC items. Style observation only.

### OK (spot-record of everything else verified)

R blocks 5/5 byte-exact; 44 recomputed figures all correct; 6/6 blind quiz agreement; quiz structure fully conformant; all verbatim quotes byte-match `docs/repair/research-y1.md` / `docs/EFDS_STUDENT_EVIDENCE_REGISTER.md`; officialProvenance consistent; registration entry and roster row consistent; both coverage.js citations of l05 true; all internal links resolve; HTML balanced; KaTeX hygiene clean; cross-page figure claims (waits in Python problem set, house prices and revision line on hub ML2) all true; toolchain claims (R 4.5.2, ggplot2 4.0.2) match the installed versions; the Datasaurus and normal-0.7% background claims check out.
