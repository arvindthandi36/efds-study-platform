# Phase 3 repair record — G3: Microeconomics 2 (BUSI50001), Macroeconomics 2 (BUSI50008)

**Job history:** the first G3 attempt (wave 1) died mid-stream and its micro-2 edit was
REVERTED for claiming all ten published bullets served while at least two promised sections
did not exist. A second attempt ran in the wave-1 retry and was itself killed by the
7 August 2026 usage/context stop, its drafts surviving on `fidelity-repair-recovery-9a6e30d`
with no report. Both drafts were independently evaluated read-only before landing on
7 August 2026, with the phantom-claim check made explicit. Full evidence:
`docs/repair/eval/micro2.md`, `docs/repair/eval/macro2.md`.

## What landed

### Microeconomics 2 (eval/micro2.md) — the draft is COMPLETE
- The critical check passed: **every section the coverage callout claims exists in the
  draft**, including the two that sank the first attempt (competition policy; moral
  hazard/principal-agent).
- Ten new hub sections, smallest-sufficient form, no new files: Micro-1 recap; monopoly
  pricing (Lerner, third-degree with uniform benchmark, two-part tariff); Stackelberg and
  sequential-move games; repeated games and collusion (grim trigger, δ* = 4/7 three-firm vs
  9/17 duopoly); competition policy (HHI/ΔHHI, 2010 vs 2023 US thresholds, Williamson
  trade-off); general equilibrium and welfare (Edgeworth box, both welfare theorems);
  public goods, Coase and quantity instruments; signalling and screening; moral hazard and
  the principal-agent problem; auctions (four formats, revenue equivalence verified,
  winner's curse). Plus a verified extension solution repairing the audit-flagged Uber
  provenance overreach.
- Evaluation: **201 numeric claims recomputed from first principles, 0 wrong** (incl.
  symbolic identity checks, surplus integrals, Monte Carlo order statistics, and re-running
  the page's pyrunner code). 6/6 new quiz solves agree with stored keys; all 10
  published-bullet quotes match research-y2.md verbatim.
- **Fixes applied at landing (3):** the coverage callout's "every number … was independently
  recomputed in the August 2026 fidelity audit" overstatement (the audit did a six-number
  spot check) replaced with the accurate spot-recompute sentence — mandatory, as it repeats
  the claim-class that got the first attempt reverted; the Spence IC constraint's label
  corrected ("being pooled with L" → "taking no education and being paid as type L" — the
  algebra was already the correct standard constraint); the extension solution's summary
  given the repair-batch label.

### Macroeconomics 2 (eval/macro2.md) — the draft is a COHERENT FIRST HALF
- The recovery record's "macro-2 untouched" note was wrong: +121/−1 lines landed, all
  verified. Delivered: verbatim hedged published framing; dedicated sections for published
  bullet 1 (business-cycle facts — sd 1.212/0.812/3.240, relative volatility 0.67/2.67,
  corr 0.99, lag-1 autocorrelation 0.551, runnable pyrunner matching printed output), the
  facts half of bullet 2 (growth facts — 1.02^150 ≈ 19.5, 30-fold/60yr → 5.8%/yr), and
  bullet 4's discrete-time budget-constraint clause (dynamic and telescoped static forms
  agreeing exactly on a 3-period example, W=300, c=(100,110,121), a₄=0). 45/45 numbers
  recomputed clean; no new quiz questions.
- **The drafted text claimed four sections that were never written** (monetary, fiscal,
  Ramsey, inequality — the phantom-content failure mode, forward-written for work the author
  never reached). **Fixes applied at landing (4):** the learning-order paragraph, the
  coverage-callout bullet mappings, the honest-gap paragraph and the transversality clause
  all rewritten to describe only what exists (Key definitions entries, Taylor-type formula
  row, mini-lesson 2's Ricardian experiment, the problem set's inflation-bias and CRRA-Euler
  questions — each verified to exist) with "a dedicated section is still to be written"
  stated explicitly per topic.

## Undone vs the G3 brief (goes to the completion phase)
1. **Macro-2 second half:** dedicated sections for published bullets 5–7 and the
   description-tier inequality topic — monetary policy (rules vs discretion), fiscal policy
   (taxation/debt/redistribution), Ramsey model, inequality — plus the brief's "graphical"
   analysis (all landed material is numeric/tabular/code).
2. Micro-2: nothing material undone.
3. Coverage bookkeeping for both modules (proposed entries in the eval reports; macro-2's
   monetary/fiscal/inequality/euler-ramsey entries must stay at their current
   partial/uncovered statuses until the second half is written).

## Gates at landing
`tools/build.py` OK · `tools/check.py` QC clean · `tools/check_rosters.py` clean ·
`tools/check_duplicates.py` clean · pyrunner code verified by the evaluators by direct
execution (run_code_examples.py finds no static blocks on these two pages).
