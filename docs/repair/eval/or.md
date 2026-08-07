# Evaluation report — scope "or" (Job G4, OR portion)

Draft under evaluation: `content/year-2/operations-research.html` (hub; the only file in this scope).
Draft source: `/private/tmp/claude-501/-Users-arvindthandi/d6d45c67-d212-406a-8d4b-a87204feab0f/scratchpad/recovery-snapshot/files/content/year-2/operations-research.html`
Diff: `.../recovery-snapshot/diffs/content_year-2_operations-research.html.diff` (77 lines; ~46 added / 5 removed — matches the brief's "+51" scale).
Main baseline: `/Users/arvindthandi/efds-study-platform/content/year-2/operations-research.html` (436 lines; draft 479).

**Verdict: LAND_WITH_FIXES** — one factual defect in the new "From running to designing" section (a stipulated per-day profit sd of "about 60" and s_d = 18 that do not match the newsvendor model the section claims to continue), with a 6-edit exact fix supplied. Everything else — provenance quotes, checklist relabelling, cross-module mapping, all other arithmetic, both new quiz questions, HTML/JSON integrity, links — checks out.

## 1. Completeness

- Independent `diff` of main vs draft reproduces the supplied .diff exactly: the only changes are (a) annotations on the `monte-carlo-simulation` and `or-applications` checklist rows, (b) a new "Provenance of this checklist" paragraph, (c) a reworded mini-lessons paragraph, (d) two questions appended to the hub quiz, (e) a new section "From running to designing: comparing policies with error bars". No other content touched.
- File ends properly (`</html>` at line 479); final section complete; no truncation.
- Custom `html.parser` balance check: **zero tag-balance errors, zero unclosed tags at EOF** (script: `.../scratchpad/or-check-html.py`).
- The single `<script type="application/json">` quiz block **parses**; id `y2-operations-research-quiz`, 7 questions (5 pre-existing + 2 new).
- No lesson added, so no three-way lesson/registry/roster consistency to check; no `data/parts/*.lessons.js` change for this module in the draft set.
- Phantom-content check: the draft sentence "extended by the simulation-design section that follows it (added in the August 2026 repair batch), and taught as a full technique across two cross-referenced lessons mapped there" — the section exists (draft line 393) and both mapped lessons exist on main (see §5). The claim "seven decompose the four bullets; nine rows" — counted: 9 checklist rows, rows 1–7 decompose the 4 published bullets. Correct.

## 2. Curriculum mapping

Official evidence: `docs/repair/research-y2.md` §BUSI50005 (lines 327–352) and `officialProvenance` for `y2-operations-research` in `data/curriculum-research.json`.

Verbatim-quote fidelity — all seven quotes in the draft's provenance paragraph and section header match the research doc exactly:
1. "The formulation of linear programs and their solution via the Simplex algorithm" — match.
2. "The formulation of integer programs (IPs) and modeling via binary decision variables. Solution of IPs via branch-and-bound" — match.
3. "Lagrange multipleir [sic] methods for solving constrained optimisation problems" — match, including the handbook typo the research doc flags.
4. "An introduction to dynamic programming (DP) and the Bellman equation for modeling sequential decision making" — match.
5. Description hedge "an introduction to some of the main tools of OR including linear and integer programming, dynamic programming and Monte-Carlo methods" — exact fragment of the published description.
6. LO4 "Run a Monte-Carlo simulation" — match.
7. Programme-level outcome "Formulate and solve different classes of optimisation problems via software" — match.

- "only **four** bullets (Year 2 Programme Handbook 2025-26, p.37)" — matches research doc ("only 4 bullets", #16 p.37) and `officialProvenance.handbookLocation`.
- "recorded 7 August 2026" — matches `officialProvenance.retrieved: 2026-08-07`.
- Checklist labels match per-topic provenance in the JSON: `monte-carlo-simulation` = official_paraphrase → draft "(no Module Content bullet; official via the description and learning outcome 4)"; `or-applications` = editorial → draft "(editorial — from the description's motivating sentence, not a published teaching topic)". This is exactly the correction the brief ordered, and the research doc's characterisation ("motivational framing only"; "framing, not a stated teaching topic") is not overstated.
- House labels: new section carries "Authored in the August 2026 repair batch; pending independent verification." — matches the established phrasing used in ~10 other repaired files. (Optional consistency nit: most precedents append the job letter, e.g. "(G1)", "(G7)"; this one omits "(G4)".)
- No overstated coverage claims found EXCEPT the numeric issue in §3. The claim that fc-integration L09 "teaches everything published learning outcome 4 asks" was verified against the lesson itself (§5) and holds — LO4 is only "Run a Monte-Carlo simulation" and L09 teaches the estimator, SE, CI, inverse-transform sampling and an option priced by simulation with 9 solution blocks.
- Pre-existing (unchanged) hub LO "Design and run Monte Carlo simulations" is a paraphrase adding "Design and" to Imperial's LO4; already flagged inside `officialProvenance.learningOutcomes.outcomesNotPublishedByImperial`. Not part of this diff; no action required, and the new section's provenance line states LO4 verbatim so the reader can see the difference.

## 3. Correctness — every numeric claim in NEW content recomputed (python3)

Scripted first-principles checks — 20/20 OK:

| # | Claim | Computed | Status |
|---|---|---|---|
| 1 | q5 SE = 12/√144 = 1.0 | 1.0 | OK |
| 2 | q5 t = 2.5/1.0 = 2.5 | 2.5 | OK |
| 3 | q5 explain wrong-path t = 0.21 | 0.2083 | OK |
| 4 | q5 2.5 > 1.96 | true | OK |
| 5 | Step 2 SE = 18/√400 = 0.90 | 0.90 | OK (given stipulated 18) |
| 6 | Step 3 t = 2.53/0.90 = 2.81 | 2.8111 | OK |
| 7–9 | CI [0.77, 4.29], excludes 0 | [0.766, 4.294] | OK |
| 10–11 | Step 4 SE = √(60²/400·2) = 60√(2/400) = 4.24 | 4.2426 | OK (given "60") |
| 12 | Step 4 t = 2.53/4.24 = 0.60 | 0.5967 | OK |
| 13 | Step 5 n = (18/0.5)² = 1,296 | 1296 | OK |
| 14–17 | Sol 1: SE 1.0, t 1.2 < 1.96, n = 1,600, "sixteen times" | all | OK |
| 18–19 | Sol 2: −ln(0.5) = 0.6931; X = 6.93 | 0.693147; 6.9315 | OK |
| 20 | q6 explain "SE falls 4.24 → 0.90" | consistent with example | OK internally |

Also verified: Var(d̄) = (σ_A²+σ_B²−2σ_AB)/n formula (correct); "nine rows / seven decompose" counts; checked the referenced pre-existing newsvendor block by running its code verbatim — seeded output reproduces exactly (best q = 95; 322.82; 320.29; fractile 0.40; 40th pct 94.9; gap 95-vs-100 = **2.53**, the figure the new section reuses).

**DEFECT (the one wrong claim).** Simulating the case-study model itself (price 10, cost 6, D ~ N(100,20), 200,000 draws, the section's own definition d_i = π_i(95) − π_i(100)):
- sd of daily profit at q=95: **99.4**; at q=100: **116.6** — the draft's Step 4 asserts "each day's profit having standard deviation about **60**" as a fact of "the same comparison". Wrong by ~40–50%.
- sd of the paired differences: **24.0** — the draft's Step 1 stipulates s_d = **18** ("suppose…", so hedged, but presented as continuous with the case study whose gap 2.53 it deliberately matches).
- corr(π(95), π(100)) = 0.988 — the "highly correlated" claim is right.
Consequences under true values: paired SE = 1.20, t = 2.11 (> 1.96, conclusion survives, more marginal); independent SE = 7.70, t = 0.33 (conclusion survives, stronger). The section's h3 says "Worked example **(verified)**" — with model-inconsistent inputs that label overstates. Fix supplied below; the replacement set is internally consistent (implied ρ = 0.9877 vs empirical 0.9879).

## 4. Blind quiz solves (2 new questions)

Procedural caveat: I had already read the full file for §1 before extraction, so the blind protocol is procedural rather than epistemic; solves were nonetheless done independently from the stems.

- q5 (numeric, stem: n=144, d̄=2.5, s_d=12, compute t): my solve SE = 12/12 = 1.0, **t = 2.5**. Stored: 2.5 (tol 0.01). **Agree.**
- q6 (mc, CRN rationale): my solve — choice 3 (reduces variance of the difference; shared shocks cancel). Stored: 3. **Agree.** Distractors 0/1/2 all genuinely false.
- Hygiene: both mc patterns arrays length 4 == choices length; null at the answer index; answer indices in range. MC answers across the quiz now 1, 1, 3 — varied. Pattern slugs used ("algebra-slip", "probability-misinterpretation", "conditions-ignored") all exist in `data/mistake-patterns.js`.
- Duplication: OR qbank (`data/generated.js` module block) has a different MC-SE item (n=2500, s=5); no CRN or paired-t item exists there — the "distinct in every question" disclaimers in `assessments.js`/`generated.js` remain true.

## 5. Links + ids (tree as it would exist after landing)

- `../foundation-companion/integration/lesson-09-monte-carlo-finance.html` → exists on **current main**; not touched by any draft in the recovery set. Content verified: estimator + SE (s/√N) with worked CI, inverse-transform sampling section, European call priced by MC and checked against Black–Scholes (6.7185 vs 6.7048), practice questions with 9 solution blocks. **Genuinely serves LO4** — mapping claim accurate.
- `../year-3/financial-engineering-and-stochastic-calculus/lesson-05-risk-neutral-valuation-monte-carlo.html` → exists on current main; not in the draft set. Content verified: antithetic variates (measured efficiency 1.993× vs predicted 1.987) and control variate (8.386× measured vs 8.386 predicted), statistical vs discretisation error separated, sample-size/paths arithmetic. The draft correctly frames it as "beyond this module's level / professional continuation", not as coverage. **Genuinely serves the mapping.** No DEPENDS on other drafts.
- No new ids or slugs. Quiz id `y2-operations-research-quiz` pre-exists in `docs/id-baseline.json` (quizIds); topic slugs `monte-carlo-simulation`, `or-applications` pre-exist in topicSlugs; file path pre-exists in files. No collisions possible.

## 6. Brief conformance

Delivered:
1. "OR 4 published + hedge" — the provenance paragraph records exactly 4 published bullets (verbatim, with the [sic] typo preserved) plus the non-exhaustiveness hedge, and honestly tiers all 9 checklist rows. Done.
2. "monte-carlo-simulation … may map to fc-integration L09 / FE L05 if the content genuinely serves it — verify before mapping" — draft maps to both; this evaluation independently verified both targets serve the published bullet/LO4. Done (assuming the original author verified; the mapping is in any case correct).
3. "or-applications … label editorial" — done, inline on the checklist row and in the provenance paragraph.

Undone / left open:
- `docs/coverage-overrides.json` was NOT updated: `data/coverage.js` still records `y2-operations-research/monte-carlo-simulation` and `or-applications` as "uncovered / no curated decision recorded", which after landing will contradict the hub. Proposed entries in §8.
- The brief's ellipsis ("OR 4 published + hedge; ...") hides unknown further instructions; nothing in the visible portion is unaddressed.
- The author produced no report (given); this document substitutes.

## 7. Required fixes (LAND_WITH_FIXES)

All in `content/year-2/operations-research.html` (line numbers per draft file). Edits 1–5 in the "From running to designing" section; edit 6 in the quiz JSON (q6 explain). Replacement numbers verified in python3 and internally consistent.

1. Line 398 (Step 1): old fragment `\(s_d=18\)` → new `\(s_d=24\) — the value the case-study model itself produces on a long run`.
2. Line 399 (Step 2): old `=18/\sqrt{400}=18/20=0.90\)` → new `=24/\sqrt{400}=24/20=1.20\)`.
3. Line 400 (Step 3): old `t=\bar d/\operatorname{SE}=2.53/0.90=2.81&gt;1.96\), and the 95% confidence interval \(2.53\pm1.96\times0.90=[0.77,\;4.29]\)` → new `t=\bar d/\operatorname{SE}=2.53/1.20=2.11&gt;1.96\), and the 95% confidence interval \(2.53\pm1.96\times1.20=[0.18,\;4.88]\)`.
4. Line 401 (Step 4): old `each day's profit having standard deviation about 60, and the standard error of the difference becomes \(\sqrt{60^2/400+60^2/400}=60\sqrt{2/400}=4.24\) — the same comparison gives \(t=2.53/4.24=0.60\)` → new `each day's profit having standard deviation about 100 (ordering 95) and 117 (ordering 100), and the standard error of the difference becomes \(\sqrt{100^2/400+117^2/400}=7.70\) — the same comparison gives \(t=2.53/7.70=0.33\)`.
5. Line 402 (Step 5): old `n=(s_d/\operatorname{SE})^2=(18/0.5)^2=1{,}296\) days` → new `n=(s_d/\operatorname{SE})^2=(24/0.5)^2=2{,}304\) days`.
6. Line 359 (quiz q6 explain): old `the worked example's standard error falls from 4.24 to 0.90` → new `the worked example's standard error falls from 7.70 to 1.20`.

Optional (non-blocking): append the job marker per precedent — line 394 old `Authored in the August 2026 repair batch; pending independent verification.` → new `Authored in the August 2026 repair batch (G4); pending independent verification.`

Acceptable minimal alternative to edits 1–6 (if the lander prefers not to touch numbers): reword Step 1 and Step 4 to present 18 and 60 as illustrative stipulations not derived from the case-study model, and drop "(verified)" from the h3 at line 396. The full-fix (edits 1–6) is preferred because the platform's house standard is verified numbers, and the fixed set actually strengthens the pedagogy (t = 2.11 shows n = 400 is barely enough; t = 0.33 makes the pairing lesson starker).

## 8. Proposed coverage-override entries (docs/coverage-overrides.json), implied by landing

```json
"y2-operations-research/monte-carlo-simulation": {
  "status": "substantively_taught",
  "hubEvidence": "(hub: seeded newsvendor case study with verified output — best q=95, 322.82 vs 320.29, 40th pct 94.9; 'From running to designing' section: paired-comparison SE/t/CI, common-random-numbers variance formula, sample-size design, 3 practice questions with solutions; quiz q5-q7. Full technique cross-mapped to fc-integration l09 — estimator, SE+CI, inverse transform, option priced vs Black-Scholes — and y3 financial-engineering l05 as continuation.)",
  "note": "curated in the August 2026 repair batch (G4 recovery evaluation): official via description + verbatim LO4 'Run a Monte-Carlo simulation'; no Module Content bullet (prov official_paraphrase). Hub teaching plus two cross-referenced dedicated lessons; cross-module precedent treats this as coverage, not a gap."
},
"y2-operations-research/or-applications": {
  "status": "enrichment",
  "note": "labelled editorial on the hub in the August 2026 repair batch (G4): derives from the description's motivating sentence about where OR is applied — 'framing, not a stated teaching topic' (research-y2.md); prov editorial in officialProvenance. Hub sketches applications only (newsvendor-to-revenue-management sentence, portfolio-optimisation project link); precedent: y3-derivatives market-data-applications demotion."
}
```
(Statuses follow the existing vocabulary: substantively_taught / partially_taught / uncertain / uncovered / enrichment. If the maintainer holds that cross-module lessons cannot carry a hub topic to substantively_taught, `partially_taught` is the fallback for monte-carlo-simulation; the probability-statistics hub precedent — "cross-module … a navigational fact, not a coverage gap" — supports substantively_taught. Regenerate `data/coverage.js` via `tools/gen_coverage.py` after editing.)

## 9. Arithmetic tally

- 20 scripted first-principles checks: 20 OK (given the section's stipulated inputs).
- 6 seeded-rerun outputs of the referenced newsvendor block: 6 reproduce exactly (incl. the 2.53 gap).
- 3 empirical model-consistency checks on the new section's inputs: **1 claim wrong** ("about 60" per-day profit sd; true ≈ 99/117), 1 hedged-but-understated (s_d = 18 vs true ≈ 24), 1 confirmed (profits highly correlated, 0.988).
- 2 consistency checks on the proposed replacement numbers: both pass (implied ρ 0.9877 vs empirical 0.9879).
Net: ~30 numbers checked, 1 wrong (fix supplied), all downstream arithmetic internally correct.
