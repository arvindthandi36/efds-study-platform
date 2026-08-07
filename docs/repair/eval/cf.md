# Evaluation report — scope `cf` (G4 CF portion, recovery-branch draft)

Evaluator: read-only pass, 7 August 2026. Repo: /Users/arvindthandi/efds-study-platform (untouched).
Draft: recovery-snapshot files + diffs under
/private/tmp/claude-501/-Users-arvindthandi/d6d45c67-d212-406a-8d4b-a87204feab0f/scratchpad/recovery-snapshot/.
Simulated post-land tree (repo copy + CF draft overlay + `tools/build.py`) built at
.../scratchpad/simland/repo for gate runs; the real repo was never modified.

## Files in scope

| File | Change |
|---|---|
| content/year-2/corporate-finance-and-capital-markets.html | +92/-2 lines: lesson-10 roster row; checklist-provenance paragraph; where-taught paragraph; three new hub sections (Core topic: objective of the corporation; Core topic: financial markets and instruments; Core topic extension: CML/tangency); 6 new + 1 amended formula-sheet rows |
| content/year-2/corporate-finance/lesson-10-free-cash-flow-company-valuation.html | NEW, 239 lines |
| data/parts/module-y2-corporate-finance-and-capital-markets.lessons.js | +18 lines: y2-cf-l10 registry entry |

## 1. Completeness

- Both draft HTML files parse with a custom html.parser walker: **0 unclosed tags, 0 stray
  closes**, both end `</body></html>` with no truncation. Lesson diff is a clean new-file diff
  (0→239 lines) identical to the snapshot; hub and lessons.js snapshots equal main + their diffs.
- The one `<script type="application/json">` quiz block in the lesson **parses**; the two
  pre-existing hub quiz blocks still parse.
- Three-way consistency: lesson file exists at the registered URL; lessons.js entry (id
  `y2-cf-l10`, url, title "Free cash flow, company valuation and investment under risk",
  application · 65 min) matches the hub roster row and the lesson page's `<h1>`, `<title>`,
  `data-page-id`, `data-readiness-lesson="y2-cf-l10"`, `data-lesson-complete="y2-cf-l10"`.
  Numbering follows the strand: lessons 01–09 exist on main; the draft adds 10 with the
  house filename pattern.
- Known failure mode (claims of non-existent content): checked every claim in the hub's
  "Where each row is taught" paragraph — the two Core topic sections, the CML extension, the
  Lesson 10 links, and the "labelled inside Lesson 10" pointer claim all correspond to content
  that exists in this draft set. No phantom-content claims found.
- Gate runs on the simulated post-land tree (after `tools/build.py`): `tools/check_rosters.py`
  clean (135 lesson pages), `tools/check.py` clean (217 files, 191 quizzes; the single advisory
  warning is pre-existing on main in an unrelated econometrics-2 file), `tools/check_duplicates.py`
  clean, `tools/check_coverage.py` clean, `tools/fix_katex_lt.py` 0 hazards (the raw `g<\text{...}`
  instances are `<`+backslash, which the tool documents as harmless).

## 2. Curriculum mapping

Evidence: `officialProvenance` for `y2-corporate-finance-and-capital-markets` in
data/curriculum-research.json + BUSI50004 section of docs/repair/research-y2.md.

