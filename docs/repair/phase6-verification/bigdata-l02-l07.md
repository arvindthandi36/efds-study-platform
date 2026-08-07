# Phase 6 independent verification — bigdata-l02-l07 (C-BIGDATA output)

**Verifier scope:** `content/year-3/big-data-for-economic-growth-and-development/lesson-02-night-lights-satellite-measurement.html`,
`lesson-07-firm-productivity-resources-culture-limits.html`, the hub
(`content/year-3/big-data-for-economic-growth-and-development.html`) and registry
(`data/parts/module-y3-big-data-for-economic-growth-and-development.lessons.js`) changes, and the
6 restored links + retained planned-markers in `lesson-01-growth-accounting-structural-transformation.html`.
Author record: `docs/repair/phase3-G8-bigdata.md`; de-link history: `docs/repair/integrate-INT-BD.md`.
**Date:** 8 August 2026. **Method:** every scoped file read end to end; every numeric claim recomputed
from first principles with python3; all 5 pyrunner blocks extracted and executed; all 10 new quiz
questions blind-solved from extracted stems+choices before comparing with stored keys; verbatim quotes
byte-checked against `docs/repair/research-y3-econ-b.md` §6 and the `officialProvenance` block in
`data/curriculum-research.json`; coverage claims checked against `data/coverage.js`; links, tag balance,
quiz JSON and KaTeX hygiene checked; repo QC tools (`tools/check.py`, `check_rosters.py`,
`check_coverage.py`, `check_duplicates.py`) run read-only.

**Verdict: DEFECTS_FOUND — 1 confirmed defect (a wrong number inside one quiz explanation) and
1 confirmed micro-defect (a near-verbatim "published wording" quote missing its serial comma), plus
3 MINOR observations. Everything else — all worked-example arithmetic, all practice solutions, all
5 code blocks, all 10 quiz keys, all link restorations, all coverage and honesty claims — verified clean.**

---

## 1. CONFIRMED DEFECTS

### D1 — lesson-02 quiz q1 explain: "0.0286⁻¹-style weights" is not a quantity in the computation — CONFIRMED_DEFECT
- **File:** `content/year-3/big-data-for-economic-growth-and-development/lesson-02-night-lights-satellite-measurement.html`, quiz JSON, q1 `explain` (line 270).
- **Text:** "The common slip is weighting by inverse standard deviations rather than inverse variances, which gives \\(0.0286^{-1}\\)-style weights and 0.6316 …"
- **Recomputation:** inverse-sd weighting uses 1/0.06 = 16.6667 and 1/0.035 = 28.5714; the resulting
  weight on lights is 28.5714/45.2381 = **0.6316** (the headline distractor value is correct).
  But 0.0286⁻¹ = 34.97 equals none of these quantities; no reading of the problem produces 0.0286
  (1/(1/0.06+1/0.035) = 0.0221; the combined sd is 0.0302; the checkpoint sd is 0.0263). The intended
  notation is evidently the inverse of a standard deviation, i.e. 0.035⁻¹ = 28.6.
- **Consequence:** a student who checks the explanation's arithmetic hits a number that cannot be
  reproduced. The stored answer (0.7461), tolerance, and the 0.6316 distractor value are all correct.
- **Proposed fix (old → new):** `which gives \\(0.0286^{-1}\\)-style weights and 0.6316`
  → `which gives \\(0.035^{-1}\\)-style weights and 0.6316`.

### D2 — lesson-02 provenance: "the published wording is geospatial, text and other data sources" drops the official serial comma — CONFIRMED_DEFECT (micro)
- **File:** same file, Provenance box (line 33).
- **Text:** "the published wording is geospatial, text and other data sources".
- **Check:** the official wording, byte-verified in `docs/repair/research-y3-econ-b.md` §6.4 and in
  `curriculum-research.json` `officialProvenance.topics.slugsWithNoSupportInOfficialText`, is
  *"geospatial, text, and other data sources"* (comma after "text"). The hub's provenance paragraph
  carries the exact form; lesson-02's does not. A "the published wording is…" claim is a verbatim claim
  and must byte-match.
- **Proposed fix (old → new):** `the published wording is geospatial, text and other data sources`
  → `the published wording is geospatial, text, and other data sources`.

---

## 2. MINOR (no action required)

- **M1 — lesson-07 WE2 precision claim.** "(Constants carry lesson 1's rounding, so the baseline
  reproduces GDP 100 to five decimal places rather than exactly.)" The baseline computes 100.000014:
  agreement with 100 holds to **four** decimal places (100.0000); at the fifth decimal it reads
  100.00001. The code block honestly prints 100.000014, so no reader is misled about the value; the
  wording "to five decimal places" is off by one place. Suggested (optional) fix: "five" → "four".
