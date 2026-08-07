# Phase 5 — assessment integration check (7 August 2026)

**Method.** For every official topic repaired in this campaign (Phases 2–3 including the
recovery reconciliation and the completion batch), the existing assessment artefacts were
checked before anything was added: inline practice with solutions, hub/lesson quiz items,
problem-set questions, qbank items, and timed sets. The wave house rules required every
repaired major topic to ship with practice and quiz coverage, and the sixteen
evaluation/completion reports confirm this held: micro-2 (6 quiz Qs + per-section practice),
macro-2 (4 + 4 quiz Qs, practice in all seven new sections), ML (3), OR (2 + 3 practice),
DSA (5 + hub practice), accounting lesson 06 (6-question quiz + solutions), CF lesson 10
(4), climate (3), behavioural (3), text-mining (3), ES1 (4), Big Issues (3 + PS Q6
retained), DB (2), M&A (5), Big Data lessons 02/07 (10). No redundant MCQs were added on
top of these.

**Genuine gaps found: two. Both repaired minimally.**

1. **CF cumulative module test did not sample lesson 10** (flagged at G4 landing; the hub
   said so honestly). Repair: one 3-mark LESSON 10 numeric appended to
   `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js`
   (FCF = EBIT(1−τ) + D − Capex − ΔNWC = 120,000×0.75 + 30,000 − 45,000 − 15,000 =
   £60,000 — verified; distinct numbers from every y2-cf-l10-check item). Mark scheme
   updated 40/14 → 43/15; file header updated NINE → TEN; hub bullet updated to "samples
   all ten lessons" with the question count corrected to 15.
2. **Climate Core lesson E (carbon capture) had no practice or quiz item** — the one
   repaired topic with no assessment at all (flagged in eval/climate.md as "thinnest of
   the six"). Repair: one computational practice question + solution added in-page
   (30-year annuity factor at 5% = 15.3725; £2,400/15.3725 = £156.12/ha-yr; ÷5 t =
   £31.22/t — verified; merit-order placement + two quality risks for interpretation).
   The module quiz already gained a Kaya, a Jensen and an EAL item in G8; a fourth quiz
   item was judged redundant.

**Checked and deliberately NOT added** (minimum-necessary rule):
- ES1 / behavioural / Big Data module qbank-flashcard top-ups for the new sections —
  flagged by their reports as optional polish; per-lesson/hub quizzes and practice carry
  the assessment load; adding bank items now would be volume, not rigour.
- Module tests for modules that never had one — out of campaign scope; the platform's
  standing assessment inventory (79 problem sets, 18 timed exams before this campaign)
  is unchanged in structure.

Both additions are labelled "August 2026 repair batch (Phase 5 assessment check); pending
independent verification" and fall inside Phase 6's verification net.
