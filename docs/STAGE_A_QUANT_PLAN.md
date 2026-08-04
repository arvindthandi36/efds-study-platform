# Stage A — quantitative core build plan (approved scope)

4 August 2026. Binding plan for Stage A of the depth upgrade, per approval:
~70–90 new lessons, highest-value quantitative core only. Advanced Machine
Learning and all non-core Tier 1, Tier 2 and Tier 3 expansion are **deferred
to Stage B**, which does not begin until Stage A is fully written,
independently verified, and a quality report has been produced.

**Total new lessons: 87** (+3 cumulative module tests, +question banks to
quota for every Stage A module, +2nd timed sets). Estimated ~11–13M tokens,
~4–6 h wall-clock in ≤6-agent batches.

## Preservation rules (unchanged, binding)

Existing pages become hubs at their existing URLs; no URL, id, quiz id,
problem-set id, checklist slug or registry key is removed or renamed; new
lesson registry entries `<module-id>-lNN` are ADDED via
`data/parts/module-<id>.lessons.js`; question-bank growth via
`module-<id>.qbank.js`; new assessments via `assessments-<id>-extra.js`
(suffixes sort after the base part in `tools/build.py`). Hub edits are
additive only. No giant pages: every lesson is its own page.

## Phase 1b (once, before any content): platform UX

Sticky lesson contents rail (auto from `<h2>`s, opt-in `data-lesson-toc`),
Essentials/Full study-mode toggle (persisted; `.full-only` hidden in
Essentials), stop-and-practise `.checkpoint` component, hub lesson-roster
conventions with per-lesson done-states, content-guide §4b. Registration of
the new `fc-statistical-inference` module happens at batch A2 launch (so its
URL never dangles).

## Module list and lesson rosters

**Foundation builds (34 lessons).**
- fc-optimisation (6): one-variable routine; stationary points in several
  variables; Hessian test derived; convexity & global optima; Lagrange
  multipliers (derivation & practice, absorbing the substitution method);
  numerical optimisation in Python.
- fc-multivariable (6): surfaces & level curves; partials from first
  principles (incl. total differential); gradient & directional derivatives;
  multivariable chain rule; stationary points & second-order test; gradient
  descent & least squares in code.
- fc-linear-algebra (6): span & independence; rank, invertibility &
  multicollinearity; eigenvalues & eigenvectors (incl. diagonalisation);
  quadratic forms & definiteness; projection & least squares; NumPy lab.
- fc-probability (6): axioms & counting (merged); conditional probability &
  independence; Bayes & base rates; discrete RVs & binomial family;
  expectation & variance with proofs; simulation in Python.
- fc-statistical-inference (NEW, 6): sampling distributions & CLT; estimators
  & properties (bias/efficiency/consistency); maximum likelihood; confidence
  intervals; hypothesis testing & power; p-values, abuse & replication —
  with a Python inference lab woven through.
- fc-python (4, quant-work focus — basics stay on the existing hub): NumPy
  arrays & vectorised finance; pandas for returns data; Matplotlib &
  Monte Carlo; capstone fund-factsheet generator.

**EFDS builds (44 lessons).**
- y1-mathematical-foundations (6): logic, sets & proof; number systems & the
  real line; sequences, series & convergence; matrices, Gaussian elimination,
  independence & rank (merged pair); eigenvalues & diagonalisation;
  probability foundations & modelling.
- y1-probability-and-statistics (6): random variables & discrete
  distributions; continuous distributions & the normal; joint behaviour
  (covariance/correlation); LLN & CLT (merged); point estimation & maximum
  likelihood; correlation & simple regression.
- y2-econometrics-2 (5): stationarity & dependence; AR/MA/ARMA incl.
  Box–Jenkins (merged); inference under dependence; unit roots, spurious
  regression & cointegration; forecasting & out-of-sample evaluation (Python
  woven through).
- y2-machine-learning (6): learning problem & bias–variance; penalised
  regression & cross-validation; classification & evaluation metrics; trees,
  forests & boosting; neural networks; ML for economic analysis (descent
  methods folded where used).
- y2-operations-research (5): formulating LPs; simplex & duality; integer
  programming & branch-and-bound; Lagrange & KKT; dynamic programming &
  Bellman (with applications folded in).
- y3-financial-engineering-and-stochastic-calculus (5): mean-variance choice;
  CAPM & APT/factor models (merged); stochastic discount factor; dynamic
  programming & intertemporal choice; risk-neutral pricing — binomial trees
  to Black–Scholes (incl. Brownian motion & Itô sketch).
- y3-derivatives-and-structured-products (6): contracts & payoffs;
  no-arbitrage, cash-and-carry & put–call parity; binomial pricing
  (replication & risk-neutral, single & multi-step incl. American, merged
  pair split as two lessons); Black–Scholes & implied volatility; Greeks &
  dynamic hedging; market data & the oral exam.
- y3-investment-and-portfolio-management (5): portfolio choice foundations;
  CAPM/CCAPM & empirical record; market efficiency & joint hypothesis; alpha
  vs beta & performance evaluation; value, momentum & multi-factor models.

**Reference-module gap-fills (3 lessons + 3 cumulative tests + qbanks).**
- fc-integration: 1 flagged-gap lesson + cumulative module test + retrieval
  qbank to quota.
- y2-econometrics-1: 1 flagged-gap lesson + cumulative test + qbank.
- y2-corporate-finance: payout policy & capital structure lesson + cumulative
  test + qbank.

**Load-bearing prerequisite lessons (6).**
- fc-algebra (2): quadratics in full — completing the square & the derived
  formula; polynomials — division, factor & remainder theorems.
- fc-functions-graphs (1): rational functions & the asymptote taxonomy.
- fc-exponents-logs (1): log-linearisation, growth & elasticities.
- fc-limits-continuity (1): continuity theorems & formal limit arguments
  (IVT/EVT, the calculus contracts).
- y1-data-structures-and-algorithms (1): complexity analysis & big-O in
  practice.

## Batch order (≤6 agents each; every lesson-writing module split across
two agents, hub/qbank/assessments with the second)

- **A1** optimisation ×2, multivariable ×2, linear-algebra ×2
- **A2** probability ×2, statistical-inference ×2 (incl. new hub +
  registration data), python ×1, prereq-pack-1 ×1 (algebra 2 + exp-logs 1)
- **A3** mathematical-foundations ×2, probability-and-statistics ×2,
  prereq-pack-2 ×1 (functions 1 + limits 1 + DSA 1), gap-fills ×1
- **A4** econometrics-2 ×2, machine-learning ×2, operations-research ×2
- **A5** financial-engineering ×2, derivatives ×2, investment-portfolio ×2
- **A6** verification wave 1 (A1–A3 output) — 5 verifiers
- **A7** verification wave 2 (A4–A5 output) — 5 verifiers, then fixers
- **A8** fixers as needed → Stage A quality report → STOP before Stage B

After every batch: `tools/build.py`, `tools/check.py`, browser tests,
id-preservation diff (no registry key lost), `docs/build-log.md` and
`docs/RESUME_STATE.md` addendum updates. Every quantitative answer is
independently recomputed at verification; nothing is trusted because
check.py passes.
