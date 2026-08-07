# Phase 6 independent verification — bigissues-lessons-def

**Scope:** Issue lessons D (migration/Mariel), E (Brexit), F (COVID-19) of
`content/year-1/big-issues-in-economics-and-finance.html`, plus the 3 new quiz questions (Q6–Q8),
author record `docs/repair/phase3-G2-bigissues.md`, and the matching coverage entries.
**Verifier:** independent (did not author the material). Read-only on all platform content.
**Method:** every file in scope read end to end; every numeric claim recomputed from first principles
with python3; both pyrunner blocks extracted and executed; all 8 quiz questions blind-solved from
stems extracted by script before comparing with stored keys; provenance byte-matched; coverage
claims checked against the file; links, tag balance, quiz JSON and KaTeX machine-checked;
`tools/check.py` (static, read-only QC) run as a cross-check.

## Verdict: CLEAN — no CONFIRMED_DEFECT. Two MINOR notes, no action required.

---

## 1. Numeric recomputation (45 checks, 0 failures)

Every check recomputed with python3, not trusted from the page or the author record.

### Issue lesson D — migration

| # | Claim in file | Recomputed | Result |
|---|---|---|---|
| 1 | Sizing: \(1.1^{-0.3} = 0.9718\) | 0.971817… → 0.9718 (4 d.p.) | OK |
| 2 | Sizing: fall 2.8% | 2.818…% → 2.8% | OK |
| 3 | Linear approx \(-\alpha m = -3\%\) | 0.3 × 10 = 3.0 | OK |
| 4 | Average before £14.00 | (80·15+20·10)/100 = 14.00 | OK |
| 5 | 80·15.30 = 1224 | 1224.0 | OK |
| 6 | 20·10.20 = 204 | 204.0 | OK |
| 7 | 25·10.20 = 255 | 255.0 | OK |
| 8 | Numerator total 1683 | 1683.0 | OK |
| 9 | New average £13.464 | 1683/125 = 13.464 | OK |
| 10 | Average fell 3.8% | 3.8286% → 3.8% | OK |
| 11–12 | 2% rises: 15→15.30, 10→10.20 | exact | OK |
| 13 | Practice 1: \(1.08^{-0.25} = 0.98094\) | 0.980943… | OK |
| 14 | Practice 1: fall 1.91% (2 d.p.) | 1.9057% → 1.91 | OK |
| 15 | Practice 1 linear approx −2% | 0.25 × 8 = 2.0 | OK |
| 16 | Solution 2: average before £19.00 | (90·20+10·10)/100 = 19.00 | OK |
| 17 | Solution 2: 1800+100+120 = 2020 | 2020 | OK |
| 18 | Solution 2: 2020/112 = £18.036 | 18.0357… → 18.036 | OK |
| 19 | Solution 2: fall about 5.1% | 5.075% → 5.1% | OK |

Also verified analytically: from \(Y = AK^{\alpha}L^{1-\alpha}\), \(w = \partial Y/\partial L = (1-\alpha)AK^{\alpha}L^{-\alpha}\); wage elasticity w.r.t. \(L\) is \(-\alpha\); an inflow \(m\) multiplies the wage by \((1+m)^{-\alpha}\). All correct as printed.

### Issue lesson E — Brexit

| # | Claim in file | Recomputed | Result |
|---|---|---|---|
| 20 | Import prices rise 0.6 × 10% = 6% | 6.0 | OK |
| 21 | Price level 0.30 × 6% = 1.8pp | 1.8 | OK |
| 22 | £27,000 × 0.018 = £486/yr | 486.0 | OK |
| 23 | Gravity: \(1.04^{-4} = 0.8548\) | 0.854804… | OK |
| 24 | Fall 14.5% | 14.5196% → 14.5% | OK |
| 25 | Practice 1: 0.5 × 12% = 6% | 6.0 | OK |
| 26 | Practice 1: 0.25 × 6% = 1.5pp | 1.5 | OK |
| 27 | Practice 1: £24,000 × 0.015 = £360 | 360.0 | OK |

### Issue lesson F — COVID-19

