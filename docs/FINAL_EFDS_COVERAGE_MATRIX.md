# Final EFDS coverage matrix

**Generated 8 August 2026 from the repository's own data model** — data/coverage.js
(regenerated from docs/coverage-overrides.json + lesson officialTopics declarations by
tools/gen_coverage.py, validator clean over all 386 topics), data/curriculum-research.json
(officialProvenance blocks recorded from the 2025-26 programme specification, the Year 1
and Year 3 Programme Handbooks and the official CLCC pages), data/generated.js (registered
lessons) and data/assessments.js. Nothing in this matrix is keyword-matched or estimated:
every status is a curated, evidence-cited decision or a verified lesson declaration, and
the whole map passed the final consistency check (docs/FIDELITY_REPAIR_FIX_LOG.md FR-FC-1).

## Global totals (35 Imperial-linked modules, 386 recorded topics)

| Status | Topics |
|---|---|
| Substantively taught | 282 |
| Partially taught | 42 |
| Cross-module (taught substantively elsewhere on the platform, mapping verified) | 4 |
| Uncovered — curated honest gaps | 8 |
| Uncertain — official evidence insufficient at topic level | 48 |
| Enrichment — editorial rows, excluded from official coverage | 2 |

## Grading scheme and rules

A — strong self-study substitute · B — broadly faithful with minor limitations ·
C — strong preparation but not replacement · D — material fidelity gaps remain ·
U — insufficient public evidence.

Mechanical basis (stated so the grades are reproducible): score =
(substantive + cross-module + 0.5 × partial) / (topics excluding uncertain and
enrichment). A requires score ≥ 0.95 with zero uncovered topics; B ≥ 0.80; C ≥ 0.55;
D below that; U when a majority of a module's topics are evidence-uncertain.
Enrichment rows are editorial and neither inflate nor deflate official coverage;
cross-module mappings count in full because each was verified to point at real
substantive teaching. No grade was adjusted upward from the mechanical result.

**Grade distribution: A 19 · B 8 · C 3 · D 0 · U 5.**

Two honesty notes that apply throughout:

1. **U is an evidence grade, not a quality grade.** The five U modules (Essential
   Skills 2 and 3, both Final Project modules, I-Explore) carry substantive, verified
   platform teaching — but Imperial publishes no Module Content list for them (several
   publish a single sentence or nothing), so no topic-level fidelity claim can be
   supported either way. Their hubs say this on-page, with the published fragments
   quoted verbatim and the recorded uncertainties displayed.
2. **The three C modules are C because of recorded, disclosed gaps** — Advanced ML's
   conceptual-depth block (architectures/LLMs/self-supervised at survey level), FE's
   intertemporal-CAPM and entropy-bounds half and cross-section treatment, IPM's
   ESG/behavioural/liquidity/arbitrage rows — each labelled on the hub and in the
   coverage map, none silently tickable.

Assessment coverage: the count shown per module is timed, module-tagged assessments in
data/assessments.js only. Every module additionally carries embedded quizzes (804+
questions platform-wide, all answer keys blind-verified across Stage B and the repair
campaign), practice-with-solutions in every substantively-taught repaired topic, and the
platform-wide problem-set library (79 sets).

Cohort/source uncertainty: all statuses are measured against the 2025-26 publications
(the last year with a published specification at the time of writing; re-checked 6 August
2026 — still no 2026-27 specification). Cohort-dependent uncertainties (2027-entry ES3
replacement, I-Explore credit-size and mark-counting conflicts, Big Data term placement)
are recorded in data/uncertainties.js and surfaced on the affected hubs. The platform
deliberately retains the 2024-entry framing by the owner's recorded decision.

---

## BUSI40001 — Mathematical Foundations
- **Final fidelity grade: A**
- Official source: Imperial College London — BSc Economics, Finance and Data Science, Year 1 Programme Handbook 2025-26 · academic year 2025-26 · retrieved 2026-08-06
- Handbook location: S3 p.30
- Recorded topics: 11 — substantively taught 10 · partially taught 1
  - Substantively taught: eigenvalues-and-eigenvectors, foundations-of-probability, gradients-and-hessians, linear-independence-and-subspaces, matrix-rank, modelling-economics-and-finance-problems, number-systems-and-the-reals, sequences-series-and-convergence, set-theory-and-logic, taylors-theorem
  - Partially taught: convex-and-concave-functions
- Hub: content/year-1/mathematical-foundations.html
- Dedicated lessons (6): content/year-1/mathematical-foundations/lesson-01-logic-sets-proof.html, content/year-1/mathematical-foundations/lesson-02-number-systems-reals.html, content/year-1/mathematical-foundations/lesson-03-sequences-series-taylor.html, content/year-1/mathematical-foundations/lesson-04-matrices-elimination-rank.html, content/year-1/mathematical-foundations/lesson-05-eigenvalues-quadratic-forms.html, content/year-1/mathematical-foundations/lesson-06-probability-modelling.html
- Module-tagged timed assessments in data/assessments.js: 3 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)

## BUSI40002 — Probability and Statistics
- **Final fidelity grade: A**
- Official source: Imperial College London — BSc Economics, Finance and Data Science, Year 1 Programme Handbook 2025-26 · academic year 2025-26 · retrieved 2026-08-06
- Handbook location: S3 p.31
- Recorded topics: 10 — substantively taught 7 · partially taught 1 · cross-module 2
  - Substantively taught: central-limit-theorem, correlation-analysis, maximum-likelihood-estimation, point-estimation, probability-distributions, sampling-and-sampling-distributions, simple-linear-regression
  - Partially taught: principles-of-statistical-inference
  - Cross-module: confidence-intervals, hypothesis-testing
