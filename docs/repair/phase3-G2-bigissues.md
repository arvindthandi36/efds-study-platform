# Phase 3 completion record — C-BIGISSUES: Big Issues in Economics and Finance (BUSI40004)

Job key: **C-BIGISSUES**. Owned file: `content/year-1/big-issues-in-economics-and-finance.html` (plus this report).
Scope per brief: serve the three **partial** published examples with substantive hub sections (worked
data/evidence, competing explanations, how an economist adjudicates); do not duplicate the honest
checklist-framing callout (already landed in G2); verify the Year 3 climate cross-link before mapping;
label the individual substitution for the presentation-based coursework.

---

## 1. Evidence table (built BEFORE any edit)

Published basis (byte-matched against `docs/repair/research-y1.md`, BUSI40004 section): Module Content is
one expressly open-ended sentence — "The module will cover **topics such as** global inequality, the
occurrence of financial crises, climate change, migration, Brexit and the COVID-19 pandemic." — plus four
published LOs (formulate hypotheses / quantify outcomes / use data to assess validity / critically
appraise by weighing evidence). The hub's checklist callout (landed in G2, verified against research doc
lines 298–299) already quotes the sentence verbatim; I did not touch it.

| Published named example (verbatim from the single sentence) | Actual platform coverage BEFORE this job (read from the full hub + audit + coverage-overrides.json) | Classification BEFORE | After this job |
|---|---|---|---|
| "global inequality" | Core lesson A: Lorenz curve, continuous + discrete Gini, worked 5-person economy, trapezium cross-check, 2 practice + solutions; PS Q2 | substantively taught (audit: dedicated for measurement; thin on the "global" between/within substance) | unchanged (out of scope) |
| "the occurrence of financial crises" | Core lesson B: balance-sheet identity, leverage amplification derived, fire-sale round computed, practice + solutions; PS Q3 | substantively taught | unchanged (out of scope) |
| "climate change" | Core lesson C: PV at 1/4/7% over 100y, Ramsey rule, Stern vs Nordhaus, practice + solutions; PS Q4. No emissions/abatement/Kaya/carbon-budget content on hub | substantively taught (narrow) | unchanged status; honest cross-module link added to Lesson C's connection box pointing to Year 3 `economics-and-finance-of-climate-change.html` (verified: its Core lessons A = abatement/carbon pricing, D = Kaya identity, F = leakage/border adjustment exist with worked examples) |
| "migration" | ONE overview clause + one survivorship bullet on the hub; all real work in PS Q5 | **partially taught, hub teaching absent** | **repaired — Issue lesson D** |
| "Brexit" | ONE overview clause + a VoxEU link; all real work in PS Q6 | **partially taught, hub teaching absent** | **repaired — Issue lesson E** |
| "the COVID-19 pandemic" | Applied data exercise only: −22.4%/+28.9% recovery asymmetry with pyrunner; lockdown-vs-voluntary rival hypotheses named. No furlough, fiscal or inflation economics | **partially taught** | **repaired — Issue lesson F** |

The 3-dedicated / 3-partial split matches the re-derivation in the G2 brief, `docs/coverage-overrides.json`
(read-only) and the audit's per-topic coverage paragraph exactly. The five method topics
(economic-reasoning, formulating-hypotheses, empirical-validation, quantifying-outcomes,
critical-appraisal) are editorial expansions, not published named examples; their statuses are not claimed
changed by this job (see Unresolved).

## 2. Repairs (smallest sufficient form: substantive sections on the existing page; no new lesson pages)

All three sections follow the brief's required shape — worked data/evidence, competing explanations, how
an economist adjudicates — plus practice with verified solutions, and each carries the provenance label
"Section authored in the August 2026 repair batch (C-BIGISSUES); pending independent verification."

