# Evaluation report — scope: climate (Job G8, BUSI60020)

**Draft under review:** `content/year-3/economics-and-finance-of-climate-change.html` (hub; draft 407 lines vs main 321; diff +91/−5)
**Evaluated:** 7 August 2026, read-only, against main + `docs/repair/research-y3-econ-b.md` (§8, BUSI60020) + `data/curriculum-research.json` officialProvenance + `docs/coverage-overrides.json` + `docs/id-baseline.json`.

**Verdict: LAND_WITH_FIXES** — the mathematics is flawless (53 numeric claims recomputed, 1 prose quantifier wrong), the provenance labelling follows house convention exactly, and the repairs are exactly the "smallest sufficient" hub-section-with-worked-example repairs the brief prescribed. But two provenance sentences overstate their evidence in a way this platform's whole repair effort exists to prevent, and one worked-example quantifier is numerically wrong. Three named fixes.

---

## 1. Completeness

- Full diff read (5 hunks): (1) learning-order paragraph + new checklist-provenance paragraph; (2) six new hub sections "Core lesson D"–"Core lesson I" + inventory-arithmetic addition to the carbon-scopes definition box; (3) four new formula-table rows; (4) three new quiz questions (+ one comma join fix on the previously-last question); (5) assessment-section rewrite. Full draft read to EOF.
- File ends properly: closes `</div></main>…</body></html>`; scripts block intact.
- **HTML tag balance:** custom `html.parser` stack check — 0 errors, 0 unclosed tags at EOF.
- **Quiz JSON:** the single `<script type="application/json">` block parses; quiz id unchanged (`y3-economics-and-finance-of-climate-change-quiz`), 8 questions (5 existing + 3 new).
- **No lesson files added** — the repairs are inline hub sections, so no `data/parts/*.lessons.js` or roster changes are needed, and indeed none exist in the draft set. Three-way consistency is vacuously satisfied.
- **Claims of content that does not exist — all verified to exist:**
  - "Lessons D–I were added…" — all six sections D, E, F, G, H, I are present in the draft. The learning-order sentence's mapping (D, A, E, F, B+G, H, I, C) matches the page.
  - "The problem set's question 1 assesses this material" (Lesson D) — `ps-y3-economics-and-finance-of-climate-change` Q1 is the Kaya identity (8 marks). PS numbers 1/2/−1.5/−0.5 ≠ draft example 1.2/2.8/−2.1/−0.6 → "uses different numbers" ✓.
  - "question 3(c)(d) assesses a border-charge computation" (Lesson F) — PS Q3(c) computes €65×2=€130/t steel, (d) leakage discussion. Draft example £80×0.9=£72/t cement → different ✓.
  - "question 5(b) assesses expected annual loss with different numbers" (Lesson H) — PS Q5(b): £200m at 1%→4% (£2m→£8m). Draft: £30m/£120m at 2%/0.5% (£1.2m) → different ✓.
  - "question 5(c) computes a greenium with different numbers" (Lesson I) — PS Q5(c): 3.90%−3.82% = 8bp greenium ✓ (note: the lesson itself carries no greenium number, so "with different numbers" is slightly loose, but nothing false).
- Pyrunner block is unchanged from main; ran it anyway — output matches the `expected-output` block character-for-character.

## 2. Curriculum mapping (verbatim-quote audit)

| Draft quote | Research-doc/official text | Match |
|---|---|---|
| Nine bullets "Economic Growth, Technology and Greenhouse Gas Emissions · … · Climate sensitive valuation" (incl. trailing periods on bullets 7 and 8) | research-y3-econ-b.md §8.2 verbatim list | **exact** ✓ |
| "The course builds on earlier discussions of climate change in Year 1 and Year 2 of the degree" | §8.2 | **exact** ✓ |
| LO4 "Estimate the potential of; need for; and impact of adaptation" | §8.1 official LO list, 4th item | **exact** ✓ |
| "30% Individual report (Coursework)" / "70% Examination" | §8.1 (p47) | **exact** ✓ |
| "nine bullets" / "twelve rows below" | 9 counted in quote; 12 topic-list `<li>` counted | ✓ |
| "Y3 Handbook 2025-26 v2, p47" | fetch log §1 (handbook v2, MD5-verified) + §8 heading "handbook p47" | ✓ |
| Per-lesson bullet attributions D=1st, E=2nd(capture half), F=3rd, G=5th(uncertainty half), H=7th(physical half)+LO4, I=6th+8th | ordinal positions in the nine-bullet list | ✓ all correct |

**Two overstatements found (Defects 2 and 3 below):**

