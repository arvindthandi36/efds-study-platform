# Phase 3 repair record — G4: Machine Learning (BUSI50003), Operations Research (BUSI50005), Corporate Finance and Capital Markets (BUSI50004), Databases and Cloud Computing (BUSI50006)

**Job history:** the original G4 authoring agent was killed mid-flight by the 7 August 2026
usage/context stop and produced no report. Its drafts survived on branch
`fidelity-repair-recovery-9a6e30d` and were reconciled onto main on 7 August 2026 after
independent read-only evaluation (completeness, published-bullet mapping, full arithmetic
recomputation, code execution, blind quiz solves, link/id checks). Full evaluation evidence:
`docs/repair/eval/ml.md`, `docs/repair/eval/or.md`, `docs/repair/eval/cf.md`.

## What landed

### Machine Learning (eval/ml.md)
- `content/year-2/machine-learning.html` — hub Core lessons 4–8 (neural networks + SGD;
  dimension reduction/factor analysis; matrix completion; bandits/reinforcement learning with
  an explicit labelled cross-module mapping to Operations Research lesson 5 for Bellman/DP;
  inference after model selection), 6 formula-table rows, 3 quiz questions, checklist
  provenance note with exact verbatim published-bullet quotes.
- `content/year-2/machine-learning/lesson-02-penalised-regression-cv.html` — one-paragraph
  edit pointing at hub Core lesson 8; the evaluator verified the reference accurately
  describes what Core lesson 8 contains (winner's curse, sample splitting), so the DEPENDS
  condition is satisfied by landing both together.
- Evaluation: 61 scalar recomputations + 4 numerical integrations (E[max of k null t-stats]
  0.5642/0.8463/1.1630/1.5388 vs claimed 0.56/0.85/1.16/1.54) all clean; 3/3 blind quiz
  solves agree (indices varied).
- **Fixes applied at landing (4):** Core lesson 6 practice matrix (2,2) entry 3 → 6 — the
  drafted observations admitted NO rank-1 completion and the printed solution contradicted
  the data; with the fix the completion [[4,4,2],[6,6,3],[2,2,1]] follows consistently
  (re-verified independently at landing). Core lesson 7 solution 2's false "(Both bonuses
  grew…)" sentence replaced with the correct 0.6786 → 0.2291 statement (recomputed at
  landing). Stale "three core lessons" resources sentence → "first three core lessons".
  Core lesson 7 provenance label tightened to "the first sentence of Imperial's fifth Module
  Content bullet, verbatim".

### Operations Research (eval/or.md)
- `content/year-2/operations-research.html` — provenance paragraph quoting all four published
  bullets verbatim (incl. Imperial's own "multipleir" typo) plus the non-exhaustiveness
  hedge; all 9 checklist rows tiered honestly; `or-applications` labelled editorial; the
  monte-carlo-simulation bullet served by a new "From running to designing" section plus an
  honest cross-module mapping to fc-integration L09 / FE L05 — both targets read end-to-end
  by the evaluator and confirmed to genuinely serve published LO4.
- Evaluation: ~30 checks; found the drafted paired-design chain used a stipulated s_d=18 and
  a per-day sd "about 60" that the case-study model itself contradicts (seeded 200k-draw
  recomputation: paired sd 24.0, per-day sd ≈99/117).
- **Fixes applied at landing (7):** the full numeric chain corrected — s_d 18 → 24 (with the
  honest provenance clause), SE 0.90 → 1.20, t 2.81 → 2.11, CI [0.77,4.29] → [0.18,4.88],
  n 1,296 → 2,304, independent-streams sentence (sd 60 / SE 4.24 / t 0.60 → sd 100 & 117 /
  SE 7.70 / t 0.33), quiz q6 explain (4.24→0.90 becomes 7.70→1.20). Chain re-verified
  arithmetically at landing. Plus the (G4) job marker on the section label.
- Both new quiz questions blind-solved and agreed before the fix; q6's explain was the only
  number carried from the broken chain.

### Corporate Finance and Capital Markets (eval/cf.md)
- `content/year-2/corporate-finance/lesson-10-free-cash-flow-company-valuation.html` — NEW
  lesson: FCF built line by line from EBIT, project appraisal on FCF, forecast + terminal
  value + WACC company valuation, enterprise-to-equity bridge, risk treatment (unlevered
  comparable beta, sensitivity/scenario, certainty equivalents; decision trees and real
  options explicitly labelled pointer-only). Registered in
  `data/parts/module-y2-corporate-finance-and-capital-markets.lessons.js` + hub roster row.
- `content/year-2/corporate-finance-and-capital-markets.html` — three new core-topic
  sections (objective of the corporation with Fisher separation worked in numbers; financial
  markets and instruments with T-bill and CIP worked examples; CML/tangency extension
  completing the published portfolio-choice bullet's "choosing risk exposure" clause).
- Evaluation: 113 numeric claims recomputed, 0 wrong; 4/4 blind quiz solves agree; both
  "verbatim" quotes byte-match the research doc.
- **Fixes applied at landing (5):** Part 3(a) sentence endorsing idiosyncratic-risk loading
  in the discount rate replaced with the CAPM-consistent statement (+ companion "(justified
  in Part 3)" → "(scrutinised in Part 3)"); quiz id `y2-cf-l10-quiz` → `y2-cf-l10-check`
  (strand convention, renamed before any learner state could key to it); the hub's
  cumulative-test bullet updated to "samples Lessons 1–9 … (the free-cash-flow lesson … is
  not yet sampled)"; "destroys 9-figure wealth" → "destroys real wealth".

## Undone vs the G4 brief (goes to the completion phase)
1. **Databases and Cloud Computing (BUSI50006)** — entirely untouched by the draft; the
   whole sub-scope remains (audit: 8 ded / 2 partial of 10, so expected work is small).
2. Cumulative CF module test does not sample lesson 10 (Phase 5 assessment integration;
   the hub now says so honestly).
3. Coverage bookkeeping for all three modules (proposed entries in the eval reports) —
   applied in the central coverage refresh. NOTE for that step: `tools/gen_coverage.py` has
   no `y2-cf` alias, so CF coverage must come via `docs/coverage-overrides.json` (the
   lessons.js officialTopics declaration is silently inert for this module).

## Gates at landing
`tools/build.py` OK (y2-cf-l10 registered) · `tools/check.py` QC clean ·
`tools/check_rosters.py` clean · `tools/check_duplicates.py` clean ·
`tools/run_code_examples.py` on the five changed pages: 8/8 executed blocks pass.
