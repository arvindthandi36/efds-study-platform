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

## Phase 6 fixes
Recorded below as they are applied, one entry per confirmed defect, after independent
reproduction. See docs/FIDELITY_REPAIR_VERIFICATION_REPORT.md for the verification
evidence.
