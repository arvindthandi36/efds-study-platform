# Phase 3 repair record — G7: Year 3 economics electives A (BUSI60019, BUSI60004, BUSI60007, BUSI60049)

**Job:** content repair against Imperial's PUBLISHED module items (not the platform's editorial
topic lists). **Date:** 7 August 2026.
**Inputs read end to end:** the four hubs (`content/year-3/advanced-macroeconomics.html`,
`industrial-organisation.html`, `health-economics.html`, `development-economics.html`),
`docs/repair/research-y3-econ-a.md`, the four `officialProvenance` blocks in
`data/curriculum-research.json`, `docs/FULL_CURRICULUM_FIDELITY_AUDIT.md` (the four module
sections), the three Year 3 problem-set parts (`assessments-ps-year3-a/b/c.js`, dev-econ, IO,
health and adv-macro questions read in full to avoid numeric duplication), the Econometrics 1 hub
(model of honest strand labelling), and the Big Data lesson page + `.lessons.js` (registration
template).
**Constraints honoured:** `data/generated.js` and `data/assessments.js` untouched;
`tools/build.py` not run; every existing id, slug, URL, answer index and choices/patterns length
preserved; all existing quiz questions unchanged (new ones appended only); British English;
provenance badges on everything new; every new page/section marked "authored in the August 2026
repair batch (G7); pending independent verification".

---

## 1. Evidence tables — PUBLISHED items vs actual platform coverage (built before any repair)

Classification legend: **ST** substantively taught · **PT** partially taught · **XM** cross-module
taught · **MO** mention only · **CO** checklist only · **AB** absent.

### 1a. BUSI60019 Advanced Macroeconomics — published Module Content = 5 bullets (firm wording:
"The following specific topics will be covered:") + 6 published LOs (Handbook pp45–46)

