# Fidelity repair — independent verification report

**Closed 8 August 2026.** Every substantive piece of content authored during the
fidelity-repair campaign has been verified by at least one agent that did not author it.
This report indexes the evidence; the fixes it produced are logged per defect in
docs/FIDELITY_REPAIR_FIX_LOG.md.

## Verification architecture

Three layers, all read-only with respect to the content they checked:

1. **Recovery-draft evaluation (7 August 2026)** — before any recovery-branch draft was
   landed, ten evaluators (one per draft scope) performed completeness checks,
   published-bullet mapping, full arithmetic recomputation, code execution, blind quiz
   solving and link/id checks. Their reports are `docs/repair/eval/*.md`; their named
   fixes were applied at landing and re-verified by the orchestrator. Because the
   drafts' authors were killed sessions and the evaluators were fresh agents, this
   layer discharges the independence requirement for everything it covered.
2. **Phase 6 verification (8 August 2026)** — thirteen verifiers covered everything the
   evaluation layer did not: the pre-recovery campaign content (R-strand lesson 05,
   Econometrics 2 lesson 08, FE Core lesson 4, the G7 sections across four Year 3
   hubs, the G1 macro-1 lessons and probability-statistics mapping) and the six
   completion-phase scopes plus the Phase 5 additions. Reports:
   `docs/repair/phase6-verification/*.md`.
3. **Orchestrator landing checks** — every landing was preceded by phantom-claim
   greps (all claimed sections verified to exist on disk), registration three-way
   checks (file ↔ registry ↔ roster), and gates (build, check.py, rosters,
   duplicates, code execution, KaTeX hazard scan), with key fix arithmetic
   re-verified by hand.

## Aggregate results

| Layer | Scopes | Numbers recomputed | Code blocks run | Blind quiz solves | Disagreements |
|---|---|---|---|---|---|
| Recovery evaluation | 10 | 740+ | all runnable (Python) | 35 | 1 (defective stem, fixed pre-landing) |
| Phase 6 | 13 | ~1,000 | all runnable (Python + 5/5 R) | 87 | 0 |

- **Not one stored answer key anywhere in the campaign-authored corpus disagrees with an
  independent solve** after the single pre-landing stem fix (accounting lesson 06 Q2,
  whose drafted numbers admitted no real IRR).
- Phase 6 verdicts: 5 scopes CLEAN (FE Core lesson 4, Big Issues D–F, Databases, M&A
  core lessons 4–7, Macro-2 second half), 8 with defects — 12 confirmed content/record
  defects plus one data-layer staleness class, all fixed (FR-P6-1…13); every other
  finding classified false-positive / optional / accepted-convention with reasons in
  the fix log.
- The two prior same-programme re-verifications (G5-G6 §7; the G7 addendum) were
  superseded by genuinely independent Phase 6 passes; both were confirmed accurate
  except two bookkeeping counts (formula-row counts in phase3-G7.md, corrected).

## Defect profile across the whole campaign

Verification found the campaign-authored mathematics essentially sound — recomputation
agreed with the printed value in ≈99.7% of checks and every seeded simulation and code
block reproduced byte-for-byte. The confirmed defects were dominated by:

1. **Overstated or false prose claims about the platform itself** (phantom sections,
   coverage overclaims, "verified in the audit" inflation, false uniqueness claims) —
   the exact failure modes the reconciliation was designed to catch; all excised or
   corrected before/at landing.
2. **Convention inconsistencies** (UIP exchange-rate direction; exact-vs-approximate
   Fisher chains; chord-convexity direction) — locally plausible, globally
   inconsistent; all corrected to the internally consistent convention.
3. **Single-digit slips** in display arithmetic (0.3906/0.3905, 1.171675/1.171674,
   11.47/11.46) with conclusions unaffected.
4. **Provenance drift** (unverifiable "verbatim" quotes, off-by-one page citations,
   a dropped serial comma in an official quote) — all realigned with the research
   record, or the research record corrected where it was the party at fault.

## Coverage-layer verification

The coverage map's claims were verified in both directions: every hubEvidence sentence
for repaired topics was checked against the actual files (Phase 6 protocol item 6), and
the staleness found for repairs pre-dating the 16-report refresh (Econometrics 2,
Advanced Macro, IO/Health/Development, Macro-1/Prob-Stats) was corrected in the final
coverage pass with citations to the verifying artefact for each upgrade. Final state:
`python3 tools/check_coverage.py` clean over all 386 topics; no orphan override keys;
no status outside the six-value vocabulary.

## What verification does NOT claim

- Real-world anchors in qualitative material (named experiments, attributed empirical
  magnitudes) were checked against the verifiers' knowledge of the literature and the
  platform's research record, not against re-retrieved primary sources; they are
  hedged and attributed in-page.
- No claim of lecture-by-lecture equivalence with any Imperial delivery is made or
  verified — the platform's standing honesty boundary.
- Pre-campaign content (Stage A/B material) retains its Stage B verification status
  (100% page and quiz coverage as of 5 August 2026) and was not re-verified here
  except where campaign edits touched it.
