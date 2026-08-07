# Year 1 fidelity ratios re-derived against Imperial's PUBLISHED content lists

Written 7 August 2026. Companion to `docs/repair/research-y1.md` (the published-list
source) and `docs/YEAR1_OFFICIAL_BASELINE_CORRECTION.md`. Supersedes the **denominators**
of the Year 1 rows in `docs/FULL_CURRICULUM_FIDELITY_AUDIT.md`; it does not re-read the
platform from scratch — the audit's per-topic substance evidence (worked examples,
practice, mark schemes, absence-greps) is reused and was spot-re-verified where
load-bearing (see "Verification performed" at the end).

**Method.** For each module, the denominator is the handbook's own Module Content list as
quoted verbatim in `docs/repair/research-y1.md` §4 (2025-26 Year 1 Programme Handbook,
S3). Each published item is rated dedicated / partial / mention-only / absent from actual
lesson substance. Where a published item is taught in the foundation companion rather
than inside the year-1 module, it is rated **partial at module level** and the
cross-module lesson is named. Editorial slugs that are not on the published list
(e.g. `sampling-and-sampling-distributions`, `reflective-practice`) no longer count in
any ratio. Introduction to Data Science is rated **as it is on main** — the R strand
drafts are not merged.

For BUSI40004, BUSI40006 and BUSI40012 the published lists are expressly non-exhaustive
("topics such as" / "Topics covered vary but can include, for example" / "may include"),
so **a closed-list ratio is not meaningful for these three**; the ratios below rate the
published examples only and cannot certify coverage of the module.

Rating scale (unchanged from the audit): **dedicated** = lesson or substantial hub
section with worked examples and practice; **partial** = genuinely treated but not to
published depth, or taught cross-module; **mention-only** = named in prose or as its own
checkbox, not taught; **absent** = nowhere.

---

## BUSI40001 Mathematical Foundations — 10 published items

Published list (S3 p.30): *Linear Algebra:* linear independence · subspaces · matrix
rank · eigenvectors and eigenvalues. *Multivariable calculus:* gradients and Hessians ·
Taylor's Theorem · convex/concave functions. *Real Analysis:* Set Theory and Logic ·
Numbers (Rationals, Irrationals, Fields, Reals) · Sequences, Series and Convergence.

| # | Published item | Rating | Where taught |
|---|---|---|---|
| 1 | Linear independence | **dedicated** | lesson-04 (span/subspace/basis/dimension) + hub Mini-lesson 1; PS Q3 |
| 2 | Subspaces | **dedicated** | lesson-04, same treatment |
| 3 | Matrix rank | **dedicated** | lesson-04 (rank theorem proved, rank-nullity, elimination) |
| 4 | Eigenvectors and eigenvalues | **dedicated** | lesson-05 (2x2 and 3x3, spectral theorem, diagonalisation) + hub ML2; PS Q4; timed-2 Q on B=2I+J |
| 5 | Gradients and Hessians | **dedicated** (hub-only) | hub Mini-lesson 3 (Sylvester test, full worked classification with Python check, 2 practice + solutions); PS Q5; deeper treatment cross-linked at fc-multivariable/fc-optimisation |
| 6 | Taylor's Theorem | **dedicated** | lesson-03 (statement as inequality, Lagrange remainder bounded, log-return application); both problem sets |
| 7 | Convex / concave functions | **partial** | convexity via PSD Hessians (hub ML3, lesson-05); concavity only as "the mirror statement" — no chord definition, no Jensen, no concave-utility worked example |
| 8 | Set Theory and Logic | **dedicated** | lesson-01 (~79KB: quantifiers, proof techniques, De Morgan proved) |
| 9 | Numbers (Rationals, Irrationals, Fields, Reals) | **dedicated** | lesson-02 (field/order axioms, sqrt2 irrationality, completeness, Archimedean) |
| 10 | Sequences, Series and Convergence | **dedicated** | lesson-03 (epsilon-N three ways, limit laws proved, geometric series → PV) |