1. Checklist provenance: *"Uniquely among the Year 3 business electives, this list carries no hedging preamble ('Topics will include' appears on the other four modules but not here)"*. The evidence (research doc §8.2, §9.4) supports uniqueness only **among the five group-B electives**. `curriculum-research.json` records BUSI60050 Financial Engineering — also a Year 3 elective — as *"No hedge on this outline"*, and BUSI60051 has no published topic list at all; so the claim is false for the full Y3 elective set. Additionally the exact phrase "Topics will include" does **not** appear on BUSI60012, whose hedge is *"Topics covered in this module will include:"* — the parenthetical presents as a quote a phrase that is wrong for one of the four.
2. Assessment: *"the only module of the Year 3 business electives whose coursework line carries an official '(Coursework)' tag"*. Contradicted by the research doc's own §6.1: BUSI60054's official assessment is `30% Individual problem set` / `70% Individual final paper **(Coursework)**` (mirrored in curriculum-research.json). The research doc's §8.1 sentence ("of the five, only this module's coursework line carries an official '(Coursework)' tag") is itself internally inconsistent with §6.1; the draft compounds the problem by widening the set to all Y3 business electives. The uniqueness claim must go.

**Coverage claims:** "Lessons D–I were added … so that every published content bullet now has hub teaching" — verified at the claimed strength: all 9 bullets now map to hub sections/lessons; the weakest link is the accounting half of bullet 4, served by a (new) worked mini-example inside the definitions box plus quiz Q4 + trap bullet, i.e. "hub teaching" but not a dedicated lesson. The sentence claims only "hub teaching", so it does not overstate. The removal of main's unsourced "written examination" (research doc discrepancy §8.3.1) is a genuine fidelity improvement. "Prerequisites … remain this platform's editorial suggestions" correctly preserves the editorial framing. House labels: every new section carries "Authored in the August 2026 repair batch (G8); pending independent verification." — identical convention to landed G7 pages (development-economics.html).

## 3. Correctness — every number recomputed (python3, first principles)

53 numeric claims checked; **52 correct, 1 wrong**.

- Lesson D: 1.2+2.8−2.1−0.6=+1.3 ✓; 1.013²⁰=1.29476≈1.2948, "almost 30%" ✓; −3−1.2−2.8=−7 ✓; practice −5−0.2−1.5−(−1.5)=−5.2 ✓ and check-sum 0.2+1.5−5.2−1.5=−5.0 ✓. **WRONG: "more than three times their current pace" — required 7%/yr vs current combined intensity pace 2.7%/yr = 2.59×, not >3×.**
- Lesson E: 25-yr 5% annuity factor 14.09394≈14.0939 ✓; 1000/14.0939=70.95 ✓; /8=8.87 ✓; "≈£9/t" ✓.
- Lesson F: 25/100=25% ✓; 100×0.75=75 ✓; 80×0.9=72 ✓; 100−10=90 ✓; practice 21, 39 (=60×0.65), 10.5, 49.5 ✓ all.
- Lesson G: E[T]=3.25 ✓; 3.25²=10.5625 ✓; D=2.49% ✓; E[T²]=11.375 ✓; E[D]=2.68% ✓; ratio 1.0769, "about 8% larger" (7.69%) ✓ acceptable; shifted probs E[T²]=10.25 (0.8+5.4+4.05) ✓, E[D]=2.42% ✓, E[T]=3.1 ✓, D(3.1)=2.27% ✓, gap positive ✓.
- Lesson H: EAL 0.02×30+0.005×120=1.2 ✓; 1.2/0.06=20 ✓; doubled 2.4 ✓, 40 ✓; 40-yr 5% annuity 17.15909≈17.1591 ✓; PV 17.16 ✓; NPV +5.16 ✓; residual 1.4 ✓; practice EAL 0.35 ✓, PV 0.175×14.0939=2.466 ✓, NPV −1.034 ✓.
- Lesson I: 0.0025×500=1.25 ✓; 5 payments in years 3–7 ✓; a₇=6.00205≈6.0021 ✓; a₂=1.88609≈1.8861 ✓; diff 4.1160 ✓; PV 5.145≈5.14 ✓; "almost exactly 1% of face" (1.029%) ✓.
- Scopes box: 50,000×2.68/1000=134 ✓; 2,000,000×0.20/1000=400 ✓.
- New quiz: 1+3−2.5−0.5=1 ✓; E[T²]=11.375 ✓; 0.04×10+0.01×80=1.2 ✓; "rarer event contributes twice as much" (0.8 vs 0.4) ✓.
- Runnable code: pyrunner block (unchanged) executed; output matches expected block exactly.

## 4. Blind quiz solves (3 new questions)

Protocol caveat: stems+choices were extracted by script before consulting answer/explain fields, but the full diff (including keys) had necessarily been read during the completeness check, so this is independent re-derivation rather than a strictly blind solve.

