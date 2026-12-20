# BUSI40003 Introduction to Data Science — exam-paper addendum (closes wave-1 open item 16)

Date: 2026-12-19. Analyst: exam-paper read-only pass over the extracted text of `IDS_Exam.pdf`
(`/private/tmp/claude-501/s/587272773773/scratchpad/gta/pdf-text/ids-exam.txt`, 20 extracted
pages), the file wave 1 could not read. Compared against `docs/gta/IDS_ALIGNMENT.md`,
`docs/gta/IDS_VERIFICATION.md`, the hub's exam-format statements
(`content/year-1/introduction-to-data-science.html`, "How this module is assessed"), and the
R mock (`data/parts/assessments-ps-year1-a.js`, `ps-y1-introduction-to-data-science-r-mock`).
No platform file was edited by this pass. Extraction caveat applied throughout: no formula was
transcribed from the extraction; the one decision rule reported below was reconstructed from the
solution code and checked for internal consistency. The Issue Register
(`Downloads/Course Quality Register/Issue_Register.csv`) contains **no rows for this module**
(its course column lists ten other modules only), so there are no registered course defects to
route around here.

---

## 1. What `IDS_Exam.pdf` actually is

It is the module's **Sample Final Exam together with its official Suggested Solutions** — the
same paper wave 1 had already characterised from the separately-extracted docx (Part I) and
`.Rmd` (Part II), here as one 20-page PDF: pages 1–8 the paper, pages 9–20 the solutions. It is
**not** a different or newer paper, not a sat past paper, and not the source of the Q21–Q23
regression tables. Nothing in it is numbered beyond Q6.

## 2. Characterisation of the paper

**Structure, timing, book policy, delivery.** Two parts, 100 points, 120 minutes in all.

- **Part I — closed book, 40 points, 40 minutes, sat on WISEFLOW** (Imperial's e-exam system:
  answers are typed at a computer, but no R/RStudio and no materials). It must be **submitted
  before Part II begins and cannot be returned to**, even with time left.
- **Part II — partially open book, 60 points, 80 minutes, in R/RStudio.** Only pre-downloaded
  course materials may be consulted; opening an internet browser is warned as grounds for
  immediate failure. Answers go into a provided `.Rmd`; the candidate submits **the `.Rmd` and a
  compiled PDF**. The paper itself tells candidates to save continuously.

**Mark distribution** (sums verified: 4+16+8+12 = 40; 4+4+18+8+10+6+10 = 60; total 100).

| Part | Q | Genre | Points |
|---|---|---|---|
| I | 1a/1b | Critique a real newspaper climate chart against the eight named principles of graphical excellence | 4 + 16 |
| I | 2 | EDA taxonomy: how to explore variation in one numeric variable and covariation for each variable-type pairing | 8 |
| I | 3 | Explain four stringr functions: `str_detect()`, `str_view()`, `str_match()`, `str_subset()` | 12 |
| II | 1 | Complete a scaffolded load of two CSVs with `read.csv(..., stringsAsFactors = F)`; inspect with `tail()` | 4 |
| II | 2 | `mutate()` an inflation-scaled column, then `select(-col)` the source column | 4 |
| II | 3a/3b | Grouped mean/sd with `group_by %>% summarise %>% ungroup` (4); then a `for` loop over group labels with `filter()`+`pull()` applying a two-sigma screen (14) | 18 |
| II | 4 | Time-series `ggplot` by group with title/labels/legend, then "comment on what you observe" | 8 |
| II | 5 | `full_join` the two CSVs, correlation scatter by group, comment | 10 |
| II | 6a | Regex alternation with `str_view()`/`str_detect()` on the `babynames` package; count matches | 6 |
| II | 6b | Grouped proportion of matches over years via `str_detect` inside `summarize`, line plot, comment | 10 |

The Part-II Q3b decision rule, reconstructed from the solution code (not the scrambled displayed
maths): declare group A's mean significantly greater than group B's when
mean_A > mean_B + 1.96·√(sd_A² + sd_B²) — raw group standard deviations, no √n. The official
solution's printed verdicts find **no** significant male–female gap for any graduate type.