| # | Claim in file | Recomputed | Result |
|---|---|---|---|
| 28 | Measured rate 1.6/33.0 = 4.8% | 4.848% → 4.8% | OK |
| 29 | One third of 9.0m = 3.0m | 3.0 | OK |
| 30 | (1.6+3.0)/33.0 = 13.9% | 13.939% → 13.9% | OK |
| 31 | (1.6+9.0)/33.0 = 32.1% | 32.121% → 32.1% | OK |
| 32 | £70bn / 11.7m ≈ £6,000 per job | 5,982.9 → £6,000 (hedged "about") | OK |
| 33 | Practice 1: 0.4 × 7.5 = 3.0m | 3.0 | OK |
| 34 | Practice 1: (1.5+3.0)/34.0 = 13.2% | 13.235% → 13.2% | OK |
| 35 | Practice 1: measured 1.5/34.0 = 4.4% | 4.412% → 4.4% | OK |
| 36 | Practice 1: gap 8.8 points | 13.2 − 4.4 = 8.8 (raw 8.824) | OK |
| — | "14.7% not three times larger" framing | 14.7/4.8 = 3.06 — consistent with the text's point | OK |

### New formula-table rows and quiz explanations

| # | Claim | Recomputed | Result |
|---|---|---|---|
| 37 | Table: α=0.3, m=10% → −2.8% | 2.8 | OK |
| 38 | Table: 0.30 × 0.6 × 10% ≈ 1.8pp | 1.8 | OK |
| 39 | Table: ε≈4, 4% friction ≈ −14.5% | 14.5 | OK |
| 40 | Q6 explain: \(1.05^{-0.3} = 0.98547\) | 0.985466… | OK |
| 41 | Q6 explain: fall 1.45% (2 d.p.) | 1.4534% → 1.45 | OK |
| 42 | Q8 explain: 0.5 × 8.0 = 4.0m | 4.0 | OK |
| 43 | Q8 explain: 5.4/32.0 = 16.9% | 16.875% → 16.9% | OK |
| 44 | Q8 explain: measured 1.4/32.0 = 4.4% | 4.375% → 4.4% | OK |
| 45 | Q8 explain: distractor "forgetting 1.4m gives 12.5%" | 4.0/32.0 = 12.5% | OK |

Internal consistency of Q6's tolerance also checked: the explanation says the linear approximation
1.5% "is accepted", and |1.5 − 1.45| = 0.05 ≤ tolerance 0.06 — the tolerance really does admit it.

## 2. Code runs

Both pyrunner blocks extracted by script and executed with python3:

- **Lesson D composition pyrunner** (in scope, new): prints
  `Average wage before: 14.00` / `Average wage after:  13.464` / `Change in the average: -3.8%` —
  exactly matching the worked example's printed 14.00 → 13.464 → −3.8% and the author record's claim.
- **Applied-exercise GDP pyrunner** (pre-existing, ran anyway): prints
  `Peak-to-trough fall: -22.4%` / `Growth needed to recover: 28.9%` — matches the printed text.

## 3. Blind quiz solves (8/8 attempted, 8/8 agree, 0 disagree)

Stems and choices were extracted by script (answers and explanations not read at solve time);
each was solved independently (python3 for numerics), then compared with stored keys.

| Q | My independent solve | Stored key (tolerance) | Agree |
|---|---|---|---|
| 1 (numeric) | Gini of 20/30/50: 2·230/300 − 4/3 = **0.20** | 0.20 (±0.005) | yes |
| 2 (numeric) | λf = 30 × 2% = **60**% | 60 (±0.5) | yes |
| 3 (mc) | index **2** (several causal structures) | 2 | yes |
| 4 (numeric) | 1000/1.02^50 = **371.53** | 371.53 (±1) | yes |
| 5 (mc) | index **1** (counterfactual under common trends) | 1 | yes |
| 6 (numeric, NEW) | (1 − 1.05^−0.3)·100 = 1.4534 → **1.45** | 1.45 (±0.06) | yes |
| 7 (mc, NEW) | index **3** (post-2016 non-Brexit shocks common to UK and basket; (0) is backwards, (1) is post-treatment refitting/leakage, (2) is a units red herring) | 3 | yes |
| 8 (numeric, NEW) | (1.4 + 4.0)/32.0 = 16.875 → **16.9** | 16.9 (±0.2) | yes |

