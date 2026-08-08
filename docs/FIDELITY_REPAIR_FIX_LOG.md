# Fidelity repair — fix log

Every content fix applied during the fidelity-repair campaign, with its origin and
verification. Ordering is chronological by landing commit. Fixes applied during the
recovery reconciliation (7 August 2026) were specified by independent read-only
evaluators (docs/repair/eval/*.md), re-verified arithmetically by the orchestrator at
apply time, and landed with gates passing. This log covers fixes to campaign-authored
material; the platform's earlier defect history lives in docs/A6_FIX_LOG.md and the
Stage B fix records.

## G9 reconciliation (commit 43252b6)
- FR-G9-1 · content/year-3/i-explore.html · false "Horizons and STEMM families only"
  claim replaced with the CLCC-sourced position (five named BPES modules barred, rest
  open); provenance/uncertainty callout, coverage note and assessment-conflict sentence
  added. Verified claim-by-claim against docs/repair/research-core-y3.md §6.
- FR-G9-2 · docs/stage-b/fixes-scope-11.md · SUPERSEDED note added over the record that
  had introduced the false BPES claim (honest trail; body preserved unedited).

## G2 reconciliation (commit 610486b)
- FR-G2-1 · accounting lesson 06, quiz Q2 stem · drafted flows (−40,000, +90,000,
  −52,000) admit NO real IRR (discriminant −220), making distractor (b) true against
  the keyed answer; third flow changed to −50,400, giving IRRs of exactly 5% and 20%
  (both verified: NPV(5%) = NPV(20%) = 0).
- FR-G2-2/3 · same lesson · chord-convexity geometry stated backwards twice ("chord
  lies below the curve"); corrected to "above" in the formal-treatment box and
  Solution 2(c).
- FR-G2-4 · same lesson · interpolation display digit 0.3906 → 0.3905 (825.76/2,114.45
  = 0.39053; final 10.78% unaffected).
- FR-G2-5 · DSA hub · "40% of the published assessment is practical" → the published
  split (20% practical tutorial hand-ins + 20% coursework problem sets).
- FR-G2-6 · DSA hub · stale "the previous mini-lessons' question" positional reference
  corrected (Mini-lesson 0 is first on the page).

## G4 reconciliation (commit 8cb68e8)
- FR-G4-1 · ML hub, Core lesson 6 practice · observed matrix admitted no rank-1
  completion and the printed solution contradicted entry (2,2)=3; entry changed to 6,
  making the printed completion [[4,4,2],[6,6,3],[2,2,1]] exactly consistent
  (re-verified independently).
- FR-G4-2 · ML hub, Core lesson 7 solution 2 · false "(Both bonuses grew…)" sentence
  replaced with the correct statement (B's bonus fell 0.6786 → 0.2291; recomputed).
- FR-G4-3 · ML hub, resources · stale "three core lessons" → "first three core lessons".
- FR-G4-4 · ML hub, Core lesson 7 provenance · excerpt relabelled "the first sentence
  of Imperial's fifth Module Content bullet, verbatim".
- FR-G4-5…10 · OR hub, "From running to designing" · the paired-design chain used a
  stipulated s_d=18 and per-day sd "about 60" contradicted by the case-study model
  itself (seeded 200k-draw recomputation: paired sd 24.0, per-day sd ≈99/117). Chain
  corrected end to end: s_d 24 (with provenance clause), SE 1.20, t 2.11, CI
  [0.18, 4.88], n 2,304, independent-streams sentence (sd 100 & 117, SE 7.70, t 0.33),
  quiz q6 explain (7.70 → 1.20). Every figure re-verified at landing.
- FR-G4-11 · OR hub · section label gains the (G4) job marker.
- FR-G4-12 · CF lesson 10, Part 3(a) · sentence endorsing idiosyncratic-risk loading in
  the discount rate replaced with the CAPM-consistent statement; companion "(justified
  in Part 3)" → "(scrutinised in Part 3)".
- FR-G4-13 · CF lesson 10 · quiz id y2-cf-l10-quiz → y2-cf-l10-check (strand
  convention; renamed before any learner state existed).
- FR-G4-14 · CF hub · cumulative-test bullet made honest about lesson-10 sampling
  (superseded by FR-P5-1, which added the sampling).
- FR-G4-15 · CF hub, objective-of-the-corporation Solution 2 · invented "9-figure
  wealth" magnitude → "real wealth".

## G8 reconciliation (commit 2ed0db0)
- FR-G8-1 · climate hub, Lesson D · "more than three times their current pace" → "about
  2.6 times" (7/2.7 = 2.59).
- FR-G8-2 · climate hub, checklist provenance · false double uniqueness claim
  (BUSI60050 also has no hedge; BUSI60012's hedge wording differs) narrowed to the
  five group-B electives with the wrong parenthesis removed.
- FR-G8-3 · climate hub, assessment · "(Coursework) tag" uniqueness clause deleted
  (BUSI60054's official line also carries one).
- FR-G8-4/5 · behavioural hub, Core lesson 4 + quiz Q6 explain · invalid certainty-
  effect quantification (called 0.89→1 "a move of 0.01"; bogus thirty-four-fold figure
  from unequal steps) rebuilt on equal steps: 1−w(0.99)=0.0884 vs w(0.11)−w(0.10)=
  0.0089, "roughly ten-fold" (w(0.99)=0.9116 re-verified). Answer keys unaffected.
- FR-G8-6 · behavioural hub, Core lesson 5 solution 2 · 11.47 → 11.46 units
  (2.25×(100^0.88−90^0.88)=11.465).
- FR-G8-7 · text-mining hub, Lesson D step 4 · false "(−3,3) is the same for both word
  pairs" claim replaced with the accurate offset statement (tighten→ease = (−3,2)).
- FR-G8-8/9 · text-mining hub, Lessons E and F provenance · two quotes presented as
  verbatim that the research doc does not contain, relabelled as paraphrase with the
  genuine verbatim fragments.
- FR-G8-10 · text-mining hub, Lesson E · "at least 1.98" → "about 1.98" (true minimum
  1.4√2 = 1.9799).
- FR-G8-11 · M&A hub · REJECTION: drafted learning-order sentence claiming Core
  lessons 4–6 existed (they did not — phantom content); main's wording restored. The
  real Core lessons 4–7 were later authored in the completion batch.

## G3 reconciliation (commit 78db77e)
- FR-G3-1 · micro-2 hub, coverage callout · "every number … independently recomputed in
  the August 2026 fidelity audit" overstatement (the audit spot-checked six numbers)
  replaced with the accurate sentence.
- FR-G3-2 · micro-2 hub, Spence section · IC constraint label corrected ("being pooled
  with L" → "taking no education and being paid as type L"; the algebra was already
  the standard constraint).
- FR-G3-3 · micro-2 hub, Uber case study · extension solution summary gains the
  repair-batch label.
- FR-G3-4…7 · macro-2 hub · four references to never-written monetary/fiscal/Ramsey/
  inequality sections (phantom content) excised: learning-order paragraph, coverage-
  callout mappings, honest-gap paragraph, transversality clause — each rewritten to
  name only artefacts verified to exist, with explicit "a dedicated section is still
  to be written" statements. (Those sections were later genuinely authored in the
  completion batch and the statements updated.)

## Phase 5 (commit 9ea2529)
- FR-P5-1 · CF cumulative module test · LESSON 10 FCF question added (£60,000,
  verified); mark scheme 40/14 → 43/15; header and hub bullet updated.
- FR-P5-2 · climate hub, Lesson E · missing practice question + verified solution
  added (£31.22/t peatland annuitisation).

## Phase 6 fixes (8 August 2026)
Thirteen independent read-only verifiers (docs/repair/phase6-verification/*.md) checked
all campaign-authored content not previously verified by a non-author: ~1,000 numbers
recomputed, all runnable code executed (incl. 5/5 R blocks under Rscript), 87/87 blind
quiz solves agreed with stored keys. Verdicts: 5 scopes CLEAN, 8 with defects. Confirmed
defects fixed:

- FR-P6-1 · R-strand lesson 05 · false claim that the hub's reproducibility mini-lesson
  outlines "statistical procedures in R" (it does not; coverage records the topic
  uncovered) — Next-action sentence corrected to state the topic remains uncovered.
- FR-P6-2 · same · Related-lessons credit "the Python translation and a runnable block"
  for hub mini-lesson 2 (its worked example is hand arithmetic verified in Python; the
  only runnable block is in mini-lesson 1) — corrected.
- FR-P6-3 · same · "nearly two-thirds of the mean" → "more than half" (9.9274/17.625 =
  0.563).
- FR-P6-4 · Econometrics 2 lesson 08 · 1.171675 → 1.171674 (2.04^(2/9), both
  occurrences; L=4 unchanged); "differs by a factor of two" → "nearly a factor of
  three" (the central example's own contrast is 2.8×).
- FR-P6-5 · Advanced Macroeconomics hub, UIP box · E was defined "foreign currency per
  pound" while the formula and both computed answers require pounds per unit of foreign
  currency; definition corrected and the overshooting clause reworded ("the pound
  jumping up in value today (E falling below its anchor)"). Verified: E = 1.20/1.024 =
  1.1719 below the anchor is appreciation under the corrected convention.
- FR-P6-6 · Development Economics, Core lesson 8 · Bloom et al. (QJE 2013) India
  textile RCT effect corrected from "roughly a tenth" to the published 17% first-year
  effect; the clustered-assignment note gains its missing (G7) batch tag.
- FR-P6-7 · Macro-1 lesson 01 · provenance overclaim (production/income approaches and
  CPI never appeared in problem sets) corrected in the provenance box and the authoring
  comment; lesson 03's "one problem-set question" → "two problem-set part-questions".
- FR-P6-8 · Macro-1 lesson 03, worked example 2 · exact Fisher form applied to the
  approximate inflation (5.05%) was inconsistent with Practice 2's exact-π convention;
  corrected to the fully exact chain 1.015×1.03415 = 1.04966 → 4.97%. Correction note
  added to phase3-G1.md, which shared the flaw.
- FR-P6-9 · data/curriculum-research.json · handbookLocation off by one for three Year 1
  modules (evidence: research-y1.md cites p.37 for BUSI40007 four times and fixes p.34
  as the Spring contents page): BUSI40005 → S3 p.35, BUSI40006 → S3 p.36, BUSI40007 →
  S3 p.37. Also BUSI60050 nonExhaustiveWording "12 flat topics" → "13 since the August
  2026 repair".
- FR-P6-10 · ES1 hub · four wording defects: "case study above" (it is below) →
  "later on this page"; lessons D and F provenance lists missed the learning-order
  paragraph mentions; callout mis-attributed emotional regulation to LO4 (it traces to
  the description and LOs 2 and 5). Same corrections mirrored into phase3-G2-es1.md;
  the source error in research-y1.md flagged with a dated correction note.
- FR-P6-11 · Big Data lesson 02 · quiz q1 explain "0.0286⁻¹-style weights" corresponds
  to no quantity in the described slip → "0.035⁻¹-style weights"; provenance quote
  restores the official serial comma ("geospatial, text, and other data sources").
  Lesson 07: "five decimal places" → "four" (baseline 100.000014).
- FR-P6-12 · phase3-G7.md · formula-row counts corrected (6 → 5 adv-macro; health 6 → 5
  attributable, dev 5 → 4) with dated notes.
- FR-P6-13 · coverage layer · stale pre-repair entries corrected for the modules whose
  repairs pre-dated the 16-report coverage refresh (econ-2 dynamic-causal-effects and
  time-series keys; adv-macro; IO/health/dev-econ 13 entries; macro-1/probstat) and the
  carbon-capture hubEvidence note updated for the Phase 5 practice question. All
  upgrades cite their verification artefacts; conservative-to-true direction only.

## Final consistency check (8 August 2026)
- FR-FC-1 · coverage layer · the final coverage consistency sweep found a
  map-generation gap pre-dating the campaign: 51 audit-DEDICATED topics of Stage-A
  modules (CF, ML, OR, Derivatives, FE, IPM + one R-strand key), whose lessons pre-date
  the officialTopics convention and had no override, were silently defaulting to
  "uncovered". All 51 resolved against the audit's per-topic ratings with the recorded
  honest gaps applied as caps: 38 → substantively_taught (26 distinct lesson ids
  verified in generated.js; Stage B verification cited), 6 → partially_taught per
  audit PARTIAL ratings, 7 kept uncovered with curated honest notes (FE ICAPM and
  cross-section, IPM ESG/behavioural/liquidity/arbitrage, R-strand statistical
  procedures). Final map: 282/42/4/8/48/2 over 386 topics, validator clean.

Verifier findings NOT acted on (classified false-positive/optional/accepted-convention):
the rounding-convention notes (−1.89% unrounded-operands convention; 3% vs 3.09%;
t 1.7 vs 1.72), the l02/l03 style rewording suggestions, the legacy raw-< spans in the
P&S hub's pre-existing mini-lessons (parse correctly; hygiene backlog), the systemic
260-char hubEvidence truncation (pre-existing pipeline behaviour), and the LO-paraphrase
quoting convention shared with previously integrated lessons.
