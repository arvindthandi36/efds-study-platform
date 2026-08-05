# Fidelity repair plan

Written 6 August 2026, before any content edit. Baseline checkpoint `b400e8b`.

## Scope and authority

Scope is fixed by `docs/FULL_CURRICULUM_FIDELITY_AUDIT.md`: **35 Imperial-linked
modules**. The 18 `fc-*` foundation-companion modules are preserved as
prerequisite support and are explicitly **out of scope** for Imperial alignment.

Official scope comes from `data/curriculum-research.json` (extracted from the six
sources in `data/sources.js`, accessed 2 August 2026). **All official evidence is
2025-26.** Student evidence (`docs/EFDS_STUDENT_EVIDENCE_REGISTER.md`) is advisory
only and never overrides official documentation.

## Two standing facts recorded at owner's direction

1. **Git remote.** A remote `origin`
   (`github.com/arvindthandi36/efds-study-platform`) exists and already holds every
   commit through `324c4f8`. It was not created by this agent and appeared after the
   Stage B close-out. The owner has chosen to **retain it**. Nothing will be pushed,
   fetched or published during this phase. The completion condition changes from
   "zero remotes" to **"remote present; nothing pushed by this phase"**. The stale
   "zero remotes" claims in `docs/A7_FINAL_QUALITY_REPORT.md` and
   `docs/STAGE_B_REPORT.md` will be corrected.
2. **Cohort framing.** The owner states they **entered in 2025**. The project's
   crosswalk is built around a **2024-entry** comparison cohort, and the owner has
   chosen to **keep that framing deliberately**. This is recorded so that no later
   pass "corrects" it. Consequence to state honestly in all outputs: the published
   2025-26 specification covers a 2025 entrant's **Year 1** directly, while Years 2
   and 3 (2026-27, 2027-28) have **no published specification**.

## What counts as substantive coverage

A topic is substantively taught only with: clear explanation; assumptions; formal
or quantitative treatment where appropriate; at least one worked example (two for
major quantitative topics); interpretation; limitations and failure modes;
practice; independently verified solutions; and assessment coverage or a justified
cross-module mapping. **A slug, checklist entry or passing mention does not count.**

## Repair principles applied here

- Repair by **addition, integration and honest relabelling** — never by deleting
  strong existing work to make coverage look closer to Imperial.
- Where a topic is already taught well elsewhere, **cross-link and justify** rather
  than duplicate.
- **Preserve all quant enrichment** (matrix methods, stochastic calculus,
  optimisation, numerical methods, ML, portfolio theory, derivatives, risk).
  Label it as enrichment; do not remove it.
- **No group, oral or participation work.** Convert to individual equivalents
  (written derivations, timed sets, coding tasks, individual reports, interview
  prompts, cumulative tests) and record each substitution.

## Priority order

1. Materially misaligned · 2. Preparation-not-replacement · 3. Broadly aligned with
material gaps · 4. Structural coverage/progress logic · 5. Labelling and
cross-module integration · 6. Strong-fidelity modules only where a specific gap is
recorded.

## Structural work (not module-specific)

- **Coverage data model.** Add a machine-readable per-topic status:
  `substantive` / `partial` / `cross-module` / `not-taught` / `enrichment` /
  `uncertain`. Checklist-only presence must not count toward curriculum
  completion; enrichment must not inflate it; curriculum completion must be
  displayed separately from general study progress. Existing lesson and quiz
  progress must be preserved; any migration documented.
- **New validator** (`tools/check_coverage.py`) failing if: a topic is marked
  complete without a substantive lesson or approved cross-module mapping; a
  `substantive` topic resolves only to a hub/checklist; enrichment counts toward
  official completion; or an uncovered topic displays as complete.

---

## Per-module plan