The two editorial slugs (`foundations-of-probability`, `modelling-economics-and-finance-problems`,
both description-derived, both dedicated via lesson-06) drop out of the denominator.

- **Old ratio:** 10 dedicated / 1 partial / 0 / 0 of 11 editorial topics
- **New ratio:** **9 / 1 / 0 / 0 of 10 published items**
- **Verdict:** Strong fidelity → **Strong fidelity, unchanged (marginally strengthened)** —
  every published item has a dedicated lesson except the concave half of item 7. The
  audit's line-264 claim that the "five learning outcomes" are verbatim handbook text
  remains wrong (handbook publishes four, all paraphrased) — that is a provenance defect,
  not a coverage one.

## BUSI40002 Probability and Statistics — 5 published items

Published list (S3 p.31): Distributions · Inference · Confidence intervals · Hypothesis
testing · Correlation and linear regression analysis. ("Topics covered include:" — five
bullets, the entire published list.)

| # | Published item | Rating | Where taught |
|---|---|---|---|
| 1 | Distributions | **dedicated** | lesson-01 (pmf/cdf, Bernoulli/binomial/Poisson derived) + lesson-02 (densities, uniform/exponential with memorylessness proved, normal, lognormal) |
| 2 | Inference | **dedicated** | lesson-04 (sampling distributions, E[Xbar], Var(Xbar) proved, LLN, CLT with MGF sketch and a simulation lab) + lesson-05 (bias/variance/MSE proved, efficiency, consistency, method of moments, four MLE derivations). Caveat kept from the audit: no single section frames "the inference problem" as such — the framing is emergent — but the substance is lesson-grade across two full lessons |
| 3 | Confidence intervals | **partial** (cross-module) | in-module: hub Mini-lesson 2 only (z and t intervals, one worked fund example where the verdict flips at t=2.030, 2 practice); PS Q4 (one 5-mark question). Properly taught at **`content/foundation-companion/statistical-inference/lesson-04-confidence-intervals.html`**, which the module hub does not link |
| 4 | Hypothesis testing | **partial** (cross-module) | same hub Mini-lesson 2; slope test in lesson-06; no Type I/II framework, power, or two-sample tests in-module. Properly taught at **`content/foundation-companion/statistical-inference/lesson-05-hypothesis-testing-power.html`** (and lesson-06 on p-value abuse), unlinked from the hub |
| 5 | Correlation and linear regression analysis | **dedicated** | lesson-03 (covariance algebra, correlation bound proved) + lesson-06 (normal equations derived, ANOVA/R^2, assumptions, slope distribution, Python lab) |

The editorial slugs `sampling-and-sampling-distributions` and `point-estimation`
(unpublished anywhere per the correction) merge into published item 2 rather than
standing alone; `central-limit-theorem` and `maximum-likelihood-estimation`
(description-derived) likewise fold into item 2.

- **Old ratio:** 7 / 3 / 0 / 0 of 10 editorial topics
- **New ratio:** **3 / 2 / 0 / 0 of 5 published items**
- **Verdict:** Broadly aligned with gaps → **unchanged, and the gap is sharper, not
  softer** — measured against Imperial's own list, the two weak items (CI, hypothesis
  testing) are now 2 of 5 published bullets (40% of the official topic list) instead of
  3 of 10 editorial ones, and they carry the published LO3 "Apply statistical inference
  methods, such as confidence intervals and hypothesis testing in data analysis". The fix
  remains navigational: link the two fc-statistical-inference lessons from the hub.

## BUSI40003 Introduction to Data Science — 5 published items (rated AS ON MAIN; R strand NOT merged)

Published list (S3 p.32), all five bullets naming the R toolchain: intro to programming
in R with good techniques · Tidyverse for (i) reading/pre-processing (ii)
slicing-and-dicing (iii) visualisation · R/RStudio IDE + Markdown storytelling ·
Git/GitHub within RStudio · basic statistical procedures in R.

