# Phase 6 independent verification — scope g1-macro1-probstat

**Verifier:** independent (did not author the material). **Date:** 8 August 2026.
**Scope verified:** `content/year-1/macroeconomics-1/lesson-01-national-accounts-measurement.html`,
`lesson-02-labour-markets-as-ad.html`, `lesson-03-money-interest-rates-financial-markets.html`;
the G1-added parts of `content/year-1/macroeconomics-1.html` (lesson roster, coverage map,
consumption-and-saving section, 3 appended quiz questions);
`data/parts/module-y1-macroeconomics-1.lessons.js`; the G1 cross-module mapping section and
3 appended quiz questions in `content/year-1/probability-and-statistics.html`; and the author
record `docs/repair/phase3-G1.md` (claims re-verified).
**Method:** every file read end to end; every numeric claim recomputed from first principles with
python3 (sympy for the simultaneous AS–AD systems, scipy for the t critical value); every runnable
code block extracted and executed; all 28 quiz questions solved independently from stems extracted
by script before comparison with stored keys; verbatim quotes byte-compared (entity-decoded)
against `docs/repair/research-y1.md`; provenance compared against the `officialProvenance` blocks
in `data/curriculum-research.json`; coverage claims compared against `data/coverage.js` and
`docs/coverage-overrides.json`; links, tag balance, quiz JSON, KaTeX hygiene and the lesson
registry checked mechanically.

**Verdict: DEFECTS_FOUND — 3 confirmed defects (all low-severity provenance/labelling, none
numerical), 5 minor observations. All 129 recomputed numbers are correct; all 28 quiz keys agree
with independent solves; all code blocks reproduce their printed outputs; all verbatim quotes
byte-match the research record.**

---

## 1. Numbers recomputed (129 checks, all pass)

Every check recomputed blind in python3; entries state the claim and the recomputed value.

### Lesson 1 — national accounts (44 checks, all pass)
- WE1 three-firm economy: VA 100+150+350 = 600; expenditure 600 (final bread sale); wages
  60+90+200 = 350; profits 40+60+150 = 250; income 350+250 = 600; turnover 100+250+600 = 950;
  over-count 950/600−1 = 58.3% (text prints "58%", acceptable) ✓
- WE2: nominal Y2 = 104×2.20+55×6.30 = 228.8+346.5 = 575.3; nominal growth 15.06%; real Y2 =
  208+330 = 538; real growth 7.6%; deflator 575.3/538×100 = 106.933 → 106.93; CPI basket
  220+315 = 535 → index 107.0 → 7.00%; reconciliation 1.076×1.06933 = 1.15057 ≈ 1.1506 ✓;
  shortcut 15.06−6.93 = 8.13, overstating 7.6 by 0.53 ("half a point") ✓; bread +10%, cheese +5% ✓
- WE3: LF 29.76+1.24 = 31.0m; u = 1.24/31.0 = 4.0%; participation 31/40 = 77.5%; exit case
  0.84/30.6 = 2.745% → "2.7%"; 30.6/40 = 76.5% ✓; 40−31 = 9m outside the labour force ✓
- S–I identity: 1170+306+360−36 = 1800 ✓; S = 1800−324−1170 = 306; public −36; national 270;
  I+(X−M) = 306−36 = 270 ✓ (the financing narrative is internally consistent)
- Practice 1: VA 80+130 = 210 = expenditure = income (120 wages + 90 profits) ✓
- Practice 2: 1113/1.06 = 1050.0; real growth 5.0%; nominal 11.3%; 1.05×1.06 = 1.113 ✓;
  cross-term 0.003 = 0.3pt ✓
- Practice 3: 1.5/31.5 = 4.76%, 31.5/40 = 78.75%; 1.2/30.7 = 3.91%, 30.7/40 = 76.75%; fall
  0.85pt; LF −0.8m; participation −2.0pt ✓
- Quiz: 390−140 = 250 ✓; 828/720×100 = 115 (distractor 720/828×100 = 86.96 ≈ 87) ✓;
  I = 240−30 = 210 ✓

