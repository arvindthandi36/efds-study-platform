# A6 verification — platform-wide audit

**Verifier:** A6 agent 6 (platform audit). **Date:** 4 August 2026.
**Mode:** read-only. No content, data, tool or test file was created, edited or
deleted. This report is the only file written.

## Scope

The whole project at `/Users/arvindthandi/efds-study-platform`, against
`docs/content-guide.md` §4/§4b/§5/§8/§8b, `docs/RESUME_STATE.md`,
`docs/open-defects.md` and `docs/EFDS_2024_COHORT_CROSSWALK.md`. Seven briefed
sub-scopes (a)–(g), all reached.

## Method note

`data/assessments.js` and `data/generated.js` are JavaScript, not JSON. To audit
them exactly rather than by regex guesswork I evaluated them in a real JS engine
(`osascript -l JavaScript`, the system JXA runtime) with a stub `window`, and
dumped `EFDS.assessments` and `EFDS.moduleData` to JSON for Python analysis.
All arithmetic below was recomputed with `python3` (stdlib `math`, `numpy`).
HTML damage was reproduced with Python's `html.parser`, whose tokenizer follows
the same HTML5 rules a browser applies.

## What I checked (counts)

| Check | Result |
|---|---|
| `tools/run_code_examples.py` (whole project) | 333 executed, **333 passed, 0 failed**, 91 skipped |
| `tools/check.py` | 186 HTML files, 160 quizzes — **QC clean** |
| `tools/check_rosters.py` | 21 multi-lesson modules, 104 lesson pages — **clean** |
| `tools/check_duplicates.py` | 1067 questions / 576 flashcards, **0 within-module duplicates**, 14 cross-module advisories reviewed |
| `EFDS.validateData()` run headless | **0 issues** |
| `shasum -a 256 -c docs/a1-a5-hashes.txt` | **305/305 OK** — nothing altered |
| §8b field set on all 79 problem sets | 78 complete, 1 incomplete (PLAT-010) |
| Mark-tag arithmetic, all 79 problem sets | **79/79 totals reconcile** (computed, see below) |
| Mark-scheme M/A split, all 79 sets | all conform or are documented exceptions |
| KaTeX hazard scan (40 files' worth of math regions) | **40 hazardous raw `<` found** (PLAT-001…004) |
| `\[ \]` display delimiters / `$$` balance | **0 unsupported delimiters, 0 unbalanced pairs** |
| Stage A lesson-page UX attributes (79 pages) | toc/readiness/button/checkpoints all present |
| Internal fragment links (static targets) | 0 broken; 213 project/interview anchors resolved, **1 broken** (PLAT-006) |
| Crosswalk vs `data/curriculum-research.json` | codes/terms/credits/topics all correct; **2 of 4 gap claims inaccurate** |
| Sampled numerical claims recomputed | 30+, all reproduce exactly |

Ten findings follow, most severe first.

---

### A6-PLAT-001

- **Severity:** critical
- **File:** `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` (line 147); `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js` (line 95)
- **Location:** exam `y3-financial-engineering-and-stochastic-calculus-module-test`, quiz Q3, `choices[0]` (the correct answer, `answer: 0`); exam `y2-corporate-finance-and-capital-markets-module-test`, quiz Q14, `choices[0]` (the correct answer, `answer: 0`)
- **Evidence:** FE, line 147:
  `choices: ["\\(d<R<u\\)", "\\(u>1\\) and \\(d<1\\)", "\\(R=1\\)", "the physical probability \\(p\\) lies strictly between 0 and 1"]`
  CF, line 95, choice 0 (extract): `... with \\(\\alpha(V_L-V_U)\\) left over; if \\(V_L<V_U\\), buy BOTH claims on the levered firm and sell the unlevered one`
- **Reproduction:** `js/quiz.js:76` builds each option as
  `'<label class="choice"><input type="radio" …><span>' + c + '</span></label>'`
  and assigns the result with `container.innerHTML = html` (line 89). A raw `<`
  immediately followed by an ASCII letter enters the HTML5 *tag open* state, so
  everything up to the next `>` is consumed as a bogus start tag. Reproduced:

  ```python
  from html.parser import HTMLParser
  def plain(s):
      class P(HTMLParser):
          def __init__(self): super().__init__(); self.t=[]
          def handle_data(self,d): self.t.append(d)
      p=P(); p.feed(s); p.close(); return ''.join(p.t)
  print(repr(plain('<span>\\(d<R<u\\)</span></label>')))
  # -> '\\(d'
  ```
  For the CF choice the same procedure returns the text truncated at
  `"… left over; if \(V_L"` — 70 visible characters destroyed.
- **Expected:** FE Q3 option A should read \(d<R<u\); CF Q14 option A should
  present the full two-directional arbitrage argument.
- **Actual:** FE Q3 option A renders as the literal three characters `\(d`.
  CF Q14 option A stops mid-clause at `if \(V_L`. In both cases the **correct**
  answer is the mutilated one, and it is the only option that looks broken —
  which actively steers the learner to a wrong answer on a timed cumulative test.
- **Recommended minimal fix:** escape the offending `<` as `&lt;` inside those
  two strings only (`"\\(d&lt;R&lt;u\\)"`, `"… if \\(V_L&lt;V_U\\), buy BOTH …"`),
  then re-run `python3 tools/build.py`. KaTeX renders `&lt;` correctly.
- **Confidence:** high

---

### A6-PLAT-002

- **Severity:** high
- **File:** nine assessment part files (full list in Appendix A, rows 1–22)
- **Location:** `markScheme` / `solutionsHtml` / `questionsHtml` of
  `ps-y3-derivatives-and-structured-products`, `ps-y3-development-economics`,
  `ps-y3-financial-engineering-and-stochastic-calculus`,
  `ps-y3-advanced-macroeconomics`, `ps-y1-mathematical-foundations-timed-2`,
  `ps-y1-probability-and-statistics-timed-2`, `ps-y2-operations-research-timed-2`,
  `ps-y3-financial-engineering-and-stochastic-calculus-timed-2`, and the
  explanations of `y2-econometrics-2-module-test` and
  `y3-financial-engineering-and-stochastic-calculus-module-test`
- **Evidence:** e.g. `assessments-y3-financial-engineering-and-stochastic-calculus-extra.js:62`
  `"<li><p><strong>(a)</strong> No arbitrage requires \\(d<R<u\\), and \\(0.80<1.04<1.25\\) holds, …"`
- **Reproduction:** `js/render.js:428` injects `ps.markScheme` and
  `ps.solutionsHtml` with `innerHTML`. Measuring visible text before/after
  escaping the hazards (same `plain()` helper as above):

  | id / field | visible characters destroyed |
  |---|---|
  | `ps-y1-mathematical-foundations-timed-2.solutionsHtml` | 1255 |
  | `ps-y3-financial-engineering-…-timed-2.solutionsHtml` | 960 |
  | `ps-y3-financial-engineering-….solutionsHtml` | 927 |
  | `ps-y1-probability-and-statistics-timed-2.solutionsHtml` | 904 |
  | `ps-y3-advanced-macroeconomics.solutionsHtml` | 884 |
  | `ps-y2-operations-research-timed-2.solutionsHtml` | 702 |
  | `ps-y3-derivatives-and-structured-products.markScheme` | 673 |
  | `ps-y3-derivatives-and-structured-products.solutionsHtml` | 656 |
  | `ps-y3-development-economics.questionsHtml` | 583 |
  | `y2-econometrics-2-module-test` Q2 `.explain` | 528 |
  | `y3-financial-engineering-…-module-test` Q1 `.explain` | 376 |
  | `y3-financial-engineering-…-module-test` Q3 `.explain` | 228 |

  Independent corroboration: my mark-scheme M/A audit initially scored
  `ps-y3-derivatives-and-structured-products` at 32 of 40 marks. Reading the
  rendered text shows why — Question 2's entire nine-mark scheme is swallowed
  after `(9) (a) B1 \(d=0.85`. The eight "missing" marks are the deleted text.
- **Expected:** complete mark schemes and solutions.
- **Actual:** on the live page a learner loses whole question parts of the model
  solutions and mark schemes — in the worst case 1255 characters (roughly a
  full question's worked answer).
- **Recommended minimal fix:** replace each hazardous raw `<` (Appendix A rows
  1–22) with `&lt;`, then `python3 tools/build.py`. No maths changes.
- **Confidence:** high

---

### A6-PLAT-003

- **Severity:** high
- **File:** `content/year-2/econometrics-2/lesson-05-forecasting-evaluation.html` (line 758); `content/year-1/probability-and-statistics.html` (line 119)
- **Location:** econometrics-2 L05 "Interview explanation" paragraph;
  probability-and-statistics hub, "Step 3 — read off the normal"
- **Evidence:** L05: `… so the error variance is \(\sigma^{2}\sum_{i<h}\psi_i^{2}\) &mdash; increasing in \(h\) …`
  Hub: `… (using the symmetry \(P(Z>-a)=P(Z<a)\)).</p>`
- **Reproduction:** parsing every page in `content/` and `*.html` with
  `html.parser` and collecting start tags whose name is not a legal element name
  yields exactly two files:
  ```
  content/year-1/probability-and-statistics.html      bogus tag: 'a)\\)).<'
  content/year-2/econometrics-2/lesson-05-…html       bogus tag: 'h}\\psi_i^{2}\\)'
  ```
  Escaping only the hazards inside `\( \)` and re-measuring visible text:
  L05 line 758 loses **1241 characters**; the hub line 119 loses 7 characters
  *and* its `</p>`.
- **Expected:** the interview paragraph should end "…which is why long-horizon
  forecasts of a stationary series are just the mean…" and continue through the
  evaluation discussion; the hub should show the rendered identity
  \(P(Z>-a)=P(Z<a)\).
- **Actual:** L05's interview paragraph stops dead at "the error variance is
  \(\sigma^{2}\sum_{i" and the remaining ~1240 characters (the whole
  in-sample-vs-out-of-sample and Diebold–Mariano discussion) never appear on the
  page. The hub shows the unrendered literal `\(P(Z>-a)=P(Z` and its paragraph's
  closing tag is consumed. Unlike PLAT-001/002 this breaks at page load, with no
  JS involved.
- **Recommended minimal fix:** `<h` → `&lt;h` on L05 line 758; `<a` → `&lt;a`
  on the hub line 119.
- **Confidence:** high

---

### A6-PLAT-004

- **Severity:** medium
- **File:** eight module/qbank part files and two lesson pages (Appendix A rows 23–40, minus rows 38 and 40 which are PLAT-003)
- **Location:** flashcard `back` fields, question-bank `choices`/`explain`
  fields, and two embedded lesson quiz explanations
- **Evidence:** e.g. `module-y2-econometrics-2.qbank.js:252` `\\(s<t\\)`;
  `module-fc-probability.js:42` `\\(P(a<X\\leq b)=F(b)-F(a)\\)`;
  `content/year-1/probability-and-statistics/lesson-04-sampling-lln-clt.html:540`
  (quiz JSON `explain`).
- **Reproduction:** the flashcard deck, random-practice bank and quiz feedback
  are all injected with `innerHTML` (`js/quiz.js:89`, `:138`; `js/render.js`).
  Measured destruction per item:

  | item | visible characters destroyed |
  |---|---|
  | `y2-econometrics-2` question `.explain` | 615 |
  | `y1-probability-and-statistics` question `.explain` | 444 |
  | `fc-probability` flashcard `.back` | 332 |
  | `y2-corporate-finance…` question `.explain` (×3) | 262 / 221 / 213 |
  | `fc-integration` flashcard `.back` | 135 |
  | `y3-advanced-macroeconomics` flashcard `.back` | 126 |
  | `y2-corporate-finance…` question `.choices` | 85 |
  | `y2-corporate-finance…` flashcard `.back` | 71 |
  | `fc-limits-continuity` flashcard `.back` | 44 |
  | `fc-probability` flashcard `.back` | 22 |
  | lesson-04-sampling-lln-clt quiz Q1 `.explain` | 502 |
  | lesson-01-numpy-vectorised-finance quiz Q2 `.explain` | 311 |

- **Expected:** complete flashcard backs and quiz explanations.
- **Actual:** truncated mid-sentence at the `<`; e.g. the `fc-probability`
  flashcard "Portfolio variance — formula" loses its whole 332-character
  explanation after `2\sum_{i`.
- **Recommended minimal fix:** same one-character escape per site, then rebuild.
- **Confidence:** high

**Tooling gap behind PLAT-001…004:** `tools/check.py` has no KaTeX-hazard rule,
which is why 40 sites survived five batch sign-offs and an A5 pass that fixed
11 of them. A rule of the shape "raw `<` followed by `[A-Za-z/!?]` inside
`\( … \)` or `$$ … $$`" would have caught all 40. (Reported as an observation;
I did not edit any tool.)

---

### A6-PLAT-005

- **Severity:** medium
- **File:** `js/quiz.js` (lines 108–147) against nine `assessments-*-extra.js` files
- **Location:** the nine cumulative module tests that state per-question marks —
  `fc-integration-`, `y2-corporate-finance-and-capital-markets-`,
  `y2-econometrics-1-`, `y2-econometrics-2-`, `y2-machine-learning-`,
  `y2-operations-research-`, `y3-derivatives-and-structured-products-`,
  `y3-financial-engineering-and-stochastic-calculus-`,
  `y3-investment-and-portfolio-management-module-test`
- **Evidence:** each of the nine opens every explanation with a tag such as
  `"[3 marks: 1 for \(\Delta x\), 1 for the correct sample points, 1 for the value.]"`
  and the per-question marks are unequal, e.g. `fc-integration-module-test`:
  `[3,3,3,3,3,3,3,3,3,2,3,3,3,2]`, summing to 40. `js/quiz.js` scores
  `var pct = Math.round(100 * correct / cfg.questions.length);` and then feeds
  that percentage to `classify(pct)` with the 70/60/50/40 practice bands.
- **Reproduction:**
  ```python
  marks=[3,3,3,3,3,3,3,3,3,2,3,3,3,2]           # sums to 40
  cls=lambda p:'First' if p>=70 else '2:1' if p>=60 else '2:2' if p>=50 else 'Third' if p>=40 else 'Fail'
  # 8 of 14 correct, all of them 3-mark questions
  print(round(100*8/14), cls(round(100*8/14)))   # 57 2:2   <- what the page shows
  print(round(100*24/40), cls(round(100*24/40))) # 60 2:1   <- what the stated scheme gives
  # 7 of 14 correct, the seven cheapest
  print(round(100*7/14), cls(round(100*7/14)))   # 50 2:2
  print(round(100*19/40), cls(round(100*19/40))) # 48 Third
  ```
- **Expected:** the score and band shown should match the mark scheme the test
  itself publishes, or the test should not publish unequal marks.
- **Actual:** two demonstrable band crossings. Separately, the `markScheme`
  field carried by those exam objects is **never rendered anywhere** —
  `grep -rn markScheme js/` returns only `render.js:428` and `:486`, both on
  `problemSets`; `quizBlock()` reads only `d.title`, `d.estMinutes` and
  `d.quiz`. Six further module tests (`fc-multivariable-`, `fc-optimisation-`,
  `fc-probability-`, `fc-statistical-inference-`,
  `y1-mathematical-foundations-`, `y1-probability-and-statistics-module-test`)
  state no marks at all, so the Stage A cumulative tests are also inconsistent
  with each other.
- **Recommended minimal fix:** smallest correct change is in content, not code —
  make each of the nine tests equal-weight by wording (e.g. state in the quiz
  `title` or first explanation that the platform scores all 14 questions
  equally and the 40-mark scheme is indicative), or accept a fix-phase change to
  `js/quiz.js` to honour an optional per-question `marks` field. Do not do both.
- **Confidence:** high

---

### A6-PLAT-006

- **Severity:** medium
- **File:** `content/year-3/derivatives-and-structured-products/lesson-05-spreads-exotics-structured-products.html` (line 822)
- **Location:** "Project connection" paragraph
- **Evidence:** `<a href="../../../projects.html#option-pricer">option-pricing engine</a>`
- **Reproduction:** the project ids in `data/projects.js` are
  `boe-rate-analysis, bond-pricing-tool, climate-finance, consumer-demand,
  credit-risk, did-policy-evaluation, factor-investing, inequality-analysis,
  inflation-forecasting, news-sentiment, options-pricing-tool,
  portfolio-optimisation, rdd-study, strategy-backtest, uk-housing, var-engine,
  volatility-forecasting` — there is no `option-pricer`.
  `js/render.js:311` selects with
  `projects.filter(function (p) { return p.id === sel; })[0]`, so an unmatched
  hash renders "Select a project to see its full brief…" instead of the project.
  Auditing every fragment link on the platform, this is the only broken one
  (213 project/interview anchors resolve).
- **Expected:** `../../../projects.html#options-pricing-tool`
- **Actual:** the link lands on `projects.html` with nothing selected.
  `tools/check.py` cannot see it because it strips `#` before existence testing.
- **Recommended minimal fix:** change `#option-pricer` to `#options-pricing-tool`.
- **Confidence:** high

---

### A6-PLAT-007

- **Severity:** medium
- **File:** `docs/EFDS_2024_COHORT_CROSSWALK.md` (lines 63, 66–67, 159–161)
- **Location:** §1 topic table row `volatility-and-entropy-bounds`, the
  "Confirmed topics still missing" paragraph, and the Summary
- **Evidence:** "`| volatility-and-entropy-bounds | **not covered — see below** |`"
  and "Confirmed topics still missing: `volatility-and-entropy-bounds`
  (Hansen–Jagannathan bounds) … recorded here as genuine gaps for a later batch".
- **Reproduction:** grepping the two modules for `Hansen[–-]Jagannathan` returns
  substantive, developed coverage, not a mention:
  - `content/year-3/financial-engineering-and-stochastic-calculus.html:123` derives the bound from \(\operatorname{Cov}(m,R^e)=\rho\,\sigma(m)\,\sigma(R^e)\), `:222` states it in a definition box, `:240` puts it on the module formula sheet, and `:309` works the equity-premium-puzzle arithmetic on it;
  - `content/year-3/investment-and-portfolio-management/lesson-03-capm-factors-alpha-beta.html:207` derives it, `:226` verifies it numerically in a two-state complete market (σ(m)/E[m] = 0.074741/0.945459 = 0.079053, equal to the asset's own Sharpe ratio — I reproduced both figures), `:612` lists it on the formula sheet, and `:629` sets a practice question on it;
  - it is also a flashcard and a bank question in `module-y3-financial-engineering-and-stochastic-calculus.js` (lines 34, 69).
  Only the *entropy* half is genuinely absent: `grep -rniE entropy content/year-3/`
  returns two hits, both the same descriptive sentence on the FE hub.
- **Expected:** the gap should read "partial — the Hansen–Jagannathan
  *volatility* bound is derived, worked and on the formula sheet (FE hub, IPM
  L03); the *entropy* bounds are not covered".
- **Actual:** recorded as wholly "not covered", both in the table and in the
  Summary's list of four gaps. This misdirects a later batch into rebuilding
  material that exists, and understates the platform to the learner.
- **Recommended minimal fix:** change the table cell to
  "volatility bound covered (FE hub, IPM L03); entropy bounds not covered" and
  amend the two prose sentences accordingly.
- **Confidence:** high

---

### A6-PLAT-008

- **Severity:** low
- **File:** `docs/EFDS_2024_COHORT_CROSSWALK.md` (lines 137, 140–142, 159–161)
- **Location:** §3 topic table row `esg-and-sustainable-investing` and the gap paragraph
- **Evidence:** "`| esg-and-sustainable-investing | **not covered — see below** |`";
  "`esg-and-sustainable-investing` is not covered".
- **Reproduction:** ESG is assessed and answered on the platform:
  `data/parts/assessments-ps-year3-b.js`, set `ps-y3-investment-and-portfolio-management`
  Q2(d) — "Give one channel through which an ESG screen could lower a
  portfolio's expected return and one through which ESG information could raise
  it. *[1]*" — with a B1 mark-scheme entry and a full model answer (binding
  screens shrink the investable set; ESG information can flag litigation,
  regulation and stranded-asset risk before prices adjust). ESG also appears in
  the M&A set's venture-diligence part, and
  `content/year-3/investment-and-portfolio-management.html:219` defines ESG
  investing in the hub key terms, `:62` in "why it matters", `:102` as a topic
  checkbox. There is no ESG **lesson** — `grep -c ESG` over the five IPM lesson
  pages returns 0.
- **Expected:** "assessed at one mark in `ps-y3-investment-and-portfolio-management`
  and defined on the hub; no dedicated lesson".
- **Actual:** "not covered", which is the same wording used for a topic with
  genuinely zero material.
- **Recommended minimal fix:** reword the table cell and gap sentence to
  "no dedicated lesson (hub definition + one assessed part)".
- **Confidence:** high

*The other two recorded gaps are accurate.* `intertemporal-capm` appears only in
two orientation sentences on the FE hub (lines 54, 90) and nowhere else —
"partially … ICAPM not developed" is correct. `behavioural-finance`
(prospect theory: 2 hits, hub only) and `liquidity-and-intermediation`
(intermediation: 3 hits, hub only) are referenced but have no lesson —
"thin" is correct.

---

### A6-PLAT-009

- **Severity:** low
- **File:** `content/foundation-companion/integration.html` (lines 57–67); `content/year-2/econometrics-1.html` (line 66 and its list); `content/year-2/corporate-finance-and-capital-markets.html` (line 67 and its list)
- **Location:** the "Lessons in recommended order" list on each of the three v1 reference-module hubs
- **Evidence:** `content/foundation-companion/integration.html`:
  ```html
  <li><a href="integration/lesson-01-riemann-sums.html">Riemann sums and the area idea</a> — reinforcement · 40 min</li>
  …
  <li><a href="integration/lesson-10-improper-type-ii-and-failures.html">Unbounded integrands and failing expectations</a> — reinforcement · 60 min <span data-lesson-state="fc-integration-l10"></span></li>
  ```
- **Reproduction:** counting the roster markup on every hub with a registered
  lesson list: 18 of the 21 multi-lesson modules use a `table.lesson-roster`
  with one `data-lesson-state` span per row (content-guide §4b). These three
  have `lesson-roster` count 0 and `data-lesson-state` count **1** — the A3
  gap-fill lesson only. Only one row out of 10 / 9 / 9 can ever paint a ✓.
- **Expected:** every lesson row in a multi-lesson hub carries
  `<span data-lesson-state="{lessonId}"></span>` (§4b).
- **Actual:** on the three modules the guide calls the reference exemplars, the
  progress marker appears on exactly one row, so the list looks broken rather
  than partly complete. `tools/check_rosters.py` does not catch it because it
  only checks link presence and the per-lesson-page ids.
- **Recommended minimal fix:** append
  `<span data-lesson-state="{lessonId}"></span>` to the existing `<li>` of each
  earlier lesson. Purely additive; no ids, URLs or text change.
- **Confidence:** high

---

### A6-PLAT-010

- **Severity:** low
- **File:** `data/parts/assessments-fc-integration.js`
- **Location:** problem set `fc-integration-ps1`
- **Evidence:** its key set is
  `['id','title','required','estMinutes','marks','difficulty','brief','questionsHtml','markScheme','solutionsHtml','commonErrors']`
- **Reproduction:** auditing the §8b field list over all 79 problem sets, this is
  the only set missing `moduleId`, `subject` and `level` (78/79 complete).
  Consequence in `js/render.js:459-462`:
  `if (fs && ps.subject !== fs) return false; if (fl && (ps.level || '') !== fl) return false;`
  — so the set vanishes as soon as any subject or level filter is applied, and
  `psEntry` (line 419) prints no level badge and no "Belongs to …" module link.
- **Expected:** `moduleId: "fc-integration"`, `subject: "mathematics"`,
  `level: "exam"` (40 marks; the brief already states exam standard).
- **Actual:** the platform's only unfilterable, unbadged problem set.
- **Recommended minimal fix:** add the three fields; rebuild.
- **Confidence:** high

---

## Checked but correct

- **Code execution (a).** `tools/run_code_examples.py` over the whole project:
  **333 blocks executed, 333 passed, 0 failed.** The 91 skips break down as
  ~35 debugging exercises, ~22 no-effect snippets, ~11 indented fragments,
  ~9 broken/TODO-marked blocks and the remainder model answers inside
  `<details class="solution">` following a debugging task — i.e. the
  conventions established when D1 was withdrawn. No block was skipped for
  needing files or network. No `numpy/scipy/sympy/pandas/matplotlib` import
  failed; no missing dependency to report.
- **Static gates (b).** `check.py` clean over 186 HTML files / 160 quizzes;
  `check_rosters.py` clean over 21 modules / 104 lesson pages;
  `check_duplicates.py` zero within-module duplicates. `EFDS.validateData()`,
  run headless in a JS engine with the full data stack loaded, returned `[]`.
- **Cross-module duplicate advisories (b).** All 14 reviewed item-by-item.
  None is a verbatim repeat: every pair differs in `choices`, `explain` or
  `back`, and each pairs a foundation module with the degree module built on it
  (e.g. `fc-statistical-inference` ↔ `y1-probability-and-statistics`), which the
  tool's own docstring anticipates as legitimate spiral revision. **My judgement:
  none of the 14 is a defect.** Reported so the fix phase does not waste effort.
- **Assessment schema (c).** All 12 Stage A `*-timed-2` problem sets carry the
  complete §8b field set. Mark arithmetic computed, not eyeballed, for all 79
  sets: per-part `[n]` tags stripped of `<pre>`/`<code>` regions, plus
  `(N marks)` question headers, reconcile with the stated `marks` in **79/79**
  cases, and every `Mark scheme (N marks)` header agrees with its `marks` field.
  Three apparent mismatches were my own false positives on first pass and were
  discarded after re-reading: `ps-python-1` (`[0]`, `d[6]`, `d[4]` are Python,
  not mark tags), `ps-y3-advanced-machine-learning` (`X.shape[1]`), and
  `fc-integration-ps1` (Question 4 is single-part, its 6 marks carried by the
  header). Mark-scheme M/A audit: all computational sets use the M/A split;
  `ps-y3-final-project-questions-and-methods` is B-only, which §8b permits for
  discursive sets; `ps-integration-techniques` adds a T1 technique-selection
  mark, defined in its own preamble, and its 10 T + 15 M/A marks total 25.
  Every remaining ±1/±2 apparent gap traced to my regex counting node labels
  (`B1`, `B2`, `C1` in the dynamic-programming network) or the phrase
  "(B1 if one slip)", not to real mis-allocation.
- **Sizing conventions (c).** The Year 3 75-minute exam sets and the documented
  `ps-vectors-matrices-1` / `singles-a` deviations match the §8b notes and
  `RESUME_STATE`; not flagged, as instructed.
- **KaTeX delimiters (d).** **Zero** unsupported `\[ … \]` display delimiters
  anywhere (content HTML and data parts). **Zero** files with an odd number of
  `$$` markers. Three files with lone `$` are all legitimate: `$4.25`/`$5.05`
  currency in `econometrics-1/lesson-08`, `\text{$i$-th row}` in
  `mathematical-foundations/lesson-04`, `\tag{$\ast$}` in
  `statistical-inference/lesson-02` — none forms a `$$` pair or reaches the
  auto-render splitter.
- **Stage A lesson-page UX (e).** All **79** lessons registered through
  `data/parts/module-*.lessons.js` verified: file exists, `data-lesson-toc`
  present on `<body>`, `data-readiness-lesson="{lessonId}"` present with the
  registered id, `data-lesson-complete="{lessonId}"` present with the registered
  id, at least one `.checkpoint`, at least one `.full-only`. Every lesson has
  2–4 checkpoints (none outside that range). Zero cases of a quiz or a
  `box trap` nested inside `.full-only` (checked with a depth-aware `<div>`
  matcher, not a flat regex).
- **Links and ids (e).** No lesson file on disk is unregistered and no
  registered lesson URL is missing. Zero duplicate lesson ids. Every
  fragment link into a statically rendered page resolves; 213 of 214
  project/interview deep links resolve (the exception is PLAT-006).
- **Crosswalk facts (f).** Verified against `data/curriculum-research.json`:
  BUSI60050 / Autumn / 7.5 ECTS / elective; BUSI60048 / Spring / 7.5 ECTS /
  elective; BUSI60051 / Spring / 7.5 ECTS / elective — all three correct. The
  topic tables reproduce the stored slug lists **exactly and completely**: 12
  topics for FE, 9 for Derivatives, 14 for IPM, with no invented and no omitted
  slug. The quoted assessment splits (Derivatives 40% oral / 40% report / 20%
  participation; the other two 30% project / 70% written) match the stored
  strings verbatim. `academicYear` is `2025-26`, consistent with the crosswalk's
  statement that 2026–27 is unavailable; the "Structured Projects" spec-typo
  note is corroborated in the research file.
- **Imperial claims and grade bands (g).** Only three Stage A lesson pages
  mention Imperial at all; all three are supportable —
  `y2-cf/lesson-09` cites payout policy, capital structure, WACC and company
  valuation as named topics (all four are stored slugs);
  `y2-machine-learning/lesson-05` quotes the strand "applying machine learning
  to economic analysis", which is the stored title of slug
  `ml-for-economic-analysis` word for word. The two hub assessment paragraphs
  (`machine-learning.html:433` 30/70; `operations-research.html:398` 10/20/70)
  match the stored assessment strings exactly, and both add the
  "not Imperial boundaries" caveat. Programmatically: **every** `level: "exam"`
  problem set states the 70/60/50/40 practice bands (12/12 Stage A, all others
  too), and **every** set that mentions the bands carries an explicit "not
  Imperial grade boundaries" disclaimer — 0 exceptions in 79. `js/render.js:400`
  and `js/quiz.js:145` both print the same disclaimer at runtime. No page
  presents the bands as official.
- **Integrity.** `shasum -a 256 -c docs/a1-a5-hashes.txt` → all 305 files OK.
  Nothing in A1–A5 has been altered since the A5 checkpoint, so no fix has been
  silently applied by any verifier.
- **Numerical spot-checks (30+, all reproduced exactly with python3).**
  FE timed-2: \(d_1=0.593612\), \(d_2=0.313612\), \(\Phi\) values
  0.723614 / 0.623092, call 20.981064; \(\mathbb{E}[1/S_3]=0.025e^{0.06}=0.02654591\)
  by both routes; OU \(\mathbb{E}[X_2]=0.041494\), sd 0.011533, half-life
  0.462098, stationary sd 0.011547; Monte Carlo se 0.024666, half-width
  0.048344, \(N=9{,}348{,}575\) (ceiling of 9,348,574.33), control-variate factor
  6.510417 and 1,435,942 paths. Derivatives set: \(F=51.5227\), arbitrage profit
  0.7773, parity gap 3.9405, profit 1.2656; Black–Scholes with
  \(S_0=100,K=95,r=5\%,\sigma=20\%,T=0.5\) gives \(\ln(S/K)=0.0513\),
  \((r+\sigma^2/2)T=0.035\), \(d_1=0.6102\), \(d_2=0.4688\),
  \(Ke^{-rT}=92.6544\), call 9.8679 (tabulated) / 9.8727 (unrounded), put
  2.5223 / 2.5272 — the put's last digit follows from using the 4-dp discount
  factor the question supplies, and the scheme says "accept either"; structured
  note ZCB 88.6920, budget 9.8080, participation 0.800. Advanced-ML set: UCB1
  indices 1.6101 / 1.7147 / 2.0764 with \(2\ln 12=4.9698\), ε-greedy expected
  reward 0.69, incremental mean 0.7429, Bellman \(V_1=90/19=4.7368\),
  \(V_2=40/19=2.1053\), Q-update 3.02, transformer parameters 16,384 + 33,088 =
  49,472, softmax weights 0.5760 / 0.2840 / 0.1400, attention output
  (1.2920, 0.7080). IPM L03 Hansen–Jagannathan two-state check
  \(\sigma(m)/\mathbb{E}[m]=0.079053\). **No numerical error found.**

## Not checked / out of scope

- **The in-browser suite (`tests.html`, 19/19).** Not run — I used no browser
  automation. The other five gates were run directly.
- **Subject-matter mathematics at depth.** Belongs to A6 verifiers 1–5. My
  numerical work was a 30-item cross-cutting sample plus everything needed to
  substantiate a finding, not a re-derivation of the Stage A lessons.
- **External URLs** in `data/resources.js`, `sources.html` and the project
  datasets — no network access was used, so their liveness is unverified here.
- **Prose quality, British English, banned-word compliance** beyond what
  `check.py`'s advisory scan reports (it reported none).
- **The pre-Stage-A problem sets' internal arithmetic.** I verified their mark
  totals and schemes but did not re-derive their solutions, except where a
  computation was needed to substantiate PLAT-002.
- **CSS/visual QC, mobile layout, theme switching.** Not re-tested.
- **`docs/` narrative accuracy** other than the crosswalk (`RESUME_STATE.md`,
  `completion-report.md`, `assumptions.md` were read for context, not audited).
  One harmless note: `RESUME_STATE`'s "157 pages" counts `content/` only;
  the whole project has 186 HTML files (157 + 29 top-level). Not a defect.

## Appendix A — all 40 KaTeX raw-`<` sites

Rows 1–22 back PLAT-002 (plus rows 21–22 and 12 also carry PLAT-001);
rows 23–37 and 39 back PLAT-004; rows 38 and 40 back PLAT-003.
The generated aggregates `data/assessments.js` and `data/generated.js` contain
copies of every data-part row; fixing the part files and re-running
`python3 tools/build.py` corrects both.

| # | file | line | trigger | expression (truncated) |
|---|---|---|---|---|
| 1 | `data/parts/assessments-ps-year3-a.js` | 88 | `<R` | `\\(d=0.85<R=1.02<u=1.2\\)` |
| 2 | `data/parts/assessments-ps-year3-a.js` | 88 | `<u` | `\\(d=0.85<R=1.02<u=1.2\\)` |
| 3 | `data/parts/assessments-ps-year3-a.js` | 95 | `<R` | `\\(d<R<u\\)` |
| 4 | `data/parts/assessments-ps-year3-a.js` | 95 | `<u` | `\\(d<R<u\\)` |
| 5 | `data/parts/assessments-ps-year3-a.js` | 129 | `<z` | `\\(FGT_{\\alpha}=\\frac{1}{n}\\sum_{i:\\,y_i<z}\\lef` |
| 6 | `data/parts/assessments-ps-year3-a.js` | 197 | `<t` | `\\(s<t\\)` |
| 7 | `data/parts/assessments-ps-year3-c.js` | 147 | `<T` | `\\(t<T\\)` |
| 8 | `data/parts/assessments-y1-mathematical-foundations-extra.js` | 48 | `<e` | `\\(e^{\\xi}<e^{0.1}<1.1052\\)` |
| 9 | `data/parts/assessments-y1-mathematical-foundations-extra.js` | 57 | `<R` | `\\(d<R<u\\)` |
| 10 | `data/parts/assessments-y1-mathematical-foundations-extra.js` | 57 | `<u` | `\\(d<R<u\\)` |
| 11 | `data/parts/assessments-y1-probability-and-statistics-extra.js` | 46 | `<j` | `\\(\\operatorname{Var}(\\sum_i X_i)=\\sum_i\\operato` |
| 12 | `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js` | 95 | `<V` | `\\(V_L<V_U\\)` |
| 13 | `data/parts/assessments-y2-econometrics-2-extra.js` | 176 | `<t` | `\\(s<t\\)` |
| 14 | `data/parts/assessments-y2-operations-research-extra.js` | 73 | `<u` | `\\(d<1+r<u\\)` |
| 15 | `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` | 62 | `<R` | `\\(d<R<u\\)` |
| 16 | `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` | 62 | `<u` | `\\(d<R<u\\)` |
| 17 | `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` | 139 | `<R` | `\\(d<R<u\\)` |
| 18 | `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` | 139 | `<u` | `\\(d<R<u\\)` |
| 19 | `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` | 147 | `<R` | `\\(d<R<u\\)` |
| 20 | `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` | 147 | `<u` | `\\(d<R<u\\)` |
| 21 | `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` | 150 | `<R` | `\\(d<R<u\\)` |
| 22 | `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` | 150 | `<u` | `\\(d<R<u\\)` |
| 23 | `data/parts/module-fc-integration.qbank.js` | 240 | `<L` | `\\(0<L<\\infty\\)` |
| 24 | `data/parts/module-fc-limits-continuity.js` | 24 | `<a` | `\\(x<a\\)` |
| 25 | `data/parts/module-fc-probability.js` | 42 | `<X` | `\\(P(a<X\\leq b)=F(b)-F(a)\\)` |
| 26 | `data/parts/module-fc-probability.qbank.js` | 316 | `<j` | `\\(\\operatorname{Var}\\!\\left(\\sum_i w_iX_i\\righ` |
| 27 | `data/parts/module-y1-probability-and-statistics.qbank.js` | 142 | `<j` | `\\(\\operatorname{Var}(\\sum_i X_i)=\\sum_i\\operato` |
| 28 | `data/parts/module-y2-corporate-finance-and-capital-markets.qbank.js` | 30 | `<r` | `\\(g<r\\)` |
| 29 | `data/parts/module-y2-corporate-finance-and-capital-markets.qbank.js` | 32 | `<r` | `\\(g<r\\)` |
| 30 | `data/parts/module-y2-corporate-finance-and-capital-markets.qbank.js` | 144 | `<V` | `\\(V_L<V_U\\)` |
| 31 | `data/parts/module-y2-corporate-finance-and-capital-markets.qbank.js` | 159 | `<r` | `\\(g<r\\)` |
| 32 | `data/parts/module-y2-corporate-finance-and-capital-markets.qbank.js` | 224 | `<V` | `\\(V_L<V_U\\)` |
| 33 | `data/parts/module-y2-econometrics-2.qbank.js` | 48 | `<q` | `\\(k<q\\)` |
| 34 | `data/parts/module-y2-econometrics-2.qbank.js` | 130 | `<g` | `\\(P(y<g)-P(y>g)\\)` |
| 35 | `data/parts/module-y2-econometrics-2.qbank.js` | 252 | `<t` | `\\(s<t\\)` |
| 36 | `data/parts/module-y3-advanced-macroeconomics.js` | 31 | `<g` | `\\(r<g\\)` |
| 37 | `content/foundation-companion/python/lesson-01-numpy-vectorised-finance.html` | 681 | `<j` | `\(2\\sum_{i<j} w_i w_j \\sigma_{ij} = 2(0.5)(0.3)(0.` |
| 38 | `content/year-1/probability-and-statistics.html` | 119 | `<a` | `\(P(Z>-a)=P(Z<a)\)` |
| 39 | `content/year-1/probability-and-statistics/lesson-04-sampling-lln-clt.html` | 540 | `<j` | `\(\\operatorname{Var}(\\sum_i X_i)=\\sum_i\\operator` |
| 40 | `content/year-2/econometrics-2/lesson-05-forecasting-evaluation.html` | 758 | `<h` | `\(\sigma^{2}\sum_{i<h}\psi_i^{2}\)` |

