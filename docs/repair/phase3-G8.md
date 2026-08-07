# Phase 3 repair record — G8: Climate Change (BUSI60020), Behavioural (BUSI60047), Text Mining (BUSI60012), M&A/PE (BUSI60052), Big Data strand (BUSI60054)

**Job history:** the original G8 authoring agent was killed mid-flight by the 7 August 2026
usage/context stop and produced no report. Its drafts survived on branch
`fidelity-repair-recovery-9a6e30d` and were reconciled onto main on 7 August 2026 after
independent read-only evaluation. Full evidence: `docs/repair/eval/climate.md`,
`docs/repair/eval/behavioural.md`, `docs/repair/eval/text-mining.md`; the M&A fragment was
verified inline against `docs/repair/research-y3-econ-b.md` §7.

## What landed

### Economics and Finance of Climate Change (eval/climate.md)
- Hub Core lessons D–I: Kaya identity (worked +1.3%/yr and the −7%/yr inversion), carbon
  capture and the merit order (£8.87/t forestry annuitisation), climate policy and trade
  (leakage, BCA, worked 25%→75 Mt and £72/t cement), IAM uncertainty (Jensen 2.49% vs 2.68%,
  Weitzman fat tails), physical-risk quantification (EAL, £1.2m→£2.4m, adaptation NPV
  +£5.16m), climate finance + green instruments (SLB step-up PV £5.14m).
- Evaluation: 53 numeric claims, 52 correct; 3/3 blind quiz solves agree.
- **Fixes applied at landing (3):** "more than three times their current pace" → "about 2.6
  times" (7/2.7 = 2.59, re-verified); the "Uniquely among the Year 3 business electives …
  no hedging preamble" uniqueness claim narrowed to the five group-B electives with the
  wrong quoted-phrase parenthesis removed (BUSI60050 also has no hedge; BUSI60012's hedge
  wording differs); the "(Coursework) tag" uniqueness clause deleted (BUSI60054's official
  line also carries one).

### Behavioural and Experimental Insights (eval/behavioural.md)
- Hub Core lessons 4–6 mapping 1:1 onto Imperial's six named topics: behavioural decision
  theory (Allais contradiction as algebra, certainty effect quantified, heuristics-and-biases
  block), mental accounting (hedonic editing at TK-92 parameters, house money, disposition),
  reciprocity (BDM trust game with Fehr–Schmidt guilt, gift exchange); checklist provenance
  honouring the loss-aversion-slug notes; the "70% written examination" over-specification
  fixed to bare "70% Examination".
- Evaluation: 45 numeric claims, 43 correct; 3/3 blind quiz solves agree.
- **Fixes applied at landing (3):** the certainty-effect quantification was invalid — it
  called 0.89→1 "a move of 0.01" and derived a bogus thirty-four-fold figure from unequal
  steps; replaced with the equal-step framing 1−w(0.99)=0.0884 vs w(0.11)−w(0.10)=0.0089
  ("roughly ten-fold"; w(0.99)=0.9116 re-verified at landing), in both the worked example
  and quiz Q6's explain (answer key unaffected); rounding 11.47 → 11.46.

### Text Mining in Economics and Finance (eval/text-mining.md)
- Hub Core lessons D–F: word embeddings built by hand (co-occurrence vectors, IDF-weighted
  cosines, analogy arithmetic), unsupervised topic methods (one full verified k-means
  iteration, topic-model reading rules), critical reading of text-mining claims + a worked
  EPU-style index (85.7/107.1/107.1) anchoring the policy-text branch; checklist provenance
  honouring the document-term-matrix slug notes; "70% written examination" fixed.
- Evaluation: 42 numeric claims, 41 correct; 3/3 blind quiz solves agree.
- **Fixes applied at landing (4):** the false "(−3,3) is the same for both word pairs" claim
  replaced with the accurate offset statement (tighten→ease is (−3,2), cosine 0.9806); two
  quotes presented as verbatim that the research doc does not contain re-labelled as
  paraphrase-with-verbatim-fragments; "at least 1.98" → "about 1.98" (true minimum 1.4√2 =
  1.9799).

### Mergers, Acquisitions and Private Equity (verified inline)
- **Landed:** the checklist-provenance paragraph only — every claim verified against
  research-y3-econ-b.md §7 (five verbatim bullets under "Topics will include:", one-sentence
  module description, "synergies" in no official text, LO2/LO4 anchoring of the two extra
  rows, no published prerequisites).
- **REJECTED:** the drafted learning-order sentence claiming "Core lessons 4 and 1 … then 5,
  2, 6 and 3" and "Core lessons 4–6 were added in the August 2026 repair batch" — the
  recovery hub contains only Core lessons 1–3; the claimed lessons were never written (the
  phantom-content failure mode). Main's original sentence restored.

## Undone vs the G8 brief (goes to the completion phase)
1. **M&A substantive repairs** — the published bullets at mention-only still need hub
   teaching (the drafted sentence claimed it falsely; nothing real existed to salvage).
2. **Big Data strand completion (BUSI60054)** — entirely untouched by the draft: the 2–3
   further lessons/hub sections for the remaining published bullets, and the restoration of
   lesson-01's de-linked sibling links, all remain.
3. Behavioural: the three genuinely-partial topics (applications, experimental design,
   interpreting evidence) stay partial — the audit's named gaps (power/sample-size,
   multiple testing) untouched.
4. Text-mining: Lessons D–F carry no runnable code block (A–C each have one; LO4 is
   code-centred) — recorded for the completion phase to weigh.
5. Coverage bookkeeping — proposed entries in the three eval reports, applied centrally.

## Gates at landing
`tools/build.py` OK · `tools/check.py` QC clean · `tools/check_rosters.py` clean ·
`tools/check_duplicates.py` clean · `tools/run_code_examples.py` on the three
code-bearing changed pages: 3/3 executed blocks pass.