### Lesson 2 — labour markets and AS–AD (27 checks, all pass; sympy on the simultaneous systems)
- WE1: (1.06−0.96)/2 = 5%; m = 1/0.96−1 = 4.1667% ≈ 4.17%; benefits (1.10−0.96)/2 = 7%;
  markup case (1.06−0.94)/2 = 6% ✓
- Okun: 0.4×(4−2) = 0.8pt fall; 0.4×(0−2) = 0.8pt rise ✓
- WE2 (sympy): initial (Y,P) = (500, 1.5); short-run after AD→860−200P with Pᵉ=1.5:
  (530, 1.65), AD check 860−330 = 530 ✓; +6% output, +10% prices ✓; medium run (500, 1.8),
  +20% prices ✓
- WE3 (sympy): Yₙ=480 → short-run (490, 1.55); medium run (480, 1.6) ✓ — stagflation signature ✓
- Practice 1: (1.04−0.95)/1.5 = 6%; (1.01−0.95)/1.5 = 4% ✓
- Practice 2 (sympy): Yₙ=520 → (510, 1.45), AD check 800−290 = 510 ✓; medium run (520, 1.4) ✓
- Practice 3: 2 × 0.8 = 1.6pt over two years ✓
- Quiz: (1.03−0.95)/2 = 4% ✓; (700−600)/100 → P = 1 ✓

### Lesson 3 — money, rates, financial markets (36 checks, all pass; two conventions flagged below)
- WE1: L(0.05) = 0.2, M = 400 ✓; 400 = 2200(0.3−2i) → i = 5.909% → "5.91%" ✓; defence
  M = 2200×0.2 = 440, buy £40bn ✓; 100/1.04 = 96.1538 → £96.15; 100/1.06 = 94.3396 → £94.34;
  exact price fall 1.04/1.06−1 = −1.887% → "−1.89%" ✓ (see MINOR-3 on the printed operands)
- WE2: π ≈ 6−2.5 = 3.5%; exact 1.06/1.025 = 1.034146 → 3.41% ✓ (gap 0.085 → "0.09 points" ✓);
  i ≈ 5.0%; printed "exact" 1.015×1.035 = 1.050525 → 5.05% — arithmetic correct as printed, but
  see CONFIRMED-2 (fully exact chain gives 4.97%)
- WE3: 1.03×1.05 = 1.0815, √ − 1 = 3.995% vs average 4% ✓; 1.045² = 1.092025 ("1.09203"),
  /1.03 = 1.06022 → 6.02% ✓; inverted case 1.025²/1.03−1 = 2.0024% → "about 2.0%" ✓
- WE4: E = 0.9×110+0.1×55 = 104.50 ✓; 104.5/1.04 = 100.48, gap to 95 = £5.48 ✓; promised
  110/95−1 = 15.79% ✓; expected 104.5/95−1 = 10.00% ✓; premium 6pt ✓
- Practice 1: 100/1.1025 = 90.70; 100/1.1236 = 89.00; two-year fall −1.878% → "−1.88%";
  one-year fall 1.05/1.06−1 = −0.943% → "−0.94%"; ratio ≈ 2 ✓
- Practice 2: approx 5%/7%; exact 1.08/1.03 = 1.048544 → 4.85%; 1.02×1.048544 = 1.069515 →
  6.95% ✓; cut case 1%/3%, −4pt ✓
- Practice 3: 1.044² = 1.089936 ("1.08994"), /1.05 = 1.038034 → 3.80%, 1.2pt below 5% ✓
- Quiz: 4/96 = 4.1667 → 4.17 ✓; π = 3, i = 4 ✓; 108/96−1 = 12.5% ✓

### Macro hub additions (14 checks, all pass)
- Consumption-and-saving worked example: Y = 120/0.25 = 480; Y_D = 440; C = 350; S = 90;
  90+(40−50) = 80 = I ✓; thrift: Y = 110/0.25 = 440 (ΔY = −40 = −10×4); S = 400−310 = 90
  unchanged ✓
- Practice: Y = 170/0.2 = 850; C = 690; S = 110; 110−10 = 100 = I ✓; thrift Y = 800
  (ΔY = −50 = −10×5); S = 110 unchanged ✓