| # | Module | Code | Class | Ded/Off | Work required | Owner |
|---|---|---|---|---|---|---|
| 1 | Introduction to Data Science | BUSI40003 | materially-misaligned | 3/11 | new lesson(s), cross-link or honest label, assessment coverage | A2 Intro to Data Science (R strand) |
| 2 | Econometrics 1 | BUSI50002 | materially-misaligned | 3/10 | new lesson(s), cross-link or honest label, assessment coverage | A1 Econometrics 1 (causal-inference strand) |
| 3 | Accounting | BUSI40005 | preparation-not-replacement | 5/11 | expanded sections, cross-link or honest label, assessment coverage | A5 Big Issues + Accounting |
| 4 | Big Issues in Economics and Finance | BUSI40004 | preparation-not-replacement | 4/11 | expanded sections, assessment coverage | A5 Big Issues + Accounting |
| 5 | Essential Skills 1: Self-awareness and Effective Collaboration | BUSI40012 | preparation-not-replacement | 3/10 | new lesson(s), expanded sections, cross-link or honest label, assessment coverage | A7 Remaining Year 1 |
| 6 | Macroeconomics 1 | BUSI40007 | preparation-not-replacement | 4/14 | new lesson(s), expanded sections, cross-link or honest label, assessment coverage | A4 Year 1 micro/macro |
| 7 | Microeconomics 1 | BUSI40006 | preparation-not-replacement | 4/11 | expanded sections, assessment coverage | A4 Year 1 micro/macro |
| 8 | Essential Skills 2: Emotional Intelligence in the Workplace | BUSI50007 | preparation-not-replacement | 5/12 | new lesson(s), cross-link or honest label, assessment coverage | A8 Remaining Year 2 |
| 9 | Big Data for Economic Growth and Development | BUSI60054 | preparation-not-replacement | 1/12 | new lesson(s), expanded sections, cross-link or honest label, assessment coverage | A6 Big Data for Growth & Development |
| 10 | Development Economics | BUSI60049 | preparation-not-replacement | 3/12 | new lesson(s), expanded sections, cross-link or honest label, assessment coverage | A9 Remaining Year 3 |
| 11 | Final Project: Report | BUSI60002 | preparation-not-replacement | 4/9 | new lesson(s), cross-link or honest label, assessment coverage | A9 Remaining Year 3 |
| 12 | I-Explore | Various | preparation-not-replacement | 4/8 | expanded sections, assessment coverage | A9 Remaining Year 3 |
| 13 | Data Structures and Algorithms | BUSI40008 | broadly-aligned-with-gaps | 4/13 | new lesson(s), expanded sections, cross-link or honest label, assessment coverage | A7 Remaining Year 1 |
| 14 | Probability and Statistics | BUSI40002 | broadly-aligned-with-gaps | 7/10 | assessment coverage | A7 Remaining Year 1 |
| 15 | Corporate Finance and Capital Markets | BUSI50004 | broadly-aligned-with-gaps | 8/13 | new lesson(s), cross-link or honest label, assessment coverage | A8 Remaining Year 2 |
| 16 | Econometrics 2 | BUSI50009 | broadly-aligned-with-gaps | 8/12 | cross-link or honest label, assessment coverage | A3 Econometrics 2 (multivariate/SVAR strand) |
| 17 | Machine Learning | BUSI50003 | broadly-aligned-with-gaps | 7/13 | new lesson(s), cross-link or honest label, assessment coverage | A8 Remaining Year 2 |
| 18 | Macroeconomics 2 | BUSI50008 | broadly-aligned-with-gaps | 4/11 | new lesson(s), expanded sections, cross-link or honest label, assessment coverage | A8 Remaining Year 2 |
| 19 | Microeconomics 2 | BUSI50001 | broadly-aligned-with-gaps | 2/11 | new lesson(s), expanded sections, cross-link or honest label, assessment coverage | A8 Remaining Year 2 |
| 20 | Operations Research | BUSI50005 | broadly-aligned-with-gaps | 7/9 | assessment coverage | A8 Remaining Year 2 |
| 21 | Advanced Machine Learning | BUSI60011 | broadly-aligned-with-gaps | 5/11 | expanded sections, assessment coverage | A9 Remaining Year 3 |
| 22 | Advanced Macroeconomics | BUSI60019 | broadly-aligned-with-gaps | 4/13 | expanded sections, cross-link or honest label, assessment coverage | A9 Remaining Year 3 |
| 23 | Behavioural and Experimental Insights | BUSI60047 | broadly-aligned-with-gaps | 4/10 | expanded sections, cross-link or honest label, assessment coverage | A9 Remaining Year 3 |
| 24 | Economics and Finance of Climate Change | BUSI60020 | broadly-aligned-with-gaps | 4/12 | expanded sections, cross-link or honest label, assessment coverage | A9 Remaining Year 3 |
| 25 | Essential Skills 3 | BUSI60003 | broadly-aligned-with-gaps | 5/9 | cross-link or honest label, assessment coverage | A9 Remaining Year 3 |
| 26 | Final Project: Questions and Methods | BUSI60001 | broadly-aligned-with-gaps | 4/9 | expanded sections, cross-link or honest label, assessment coverage | A9 Remaining Year 3 |
| 27 | Financial Engineering and Stochastic Calculus | BUSI60050 | broadly-aligned-with-gaps | 5/12 | expanded sections, cross-link or honest label, assessment coverage | A9 Remaining Year 3 |
| 28 | Health Economics | BUSI60007 | broadly-aligned-with-gaps | 5/12 | expanded sections, cross-link or honest label, assessment coverage | A9 Remaining Year 3 |
| 29 | Industrial Organisation | BUSI60004 | broadly-aligned-with-gaps | 5/10 | expanded sections, cross-link or honest label, assessment coverage | A9 Remaining Year 3 |
| 30 | Investment and Portfolio Management | BUSI60051 | broadly-aligned-with-gaps | 8/14 | new lesson(s), cross-link or honest label, assessment coverage | A9 Remaining Year 3 |
| 31 | Mergers, Acquisitions and Private Equity | BUSI60052 | broadly-aligned-with-gaps | 4/10 | new lesson(s), cross-link or honest label, assessment coverage | A9 Remaining Year 3 |
| 32 | Text Mining in Economics and Finance | BUSI60012 | broadly-aligned-with-gaps | 6/10 | cross-link or honest label, assessment coverage | A9 Remaining Year 3 |
| 33 | Mathematical Foundations | BUSI40001 | strong-fidelity | 10/11 | assessment coverage | A7 Remaining Year 1 |
| 34 | Databases and Cloud Computing | BUSI50006 | strong-fidelity | 8/10 | assessment coverage | A8 Remaining Year 2 |
| 35 | Derivatives and Structured Products | BUSI60048 | strong-fidelity | 8/9 | assessment coverage | A9 Remaining Year 3 |

---

## Detail: gaps and expected files

### Introduction to Data Science — `BUSI40003` · materially-misaligned

- **Coverage now:** dedicated 3, partial 3, mention/checklist 5, absent 0 of 11 official topics
- **Gaps to repair:** r-programming-fundamentals, rstudio-environment, data-visualisation, statistical-procedures-in-r (all four essentially untaught), programming-style-and-technique (thin), reproducible-reporting-markdown (thin - explained but never demonstrated), reading-and-preprocessing-data (thin). Structurally this is the weakest module of the four by a wide margin: it is the only one with NO lesson pages at all (content/year-1/introduction-to-data-science/ does not exist), no qbank part file, no flashcard growth file and no extra-assessments file. Its entire data footprint is one 8.5KB part file with 8 flashcards and 5 questions, plus one 6-question problem set.
- **Work type:** new lesson(s), cross-link or honest label, assessment coverage
- **Owner:** A2 Intro to Data Science (R strand)
- **Expected files to change:** `content/year-1/introduction-to-data-science.html` (hub), new lessons under `content/year-1/introduction-to-data-science/`, `data/parts/module-y1-introduction-to-data-science*.js`, `data/parts/assessments-y1-introduction-to-data-science*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Econometrics 1 — `BUSI50002` · materially-misaligned

- **Coverage now:** dedicated 3, partial 2, mention/checklist 3, absent 2 of 10 official topics
- **Gaps to repair:** instrumental-variables (mention), matching-methods (checklist-only), regression-discontinuity (mention), discrete-choice-models (checklist-only in-module), natural-experiments (mention), randomised-experiments (partial — one worked example), panel-data-fixed-effects (partial — a FWL corollary, not a design)
- **Work type:** new lesson(s), cross-link or honest label, assessment coverage
- **Owner:** A1 Econometrics 1 (causal-inference strand)
- **Expected files to change:** `content/year-2/econometrics-1.html` (hub), new lessons under `content/year-2/econometrics-1/`, `data/parts/module-y2-econometrics-1*.js`, `data/parts/assessments-y2-econometrics-1*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Accounting — `BUSI40005` · preparation-not-replacement