**Language caveat (kept from the audit, hardened by the handbook):** R is named five
times in five bullets, plus Tidyverse, RStudio and Markdown. The platform delivers this
module in Python by recorded design choice (`docs/assumptions.md` line 27) and the hub
discloses the swap. Every rating below is therefore a rating of the *substance* delivered
in the wrong published language; no published bullet is delivered as published.

| # | Published item | Rating | Where taught |
|---|---|---|---|
| 1 | "Introduction to programming in R and … good programming techniques" | **partial** (cross-module, wrong language) | in-module: no programming teaching — two read-only dplyr snippets and a 7-row R-to-pandas table. Programming fundamentals taught in Python at **`content/foundation-companion/python.html`** (variables/types, loops with decisions, functions/dicts/comprehensions, traceback debugging, coding tasks with full solutions — re-verified this pass). Good-techniques content is thin everywhere (commit hygiene + one case-sensitivity bullet) |
| 2 | Tidyverse: read/pre-process · slice-and-dice · visualisations | **partial** | slice-and-dice: dedicated-depth hub ML1 (tidy rules, six verbs + pipe, worked two-shop dataset in R-shown/Python-run, 2 practice with solutions). Pre-processing: thin (read_csv row in the reference table; missing-value handling in the exercise brief and PS Q2). Visualisation: **untaught in-module — zero plotting code (ggplot/geom_/aes = 0 hits, re-verified)**; matplotlib taught cross-module at **`content/foundation-companion/python/lesson-03-matplotlib-monte-carlo.html`**; PS Q4 only names plot types and critiques charts |
| 3 | R/RStudio IDE + Markdown to analyse a data-set and "tell a story" | **partial** | storytelling: dedicated hub subsection (Question/Data/Method/Finding/Caveats, 2 practice with model answers, end-to-end mini-project). Markdown: explained (no-hand-typed-numbers discipline) but never demonstrated — no worked .Rmd/Quarto, no render. RStudio IDE: 3 name-drops, untaught |
| 4 | Git/GitHub version control within the RStudio IDE | **partial** | hub ML3: init/remote/status/add/commit/push with commit-message discipline, 2 practice with model answers; PS Q5a staging distinction. No branching, merging, conflicts, PRs, or RStudio integration |
| 5 | "Implement some basic statistical procedures in R" | **partial** (wrong language) | hub ML2 computes mean/median/sd and correlation term-by-term (r=0.997) with practice; PS Q6 runs a two-sample checkout comparison in numpy. Zero R statistical calls (lm()/t.test() = 0). Inference procedures live cross-module in `content/foundation-companion/statistical-inference/` |

- **Old ratio:** 3 / 3 / 5 / 0 of 11 editorial topics
- **New ratio:** **0 / 5 / 0 / 0 of 5 published items**
- **Verdict:** MATERIALLY MISALIGNED → **unchanged — stands and hardens** (research-y1 §7.6).
  The re-measurement removes the five mention-only rows but produces something starker:
  **not one of Imperial's five published bullets is delivered as published**, because every
  bullet is R-toolchain-specific and the platform is Python throughout; and the
  visualisation gap inside bullet 2 is a substance gap independent of language (nothing
  prevents charting being taught in Python — it is, but only in the foundation companion).
  Still the only Year 1 module with no lesson directory (re-confirmed absent on main).

## BUSI40004 Big Issues in Economics and Finance — 6 published examples; **closed-list ratio not meaningful**

Published content (S3 p.33) is one sentence: "The module will cover **topics such as**
global inequality, the occurrence of financial crises, climate change, migration, Brexit
and the COVID-19 pandemic." Expressly non-exhaustive — the six named examples are rated
below, but no ratio over them can certify module coverage.

