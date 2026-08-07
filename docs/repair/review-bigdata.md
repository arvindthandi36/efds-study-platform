# Independent review — BUSI60054 draft lesson 01

**Reviewer job:** review-bigdata · **Date:** 7 August 2026
**File under review:**
`wipdrafts/content/year-3/big-data-for-economic-growth-and-development/lesson-01-growth-accounting-structural-transformation.html`
(materialised draft; not on main)
**Baselines used:** `data/curriculum-research.json`, `docs/repair/research-y3-econ-b.md` (§6, the
corrected BUSI60054 baseline of 7 Aug 2026), `data/generated.js`, `tools/check.py`.

**Verdict: integrate-with-fixes.** The content is correct to six decimal places throughout, the
economics is right and appropriately caveated, and the quiz survives a blind solve 5/5. But as
drafted the file cannot pass the platform's own QC: it carries 12 hyperlinks to five sibling
lessons that were never drafted, and its lesson id is not registered in `moduleData`. Both are
mechanical fixes listed below. On the strand question I recommend integrating this one lesson now,
de-linked from its unwritten siblings, rather than holding it back.

---

## 1. Completeness

All platform-essential sections present: provenance box, learning objectives, plan connection,
"Why this matters in EFDS", prerequisites (all three prerequisite links resolve on disk), readiness
banner div, intuitive explanation, formal definitions, recognition rule, two worked examples each
with a checkpoint, two in-browser pyrunner blocks with expected output, an essentials-mode-aware
`full-only` section on GDP construction, interpretation and limitations, common mistakes (all seven
tagged with valid `mistake-patterns.js` ids), five practice questions with complete solutions,
five-question confidence check with valid JSON, interview explanation, resources, related lessons,
next action, and completion button. Script includes match the canonical content-page list (no
`check.py` complaint). Badge row, breadcrumbs and quiz `data-module`/`data-subject` attributes
follow the conventions of integrated Year 3 lessons.

## 2. Numbers — all recomputed with python3

Every figure in the lesson was recomputed independently; **no numeric errors found.**

- **Worked example 1** (development accounting, 30-fold gap, K/Y 3.0 vs 2.0, h 3.2 vs 1.6,
  α = 1/3): capital component 1.224745, human capital 2.000000, observed 2.449490, residual
  12.247449, implied A-ratio 12.247449^(2/3) = 5.313293, log shares 0.263401 / 0.736599 — all
  match exactly, and the shares sum to 1.
- **Sensitivity table** (α ∈ {0.30, 1/3, 0.40, 0.50}; h-ratio ∈ {1.5, 2, 3, 4}): all eight rows
  match to 6 d.p.
- **Checkpoint 1:** e^(½ln30) = 5.477226; required capital component 2.738613; squared = 7.500000;
  factor 5 versus measured 1.5 — correct, and the direction-of-bias argument (uncounted informal
  capital would *raise* (K/Y)_P) is right.
- **Worked example 2** (48/18 agriculture, 52/82 rest): relative productivities 0.375000 and
  1.576923, gap 4.205128; partial-equilibrium gain 9.615385; calibrations A_n = 6.286540,
  A_a = 2.140868; MPLs 1.025000 and 0.206250, marginal gap 4.969697, first-order gain 6.550000;
  exact recomputation Y′ = 106.275827, gain 6.28%, overstatement 1.532130 — all match.
- **Reallocation table** (moves of 2/4/8/12/20 pp): all 15 numbers match to 6 d.p.
- **Interior optimum:** solved MPL equality numerically; L_n* = 97.7760, L_a* = 2.2240, common
  MPL 0.821758, output 126.935449, and the moved 45.776 pp is 95.4% of the agricultural
  workforce — all match the text's claims.
- **Food-constraint table** (g ∈ {1, 1.2, 1.5, 2, 3}): all rows match to 4 d.p., including the
  prose readings (g = 1.2 releases 13.54 pp, GDP +13.31%; g = 2 releases 34.39 pp, GDP +32.05%).