- **Coverage now:** dedicated 5, partial 5, mention/checklist 1, absent 0 of 11 official topics
- **Gaps to repair:** Missing/thin: statement-of-cash-flows (no teaching at all - and this is half of official LO1 'Prepare and interpret the balance sheet, income statement and cash flow statement'); budgets-and-financial-planning (part of official LO4, effectively zero content); double-entry as a system (no debits/credits, T-accounts, trial balance - official LO2); constructing-the-income-statement end-to-end; bad-debts/disposals/write-downs (problem-set only); annual-report-analysis as an artefact (no real report, no notes/disclosures, despite LO3 saying 'supplementary disclosures'). Also absent: IRR/payback, inventory costing (FIFO/AVCO), lower-of-cost-and-NRV.
- **Work type:** expanded sections, cross-link or honest label, assessment coverage
- **Owner:** A5 Big Issues + Accounting
- **Expected files to change:** `content/year-1/accounting.html` (hub), new lessons under `content/year-1/accounting/`, `data/parts/module-y1-accounting*.js`, `data/parts/assessments-y1-accounting*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Big Issues in Economics and Finance — `BUSI40004` · preparation-not-replacement

- **Coverage now:** dedicated 4, partial 7, mention/checklist 0, absent 0 of 11 official topics
- **Gaps to repair:** Thin/absent on the hub: economics-of-migration and brexit-economic-effects (named only; all actual work sits in the problem set); covid-19 beyond growth arithmetic; the method strand (formulating-competing-hypotheses, empirical-validation, critical-appraisal) has no home section even though it carries 3 of the module's 4 official learning outcomes; global inequality's between-vs-within decomposition; climate beyond discounting (no emissions accounting, abatement cost curves, carbon pricing mechanics on the hub).
- **Work type:** expanded sections, assessment coverage
- **Owner:** A5 Big Issues + Accounting
- **Expected files to change:** `content/year-1/big-issues-in-economics-and-finance.html` (hub), new lessons under `content/year-1/big-issues-in-economics-and-finance/`, `data/parts/module-y1-big-issues-in-economics-and-finance*.js`, `data/parts/assessments-y1-big-issues-in-economics-and-finance*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Essential Skills 1: Self-awareness and Effective Collaboration — `BUSI40012` · preparation-not-replacement

- **Coverage now:** dedicated 3, partial 4, mention/checklist 3, absent 0 of 10 official topics
- **Gaps to repair:** Untaught official topics: social-identity-theory (zero content), values-and-decision-making (zero content), developing-empathy (one clause). Thin: personality types and working style (applied but no framework); networking (one paragraph); emotional regulation (no frameworks); reflective practice (no template, exemplar or rubric). No problem set exists for this module (confirmed: no ps-y1-essential-skills-1 anywhere in data/parts), and no assessment item mirrors the official reflective journal or the peer-review-of-a-journal component.
- **Work type:** new lesson(s), expanded sections, cross-link or honest label, assessment coverage
- **Owner:** A7 Remaining Year 1
- **Expected files to change:** `content/year-1/essential-skills-1.html` (hub), new lessons under `content/year-1/essential-skills-1/`, `data/parts/module-y1-essential-skills-1*.js`, `data/parts/assessments-y1-essential-skills-1*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Macroeconomics 1 — `BUSI40007` · preparation-not-replacement

- **Coverage now:** dedicated 4, partial 7, mention/checklist 3, absent 0 of 14 official topics
- **Gaps to repair:** Absent as teaching: the AS-AD model (a full official topic with zero content anywhere - the Phillips curve is taught with no aggregate-supply foundation); labour markets and unemployment as a subject; recessions and crises. Thin: national accounts and aggregate measurement (the hub teaches one identity; real-vs-nominal, deflators and unemployment definitions live only in the problem set); consumption and saving as behaviour; the financial-markets half of 'goods and financial markets'; nominal money growth; open-economy content ('open econ' and 'exchange rate' return zero, though official LO3 says 'in open and closed economies').
- **Work type:** new lesson(s), expanded sections, cross-link or honest label, assessment coverage
- **Owner:** A4 Year 1 micro/macro
- **Expected files to change:** `content/year-1/macroeconomics-1.html` (hub), new lessons under `content/year-1/macroeconomics-1/`, `data/parts/module-y1-macroeconomics-1*.js`, `data/parts/assessments-y1-macroeconomics-1*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Microeconomics 1 — `BUSI40006` · preparation-not-replacement