| # | Published example | Rating | Where taught |
|---|---|---|---|
| 1 | Global inequality | **dedicated** (measurement) | hub Lesson A: Lorenz curve, discrete+continuous Gini worked on a 5-person economy with trapezium cross-check, 2 practice + solutions; PS Q2. Thin on between/within-country decomposition |
| 2 | Occurrence of financial crises | **dedicated** | hub Lesson B: leverage, equity wipe-out at f=1/lambda derived, full fire-sale round computed, practice + solutions; PS Q3 |
| 3 | Climate change | **dedicated** (narrow) | hub Lesson C: PV of far-future damage at 3 discount rates, Ramsey rule, Stern vs Nordhaus, 2 practice + solutions; PS Q4. No emissions/abatement/carbon-budget content |
| 4 | Migration | **partial** (hub teaching absent) | one overview clause + one survivorship bullet on the hub; all real work is PS Q5 (5-mark reverse-causation design question with mark scheme) |
| 5 | Brexit | **partial** (hub teaching absent) | one overview clause + a VoxEU link; PS Q6 works Brexit/COVID attribution for 4 marks |
| 6 | COVID-19 pandemic | **partial** | applied data exercise (recovery asymmetry with pyrunner, rival lockdown-vs-behaviour hypotheses); no furlough/supply-chain/fiscal-response economics |

- **Old ratio:** 4 / 7 / 0 / 0 of 11 editorial topics
- **New ratio:** **3 / 3 / 0 / 0 of 6 published examples — non-exhaustive list; ratio is
  indicative only**
- **Verdict:** Preparation, not module replacement → **unchanged**. The numbers look
  better against the published examples (half dedicated), but half the named issues have
  no hub teaching at all (problem-set only), the method strand carrying 3 of the 4
  published LOs still has no home section, and the open-ended published list means a
  completed checklist can never certify this module anyway. The audit's separate
  over-trust finding (closed tickable checklist over an expressly open list) is the
  correction's `uncertain-or-non-exhaustive` mechanism and survives re-measurement intact.

## BUSI40005 Accounting — 6 published items

Published list (S3 p.35): six bullets quoted in research-y1 §4.

| # | Published item | Rating | Where taught |
|---|---|---|---|
| 1 | Construction and interpretation of the three main financial statements (BS, IS, SCF) | **partial** | balance sheet: dedicated (Lesson A, 5-transaction worked example, practice, PS Q1). Income statement: partial — components tracked, never built end-to-end (no gross/operating/net structure). **Statement of cash flows: never taught** — 7 prose mentions, zero construction; only PS Q4 works one, mark-scheme-only. One of the three named statements is fully taught |
| 2 | Recording common and significant transactions (depreciation, accruals/prepayments, bad and doubtful debts, disposals, inventory write-downs) | **partial** | depreciation + accruals/prepayments: dedicated (Lesson B, straight-line vs reducing-balance on one machine, practice + solutions, PS Q3). Bad debts, disposals, write-downs: problem-set only. "Recording" itself: no debits/credits, T-accounts, journals or trial balance anywhere (zero grep hits, re-verified) — yet PS Q2(a) demands journal entries the platform never teaches |
| 3 | Annual report and ratio analysis | **partial** | ratio analysis: dedicated (Lesson C, DuPont worked and reconciled, two-retailer case study, pyrunner, PS Q5). Annual report as an artefact: no real report, notes, disclosures or audit language — PS Q5's "annual report extract" is a ratio table |
| 4 | Cost volume profit analysis | **dedicated** | Lesson C: formal + break-even worked + margin of safety, practice with solution, quiz item, PS Q6(a)-(c) |
| 5 | Financial planning in the form of budgets | **mention-only** | 3 prose mentions + checklist row; PS Q6(b) uses "the budget assumes 10,000 units" as an input. No cash budget, process or variance analysis |
| 6 | Long-term investment decisions — discounted cash flow techniques | **dedicated** | Lesson C part 3: annuity factor to 5 d.p., NPV marginal rejection worked, qbank perpetuity, PS Q6(d). No IRR/payback despite the plural "techniques" |

