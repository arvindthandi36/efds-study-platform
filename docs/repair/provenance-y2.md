# Provenance working notes — Year 2 (BUSI50001–BUSI50009)

**Basis:** `docs/repair/research-y2.md` (research pass of 6 Aug 2026) read against the Year 2
module records (`y2-*`) in `data/curriculum-research.json`. No source outside these two files was
consulted; every per-slug assignment below is grounded in what the research report documents. Where
the report does not settle a slug, the rule applied is: mark `uncertain`, never guess.

**Provenance key (as applied here):**

| Value | Meaning as used in this pass |
|---|---|
| `official_exact` | Backed by a published Module Content bullet in the Year 2 Programme Handbook 2025-26 (#16), including items named inside a compound bullet |
| `official_paraphrase` | Attested only in official prose (module description, published learning outcome, or FHEQ Level 5 programme outcome), or bullet-backed but with a substantive rewording/addition the report flags |
| `editorial` | Platform inference the report explicitly identifies as not grounded in stated teaching content |
| `prerequisite` / `enrichment` / `cross_module` | Not needed for any Year 2 slug in this pass |
| `uncertain` | Report does not settle the slug (not needed — the report settles all 97 Year 2 slugs) |

**Headline numbers:** 9 modules; 101 saved topic slugs. Assignments: 72 `official_exact`,
16 `official_paraphrase` (12 attested only in official prose — description, module LO or Level 5
programme outcome — and 4 bullet-backed but carrying a report-flagged rewording or unpublished
addition), 13 `editorial` (the whole of BUSI50007's 12, plus `or-applications`), 0 `uncertain`.

---

## BUSI50001 Microeconomics 2 (`y2-microeconomics-2`) — Handbook #16 p.31

- **Learning outcomes:** published 4 (quoted verbatim in report §4) / recorded 4. All four recorded
  outcomes map 1:1 to published outcomes as paraphrases (§5.2 quotes the LO1 pair). **No recorded
  outcome lacks a published counterpart.**
- **Topics:** published 10 bullets / recorded 11.
- **List exhaustive?** No. The 10-bullet Module Content list omits content the same page's
  description attests: general equilibrium, social welfare, public goods, externalities, moral
  hazard. Hedging wording in the description: *"The role of government intervention will be
  explored in a range of different contexts, such as the provision of public goods and the presence
  of externalities"*.
- **Slugs with no official support:** none — both non-bullet slugs are attested in the published
  description (report §4, §5.3).
- **Contradictions recorded:** none structural. Report notes the saved description/LOs are
  paraphrases, not Imperial's wording (§5.2); the saved list has no standalone "Asymmetric
  Information" topic (a published bullet) and imports "moral hazard" from the description into the
  Principal Agent topic.

| Slug | Provenance | Ground |
|---|---|---|
| micro-1-foundations-review | official_exact | Bullet "Recap of Micro 1" |
| monopoly-and-pricing-strategies | official_exact | Bullet "Monopoly + Pricing" |
| demand-estimation | official_exact | Bullet "Demand Estimation (with an application to Uber)" |
| oligopoly-models | official_exact | Bullet "Oligopoly (Cournot + Bertrand + Sequential Games)" |
| repeated-games-and-collusion | official_exact | Bullet "Repeated Games + Collusion" |
| competition-policy | official_exact | Bullet "Competition Policy and practical cases" |
| general-equilibrium-and-welfare | official_paraphrase | Description only ("analysis of general equilibrium… social welfare"); no bullet (§5.3) |
| public-goods-and-externalities | official_paraphrase | Description only ("such as the provision of public goods and the presence of externalities"); no bullet (§5.3) |
| adverse-selection-signalling-screening | official_exact | Bullet "Adverse Selection, Signaling, Screening" (title also absorbs the separate "Asymmetric Information" bullet) |
| moral-hazard-principal-agent | official_paraphrase | Bullet "Principal Agent" merged with "moral hazard" which the report states "is from the description, not the topic list" |
| auctions | official_exact | Bullet "Auctions" |

---

## BUSI50002 Econometrics 1 (`y2-econometrics-1`) — Handbook #16 p.32

- **Learning outcomes:** published 4 (verbatim in report) / recorded 4; 1:1 paraphrase mapping.
  No unpublished recorded outcome.
- **Topics:** published 7 bullets / recorded 10 — "the most consequential finding of this pass."
- **List exhaustive?** No. The description carries an explicit hedge: *"covers issues **such as**
  randomised experiments, selection bias, regression analysis, instrumental variables, matching and
  regression discontinuity designs"* — and three of those description items have no Module Content
  bullet.
- **Slugs with no official support:** none. The three non-bullet slugs derive from the published
  description; `matching-methods` is additionally named in the verbatim FHEQ Level 5 programme
  outcome (§3.2), which the report calls "a stronger, programme-wide commitment than a module topic
  list" (§5.1). RDD has description support only.
- **Contradictions recorded:** none structural. §5.1: the audit's "MATERIALLY MISALIGNED" verdict
  stands, but its denominator should read "7 published topics + 3 description-derived". The platform
  claim that IV, matching, RDD, panel and discrete choice "are treated properly in the Econometrics 2
  reference module" is **confirmed false** — BUSI50009 is entirely time series and panels.

| Slug | Provenance | Ground |
|---|---|---|
| causality-and-selection-bias | official_paraphrase | Description only ("discussion of the concept of causality… selection bias"); no bullet (§5.3) |
| ols-regression | official_exact | Bullet "Simple Linear Regression and Ordinary Least Squares" |
| randomised-experiments | official_exact | Bullet "Randomised experiments" |
| natural-experiments | official_exact | Bullet "Natural experiments" |
| instrumental-variables | official_exact | Bullet "Instrumental variables estimation" |
| difference-in-differences | official_exact | Bullet "Difference-in-differences estimation" |
| matching-methods | official_paraphrase | Description + verbatim Level 5 programme outcome (§3.2, §5.1); no module bullet |
| regression-discontinuity | official_paraphrase | Description only ("…and regression discontinuity designs"); no bullet |
| panel-data-fixed-effects | official_exact | Bullet "Panel data (Pooled OLS and Fixed Effects estimation)" |
| discrete-choice-models | official_exact | Bullet "Discrete choice and Maximum Likelihood" |

---

## BUSI50003 Machine Learning (`y2-machine-learning`) — Handbook #16 p.33

- **Learning outcomes:** published 6 (verbatim in report) / recorded 6; 1:1 paraphrase mapping. No
  unpublished recorded outcome. Software statement "R and / or Python" is official, module-level.
- **Topics:** published 5 bullets naming ~17 items / recorded 13. Report: "none material. The saved
  13 topics are a faithful regrouping of the named items."
- **List exhaustive?** Yes, as documented — no hedging wording recorded, and no saved topic lacks
  bullet support (§5.3 shows "—").
- **Slugs with no official support:** none. **Contradictions:** none.

All 13 slugs → **official_exact** (each corresponds to an item named inside the five published
bullets): curse-of-dimensionality, bias-variance-trade-off, cross-validation,
gradient-descent-methods ("cyclic coordinate descent, stochastic gradient descent"),
penalised-regression, trees-and-random-forests ("trees, forests"), neural-networks,
k-nearest-neighbours, dimension-reduction-factor-analysis, matrix-completion,
model-selection-and-inference ("Model selection and inference after model selection"),
bandits-and-reinforcement-learning, ml-for-economic-analysis ("Application of these methods to
economic analysis").

---

## BUSI50004 Corporate Finance and Capital Markets (`y2-corporate-finance-and-capital-markets`) — Handbook #16 pp.34–35

- **Learning outcomes:** published 4 / recorded 4. Report: "Saved learning-outcome wording is a
  light paraphrase of the four published outcomes." No unpublished recorded outcome.
- **Topics:** published 13 bullets / recorded 13 — "none material — this is the closest 1:1 match
  of the nine." §5.3: no saved topic lacks a bullet.
- **List exhaustive?** Yes, as documented — 13:13 with no hedging wording recorded.
- **Slugs with no official support:** none. **Contradictions:** none (the handbook description
  itself contains the typo "Capital Asset Pricing Module").

All 13 slugs → **official_exact** per the report's 1:1 verdict: objective-of-the-corporation,
time-value-of-money, simple-valuation-models, free-cash-flow-valuation,
mean-variance-portfolio-choice (bullet quoted verbatim in report), capm-and-extensions (bullet
"Static Equilibrium Asset Pricing: Capital Asset Pricing Model"; the "limitations and extensions"
gloss is itself in the published description), investment-under-risk, market-efficiency,
financial-markets-and-instruments, payout-policy, capital-structure, wacc, company-valuation.
(Note: only two bullets are quoted verbatim in the report; the other eleven correspondences rest on
the report's explicit 13:13 "1:1 match / '—' unsupported" finding.)

---

## BUSI50005 Operations Research (`y2-operations-research`) — Handbook #16 p.37

- **Learning outcomes:** published 4 (verbatim in report) / recorded 4. No wholly new recorded
  outcome; recorded LO4 "Design and run Monte Carlo simulations" adds "Design and" to Imperial's
  "Run a Monte-Carlo simulation" (paraphrase-level addition, not separately flagged by the report).
- **Topics:** published **4** bullets only / recorded 9.
- **List exhaustive?** No. Description hedge: *"an introduction to **some of the main tools** of OR
  **including** linear and integer programming, dynamic programming and Monte-Carlo methods"* — and
  the 4-bullet list omits Monte-Carlo even though published LO4 requires it.
- **Slugs with no official support:** `or-applications` is the report's only "genuinely weak" Year 2
  slug — it derives from the description's motivating sentence about where OR is applied in the
  world ("framing, not a stated teaching topic", §5.3), not from any stated teaching content.
  `monte-carlo-simulation` lacks a bullet but is "strongly official" (description + LO4).
- **Contradictions recorded:** none against the saved record. No official source names optimisation
  software for this module; the only "via software" statement is the Level 5 programme outcome.

| Slug | Provenance | Ground |
|---|---|---|
| formulating-linear-programs | official_exact | Bullet 1 "The formulation of linear programs…" |
| simplex-algorithm | official_exact | Bullet 1 "…and their solution via the Simplex algorithm" |
| integer-programming | official_exact | Bullet 2 "formulation of integer programs (IPs) and modeling via binary decision variables" |
| branch-and-bound | official_exact | Bullet 2 "Solution of IPs via branch-and-bound" |
| lagrange-multipliers | official_exact | Bullet 3 (handbook typo "multipleir") |
| dynamic-programming-bellman | official_exact | Bullet 4 "introduction to dynamic programming (DP) and the Bellman equation" |
| sequential-decision-making | official_exact | Bullet 4 "…for modeling sequential decision making" |
| monte-carlo-simulation | official_paraphrase | No bullet; description + published LO4 "Run a Monte-Carlo simulation" (§5.3: "also in LO4") |
| or-applications | editorial | Description's motivational framing only — report: "framing, not a stated teaching topic"; "genuinely weak" |

---

## BUSI50006 Databases and Cloud Computing (`y2-databases-and-cloud-computing`) — Handbook #16 p.38

- **Learning outcomes:** published 5 (verbatim in report) / recorded 5. **Recorded LO4 contains an
  unpublished clause:** saved "Describe the core ideas behind NoSQL databases **and when to prefer
  them**" vs Imperial's "Describe the basic ideas behind non-SQL databases" — the report states the
  added clause "is **not** in Imperial's published outcome".
- **Topics:** published 6 bullets / recorded 10 — "a reasonable expansion, all traceable to the
  description or the outcomes."
- **List exhaustive?** No. Bullet 6 itself hedges: *"**Some approaches** to cloud computing and
  storage"*; and description/LO content (relational-model detail, R/Python connectivity,
  non-structured data) has no bullet.
- **Slugs with no official support:** none — the three non-bullet slugs trace to the description or
  LO3 (§5.3).
- **Contradictions recorded:** the unpublished LO clause above; and Imperial writes
  "no-SQL"/"non-SQL" throughout, never "NoSQL" as the saved record does.

| Slug | Provenance | Ground |
|---|---|---|
| relational-data-model | official_paraphrase | No bullet (§5.3); description ("tables with rows (records) and columns (attributes)") |
| normal-forms | official_exact | Bullet "Relational structure and normal-form" |
| primary-and-foreign-keys | official_exact | Bullet "Primary and foreign keys" |
| joins | official_exact | Bullet "Joins" |
| sql-querying-and-loading | official_exact | Bullet "SQL" (+ description "use SQL… to query and load") |
| sql-from-r-and-python | official_paraphrase | No bullet (§5.3); published LO3 "Connect with SQL databases from R and / or Python" |
| nosql-databases | official_paraphrase | Bullet "Non-SQL databases" exists, but saved title adds "and when to use them" — the same unpublished idea the report flags in LO4 — and uses "NoSQL", a form Imperial never prints |
| storing-unstructured-data | official_paraphrase | No bullet (§5.3); description "often used for storing non-structured data" |
| cloud-computing-concepts | official_exact | Bullet "Some approaches to cloud computing and storage" (+ description "renting virtual machines") |
| cloud-storage-and-compute | official_exact | Same cloud bullet (split into two saved topics; both counted bullet-backed in §5.3) |

---

## BUSI50007 Essential Skills 2 (`y2-essential-skills-2`) — Handbook #16 p.39 (also pp.19, 20, 36 for term)

- **Learning outcomes:** published 4 / recorded 4 — report: "The four published learning outcomes
  and the four-part coursework split are the only checkable yardsticks, and **both are recorded
  correctly**." No unpublished recorded outcome.
- **Topics:** published **0** — "Confirmed: Imperial publishes NO topic list for BUSI50007. One
  sentence, no bullets." / recorded 12.
- **List exhaustive?** Not applicable/no — nothing is published. The whole published Module Content
  is one sentence: "This module helps you develop your knowledge of what emotional intelligence (EI)
  is, how to build your personal EI abilities and enhance your skills in reading and interacting
  with others in the workplace."
- **Slugs with no official support:** all 12 — "the platform's 12 topics are an inference and there
  is no official list to check them against."
- **Contradictions recorded (the densest of the nine):**
  1. **Term:** saved "Autumn/Spring" follows the spec (`AU/SP`), but the handbook places the module
     "unambiguously in Spring" (structure table p.19, Spring Module Outlines divider p.36, year
     planner p.20). Spec and handbook — both 2025-26 — disagree.
  2. **Title/rename:** 2026- and 2027-entry prospectuses say "Essential Skills 2: Creative Problem
     Solving"; the 2025-26 handbook (and the saved record) keep the EI title; Imperial's own "Your
     learning journey" interactive still describes EI — "Imperial's public estate is internally
     inconsistent today."
  3. **Level 5 outcome bullet 6** already reads as a creative-problem-solving outcome in the
     2025-26 handbook while the spec's bullet 6 is the EI/teamwork outcome (§3.3) — the redesign
     reached the official outcome list while the delivered module stayed EI.
  4. No syllabus, outcomes, topics or assessment for the CPS variant is published anywhere.

**All 12 slugs → editorial** (the report settles their status collectively as platform inference
with no official list to verify against; §5.3 column: "all 12"): what-is-emotional-intelligence,
building-self-awareness, self-management-and-regulation, reading-others-emotions,
empathy-in-professional-settings, handling-challenging-conversations,
giving-and-receiving-feedback, networking-skills, workplace-conflict-resolution,
stakeholder-relationships, ei-and-leadership, reflective-practice-journaling.
(Several echo phrases in the published description/LOs — conflict, feedback, networking — but the
report performs no slug-level mapping, so none is upgraded to a paraphrase tier here.)

---

## BUSI50008 Macroeconomics 2 (`y2-macroeconomics-2`) — Handbook #16 p.40

- **Learning outcomes:** published count **not printed in the report** — it quotes only LO3
  verbatim ("Assess key facts about inequality and consider their macroeconomic implications") and
  references LO2 (business cycles). Published count of 4 is inferred from the report's numbering
  parallel to the 4 recorded outcomes; treat as inferred, not stated. No unpublished recorded
  outcome identified.
- **Topics:** published 7 bullets / recorded 11.
- **List exhaustive?** No. The description frames content as examples: *"Examples of questions you
  will address, with a mixture of theory and data, will be:…"*; `inequality-and-macro-policy` has
  description + LO3 support but no bullet; and the handbook lists **no business-cycle/RBC topic**
  even though published LO2 concerns business cycles.
- **Slugs with no official support:** none — the one non-bullet slug is attested in description and
  LO3 ("properly official").
- **Contradictions recorded:** two paraphrase drifts against the saved record — saved "across time
  and countries" vs Imperial "across Time **and Space**"; saved "Two-period" vs Imperial's
  "**two-date**" consumption-savings model.

| Slug | Provenance | Ground |
|---|---|---|
| macro-time-series-stylised-facts | official_exact | Bullet 1 "Time Series Analysis of Macroeconomic Variables. Summary of Facts…" |
| growth-facts | official_paraphrase | Bullet 2, but report flags the drift: "across time and countries" vs "across Time and Space" |
| solow-model-exogenous-savings | official_exact | Bullet 2 "Exogenous Savings and Growth (Solow Model)" |
| tfp-and-solow-residual | official_exact | Bullet 3 |
| two-period-consumption-savings | official_paraphrase | Bullet 4, but report flags "Two-period" vs Imperial's "two-date" |
| intertemporal-budget-constraints | official_exact | Bullet 4 "dynamic and static forms of the intertemporal budget constraint" |
| ricardian-equivalence | official_exact | Bullet 4 |
| monetary-policy-rules-vs-discretion | official_exact | Bullet 5 |
| fiscal-policy-debt-redistribution | official_exact | Bullet 6 |
| euler-equations-ramsey-model | official_exact | Bullet 7 |
| inequality-and-macro-policy | official_paraphrase | No bullet (§5.3); description + LO3 |

---

## BUSI50009 Econometrics 2 (`y2-econometrics-2`) — Handbook #16 p.42

- **Learning outcomes:** published 4 (verbatim in report) / recorded 4. No wholly new recorded
  outcome, but §5.2 documents paraphrase drift including an unpublished addition: saved "Produce
  **and evaluate** out-of-sample forecasts" vs Imperial's "Conduct out-of-sample forecast"; saved
  "clear **grasp** of data structures such as **panels**" vs Imperial's "clear **understanding**…
  **panel data**".
- **Topics:** published 10 bullets / recorded 12.
- **List exhaustive?** No hedge is quoted, but the published description attests `ergodicity` and
  `structural-var` (SVAR) which the 10-bullet list omits — the list under-enumerates official
  content.
- **Slugs with no official support:** none — both non-bullet slugs are "officially attested" in the
  description.
- **Contradictions recorded:** §5.2 — the audit's line-393 claim that the four official LOs are
  "reproduced verbatim" is wrong at the JSON-vs-Imperial layer; the saved LOs are editorial
  paraphrases. Also the module's content **confirms** the Econometrics 1 over-trust finding: no IV,
  RDD, matching or discrete-choice teaching here.

| Slug | Provenance | Ground |
|---|---|---|
| intro-time-series-arma | official_exact | Bullet "Introducing time series analysis and ARMA models" |
| temporal-dependence-stationarity | official_exact | Bullet "Measuring dependence and defining stationarity" |
| ergodicity | official_paraphrase | No bullet (§5.3); description "stationarity and ergodicity" |
| specifying-arma-arima | official_exact | Bullet "Analysing and justifying ARMA models" (ARIMA naming from description) |
| asymptotic-inference-time-series | official_exact | Bullet "Conducting asymptotically valid inference" |
| model-selection-estimation | official_exact | Bullet "Model selection and estimation" |
| non-stationarity | official_exact | Bullet "Non-stationarity (and a modelling plan)" |
| forecasting-out-of-sample | official_exact | Bullet "Forecasting (theory and practice)" (+ description "out-of-sample forecasting") |
| multivariate-time-series | official_exact | Bullet "Multivariate time series" |
| structural-var | official_paraphrase | No bullet (§5.3); description "structural vector autoregressions (SVAR)" |
| dynamic-causal-effects | official_exact | Bullet "Dynamic causal effects (in macroeconomics)" |
| time-series-regressions-panel-data | official_exact | Bullet "Time series regressions, and panels" |

---

## Cross-module notes

1. **Every saved `description` is editorial.** §5.2: "none of the nine is Imperial's published
   description." Every saved `learningOutcomes` array is a paraphrase set, not a transcript.
2. **Every `prereqs` array is editorial inference** — Imperial publishes no prerequisite for any
   Year 2 module (confirmed §4 preamble, §5.4, §6).
3. **No reading list exists publicly** for any Year 2 module; any textbook on the platform is
   inference. Named software is official only for BUSI50003 and BUSI50006 ("R and / or Python").
4. **All structural fields confirmed** (code, title, status, term, ECTS, all nine assessment splits
   against two independent tables) — with the single exception of the BUSI50007 term conflict.
5. **Zero `uncertain` assignments were needed:** the report settles all 97 slugs, either through
   the §5.3 tier table plus per-module deltas, or (BUSI50007) through its blanket
   inference finding.