- Hub: content/year-1/probability-and-statistics.html
- Dedicated lessons (6): content/year-1/probability-and-statistics/lesson-01-random-variables-discrete.html, content/year-1/probability-and-statistics/lesson-02-continuous-distributions-normal.html, content/year-1/probability-and-statistics/lesson-03-joint-conditional-total-expectation.html, content/year-1/probability-and-statistics/lesson-04-sampling-lln-clt.html, content/year-1/probability-and-statistics/lesson-05-estimation-mle.html, content/year-1/probability-and-statistics/lesson-06-correlation-to-regression.html
- Module-tagged timed assessments in data/assessments.js: 3 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
- Topics touched by the August 2026 repair campaign: 2

## BUSI40003 — Introduction to Data Science
- **Final fidelity grade: B**
- Official source: Imperial College London — BSc Economics, Finance and Data Science, Year 1 Programme Handbook 2025-26 · academic year 2025-26 · retrieved 2026-08-06
- Handbook location: S3 p.32
- Recorded topics: 11 — substantively taught 8 · partially taught 2 · uncovered 1
  - Substantively taught: data-storytelling, data-visualisation, data-wrangling-with-tidyverse, exploratory-data-analysis, programming-style-and-technique, r-programming-fundamentals, reading-and-preprocessing-data, rstudio-environment
  - Partially taught: reproducible-reporting-markdown, version-control-git-github
  - Uncovered (honest gaps): statistical-procedures-in-r
- Hub: content/year-1/introduction-to-data-science.html
- Dedicated lessons (5): content/year-1/introduction-to-data-science/lesson-01-r-rstudio-and-vectors.html, content/year-1/introduction-to-data-science/lesson-02-matrices-lists-and-data-frames.html, content/year-1/introduction-to-data-science/lesson-03-control-flow-functions-and-debugging.html, content/year-1/introduction-to-data-science/lesson-04-importing-cleaning-and-reshaping.html, content/year-1/introduction-to-data-science/lesson-05-exploratory-analysis-and-visualisation.html
- Module-tagged timed assessments in data/assessments.js: 1 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
- Topics touched by the August 2026 repair campaign: 1

## BUSI40004 — Big Issues in Economics and Finance
- **Final fidelity grade: B**
- Official source: Imperial College London — BSc Economics, Finance and Data Science, Year 1 Programme Handbook 2025-26 · academic year 2025-26 · retrieved 2026-08-06
- Handbook location: S3 p.33
- Recorded topics: 11 — substantively taught 7 · partially taught 4
  - Substantively taught: brexit-economic-effects, covid-19-economic-consequences, economics-of-climate-change, economics-of-migration, financial-crises, global-inequality, quantifying-economic-outcomes
  - Partially taught: critical-appraisal-of-evidence, economic-reasoning-for-policy, empirical-validation-of-hypotheses, formulating-competing-hypotheses
- Hub: content/year-1/big-issues-in-economics-and-finance.html
- Module-tagged timed assessments in data/assessments.js: 1 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
- Topics touched by the August 2026 repair campaign: 3

## BUSI40005 — Accounting
- **Final fidelity grade: A**
- Official source: Imperial College London — BSc Economics, Finance and Data Science, Year 1 Programme Handbook 2025-26 · academic year 2025-26 · retrieved 2026-08-06
- Handbook location: S3 p.35
- Recorded topics: 11 — substantively taught 11
  - Substantively taught: annual-report-analysis, bad-debts-and-write-downs, budgets-and-financial-planning, constructing-the-balance-sheet, constructing-the-income-statement, cost-volume-profit-analysis, depreciation-accruals-prepayments, discounted-cash-flow-decisions, double-entry-bookkeeping, ratio-analysis, statement-of-cash-flows
- Hub: content/year-1/accounting.html
- Dedicated lessons (6): content/year-1/accounting/lesson-01-double-entry-t-accounts-trial-balance.html, content/year-1/accounting/lesson-02-adjusting-entries-inventory-and-write-downs.html, content/year-1/accounting/lesson-03-trial-balance-to-three-statements.html, content/year-1/accounting/lesson-04-ratio-analysis-and-the-annual-report.html, content/year-1/accounting/lesson-05-cost-volume-profit-and-budgeting.html, content/year-1/accounting/lesson-06-investment-appraisal-npv-irr-payback.html
- Module-tagged timed assessments in data/assessments.js: 1 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
- Topics touched by the August 2026 repair campaign: 1

## BUSI40006 — Microeconomics 1
- **Final fidelity grade: A**
- Official source: Imperial College London — BSc Economics, Finance and Data Science, Year 1 Programme Handbook 2025-26 · academic year 2025-26 · retrieved 2026-08-06
- Handbook location: S3 p.36
- Recorded topics: 11 — substantively taught 10 · partially taught 1
  - Substantively taught: competitive-markets, constrained-optimisation, evaluating-policy-effects, government-intervention, labour-supply-decisions, market-success-and-failure, model-critique, pricing-and-market-power, strategic-interaction, the-firm-and-its-customers
  - Partially taught: rules-of-the-game
- Hub: content/year-1/microeconomics-1.html
- Dedicated lessons (5): content/year-1/microeconomics-1/lesson-01-lagrange-corner-solutions-elasticity.html, content/year-1/microeconomics-1/lesson-02-labour-supply-and-taxes.html, content/year-1/microeconomics-1/lesson-03-firm-costs-and-competitive-supply.html, content/year-1/microeconomics-1/lesson-04-competitive-equilibrium-and-policy.html, content/year-1/microeconomics-1/lesson-05-market-failure.html
- Module-tagged timed assessments in data/assessments.js: 1 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)