**Issue lesson D — The economics of migration: wages, composition and the Mariel test.**
Canonical Cobb–Douglas model with the wage elasticity −α (capital share) derived; short-run vs long-run
predictions; verified sizing (10% inflow, α=0.3 → −2.8%); worked composition-trap example (every wage
rises 2%, average falls 3.8%) with a runnable pyrunner reproducing it; three competing explanations for a
migration–wage-growth scatter (productivity / reverse causality / composition — mirroring PS Q5);
adjudication via the Mariel boatlift (Card 1990 vs Borjas 2017 vs Peri–Yasenov critique, presented as a
dispute over comparison group and skill cell); 2 practice questions with verified solutions.

**Issue lesson E — Brexit: the exchange rate, trade frictions and the attribution problem.**
Event-study reading of the June 2016 sterling depreciation; stylised pass-through chain (labelled: 10%
depreciation × 60% pass-through × 30% import share ≈ 1.8pp, ≈ £486/yr on £27,000) checked against the
attributed CEP/Breinlich et al. estimate (~1.7pp, ~£400); tariff-equivalent non-tariff barriers through
gravity (4% friction, elasticity −4 → −14.5% trade, near the OBR's 15% working assumption); three
competing explanations (Brexit frictions / global shocks / pre-existing stagnation); adjudication via
timing, the doppelgänger method with its load-bearing assumption and the no-post-treatment-refit rule,
within-product DiD, and an honest residual naming the Jan-2021 TCA/pandemic attribution problem (PS Q6);
2 practice questions with verified solutions.

**Issue lesson F — COVID-19 beyond the growth arithmetic: furlough, the fiscal ledger and the inflation
aftermath.** Furlough counterfactual arithmetic on stylised UK-shaped numbers (measured 4.8% vs 13.9%
one-third-lost vs 32.1% all-lost), the US 14.7% comparison as a measurement lesson, £70bn/11.7m ≈ £6,000
per job **supported** with the supported-vs-saved deadweight distinction; price–quantity co-movement sign
test defined and applied to date the demand→supply handover; three rival inflation explanations
(supply / fiscal demand / monetary) with their distinguishing predictions and the US-vs-euro-area core
inflation adjudication, attributed to decomposition studies (Bernanke–Blanchard) with hedged verdict;
economist's adjudication checklist; 2 practice questions with verified solutions.

**Smaller supporting edits (all additive or honest relabelling):**
- Lesson C connection box: verified cross-module link to the Year 3 climate module (see evidence table).
- "How this module is assessed": labelled **individual substitution** paragraph — the written problem set
  with mark scheme stands in for Imperial's 30% group presentation, explicitly marked as the platform's
  construction, with the collaborative element named as not simulated.
- Key definitions: 4 new bullets (composition effect, tariff-equivalent, synthetic control, price–quantity
  sign test), with a provenance note.
- Formula table: 3 new rows (migration wage multiplier, pass-through chain, gravity trade-cost effect).
- Common mistakes: 1 new bullet (composition changes read as price changes, tagged *notation-misread*).
- Confidence check: 3 new quiz questions appended (existing 5 untouched — ids, answers, choices/patterns
  lengths preserved and machine-checked).
- Meta description and the "Recommended learning order" sentence updated to reflect lessons D–F (honest
  relabelling; old text would have been inaccurate).

## 3. Every number verified (python3, before printing)

| Claim in file | Computation | Result |
|---|---|---|
| D: 10% inflow, α=0.3 | 1.1^−0.3 | 0.97181 → −2.82% ("0.9718", "−2.8%") |
| D: composition worked example | (80·15.30+20·10.20+25·10.20)/125 | 1224+204+255=1683; 1683/125=13.464; −3.83% ("£13.464", "−3.8%") |
| D pyrunner | executed | prints 14.00 / 13.464 / −3.8% |
| D practice 1 | 1.08^−0.25 | 0.98094 → −1.91%; approx −2% |
| D solution 2 | (1800+100+120)/112 | 2020/112=18.036; −5.07% ("about 5.1%") |
| E: pass-through chain | 0.6×10%; 0.30×6%; 27000×0.018 | 6%; 1.8pp; £486 |
| E: gravity | 1.04^−4 | 0.85480 → −14.5% |
| E practice 1 | 0.5×12%; 0.25×6%; 24000×0.015 | 6%; 1.5pp; £360 |
| F: furlough counterfactuals | 1.6/33; (1.6+3.0)/33; (1.6+9.0)/33 | 4.8%; 13.9%; 32.1% |
| F: cost per job | 70e9/11.7e6 | 5,983 ≈ £6,000 |
| F practice 1 | (1.5+0.4×7.5)/34; 1.5/34 | 13.24→13.2%; 4.41→4.4%; gap 8.8pp |

Machine checks on the final file: quiz JSON parses (8 questions; first five answers byte-identical:
0.20/60/2/371.53/1); inline math delimiters balanced (194/194); $$ count even (18); no raw `<`/`>` inside
any math segment; no `\[ \]` delimiters; `tools/check.py` QC clean (only pre-existing advisory in an
unowned econometrics-2 file); `tools/check_duplicates.py` no within-module duplicates. `tools/
run_code_examples.py` extracts only `<pre><code>` blocks, not pyrunner textareas, so the new pyrunner was
executed directly with python3 instead (output shown above matches the printed claims).

## 4. New quiz questions — independent solves vs stored keys

| Q | Stem (as printed) | Independent solve | Stored key | Agree |
|---|---|---|---|---|
| Q6 (numeric) | capital fixed, capital share 0.3, labour force +5%: % fall in wage, 2 d.p. | (1 − 1.05^−0.3)×100 = 1.453 → **1.45** (linear approx 1.5 also within tolerance by design) | 1.45, tol 0.06, pattern algebra-slip | yes |
| Q7 (mc) | doppelgänger gap credible as Brexit effect only if… | validity needs post-2016 non-Brexit shocks common to UK and basket → **index 3**; (a) backwards, (b) post-treatment refit = leakage, (c) units red herring | answer 3, patterns [conditions-ignored, data-leakage, notation-misread, null] | yes |
| Q8 (numeric) | LF 32.0m, unemployed 1.4m, 8.0m furloughed, half lost, LF fixed: rate, 1 d.p. | (1.4+4.0)/32×100 = 16.875 → **16.9** | 16.9, tol 0.2, pattern units-scaling | yes |

MC answer indices across the full quiz are now 2, 1, 3 — varied. All pattern slugs verified against
`data/mistake-patterns.js`.

## 5. Files changed

- `/Users/arvindthandi/efds-study-platform/content/year-1/big-issues-in-economics-and-finance.html` — all edits above; nothing removed.
- `/Users/arvindthandi/efds-study-platform/docs/repair/phase3-G2-bigissues.md` — this report.

No other file touched. `data/generated.js`, `data/assessments.js`, `tools/build.py` untouched; no shared
docs edited; no new lesson pages, ids, slugs or URLs created; `docs/id-baseline.json` checked — the only
ids on the page (`y1-big-issues-in-economics-and-finance-quiz`, `...-overview`) are pre-existing and
preserved.

## 6. Unresolved / honest labels

- **Method-strand topics unchanged.** `formulating-competing-hypotheses`, `empirical-validation-of-hypotheses`,
  `critical-appraisal-of-evidence`, `economic-reasoning-for-policy` remain *partially taught*: lessons D–F add
  further taught-by-example material (each has a competing-explanations and adjudication subsection), but no
  dedicated method home section was created and no upgrade is claimed.
- **Global inequality's "global" dimension** (between/within decomposition, elephant curve) remains a
  Milanović book pointer only — out of this job's scope (topic already rated substantively taught for
  measurement); left exactly as the audit describes.
