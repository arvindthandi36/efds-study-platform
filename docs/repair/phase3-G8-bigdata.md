# Phase 3 completion record — C-BIGDATA: Big Data for Economic Growth and Development (BUSI60054) strand

**Job key:** C-BIGDATA · **Date:** 7 August 2026
**Brief:** complete the strand around the integrated lesson-01 (INT-BD) against the module's six published
Module Content bullets; restore lesson-01's de-linked sibling links whose targets now exist; honest labels
for everything that stays unserved. Sources: `docs/repair/research-y3-econ-b.md` §6, `docs/repair/integrate-INT-BD.md`,
`data/curriculum-research.json` officialProvenance for `y3-big-data-for-economic-growth-and-development`.

---

## 1. Evidence table (built BEFORE any edit)

Published Module Content: **6 bullets**, preambled *"Topics will include:"* (expressly non-exhaustive),
quoted verbatim from research-y3-econ-b.md §6.3 (byte-matched). The published Module Description adds
the applied themes *"infrastructure, migration, urbanization, firm productivity, natural resources, and
corruption"* (description-official, not content bullets). LOs: 5 published, all paraphrase-recorded.

| # | Published item (verbatim) | Platform coverage BEFORE this job (read in full: hub + lesson-01) | Classification BEFORE | Decision |
|---|---|---|---|---|
| B1 | "Growth models: Solow, O-Ring, etc." | Hub Core lessons 1–2: formal treatment, verified worked examples (k*=5.1962, half-life 13.0y; sorting gain (q_H−q_L)²), practice with solutions, quiz+qbank; lesson-01 extends via development accounting | **substantively taught** | no repair |
| B2 | "Structural transformation and urbanisation" | ST: lesson-01 (relative productivity 4.2051, reallocation 9.62%→6.28%, food constraint) — substantive. Urbanisation: hub checklist row, one clause in O-Ring model answer, PS Q3(c) 2 marks | ST **substantively taught**; urbanisation **mention only** | urbanisation section inside lesson-02 (fits the measurement frame; avoids lesson-per-topic) |
| B3 | "Geospatial data and econometrics" | Hub Core lesson 3: proxy regression + attenuation with runnable simulation (0.2853 vs 0.30), PS Q2; **no** use of a lights series beyond fit, no representativeness treatment, no spatial econometrics of any kind | **partially taught** (survey) | dedicated **lesson-02** in the original planned slot (matches restored links) |
| B4 | "Culture and development" | Hub checklist row only; no teaching anywhere on the platform | **checklist only** | substantive section in **lesson-07** (original planned slot bundles it) |
| B5 | "Natural resources" | Hub checklist row; lesson-01 checkpoint (c) names the resource-curse mechanism and defers it to lesson 7 | **mention only** | substantive section in **lesson-07**, honouring lesson-01's deferred claim |
| B6 | "Partial vs general equilibrium" | Lesson-01 worked example 2 (partial 9.6154 vs GE 6.2758, overstatement 1.5321; food-constraint table), hub definition + mistakes + quiz Q5 + PS Q3(b) | **substantively taught** | no repair (incidentally reinforced by L07 WE2 and hub market-access brief) |
| D1 | Description: "infrastructure" | Hub quiz Q5 (road scaling), mistakes bullet, PS Q4(a) DiD; no taught section | **partially taught** (thin) | hub applied-themes brief with computed market-access example; honest label (lesson 4 unbuilt) |
| D2 | Description: "migration" | One clause in O-Ring model answer (place premium); PS Q4(b) Harris–Todaro | **partially taught** (thin) | hub applied-themes brief with computed Harris–Todaro equilibrium; honest label (lesson 5 unbuilt) |
| D3 | Description: "urbanization" | as B2 | mention only | as B2 (lesson-02 section) |
| D4 | Description: "firm productivity" | Hub checklist row only | **checklist only** | substantive section in **lesson-07** |
| D5 | Description: "natural resources" | as B5 | mention only | as B5 |
| D6 | Description: "corruption" | Hub Core lesson 3 Model answer 2 (lights audit logic), applied data exercise, PS Q5 Olken-style arithmetic | **partially taught** | hub applied-themes brief with computed procurement benchmark; honest label (lesson 6 unbuilt) |