- **M2 — LO paraphrases quoted as official outcomes.** Lesson-02 quotes "work with and interpret
  geospatial data" / "select and apply big-data methods suited to economic questions" and lesson-07
  quotes LO2/LO3 in quotation marks after "official learning outcomes". These byte-match the platform's
  recorded outcome list in `curriculum-research.json` (whose `officialProvenance` marks all five as
  paraphrases — Imperial's verbatim LO5 is "Evaluate and interpret geospatial data"). This is the
  identical convention used by the previously integrated lesson-01 (same construction, line 33) and the
  hub's Learning-outcomes list; the numbering (5, 2, 3) matches the recorded order. Recorded here so the
  convention is a known, deliberate one; no per-file action.
- **M3 — `data/coverage.js` `growth-models-solow-o-ring` hubEvidence truncated mid-word** ("…4 practice
  questions with ful"). The string is cut at the repo-wide 260-character cap that truncates dozens of
  hubEvidence fields across `coverage.js` (verified: >20 other entries end mid-word at exactly 260
  chars). Systemic, pre-existing formatting behaviour of the coverage pipeline, not introduced by
  C-BIGDATA; the truncated claim is true of the hub as far as it goes.

---

## 3. Numbers recomputed (all OK unless listed above)

Every value below recomputed with python3 from first principles and compared with the printed value.

**Lesson 02** (44 checks): lights-based 0.30×12.0 = 3.6; precisions 1/0.02² = 2500, 1/0.035² = 816.3265,
1/0.06² = 277.7778; λ = 0.753846 / 0.253886; combined 6.1631% / 4.4632%; precision sums 3316.33 /
1094.10; sds 0.0174 / 0.0302 (0.0302/0.06 = 0.504 → "halves the uncertainty" fair); checkpoint 625,
1441.3265, λ = 0.433628, combined 5.0743%, sd 0.0263; composition table true 2.6/3.8/5.0/6.2,
biases −0.6/−1.8/−3.0/−4.2; Zipf 8-city slope −1.0177, R² 0.9993; agglomeration slope 0.0504,
R² 0.9726, 2^0.0504−1 = 3.56%; Moran's I 3×3 = 0.4732, E[I] = −0.125; Solutions: 400 & 1111.1111,
λ = 0.264706, 1.588235 + 1.838235 = 3.426471, sd 0.025725; 1600, λ = 0.590164; 0.28/0.85 = 0.329412;
6.6% true / −3.6 pp bias (= −(9−3)×0.6); Q4 slopes −0.9968 and −0.6865 (16/4.1 = 3.9 ≈ "roughly four
times"); Q5 Moran's I = 0.4000 (S₀ = 6, Σd² = 10) vs −0.3333. Quiz explains: 816.3265/1094.1043 = 0.7461;
7.0 − 4.45 = 2.55; inverse-sd distractor 0.6316 (see D1).

**Lesson 07** (45 checks): ratio (2/1)^{1/(1−0.5)} = 4 → L₁ = 80/L₂ = 20; observed 21.213203; efficient
17.888544 + 4.472136 = 22.360680; ratio 1.054093 → 5.41%; MPLs 0.141421/0.070711 → wedge 0.5000;
checkpoint true MPL 0.111803, measured 0.089443, phantom wedge 0.20; WE2 with A_n = 6.286540, β = 0.65,
A_a = 2.140868, γ = 0.55: baseline La 48.0000, GDP 100.000014; rents 10 → La 10.9878, Ln 89.0122,
Yn 116.2931, domestic 124.2931, total 134.2931, windfall 34.29, 37.0 workers leave; rents 5 →
La 26.5631, total 120.6257; fall 13.667460, amplification 2.7335× (crash 120.63 > autarky+rents 105);
culture OLS slope 0.568468, intercept 0.188468, R² 0.990073 (0.5685×40 = 22.7 ≈ "about 23 points";
"57p in the pound" fair); targeting tp 240, fp 105, flagged 345, exclusion 20%, leakage 0.304348,
PPV 0.695652, cost 34,500 / leak 10,500, 143.75 vs 333.33, reduction 0.569; Solutions: L₁ = 90,
28.460499 + 3.162278 = 31.622777 vs 28.284271 → 11.80%, τ = 0.666667; rents 6 → La 22.9655, Ln 77.0345,
Yn 105.8662, total 123.8662, fall 10.4269, amplification 2.6067 (< 2.7335: rises with shock size as
claimed); predicted trust 0.4727, surviving gap 0.1706; flagged 500 (350+150), exclusion 30%, leakage
30%, PPV 70%; tightened: flagged 375 (300+75), leakage 20%, exclusion 40%. Quiz explains: 105/1000 =
0.105, 105/700 = 0.15, 60/300 = 20% all correct.

**Hub applied-themes** (20 checks): MA_A 0.65 → 0.821429 (+26.37% → "26.4"), MA_B 1.166667 → 1.833333
(+57.14%), MA_C 0.366667 → 0.619048 (+68.83%); income effects at elasticity 0.1: +2.368/+4.624/+5.377%
(quoted 2.4/4.6/5.4); checkpoint (a) MA_A = 1.0 (+53.8%), 1.5385^0.1 − 1 = 4.40%; Harris–Todaro
0.55×2.5 + 0.45×0.8 = 1.735; p* = 0.2/1.7 = 0.117647; checkpoint (b) 0.4/1.9 = 0.210526 (direction of
interpretation correct); procurement 137/110 − 1 = 24.55% → "24.5%", 40×27 = 1,080; checkpoint (c)
121/110 − 1 = 10.0%, 40×11 = 440.

Total: **109 numeric checks; 1 wrong number (D1) + 1 wrong precision-wording (M1); everything else OK.**

## 4. Code runs

All 5 pyrunner blocks (3 in lesson-02, 2 in lesson-07) extracted, html-unescaped, executed with
python3. Stdout matches the `expected-output` blocks byte-for-byte up to the presence/absence of the
final newline inside the `<pre>` (lesson-02 block 2 matches strictly including it; the other four
`<pre>` blocks omit the trailing newline — the platform's prevailing convention; OK). No R blocks in
scope; the hub's Core-lesson-3 simulation (0.2853 / R² 0.9553) is pre-existing content, re-run anyway:
reproduces.

## 5. Blind quiz solves (10/10 agree)

Stems+choices extracted by script; numerics solved with python3 from the stem alone; MC solved from
the stem before comparison.

| Quiz / Q | My independent answer | Stored key (tol) | Agree |
|---|---|---|---|
| l02 q1 | (1/0.035²)/(1/0.06²+1/0.035²) = 0.746114 | 0.7461 (0.002) | ✓ |
| l02 q2 | agriculture-led + high s_a maximises −(g_a−g_n)s_a → choice 0 | 0 | ✓ |
| l02 q3 | 0.25×7.0 + 0.75×3.6 = 4.45 | 4.45 (0.01) | ✓ |
| l02 q4 | positive spatial autocorrelation → iid SEs too small → choice 2 | 2 | ✓ |
| l02 q5 | top-coding released at unharmonised 2012 splice → choice 3 | 3 | ✓ |
| l07 q1 | 22.360680/21.213203 − 1 = 5.4093% | 5.41 (0.02) | ✓ |
| l07 q2 | measured dispersion an upper bound → choice 3 | 3 | ✓ |
| l07 q3 | 105/(240+105) = 0.304348 | 0.3043 (0.002) | ✓ |
| l07 q4 | shared destination environment differences out → choice 0 | 0 | ✓ |
| l07 q5 | crash unwinds the food-import reallocation → choice 2 | 2 | ✓ |

Structure: both quiz JSON blocks parse after html-unescape; ids
`…-l02-check` / `…-l07-check` unique repo-wide (check.py: 195 quizzes, clean; not colliding in
`docs/id-baseline.json`); numeric answers within stated tolerances; every MC `patterns` array has
length == choices length, exactly one `null`, at the answer index; answers in range; MC key positions
0, 2, 3, 3, 0, 2 — varied. All pattern tags are valid `data/mistake-patterns.js` ids.

## 6. Provenance

- Hub checklist paragraph: all six Module Content bullets byte-match `research-y3-econ-b.md` §6.3
  (*"Growth models: Solow, O-Ring, etc."*, *"Structural transformation and urbanisation"*,
  *"Geospatial data and econometrics"*, *"Culture and development"*, *"Natural resources"*,
  *"Partial vs general equilibrium"* — two match across the doc's line-wraps after whitespace
  normalisation). *"Topics will include:"* preamble matches. Description quote
  *"infrastructure, migration, urbanization, firm productivity, natural resources, and corruption"*
  (US spelling preserved) matches. "satellite appears in no official text" and "'measurement' is a
  platform addition" both match `officialProvenance`. OK.
- Lesson-02 provenance: bullet quotes byte-match; official-wording paraphrase defect D2 above;
  "Spring term per the programme-specification structure table (the handbook's planner places 2025-26
  delivery in Autumn — see the recorded uncertainty)" reproduces lesson-01's hedged wording exactly and
  the uncertainty is recorded in `data/uncertainties.js`. Official-topic slugs named match
  `curriculum-research.json` and the registry `officialTopics`. OK apart from D2/M2.
- Lesson-07 provenance: both bullet quotes and the description quote byte-match; firm productivity
  correctly labelled description-official; the limits section carries an explicit platform-enrichment
  provenance note. OK apart from M2.

## 7. Coverage truth (`data/coverage.js`)

All nine C-BIGDATA-touched entries checked claim-by-claim against the files:
`geospatial-data-and-econometrics` (6.1631/4.4632, weights 0.7538/0.2539, Moran 0.4732, splice, 5
practice, 5-q check — all true), `urbanisation` (−1.0177, 0.0504, practice Q4, PS Q3(c) exists in
`data/assessments.js`), `culture-and-development` (0.5685, 0.9901, practice Q3, quiz q4),
`firm-productivity` (5.41%, wedge 0.50, 20%→20% checkpoint, practice Q1, quiz q1–q2),
`natural-resources-and-development` (34.29, 2.7335×, practice Q2, quiz q5),
`structural-transformation`, `partial-vs-general-equilibrium` (lesson-01 figures 4.2051, 9.6154 →
6.2758, 1.5321 — true), `text-and-satellite-data` / `infrastructure-and-development` / `migration` /
`corruption-measurement` kept honestly `partially_taught` with true hub-brief citations (p* 0.1176;
+26/+57/+69%; 24.5%, ≥1,080; PS Q2(d)/Q4(a)/Q4(b)/Q5 all present in the module problem set). No
overstatement found. `tools/check_coverage.py`: clean (386 topics).

## 8. Links, structure, restorations

- **Restored links (6 sites):** WE1 reading → lesson-07 (byte-matches INT-BD's recorded old text);
  checkpoint 2(c) → lesson-07 (byte-match); full-only triple: lesson-02 anchor restored, lessons 5/6
  plain with the reworded covering clause "— the latter two planned for later lessons in this strand";
  Related-lessons bullets for lessons 2 and 7 (re-authored — correctly flagged as such in
  phase3-G8-bigdata §7.4 since INT-BD recorded no original text); Next action restored to INT-BD's
  recorded old text **byte-identically**. `grep 'href="lesson-0'` on lesson-01: exactly 3 links to
  lesson-02 + 3 to lesson-07; both targets exist on disk.
- **Retained planned markers (4 sites):** provenance (lesson 4), checkpoint 2(b) (lesson 4), full-only
  covering clause (lessons 5/6), limitations (lesson 4). All reference only lesson-04/05/06 — none of
  which exists on disk (directory holds only lessons 01, 02, 07) — so every marker is still true, and
  no marker survives for a target that now exists. OK.
- **Links:** every internal href in all four scoped files resolves on disk (l01 17, l02 19, l07 14,
  hub 17 internal hrefs; 0 broken).
- **HTML:** tag balance clean on all four files (scripts/textareas/pres stripped before checking).
- **KaTeX:** `$$` counts even (10/4/0/4); no `\[`/`\]` anywhere; `\(`/`\)` balanced (146/101/119/140
  pairs); no raw `<`/`>` inside any math authored by this job (`\lt`/`\gt` used); the two `&lt;`/`&gt;`
  hits inside hub math are in the pre-existing untouched Solow/O-Ring definition boxes, exactly as the
  author record states.
- **Registry:** `new Function` syntax check via JavaScriptCore: OK. l02/l07 entries follow the l01
  pattern; `estMinutes` 80/90 agree with the lesson badges and the hub roster rows; `officialTopics`
  agree with each lesson's provenance block; summaries accurate. Both ids now present once each in
  `data/generated.js` (central build has run), and `tools/check.py` reports clean (221 files, 195
  quizzes; single pre-existing advisory in an unrelated econometrics-2 file). `check_rosters.py` clean
  (27 modules, 139 lesson pages); `check_duplicates.py`: no within-module duplicates.

## 9. Honesty

Hub roster note truthfully states lessons 1/2/7 authored, slots 3–6 unbuilt with the recorded plan
for 4/5/6 and slot 3's unrecorded topic; the applied-themes section and checklist paragraph carry
repair-batch labels and "pending independent verification"; lesson-02's next action and lesson-07's
limitations + next action repeat the unbuilt-slots statement; lesson-07's limits section is labelled
platform enrichment; the lesson-01 Related-lessons re-authoring is disclosed in the author record. The
"satellite is the platform's word" honesty note appears in lesson-02 and the hub. No claimed section,
lesson or coverage that does not exist was found.

---

**Summary: DEFECTS_FOUND — D1 (wrong number 0.0286⁻¹ in l02 quiz q1 explain; fix → 0.035⁻¹) and
D2 (missing serial comma in l02's "published wording is…" verbatim claim; fix → add the comma).
Both are one-token fixes; nothing else in 109 numeric checks, 5 code runs, 10 blind quiz solves,
provenance byte-matching, coverage truth, link restorations, or honesty labelling failed.**
