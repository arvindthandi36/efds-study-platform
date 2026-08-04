# Depth audit — executive summary and reduced-scope proposal

4 August 2026. Decision document distilled from `DEPTH_AUDIT.md`. No module
content will be edited until the reduced-scope plan below is approved.

## 1 · All 52 modules by tier — current vs proposed lessons

Current = existing dedicated lessons (a single hub page counts as 1).

**Tier 1 (39).** Foundation: algebra 1→8, functions-graphs 1→8, exponents-logs 1→7,
trigonometry 1→5, limits-continuity 1→7, differentiation 1→8,
derivative-applications 1→8, sequences-series 1→8, **integration 9→+4 gap-fill**,
optimisation 1→9, multivariable 1→8, vectors-matrices 1→7, linear-algebra 1→8,
probability 1→9, descriptive-statistics 1→7, python 1→9.
Year 1: mathematical-foundations 1→9, probability-and-statistics 1→8,
intro-data-science 1→8, DSA 1→8, micro-1 1→7, macro-1 1→8.
Year 2: **econometrics-1 8→+3 gap-fill**, econometrics-2 1→9, machine-learning 1→10,
micro-2 1→10, macro-2 1→8, operations-research 1→8,
**corporate-finance 8→+3 gap-fill**, databases-cloud 1→7.
Year 3: fin-eng-stochastic 1→10, derivatives 1→8, investment-portfolio 1→10,
advanced-ML 1→9, advanced-macro 1→9, big-data 1→8, climate 1→8, health 1→8, IO 1→8.

**Tier 2 (8).** inequalities 1→5, accounting 1→6, big-issues 1→6, behavioural 1→6,
development 1→6, M&A/PE 1→6, final-project-methods 1→6, text-mining 1→8.

**Tier 3 (5).** essential-skills 1/2/3 1→5 each, final-project-report 1→5, i-explore 1→4.

Full-plan total: **377 lessons, ~1,450 agent-hours**.

## 2 · The 18 highest-priority quantitative modules

Already deep (gap-fill only): fc-integration, y2-econometrics-1,
y2-corporate-finance-and-capital-markets.
To build: y1-mathematical-foundations, y1-probability-and-statistics,
y2-econometrics-2, y2-machine-learning, y3-advanced-machine-learning,
y2-operations-research, y3-financial-engineering-and-stochastic-calculus,
y3-derivatives-and-structured-products, y3-investment-and-portfolio-management,
y1-data-structures-and-algorithms, fc-multivariable, fc-linear-algebra,
fc-probability, fc-optimisation, **fc-statistical-inference (new module)**.

## 3 · The 10 weakest current modules (substance vs Tier 1 ambition)

fc-trigonometry (2.5k words), fc-limits-continuity (2.7k),
y1-mathematical-foundations (3.2k), y1-probability-and-statistics (3.3k),
y1-microeconomics-1 (3.9k, only 4 solutions), y1-introduction-to-data-science
(3.8k, 2 worked examples), fc-vectors-matrices (3.2k), y2-macroeconomics-2
(4.0k), fc-exponents-logs (3.0k), fc-linear-algebra (3.3k).
Note the overlap with the priority-18: mathematical-foundations,
probability-and-statistics, vectors-matrices→linear-algebra are both weakest
AND highest-priority — the reduced plan concentrates there.

## 4 · Estimated cost by phase (full 377-lesson plan)

Basis: observed ~115k subagent tokens per authored-and-registered lesson
(this session's measured batches), verification adding ~25–35%.

| Phase | Modules | Lessons | Est. hours | Est. tokens | Est. wall-clock |
|---|---|---|---|---|---|
| P2 foundations | 17 | 125 | ~490 | ~18M | 5–7 h |
| P3 Year 1 quant | 6 | 48 | ~200 | ~7M | 2–3 h |
| P4 Year 2 quant | 8 | 58 | ~176 | ~8.5M | 2.5–3.5 h |
| P5 Year 3 quant | 9 | 78 | ~352 | ~11.5M | 3.5–4.5 h |
| P6 Tier 2+3 | 12 | 68 | ~234 | ~10M | 3–4 h |
| P7 assessments to quota | 52 | — | — | ~6M | 2–3 h |
| P8 verification + report | — | — | — | ~8M | 3–4 h |
| **Total** | 52+1 | **377** | ~1,450 | **~55M** | **~20–29 h** across limit windows |

## 5 · Essential vs optional

**Essential** (survives the cut): core-syllabus lessons in the priority-18;
load-bearing prerequisite gaps the audit shows downstream modules assume
(completing the square, polynomial division, asymptote taxonomy, formal limits,
matrix decompositions, MLE); reference-module gap-fills (question quotas,
cumulative tests, 1–2 flagged missing topics such as CF payout policy/capital
structure); one flagship applied lesson per Tier 2 module; Tier 3 in-place
section strengthening.
**Optional** (deferred, recorded): enrichment/extension lessons inside
priority-18 rosters; full multi-lesson build-outs of the 21 non-priority
Tier 1 modules (they keep strong hubs and gain only their 1–2 essential
lessons); Tier 2 lessons beyond the flagship; any lesson duplicating verified
single-page coverage.

## 6 · Reduced-scope plan — ~131 lessons (flex to ~150)

| Block | Modules | New lessons | Est. tokens | Est. wall-clock |
|---|---|---|---|---|
| R1 Priority-15 build (deepest minus the 3 reference) + new fc-statistical-inference | 15 | ~95 (6–7 each, essential-only) | ~13M | 4–5 h |
| R2 Reference gap-fills (integration, econometrics-1, CF): quota banks, cumulative tests, flagged missing topics | 3 | ~6 lesson-equivalents | ~1M | 0.5 h |
| R3 Weakest/load-bearing non-priority Tier 1: top-2 essential lessons each (algebra, functions-graphs, limits-continuity, differentiation, exponents-logs, sequences-series, vectors-matrices, python, micro-1, macro-1, intro-DS) | 11 | ~22 | ~3M | 1–1.5 h |
| R4 Tier 2 flagship lesson + assessment top-up each | 8 | 8 | ~1.5M | 0.5–1 h |
| R5 Tier 3 in-place strengthening (sections, templates, rubrics — no new pages) | 5 | 0 | ~0.7M | 0.5 h |
| R6 Assessment quotas for priority-18 only (qbanks, 2nd timed set, cumulative test) | 18 | — | ~3M | 1–1.5 h |
| R7 Verification of everything new + duplicate sweep + report | — | — | ~4M | 1.5–2 h |
| **Total** | | **~131** | **~26M** | **~9–12 h** |

Deliberately deferred by this plan (all recorded in the audit for later):
full build-outs of the 10 remaining non-priority Tier 1 modules
(macro-2, micro-2*, econometrics… none — micro-2/macro-2 are in R? no: micro-2
and macro-2 are non-priority Tier 1 → hub + nothing unless promoted),
advanced-macro/big-data/climate/health/IO full rosters (each keeps its strong
hub + problem sets), Tier 2 beyond flagships, Tier 3 new pages.
Promotion path: any deferred module can be promoted later by running its
audit-proposed roster as one batch.

*Correction for precision: micro-2, macro-2, OR-adjacent electives
(advanced-macro, big-data, climate, health, IO, databases, adv-ML? — adv-ML
and OR are IN the priority-15) — the exact deferred list is: micro-2, macro-2,
databases-cloud, trigonometry, derivative-applications, descriptive-statistics,
advanced-macro, big-data, climate, health, IO (11 modules; strong hubs stand).

Awaiting approval before any content edit.