| Q (index) | My solution | Stored key | Agree |
|---|---|---|---|
| q5 numeric (Kaya) | 1+3−2.5−0.5 = **+1%** | 1 (tol 0.01) | ✓ |
| q6 mc (Jensen) | D convex ⇒ E[D]>D(E[T]) → **choice 3** | 3 | ✓ |
| q7 numeric (EAL) | 0.04×10+0.01×80 = **£1.2m** | 1.2 (tol 0.01) | ✓ |

3/3 agree. MC hygiene: q6 patterns length 4 = choices length 4; answer index 3 in range; `null` at the answer index (house convention, matches existing q1/q3); MC answer positions across the quiz now 1, 1, 3 — the new question improves positional variety. All pattern slugs used (`units-scaling`, `probability-misinterpretation`, `conditions-ignored`, `sign-error`, `notation-misread`) exist in `data/mistake-patterns.js`.

## 5. Links and IDs

- Scripted set-diff of `href` attributes draft vs main: **zero links added, zero removed.** Nothing depends on any other draft landing.
- Scripted set-diff of ids/data-attributes (`data-topic`, `data-lesson-complete`, `data-module`, quiz `id`, etc.): **zero added, zero removed.** No new ids/slugs → no possible collision with `docs/id-baseline.json` (existing ids `y3-economics-and-finance-of-climate-change-quiz`, `…-overview`, `ps-…` all already in the baseline as expected).

## 6. Brief conformance

Brief: *"climate 4 ded/6 partial/2 mention of 12 (vs editorial); evidence table against published bullets, then smallest sufficient repairs (hub sections with worked examples usually suffice). Climate is already the closest to aligned — verify and repair only genuine published-item gaps."*

Baseline confirmed: `docs/coverage-overrides.json` records exactly 4 substantively_taught / 6 partially_taught / 2 uncovered for the 12 topics.

