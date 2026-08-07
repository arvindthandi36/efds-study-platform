# EFDS 2024-entry cohort crosswalk — A5 modules

Scope: the three Stage A batch A5 modules only. Written 4 August 2026 from the
project's existing verified source register — no new curriculum research pass.

## Cohort and evidence position (read this first)

The learner follows the pathway of a student who entered Imperial's BSc
Economics, Finance and Data Science in **autumn 2024**: Year 1 in 2024–25,
Year 2 in 2025–26, **Year 3 in 2026–27**. All three A5 modules are Year 3
electives, so the *directly* applicable specification would be the **2026–27**
one.

**That specification is not publicly available.** The project's research pass
(access date 2 August 2026, recorded in `sources.html` and
`docs/curriculum-report.md`) established that the newest published programme
specification is **2025–26**, and that earlier-year specifications require
contacting Imperial's Quality Assurance team. This is recorded in
`docs/assumptions.md`.

Therefore, throughout this crosswalk:

- **"Cohort-supported core"** means *confirmed in the official 2025–26
  specification and/or Year 3 handbook* — the best available evidence for what
  this cohort's Year 3 electives contain. It is **not** a claim that Imperial
  taught or examined exactly this in 2026–27.
- No topic anywhere in this platform is presented to the learner as
  "definitely examined by Imperial".

### Deliberate, recorded deviation: assessment format

The 2025–26 handbook records the Derivatives assessment as **40% individual
oral examination, 40% individual report, 20% class participation**, and the
other two as **30% individual project, 70% written examination**. Per the
project owner's instruction, this platform is a rigorous *self-study* course
for one learner and does **not** reproduce cohort logistics — no oral
examinations, presentations, group work, class participation or Imperial
assessment weightings. A5 assessments are individual self-study formats only
(timed problem sets, cumulative tests, coding labs, pricing/hedging exercises,
written risk memos). This is a conscious substitution, not an oversight.

---

## 1. Financial Engineering and Stochastic Calculus

- **Official cohort module name:** Financial Engineering and Stochastic Calculus
- **Code / year / term:** BUSI60050 · Year 3 elective · Autumn · 7.5 ECTS
- **Official source used:** Imperial programme specification 2025–26 (L1N3) and
  the Year 3 programme handbook 2025–26, via `data/curriculum-research.json`

**Major confirmed topics → platform lessons**

| Official topic | Covered by |
|---|---|
| optimal-portfolio-choice | owned by IPM L01–L02 (topic ownership, not a hyperlink; FE links to the IPM hub) |
| capm; apt-and-factor-models; cross-section-of-returns | owned by IPM L03 and y2-corporate-finance (topic ownership, not a hyperlink) |
| stochastic-discount-factor | FE L01 (price = E[m × payoff], reconciled with replication) |
| dynamic-programming-intertemporal-risk | FE L02 (optimal stopping / backward induction), y2-operations-research L05 |
| random-walks-brownian-motion | FE L03 |
| ito-calculus | FE L04 |
| girsanov-risk-neutral-measures | FE L05 (change of measure at intuition-plus-formula level) |
| martingales-and-risk-premia | FE L02 (discounted price a martingale under Q) |
| volatility-and-entropy-bounds | volatility bound: FE hub core lesson 1 (derivation, definitions box, formula sheet, equity-premium case study) and IPM L03 (derivation, seven-step worked example, formula sheet, checkpoint); entropy bounds **thin — see below** |
| intertemporal-capm | partially: FE L02 intertemporal choice; ICAPM not developed |

**Confirmed topics still missing or thin:** the *volatility* half of
`volatility-and-entropy-bounds` is fully covered — the Hansen–Jagannathan bound
is derived, worked numerically (tight in a two-state complete market), on both
formula sheets, flashcarded, banked and examined for 3 marks. The *entropy* half
is thin: entropy bounds are named in the module overview and carry a mark in the
timed set's question 3, but are never defined or computed. A full treatment of
the **intertemporal CAPM** is genuinely missing. Both are asset-pricing-theory
strands rather than stochastic-calculus ones; they are recorded here for a later
batch, not silently dropped.

**Natural quantitative deepening:** quadratic variation derived by simulation;
the Black–Scholes PDE derived by delta-hedging and verified numerically against
the closed form; exact-GBM versus Euler–Maruyama discretisation error measured.

**Quant-career enrichment:** Monte Carlo variance reduction (antithetic and
control variates with the variance-reduction factor derived); practical advice
on path counts, seeds and numerical stability. Useful for quant interviews and
desk work; not confirmable from the public module description.

---

## 2. Derivatives and Structured Products

- **Official cohort module name:** Derivatives and Structured Products
- **Code / year / term:** BUSI60048 · Year 3 elective · Spring · 7.5 ECTS
  (the 2025–26 specification prints "Structured Projects"; the handbook uses
  "Structured Products" — the handbook reading is used, as recorded in
  `docs/assumptions.md`)