- **Orientation facts pending verification.** The attributed empirical anchors in D–F (Mariel ≈125k/≈7%,
  Card/Borjas/Peri–Yasenov findings, CEP ≈1.7pp/≈£400, OBR 15%/4% working assumptions, CJRS ≈£70bn/11.7m/
  ≈8.9m peak, UK unemployment peak just over 5%, US 14.7% April 2020, US-vs-euro-area stimulus and core
  inflation pattern, Bernanke–Blanchard verdict) are hedged, attributed statements from the author's
  knowledge, not re-checked against live sources in this session; every section is labelled "pending
  independent verification" accordingly.
- The page-level badge "Content: reviewed" is centrally managed and was not changed; the new sections carry
  their own pending-verification labels, and the mismatch is flagged for the orchestrator below.

## 7. PROPOSED CENTRAL UPDATES (not applied — shared files are orchestrator-owned)

**docs/coverage-overrides.json** — replace the three entries:

```json
"y1-big-issues-in-economics-and-finance/economics-of-migration": {
  "hubEvidence": "(Issue lesson D: canonical Cobb-Douglas wage elasticity -alpha derived, short-run 10%/alpha=0.3 -> -2.8% verified, long-run zero; composition-trap worked example 14.00 -> 13.464 with pyrunner; Mariel boatlift adjudication Card vs Borjas vs Peri-Yasenov; 2 practice + solutions; PS Q5 unchanged).",
  "note": "upgraded from partial in the August 2026 repair batch (C-BIGISSUES); pending independent verification",
  "status": "substantively_taught"
},
"y1-big-issues-in-economics-and-finance/brexit-economic-effects": {
  "hubEvidence": "(Issue lesson E: 2016 depreciation event study; stylised pass-through chain 0.6x10%x0.30 = 1.8pp vs attributed CEP ~1.7pp; gravity tariff-equivalent 1.04^-4 = -14.5% vs OBR 15%; doppelgaenger method with assumptions incl. no post-treatment refit; within-product DiD; honest TCA/COVID attribution residual; 2 practice + solutions; PS Q6 unchanged).",
  "note": "upgraded from partial in the August 2026 repair batch (C-BIGISSUES); pending independent verification",
  "status": "substantively_taught"
},
"y1-big-issues-in-economics-and-finance/covid-19-economic-consequences": {
  "hubEvidence": "(Issue lesson F: furlough counterfactual arithmetic 4.8%/13.9%/32.1% verified, GBP 6,000 per job supported with supported-vs-saved distinction, US 14.7% measurement comparison; price-quantity sign test defined and applied; three rival inflation explanations adjudicated via US-vs-euro-area core inflation, attributed to Bernanke-Blanchard-style decompositions; 2 practice + solutions; existing applied GDP exercise unchanged).",
  "note": "upgraded from partial in the August 2026 repair batch (C-BIGISSUES); pending independent verification",
  "status": "substantively_taught"
}
```