**Question genres present:** prose chart critique against a named taxonomy; question-to-plot
mapping; explain-what-a-function-does; write-the-pipeline code (magrittr `%>%` throughout the
solutions, `read.csv(..., stringsAsFactors = F)` load, `ungroup()` after the grouped summary);
one `for` loop; one join; regex matching; three "comment on what you observe" items (8+10+10 =
28 of Part II's 60 points sit on questions carrying comment marks). **Genres absent:** no
multiple choice, no predict-the-output, no hand-computation drills — and no regression (next
section). String processing carries 12 + 16 = 28 of the 100 points across the two parts, as
wave 1 computed.

**Datasets:** `employment_rates_by_graduate_type_200723.csv` and
`yearly_salaries_by_gender2_200723.csv` (England graduate labour-market series, 2007–2023,
solutions show the printed tails), plus the `babynames` R package installed in-exam from CRAN.
Neither CSV was copied to the platform (verified in wave 1); the platform's mock correctly uses
different data.

## 3. The regression question — answered: NO

**Regression-output interpretation does not appear anywhere in this paper.** No `lm()`, no
coefficient table, no standard errors or significance stars, no interaction terms, no R², and no
question numbered 21–23 in any of the 20 pages (questions and solutions both). The closest the
paper comes is Part II Q5's correlation scatter plus comment, and Q3b's reconstructed two-sigma
screen — both already mirrored on the platform.

Consequences:

- The wave-1 hypothesis ("the Q21–Q23 tinytable HTMLs may mean the current exam tests reading a
  regression table") is **not supported by the exam paper those HTMLs sat beside**. The
  `table_Q21_summary.html` / `table1_Q22.html` / `table2_Q23.html` files remain unattributed —
  they are not from this paper, and plausibly belong to another module, another year, or the
  still-unread lecture PDFs — but they no longer ground any exam-format worry for this module.
- Alignment report item 16's contingent fix ("a new section on reading `lm` output becomes
  high-priority if confirmed") is **cancelled, not triggered**. No regression section should be
  added to the IDS strand on exam-preparation grounds.
- Residual sliver, low priority: lecture batches 6–9 remain PDF-only and unread, so the origin
  of the three HTML tables stays unknown. That is a curiosity, not a blocker.

## 4. Do the wave-1 claims hold?

**Yes — every structural claim is confirmed, and one phrasing is now known to be slightly
wrong.** Checked claim by claim:

| Platform/wave-1 claim | Verdict from the full paper |
|---|---|
| Two parts; Part I closed-book 40 pts/40 min; Part II partially open book in R/RStudio 60 pts/80 min; submit `.Rmd` + compiled PDF; pre-downloaded materials only (hub §"How this module is assessed"; mock brief; IDS_ALIGNMENT §1) | **Confirmed verbatim by the full PDF.** |
| Part I mark split 20/8/12; Part II split 4/4/18/8/10/6/10 with 14 of Q3's 18 on the loop (IDS_ALIGNMENT) | **Confirmed.** |
| Question genres: chart critique vs the eight named principles; EDA taxonomy; four `str_*` explanations; pipelines/loop/join/regex; comment-carrying plot questions; no predict-output, no MCQ (IDS_ALIGNMENT §4) | **Confirmed.** |
| House idioms in the exam solutions: `%>%`, `read.csv(..., stringsAsFactors = F)`, `ungroup()` after grouped summaries, `paste()` verdict printing, `scale_color_discrete(name=)` (lesson-04 edits; mock) | **Confirmed in the solutions pages.** |
| The two-sigma rule as taught: 1.96·√(sd₁²+sd₂²) on raw group sds (lesson-05 section; mock Q6) | **Confirmed from the solution code.** |
| Hub Part I phrasing "no computer" (and mock brief "written answers with no computer") | **Slightly wrong.** Part I is a WISEFLOW e-exam: typed at a computer, closed-book, without R or materials. "No computer" should read "no R/RStudio, no materials — typed into the WISEFLOW e-exam system". Wave 1's own report used the same loose phrase while correctly recording WISEFLOW. |
| New-module-leader caution on every exam-format claim "pending this read" | **The pending rationale is discharged**: the previously unreadable PDF agrees with every claim it was hedging. The caution's other leg (2025-26 new leader) is unaffected by this read; note the platform's cohort framing is 2024-entry, and the delivery read IS that cohort's delivery. |

New facts the full PDF adds that the platform does not yet state: Part I's forced-submission /
no-return rule (a real time-budgeting constraint), the WISEFLOW delivery of Part I, and the
browser-equals-cheating severity of Part II's book policy.

## 5. Action list for the fixer (nothing was edited by this pass)

1. **Close open item 16 — no regression content.** Do **not** add an `lm()`/regression-table
   section to the IDS strand; record item 16 as resolved-negative (this addendum is the record).
   Keep `statistical-procedures-in-r` coverage as the already-applied `partially_taught` with the
   two-sigma section; its note's remaining-gap wording (`lm()`/`t.test()` untaught) stays true
   and needs no strengthening.
2. **Hub Part I phrasing fix.** `content/year-1/introduction-to-data-science.html`, "How this
   module is assessed" (≈ line 432): change "(40 points, 40 minutes, no computer)" to
   "(40 points, 40 minutes — typed into the WISEFLOW e-exam system: no R/RStudio and no
   materials)", and adjust the following "at a computer writing R, not on paper" sentence so the
   contrast is R-vs-no-R rather than computer-vs-paper. Add one clause for the no-return rule:
   Part I is submitted before Part II starts and cannot be revisited.
3. **Hub format-caution update (same paragraph).** The caution sentence can now say the
   previously unreadable official sample paper (with suggested solutions) has been read in full
   and matches this structure — i.e. move from "pending/confirm before relying" framing to
   "confirmed against the official sample paper of the delivery this platform mirrors
   (December 2026)". Keep a one-clause 2025-26 new-leader hedge; do not delete the provenance
   line. Apply the platform's verification-label convention to any re-worded claim.
4. **Mock brief alignment.** `data/parts/assessments-ps-year1-a.js`, mock `brief`: (a) same
   "written answers with no computer" → WISEFLOW phrasing fix as action 2 ("Work Part I strictly
   on paper first" can stay as practice advice, reworded to note the real Part I is typed);
   (b) add the no-return rule as a practice instruction (do Part I in one sitting, check before
   moving on, no going back); (c) soften the "pending" leg of the format caution as in action 3.
   The mock's structure, mark split, timing and genres need **no change** — all confirmed.
5. **Caution-line sweep (light relabel, no deletions).** The remaining new-leader caution lines —
   hub ML3 knit section (≈ line 253), lesson-05 provenance lines (≈ lines 302, 413), lesson-06
   provenance box (≈ line 34) and its "blunt revision argument" (≈ line 53), lesson-04 pipe
   section (≈ line 240, including the verification report's D4 rewording), and the registry l06
   summary (`data/parts/module-y1-introduction-to-data-science.lessons.js` ≈ line 104) — may
   each gain "confirmed against the official sample paper, December 2026" while keeping the
   new-leader clause. Low priority; correctness is unaffected either way.
6. **No other change.** Specifically: no new lesson, no new coverage slug, no mock question
   edits on this paper's account, and nothing to route around in the Issue Register (no IDS
   rows). The paper's own Part I Q2 wording slip ("a two numerical variables") is a typo in the
   source document; the platform never inherited it — no action.

Items 2–4 are the only substantive edits; 1 and 6 are records; 5 is cosmetic.

## 6. Copyright note

This addendum reproduces from the exam paper only: structural facts (parts, points, minutes,
delivery platform, book policy), function and dataset names, question formats, and single short
identifying fragments ("comment on what you observe"; the newspaper article the chart question
cites, as a citation). The one decision rule was reconstructed from solution code rather than
transcribed. No question prose, no solution prose, and no dataset contents beyond what the
solutions print as table headers are reproduced. Analysis, not a substitute for the paper.