- **Old ratio:** 5 / 5 / 1 / 0 of 11 editorial topics
- **New ratio:** **2 / 3 / 1 / 0 of 6 published items**
- **Verdict:** Preparation, not module replacement → **unchanged**. The re-measurement
  neither hides nor softens the audit's core finding: the cash flow statement (inside
  published item 1) and budgets (item 5) are published Imperial content a learner can
  tick to 100% without meeting. Proportions are essentially the audit's.

## BUSI40006 Microeconomics 1 — 6 published items; **published list expressly variable — closed-list ratio not meaningful**

Published list (S3 p.36): six bullets (near-verbatim CORE Econ unit titles), under a
description stating "Topics covered **vary** but can include, for example…".

| # | Published item | Rating | Where taught |
|---|---|---|---|
| 1 | "Doing the Best You Can" – optimal decisions under constraints | **dedicated** | hub ML1: MRS derived, tangency + budget solved in 4 steps with checks, Cobb-Douglas shortcut derived, 2 practice + solutions; PS Q1 adds the Lagrange multiplier (the Lagrangian method itself is PS-only) |
| 2 | Strategic interactions and social dilemmas | **dedicated** | hub ML3: best response, dominance, Nash, 2x2 priced cell-by-cell, dilemma quantified, practice with two-equilibrium solution; PS Q3 |
| 3 | Strategic interactions and the rules of the game | **partial** | ML3 step-4 paragraph on repetition/regulation/binding agreements; PS Q3(c) trigger-strategy comparison in the mark scheme. No dedicated institutional-design treatment |
| 4 | The firm and its customers | **partial** | demand side dedicated via monopoly pricing (ML2: MR derived, Lerner cross-checked); the cost side — production function, AC/MC, returns to scale — entirely absent, MC appears by fiat |
| 5 | Markets with many buyers and sellers | **partial** | competitive benchmark used as comparator and in the tax case study; price-taking, supply construction, entry/exit, long-run equilibrium never derived |
| 6 | Market success and market failure | **partial** | taxonomy is one definitions-box line; externality worked end-to-end only in PS Q6; the government-intervention tax case study on the hub is dedicated-depth but narrow (unit tax only) |

- **Old ratio:** 4 / 7 / 0 / 0 of 11 editorial topics
- **New ratio:** **2 / 4 / 0 / 0 of 6 published items — variable list; ratio indicative only**
- **Verdict:** Preparation, not module replacement → **unchanged**. Five of the audit's
  eleven topics sat on the explicitly-variable description sentence and drop out; what
  remains confirms the same shape — consumer choice and strategy taught to depth, the
  firm's cost side and competitive/market-failure machinery not. The CORE-unit-title
  observation is now quotable evidence (research-y1 §4) rather than a hunch.

## BUSI40007 Macroeconomics 1 — 6 published (grouped) items

Published list (S3 p.37): six grouped bullets quoted in research-y1 §4.