**Delivered:**
- Every genuine published-item gap repaired, at hub-section granularity, each with a verified worked example: D (Kaya — closes the audit's "no Kaya identity on the hub"), E (carbon capture — was uncovered), F (policy & trade — was one-line leakage definition), G (uncertainty analysis — the previously untaught half of bullet 5), H (physical risk + adaptation — closes "no hazard/exposure/vulnerability framework, no return periods" AND covers LO4's three verbs), I (climate finance intro — was uncovered — + green finance instruments with SLB arithmetic), plus emission-factor inventory arithmetic in the scopes box (closes two of the audit's three named accounting gaps).
- 3 new quiz questions targeting the new material; 4 new formula-table rows.
- Fidelity corrections: unsourced "written examination" removed (research doc discrepancy §8.3.1); official assessment lines quoted verbatim; official build-on sentence surfaced with correct editorial framing of prereqs; checklist decomposition (9→12) made explicit.
- No scope creep: no new lessons, files, ids, or links; enrichment is confined to what the published bullets license.

**Undone:**
1. The **evidence table against published bullets** was never produced (the author's session died before any report) — this evaluation now supplies it.
2. **`docs/coverage-overrides.json` not updated** — if the draft lands, at least 6 of the 12 entries become stale (e.g. growth-technology-emissions still says "no Kaya identity or EKC on the hub (0 hits for 'Kaya')", carbon-capture still says "uncovered — honest gap"). Proposed replacement entries are in §8.
3. Nothing else: the brief scoped this job to verify-and-repair only.

## 7. Defects and exact fixes (all in `content/year-3/economics-and-finance-of-climate-change.html`, draft version)

**Defect 1 — wrong multiple in Lesson D worked example (draft line 179).**
Required combined intensity decline 7%/yr vs current 2.1+0.6=2.7%/yr → 7/2.7 = 2.59×, not "more than three times".
- OLD: `the two intensity terms together must deliver \(-3 - 1.2 - 2.8 = -7\%\) a year — more than three times their current pace.`
- NEW: `the two intensity terms together must deliver \(-3 - 1.2 - 2.8 = -7\%\) a year — about 2.6 times their current pace.`

**Defect 2 — false uniqueness + misquoted hedge phrase in checklist provenance (draft line 74).**
BUSI60050 (a Y3 elective) also has no hedge; BUSI60012's hedge is "Topics covered in this module will include:", not "Topics will include".
- OLD: `Uniquely among the Year 3 business electives, this list carries <strong>no hedging preamble</strong> ("Topics will include" appears on the other four modules but not here), though Imperial makes no explicit completeness claim either.`
- NEW: `This list carries <strong>no hedging preamble</strong> — the nine bullets follow the "Module Content" heading directly, and among the five Year 3 economics-and-finance electives re-verified in the August 2026 research pass it is the only one without a "Topics will include"-style hedge — though Imperial makes no explicit completeness claim either.`

**Defect 3 — false "(Coursework)"-tag uniqueness in assessment section (draft line 368).**
BUSI60054's official line is `70% Individual final paper (Coursework)` (research doc §6.1), so BUSI60020 is not the only Y3 business elective with an official tag; the research doc's own §8.1 uniqueness sentence conflicts with its §6.1 and cannot be safely relied on even for the five.
- OLD: `an individual report worth 30% — the handbook prints <em>"30% Individual report (Coursework)"</em>, the only module of the Year 3 business electives whose coursework line carries an official "(Coursework)" tag — and an examination worth 70%.`
- NEW: `an individual report worth 30% — the handbook prints <em>"30% Individual report (Coursework)"</em> — and an examination worth 70%.`

**Non-defect observations (no fix required):** Lesson I's "computes a greenium with different numbers" is loose (the lesson quotes no greenium number) but not false; "about 8% larger" (7.69%) and "almost exactly 1% of face" (1.029%) are fair roundings; the accounting half of bullet 4 receives box-level rather than lesson-level teaching, which the draft's "hub teaching" wording correctly does not overstate.

## 8. Proposed coverage-override updates if landed (with the three fixes)

Format follows existing `docs/coverage-overrides.json` entries; module prefix `y3-economics-and-finance-of-climate-change/` omitted.

| topicKey | status | note / hubEvidence |
|---|---|---|
| growth-technology-emissions | substantively_taught | hubEvidence: Core lesson D — Kaya identity in growth-rate form; worked +1.3%/yr example with 20-yr compounding (1.2948); inversion to the −7%/yr intensity requirement; practice (−5.2%/yr) + solution; quiz Kaya item; formula-table row. PS Q1 (8 marks) unchanged. G8 repair, pending independent verification. |
| carbon-capture | substantively_taught | hubEvidence: Core lesson E — merit-order framing on the Lesson A MAC curve; worked forestry annuitisation (£1,000/ha ÷ 14.0939 ÷ 8 t = £8.87/t) against £90/t price; permanence, additionality, land-opportunity-cost caveats. No practice question or quiz item — the thinnest of the six new sections. G8 repair, pending verification. |
| climate-policy-and-trade | substantively_taught | hubEvidence: Core lesson F — leakage rate and BCA definitions; worked 25% leakage → 75 Mt global cut and £72/t cement border charge; practice (39 / 49.5 Mt) + solution; formula-table row. PS Q3(c)(d) unchanged. G8 repair, pending verification. |
| integrated-assessment-models | substantively_taught | note update: the uncertainty-analysis half of the bullet is now explicitly taught — Core lesson G (Jensen: D(E[T])=2.49% vs E[D]=2.68%, fat-tails/Weitzman framing, in-text recompute exercise, quiz item, formula-table row) extends Lesson B. |
| introduction-to-climate-finance | substantively_taught | hubEvidence: Core lesson I first half — the two jobs of climate finance, actor map, mitigation-vs-adaptation finance gap. Discursive (the section's arithmetic sits in the instruments half); borderline vs partially_taught if the audit bar demands a numeric example specific to this slug. G8 repair, pending verification. |
| green-finance-instruments | substantively_taught | hubEvidence: Core lesson I second half — green bond vs SLB; worked SLB step-up PV (£1.25m × (6.0021−1.8861) = £5.14m ≈ 1% of face) with incentive-reading; carbon markets tie-in. PS Q5(c) 8bp greenium unchanged. G8 repair, pending verification. |
| quantifying-physical-risk | substantively_taught | hubEvidence: Core lesson H — EAL definition, return-period-to-probability conversion, hazard × exposure × vulnerability; worked £1.2m→£2.4m EAL, £20m→£40m capitalised, adaptation NPV +£5.16m mapped to LO4's three verbs; practice (NPV −£1.034m, do-not-adapt) + solution; quiz EAL item; formula-table row. PS Q5(b) unchanged. G8 repair, pending verification. |
| carbon-accounting | partially_taught | note update: emission-factor inventory arithmetic now present (Scope 1 = 134 tCO₂e from 50,000 L diesel × 2.68; Scope 2 = 400 tCO₂e from 2 GWh × 0.20) inside the definitions box, closing two of the audit's three named gaps; financed-emissions arithmetic still absent and teaching remains box-level, not a dedicated lesson. Upgrade to substantively_taught is defensible but not proposed. |
| emissions-trading-schemes | partially_taught | unchanged — draft adds nothing scheme-design-specific. |
| economics-of-mitigation / climate-sensitive-valuation / quantifying-transition-risk | substantively_taught | unchanged. |

Post-landing tally: 10 substantively_taught / 2 partially_taught (vs 4/6/2 before) — consistent with the brief's expectation that climate needed only genuine published-item gap repairs.