- **Coverage now:** dedicated 4, partial 7, mention/checklist 0, absent 0 of 11 official topics
- **Gaps to repair:** Thin/missing: the firm's cost side and competitive supply (two official topics - 'the firm and its customers', 'markets with many buyers and sellers' - rest on cost curves that are never built); household labour supply (problem-set only); market failure taxonomy as teaching; the Lagrangian method despite the module's framing; elasticity as a concept (it IS defined at line 137 inside the Lerner rule and used correctly in the incidence case, contrary to docs/DEPTH_AUDIT.md's claim that it is never defined, but income and cross elasticities and elasticity along a linear demand curve are absent); model critique as a taught skill; no corner solutions, no mixed strategies, no price discrimination.
- **Work type:** expanded sections, assessment coverage
- **Owner:** A4 Year 1 micro/macro
- **Expected files to change:** `content/year-1/microeconomics-1.html` (hub), new lessons under `content/year-1/microeconomics-1/`, `data/parts/module-y1-microeconomics-1*.js`, `data/parts/assessments-y1-microeconomics-1*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Essential Skills 2: Emotional Intelligence in the Workplace — `BUSI50007` · preparation-not-replacement

- **Coverage now:** dedicated 5, partial 2, mention/checklist 5, absent 0 of 12 official topics
- **Gaps to repair:** MENTION/CHECKLIST-LEVEL (5 of 12): reading-others-emotions; empathy-in-professional-settings (definition + one trap bullet); networking-skills (one common-mistakes bullet); stakeholder-relationships (one career-framing clause); ei-and-leadership (nothing — the only in-page occurrences are a learning-outcome restatement and an organisation's name). THIN: what-is-emotional-intelligence (taught only inside a quiz explanation; relationship-building undeveloped); self-management-and-regulation (one definition plus one quiz explanation; no technique set). LEARNING-OUTCOME-LEVEL GAPS (these are source-supported, unlike the topic list): outcome 3 names 'difficult conversations, feedback AND NETWORKI
- **Work type:** new lesson(s), cross-link or honest label, assessment coverage
- **Owner:** A8 Remaining Year 2
- **Expected files to change:** `content/year-2/essential-skills-2.html` (hub), new lessons under `content/year-2/essential-skills-2/`, `data/parts/module-y2-essential-skills-2*.js`, `data/parts/assessments-y2-essential-skills-2*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Big Data for Economic Growth and Development — `BUSI60054` · preparation-not-replacement

- **Coverage now:** dedicated 1, partial 8, mention/checklist 3, absent 0 of 12 official topics
- **Gaps to repair:** Thin (assessment-only, no teaching page): structural-transformation, urbanisation, partial-vs-general-equilibrium, infrastructure-and-development, migration, corruption-measurement, and the text half of text-and-satellite-data. Mention-only: culture-and-development, natural-resources-and-development, firm-productivity (1 mark each in the problem set). Missing entirely despite being implied by official topics/LOs: spatial econometrics of any kind (clustered/Conley SEs, spatial autocorrelation) under 'geospatial data and econometrics'; any real geospatial data handling (the only code is a synthetic-scalar OLS simulation); critical reading of a frontier paper - not one seminal paper is treated 
- **Work type:** new lesson(s), expanded sections, cross-link or honest label, assessment coverage
- **Owner:** A6 Big Data for Growth & Development
- **Expected files to change:** `content/year-3/big-data-for-economic-growth-and-development.html` (hub), new lessons under `content/year-3/big-data-for-economic-growth-and-development/`, `data/parts/module-y3-big-data-for-economic-growth-and-development*.js`, `data/parts/assessments-y3-big-data-for-economic-growth-and-development*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Development Economics — `BUSI60049` · preparation-not-replacement

- **Coverage now:** dedicated 3, partial 4, mention/checklist 5, absent 0 of 12 official topics
- **Gaps to repair:** Mention-only: gender-frictions, healthcare-in-lmics, education-in-developing-countries, labour-market-frictions, firms-in-developing-countries. Assessment-only (no hub teaching): misallocation, intra-household bargaining, women's empowerment. Poverty traps untaught as dynamics. Also missing though the module description names it: seminal research papers — the hub names no development paper anywhere (Banerjee-Duflo appears only as a textbook), despite Imperial describing each theme as 'anchored by seminal research papers'; and clustered standard errors are commanded but never explained.
- **Work type:** new lesson(s), expanded sections, cross-link or honest label, assessment coverage
- **Owner:** A9 Remaining Year 3
- **Expected files to change:** `content/year-3/development-economics.html` (hub), new lessons under `content/year-3/development-economics/`, `data/parts/module-y3-development-economics*.js`, `data/parts/assessments-y3-development-economics*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Final Project: Report — `BUSI60002` · preparation-not-replacement

- **Coverage now:** dedicated 4, partial 2, mention/checklist 3, absent 0 of 9 official topics
- **Gaps to repair:** team-based-research (mention-only; a stated learning outcome and 15% of the official mark); presenting-findings (checklist slug only); combining-theory-and-evidence (mention-only; a stated learning outcome); data-sourcing-and-collection (thin — primary data collection, APIs, licensing and access all absent); applying-methods-to-live-questions (no in-module application; delegated to a linked project). Also missing though implied by the module's own standard: version control for teams, a worked decision log artefact, missing-data/imputation guidance beyond 'flag it', and any problem set at all.
- **Work type:** new lesson(s), cross-link or honest label, assessment coverage
- **Owner:** A9 Remaining Year 3
- **Expected files to change:** `content/year-3/final-project-report.html` (hub), new lessons under `content/year-3/final-project-report/`, `data/parts/module-y3-final-project-report*.js`, `data/parts/assessments-y3-final-project-report*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### I-Explore — `Various` · preparation-not-replacement

- **Coverage now:** dedicated 4, partial 4, mention/checklist 0, absent 0 of 8 official topics
- **Gaps to repair:** No topic is untaught, but the four option-family topics (imperial-horizons-options, bpes-options, stemm-department-modules, languages-and-humanities) are definition-plus-example depth only — correctly so, since fabricating a catalogue would be worse. Genuinely missing artefacts: a side-by-side genre pair (same content as an EFDS report paragraph vs an argued humanities paragraph), a blank decision-matrix template and a filled Gibbs journal template (both described, neither supplied), a marked model reflective piece, and ranked-choice allocation mechanics beyond one sentence.
- **Work type:** expanded sections, assessment coverage
- **Owner:** A9 Remaining Year 3
- **Expected files to change:** `content/year-3/i-explore.html` (hub), new lessons under `content/year-3/i-explore/`, `data/parts/module-y3-i-explore*.js`, `data/parts/assessments-y3-i-explore*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Data Structures and Algorithms — `BUSI40008` · broadly-aligned-with-gaps

- **Coverage now:** dedicated 4, partial 4, mention/checklist 5, absent 0 of 13 official topics
- **Gaps to repair:** python-core-programming, collections-files-exceptions, object-oriented-programming, python-standard-library (all four checklist-only inside the module), computational-thinking (mention only), plus thin coverage of arrays-and-lists, graphs-and-networks, debugging-and-good-practice and numpy-pandas-matplotlib. The pattern is systematic rather than random: the official module description calls this module 'the programme's introduction to Python, building towards well-structured, debugged, medium-sized programs using libraries such as numpy and pandas', and one of four official learning outcomes is 'Read, design and implement medium-sized Python programs with good practice and effective debuggin
- **Work type:** new lesson(s), expanded sections, cross-link or honest label, assessment coverage
- **Owner:** A7 Remaining Year 1
- **Expected files to change:** `content/year-1/data-structures-and-algorithms.html` (hub), new lessons under `content/year-1/data-structures-and-algorithms/`, `data/parts/module-y1-data-structures-and-algorithms*.js`, `data/parts/assessments-y1-data-structures-and-algorithms*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Probability and Statistics — `BUSI40002` · broadly-aligned-with-gaps

- **Coverage now:** dedicated 7, partial 3, mention/checklist 0, absent 0 of 10 official topics
- **Gaps to repair:** confidence-intervals, hypothesis-testing and principles-of-statistical-inference. These are 3 of the 10 official topics and they carry an explicit official learning outcome ('Construct and interpret confidence intervals and hypothesis tests on real data'), yet inside this module they amount to one hub mini-lesson (roughly 900 words, one worked example, two practice items) and one 5-mark problem-set question. The platform's genuinely deep treatment exists elsewhere - content/foundation-companion/statistical-inference/lesson-04-confidence-intervals.html and lesson-05-hypothesis-testing-power.html - but the module hub does not link to it. Only two of the six lesson pages (lesson-04 and lesson-0
- **Work type:** assessment coverage
- **Owner:** A7 Remaining Year 1
- **Expected files to change:** `content/year-1/probability-and-statistics.html` (hub), new lessons under `content/year-1/probability-and-statistics/`, `data/parts/module-y1-probability-and-statistics*.js`, `data/parts/assessments-y1-probability-and-statistics*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Corporate Finance and Capital Markets — `BUSI50004` · broadly-aligned-with-gaps

- **Coverage now:** dedicated 8, partial 2, mention/checklist 3, absent 0 of 13 official topics
- **Gaps to repair:** objective-of-the-corporation (checklist-only), free-cash-flow-valuation (formula-sheet row only), company-valuation (formula-sheet row only), investment-under-risk (no risk-adjusted project appraisal, no scenario/sensitivity analysis, no decision trees, no certainty equivalents, no real options — zero hits platform-wide), financial-markets-and-instruments (no market structure, no derivatives, no money-market/FX instruments). Also a gap INSIDE a topic scored dedicated: mean-variance-portfolio-choice never introduces a risk-free asset, so there is no capital market line, no tangency/max-Sharpe portfolio and no two-fund separation anywhere in the module; and capm-and-extensions states the assum
- **Work type:** new lesson(s), cross-link or honest label, assessment coverage
- **Owner:** A8 Remaining Year 2
- **Expected files to change:** `content/year-2/corporate-finance-and-capital-markets.html` (hub), new lessons under `content/year-2/corporate-finance-and-capital-markets/`, `data/parts/module-y2-corporate-finance-and-capital-markets*.js`, `data/parts/assessments-y2-corporate-finance-and-capital-markets*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Econometrics 2 — `BUSI50009` · broadly-aligned-with-gaps

- **Coverage now:** dedicated 8, partial 2, mention/checklist 2, absent 0 of 12 official topics
- **Gaps to repair:** structural-var (mention only — no lesson, no identification, no IRF teaching), dynamic-causal-effects (mention only), multivariate-time-series (partial — VAR proper is one problem-set question; cointegration carries the topic), time-series-regressions-panel-data (partial — clustering is taught, panel estimators and the endogeneity strategy of LO2 are not)
- **Work type:** cross-link or honest label, assessment coverage
- **Owner:** A3 Econometrics 2 (multivariate/SVAR strand)
- **Expected files to change:** `content/year-2/econometrics-2.html` (hub), new lessons under `content/year-2/econometrics-2/`, `data/parts/module-y2-econometrics-2*.js`, `data/parts/assessments-y2-econometrics-2*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Machine Learning — `BUSI50003` · broadly-aligned-with-gaps

- **Coverage now:** dedicated 7, partial 2, mention/checklist 4, absent 0 of 13 official topics
- **Gaps to repair:** neural-networks, dimension-reduction-factor-analysis, matrix-completion, bandits-and-reinforcement-learning (all four mention-only); post-selection inference half of model-selection-and-inference; stochastic gradient descent half of the gradient-descent-methods topic. Note the shape of the gap: the four mention-only topics are exactly the unsupervised pillar (dimension reduction/factor analysis, matrix completion) and the reinforcement pillar (bandits/RL), plus neural networks — so official learning outcome 1 ('describe and compare the principal problem classes in supervised, unsupervised and reinforcement learning') is served only by three sentences in the hub's Key definitions block. docs/
- **Work type:** new lesson(s), cross-link or honest label, assessment coverage
- **Owner:** A8 Remaining Year 2
- **Expected files to change:** `content/year-2/machine-learning.html` (hub), new lessons under `content/year-2/machine-learning/`, `data/parts/module-y2-machine-learning*.js`, `data/parts/assessments-y2-machine-learning*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Macroeconomics 2 — `BUSI50008` · broadly-aligned-with-gaps

- **Coverage now:** dedicated 4, partial 4, mention/checklist 3, absent 0 of 11 official topics
- **Gaps to repair:** MENTION-LEVEL: macro-time-series-stylised-facts (no business-cycle content on the hub at all — one 1-mark PS sentence); fiscal-policy-debt-redistribution (no budget constraint, no debt dynamics, no taxation, no redistribution — 'redistribution' appears only in the checklist); inequality-and-macro-policy (no measurement, no r-vs-g — one 1-mark PS sub-part). THIN: the Ramsey model as a framework (only its Euler equation and a modified-golden-rule formula row); monetary policy (no hub exposition; Barro-Gordon lives entirely in the problem set); dynamic/multi-period intertemporal budget constraints in discrete time (asserted in a table note, never written); growth facts as empirical facts (an un
- **Work type:** new lesson(s), expanded sections, cross-link or honest label, assessment coverage
- **Owner:** A8 Remaining Year 2
- **Expected files to change:** `content/year-2/macroeconomics-2.html` (hub), new lessons under `content/year-2/macroeconomics-2/`, `data/parts/module-y2-macroeconomics-2*.js`, `data/parts/assessments-y2-macroeconomics-2*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Microeconomics 2 — `BUSI50001` · broadly-aligned-with-gaps

- **Coverage now:** dedicated 2, partial 6, mention/checklist 3, absent 0 of 11 official topics
- **Gaps to repair:** MISSING/CHECKLIST-LEVEL: competition-policy (no HHI, no merger analysis, no antitrust case — one leniency sentence only); moral-hazard-principal-agent (no model at all; 'principal-agent' appears only in the checklist line); micro-1-foundations-review (promised as 'a structured review' but never written). THIN: price discrimination inside monopoly-and-pricing-strategies (zero coverage); public goods inside public-goods-and-externalities (Samuelson condition asserted, never derived; no free-rider example, no Coase, no permits-vs-taxes); signalling and screening inside adverse-selection-signalling-screening (two sentences); general-equilibrium-and-welfare (no Edgeworth box, no welfare-theorem a
- **Work type:** new lesson(s), expanded sections, cross-link or honest label, assessment coverage
- **Owner:** A8 Remaining Year 2
- **Expected files to change:** `content/year-2/microeconomics-2.html` (hub), new lessons under `content/year-2/microeconomics-2/`, `data/parts/module-y2-microeconomics-2*.js`, `data/parts/assessments-y2-microeconomics-2*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Operations Research — `BUSI50005` · broadly-aligned-with-gaps

- **Coverage now:** dedicated 7, partial 2, mention/checklist 0, absent 0 of 9 official topics
- **Gaps to repair:** monte-carlo-simulation (no dedicated lesson despite being one of only four official learning outcomes — 'Design and run Monte Carlo simulations'); or-applications, specifically revenue management (assessment-only) and online-advertising auctions (named on the hub, taught nowhere).
- **Work type:** assessment coverage
- **Owner:** A8 Remaining Year 2
- **Expected files to change:** `content/year-2/operations-research.html` (hub), new lessons under `content/year-2/operations-research/`, `data/parts/module-y2-operations-research*.js`, `data/parts/assessments-y2-operations-research*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Advanced Machine Learning — `BUSI60011` · broadly-aligned-with-gaps

- **Coverage now:** dedicated 5, partial 6, mention/checklist 0, absent 0 of 11 official topics
- **Gaps to repair:** advanced-neural-architectures (no transformer/CNN/RNN content on the hub at all; only PS Q3), language-models, self-supervised-learning, fine-tuning-pretrained-models, algorithm-selection, economic-financial-applications (simulated data only). These are topics 3-6 plus 7 and 11 — i.e. the whole 'modern architectures' block that occupies 4 of Imperial's 11 topic slots and one of its six learning outcomes.
- **Work type:** expanded sections, assessment coverage
- **Owner:** A9 Remaining Year 3
- **Expected files to change:** `content/year-3/advanced-machine-learning.html` (hub), new lessons under `content/year-3/advanced-machine-learning/`, `data/parts/module-y3-advanced-machine-learning*.js`, `data/parts/assessments-y3-advanced-machine-learning*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Advanced Macroeconomics — `BUSI60019` · broadly-aligned-with-gaps

- **Coverage now:** dedicated 4, partial 7, mention/checklist 2, absent 0 of 13 official topics
- **Gaps to repair:** open-economy-extensions (mention-only; nothing beyond three navigational occurrences of the phrase), natural-experiments-in-macro (mention-only), general-equilibrium-macro, dynamic-programming-basics and financial-crisis-models (all assessment-only — no hub content), the 'systems' and 'differential' halves of difference-and-differential-equations (entirely absent), the 'time-series econometrics' half of time-series-identification (entirely absent), aggregation (absent), and long-run growth — LO 2 says 'Build and solve models of long-run growth' and neither Solow nor Ramsey appears anywhere ('Solow' and 'Ramsey' each return 0 hits).
- **Work type:** expanded sections, cross-link or honest label, assessment coverage
- **Owner:** A9 Remaining Year 3
- **Expected files to change:** `content/year-3/advanced-macroeconomics.html` (hub), new lessons under `content/year-3/advanced-macroeconomics/`, `data/parts/module-y3-advanced-macroeconomics*.js`, `data/parts/assessments-y3-advanced-macroeconomics*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Behavioural and Experimental Insights — `BUSI60047` · broadly-aligned-with-gaps

- **Coverage now:** dedicated 4, partial 5, mention/checklist 1, absent 0 of 10 official topics
- **Gaps to repair:** Thin: behavioural-decision-theory (no heuristics/biases, no EU-axiom violations), mental-accounting (PS-only), experimental-design (essay-level only, no power arithmetic), applications-economics-finance (no behavioural asset pricing), interpreting-experimental-evidence (no replication/multiple-testing). Weakest: reciprocity (mention only). Also absent though implied by the topic list: four-fold pattern assembled from w(p), nudges/choice architecture, and any marked mirror of the module's 30% individual project.
- **Work type:** expanded sections, cross-link or honest label, assessment coverage
- **Owner:** A9 Remaining Year 3
- **Expected files to change:** `content/year-3/behavioural-and-experimental-insights.html` (hub), new lessons under `content/year-3/behavioural-and-experimental-insights/`, `data/parts/module-y3-behavioural-and-experimental-insights*.js`, `data/parts/assessments-y3-behavioural-and-experimental-insights*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Economics and Finance of Climate Change — `BUSI60020` · broadly-aligned-with-gaps

- **Coverage now:** dedicated 4, partial 6, mention/checklist 2, absent 0 of 12 official topics
- **Gaps to repair:** Mention-only: carbon capture (including natural approaches — the official title's second half has no content at all) and introduction to climate finance. Thin: physical risk (2 marks, no framework) and, with it, adaptation — an official learning outcome with no teaching anywhere; green finance instruments (definitions + one 2-mark computation); ETS design; growth-emissions and climate-policy-and-trade both exist only inside the problem set. Also flagged: prices-versus-quantities under uncertainty is handled verbally, never with the Weitzman slopes.
- **Work type:** expanded sections, cross-link or honest label, assessment coverage
- **Owner:** A9 Remaining Year 3
- **Expected files to change:** `content/year-3/economics-and-finance-of-climate-change.html` (hub), new lessons under `content/year-3/economics-and-finance-of-climate-change/`, `data/parts/module-y3-economics-and-finance-of-climate-change*.js`, `data/parts/assessments-y3-economics-and-finance-of-climate-change*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Essential Skills 3 — `BUSI60003` · broadly-aligned-with-gaps

- **Coverage now:** dedicated 5, partial 2, mention/checklist 2, absent 0 of 9 official topics
- **Gaps to repair:** Mention-only: ai-ethics-and-sustainability (the sustainability half is entirely absent and it carries a full learning outcome) and data-integrity (one definition line). Thin: regulatory-compliance (one audit example; no DPIA, breach notification, enforcement or compliance-function view) and human-ai-interaction (automation bias only). Structural gap not tied to a topic slug: the module is assessed 70% individual report / 20% group presentation / 10% peer assessment, and the platform provides no marked report exemplar, no rubric, no presentation or peer-assessment practice, and no assessment item at all - unlike the other two modules in this batch, there is no problem set, essay or case study
- **Work type:** cross-link or honest label, assessment coverage
- **Owner:** A9 Remaining Year 3
- **Expected files to change:** `content/year-3/essential-skills-3.html` (hub), new lessons under `content/year-3/essential-skills-3/`, `data/parts/module-y3-essential-skills-3*.js`, `data/parts/assessments-y3-essential-skills-3*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Final Project: Questions and Methods — `BUSI60001` · broadly-aligned-with-gaps

- **Coverage now:** dedicated 4, partial 4, mention/checklist 1, absent 0 of 9 official topics
- **Gaps to repair:** presenting-a-research-plan (mention-only; 55% of the official mark); peer-feedback-and-teamwork (one paragraph + 1 PS mark; 10% of the mark); project-planning (definition-level, critical path never computed); quantitative-vs-qualitative-methods (one table row + 2 PS marks); literature-review (synthesis-writing taught well, but literature search, critical appraisal technique and any exemplar of the assessed 750-word artefact are absent). Also absent though implied by the module's own feasibility framing: research ethics and data-access approval, and pre-registration/pre-analysis plans as a formal object.
- **Work type:** expanded sections, cross-link or honest label, assessment coverage
- **Owner:** A9 Remaining Year 3
- **Expected files to change:** `content/year-3/final-project-questions-and-methods.html` (hub), new lessons under `content/year-3/final-project-questions-and-methods/`, `data/parts/module-y3-final-project-questions-and-methods*.js`, `data/parts/assessments-y3-final-project-questions-and-methods*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Financial Engineering and Stochastic Calculus — `BUSI60050` · broadly-aligned-with-gaps

- **Coverage now:** dedicated 5, partial 5, mention/checklist 2, absent 0 of 12 official topics
- **Gaps to repair:** PARTIAL (no teaching lesson; carried by hub prose + one problem-set question): optimal-portfolio-choice (only ps-y3-financial-engineering-and-stochastic-calculus Q1a-b, 5 marks, two-asset minimum-variance weights); capm (Q1c-d, 3 marks, plus the one-paragraph 'CAPM is the SDF with m affine in Rm' derivation in hub Core lesson 1); apt-and-factor-models (Q2, 8 marks, factor-portfolio replication arbitrage — the fullest treatment, but assessment-only, no instruction); volatility-and-entropy-bounds (Hansen-Jagannathan VOLATILITY bound is fully taught with worked example, HJ case study and Q3d; ENTROPY bounds are one clause, 'entropy bounds discipline higher moments of m, not only its variance');
- **Work type:** expanded sections, cross-link or honest label, assessment coverage
- **Owner:** A9 Remaining Year 3
- **Expected files to change:** `content/year-3/financial-engineering-and-stochastic-calculus.html` (hub), new lessons under `content/year-3/financial-engineering-and-stochastic-calculus/`, `data/parts/module-y3-financial-engineering-and-stochastic-calculus*.js`, `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Health Economics — `BUSI60007` · broadly-aligned-with-gaps

- **Coverage now:** dedicated 5, partial 5, mention/checklist 2, absent 0 of 12 official topics
- **Gaps to repair:** Hub-thin, PS-only: doctor-patient agency and supplier-induced demand, Grossman/determinants of demand and supply, pharmaceutical innovation and pricing. Genuinely thin everywhere: equity versus efficiency and competition/regulation of healthcare markets (~1 mark each, no model). Missing within otherwise strong topics: Rothschild-Stiglitz separating contracts (the natural sequel to the unravelling model), Arrow-Pratt risk premium, and cost-benefit/VSL valuation methods alongside cost-utility.
- **Work type:** expanded sections, cross-link or honest label, assessment coverage
- **Owner:** A9 Remaining Year 3
- **Expected files to change:** `content/year-3/health-economics.html` (hub), new lessons under `content/year-3/health-economics/`, `data/parts/module-y3-health-economics*.js`, `data/parts/assessments-y3-health-economics*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Industrial Organisation — `BUSI60004` · broadly-aligned-with-gaps

- **Coverage now:** dedicated 5, partial 4, mention/checklist 1, absent 0 of 10 official topics
- **Gaps to repair:** data-acquisition-methods (mention-only — the single sharpest gap, because Imperial's own module description says 'Practical data acquisition gets serious attention, from company records and surveys to web scraping, experiments and big-data techniques'), pricing-in-network-markets, vertical-contracting (assessment-only; the 'structural' dimension entirely absent), switching-and-search-costs (the estimation dimension entirely absent), sector-case-studies (synthetic markets only). Also thin on the hub though PS-assessed: Bertrand competition and collusion/cartel stability.
- **Work type:** expanded sections, cross-link or honest label, assessment coverage
- **Owner:** A9 Remaining Year 3
- **Expected files to change:** `content/year-3/industrial-organisation.html` (hub), new lessons under `content/year-3/industrial-organisation/`, `data/parts/module-y3-industrial-organisation*.js`, `data/parts/assessments-y3-industrial-organisation*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Investment and Portfolio Management — `BUSI60051` · broadly-aligned-with-gaps

- **Coverage now:** dedicated 8, partial 2, mention/checklist 4, absent 0 of 14 official topics
- **Gaps to repair:** MENTION-ONLY (four topics, all in the module's 'frontier'/practice half): esg-and-sustainable-investing — this is a named OFFICIAL LEARNING OUTCOME ('Situate investment decisions within sustainable-finance and ESG frameworks') and the platform has one key definition, one 'why this matters' bullet, and a single 1-mark problem-set part (Q2d, 'give one channel through which an ESG screen could lower expected return and one through which ESG information could raise it'); zero ESG occurrences across all five lesson pages and zero in the 55-item qbank. behavioural-finance (and prospect theory) — hub overview sentence, checklist entry, a Shiller resource pointer, and one 2-mark problem-set part com
- **Work type:** new lesson(s), cross-link or honest label, assessment coverage
- **Owner:** A9 Remaining Year 3
- **Expected files to change:** `content/year-3/investment-and-portfolio-management.html` (hub), new lessons under `content/year-3/investment-and-portfolio-management/`, `data/parts/module-y3-investment-and-portfolio-management*.js`, `data/parts/assessments-y3-investment-and-portfolio-management*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Mergers, Acquisitions and Private Equity — `BUSI60052` · broadly-aligned-with-gaps

- **Coverage now:** dedicated 4, partial 3, mention/checklist 3, absent 0 of 10 official topics
- **Gaps to repair:** Mention-only: pe-and-vc-in-the-economy, venture-capital-and-esg, screening-pe-investments. Thin: exit-strategies (one definition line + a 2-mark PS part), winners-and-losers-in-ma and economic-role-of-ma (problem set only, no teaching page). Missing content implied by official topics/LOs: PE fund economics as an asset class (GP/LP structure, 2-and-20, carried interest, hurdle, J-curve, fund life) - this is most of official LO3 'explain how private equity operates as an asset class'; comparable-company and precedent-transaction valuation and an FCF/WACC target valuation under official LO1's 'appropriate valuation methods' (plural); accretion/dilution EPS analysis (promised on the page, never 
- **Work type:** new lesson(s), cross-link or honest label, assessment coverage
- **Owner:** A9 Remaining Year 3
- **Expected files to change:** `content/year-3/mergers-acquisitions-and-private-equity.html` (hub), new lessons under `content/year-3/mergers-acquisitions-and-private-equity/`, `data/parts/module-y3-mergers-acquisitions-and-private-equity*.js`, `data/parts/assessments-y3-mergers-acquisitions-and-private-equity*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Text Mining in Economics and Finance — `BUSI60012` · broadly-aligned-with-gaps

- **Coverage now:** dedicated 6, partial 3, mention/checklist 1, absent 0 of 10 official topics
- **Gaps to repair:** word-embeddings (definition paragraph + one exam question only — and this is the destination of the module's own stated arc), unsupervised-topic-methods (definition paragraph + one exam question only), policy-regulatory-judicial-text (mention-only; 'judicial' appears solely as a checkbox label), critical-reading-text-mining (no checklist and no worked critique of a real study, despite the page promising a checklist). Cross-cutting: no real corpus is ever fetched, parsed or analysed — no scraping, no filings, no transcripts, no scikit-learn pipeline actually executed — against an explicit official learning outcome requiring code on real text data.
- **Work type:** cross-link or honest label, assessment coverage
- **Owner:** A9 Remaining Year 3
- **Expected files to change:** `content/year-3/text-mining-in-economics-and-finance.html` (hub), new lessons under `content/year-3/text-mining-in-economics-and-finance/`, `data/parts/module-y3-text-mining-in-economics-and-finance*.js`, `data/parts/assessments-y3-text-mining-in-economics-and-finance*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Mathematical Foundations — `BUSI40001` · strong-fidelity

- **Coverage now:** dedicated 10, partial 1, mention/checklist 0, absent 0 of 11 official topics
- **Gaps to repair:** Only convex-and-concave-functions is genuinely thin, and only on the concave/Jensen side. Secondary observation, not a gap in coverage but in placement: gradients-and-hessians and convex-and-concave-functions are the only two official topics with no lesson page of their own - they live in a hub mini-lesson while the other nine topics get 70-90KB dedicated lessons. The deeper multivariable/optimisation treatment sits in the foundation-companion (fc-multivariable, fc-optimisation), and the hub does link to both from its Prerequisites block.
- **Work type:** assessment coverage
- **Owner:** A7 Remaining Year 1
- **Expected files to change:** `content/year-1/mathematical-foundations.html` (hub), new lessons under `content/year-1/mathematical-foundations/`, `data/parts/module-y1-mathematical-foundations*.js`, `data/parts/assessments-y1-mathematical-foundations*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Databases and Cloud Computing — `BUSI50006` · strong-fidelity

- **Coverage now:** dedicated 8, partial 2, mention/checklist 0, absent 0 of 10 official topics
- **Gaps to repair:** THIN: storing-unstructured-data (the where-to-put-it decision is taught; the how-to-work-with-it is not — no JSON/document modelling, no text or blob handling, no file formats); cloud-storage-and-compute (object storage and the cost model only — no storage classes, no managed warehouses, no serverless, no regions/AZs). SECONDARY OMISSIONS inside otherwise well-covered topics: BCNF/4NF and formal functional-dependency closure (normal-forms); RIGHT/FULL OUTER joins, self-joins, subqueries/CTEs and window functions (joins); UPDATE/DELETE, indexing, EXPLAIN and transactions/isolation (sql-querying-and-loading); any hands-on NoSQL query syntax (nosql-databases). R connectivity is absent but expli
- **Work type:** assessment coverage
- **Owner:** A8 Remaining Year 2
- **Expected files to change:** `content/year-2/databases-and-cloud-computing.html` (hub), new lessons under `content/year-2/databases-and-cloud-computing/`, `data/parts/module-y2-databases-and-cloud-computing*.js`, `data/parts/assessments-y2-databases-and-cloud-computing*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

### Derivatives and Structured Products — `BUSI60048` · strong-fidelity

- **Coverage now:** dedicated 8, partial 1, mention/checklist 0, absent 0 of 9 official topics
- **Gaps to repair:** market-data-applications is the single weak topic. The module never touches real market data: the implied-volatility surface in lesson-03 is generated from a Merton jump-diffusion and the page says so honestly ('To show why without pretending to quote a live market, the prices below are generated by a different model... They are not market quotes; they are a controlled experiment'). What genuinely serves the topic is real but indirect — bid-ask/quote-noise discussion, vega collapse in the wings making wing implied vols 'close to meaningless' without their spread, surface-interpolation arbitrage constraints (total variance monotone in T), and a stress/scenario grid on the structured note in l
- **Work type:** assessment coverage
- **Owner:** A9 Remaining Year 3
- **Expected files to change:** `content/year-3/derivatives-and-structured-products.html` (hub), new lessons under `content/year-3/derivatives-and-structured-products/`, `data/parts/module-y3-derivatives-and-structured-products*.js`, `data/parts/assessments-y3-derivatives-and-structured-products*.js`
- **Verification:** independent re-derivation of every new number; blind re-solve of every new quiz question from the stem; coverage-validator pass; roster/link/KaTeX gates

---

## Agent ownership (non-overlapping file sets)

| Agent | Modules | Writes to |
|---|---|---|
| A1 | Econometrics 1 | `content/year-2/econometrics-1*`, `data/parts/module-y2-econometrics-1*`, `data/parts/assessments-y2-econometrics-1*` |
| A2 | Introduction to Data Science (R strand) | `content/year-1/introduction-to-data-science*`, `data/parts/*y1-introduction-to-data-science*` |
| A3 | Econometrics 2 | `content/year-2/econometrics-2*`, `data/parts/*y2-econometrics-2*` |
| A4 | Micro 1, Macro 1 | `content/year-1/microeconomics-1*`, `content/year-1/macroeconomics-1*`, matching data parts |
| A5 | Big Issues, Accounting | `content/year-1/big-issues*`, `content/year-1/accounting*`, matching data parts |
| A6 | Big Data for Growth & Development | `content/year-3/big-data*`, matching data parts |
| A7 | Remaining Year 1 | their own hubs and data parts |
| A8 | Remaining Year 2 | their own hubs and data parts |
| A9 | Remaining Year 3 | their own hubs and data parts |
| A10 | Coverage/progress data model | `data/coverage.js`, `js/*`, `tools/check_coverage.py` |
| A11 | Assessment integration | assessment parts only, after A1-A9 land |
| A12 | Independent subject verification | read-only |
| A13 | Runtime and browser verification | read-only |

**No two agents write the same file.** `data/generated.js` and
`data/assessments.js` are AUTO-GENERATED — no agent edits them; the orchestrator
runs `tools/build.py` centrally.

## Verification method

Independent read-only agents, never the author of the work they check. Every new
quiz question is solved from the stem before its stored answer is viewed. Every
correction maps to a defect ID. Stylistic preferences are rejected as defects.

## Final gates

build · check.py · check_rosters · check_duplicates · run_code_examples ·
browser tests · runtime validation · ID-preservation diff · SHA-256 integrity vs
`docs/pre-repair-hashes.txt` · link checks · quiz-schema · answer-key ·
mark-scheme · whole-corpus KaTeX render · desktop and mobile · crosswalk
consistency · **new coverage validator** · progress-migration checks · git status ·
remote state recorded (not zero, by owner's decision; nothing pushed).