- Appended quiz: (1.05−0.95)/2.5 = 4% ✓; stagflation MC economics correct ✓; 6−2 = 4, +1.5 = 5.5% ✓
- (Out-of-scope spot checks on the pre-existing hub quiz Q1–Q5, Solow and IS–MP worked examples
  also pass: 2200; y* = 2.5 with steady-state check 0.5 = 0.5; ΔY = 48.)

### P&S hub additions (8 checks, all pass)
- Q6: SE = 3/√25 = 0.6; half-width 2.064×0.6 = 1.2384; upper 13.2384 → 13.24 (within the 0.01
  tolerance); t₀.₉₇₅,₂₄ confirmed by scipy = 2.063899 (stem's 2.064 correct); z-distractor
  12+1.96×0.6 = 13.176, which is 0.064 from the key — outside tolerance by design ✓
- Q7 Type I MC: economics correct, key 3 ✓
- Q8: 1.96×12/2 = 11.76; 11.76² = 138.2976; round UP → 139 ✓ (explain's "138.30" correct)

### phase3-G1.md §3 record
Every number listed in the record's verification section (§3, four sub-lists) was recomputed and
matches the shipped content exactly, including the MC key-position lists (macro hub [1,0,3],
PS hub [1,2,3], l01 [1,3], l02 [2,0], l03 [3,1]). The record's internal check counts (39/39,
27/27, 33/33) cannot be re-derived as counts, but every constituent value it lists is correct.
The record's claim "diff confirms hub edits are pure additions" is **not independently
verifiable** (no git history in the working copy); nothing in the current files contradicts it.

---

## 2. Code runs (4 blocks, all reproduce)

| Block | Location | Result |
|---|---|---|
| Term-structure pyrunner (G1) | l03 | fwd = 6.0218%, simple average 6.0000%; with i2=0.025 → 2.0024% ("about 2.0%" ✓) |
| VaR backtest pyrunner (pre-existing, scoped file) | P&S hub | expected 2.5; P(X≥7) = 0.0137 — matches expected-output block; seen=5 → 0.1078 ("about 0.108" ✓) |
| Dice CLT block (pre-existing, scoped file) | P&S hub | 3.5007 / 0.3100 / theory 0.3118 — byte-matches the expected-output block (seed 42 reproduces) |
| Solow case-study pyrunner (pre-existing, scoped file) | macro hub | ratio 2.00×; needed alpha 0.624 ✓ |

Registry execution: `module-y1-macroeconomics-1.lessons.js` executed under JavaScriptCore against
a stub `moduleData` containing only the overview entry → lessons array becomes
`[overview, l01, l02, l03]`; overview untouched; ids/urls/types match the HTML files. The claim
that build.py would pick it up is confirmed: `tools/build.py` concatenates `data/parts/module-*.js`
sorted, base file sorts before `.lessons.js`, and the (later-rebuilt, 7 Aug 21:14) `data/generated.js`
now contains all three registrations.

---

## 3. Blind quiz solves (28/28 agree)

Stems and choices were extracted by script to a stems-only file; each question solved
independently (python3 for numerics) and only then compared with stored keys.
**All 28 solves agree with the stored answers**: l01 4/4, l02 4/4, l03 4/4, macro hub 8/8
(5 pre-existing + 3 G1), P&S hub 8/8 (5 pre-existing + 3 G1).
Structural checks: all five quiz JSON blocks parse; every MC `patterns` array has length equal to
`choices` with exactly one `null`, at the answer index; every answer in range; every numeric
question has a tolerance and a pattern tag; all pattern slugs exist in `data/mistake-patterns.js`;
quiz ids unique platform-wide; MC key positions varied as the record states.

---

## 4. Provenance (one mismatch found)

- The six BUSI40007 Module Content items quoted as verbatim (in l01, l02, l03 provenance boxes,
  the hub coverage map and the hub consumption-section provenance line) **byte-match**
  `docs/repair/research-y1.md` §4 after HTML-entity decoding, including the en dash in
  "Economic Growth – the Solow Model and beyond" and the double hyphen in "Expectations and
  Risk -- Links…". LO2/LO3/LO4 fragments and the full LO4 sentence byte-match. The BUSI40002
  five-bullet list and LO3 quoted in the P&S hub mapping section byte-match (S3 p.31 citation
  agrees with the BUSI40002 officialProvenance block).
- **Mismatch (CONFIRMED-3 below):** every scoped macro citation reads "S3 p.37", but the
  BUSI40007 `officialProvenance` block in `data/curriculum-research.json` says
  `"handbookLocation": "S3 p.36"`. `research-y1.md` cites p.37 four times for BUSI40007 and its
  "page-34 anomaly" note establishes p.34 as the Spring-outlines contents page (outlines begin
  p.35: Accounting p.35, Micro 1 p.36, Macro 1 p.37) — so the JSON appears off by one for
  Accounting/Micro 1/Macro 1, and the G1 content is very likely the correct side of the conflict.
  Flagged regardless, per protocol.
- No fabricated Imperial specifics found; assessment splits quoted on both hubs match the
  research record (macro 20/20/60; P&S 30/70); "2025-26" facts are cited as 2025-26 throughout.

---

## 5. Coverage truth

- No coverage claim in the scoped content **overstates**. The hub coverage map's per-component
  where-taught statements were checked row by row against the actual files and are all true
  (lesson 1 does teach all three approaches/deflator-v-CPI/labour rates/S–I identity; lesson 2
  does teach WS/PS→uₙ, Okun, AS–AD with both shocks; lesson 3 does teach money market, bond
  prices, quantity theory, Fisher, term structure, risk premium; the consumption section does
  work the paradox of thrift exactly). The two honest gap labels ("and beyond" served only by the
  TFP residual; no open-economy/exchange-rate material) are accurate: "exchange rate" has zero
  teaching occurrences in the module's materials.
- The P&S mapping table's "why it meets" claims were verified against the actual section
  inventories of `foundation-companion/statistical-inference/lesson-04/05/06`: every named item
  (pivot derivation; where t comes from; four wrong readings; proportions where the formula
  fails; sample-size planning; coverage simulation; rejection-region construction; power function
  derived; one- v two-sided; duality proved; Neyman–Pearson; VaR backtest; p-values/abuse/
  replication) exists as a section in those files. The route note's forward-prerequisite claim
  holds (fc lessons 04/05 assume sampling theory, estimation and MLE — all taught by module
  lessons 4–5 and the hub mini-lessons first in the suggested route).
- `data/coverage.js` and `docs/coverage-overrides.json` are **stale relative to G1** (see MINOR-4):
  they still record the pre-repair state ("as-ad-model: uncovered — honest gap";
  "labour-markets-and-unemployment: uncovered"; macro notes saying income/output approaches and
  CPI teaching absent). These UNDERSTATE — no overstatement anywhere — but the platform now
  self-contradicts (hub coverage map says taught; coverage data says uncovered).

---

## 6. Links and structure

- All internal `href`/`src` targets in the five scoped HTML files resolve on disk (including the
  fc statistical-inference lesson links, year-2 links, projects/assessments anchors' pages).
- Tag balance: all five files balance (script-checked).
- KaTeX: no `\[ \]` delimiters; `$$` counts even; `\(`/`\)` counts equal; no raw `<`/`>` inside
  math in any G1-added content. (Legacy raw `<`/`>` exist inside inline math in the P&S hub's
  pre-existing mini-lessons — see MINOR-5.)
- Registry file: valid JS, executes cleanly, ids unique, url/type/minutes/difficulty consistent
  with the lesson pages and the hub roster; `data-lesson-state`, `data-readiness-lesson`,
  `data-lesson-complete` ids all consistent (`y1-macroeconomics-1-l01/l02/l03`); crumbs and
  script-include block match the platform convention (compared against
  `probability-and-statistics/lesson-04`).

## 7. Honesty checks

- All five G1 additions carry the visible "authored in the August 2026 repair batch (G1);
  pending independent verification" label (both lesson-page provenance boxes, hub roster rows,
  hub coverage-map intro, hub consumption-section provenance line, P&S mapping section).
- No group/oral activities in any new material; British English throughout (the only "Labor"
  occurrences are inside verbatim Imperial quotes).
- No claimed section, lesson or coverage that does not exist. The known gaps are labelled, not
  silent.

---

## Findings

### CONFIRMED_DEFECT 1 — l01 provenance box misstates pre-repair coverage
**File:** `content/year-1/macroeconomics-1/lesson-01-national-accounts-measurement.html`,
Provenance box (line 39) and the HTML comment at lines 22–26.
**Wrong text:** "the production and income approaches, the deflator, the CPI and the
labour-market definitions appeared only inside problem-set questions."
**Why wrong:** the module problem set's Q1 covers only the expenditure approach, the deflator and
the unemployment/participation rates. The production (value-added) and income approaches appear in
**no** problem-set question ("income and output approaches absent everywhere" — phase3-G1.md's own
evidence table B2, confirmed by grep), and "CPI" has **zero** occurrences in
`assessments-ps-year1-b.js`, the module qbank and the base module file — pre-repair the CPI
existed only as a passing mention in the hub's "why this matters" bullet. Three of the five listed
items were absent entirely, not problem-set-only.
**Fix (old → new):** "…the production and income approaches, the deflator, the CPI and the
labour-market definitions appeared only inside problem-set questions" → "…the deflator and the
labour-market definitions appeared only inside problem-set questions, and the production and
income approaches and the CPI were taught nowhere at all". Amend the HTML comment
("…leaving the production and income approaches, the deflator/CPI distinction and the
unemployment denominators to the problem set alone") to match.
**Severity:** low (the true prior state was worse than claimed, so the repair rationale is
strengthened, not weakened — but the sentence as written is false).

### CONFIRMED_DEFECT 2 — l03 worked example 2 labels a mixed computation "exact"
**File:** `content/year-1/macroeconomics-1/lesson-03-money-interest-rates-financial-markets.html`,
Worked example 2, Step 3.
**Wrong text:** "exactly, \(1+i=1.015\times1.035=1.05053\), so \(i=5.05\%\)."
**Why wrong:** Step 2 of the same example just derived the exact medium-run inflation as
1.06/1.025 = 1.034146 (3.41%). The fully exact nominal rate is therefore
1.015×1.034146 = 1.04966 → **4.97%**, not 5.05%; the printed "exact" figure applies the exact
Fisher form to the *approximate* inflation (3.5%). The lesson's own Practice 2 solution uses the
opposite (correct) convention — "Exact: 1+π=1.08/1.03=1.04854 … 1+i=1.02×1.04854=1.06951, so
i=6.95%" — so a student imitating WE2's method on Practice 2 would get 7.10% and be marked wrong
by the solution. (`phase3-G1.md` §3 records the 5.05% design as intended, so the record shares
the flaw.)
**Fix (old → new):** either "exactly, \(1+i=1.015\times1.035=1.05053\), so \(i=5.05\%\)" →
"exactly, \(1+i=1.015\times1.03415=1.04966\), so \(i=4.97\%\)" (and adjust the Step-4 prose if
needed), or keep 5.05% but relabel: "applying the exact Fisher form to the rounded π=3.5%:
\(1.015\times1.035=1.05053\) → 5.05%; carrying the exact π=3.41% through instead gives 4.97%".
The second option preserves the record's arithmetic while removing the inconsistency with
Practice 2.
**Severity:** low; printed arithmetic is internally correct, the label and cross-example
inconsistency are the defect.

### CONFIRMED_DEFECT 3 — handbook page citation conflicts with officialProvenance
**Files:** all scoped macro content cites "S3 p.37" (l01/l02/l03 provenance boxes, hub coverage
map, hub consumption section, registry comment, phase3-G1.md); the BUSI40007
`officialProvenance` block in `data/curriculum-research.json` says `"handbookLocation": "S3 p.36"`.
**Why flagged:** the verification protocol requires claims about what Imperial publishes to match
the officialProvenance block; they do not. The weight of evidence says the **JSON is the wrong
side**: `research-y1.md` (the retrieval log with per-section page citations) gives p.37 four
times for BUSI40007 and its p.34-anomaly note fixes p.34 as the Spring-outlines contents page, so
outlines run Accounting p.35, Micro 1 p.36, Macro 1 p.37 — the JSON's p.34/p.35/p.36 for those
three modules is off by one.
**Fix (old → new):** in `data/curriculum-research.json` (outside G1's file scope — separate
change): BUSI40005 "S3 p.34" → "S3 p.35"; BUSI40006 "S3 p.35" → "S3 p.36"; BUSI40007
"S3 p.36" → "S3 p.37". If instead the JSON is confirmed correct against the PDF, every scoped
"S3 p.37" citation must change to "S3 p.36" — one of the two must happen; they cannot both stand.
**Severity:** low; the quoted text itself byte-matches the research record either way.

### MINOR 1 — l03 provenance: "one problem-set question" undercounts
Provenance box says the lesson's components previously appeared as "a Fisher-relation row in the
hub's definitions box and one problem-set question". The record's own evidence tables identify two:
PS Q5(c) (quantity-theory growth + Fisher) and PS Q6(a) (risk premium). (The Fisher relation also
appears in the hub's formula table, not just the definitions box.) Suggested reword: "…and two
problem-set part-questions". No action required beyond the reword; direction of error is
understatement of prior coverage.

### MINOR 2 — l02 provenance: "'AS-AD' appeared … only as a topic checkbox" is slightly loose
Pre-existing hub prose also mentions the framework in passing (module overview: "The AS–AD
framework and the Phillips curve connect output to inflation…", and the recommended learning
order) — en-dash variants a hyphen-exact grep misses. The substantive claim (zero teaching) is
true. Style reword only ("only as a checkbox item and passing mentions — with zero teaching").

### MINOR 3 — l03 WE1 Step 4 rounding presentation
Prints "94.34/96.15−1=−1.89%": the displayed rounded operands give −1.88%; −1.89% is the value
from unrounded prices (1.04/1.06−1 = −1.887%). Practice 1 uses the same compute-from-unrounded
convention (prints −1.88% where its unrounded value is −1.878%), so the convention is consistent
and the printed answers are the correct unrounded ones. No action required.

### MINOR 4 — coverage data now stale (understates, does not overstate)
`docs/coverage-overrides.json` / `data/coverage.js` still record pre-repair verdicts for the
repaired macro components (e.g. `as-ad-model: uncovered — honest gap`,
`labour-markets-and-unemployment: uncovered`, notes asserting income/output approaches and money
market "absent"/"not taught") and the P&S confidence-intervals/hypothesis-testing notes predate
the cross-module map. The hub and the coverage data now contradict each other. Also note the new
`module-y1-macroeconomics-1.lessons.js` declares no `officialTopics`, so `tools/gen_coverage.py`
cannot pick the lessons up automatically — the overrides file needs a curated refresh (out of this
verification's write scope; recommended follow-up for the coverage owner).

### MINOR 5 — legacy KaTeX hygiene in the P&S hub (pre-existing, not G1)
Ten inline-math spans in the pre-existing mini-lessons contain raw `<` or `>` (e.g.
`\(2(1-\Phi(2))\approx0.0455<0.05\)`, `\(t_{0.975,35}\approx2.030>1.96\)`), plus one in the
pre-existing quiz Q3 explain string. All raw `<` are followed by digits, which HTML parses as
text, so rendering is unaffected; the G1-added sections are clean. Recorded for the hygiene
backlog only.

### OK — everything else
- 129/129 numeric recomputations pass (no wrong number anywhere in the scoped content).
- 28/28 blind quiz solves agree; quiz JSON, patterns arrays, tolerances, key spread all correct.
- 4/4 code blocks reproduce printed/expected outputs exactly (including both expected-output
  blocks in the P&S hub).
- 13/13 verbatim quotes byte-match `research-y1.md`; no fabricated Imperial content.
- All internal links resolve; tag balance clean; registry executes and is picked up by build.
- Honesty labels present on every G1 addition; gaps labelled; no group-work; British English.
- `phase3-G1.md`'s §3 claims all reproduce except the un-checkable diff/count assertions, which
  nothing contradicts.