- **Official source used:** as above

**Major confirmed topics → platform lessons**

| Official topic | Covered by |
|---|---|
| introduction-to-derivatives | DER L01 (forwards, futures, payoff and profit diagrams) |
| no-arbitrage-principle | DER L01 (cash-and-carry, parity, arbitrage trade worked) |
| replication-arguments | DER L02; FE L01 |
| binomial-option-pricing | DER L02 (CRR, multi-step, American, dividends, convergence) |
| risk-neutral-valuation | DER L02; FE L05 |
| black-scholes-model | DER L03; PDE derivation in FE L04 |
| hedging-and-the-greeks | DER L04 (Greeks derived; delta-hedging simulated) |
| structured-products | DER L05 (capital-protected note and reverse convertible decomposed) |
| market-data-applications | DER L03 (implied volatility, smile and surface) |

**Confirmed topics still missing:** none identified.

**Natural quantitative deepening:** implied volatility solved by
Newton–Raphson with bisection fallback; the gamma–theta P&L identity; hedging
error measured across rebalancing frequencies; barrier in–out parity.

**Quant-career enrichment:** issuer margin computed on a structured note;
counterparty, model and liquidity risk treated as first-class limitations.
Standard desk practice; beyond what the public description confirms.

---

## 3. Investment and Portfolio Management

- **Official cohort module name:** Investment and Portfolio Management
- **Code / year / term:** BUSI60051 · Year 3 elective · Spring · 7.5 ECTS
- **Official source used:** as above

**Major confirmed topics → platform lessons**

| Official topic | Covered by |
|---|---|
| portfolio-choice-foundations | IPM L01–L02 |
| capm-and-consumption-capm | IPM L03 (CCAPM stated in SDF form) |
| market-efficiency-debates | IPM L03 (joint-hypothesis problem) |
| alpha-vs-beta | IPM L03 (factor regression collapsing apparent alpha) |
| value-vs-momentum; multi-factor-models | IPM L03 |
| event-studies | IPM L03 |
| interest-rate-risk; yield-curve-analysis | IPM L05 (duration, convexity, immunisation) |
| ml-for-return-prediction | IPM hub core lesson 3 ("Machine learning for return prediction, evaluated honestly"); technique owned by y2-machine-learning |
| behavioural-finance | **thin — see below** |
| liquidity-and-intermediation | **thin — see below** |
| esg-and-sustainable-investing | **thin — see below** |
| arbitrage-strategies | partial (limits to arbitrage in IPM L03–L04) |

**Confirmed topics still missing or thin:** `esg-and-sustainable-investing`,
`behavioural-finance` and `liquidity-and-intermediation` all sit at the same
level — each has a hub learning outcome, a key-definitions entry, a topic
checkbox and passing treatment in the lesson prose, but none is developed into
its own lesson. Recorded as genuine gaps. (Corrected in A7: ESG was previously
listed as "not covered" while the other two were listed as "thin", although the
three have identical treatment on disk.)

**Provenance correction (7 August 2026, G5-G6 repair pass):** the ESG "hub
learning outcome" referred to above is not an Imperial-published outcome.
BUSI60051's Learning Outcomes section in the Year 3 Programme Handbook 2025-26
(p.51) is a single prose paragraph with no bullets and no mention of ESG,
sustainability or the SDGs; ESG is anchored in the module Description only,
which also names "themes related to the UN Sustainable Development Goals". The
platform's four outcome bullets are its own decomposition of that paragraph,
and the ESG bullet in particular is a platform addition — now labelled as such
on the IPM hub. More generally, none of this module's "confirmed topics" above
is a published list item: Imperial publishes no topic list for BUSI60051, so
the table maps the platform's own decomposition of official prose (see
docs/repair/provenance-y3-quant.md §3).

**Natural quantitative deepening:** closed-form GMV and tangency portfolios
derived and verified numerically; the average-variance-plus-average-covariance
decomposition; VaR by three routes reconciled; expected shortfall's closed form
under normality and a worked VaR subadditivity violation.

**Quant-career enrichment:** estimation-error sensitivity demonstrated by
perturbing means; Ledoit–Wolf-style shrinkage and condition numbers;
turnover and transaction-cost modelling with a net-of-cost frontier; Sortino
and information ratios. Directly relevant to buy-side work; beyond what the
public description confirms.

---

## Summary for the learner

All three modules' confirmed topic lists are substantially covered, with four
honest gaps recorded: entropy bounds thin; intertemporal CAPM missing; and
ESG investing, behavioural finance and liquidity/intermediation each referenced
but not developed into their own lessons. Everything beyond the
confirmed lists is either the standard technique needed to actually perform the
core material or recognised quant-practice enrichment — correct and rigorous in
either case, and never presented as certified Imperial content.