| Published item (verbatim where quotable) | Coverage before repair | Class | After repair |
|---|---|---|---|
| B1 "Models of fluctuations driven by supply and monetary shocks, with open economy extensions" | No fluctuations model on hub (Taylor lesson covers the policy response only; PS Q2 assessment-only); open economy = 3 navigational phrase-hits, 0 for exchange rate/UIP/Mundell | fluctuations **PT** (assessment-heavy); open economy **MO** | **ST** — new hub Core lesson D: AD–AS solved in closed form, supply-shock (stagflation, 1.6/−0.8) and monetary-shock (−0.4/−0.8) cases worked and cross-checked, comovement diagnostic; UIP worked (1.20/1.024 = 1.1719), peg-vs-float; 3 practice + solutions |
| B2 "Monetary and fiscal policy (e.g., Taylor rules, Ricardian equivalence)" | Hub Lessons B and C: dedicated, verified | **ST** | unchanged |
| B3 "Models and narratives of crises as episodes of dramatic qualitative change" | Narratives: one good case-study paragraph; models: none on hub (PS Q5(a) bank run is assessment-only) | **PT** (models half ≈ AB on hub) | **ST** — new hub Core lesson E: minimal Diamond–Dybvig-style model, both equilibria verified (threshold 0.64; patient payoff 1.0083; run recovery 0.64), policy as equilibrium selection, mapped to all three episodes; 3 practice + solutions incl. the v = 0.5 case where the good equilibrium disappears |
| B4 "Mathematical techniques such as dynamic optimisation and analysis of systems of equations" | Dynamic optimisation: Lesson A (two-period) + Bellman defined; SYSTEMS half absent (0 hits eigenvalue; no system ever solved; no differential equation) | optimisation **ST**; systems **AB** | **ST** — dedicated lesson Part 3: 2×2 systems by eigenvalues, stable case (0.7, 0.2) iterated, saddle case (1.3372, 0.7628) with stable-arm ratio −1.4574 verified both rows, continuous-time note; jump-variable/equilibrium-selection interpretation |
| B5 "Econometric analysis of time series data and the use of natural experiments in macroeconomics" | Identification half good (definitions, quiz Q5, traps); time-series econometrics absent (no AR/IRF); natural experiments **MO** (one definition + one case-study line) | **PT**/**MO** | **ST + XM** — new hub Core lesson F: AR(1)/IRF/half-life/cumulative worked (3.11 q, 5); gold-standard exit worked as DiD (labelled stylised numbers, +5pp) with signed selection bias; explicit cross-module mapping to Econometrics 1 lessons 10–11 and Econometrics 2 (IV) with a paragraph on why that satisfies the designs half |
| LO2 "Build and solve models of long-run growth…" (published; recorded as paraphrase) | Long-run growth **AB** — Solow and Ramsey 0 hits anywhere on the platform for this module | **AB** | **ST** — new dedicated lesson `advanced-macroeconomics/lesson-01-growth-and-dynamic-systems.html`: Solow solved and checked (k* = 5.1962, sy* = 0.4157 = brk-even ✓), golden rule (8.5052; s_gold = α), convergence half-life 13.0 y; Ramsey modified golden rule (k* = 4.6296, implied s = 2/9); 4 practice + solutions; 4-question lesson quiz |
| LOs 1, 3–6 | Six published / six recorded, all served by existing lessons + new sections | **ST/PT** | LO4's time-series half now taught (Lesson F) |
| Assessment 30% individual project (Cwk) / 70% Examination | Hub said "written examination" (unpublished word) and "typically a model-plus-data investigation" (unsourced delivery claim) | over-specified | corrected: bare "Examination" honestly flagged; "typically" claim rewritten as platform guidance |

### 1b. BUSI60004 Industrial Organisation — published Module Content = 5 example topics in
double-hedged prose ("will vary but could include a selection from the following examples" +
"will vary each year") + description items + 5 published LOs (Handbook p43)

| Published item | Coverage before repair | Class | After repair |
|---|---|---|---|
| E1 "evaluating elasticity of demand and supply at product and firm level" | Lesson 2 dedicated (IV simulation −0.831/−1.530) | **ST** | unchanged; product/firm-level data angle reinforced in new Lesson 7 (scanner data) |
| E2 "examining pricing in network markets" | One Key-definitions bullet; no model/example/practice | **MO** | **ST** — new Lesson 4: fulfilled-expectations demand n(1−n)=p, critical mass vs stable adoption (0.3/0.7 at p=0.21), price ceiling 1/4, penetration pricing, tipping and policy; 2 practice + solutions (0.2/0.8 at p=0.16) |
| E3 "identifying dynamic incentives for strategic entry barriers" | Lesson 3 dedicated | **ST** | unchanged |
| E4 "structural analysis of vertical contracting" | Key-definitions bullet only on hub; PS Q3 assessment-only; "structural" dimension absent everywhere | **MO** on hub | **ST** — new Lesson 5: double marginalisation derived (w*=65, Q=22.5, P=87.5, 1012.5/506.25 vs integrated 2025; CS 253.125 vs 1012.5), remedies, and structural recovery of the unobserved w from demand estimates (w = a−2bQ = 65 ✓); 3 practice + solutions (a=140,b=2 case fully computed) |
| E5 "estimating switching and search costs" | Key-definitions bullet asserting estimability without showing how; no estimator anywhere | **MO** | **ST** — new Lesson 6: churn estimator S = Δp/q (400 from 80/0.2), search-cost bound from stopping ((80−60)²/80 = 5), identification limits (distributional assumption, inattention vs cost); 3 practice + solutions (240; 11.25; price-cap perverse effect) |
| Description: data acquisition "through company data, surveys, web scraping, experiments and wider Big Data techniques" + LO3 judge data sources | Named in overview/checklist only; audit: the sharpest gap; the old learning-order claim that it was "surveyed in the definitions section" was FALSE (no such entry existed) | **MO** + false label | **ST** — new Lesson 7: five routes each mapped to the IO questions they suit; worked merger-inquiry example (diversion 240/400 = 0.6; GUPPI 0.18; scraped-price bias 0.7·100+0.3·90 = 97); 3 practice + solutions; false hub claim corrected |
| Description sector sentence "for example energy markets, online shopping and financial markets" | Energy: substantive merger case study; online retail: PS; finance: bullets only; no real published case anywhere | **PT** | honest label added in the learning-order paragraph (sector cases remain synthetic; hedged sentence quoted in callout); no filler authored |
| The double hedge itself | Absent from the hub — 10 fixed-looking rows | omission | provenance callout quotes both hedge sentences verbatim; "online retail" flagged as paraphrase of official "online shopping"; module-leader-tbc fact recorded |
| Assessment 30/70 | "written examination" over-specified | — | corrected to bare "Examination" with honest note |

### 1c. BUSI60007 Health Economics — published Module Content = 6 bullets ("Topics covered
include:") + description + 6 published LOs (Handbook p33)

| Published item | Coverage before repair | Class | After repair |
|---|---|---|---|
| B1 "Markets and market failures in healthcare" | Failures enumerated in overview and instantiated by lessons, but no taxonomy; externalities/public goods 0 hits | **PT** | **ST** — new "Core topic" taxonomy section: five failures mapped to lessons and remedies; vaccination externality worked (Q 30→40, DWL 100, corrective subsidy 20 ✓); 2 practice + solutions (incl. instrument-to-failure matching) |
| B2 "Equity and efficiency in healthcare" | One key-definition line + ~1 PS mark; no model | **MO** | **ST** — Lesson 6 Part A: equity weights, threshold weight w* = 100/80 = 1.25, decision flip at w = 1.5 (120 > 100); practice (90/75 → w* = 1.2, decision at 1.15 computed) |
| B3 "Risk and uncertainty in health insurance markets" | Lessons 1–2 dedicated, verified | **ST** | unchanged |
| B4 "The agency relationship and the possibility of supplier induced demand" | Definitions-box entry only on hub; PS Q3 assessment-only | **MO** on hub | **ST** — new Lesson 4: physician-intensity model (x* = 6; x_FFS = 8, x_CAP = 4, losses 2/2 = (Δx)²/2 ✓; α = 1 halves distortions; blend m = e restores x*), SID evidence designs; 3 practice + solutions (10.5/3.125 case verified) |
| B5 "Determinants of the demand and the supply of healthcare" | Grossman 0 hits on hub; PS Q3(c) only | **MO/PT** | **ST** — new Lesson 5: Grossman framework (derived demand, education and age implications), arc elasticity worked to RAND's −0.2 (stylised, labelled); supply determinants honestly summarised; 3 practice + solutions (−0.1 case) |
| B6 "Valuation and measurement of cost and benefit in healthcare markets" | Lesson 3 QALY/ICER/NMB dedicated; CBA and VSL absent (0 hits) | **PT** | **ST** — extension after Lesson 3: VSL 600/0.0001 = £6.0m; VSLY £281k via 21.355 annuity factor; demand-side vs supply-side reconciliation with the NICE threshold; practice (verdict at £40m/life; 400/0.00005 = £8m) |
| LO5 competition and regulation (published) | Selection levers defined; no provider-competition or price-regulation content (~1 PS mark) | **MO** | **ST** — Lesson 6 Part B: quality competition at regulated price, q* = β(P−c)/γ (10 → 5 on a tariff cut; 16 at β = 8); three policy morals; practice + solutions |
| Description: pharmaceutical innovation/pricing (+ LO4) | Definitions entry + PS Q4(c)(d) | **PT** | left as-is, now honestly named as the one surveyed-only row in the learning-order paragraph (label, not filler) |
| Assessment: handbook prints "30% Individual project" (no Cwk tag), bare "70% Examination" | Hub added "(coursework)" and "written" | over-specified | corrected in the assessment section; both platform additions disclosed in the callout |

### 1d. BUSI60049 Development Economics — published Module Content = 6 grouped bullets ("Main
topics for module:") + 4 published LOs (Handbook pp49–50)

| Published item | Coverage before repair | Class | After repair |
|---|---|---|---|
| B1 "Poverty, inequality and development" (measurement; traps; "big push policies of asset transfers, conditional and unconditional cash transfers") | Measurement dedicated (Lesson 1); traps def-box only, never as dynamics; transfers only as RCT setting; inequality unmeasured | **PT** (traps/transfers/inequality ≈ MO) | **ST** — new Core lesson 4: threshold-technology trap iterated both ways (65 → 100; 55 → 40; minimum big-push = 20), lump-vs-drip practice (22 lump escapes, 4×5.5 never crosses 60 — iterated), CCT-vs-UCT evidence logic (Progresa; graduation programmes; Balboni et al. threshold test — named, qualitative), Gini worked (0.304) and after-transfer (0.2615) |
| B2 "Women's economic empowerment and development" (norms/attitudes, both market sides; "violence in the household, sexual harassment in public spaces and other spatial frictions") | Nothing on hub; PS Q4(c)–(d) 3 marks | **MO** | **ST** — new Core lesson 5: participation model with norm and safety wedges (70 vs 60; margin flip at risk 0.02), misperceived-norms mechanism, named canonical evidence (Bursztyn et al. Saudi experiment; Borker Delhi routes), demand side; 3 practice + solutions (indifference risk 0.14 computed) |
| B3 "Intra-household issues" ("simple bargaining models with a discussion of one or two key papers") | Def-box + trap bullet; PS Q4(a)(b) assessment-only | **MO** on hub | **ST** — new Core lesson 6: Nash bargaining worked (140; 50/90 → 70/70 on redirecting 20), income-pooling test, exactly the published "one or two key papers" (Lundberg–Pollak–Wales 1997; Duflo 2003), collective-model limitations; 3 practice + solutions (160 case: +30/−30) |
| B4 "Health and education" (demand and supply in LMICs) | Both mention-only (PS fragments; DiD lessons use the sectors as data only) | **MO** | **ST** — new Core lesson 7: preventive-health price sensitivity worked (bednets: fee 0.5 → forgo $800 externality to raise $10; $0.10 case in practice), schooling return PV worked (2,459.6 vs cost 500; 1,508.3 at 10%), named supply-side evidence (Chaudhury et al. absence; learning crisis; Miguel–Kremer deworming; Jensen returns information); 3 practice + solutions |
| B5 "Labour markets" (firm side, matching, job-seeker side) | One PS clause + overview sentence | **MO** | **ST** — new Core lesson 8 (labour half): search arithmetic (1−0.95^5 = 0.226 → 1−0.95^10 = 0.401; Franklin Addis RCT named), firm-side and matching-institution margins; practice (0.3366 at 8 applications; 8th-application increment 0.0349) |
| B6 "Firms" (size distribution; management; "misallocation of inputs… and its aggregate consequence"; compliance) | Misallocation def+flashcard, PS Q5 assessment-only; rest overview-only | **MO/PT** | **ST** — new Core lesson 8 (firms half): missing middle and family management; Bloom et al. India RCT named; misallocation worked on a DIFFERENT technology from PS Q5 (linear-quadratic sectors: efficient (4,8) → 112 vs 108, gain 3.7%; wedge τ = 0.5); aggregate-consequence framing (Hsieh–Klenow named); practice (a₂ = 16: (3,9) → 129 vs 120, 7.5%, MPs equal at 7 ✓) |
| LO4 RCTs and diff-in-diffs (published; source of the two methods rows) | Dedicated (Core lessons 2–3) | **ST** | strengthened: clustering design-effect note added (DE = 1.95, √DE = 1.40 worked) — the audit's "commanded but never explained" gap |
| "seminal research papers" (published description: each theme anchored by them) | Hub named zero papers | **AB** | every new section names its canonical papers with qualitative, accurate descriptions; no fabricated findings or figures |
| Assessment 50% 2h written / 35% individual 1,200 or group 2,500 (Cwk) / 15% participation (Practical) | Hub omitted the official "(Practical)" tag; no individual substitutions for participation/group components | detail gap + label gap | "(Practical)" restored with note that duration/word counts/"written" are official HERE (only module of the four); labelled individual-study substitutions added (individual project option is official; participation substitute labelled as the platform's) |

---

## 2. Repair decisions (smallest sufficient form, per item)

| # | Defect | Chosen form | Why smallest sufficient |
|---|---|---|---|
| R1 | Adv-macro LO2 growth half absent + B4 systems half absent | ONE dedicated lesson covering both (Solow/Ramsey + eigenvalue systems) | the two published gaps are mathematically continuous (Ramsey IS the saddle system); one lesson avoids one-lesson-per-topic sprawl; genuine quantitative development justified a page |
| R2 | Adv-macro B1, B3, B5 at MO/PT | three hub sections (Core lessons D, E, F), not lessons | hub-based module; each needs one model + worked example + practice, not a page |
| R3 | Adv-macro B5 designs half | cross-module mapping to Econometrics 1 L10–11 + Econometrics 2, with a why-it-satisfies paragraph | the real lessons exist; duplication would be filler |
| R4 | IO E2, E4, E5, data-acquisition at MO | four hub sections (Lessons 4–7) with worked examples | same logic; Lesson 5 teaches what PS Q3 assesses (different numbers: a=110 vs PS a=100) |
| R5 | IO hedge missing; false "surveyed in definitions" claim; sector cases synthetic | provenance callout quoting both hedges verbatim; learning-order sentence corrected; honest sector label | label repairs; content already sufficient or expressly provisional |
| R6 | Health B1, B2, B4, B5, LO5 at MO/PT; B6 CBA/VSL missing | taxonomy section + Lessons 4–6 + a compact extension to Lesson 3 | each published bullet gets one model and one verified computation; pharma left surveyed with an honest label (it is PT, not MO) |
| R7 | Dev-econ B1–B6 thin/mention | five hub sections (Core lessons 4–8; bullets 5+6 share one section) | bullets are themes, not techniques — hub sections with one quantitative anchor each; misallocation/bargaining numbers deliberately differ from the PS |
| R8 | Dev-econ "seminal papers" absence; clustering unexplained | canonical papers named inside each section; design-effect note in Core lesson 2 | no new page needed |
| R9 | "written examination" over-specification (3 modules); adv-macro "typically" claim; health "(coursework)"; dev "(Practical)" drop | wording corrections in assessment sections + callout disclosures | label corrections of unsupported specifics, per research report |
| R10 | Checklists presented as Imperial's syllabus (audit over-trust flags) | one provenance callout per module quoting Imperial's own counts and hedge/firm wording verbatim | honest labelling in the Econometrics-1 style; nothing deleted |
| R11 | Dev-econ group/participation components unlabelled for solo study | individual-substitution paragraph (individual project option is official; participation substitute labelled platform's own) | label |
| R12 | Practice retrieval for the repaired topics | 3 quiz questions appended per hub + 4-question lesson quiz; every answer computed independently in Python before writing | additions only; existing questions and answer indices untouched |

## 3. Files changed (every one)

1. `content/year-3/advanced-macroeconomics/lesson-01-growth-and-dynamic-systems.html` — **NEW
   page** (authored, pending independent verification): provenance box quoting Module Content B4
   verbatim and flagging the LO2 anchor as a recorded paraphrase; Solow, Ramsey, eigen-systems;
   2 worked examples + Ramsey computation; 4 practice with solutions; 4-question quiz (answers
   2.2361 / MC idx 2 / MC idx 1 / 6.09).
2. `data/parts/module-y3-advanced-macroeconomics.lessons.js` — **NEW** registry part pushing
   lesson id `y3-advanced-macroeconomics-l01` (big-data `.lessons.js` pattern); existing overview
   entry untouched.
3. `content/year-3/advanced-macroeconomics.html` — additions: lesson roster with
   `data-lesson-state` span; learning-order sentences + provenance callout (5 published bullets,
   firm wording quoted; "financial" flagged); Core lessons D/E/F (each with provenance line,
   worked verified examples, practice + solutions); 5 formula-table rows (this record originally
   said 6; the Phase 6 verifier attributed only 5 new rows — AD–AS, UIP, bank-run threshold,
   AR(1), Solow — the rest pre-date G7); 3 quiz questions
   (answers −0.6 / MC idx 3 / 6.6). Corrections: assessment paragraph ("written" and "typically"
   claims).
4. `content/year-3/industrial-organisation.html` — additions: provenance callout (double hedge
   quoted verbatim; "online shopping" paraphrase flagged; leader-tbc noted); Lessons 4–7 with
   worked verified examples and practice; 5 formula-table rows; 3 quiz questions (answers 87.5 /
   0.4 / MC idx 3). Corrections: learning-order paragraph (false "surveyed in the definitions
   section" claim replaced with the true post-repair state + sector-case honesty); assessment
   "written" fix.
5. `content/year-3/health-economics.html` — additions: provenance callout (6 published bullets
   listed; assessment-tag additions disclosed); market-failure taxonomy section; Lesson 3
   extension (CBA/VSL); Lessons 4–6; 5 formula-table rows attributable by lesson tag (this
   record originally said 6; Phase 6 count — and the parallel dev-econ claim of 5 counts 4
   attributable); 3 quiz questions (answers 9 / 8 / MC
   idx 2). Corrections: learning-order paragraph (stale caveat updated — pharma named as the
   remaining surveyed-only row); assessment paragraph ("written"/"(coursework)").
6. `content/year-3/development-economics.html` — additions: provenance callout (6 grouped bullets
   with published sub-phrases quoted verbatim; methods rows attributed to LO4 "…among others");
   learning-order sentences; clustering design-effect note in Core lesson 2; Core lessons 4–8
   with worked verified examples, named canonical papers and practice; 5 formula-table rows;
   3 quiz questions (answers 20 / MC idx 0 / 1.95); assessment section: official "(Practical)"
   tag restored, published duration/word-counts noted as official, labelled individual-study
   substitutions added.
7. `docs/repair/phase3-G7.md` — this record.

**Deliberately untouched:** `data/generated.js`, `data/assessments.js` (barred), `tools/build.py`
not run (new lesson appears in `generated.js` only after the next build, same as the big-data
precedent); `data/parts/module-y3-*.js` base files (existing registries, flashcards, qbanks);
all three `assessments-ps-year3-*.js`; `data/curriculum-research.json` (its provenance blocks
already record the counts my callouts surface); `docs/FULL_CURRICULUM_FIDELITY_AUDIT.md` (its
findings remain true as a before-repair snapshot; this record is the after-state).

## 4. Verification (every number)

- **All arithmetic pre-verified in Python before writing, then quiz answers re-verified blind.**
  Solow: k* = 3^1.5 = 5.196152, y* = 3^0.5 = 1.732051, check 0.415692 both sides; golden 8.505173,
  c_gold 1.360827 > c* 1.316359; λ = 0.053333, half-life 12.9965; practice k* = 8, y* = 2,
  c* = 1.36. Ramsey: k* = 0.36^−1.5 = 4.629630, y* = 5/3, c* = 1.296296, implied s = 0.222222;
  quiz variant 0.30^−1.5 = 6.0858. Systems: eig(0.5,0.3;0.2,0.4) = {0.7, 0.2}, iterates (0.8,0.6),
  (0.58,0.40), (0.41,0.276); eig(1.2,0.3;0.2,0.9) = {1.337228, 0.762772}, stable-arm ratio
  −1.457427 (second-row check 0.2 − 0.2 = 0 ✓); practice eig = {0.8, 0.4}. AD–AS: 1+κaφ = 1.25;
  u=2 → (1.6, −0.8), i = 6.4, IS check 0.8 ✓; ε=1 → (−0.4, −0.8), i = 4.4; φ=1 → (1.3333,
  −1.3333); quiz u=1.5 → −0.6. UIP: 1.20/1.024 = 1.171875; 1.50/1.02 = 1.470588. Bank run:
  threshold 0.64; patient payoff 73.333×1.1/80 = 1.008333; run recovery 0.64; v=0.5: threshold
  0.55 and patient payoff 0.9625 < 1 (no-run equilibrium vanishes); practice L=20: threshold 0.68,
  payoff 88/80 = 1.10. AR(1): half-lives 3.1063 (0.8), 1.3569 (0.6), 6.5788 (0.9); cumulative 5 /
  2.5; gold-standard DiD (stylised) 7−2 = 5.
- IO: network roots (0.3, 0.7) at 0.21, (0.2, 0.8) at 0.16, (0.4, 0.6) at 0.24, ceiling 0.25;
  double marg a=110: w* 65, Q 22.5, P 87.5, profits 1012.5/506.25 vs integrated 2025, CS 253.125
  vs 1012.5, structural w = 110−45 = 65 ✓; practice a=140,b=2: 80/15/110, 900/450 vs 1800, CS 225
  vs 900; switching 80/0.2 = 400 (mean 200), practice 60/0.25 = 240; search (80−60)²/80 = 5,
  practice (90−60)²/80 = 11.25; diversion 240/400 = 0.6, GUPPI 0.18, practice 0.5/0.125; scraped
  bias 97.
- Health: vaccination 30→40, DWL 100, subsidy 20; practice 45, DWL 225; agency x* 6, x_FFS 8,
  x_CAP 4, losses 2/2, α=1: 7/5 and 0.5/0.5; practice 10.5, loss 3.125; quiz m=1.5: 9; arc
  elasticities −0.2 and −0.1; equity w* 1.25 (flip at 1.5: 120>100), practice 1.2 (86.25<90 at
  1.15); quality q* 10/5/16, quiz β=4: 8; VSL 6.0m and 8.0m; annuity 21.355072, VSLY 280,964
  (£281k); DE check t 2.4/1.396 = 1.72.
- Dev-econ: trap steady states 40/100, threshold transfer 20; iterations from 65 → 73.75, 80.31,
  85.23… and from 55 → 51.25, 48.44, 46.33… (verified); drip 4×5.5: 45.5→44.125, 49.625→47.219,
  52.719→49.539, 55.039→51.279, never ≥60 (verified year by year); Gini 1520/5000 = 0.304, after
  transfer 1360/5200 = 0.261538; empowerment 70>60, 94>75, indifference p = 0.14; bargaining
  (140; 30,70) → 50/90, redirect → 70/70; practice (160; 40,60) → 70/90, redirect → 100/60;
  bednets Q(0)=100, Q(0.25)=60, Q(0.5)=20; fee arithmetic 10 vs 800, practice 84/8.40/160;
  schooling PV 160×15.372451 = 2,459.59, at 10%: 160×9.426914 = 1,508.31; search 0.226219 /
  0.401263 / 0.336580, 8th-application increment 0.034917; misallocation (4,8) → 112 vs 108
  (3.70%), τ = 0.5, practice (3,9) → 129 vs 120 (7.5%), MPs 7=7 ✓; DE 1.95, √DE 1.3964.
- **HTML:** all five files pass a full tag-balance parse (empty stack, zero mismatches).
- **Quiz JSON:** all six quiz blocks parse; every MC has patterns length = choices length and
  `null` at the answer index; new MC answer indices varied across the batch (3, 3, 2, 0 on the
  four hubs; 2 and 1 in the lesson quiz) against existing indices.
- **JS:** new `.lessons.js` bracket-balanced; pushes to the correct module id; registered URL
  exists on disk.
- **Links:** every relative href in all five files resolves to an existing file (checked
  programmatically), including the cross-module links to Econometrics 1 lessons 10–11 and the
  big-data lesson.
- **No numeric duplication with the problem sets:** IO double-marg uses a=110 (PS uses 100);
  dev-econ bargaining uses 140 with outside options 30/70 (PS uses 120; 30/50); dev-econ
  misallocation uses linear-quadratic sectors (PS uses A√K); health agency/Grossman are models the
  PS assesses only qualitatively.
- **2025-26 facts stay 2025-26**: every handbook quotation is labelled with the handbook year and
  page; canonical literature is described qualitatively with authors named and no invented
  figures; stylised numbers are labelled stylised.

## 5. Explicitly unresolved (honest labels applied)

- **IO sector case studies** — remain synthetic; the hedged official sentence is quoted and the
  learning-order paragraph now says plainly that no published real-market case is studied here.
- **Health pharmaceutical innovation and pricing** — partially taught (definitions + PS Q4);
  named in the learning-order paragraph as the one surveyed-only row; not repaired because it is
  PT, not MO, and a full innovation model would exceed smallest-sufficient.
- **Adv-macro dynamic programming beyond the Bellman definition** — taught by doing in PS Q4
  only; now explicitly labelled as surveyed on the hub learning-order paragraph.
- **Dev-econ in-class participation** — no solo equivalent exists; labelled substitution provided
  and marked as the platform's, not Imperial's.
- **Exam format for BUSI60019/60004/60007** — not published; the three hubs now say so instead of
  asserting "written".
- **New lesson registration** — `y3-advanced-macroeconomics-l01` lives in `data/parts/` and, as of
  the re-verification pass (7 Aug 2026 evening), has been concatenated into `data/generated.js` by
  a build run by a subsequent job — not by G7, which never ran `tools/build.py` nor edited
  `generated.js`/`assessments.js`. Everything newly authored is marked "authored in the August 2026
  repair batch (G7); pending independent verification".
- **Re-verification pass (same date):** all five files re-checked programmatically — tag balance
  clean, zero broken relative links, all six quiz JSON blocks parse, every new numeric answer
  recomputed blind and confirmed (−0.6, 6.6, 87.5, 0.4, 9, 8, 20, 1.95, 2.2361, 6.09), MC pattern
  arrays match choices length with `null` at each answer index, and the worked-example arithmetic
  in the bank-run, Gini, Solow/Ramsey/saddle, double-marginalisation, network, agency, quality and
  misallocation sections re-verified by independent computation.