| # | Published item | Rating | Where taught |
|---|---|---|---|
| 1 | What is macroeconomics? Aggregate variables: output, consumption, inflation, unemployment | **partial** | Y=C+I+G+X-M in the definitions box, quiz + bank items; unemployment/participation arithmetic PS Q1(c); no CPI/deflator teaching on the hub |
| 2 | National Accounts, Economic Measurement and Data | **partial** | expenditure approach only on the hub; deflator, real GDP and nominal/real reconciliation live in PS Q1(b); income and output approaches absent everywhere |
| 3 | Economic Growth – the Solow Model **and beyond** | **dedicated** | hub ML1: steady state derived with 5-step worked example and check, golden rule computed, 2 practice + solutions; cross-country case study derives the income-ratio formula and draws the honest TFP conclusion ("and beyond" partially served); PS Q2 |
| 4 | Goods and Financial Markets, Consumption, Savings, updated IS-LM, Labor Markets, Unemployment, AS-AD | **partial** | IS-LM/IS-MP dedicated (ML2: IS derived, multiplier closed-form, fiscal and monetary experiments with re-solve check, practice); consumption partial (input to IS; saving identities PS Q3); financial-markets half absent from the hub; **labour markets mention-only** (natural rate as a Phillips parameter; no wage/price-setting, no Okun); **AS-AD literally checkbox-only — one occurrence on the hub, zero teaching (re-verified this pass)** |
| 5 | Phillips Curve, Inflation, Nominal Money Growth, Interest Rates | **partial** | Phillips curve dedicated (ML3: expectations-augmented and accelerationist forms, 3-year worked example, sacrifice-ratio costing, practice); money growth/interest rates partial (Fisher in the definitions box; quantity-theory growth only in PS Q5(c); no money market or transmission) |
| 6 | Expectations and Risk — links to Financial Markets; Monetary and Fiscal Policy | **partial** | adaptive vs anchored expectations genuinely taught in ML3; risk only via PS Q6(a)'s risk premium; both policy instruments worked numerically inside IS-MP but no rules/ZLB/debt dynamics; open-economy dimension of LO3 absent ("exchange rate" = 0 hits per audit) |

- **Old ratio:** 4 / 7 / 3 / 0 of 14 editorial topics
- **New ratio:** **1 / 5 / 0 / 0 of 6 published items**
- **Verdict:** Preparation, not module replacement → **unchanged**. Caution for
  repair-planning: because Imperial groups its bullets, the zero-content components
  (AS-AD, labour markets, the financial-markets half of item 4) now hide inside
  "partial" rows instead of standing as mention-only rows — the re-derived ratio looks
  *cleaner* than the audit's while describing the same holes. Name them explicitly in
  any repair scope.

## BUSI40008 Data Structures and Algorithms — 7 published items

Published list (S3 pp.39-40): seven bullets quoted in research-y1 §4.