- **Rebasing table** (uplift 1.6): all entries correct (40→25, 16→10, 8→5, 1200→1920).
- **Mincer claim** ("12 vs 4 years differ in h by about two, not three"): φ(12)−φ(4) = 0.68,
  e^0.68 = 1.974 ✓.
- **Solutions 1, 2, 3, 5:** every stated intermediate and final value verified (solution 1 shares
  0.226499/0.773501, α = 0.40 variant 0.243088/0.756912; solution 2 gain 9.663238, overstatement
  1.379800, first-order 10.133333; solution 3 all three figures; solution 5 the 50.4615 diagnosis,
  14.423077 partial, 109.214623 exact, factors 5.476 and 1.565238). One nano-note: solution 5
  prints intermediates from the *unrounded* calibration (consistent with the code table) while the
  question text quotes A_n, A_a rounded to 6 d.p.; using the rounded values verbatim shifts Y′ by
  3×10⁻⁶. Far below any tolerance; no action needed.

## 3. Code

Both pyrunner blocks were extracted verbatim and executed with python3 (stdlib only, as claimed).
**Both outputs match the `expected-output` blocks byte-for-byte** (diff clean). The code is honest:
the printed numbers are what the code produces.

## 4. Quiz — solved blind before reading the keys

5/5 agreement between my independent answers and the stored keys.

1. Numeric: I computed 0.263401 → stored 0.2634, tol 0.0006 ✓. Distractor arithmetic in the
   explanation (ratio share 2.449490/30 = 0.0816) also verified.
2. MC: identity-residual reading — my choice = index 2 = stored ✓.
3. Numeric: I computed 9.615385 → stored 9.6154, tol 0.002 ✓.
4. MC: rebasing — my choice = index 1 = stored ✓ (and 40/1.6 = 25, the "60% of former value"
   distractor giving 16 both check).
5. MC: average-vs-marginal — my choice = index 1 = stored ✓.

JSON parses, ids follow the `-l01-check` convention, and all pattern tags are valid
`mistake-patterns.js` ids.

## 5. Development-economics substance

The economics carries the lesson; the computation serves it, which is what the instruction of
record demanded (development-economics/data module, not generic ML).

- The K/Y (Hall–Jones/Caselli) form of development accounting is used, with the correct
  justification (invariance to A on a balanced growth path), and the resulting A-ratio of ~5.3 on
  a 30-fold gap matches the canonical literature magnitudes. The residual is consistently treated
  as unexplained, not as "technology".
- The 4–5× raw agricultural productivity gap, the hours/selection/imputation corrections that
  shrink it, Engel's law plus the supply-side release mechanism, the agriculture-first historical
  sequencing, and premature deindustrialisation are all correctly stated and correctly hedged.
- Data limitations are not an afterthought — the GDP-construction section (rebasing arithmetic,
  benchmark aging, splice breaks, survey-vs-accounts poverty divergence) is the module's actual
  argument for unconventional data, which is faithful to the published lecture/tutorial split.
- **Official topics, checked against the corrected baseline (`research-y3-econ-b.md` §6.3):**
  `structural-transformation` and `partial-vs-general-equilibrium` are verbatim handbook content
  bullets; `growth-models-solow-o-ring` is the verbatim "Growth models: Solow, O-Ring, etc."
  bullet, extended from the hub. The provenance box's slugs are accurate. Learning outcomes 1 and
  3 are genuinely served.
- **Duplicates: none.** A site-wide grep shows no other lesson teaches development accounting or
  structural transformation; only the module hub touches these topics, at survey depth, and the
  lesson correctly builds on rather than repeats it.

## 6. Issues and exact fixes

**Blocking (confirmed by running `tools/check.py` on a simulated integration; the baseline repo is
QC-clean and adding this file introduces exactly these 14 problems):**