## BUSI40007 — Macroeconomics 1
- **Final fidelity grade: B**
- Official source: Imperial College London — BSc Economics, Finance and Data Science, Year 1 Programme Handbook 2025-26 · academic year 2025-26 · retrieved 2026-08-06
- Handbook location: S3 p.37
- Recorded topics: 14 — substantively taught 12 · partially taught 1 · uncovered 1
  - Substantively taught: aggregate-macro-variables, as-ad-model, consumption-and-savings, cross-country-income-differences, expectations-and-risk, goods-and-financial-markets, is-lm-model, labour-markets-and-unemployment, money-growth-and-interest-rates, national-accounts, phillips-curve-and-inflation, solow-growth-model
  - Partially taught: monetary-and-fiscal-policy
  - Uncovered (honest gaps): recessions-and-crises
- Hub: content/year-1/macroeconomics-1.html
- Dedicated lessons (3): content/year-1/macroeconomics-1/lesson-01-national-accounts-measurement.html, content/year-1/macroeconomics-1/lesson-02-labour-markets-as-ad.html, content/year-1/macroeconomics-1/lesson-03-money-interest-rates-financial-markets.html
- Module-tagged timed assessments in data/assessments.js: 1 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
- Topics touched by the August 2026 repair campaign: 8

## BUSI40008 — Data Structures and Algorithms
- **Final fidelity grade: A**
- Official source: Imperial College London — BSc Economics, Finance and Data Science, Year 1 Programme Handbook 2025-26 · academic year 2025-26 · retrieved 2026-08-06
- Handbook location: S3 pp.39-40
- Recorded topics: 13 — substantively taught 10 · partially taught 1 · cross-module 2
  - Substantively taught: arrays-and-lists, collections-files-exceptions, computational-complexity, computational-thinking, debugging-and-good-practice, object-oriented-programming, python-standard-library, search-algorithms, shortest-path-problems, sorting-algorithms
  - Partially taught: graphs-and-networks
  - Cross-module: numpy-pandas-matplotlib, python-core-programming
- Hub: content/year-1/data-structures-and-algorithms.html
- Dedicated lessons (2): content/year-1/data-structures-and-algorithms/lesson-01-complexity-big-o.html, content/year-1/data-structures-and-algorithms/lesson-02-python-files-exceptions-classes-stdlib.html
- Module-tagged timed assessments in data/assessments.js: 1 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
- Topics touched by the August 2026 repair campaign: 8

## BUSI40012 — Essential Skills 1: Self-awareness and Effective Collaboration
- **Final fidelity grade: B**
- Official source: Imperial College London — BSc Economics, Finance and Data Science, Year 1 Programme Handbook 2025-26 · academic year 2025-26 · retrieved 2026-08-06
- Handbook location: S3 p.41
- Recorded topics: 10 — substantively taught 6 · partially taught 4
  - Substantively taught: developing-empathy, giving-and-inviting-feedback, managing-challenging-conversations, self-awareness-and-performance, social-identity-theory, values-and-decision-making
  - Partially taught: emotional-regulation-at-work, networking-and-relationships, personality-and-working-style, reflective-practice
- Hub: content/year-1/essential-skills-1.html
- Module-tagged timed assessments in data/assessments.js: 0 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
- Topics touched by the August 2026 repair campaign: 3