| # | Published item | Rating | Where taught |
|---|---|---|---|
| 1 | Algorithms and computational thinking | **mention-only** | framed eloquently in the hub overview, listed first in the learning order; no section teaches decomposition, problem formulation, pseudocode or specification (published LO3's "problem statement → computational solution method"); single exposure in PS Q1(b) |
| 2 | Search and sorting algorithms | **dedicated** | hub ML1 (linear vs binary, bracket invariant, floor(log2 n)+1 derived, instrumented comparison counts, break-even practice) + ML2 (insertion worst-case derived, merge recurrence, full hand trace matched by code, Timsort); PS Q2-Q3; plus the dedicated complexity lesson lesson-01-complexity-big-o.html underpinning both |
| 3 | Data structures such as arrays, lists and graphs | **partial** | dynamic arrays, amortised append and membership costs in lesson-01 + hub cost table; adjacency list in ML3. No linked lists, no insertion/deletion mechanics, no stacks/queues beyond one quiz item |
| 4 | Representing networks with graph data structures; shortest-path problems | **dedicated** | hub ML3: adjacency list defined and used as Dijkstra's input, relaxation explained, five-vertex hand trace matched vertex-for-vertex by heapq code with path reconstruction, non-negativity precondition, Bellman-Ford/negative-cycle practice; PS Q6. Caveat: no adjacency matrix, no BFS/DFS |
| 5 | Core programming concepts in Python: operators, variables, types, conditions, loops, functions, collections, file operations, exceptions, classes and OOP, the standard library | **partial** (cross-module, with residual absolute gaps) | in-module checklist-only. Variables/types/conditions/loops/functions/collections/comprehensions and traceback-driven debugging are genuinely taught at **`content/foundation-companion/python.html`** (worked examples, coding tasks, practice with full solutions — re-verified). **Still untaught anywhere on the platform: file operations (`with open` = 0 hits), try/except construction, classes/OOP (`class`/`__init__` = 0 hits), and any standard-library survey** — each named in this single published bullet; PS Q4-Q5 assess them untaught |
| 6 | Good programming practices and debugging | **partial** | lesson-01's measured debugging task (accidental quadratic, timings quadrupling per doubling) + six-item common-mistakes list; fc-python's traceback debugging task. No tests, assertions, logging or debugger work |
| 7 | Python data analytics libraries: numpy, pandas, matplotlib | **partial** (cross-module) | in-module: pandas join/merge_asof cost analysis in lesson-01; matplotlib absent from the lesson. Taught at **`content/foundation-companion/python/lesson-01-numpy-vectorised-finance.html`, `lesson-02-pandas-returns-data.html`, `lesson-03-matplotlib-monte-carlo.html`** (+ capstone lesson-04), linked from the hub as prerequisites |

- **Old ratio:** 4 / 4 / 5 / 0 of 13 editorial topics
- **New ratio:** **2 / 4 / 1 / 0 of 7 published items**
- **Verdict:** Broadly aligned with gaps → **unchanged**. Applying the cross-module rule
  converts three of the audit's five checklist-only rows into partials because the
  foundation companion genuinely teaches Python core and the analytics libraries — but
  the audit's structural point survives re-measurement: Imperial's published bullet 5
  makes the programming rail module content (and 40% of the published assessment is
  practical), while the platform teaches it as prerequisite material outside the module,
  and file ops / exceptions / OOP / standard library are taught nowhere at all.

## BUSI40012 Essential Skills 1 — 7 published items; **"may include" — closed-list ratio not meaningful**

Published list (S3 p.41): seven bullets under "Topics covered in this module MAY include".

| # | Published item | Rating | Where taught |
|---|---|---|---|
| 1 | Self awareness, emotional intelligence and performance | **dedicated** | hub Lesson A: four-domain EI model, Johari window, week-long trigger-log protocol, 2 scenarios with substantive model responses; quiz + flashcards |
| 2 | Impact of personality types on working style | **partial** | applied twice (group-project case study diagnosis, bank Q5) with an anti-label common-mistakes warning; no personality framework taught (Big Five/MBTI/Belbin = 0 hits) |
| 3 | Understanding and developing empathetic capabilities | **mention-only** | one table cell, one word in the learning order, one line in a model response |
| 4 | How to effectively give and invite feedback | **dedicated** | hub Lesson B: SBI step-by-step with bad/good pair, Stone & Heen's three types, narrow-question technique, 2 scenarios with full model responses |
| 5 | Social identity theory (SIT) and why it matters | **mention-only** (checkbox label only) | exactly one occurrence in the module — its own checkbox at line 76 (re-verified); zero teaching, Tajfel/in-group/out-group = 0 |
| 6 | Values, and their impact on communication and decision making | **mention-only** | named in the overview, LO restatement and learning order; never taught |
| 7 | How to manage challenging conversations | **dedicated** | hub Lesson C: three-conversations model, 5-step method box, credit-taking scenario diagnosed layer-by-layer then redrafted |

The three editorial slugs (`emotional-regulation-at-work`, `networking-and-relationships`,
`reflective-practice` — the last unpublished in any official text) drop out of the
denominator.

- **Old ratio:** 3 / 4 / 3 / 0 of 10 editorial topics
- **New ratio:** **3 / 1 / 3 / 0 of 7 published examples — "may include" list; ratio
  indicative only**
- **Verdict:** Preparation, not module replacement → **unchanged**. Same shape at the new
  denominator: three published examples taught to real depth, three named-not-taught.
  Two audit findings survive independently of any denominator: 55% of the official mark
  (reflective journal + peer review) has no template, exemplar or rubric anywhere, and
  the "all 5 LOs verbatim / 10 slugs carry full handbook authority" provenance claim at
  audit line ~220 is wrong per the correction.

---

## Consolidated table

| Module | Published items | New: ded / part / mention / absent | Old ratio (editorial) | Closed-list ratio meaningful? | Classification |
|---|---|---|---|---|---|
| BUSI40001 Mathematical Foundations | 10 | 9 / 1 / 0 / 0 | 10/1/0/0 of 11 | yes | Strong fidelity (unchanged) |
| BUSI40002 Probability and Statistics | 5 | 3 / 2 / 0 / 0 | 7/3/0/0 of 10 | yes | Broadly aligned with gaps (unchanged; gap share rises) |
| BUSI40003 Introduction to Data Science | 5 | 0 / 5 / 0 / 0 | 3/3/5/0 of 11 | yes | MATERIALLY MISALIGNED (unchanged, hardened) |
| BUSI40004 Big Issues | 6 examples | 3 / 3 / 0 / 0 | 4/7/0/0 of 11 | **no — "topics such as"** | Preparation, not module replacement (unchanged) |
| BUSI40005 Accounting | 6 | 2 / 3 / 1 / 0 | 5/5/1/0 of 11 | yes | Preparation, not module replacement (unchanged) |
| BUSI40006 Microeconomics 1 | 6 | 2 / 4 / 0 / 0 | 4/7/0/0 of 11 | **no — "topics vary"** | Preparation, not module replacement (unchanged) |
| BUSI40007 Macroeconomics 1 | 6 grouped | 1 / 5 / 0 / 0 | 4/7/3/0 of 14 | yes (but grouped bullets hide zero-content components) | Preparation, not module replacement (unchanged) |
| BUSI40008 Data Structures and Algorithms | 7 | 2 / 4 / 1 / 0 | 4/4/5/0 of 13 | yes | Broadly aligned with gaps (unchanged) |
| BUSI40012 Essential Skills 1 | 7 | 3 / 1 / 3 / 0 | 3/4/3/0 of 10 | **no — "may include"** | Preparation, not module replacement (unchanged) |

**Headline.** No Year 1 classification changes. The correction's predicted two-way error
is confirmed but modest in both directions: fidelity was *understated* for Mathematical
Foundations, Probability and Statistics (dedicated share of the true denominator) and
DSA (once foundation-companion teaching is credited as cross-module partial), and *gaps
were overstated* where editorial slugs (sampling/point-estimation, reflective-practice,
the Big Issues method strand as list items) were counted as missing Imperial content.
The genuinely load-bearing findings all survive the re-measurement: the CI/HT thinness
in P&S (now 40% of the published list), the untaught statement of cash flows and budgets
in Accounting, AS-AD/labour markets in Macro, file-ops/exceptions/OOP/standard-library
in DSA, three named-not-taught topics in ES1, and the wholesale R→Python misalignment of
Introduction to Data Science.

## Verification performed this pass (not inherited from the audit)

- `content/year-1/` listing — confirmed no `introduction-to-data-science/` lesson
  directory exists on main (R strand not merged).
- `content/foundation-companion/python.html` — read section structure and grepped
  constructs: teaches variables/types, loops, functions/dicts/comprehensions,
  traceback debugging with tasks and full solutions; `class [A-Z]` 0, `__init__` 0,
  `with open` 0, try/except construction 0 (its "except" hits are traceback-reading
  prose and an IndexError practice item; its own Further-resources line concedes CS50P
  "continu[es] into exceptions, testing and file I/O" beyond this page).
- `content/foundation-companion/python/` and `.../statistical-inference/` listings —
  lessons 01-04 and 01-06 respectively exist as named above.
- Absence spot-checks re-run: IDS hub `ggplot|geom_|aes(` = 0; Macro hub
  `AS-AD|aggregate supply` = 1 hit (the checkbox, line 87); Accounting hub
  `debit|journal` = 0; ES1 `social identity` = 1 hit (the checkbox, line 76).
- All other substance judgements reuse the audit's read-through evidence
  (`docs/FULL_CURRICULUM_FIDELITY_AUDIT.md` Year 1 per-topic paragraphs), which the
  correction did not dispute — the correction changed denominators and provenance
  labels, not depth readings.