Optionally append to `economics-of-climate-change`'s hubEvidence: "Hub Lesson C now cross-links the Year 3
module Economics and Finance of Climate Change (its Core lessons A/D/F) for abatement, Kaya and
leakage/border-adjustment content the Year 1 lesson deliberately omits."

**docs/FULL_CURRICULUM_FIDELITY_AUDIT.md (BUSI40004 section)** — the summary row and over-trust paragraph
are now stale: "four of the six named real-world issues (migration, Brexit, COVID substance, and the
global dimension of inequality) get no teaching on the page" should become "one of the six named issues
retains a noted thinness (the global/between-within dimension of inequality); migration, Brexit and COVID
substance were served with Issue lessons D-F in the August 2026 repair batch (C-BIGISSUES), pending
independent verification". Dedicated/partial counts for the six named examples move from 3/3 to 6/0 if
the verifier confirms; the five method-topic statuses are unchanged. The "Thin or missing topics"
list should drop migration/Brexit/COVID and keep the method-strand and inequality-decomposition items.
The assessment paragraph can note the hub now labels the written problem set as the platform's individual
substitution for the group presentation.

**docs/assumptions.md / data/uncertainties.js** — candidate entry: the empirical anchors in Issue lessons
D-F (Mariel figures; CEP depreciation-pass-through estimate; OBR trade/productivity assumptions; CJRS
cost/jobs figures; US April-2020 unemployment; US-vs-euro-area stimulus and core-inflation comparison) are
attributed, hedged orientation claims awaiting source re-verification.

**Badge** — if central policy distinguishes reviewed vs pending content, the page's "Content: reviewed"
badge now covers sections labelled "pending independent verification"; either re-verify or adjust
centrally (`tools/set_content_status.py` appears to manage this).