- Research doc: 13 published Module Content bullets (pp.34–35), "the closest 1:1 match of the
  nine", two bullets quoted verbatim. The draft's two verbatim quotes — *"Static Portfolio
  Choice: choosing risk exposure, optimal portfolio of risky assets, mean-variance portfolio
  choice theory"* and *"Static Equilibrium Asset Pricing: Capital Asset Pricing Model"* — match
  the research doc **byte-for-byte** (script check). The typo note ("Capital Asset Pricing
  Module" in the published *description*) matches the research doc and the provenance record's
  contradictions field.
- The draft consistently distinguishes verbatim bullets from "the platform's saved renderings
  resting on the record's explicit 1:1 finding" — exactly the caveat the provenance record's
  `slugsWithNoSupportInOfficialText` note requires. Saved titles used ("The objective function
  of the corporation", "Financial markets and instruments", "Free cash flow valuation of
  projects and companies", "Investment decisions under risk", "Company valuation combining free
  cash flow and WACC") all match curriculum-research.json exactly.
- Coverage claims do not overstate: the hub says Lesson 10 teaches "the risk half" of
  investment-under-risk; decision trees and real options are labelled "pointer, not coverage"
  in Part 3(e) and disclosed on the hub; derivatives are labelled "an explicit cross-module
  mapping, not a duplication" to Year 3. The FMI section discloses that bonds/equities depth
  lives in Lessons 3–7.
- House labels present on every new unit: "Authored in the August 2026 repair batch; pending
  independent verification" on the lesson provenance, all three hub sections, and (short form)
  the lessons.js comment. Hub provenance "recorded 7 August 2026" matches the record's
  `retrieved: 2026-08-07`.
- One conceptual wobble (defect D1 below) in Part 3(a); it is a pedagogy defect, not a
  provenance defect.

## 3. Correctness — arithmetic

**113 numeric claims recomputed from first principles with python3; 113 OK, 0 wrong.**
No runnable Python code blocks in the new content (pyrunner.js loaded per house template, unused,
same as lesson 09).

Hub (46 checks): Fisher-separation example (9.09, 109.09, 110, and practice solution 9.09/209.09/
220/10 incl. the "10 = 9.09 compounded at 10%" claim, exact); T-bill 4.87% (factors 0.012146,
4.010989), practice 4.93% (0.049315 verified); CIP 1.2262, $1.2875, practice 1.2755; CML worked
example (weights 0.00048/0.00096 → 1/3, 2/3; μ_T 6%; variance terms 0.004444/0.004444/0.001778 →
0.010667; σ_T 10.33%; Sharpes 0.30/0.30/0.387; exposures 0.484 → 3.94%, 1.45) and both practice
solutions (5/13, 8/13, 5.154%, 0.005917+0.003787=0.009704, 9.851%, 0.320 vs 0.25/0.20; 1.523,
6.80%). All formula-sheet rows dimensionally and algebraically correct.

Lesson (67 checks): Part 1 FCF table (every cell), depreciation tax shield 50 vs 100, PVs
318.1818/289.2562/300.5259, sum 907.9639, NPV +257.96; Part 2 TV₃ = 98.88/0.06 = 1,648, discounted
pieces 73.39/74.07/74.13/1,272.56, V₀ 1,494.15, equity 1,094.15, per share 4.3766 (£4.38), TV share
85.2%, g=4% TV 1,996.8 (+21%); Part 3 unlevered beta 0.8, CAPM 6.8%, annuity factors 2.6339/2.4018,
NPVs +13.39/−9.82, downside scenario line-by-line (275/325, NPV +71.45), upside (425/475, +444.48),
probability-weighted NPV 257.96 with **exact** symmetry (difference 0 to machine precision), "72% of
NPV destroyed" (72.30%), CEQ 104/1.04 = 100 ↔ implied 10%; all four practice solutions (118; 1,000 /
700 / £7.00; 5,000 = 5×; 5% & 11%, +3.24 / −1.91, break-even 8.696% ∈ (5,11) so the blanket-rate
claim holds; implied exit multiple 17.2×); quiz explains (80, 40-if-forgotten; 1,000, 750-if-no-growth).

## 4. Blind quiz solves (new quiz: y2-cf-l10 confidence check, 4 questions)

Protocol caveat: the required completeness read (step 1) exposed the full file including keys before
step 4; solves below were nonetheless computed independently from the stems via python3.

| Q | Stem | My answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | numeric FCF: EBIT 150, τ 20%, dep 40, capex 70, ΔNWC 10 | 150×0.8+40−70−10 = **80** | 80 (tol 0.01) | agree |
| 2 | MC: why interest excluded from FCF at WACC | choice **0** (double-count) | 0 | agree |
| 3 | numeric: 60 growing 2%, WACC 8% | 60/0.06 = **1000** | 1000 (tol 0.5) | agree |
| 4 | MC: blanket-WACC conglomerate consequence | choice **3** (over-invests risky, starves safe) | 3 | agree |

4/4 attempted, 4 agreed, 0 disagreed. MC hygiene: both MC `patterns` arrays length 4 == choices
length; answers in range; `null` at the answer index; answer positions 0 and 3 (varied); numeric
tolerances sensible; all pattern ids (`algebra-slip`, `conditions-ignored`, `notation-misread`,
`probability-misinterpretation`, `sign-error`) exist in data/mistake-patterns.js.

## 5. Links and IDs

- Every internal href/src in both draft files resolved against the simulated post-land tree:
  **0 broken**. The hub's lesson-10 link and the lesson's back-links depend only on files inside
  this same CF draft set (intra-set dependency; no dependency on any other scope's draft).
  Cross-module targets (content/year-2/operations-research/lesson-05-dynamic-programming-bellman.html,
  content/year-3/derivatives-and-structured-products.html, plan.html, year2.html) all exist on main.
- docs/id-baseline.json: `y2-cf-l10`, `y2-cf-l10-quiz`/`y2-cf-l10-check`, and the new file path are
  all absent — **no collisions**. Baseline regeneration (`tools/id_snapshot.py snapshot`) is a
  central post-landing step.
- Convention deviation (defect D2): all nine existing strand lessons use quiz id `y2-cf-lNN-check`
  ("-quiz" is the module-hub suffix); the draft uses `y2-cf-l10-quiz`.
- `officialTopics` slugs in the lessons.js entry match the module's topic slugs exactly — but see
  the coverage finding below.

## 6. Coverage-map finding (affects landing steps, not draft text)

`tools/gen_coverage.py` derives the module key from the lesson-id prefix (`y2-cf-l10` → `y2-cf`) and,
unlike `tools/check_rosters.py`, has **no `y2-cf` alias**. Verified on the sim tree: after landing
and regenerating, the declared keys land under `y2-cf/...` (not module topic keys) and
`free-cash-flow-valuation`, `company-valuation`, `investment-under-risk` **remain "uncovered"** in
data/coverage.js. The `officialTopics` declaration is silently inert for this module. The workflow's
own route (RESUME_STATE step 3: central refresh of docs/coverage-overrides.json from wave-report
"PROPOSED CENTRAL UPDATES") is therefore mandatory here — entries proposed below. Also note the
existing override `.../objective-of-the-corporation: uncovered — "checklist-only … honest gap"`
becomes false the moment the hub section lands and must be replaced, else coverage.js contradicts
the hub.

## 7. Defects and fixes

- **D1 (lesson, conceptual, moderate)** — line 112,
  content/year-2/corporate-finance/lesson-10-free-cash-flow-company-valuation.html. Old: "Part 1's
  firm used 10% because its project also carries firm-specific contractual risks it prices in".
  This endorses loading firm-specific (idiosyncratic) risk into the discount rate — the exact
  fudge-factor practice the CAPM logic of the same section (and Lesson 6) forbids, and the lesson's
  own Part 3(d) gives the correct door (certainty-equivalent cash flows). New:
  "Part 1's firm used 10% as its stated hurdle rate — a number it must defend from the project's
  systematic risk as done here, not inherit from its own financing; project-specific contractual
  hazards belong in the cash-flow forecasts (or their certainty equivalents), never as a fudge
  factor in the rate". Companion tweak, line 78: "(justified in Part 3)" → "(scrutinised in Part 3)".
- **D2 (lesson, convention, minor)** — line 168: `"id": "y2-cf-l10-quiz"` → `"id": "y2-cf-l10-check"`
  (strand convention y2-cf-l01…l09 all use `-check`; rename before landing so learner quiz state is
  never keyed to a soon-renamed id). No functional gate enforces this; no collision either way.
- **D3 (hub, staleness, minor)** — cumulative-module-test bullet (unchanged by the draft, made stale
  by it): "samples all nine lessons, including the payout-and-capital-structure material" → "samples
  Lessons 1–9, including the payout-and-capital-structure material (the free-cash-flow lesson added
  in the August 2026 repair batch is not yet sampled)".
- **D4 (hub, rhetoric, trivial)** — objective-of-the-corporation Solution 2: "rejecting it destroys
  9-figure wealth to flatter a ratio" invents a magnitude the stem never states → "rejecting it
  destroys real wealth to flatter a ratio".

## 8. Brief conformance

Delivered vs "CF 13 published, closest 1:1 match … smallest sufficient repair for any PUBLISHED item
at mention-only/absent": every previously mention-only/checklist-only/absent published item is
addressed — free-cash-flow-valuation + company-valuation (Lesson 10, full depth),
investment-under-risk risk-half (Lesson 10 Part 3; deterministic half was already in Lesson 2),
objective-of-the-corporation (hub core-topic section, worked Fisher separation), financial-markets-
and-instruments (hub core-topic section: market map, T-bill, CIP, worked + practice), plus the
"choosing risk exposure" clause of the verbatim portfolio-choice bullet (CML/tangency extension).
Repair is proportionate ("smallest sufficient"): two topics get one lesson, the rest get hub-level
core-topic sections, pointers stay pointers and are labelled.

Undone (needed at/after landing):
1. `tools/build.py` not run — data/generated.js on main lacks y2-cf-l10, so until the central build
   step runs, the registered lesson is invisible to the runtime and to check_rosters (per-workflow
   constraint, not a draft defect; verified the build produces a clean gate run).
2. docs/coverage-overrides.json not updated + gen_coverage alias gap (section 6) — without the
   proposed overrides the three lesson topics stay "uncovered" and the objective override stays
   false. Proposed entries in the structured summary.
3. docs/id-baseline.json refresh (central: tools/id_snapshot.py snapshot).
4. No assessment integration (problem set / timed assessment / cumulative test untouched) — matches
   RESUME_STATE phase 5, deferred by design; D3 keeps the hub honest meanwhile.
5. Independent verification of all "pending independent verification" content — RESUME_STATE
   phase 6, by design.

## 9. Verdicts

| File | Verdict | Why |
|---|---|---|
| content/year-2/corporate-finance/lesson-10-free-cash-flow-company-valuation.html | LAND_WITH_FIXES | 67/67 numbers verified, 4/4 quiz solves agree, labels and provenance correct; fix D1 (conceptual sentence) and D2 (quiz id) before landing |
| content/year-2/corporate-finance-and-capital-markets.html | LAND_WITH_FIXES | 46/46 numbers verified, verbatim quotes byte-exact, no overstated coverage; fix D3 (stale "nine lessons") and D4 (invented magnitude); lands together with the lesson file (roster row links to it) |
| data/parts/module-y2-corporate-finance-and-capital-markets.lessons.js | LAND | entry correct and convention-conformant; must land with the lesson file and be followed by tools/build.py; note officialTopics is inert for coverage (y2-cf alias gap) — overrides route required |