LO coverage shift: LO5 ("work with and interpret geospatial data") moves from survey to lesson depth
(lesson-02); LO2 strengthened (lesson-02 combination method, lesson-07 prediction/targeting); LO1/LO3/LO4
already served by lesson-01 and the hub.

**Smallest-sufficient decision.** Two lessons (the brief's 2–3 maximum), placed in the original strand
plan's slots **02** and **07** so that the de-linked references in lesson-01 point at real files:
lesson-02 serves B3 fully plus the urbanisation half of B2; lesson-07 serves B4 + B5 (both published
bullets previously at checklist/mention level) plus D4, and delivers the brief's
"prediction-vs-explanation and policy targeting" suggestion as a labelled-enrichment closing section.
Infrastructure, migration and corruption (description-official, already partially served by the problem
set) get one compact hub section with a computed example each — below lesson depth, explicitly labelled.
Slots 3–6 of the plan stay unbuilt and are labelled as such everywhere their themes are mentioned.

---

## 2. Repairs, per published item

### Lesson 02 — `lesson-02-night-lights-satellite-measurement.html` (NEW, planned-slot filename byte-matches the de-linked hrefs)
Serves B3 (primary) and the urbanisation half of B2. Contents: sensor-to-statistic pipeline (DMSP DN 0–63
top-coding, VIIRS, bottom-coding); formal definitions (sum of lights, two-noisy-measures model, optimal
precision-weighted combination with formula, composition bias −(g_a−g_n)s_a, rank-size rule, agglomeration
elasticity, Moran's I); recognition rule; **worked example 1** (audit-and-combine, pyrunner + verified
expected output) with checkpoint; **worked example 2** (composition bias, pyrunner) with drought/bottom-coding
discussion; **urbanisation section** (rank-size slope −1.0177 computed, primate-city diagnostic,
agglomeration elasticity 0.0504 computed with sorting + cost-of-living caveats, urbanisation-without-
industrialisation) with checkpoint; **spatial econometrics section** (Moran's I 0.4732 computed by pyrunner,
clustering/Conley consequence, spurious spatial regression); interpretation and limitations; 6-bullet
tagged mistakes box; 5 practice questions (routine: combination, attenuation correction; transfer:
composition/drought targeting, Zipf/primate; interpretation: Moran's I + referee report) with complete
verified solutions; 5-question confidence check; interview explanation; resources; related lessons; next action.
Provenance block quotes B3 and B2 verbatim and carries the audit's honesty note that **"satellite" appears
in no official text** (official wording: geospatial, text and other data sources); "authored in the August
2026 repair batch (C-BIGDATA); pending independent verification".

### Lesson 07 — `lesson-07-firm-productivity-resources-culture-limits.html` (NEW, planned-slot filename byte-matches the de-linked hrefs)
Serves B4 and B5 (published bullets) and D4 (description). Contents: **Part A firm productivity /
misallocation** — marginal-product equalisation, wedges, two-firm worked example (gain 5.41%, wedge 0.50,
pyrunner) with a measurement-error checkpoint (20% revenue under-report ⇒ 20% phantom wedge in an efficient
economy), upper-bound caveat stated as examinable; **Part B natural resources** — resource windfall on
lesson-01's calibrated food-constrained economy (windfall worth 34.29 on rents of 10; crash amplification
2.7335×, pyrunner), honest statement that the frictionless model gives volatility-not-curse and the curse
needs frictions/institutions; Dutch-disease relative-price mechanism stated qualitatively and assigned to
the unbuilt lesson-4 slot; flares/mine-footprints big-data angle; **Part C culture** — epidemiological
approach with an 8-group worked transmission regression (slope 0.5685, intercept 0.1885, R² 0.9901),
selection/bundling/reverse-persistence confounds, text-as-culture-measure with out-of-sample validation
discipline; **Part D limits** (labelled platform enrichment serving LO2/LO3) — targeting arithmetic
(exclusion 20%, leakage 30.43%, PPV 69.57%, cost per poor reached 143.75 vs 333.33 universal) and
Goodhart's law as the prediction/explanation boundary; interpretation and limitations including an honest
strand-status note; 6-bullet tagged mistakes box; 5 practice questions with complete verified solutions;
5-question confidence check; interview explanation; resources; related lessons; next action (honest
strand-closure statement).

### Hub — `big-data-for-economic-growth-and-development.html`
1. **Roster note** honestly reworded (the old "one lesson so far" status sentence was stale): three lessons
   authored (1, 2, 7), numbering follows the original plan so unfilled slots are visible; slots 3–6 **not
   yet written** (recorded plan for 4/5/6 named; slot 3's topic never recorded); repair-batch label.
2. **Two roster rows** added for lessons 2 and 7 on the exact existing pattern, with
   `data-lesson-state` spans (`…-l02`, `…-l07`).
3. Roster closing sentence extended to mention the new applied-themes briefs (addition only).
4. **Checklist provenance paragraph** added under "Recommended learning order": the six published bullets
   quoted verbatim, the 12-slug expansion attributed (description items named; "satellite" and
   "measurement" flagged as platform words), explicit "do not read as Imperial's complete published
   syllabus", repair-batch label.
5. **New section "Applied themes in brief — infrastructure, migration, corruption"** (inserted between
   Core lesson 3 and Key definitions; nothing existing altered): provenance label (description-official,
   lessons 4–6 not written); market access MA_i = Σ P_j/d_ij with a three-town computed example
   (MA_B 1.1667→1.8333 = +57.1%; income effects +2.4/+4.6/+5.4% at elasticity 0.1) tied to the GE
   displacement warning; Harris–Todaro expected-wage example (1.735 at p=0.55; equilibrium p* = 0.1176)
   with the CDR/representativeness note; procurement unit-cost benchmark (137 vs 100±10: 24.5% above the
   upper bound, ≥1,080 missing over 40 km) with the missing-expenditures design and text-red-flags/Goodhart
   note; one three-part checkpoint with verified solutions.

### Lesson 01 — link restorations only (all 12 de-linked sites accounted for against integrate-INT-BD.md)
| INT-BD site | Reference | Action now |
|---|---|---|
| 1 (provenance) | lesson 4 | **kept plain** — target absent; "planned" marker retained (still true) |
| 2 (WE1 reading) | lesson 7 | **RESTORED** to the recorded old text: `(<a href="lesson-07-firm-productivity-resources-culture-limits.html">lesson 7</a>)` |
| 3 (checkpoint 2b) | lesson 4 | **kept plain** — target absent |
| 4 (checkpoint 2c) | lesson 7 | **RESTORED**: `examined in <a href="lesson-07-…">lesson 7</a>.` |
| 5–7 (full-only triple) | lessons 2/5/6 | **lesson 2 RESTORED** to its anchor; lessons 5/6 stay plain; covering clause reworded honestly to "— the latter two planned for later lessons in this strand" |
| 8 (limitations) | lesson 4 | **kept plain** — target absent |
| 9–11 (Related lessons bullets) | lessons 2/4/7 | lesson-2 and lesson-7 bullets **restored** (re-authored — INT-BD did not record the deleted bullets' text verbatim); lesson-4 bullet not restored |
| 12 (Next action) | lesson 2 | **RESTORED to INT-BD's recorded old text exactly** (next-lesson sentence + hub sentence + plan sentence) |

Post-edit audit: `grep 'href="lesson-0'` on lesson-01 → 3 links to lesson-02 + 3 to lesson-07, both
targets on disk; 4 "planned" markers remain (sites 1, 3, 5–7 covering clause, 8 — all lesson-4/5/6
references, all still true). Nothing else in lesson-01 touched; quiz re-extracted and parsed:
id `y3-big-data-for-economic-growth-and-development-l01-check`, answers `[0.2634, 2, 9.6154, 1, 1]`,
choices/patterns lengths unchanged.

### Registry — `data/parts/module-y3-big-data-for-economic-growth-and-development.lessons.js`
Two entries appended on the exact l01 pattern (with `officialTopics`): `…-l02`
(officialTopics geospatial-data-and-econometrics, urbanisation, text-and-satellite-data; 80 min) and
`…-l07` (firm-productivity, natural-resources-and-development, culture-and-development; 90 min).
Existing l01 entry and the overview entry untouched. Syntax-checked with JavaScriptCore: OK.
`docs/id-baseline.json` checked: no collision for `…-l02`, `…-l07`, `…-l02-check`, `…-l07-check`
(repo-wide grep also clean before creation).

---

## 3. Every number verified (python3, computed BEFORE printing)

**Lesson 02.** Lights-based estimate 0.30×12.0 = 3.6%. Precisions 1/0.02² = 2500, 1/0.035² = 816.3265,
1/0.06² = 277.7778; λ = 0.753846 / 0.253886; combined 6.1631% / 4.4632%; combined sd 0.0174 / 0.0302
(0.0302 vs σ_O = 0.06: "halves the uncertainty"). Checkpoint: σ_O = 0.04 → λ = 0.433628, combined 5.0743%,
sd 0.0263. Composition table (ag 8%, non-ag 2%): true 2.6/3.8/5.0/6.2 vs implied 2.0; biases −0.6/−1.8/−3.0/−4.2.
Zipf 8 cities: slope −1.0177, R² 0.9993. Agglomeration 6 cities: slope 0.0504, R² 0.9726, 2^0.0504−1 = 3.56%.
Moran's I 3×3 grid: I = 0.4732, E[I] = −0.125. Practice: Q1 λ = 0.264706, combined 3.4265%, sd 0.025725;
Q1(b) precision 1600, λ = 0.590164; Q2 0.28/0.85 = 0.3294; Q3 true 6.6%, bias −3.6 pp; Q4 slopes −0.9968
and −0.6865; Q5 I = 0.4000 vs −0.3333. Distractor arithmetic in q1 explain (inverse-sd weighting → 0.6316)
verified. All three pyrunner expected-output blocks byte-match a fresh execution.

**Lesson 07.** WE1: efficient L1 = 80/L2 = 20; Y 21.213203 → 22.360680; gain 5.4093%; MPLs 0.141421/0.070711;
wedge 0.5000; checkpoint measured MPL 0.089443 vs 0.111803, apparent wedge 0.20. WE2 (lesson-01 constants
A_n = 6.286540, β = 0.65, A_a = 2.140868, γ = 0.55, food 18; baseline reproduces 100.000014 — rounding
carried in the calibrated constants, acknowledged in text): rents 10 → L_a 10.9878, total 134.2931
(vs 110 unreallocated: windfall worth 34.29, 37.0 workers leave agriculture); rents 5 → total 120.6257;
fall 13.6675 = 2.7335× the rent loss; crash still above autarky+rents (120.63 vs 105). Culture OLS
(8 groups): slope 0.568468, intercept 0.188468, R² 0.990073. Targeting: tp 240, fn 60, fp 105, flagged 345;
exclusion 20%; leakage 0.304348; PPV 0.695652; budget 34,500/leak 10,500; cost/poor-reached 143.75 vs
333.33 (57% reduction: 1−143.75/333.33 = 0.569). Practice: Q1 L1 = 90, gain 11.8034%, wedge 0.666667;
Q2 rents 6 → L_a 22.9655, total 123.8662, fall 10.4269, amplification 2.6067 (rises with shock size vs
2.7335 — checked); Q3 predicted 0.4727, surviving gap 0.1706; Q4 flagged 500, exclusion 30%, leakage 30%,
PPV 70%; Q4(b) flagged 375, leakage 20%, exclusion 40%. Both pyrunner blocks byte-match fresh execution.

**Hub applied themes.** Market access: MA_A 0.65→0.821429 (+26.37%), MA_B 1.166667→1.833333 (+57.14%),
MA_C 0.366667→0.619048 (+68.83%); income effects at elasticity 0.1: +2.368%, +4.624%, +5.377% (quoted
2.4/4.6/5.4). Checkpoint (a): MA_A = 1.0 (+53.8%), income +4.40%. Harris–Todaro: expected 1.735;
p* = 0.2/1.7 = 0.117647; checkpoint (b) fallback 0.6 → p* = 0.4/1.9 = 0.210526. Procurement:
137/110−1 = 24.55%; 40×27 = 1,080; checkpoint (c) 121/110−1 = 10.0%, 40×11 = 440.

---

## 4. Quiz solves — every new objective question solved independently from its stem

| Quiz / Q | Type | Independent solve (python3 where numeric) | Stored key | Match |
|---|---|---|---|---|
| l02-check q1 | numeric | precisions 277.7778 & 816.3265; weight on lights 816.3265/1094.1043 = **0.746114** | 0.7461 (tol 0.002) | ✓ |
| l02-check q2 | mc | bias −(g_a−g_n)s_a maximal for agriculture-led growth + high agricultural share → choice A | 0 | ✓ |
| l02-check q3 | numeric | 0.25×7.0 + 0.75×3.6 = **4.45** | 4.45 (tol 0.01) | ✓ |
| l02-check q4 | mc | positive spatial autocorrelation ⇒ less independent information ⇒ iid SEs too small → choice C | 2 | ✓ |
| l02-check q5 | mc | DMSP censoring released by uncapped VIIRS at the 2012 splice ⇒ artefact → choice D | 3 | ✓ |
| l07-check q1 | numeric | 22.360680/21.213203 − 1 = **5.4093**% | 5.41 (tol 0.02) | ✓ |
| l07-check q2 | mc | dispersion also from measurement error/adjustment costs/markups ⇒ upper bound → choice D (choice C is the classic reversal distractor: efficiency equalises MPs even across heterogeneous firms) | 3 | ✓ |
| l07-check q3 | numeric | fp = 0.15×700 = 105; flagged = 240+105 = 345; **105/345 = 0.304348** | 0.3043 (tol 0.002) | ✓ |
| l07-check q4 | mc | shared destination institutions difference out ⇒ surviving origin correlation is the portable component → choice A | 0 | ✓ |
| l07-check q5 | mc | crash forces the food-import reallocation to unwind; labour returns to lower-MPL agriculture → choice C | 2 | ✓ |

MC answer indices across the two new quizzes: 0, 2, 3, 3, 0, 2 — varied as required. Distractor
arithmetic named in explains verified (0.6316; 105/1000 and 105/700; 16% vs 25%; 60/300).

---

## 5. Files changed

1. `content/year-3/big-data-for-economic-growth-and-development/lesson-02-night-lights-satellite-measurement.html` — **new**.
2. `content/year-3/big-data-for-economic-growth-and-development/lesson-07-firm-productivity-resources-culture-limits.html` — **new**.
3. `content/year-3/big-data-for-economic-growth-and-development/lesson-01-growth-accounting-structural-transformation.html` — six link-restoration edits (§2 table); no other content changed; quiz byte-preserved.
4. `content/year-3/big-data-for-economic-growth-and-development.html` — roster note honestly reworded; two roster rows added; roster closing sentence extended; checklist provenance paragraph added; applied-themes section added. No existing content removed; the only rewrites are the two stale status sentences (honest relabelling).
5. `data/parts/module-y3-big-data-for-economic-growth-and-development.lessons.js` — two entries appended; existing entries untouched.
6. `docs/repair/phase3-G8-bigdata.md` — this report.

NOT touched (per house rules): `data/generated.js`, `data/assessments.js`, `tools/build.py` not run,
no shared docs/data files edited.

## 6. Gates run at hand-off

- `tools/check.py`: **4 problems, all expected** — the two new lesson ids not yet in `data/generated.js`
  (twice each: `data-readiness-lesson` + `data-lesson-complete`). Resolves at the orchestrator's central
  build, exactly as recorded for l01 at INT-BD. No other problems introduced (the single advisory is a
  pre-existing wording note in an econometrics-2 file this job does not own).
- `tools/check_rosters.py`: clean (27 multi-lesson modules, 137 lesson pages).
- `tools/check_duplicates.py`: no within-module duplicates (cross-module flashcard advisories pre-existing, other modules).
- Quiz JSON both new lessons: parses after html-unescape; answers in range; patterns arrays same length
  as choices; `null` at each correct MC index; ids unique site-wide (check.py, 195 quizzes).
- All 5 pyrunner blocks across the two new lessons: executed fresh; stdout byte-matches the
  `expected-output` blocks.
- Internal links in all four owned pages resolve on disk; `$$` counts even; `\(`/`\)` balanced; no `\[ \]`;
  no raw `<`/`>` inside any math authored by this job (`\lt`/`\gt` used); the three raw-comparison hits on
  the hub are pre-existing content in the untouched Solow/O-Ring/quiz blocks.
- Registry JS: JavaScriptCore `new Function` syntax check OK.

## 7. Unresolved — honest labels applied

1. **Strand slots 3–6 remain unauthored.** Labelled at every mention: hub roster note (with the recorded
   plan for slots 4/5/6 and the fact that slot 3's topic was never recorded), lesson-02 next action,
   lesson-07 limitations + next action, and the four retained "planned" markers inside lesson-01.
   Infrastructure, migration and corruption (description-official) now have hub survey-with-computation
   coverage plus their pre-existing problem-set questions — below lesson depth, and said so.
2. **The text half of "geospatial, text, and other data sources"** stays at survey depth (hub Core
   lesson 3 model answer, PS Q2(d), lesson-07's text-as-culture and procurement-text briefs with the
   validation discipline stated). No corpus-level worked text example exists; the coverage entry below
   keeps `text-and-satellite-data` at partially_taught and says why.
3. **Central build pending** — readiness banners and roster status spans for l02/l07 will not resolve
   until the orchestrator rebuilds `data/generated.js` (deliberately deferred per house rules).
4. Lesson-01's Related-lessons bullets for lessons 2 and 7 are re-authored, not byte-restorations —
   INT-BD deleted the originals without recording their text (its record notes only the topics). Flagged
   so no one mistakes them for the original draft's bullets.

## 8. PROPOSED CENTRAL UPDATES (for the orchestrator — no shared file touched by this job)

**docs/coverage-overrides.json** (replace the existing entries for these keys):

```json
"y3-big-data-for-economic-growth-and-development/geospatial-data-and-econometrics": {
 "hubEvidence": "(lesson-02: precision-weighted combination of official and lights-based growth computed (6.1631%/4.4632%, weights 0.7538/0.2539), composition-bias table, Moran's I 0.4732 with clustering consequence, DMSP/VIIRS splice; 5 practice with verified solutions; 5-q check. Hub Core lesson 3 attenuation simulation retained.)",
 "note": "repaired C-BIGDATA Aug 2026: dedicated lesson-02; pending independent verification",
 "status": "substantively_taught"
},
"y3-big-data-for-economic-growth-and-development/urbanisation": {
 "hubEvidence": "(lesson-02 urbanisation section: rank-size slope -1.0177 computed, primate-city diagnostic, agglomeration elasticity 0.0504 with sorting caveat, urbanisation-without-industrialisation; practice Q4; PS Q3(c) retained.)",
 "note": "repaired C-BIGDATA Aug 2026: substantive section in lesson-02; pending independent verification",
 "status": "substantively_taught"
},
"y3-big-data-for-economic-growth-and-development/culture-and-development": {
 "hubEvidence": "(lesson-07 Part C: epidemiological approach with worked 8-group transmission regression (slope 0.5685, R^2 0.9901), selection/bundling/persistence confounds, text-as-culture with out-of-sample validation; practice Q3; quiz q4.)",
 "note": "repaired C-BIGDATA Aug 2026: was uncovered; pending independent verification",
 "status": "substantively_taught"
},
"y3-big-data-for-economic-growth-and-development/natural-resources-and-development": {
 "hubEvidence": "(lesson-07 Part B: windfall/crash computed on lesson-01's food-constrained economy — windfall worth 34.29 on rents 10, crash amplification 2.7335x — with the frictionless-model honesty and institutions-conditionality; practice Q2; quiz q5.)",
 "note": "repaired C-BIGDATA Aug 2026: was uncovered; pending independent verification",
 "status": "substantively_taught"
},
"y3-big-data-for-economic-growth-and-development/firm-productivity": {
 "hubEvidence": "(lesson-07 Part A: two-firm misallocation — gain 5.41%, implied wedge 0.50 — with the measurement-error checkpoint (20% under-report -> 20% phantom wedge) and the upper-bound caveat; practice Q1; quiz q1-q2.)",
 "note": "repaired C-BIGDATA Aug 2026: was uncovered (description-official topic); pending independent verification",
 "status": "substantively_taught"
},
"y3-big-data-for-economic-growth-and-development/text-and-satellite-data": {
 "note": "satellite half now lesson-depth (lesson-02); text half remains survey: hub Core lesson 3 audit logic, PS Q2(d), lesson-07 text-as-culture and procurement-text briefs. No corpus-level worked example — honest partial. Updated C-BIGDATA Aug 2026.",
 "status": "partially_taught"
},
"y3-big-data-for-economic-growth-and-development/infrastructure-and-development": {
 "note": "hub applied-themes brief adds a computed market-access example (three-town network, +26/+57/+69%) with the GE displacement warning, alongside quiz Q5 and PS Q4(a); planned lesson 4 unbuilt. Updated C-BIGDATA Aug 2026; still partial.",
 "status": "partially_taught"
},
"y3-big-data-for-economic-growth-and-development/migration": {
 "note": "hub applied-themes brief adds a computed Harris-Todaro equilibrium (p*=0.1176; fallback comparative static) plus the CDR representativeness note, alongside the O-Ring place premium and PS Q4(b); planned lesson 5 unbuilt. Updated C-BIGDATA Aug 2026; still partial.",
 "status": "partially_taught"
},
"y3-big-data-for-economic-growth-and-development/corruption-measurement": {
 "note": "hub applied-themes brief adds a computed procurement unit-cost benchmark (24.5% above engineering upper bound; >=1,080 missing over 40km) with text red flags and the Goodhart decay caveat, alongside Core lesson 3's audit logic and PS Q5; planned lesson 6 unbuilt. Updated C-BIGDATA Aug 2026; still partial ('measurement' remains a platform word).",
 "status": "partially_taught"
}
```

Also for the orchestrator's attention (not this job's doing): the stored notes for
`structural-transformation`, `growth-models-solow-o-ring` and `partial-vs-general-equilibrium` pre-date
lesson-01's integration (e.g. "nothing is taught" for structural transformation) and should be refreshed
to cite lesson-01; INT-BD's own record supports `structural-transformation` and
`partial-vs-general-equilibrium` moving to substantively_taught.

**docs/FULL_CURRICULUM_FIDELITY_AUDIT.md** — BUSI60054 section: record that lessons 02 and 07 were
authored in the August 2026 repair batch (C-BIGDATA) in the original strand-plan slots; the six published
bullets now stand: B1 substantive (hub + l01), B2 substantive (l01 + l02 urbanisation section), B3
substantive (l02), B4 substantive (l07), B5 substantive (l07), B6 substantive (l01); description themes
infrastructure/migration/corruption partial (hub applied-themes briefs + PS), firm productivity
substantive (l07); strand slots 3–6 unbuilt and labelled; hub checklist now carries a verbatim-quoting
provenance paragraph. All pending independent verification.

**docs/assumptions.md / data/uncertainties.js** — no new entries proposed. The Spring/Autumn term
conflict is already recorded (and both new lessons carry lesson-01's exact hedged wording); §6.2's
suggestion to count all four Autumn placements in the recorded note predates this job and stands.