Structural checks: quiz JSON parses (8 questions, id `y1-big-issues-in-economics-and-finance-quiz`
pre-existing); every MC `patterns` array has length == choices length, `null` exactly at the answer
index, and all non-answer positions tagged; all answers in range; MC key positions 2, 1, 3 — varied;
all pattern slugs (`algebra-slip`, `units-scaling`, `causal-misinterpretation`,
`compounding-convention`, `conditions-ignored`, `data-leakage`, `notation-misread`) exist in
`data/mistake-patterns.js`. First five answers byte-identical to the pre-repair values claimed in
the author record (0.20 / 60 / 2 / 371.53 / 1).

## 4. Provenance

- **Verbatim quote:** the checklist box's quoted Module Content sentence ("The module will cover
  *topics such as* global inequality, … Brexit and the COVID-19 pandemic.") byte-matches
  `docs/repair/research-y1.md` lines 298–299 after newline-join and markdown-bold → `<strong>`
  normalisation. The D/E/F connection boxes' claim that the sentence is "quoted verbatim in the
  checklist note above" is therefore TRUE. Page citation "(2025–26 handbook, S3 p.33.)" matches the
  research doc and `data/curriculum-research.json` → `officialProvenance` (handbookLocation "S3
  p.33", publishedContentItems 1, `publishedListIsExhaustive: false`, wording "topics such as"). OK.
- **No other verbatim quotes** are presented in lessons D–F: Card (1990), Borjas (2017),
  Peri–Yasenov, CEP/Breinlich et al., OBR, Bernanke–Blanchard are all attributed paraphrases, each
  hedged ("roughly", "about", "estimates of", "working assumption"), and the author record's §6
  explicitly lists them as orientation facts pending source re-verification. Spot-checked against
  the verifier's own knowledge, none is wrong: Mariel ≈125,000 / ≈7% labour-force expansion; Card
  1990 no detectable effect; Borjas 2017 10–30% falls for high-school dropouts; Peri–Yasenov
  small-sample/composition critique; referendum sterling fall ≈10% trade-weighted (the framing used
  by the cited CEP study); CEP ≈1.7pp by mid-2017, ≈£400/household (published: £404); TCA in force
  January 2021, zero tariffs/quotas; OBR 15% trade intensity / 4% productivity working assumptions;
  trade elasticity "commonly estimated around −4" (standard range); CJRS peak ≈8.9m May 2020
  ("close to nine million"), ≈£70bn, 11.7m jobs supported; UK unemployment peak 5.2% ("just over
  5%"); US 14.7% April 2020; US core inflation above euro-area core 2021–22; Bernanke–Blanchard
  verdict as described. OK.

## 5. Coverage truth (`data/coverage.js`)

- `…/economics-of-migration`: hubEvidence claims (wage elasticity −α derived; 10%/α=0.3 → −2.8%
  verified; long-run zero; composition trap 14.00 → 13.464 with pyrunner; Card vs Borjas vs
  Peri–Yasenov; 2 practice + solutions; PS Q5) — each TRUE of the file. PS Q5 ("Reading a migration
  scatter", with part (c) on composition) exists in `data/assessments.js`. OK.
- `…/brexit-economic-effects`: hubEvidence claims (event study; 0.6×10%×0.30 = 1.8pp vs CEP ~1.7pp;
  1.04^−4 = −14.5% vs OBR 15%; doppelgänger incl. no-post-treatment-refit; within-product DiD; TCA/
  COVID residual; 2 practice + solutions; PS Q6) — each TRUE of the file. PS Q6 ("Brexit, the
  pandemic and the attribution problem") exists. OK.
- `…/covid-19-economic-consequences`: hubEvidence claims (4.8%/13.9%/32.1%; £6,000 per job
  supported with supported-vs-saved; US 14.7%; sign test; three rival inflation explanations via
  US-vs-euro-area core; 2 practice + solutions; applied GDP exercise present) — each TRUE. OK.
- `…/economics-of-climate-change` appended sentence ("Hub Lesson C now cross-links the Year 3
  module … Core lessons A/D/F for abatement, Kaya and leakage/border-adjustment") — TRUE:
  `content/year-3/economics-and-finance-of-climate-change.html` has Core lesson A "Least-cost
  mitigation and the logic of carbon pricing", D "…the Kaya identity", F "…leakage and border
  adjustment", each with a "Worked example (every number verified)" section. See MINOR-2 below on a
  cosmetic truncation artifact in that string.
- "PS Q5/Q6 unchanged" cannot be diffed (no git history in this workspace), but both questions exist
  and match the hub's descriptions of them; nothing in the hub misdescribes them.
- No coverage claim overstates: the three method-topic entries remain `partially_taught` and the
  author record claims no upgrade for them.

## 6. Links and structure

- All internal links in the scoped additions resolve on disk (`../../assessments.html`,
  `../year-2/econometrics-1.html`, `../year-3/economics-and-finance-of-climate-change.html`, etc.).
  The `#problem-sets` fragment is not a static id in `assessments.html` but is generated at runtime
  by `js/render.js` line 438 (`<h2 id="problem-sets">`) — resolves in the rendered page. OK.
- HTML tag balance: parser pass over the whole file — no mismatches, nothing unclosed. OK.
- Quiz JSON parses. OK.
- KaTeX: 194 `\(` vs 194 `\)` (balanced); 18 `$$` (even); no `\[ \]` delimiters; no raw `<` or `>`
  inside any of the 203 math segments (including math inside quiz `explain` strings). OK.
- `tools/check.py` run (static, read-only): "QC clean", with only the pre-existing advisory in
  `content/year-2/econometrics-2/lesson-06-…var.html` — exactly as the author record stated.

## 7. Honesty

- All three new sections carry "Section authored in the August 2026 repair batch (C-BIGISSUES);
  pending independent verification." The four new definition bullets and the new common-mistakes
  bullet carry their own provenance notes. OK.
- Stylised numbers are labelled where stylised: lesson E's pass-through chain ("all three numbers
  are round, labelled inputs, not measurements"), lesson F's furlough arithmetic ("stylised,
  UK-shaped numbers (labelled as such)"), F practice 1 ("Stylised economy"), quiz Q8 ("Stylised
  furlough arithmetic"), and the composition examples are explicitly hypothetical towns. Real-world
  figures are hedged and attributed, and £6,000 "per job supported" is explicitly distinguished
  from "per job saved". OK.
- The checklist framing box correctly refuses to certify coverage of an expressly non-exhaustive
  syllabus; the group-presentation substitution is labelled as the platform's own construction; the
  meta description and learning-order sentence accurately reflect lessons D–F. No claimed section,
  lesson or coverage that does not exist. OK.
- Cross-references within the page are accurate: "quiz question 5" (both lessons D and E) is the
  washing-machine DiD item; PS Q5(c) really is the composition part; the applied exercise really
  handles the GDP fall/recovery arithmetic lesson F defers to. OK.

## 8. Findings

**CONFIRMED_DEFECT: none.**

**MINOR-1 (no action required).** The page-level badge "Content: reviewed"
(`content/year-1/big-issues-in-economics-and-finance.html` line 31) coexists with the D–F
"pending independent verification" labels. The author record §6 already flags this to the
orchestrator as centrally-managed; this verification pass is the pending independent verification,
so the orchestrator may now clear those labels or reconcile the badge via its own tooling. Not a
content defect.

**MINOR-2 (no action required; shared orchestrator-owned file, cosmetic).** In `data/coverage.js`
(line 107) and `docs/coverage-overrides.json`, the `economics-of-climate-change` hubEvidence string
contains a pre-existing truncation artifact — "…carbon-budget conte" (truncated "content on hub") —
onto which the accurate C-BIGISSUES cross-link sentence was appended, producing a garbled join
("…conte Hub Lesson C now cross-links…"). The same truncation pattern appears in other, unrelated
entries ("No section te", "des"), so it predates this job. The appended claim itself is TRUE of the
files. Cosmetic only; if the orchestrator ever regenerates these strings, the join could be cleaned.

**Everything else: OK.**