1. **12 hyperlinks to five sibling lessons that do not exist** (`lesson-02-night-lights-…`,
   `lesson-04-infrastructure-…`, `lesson-05-digital-traces-…`, `lesson-06-corruption-…`,
   `lesson-07-firm-productivity-…`), at draft lines 33, 96, 222, 223, 249 (×3), 255, 377, 378,
   379, 384. **Fix:** unwrap every `<a href="lesson-0X-….html">TEXT</a>` to plain `TEXT` with a
   parenthetical "(planned for a later lesson in this strand)" where the sentence needs it; in
   **Related lessons** delete the three sibling bullets (keep hub and Development Economics); in
   **Next action** (line 384) replace the lesson-02 sentence with a return to the
   <a href="../big-data-for-economic-growth-and-development.html">module hub</a>. Restore the
   links when the siblings land — the prose already reads correctly without them.
2. **Lesson id `y3-big-data-for-economic-growth-and-development-l01` not registered** in
   `moduleData` (breaks the readiness banner and completion tracking; flagged twice by check.py).
   **Fix:** add `data/parts/module-y3-big-data-for-economic-growth-and-development.lessons.js` on
   the exact pattern of `module-y3-derivatives-and-structured-products.lessons.js`, pushing
   `{ id: "y3-big-data-for-economic-growth-and-development-l01", title: "Development accounting
   and structural transformation", url: "content/year-3/big-data-for-economic-growth-and-development/lesson-01-growth-accounting-structural-transformation.html",
   type: "application", estMinutes: 75, difficulty: "advanced", required: [{ topic:
   "data-analysis", level: 3 }, { topic: "econometrics", level: 2 }], recommended: [],
   appliesTopics: ["data-analysis"], domains: ["economics", "data-science", "econometrics"],
   stretch: true, summary: … }`, then rebuild `data/generated.js` with `tools/build.py`.
3. **No inbound link — the lesson is unreachable.** The hub
   (`content/year-3/big-data-for-economic-growth-and-development.html`) has no lesson roster.
   **Fix:** add a roster table row on the derivatives-hub pattern, linking the lesson with a
   `<span data-lesson-state="y3-big-data-for-economic-growth-and-development-l01"></span>` cell.

**Minor:**

4. Provenance box states "Spring term" flatly (line 33). The corrected baseline (§6.2) confirms
   the structure tables say Spring but four handbook placements say Autumn for 2025-26, and the
   recorded uncertainty is being strengthened. **Fix (one clause):** "Spring term per the
   programme-specification structure table (the handbook's planner places 2025-26 delivery in
   Autumn — see the recorded uncertainty), 7.5 ECTS".

## 7. Should one lesson of an unfinished strand be integrated?

**Recommendation: integrate now, with the de-linking in fix 1 — do not wait for the siblings.**
Reasons: (i) this module has the weakest coverage on the platform (hub only; 1/12 topics at lesson
depth), and this single lesson takes two further official topics to full depth, so the marginal
value of shipping it is the highest of any single page in the repair queue; (ii) the lesson is
genuinely self-contained — every argument closes on the page, the forward references are
motivation rather than dependencies, and the hub supplies everything it assumes; (iii) the failure
mode of waiting is concrete (the strand has already stalled once), while the failure mode of
shipping is only cosmetic once the links are unwrapped; (iv) the "closing argument" structure
(conventional statistics are the constraint → go find independent measurements) still lands with
the hub as its destination. The one thing that must NOT ship is the current link wiring: a learner
clicking "Next lesson" into a 404 on the platform's weakest module is strictly worse than a clean
ending at the hub.

## 8. Verification log

- Full draft read (413 lines), all sections.
- All arithmetic recomputed with python3 (worked examples, sensitivity, optimum via bisection,
  food-constraint table, rebasing, all five solutions, Mincer claim). Zero discrepancies at the
  stated precision.
- Both pyrunner blocks executed verbatim; byte-identical to expected-output blocks.
- Quiz solved blind: 5/5 agreement; JSON parsed programmatically.
- `tools/check.py` run on baseline (clean) and on baseline + this file (14 problems, all
  enumerated in §6 items 1–2).
- Official-topic slugs and term/assessment facts checked against `curriculum-research.json` and
  `docs/repair/research-y3-econ-b.md` §6.
- Prerequisite links, hub content (Solow steady state, convergence rate, O-Ring) and
  `mistake-patterns.js` ids all verified to exist.