## BUSI50001 — Microeconomics 2
- **Final fidelity grade: A**
- Official source: Imperial Year 2 Programme Handbook 2025-26 (source #16) + programme specification 2025-26 · academic year 2025-26 · retrieved 2026-08-07
- Handbook location: Year 2 Programme Handbook 2025-26 (source #16), p.31
- Recorded topics: 11 — substantively taught 11
  - Substantively taught: adverse-selection-signalling-screening, auctions, competition-policy, demand-estimation, general-equilibrium-and-welfare, micro-1-foundations-review, monopoly-and-pricing-strategies, moral-hazard-principal-agent, oligopoly-models, public-goods-and-externalities, repeated-games-and-collusion
- Hub: content/year-2/microeconomics-2.html
- Module-tagged timed assessments in data/assessments.js: 1 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
- Topics touched by the August 2026 repair campaign: 11

## BUSI50002 — Econometrics 1
- **Final fidelity grade: A**
- Official source: Imperial Year 2 Programme Handbook 2025-26 (source #16) + programme specification 2025-26 · academic year 2025-26 · retrieved 2026-08-07
- Handbook location: Year 2 Programme Handbook 2025-26 (source #16), p.32
- Recorded topics: 10 — substantively taught 10
  - Substantively taught: causality-and-selection-bias, difference-in-differences, discrete-choice-models, instrumental-variables, matching-methods, natural-experiments, ols-regression, panel-data-fixed-effects, randomised-experiments, regression-discontinuity
- Hub: content/year-2/econometrics-1.html
- Dedicated lessons (16): content/year-2/econometrics-1/lesson-01-regression-question.html, content/year-2/econometrics-1/lesson-02-simple-ols.html, content/year-2/econometrics-1/lesson-03-multiple-regression-ovb.html, content/year-2/econometrics-1/lesson-04-inference.html, content/year-2/econometrics-1/lesson-05-functional-form.html, content/year-2/econometrics-1/lesson-06-heteroskedasticity.html, content/year-2/econometrics-1/lesson-07-python-implementation.html, content/year-2/econometrics-1/lesson-08-causality-preview.html, content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-out.html, content/year-2/econometrics-1/lesson-10-potential-outcomes-experiments.html, content/year-2/econometrics-1/lesson-11-natural-experiments-did.html, content/year-2/econometrics-1/lesson-12-instrumental-variables-2sls.html, content/year-2/econometrics-1/lesson-13-matching-propensity-scores.html, content/year-2/econometrics-1/lesson-14-regression-discontinuity.html, content/year-2/econometrics-1/lesson-15-panel-data-fixed-effects.html, content/year-2/econometrics-1/lesson-16-discrete-choice-mle.html
- Module-tagged timed assessments in data/assessments.js: 5 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)

## BUSI50003 — Machine Learning
- **Final fidelity grade: A**
- Official source: Imperial Year 2 Programme Handbook 2025-26 (source #16) + programme specification 2025-26 · academic year 2025-26 · retrieved 2026-08-07
- Handbook location: Year 2 Programme Handbook 2025-26 (source #16), p.33
- Recorded topics: 13 — substantively taught 13
  - Substantively taught: bandits-and-reinforcement-learning, bias-variance-trade-off, cross-validation, curse-of-dimensionality, dimension-reduction-factor-analysis, gradient-descent-methods, k-nearest-neighbours, matrix-completion, ml-for-economic-analysis, model-selection-and-inference, neural-networks, penalised-regression, trees-and-random-forests
- Hub: content/year-2/machine-learning.html
- Dedicated lessons (5): content/year-2/machine-learning/lesson-01-learning-problem-bias-variance.html, content/year-2/machine-learning/lesson-02-penalised-regression-cv.html, content/year-2/machine-learning/lesson-03-classification-metrics.html, content/year-2/machine-learning/lesson-04-trees-forests-boosting.html, content/year-2/machine-learning/lesson-05-ml-for-economic-analysis.html
- Module-tagged timed assessments in data/assessments.js: 3 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
- Topics touched by the August 2026 repair campaign: 12

## BUSI50004 — Corporate Finance and Capital Markets
- **Final fidelity grade: A**
- Official source: Imperial Year 2 Programme Handbook 2025-26 (source #16) + programme specification 2025-26 · academic year 2025-26 · retrieved 2026-08-07
- Handbook location: Year 2 Programme Handbook 2025-26 (source #16), pp.34-35
- Recorded topics: 13 — substantively taught 13
  - Substantively taught: capital-structure, capm-and-extensions, company-valuation, financial-markets-and-instruments, free-cash-flow-valuation, investment-under-risk, market-efficiency, mean-variance-portfolio-choice, objective-of-the-corporation, payout-policy, simple-valuation-models, time-value-of-money, wacc
- Hub: content/year-2/corporate-finance-and-capital-markets.html
- Dedicated lessons (10): content/year-2/corporate-finance/lesson-01-time-value-of-money.html, content/year-2/corporate-finance/lesson-02-annuities-npv-irr.html, content/year-2/corporate-finance/lesson-03-bonds-duration.html, content/year-2/corporate-finance/lesson-04-risk-and-return.html, content/year-2/corporate-finance/lesson-05-portfolio-theory.html, content/year-2/corporate-finance/lesson-06-capm-beta.html, content/year-2/corporate-finance/lesson-07-market-efficiency-factors.html, content/year-2/corporate-finance/lesson-08-python-portfolio-analytics.html, content/year-2/corporate-finance/lesson-09-payout-capital-structure.html, content/year-2/corporate-finance/lesson-10-free-cash-flow-company-valuation.html
- Module-tagged timed assessments in data/assessments.js: 5 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
- Topics touched by the August 2026 repair campaign: 13

## BUSI50005 — Operations Research
- **Final fidelity grade: A**
- Official source: Imperial Year 2 Programme Handbook 2025-26 (source #16) + programme specification 2025-26 · academic year 2025-26 · retrieved 2026-08-07
- Handbook location: Year 2 Programme Handbook 2025-26 (source #16), p.37
- Recorded topics: 9 — substantively taught 8 · enrichment 1
  - Substantively taught: branch-and-bound, dynamic-programming-bellman, formulating-linear-programs, integer-programming, lagrange-multipliers, monte-carlo-simulation, sequential-decision-making, simplex-algorithm
  - Enrichment (editorial): or-applications
- Hub: content/year-2/operations-research.html
- Dedicated lessons (5): content/year-2/operations-research/lesson-01-formulating-linear-programs.html, content/year-2/operations-research/lesson-02-simplex-and-duality.html, content/year-2/operations-research/lesson-03-integer-programming.html, content/year-2/operations-research/lesson-04-lagrange-kkt.html, content/year-2/operations-research/lesson-05-dynamic-programming-bellman.html
- Module-tagged timed assessments in data/assessments.js: 3 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
- Topics touched by the August 2026 repair campaign: 8

## BUSI50006 — Databases and Cloud Computing
- **Final fidelity grade: A**
- Official source: Imperial Year 2 Programme Handbook 2025-26 (source #16) + programme specification 2025-26 · academic year 2025-26 · retrieved 2026-08-07
- Handbook location: Year 2 Programme Handbook 2025-26 (source #16), p.38
- Recorded topics: 10 — substantively taught 10
  - Substantively taught: cloud-computing-concepts, cloud-storage-and-compute, joins, normal-forms, nosql-databases, primary-and-foreign-keys, relational-data-model, sql-from-r-and-python, sql-querying-and-loading, storing-unstructured-data
- Hub: content/year-2/databases-and-cloud-computing.html
- Module-tagged timed assessments in data/assessments.js: 1 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
- Topics touched by the August 2026 repair campaign: 2

## BUSI50007 — Essential Skills 2: Emotional Intelligence in the Workplace
- **Final fidelity grade: U** (grade reflects evidence, not teaching quality — see preamble)
- Official source: Imperial Year 2 Programme Handbook 2025-26 (source #16) + programme specification 2025-26 · academic year 2025-26 · retrieved 2026-08-07
- Handbook location: Year 2 Programme Handbook 2025-26 (source #16), p.39 (term evidence also pp.19, 20, 36)
- Recorded topics: 12 — uncertain 12
  - Uncertain (official evidence): building-self-awareness, ei-and-leadership, empathy-in-professional-settings, giving-and-receiving-feedback, handling-challenging-conversations, networking-skills, reading-others-emotions, reflective-practice-journaling, self-management-and-regulation, stakeholder-relationships, what-is-emotional-intelligence, workplace-conflict-resolution
- Hub: content/year-2/essential-skills-2.html
- Module-tagged timed assessments in data/assessments.js: 0 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)

## BUSI50008 — Macroeconomics 2
- **Final fidelity grade: A**
- Official source: Imperial Year 2 Programme Handbook 2025-26 (source #16) + programme specification 2025-26 · academic year 2025-26 · retrieved 2026-08-07
- Handbook location: Year 2 Programme Handbook 2025-26 (source #16), p.40
- Recorded topics: 11 — substantively taught 11
  - Substantively taught: euler-equations-ramsey-model, fiscal-policy-debt-redistribution, growth-facts, inequality-and-macro-policy, intertemporal-budget-constraints, macro-time-series-stylised-facts, monetary-policy-rules-vs-discretion, ricardian-equivalence, solow-model-exogenous-savings, tfp-and-solow-residual, two-period-consumption-savings
- Hub: content/year-2/macroeconomics-2.html
- Module-tagged timed assessments in data/assessments.js: 1 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
- Topics touched by the August 2026 repair campaign: 7

## BUSI50009 — Econometrics 2
- **Final fidelity grade: A**
- Official source: Imperial Year 2 Programme Handbook 2025-26 (source #16) + programme specification 2025-26 · academic year 2025-26 · retrieved 2026-08-07
- Handbook location: Year 2 Programme Handbook 2025-26 (source #16), p.42
- Recorded topics: 12 — substantively taught 12
  - Substantively taught: asymptotic-inference-time-series, dynamic-causal-effects, ergodicity, forecasting-out-of-sample, intro-time-series-arma, model-selection-estimation, multivariate-time-series, non-stationarity, specifying-arma-arima, structural-var, temporal-dependence-stationarity, time-series-regressions-panel-data
- Hub: content/year-2/econometrics-2.html
- Dedicated lessons (8): content/year-2/econometrics-2/lesson-01-time-series-foundations.html, content/year-2/econometrics-2/lesson-02-ar-ma-arma-box-jenkins.html, content/year-2/econometrics-2/lesson-03-inference-under-dependence.html, content/year-2/econometrics-2/lesson-04-unit-roots-spurious-cointegration.html, content/year-2/econometrics-2/lesson-05-forecasting-evaluation.html, content/year-2/econometrics-2/lesson-06-multivariate-time-series-var.html, content/year-2/econometrics-2/lesson-07-structural-var-identification-irf.html, content/year-2/econometrics-2/lesson-08-dynamic-causal-effects-distributed-lags.html
- Module-tagged timed assessments in data/assessments.js: 3 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
- Topics touched by the August 2026 repair campaign: 2

## BUSI60001 — Final Project: Questions and Methods
- **Final fidelity grade: U** (grade reflects evidence, not teaching quality — see preamble)
- Official source: Imperial Year 3 Programme Handbook 2025-26 v2 (55pp, MD5 58308eeb…) + programme specification 2025-26 · academic year 2025-26 · retrieved 2026-08-07
- Handbook location: Year 3 Programme Handbook 2025-26 v2: module outline p31; structure table p18; staff table p14; skills mapping p9; year planner p19. Programme Specification 2025-26 p9 (verbatim row: BUSI60001 Final Project: Questions and Methods Compulsory AU 5). No public module-descriptor page exists.
- Recorded topics: 9 — uncertain 9
  - Uncertain (official evidence): empirical-research-design, formulating-research-questions, literature-review, matching-methods-to-questions, peer-feedback-and-teamwork, presenting-a-research-plan, project-planning, quantitative-vs-qualitative-methods, writing-a-research-proposal
- Hub: content/year-3/final-project-questions-and-methods.html
- Module-tagged timed assessments in data/assessments.js: 1 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)

## BUSI60002 — Final Project: Report
- **Final fidelity grade: U** (grade reflects evidence, not teaching quality — see preamble)
- Official source: Imperial Year 3 Programme Handbook 2025-26 v2 (55pp, MD5 58308eeb…) + programme specification 2025-26 · academic year 2025-26 · retrieved 2026-08-07
- Handbook location: Year 3 Programme Handbook 2025-26 v2: module outline p42 (incl. the Module Content statement); structure table p18; staff table p15; skills mapping p9 (all six columns); year planner p19; pp23-25 submission/plagiarism/late rules; p28 prize. Spec 2025-26 p9 (verbatim row: BUSI60002 Final Project: Report Compulsory SP&SU 7.5).
- Recorded topics: 9 — uncertain 9
  - Uncertain (official evidence): applying-methods-to-live-questions, combining-theory-and-evidence, data-cleaning-and-wrangling, data-sourcing-and-collection, interpreting-and-synthesising-results, limitations-and-robustness, presenting-findings, professional-report-writing, team-based-research
- Hub: content/year-3/final-project-report.html
- Module-tagged timed assessments in data/assessments.js: 0 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)

## BUSI60003 — Essential Skills 3
- **Final fidelity grade: U** (grade reflects evidence, not teaching quality — see preamble)
- Official source: Imperial Year 3 Programme Handbook 2025-26 v2 (55pp, MD5 58308eeb…) + programme specification 2025-26 · academic year 2025-26 · retrieved 2026-08-07
- Handbook location: Year 3 Programme Handbook 2025-26 v2: module outline p32 (no Module Content heading); structure table p18; staff table p14 (leader Esma Koca); skills mapping p9 (Data analysis blank). Spec 2025-26 p9 (verbatim row: BUSI60003 Essential Skills 3 Compulsory AU 5).
- Recorded topics: 9 — uncertain 9
  - Uncertain (official evidence): ai-ethics-and-sustainability, bias-in-decisions, data-ethics, data-integrity, data-privacy-law, ethical-dilemmas-in-decisions, human-ai-interaction, regulatory-compliance, stakeholder-analysis
- Hub: content/year-3/essential-skills-3.html
- Module-tagged timed assessments in data/assessments.js: 0 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)

## BUSI60004 — Industrial Organisation
- **Final fidelity grade: A**
- Official source: Imperial Year 3 Programme Handbook 2025-26 v2 (55pp, MD5 58308eeb…) + programme specification 2025-26 · academic year 2025-26 · retrieved 2026-08-07
- Handbook location: Y3 Handbook 2025-26 v2 p43; staff p15; skills p9; structure p18 (+spec p9)
- Recorded topics: 10 — substantively taught 9 · partially taught 1
  - Substantively taught: antitrust-policy-and-investigations, data-acquisition-methods, dynamic-incentives-entry-barriers, estimating-elasticities, game-theoretic-firm-interaction, market-power-and-welfare, pricing-in-network-markets, switching-and-search-costs, vertical-contracting
  - Partially taught: sector-case-studies
- Hub: content/year-3/industrial-organisation.html
- Module-tagged timed assessments in data/assessments.js: 1 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
- Topics touched by the August 2026 repair campaign: 4

## BUSI60007 — Health Economics
- **Final fidelity grade: A**
- Official source: Imperial Year 3 Programme Handbook 2025-26 v2 (55pp, MD5 58308eeb…) + programme specification 2025-26 · academic year 2025-26 · retrieved 2026-08-07
- Handbook location: Y3 Handbook 2025-26 v2 p33; staff p14; skills p9; structure p18 (+spec p9)
- Recorded topics: 12 — substantively taught 11 · partially taught 1
  - Substantively taught: adverse-selection-in-health, competition-and-regulation-healthcare, doctor-patient-agency, empirical-health-policy-evaluation, equity-vs-efficiency, health-technology-assessment, healthcare-demand-and-supply, healthcare-market-failure, moral-hazard-in-insurance, risk-and-uncertainty-in-insurance, valuing-costs-and-benefits
  - Partially taught: pharmaceutical-innovation-pricing
- Hub: content/year-3/health-economics.html
- Module-tagged timed assessments in data/assessments.js: 1 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
- Topics touched by the August 2026 repair campaign: 6

## BUSI60011 — Advanced Machine Learning
- **Final fidelity grade: C**
- Official source: Imperial Year 3 Programme Handbook 2025-26 v2 (55pp, MD5 58308eeb…) + programme specification 2025-26 · academic year 2025-26 · retrieved 2026-08-07
- Handbook location: Year 3 Programme Handbook 2025-26 v2, p44 (module outline, Spring outlines); staff p15 (Module Leader Jonas Lieber, Tutorial Lead tbc); structure row Handbook p18 and Spec 2025-26 p9; skills mapping p9 (starred on all six skills — one of only three Year 3 modules with a full row).
- Recorded topics: 11 — substantively taught 5 · partially taught 6
  - Substantively taught: hyperparameter-tuning, ml-for-causal-inference, multi-armed-bandits, prediction-vs-causal-evaluation, reinforcement-learning
  - Partially taught: advanced-neural-architectures, algorithm-selection, economic-financial-applications, fine-tuning-pretrained-models, language-models, self-supervised-learning
- Hub: content/year-3/advanced-machine-learning.html
- Module-tagged timed assessments in data/assessments.js: 1 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)

## BUSI60012 — Text Mining in Economics and Finance
- **Final fidelity grade: A**
- Official source: Imperial Year 3 Programme Handbook 2025-26 v2 (55pp, MD5 58308eeb…) + programme specification 2025-26 · academic year 2025-26 · retrieved 2026-08-07
- Handbook location: Y3 Handbook 2025-26 pp34-35 (leader/tutorial-lead p14); spec p9; teaching year 2025-26
- Recorded topics: 10 — substantively taught 9 · partially taught 1
  - Substantively taught: central-bank-communication, critical-reading-text-mining, dictionary-based-measures, modelling-approach-trade-offs, supervised-learning-for-text, text-as-data, unsupervised-topic-methods, word-counts-document-term-matrices, word-embeddings
  - Partially taught: policy-regulatory-judicial-text
- Hub: content/year-3/text-mining-in-economics-and-finance.html
- Module-tagged timed assessments in data/assessments.js: 1 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
- Topics touched by the August 2026 repair campaign: 4

## BUSI60019 — Advanced Macroeconomics
- **Final fidelity grade: B**
- Official source: Imperial Year 3 Programme Handbook 2025-26 v2 (55pp, MD5 58308eeb…) + programme specification 2025-26 · academic year 2025-26 · retrieved 2026-08-07
- Handbook location: Y3 Handbook 2025-26 v2 pp45-46; staff p15; skills p9; structure p18 (+spec p9)
- Recorded topics: 13 — substantively taught 11 · partially taught 2
  - Substantively taught: difference-and-differential-equations, dynamic-optimisation, financial-crisis-models, fiscal-policy-ricardian-equivalence, general-equilibrium-macro, microfoundations-and-aggregation, natural-experiments-in-macro, open-economy-extensions, supply-and-monetary-shocks, taylor-rules, time-series-identification
  - Partially taught: dynamic-programming-basics, historical-crisis-case-studies
- Hub: content/year-3/advanced-macroeconomics.html
- Dedicated lessons (1): content/year-3/advanced-macroeconomics/lesson-01-growth-and-dynamic-systems.html
- Module-tagged timed assessments in data/assessments.js: 1 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
- Topics touched by the August 2026 repair campaign: 8

## BUSI60020 — Economics and Finance of Climate Change
- **Final fidelity grade: B**
- Official source: Imperial Year 3 Programme Handbook 2025-26 v2 (55pp, MD5 58308eeb…) + programme specification 2025-26 · academic year 2025-26 · retrieved 2026-08-07
- Handbook location: Y3 Handbook 2025-26 p47 (leader p15); spec p9 structure row; teaching year 2025-26
- Recorded topics: 12 — substantively taught 10 · partially taught 2
  - Substantively taught: carbon-capture, climate-policy-and-trade, climate-sensitive-valuation, economics-of-mitigation, green-finance-instruments, growth-technology-emissions, integrated-assessment-models, introduction-to-climate-finance, quantifying-physical-risk, quantifying-transition-risk
  - Partially taught: carbon-accounting, emissions-trading-schemes
- Hub: content/year-3/economics-and-finance-of-climate-change.html
- Module-tagged timed assessments in data/assessments.js: 1 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
- Topics touched by the August 2026 repair campaign: 8

## BUSI60047 — Behavioural and Experimental Insights
- **Final fidelity grade: B**
- Official source: Imperial Year 3 Programme Handbook 2025-26 v2 (55pp, MD5 58308eeb…) + programme specification 2025-26 · academic year 2025-26 · retrieved 2026-08-07
- Handbook location: Y3 Handbook 2025-26 p36 (leader/tutorial-lead p14); spec p9; teaching year 2025-26
- Recorded topics: 10 — substantively taught 7 · partially taught 3
  - Substantively taught: behavioural-decision-theory, loss-aversion-reference-dependence, mental-accounting, prospect-theory, reciprocity, social-preferences, time-inconsistency-self-control
  - Partially taught: applications-economics-finance, experimental-design, interpreting-experimental-evidence
- Hub: content/year-3/behavioural-and-experimental-insights.html
- Module-tagged timed assessments in data/assessments.js: 1 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
- Topics touched by the August 2026 repair campaign: 3

## BUSI60048 — Derivatives and Structured Products
- **Final fidelity grade: A**
- Official source: Imperial Year 3 Programme Handbook 2025-26 v2 (55pp, MD5 58308eeb…) + programme specification 2025-26 · academic year 2025-26 · retrieved 2026-08-07
- Handbook location: Year 3 Programme Handbook 2025-26 v2, p48 (module outline, Spring outlines); staff p15 (Module Leader Savitar Sundaresan, Tutorial Lead tbc); structure row Handbook p18 and Spec 2025-26 p9; contents p3; year planner p19; skills mapping p9.
- Recorded topics: 9 — substantively taught 8 · enrichment 1
  - Substantively taught: binomial-option-pricing, black-scholes-model, hedging-and-the-greeks, introduction-to-derivatives, no-arbitrage-principle, replication-arguments, risk-neutral-valuation, structured-products
  - Enrichment (editorial): market-data-applications
- Hub: content/year-3/derivatives-and-structured-products.html
- Dedicated lessons (5): content/year-3/derivatives-and-structured-products/lesson-01-forwards-futures-payoffs-parity.html, content/year-3/derivatives-and-structured-products/lesson-02-binomial-pricing-american-dividends.html, content/year-3/derivatives-and-structured-products/lesson-03-black-scholes-implied-vol-surface.html, content/year-3/derivatives-and-structured-products/lesson-04-greeks-delta-hedging.html, content/year-3/derivatives-and-structured-products/lesson-05-spreads-exotics-structured-products.html
- Module-tagged timed assessments in data/assessments.js: 3 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
- Topics touched by the August 2026 repair campaign: 8

## BUSI60049 — Development Economics
- **Final fidelity grade: A**
- Official source: Imperial Year 3 Programme Handbook 2025-26 v2 (55pp, MD5 58308eeb…) + programme specification 2025-26 · academic year 2025-26 · retrieved 2026-08-07
- Handbook location: Y3 Handbook 2025-26 v2 pp49-50; staff p15; skills p9; structure p18 (+spec p9)
- Recorded topics: 12 — substantively taught 12
  - Substantively taught: cash-and-asset-transfers, difference-in-differences-methods, education-in-developing-countries, firms-in-developing-countries, gender-frictions, healthcare-in-lmics, intra-household-bargaining, labour-market-frictions, misallocation, poverty-measurement-and-traps, randomised-controlled-trials, womens-economic-empowerment
- Hub: content/year-3/development-economics.html
- Module-tagged timed assessments in data/assessments.js: 1 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
- Topics touched by the August 2026 repair campaign: 9

## BUSI60050 — Financial Engineering and Stochastic Calculus
- **Final fidelity grade: C**
- Official source: Imperial Year 3 Programme Handbook 2025-26 v2 (55pp, MD5 58308eeb…) + programme specification 2025-26 · academic year 2025-26 · retrieved 2026-08-07
- Handbook location: Year 3 Programme Handbook 2025-26 v2, p37 (module outline; Autumn outlines from p30); staff pp14 & 37 (Module Leader Harjoat Bhamra, Tutorial Lead Farid Kaveh); structure row Handbook p18 and Spec 2025-26 p9; skills mapping p9; year planner p19.
- Recorded topics: 13 — substantively taught 6 · partially taught 5 · uncovered 2
  - Substantively taught: factor-structure-time-series-properties, girsanov-risk-neutral-measures, ito-calculus, martingales-and-risk-premia, random-walks-brownian-motion, stochastic-discount-factor
  - Partially taught: apt-and-factor-models, capm, dynamic-programming-intertemporal-risk, optimal-portfolio-choice, volatility-and-entropy-bounds
  - Uncovered (honest gaps): cross-section-of-returns, intertemporal-capm
- Hub: content/year-3/financial-engineering-and-stochastic-calculus.html
- Dedicated lessons (5): content/year-3/financial-engineering-and-stochastic-calculus/lesson-01-no-arbitrage-replication-binomial.html, content/year-3/financial-engineering-and-stochastic-calculus/lesson-02-conditional-expectation-martingales.html, content/year-3/financial-engineering-and-stochastic-calculus/lesson-03-brownian-motion-quadratic-variation.html, content/year-3/financial-engineering-and-stochastic-calculus/lesson-04-ito-lemma-black-scholes-pde.html, content/year-3/financial-engineering-and-stochastic-calculus/lesson-05-risk-neutral-valuation-monte-carlo.html
- Module-tagged timed assessments in data/assessments.js: 3 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
- Topics touched by the August 2026 repair campaign: 10

## BUSI60051 — Investment and Portfolio Management
- **Final fidelity grade: C**
- Official source: Imperial Year 3 Programme Handbook 2025-26 v2 (55pp, MD5 58308eeb…) + programme specification 2025-26 · academic year 2025-26 · retrieved 2026-08-07
- Handbook location: Year 3 Programme Handbook 2025-26 v2, p51 (module outline, Spring outlines); staff p15 (Module Leader Andrea Buraschi, Tutorial Lead tbc); structure row Handbook p18 and Spec 2025-26 p9; skills mapping p9.
- Recorded topics: 14 — substantively taught 7 · partially taught 2 · uncovered 4 · uncertain 1
  - Substantively taught: alpha-vs-beta, capm-and-consumption-capm, event-studies, interest-rate-risk, ml-for-return-prediction, multi-factor-models, yield-curve-analysis
  - Partially taught: market-efficiency-debates, value-vs-momentum
  - Uncovered (honest gaps): arbitrage-strategies, behavioural-finance, esg-and-sustainable-investing, liquidity-and-intermediation
  - Uncertain (official evidence): portfolio-choice-foundations
- Hub: content/year-3/investment-and-portfolio-management.html
- Dedicated lessons (5): content/year-3/investment-and-portfolio-management/lesson-01-portfolio-mathematics-matrix-form.html, content/year-3/investment-and-portfolio-management/lesson-02-efficient-frontier-tangency.html, content/year-3/investment-and-portfolio-management/lesson-03-capm-factors-alpha-beta.html, content/year-3/investment-and-portfolio-management/lesson-04-estimation-error-shrinkage-costs.html, content/year-3/investment-and-portfolio-management/lesson-05-fixed-income-risk-var-attribution.html
- Module-tagged timed assessments in data/assessments.js: 3 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
- Topics touched by the August 2026 repair campaign: 13

## BUSI60052 — Mergers, Acquisitions and Private Equity
- **Final fidelity grade: A**
- Official source: Imperial Year 3 Programme Handbook 2025-26 v2 (55pp, MD5 58308eeb…) + programme specification 2025-26 · academic year 2025-26 · retrieved 2026-08-07
- Handbook location: Y3 Handbook 2025-26 p38 (leader/tutorial-lead p14); spec p9; teaching year 2025-26
- Recorded topics: 10 — substantively taught 10
  - Substantively taught: deal-rationales-and-synergies, economic-role-of-ma, exit-strategies, ma-valuation, pe-and-vc-in-the-economy, pe-returns-benchmarking, screening-pe-investments, start-up-valuation, venture-capital-and-esg, winners-and-losers-in-ma
- Hub: content/year-3/mergers-acquisitions-and-private-equity.html
- Module-tagged timed assessments in data/assessments.js: 1 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
- Topics touched by the August 2026 repair campaign: 7

## BUSI60054 — Big Data for Economic Growth and Development
- **Final fidelity grade: B**
- Official source: Imperial Year 3 Programme Handbook 2025-26 v2 (55pp, MD5 58308eeb…) + programme specification 2025-26 · academic year 2025-26 · retrieved 2026-08-07
- Handbook location: Y3 Handbook 2025-26 pp39-40 (leader/tutorial-lead p14); spec p9; teaching year 2025-26
- Recorded topics: 12 — substantively taught 8 · partially taught 4
  - Substantively taught: culture-and-development, firm-productivity, geospatial-data-and-econometrics, growth-models-solow-o-ring, natural-resources-and-development, partial-vs-general-equilibrium, structural-transformation, urbanisation
  - Partially taught: corruption-measurement, infrastructure-and-development, migration, text-and-satellite-data
- Hub: content/year-3/big-data-for-economic-growth-and-development.html
- Dedicated lessons (3): content/year-3/big-data-for-economic-growth-and-development/lesson-01-growth-accounting-structural-transformation.html, content/year-3/big-data-for-economic-growth-and-development/lesson-02-night-lights-satellite-measurement.html, content/year-3/big-data-for-economic-growth-and-development/lesson-07-firm-productivity-resources-culture-limits.html
- Module-tagged timed assessments in data/assessments.js: 1 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
- Topics touched by the August 2026 repair campaign: 12

## Various — I-Explore
- **Final fidelity grade: U** (grade reflects evidence, not teaching quality — see preamble)
- Official source: Imperial Year 3 Programme Handbook 2025-26 v2 (55pp, MD5 58308eeb…) + programme specification 2025-26 · academic year 2025-26 · retrieved 2026-08-07
- Handbook location: Year 3 Programme Handbook 2025-26 v2: structure-table row p18 only (Various I-Explore Compulsory AU/SP 5 or 7.5; Credit Total 60-62.5); sole prose is the Programme Director's welcome p5 ('Your iExplore module also presents an opportunity to expand your horizons and to try something new.'). Absent from year planner p19, skills mapping p9, staff tables pp14-15 and all module outlines. Spec 2025-26 p9 identical row. All substantive material is CLCC: /i-explore/year-3-modules/ ('Module Options for Year 3 students in 2026-27', which names EFDS explicitly: 'The following students take their I-Explore module in Year 3: Business School (EFDS), Chemistry, Faculty of Engineering - all Departments'), /module-restrictions/, /choosing-your-module-preferences/, /ug-handbook/i-explore-degree-requirement/, /ug-handbook/compulsory-must-pass/, /i-explore-switching-policy/, /imperial-horizons/taking-a-module-for-credit/.
- Recorded topics: 8 — uncertain 8
  - Uncertain (official evidence): bpes-options, credit-outside-home-discipline, imperial-horizons-options, interdisciplinary-application, languages-and-humanities, module-selection-process, science-communication-society, stemm-department-modules
- Hub: content/year-3/i-explore.html
- Module-tagged timed assessments in data/assessments.js: 0 (embedded hub/lesson quizzes, practice-with-solutions and problem-set questions are additional; see the module page and assessments.html)
