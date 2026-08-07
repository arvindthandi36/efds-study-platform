# Phase 3 repair record — G5-G6: Essential Skills 2 (BUSI50007) relabel + Year 3 quant provenance repairs (BUSI60050, BUSI60051, BUSI60048, BUSI60011)

**Job:** provenance and honesty pass; one substantive Financial Engineering hub section (already
present at session start — verified rather than re-authored, see §2.2). **Date:** 7 August 2026.
**Inputs read end to end:** the five hubs (`content/year-2/essential-skills-2.html`,
`content/year-3/financial-engineering-and-stochastic-calculus.html`,
`derivatives-and-structured-products.html`, `investment-and-portfolio-management.html`,
`advanced-machine-learning.html`), the ten FE/Derivatives/IPM lesson pages (surveyed for coverage
evidence, FE lessons grepped line-level for the repaired sub-topic),
`docs/repair/research-y3-quant.md`, `docs/repair/provenance-y3-quant.md`,
`docs/repair/research-y2.md` (BUSI50007 section), the five `officialProvenance` blocks in
`data/curriculum-research.json`, `docs/FULL_CURRICULUM_FIDELITY_AUDIT.md` (four module sections),
`docs/EFDS_2024_COHORT_CROSSWALK.md`, `docs/assumptions.md`, `data/uncertainties.js`,
`docs/coverage-overrides.json`, `data/coverage.js`, `tools/check.py`, `tools/gen_coverage.py`,
`tools/gen_curriculum_years.py`, the FE problem set in `data/parts/assessments-ps-year3-a.js`.
**Constraints honoured:** no edits to `data/generated.js` / `data/assessments.js`; `tools/build.py`
not run; every existing id, slug, URL, answer index and choices/patterns length preserved; no
content weakened — additions and label corrections only; British English throughout.

---

## 1. Evidence tables (built before any repair)

Classification vocabulary: substantively taught / partially taught / cross-module taught /
mention only / checklist only / absent / uncertain.

### 1a. BUSI50007 Essential Skills 2 — published items (Y2 Handbook 2025-26 p39 + spec + prospectuses)

Imperial publishes ONE Module Content sentence and zero bullets. All 12 platform topics are
editorial (officialProvenance block + `research-y2.md` §BUSI50007, re-verified this pass).

| Published item | Platform state at session start | Classification / action |
|---|---|---|
| Module Content, in full (one sentence): "This module helps you develop your knowledge of what emotional intelligence (EI) is, how to build your personal EI abilities and enhance your skills in reading and interacting with others in the workplace." | Quoted verbatim in the hub callout (line 37), identified as the whole of the published content | disclosed — **verified, no change needed** |
| Three-sentence Description + 4 published LOs | LOs paraphrased on hub; callout states published basis = sentence + description + 4 LOs + coursework split "nothing else" | disclosed — verified |
| Topic list | **none published**; hub callout + learning-order paragraph state the 12 topics are "this platform's own study structure … an editorial decomposition", ticking tracks platform structure | disclosed — verified |
| Assessment 15% in-class / 35% reflective journal / 20% peer review / 30% group project (100% coursework) | stated exactly in "How this is assessed" | matches — verified (research-y2.md §assessment table: "✅ match") |
| Term: spec `AU/SP` vs handbook Spring (structure table p19, outlines divider p36, planner p20 agree) | callout states the conflict; badge keeps spec label with explanation | disclosed — verified |
| Delivered 2025-26 module = *Emotional Intelligence in the Workplace*; 2026-/2027-entry prospectuses list "Essential Skills 2: Creative Problem Solving"; 2025-26 handbook Level 5 outcome 6 is already a CPS outcome; **no syllabus for the CPS variant is published anywhere** | callout "Cohort caution (uncertain)" carries all of this, including "no syllabus, outcomes, topics or assessment for that variant have been published anywhere" | disclosed, uncertain-cohort-dependent — verified |

**G5 verdict: the relabel is complete and accurate against `research-y2.md`; every quoted string
checked verbatim. Zero changes made this pass (`data/uncertainties.js` and `docs/assumptions.md`
entries for the term conflict, inferred topics and rename already exist).** No new content authored,
per the tasking.

### 1b. BUSI60050 Financial Engineering — published items (Handbook 2025-26 p37; 5 grouped headings, ~14 named sub-topics; 4 LOs; 30/70)

| Published item (heading/sub-topic) | Actual platform coverage (hub + 5 lessons + PS read/grepped) | Classification before | After repair |
|---|---|---|---|
| H1: Optimal Portfolio Choice and Mean-Variance Analysis | hub overview prose + PS Q1a-b (5 marks) | partially taught | unchanged (out of G5-G6 scope; coverage map already curated `partially_taught`) |
| H1: CAPM | hub core lesson 1 (affine-m special case) + PS Q1c-d | partially taught | unchanged |
| H1: APT / Multifactor Models / Cross-section | PS Q2 (8-mark factor replication arbitrage) + lesson-01 prose | partially taught | unchanged |
| H2: SDF, Complete/Incomplete Markets | hub core lesson 1 (p=E[mx], corollaries, 2-state example verified) + lesson-01 + PS Q3 | substantively taught | unchanged |
| H2: Volatility and Entropy Bounds | HJ bound: core lesson 1 + equity-premium case study + PS; entropy bound: mention | partially taught (entropy half mention-only) | unchanged |
| **H2: Factor Structure and Time-Series Properties** | **grep of all five lessons: zero occurrences of factor structure/time-series-of-SDF/conditional-HJ/scaled-payoff content; PS covers APT replication but not affine-SDF⇔beta equivalence nor conditional moments; sole trace = one line in core lesson 1 ("is a beta pricing model")** | **absent (mention only); missing from the topic list entirely** | **substantively taught — hub Core lesson 4 (intuition, formal box both directions + conditional HJ, 2 verified worked examples, interpretation/limitations, routine+transfer+interpretation practice with verified solutions, 2 new quiz questions); 13th slug registered in data; coverage entry added; authored in repair batch, pending independent verification** |
| H3: Intertemporal Risk and Dynamic Programming | lesson-02 backward induction is adjacent; no DP/Bellman treatment | mention only | unchanged; the consumption-portfolio gap is explicitly labelled on the hub (see below) |
| H4: Random Walks and Brownian Motion | lesson-03 (scaling limit, quadratic variation proof) + core lesson 2 | substantively taught | unchanged |
| H4: Ito Calculus | lesson-04 (Ito's lemma from Taylor, OU solved, BS PDE) + core lesson 2 (GBM verified) | substantively taught | unchanged |
| H4: Girsanov / Physical and Risk-Neutral Measures | lesson-05 (Radon–Nikodym on tree, reweighting demo) + core lesson 3 (binomial 3 ways verified) | substantively taught | unchanged |
| H4/H2: SDF in continuous time | touched in core lesson 3 via measure change; not developed | partially taught | unchanged |
| H5: Intertemporal CAPM | checklist row + one overview clause | mention only | unchanged (existing honest state; not tickable as taught by the coverage map) |
| H5: Martingales and Risk Premia | lesson-02 (tower property, discounted prices as martingales) + core lesson 3 | substantively taught | unchanged |
| Description: "optimal **consumption-portfolio** decisions"; "the **basics** of stochastic calculus" | word "consumption" dropped in saved description; hub overview (pre-repaired at session start) quotes both official phrases and labels the Merton/Euler treatment as belonging to the Imperial course | contradiction + transparent unresolved label | record repaired: `curriculum-research.json` + `curriculum-years.js` descriptions now carry the official wording; hub verified |
| Assessment "30% Individual project / 70% Examination" (bare) | saved & hub said "70% **written** examination" — unsupported (BUSI60048's exam is oral) | over-specification | corrected to "70% examination" in record + hub, with the reason stated on the hub |
| LOs: published 4 / recorded 4, verbs Analyse·Appraise·Evaluate·Compose | all four correspond, light paraphrase (report §4.3.4) | matches (paraphrase) | unchanged |

**Published-item counts (of the ~14 named sub-topics + heading 3): before — substantively 5,
partially 4, mention-only 3 (DP, ICAPM, entropy half), absent-from-list 1 (factor structure &
time-series), plus 1 labelled-unresolved description element (consumption-portfolio). After —
substantively 6, partially 4, mention-only 3, absent 0; consumption-portfolio remains a transparent
unresolved label (authoring it is a full-lesson job outside this pass, and the hub says exactly
where the platform's treatment stops).**

### 1c. BUSI60048 Derivatives — published items (Handbook p48: 5 bullets under an express hedge; 4 LOs; 40/40/20)

| Published item | Actual platform coverage | Classification | Action |
|---|---|---|---|
| Hedge, verbatim: "The topics covered will vary but could include a selection from the following examples:" | absent from hub | absent | **added — quoted verbatim in the checklist provenance note** |
| Introduction to Derivatives | lesson-01 (parity derived + arbitrage harvested, margining) + hub core lesson 1 | substantively taught | none needed |
| Option pricing using the Binomial Model | lesson-02 (replication, d<R<u proved, CRR, American, dividends) + core lesson 2 | substantively taught | none needed |
| Risk-neutral pricing of financial products | lessons 02/05 + core lesson 2 (q derived, replication check) | substantively taught | none needed |
| Black Scholes Model | lesson-03 (formula, implied vol, smile generated) + core lesson 3 (verified example + pyrunner) | substantively taught | none needed |
| Hedging in the Black-Scholes Model | lesson-04 (Greeks derived, 20,000-path hedging experiment) + core lesson 3 | substantively taught | none needed |
| LOs 4/4 match (report §5.1) | listed | matches | none needed |
| Assessment 40% oral / 40% report / 20% participation (no `(Practical)` tag) | stated exactly; report §5.3.3 says plain "20% class participation" is correct as saved | matches | none — deliberately not "fixed" |
| — platform additions — | | | |
| no-arbitrage-principle | anchored in published LO ("Explain no-arbitrage reasoning…") | official-paraphrase, taught | **labelled in checklist note** |
| structured-products | anchored in title + one-sentence description | official-paraphrase, taught (lesson-05) | **labelled** |
| replication-arguments | "a reasonable inference from binomial pricing", named in no official text | editorial (platform inference), taught | **labelled as the platform's own inference** (note: tasking said "official-paraphrase"; the research report and provenance doc grade it editorial — the hub label follows the evidence and says "named in no official text") |
| market-data-applications | no official anchor at all; skills mapping gives BUSI60048 **no Data-analysis star** | enrichment | **demoted to enrichment** in `docs/coverage-overrides.json` → `data/coverage.js`; hub overview claim "prices the pieces against real market data" relabelled "as a platform enrichment strand with no counterpart in Imperial's published outline … prices the pieces against market data" |

**Counts: published bullets 5 → substantively taught 5/5, before and after (repairs were pure
labels).**

### 1d. BUSI60051 IPM — published items (Handbook p51: prose LO paragraph, prose Module Content, Description elements; 30/70)

| Published item (prose strand) | Actual platform coverage | Classification | Action |
|---|---|---|---|
| LO paragraph (no bullets; no ESG/SDG mention) | hub listed 4 unlabelled bullets, the 4th being ESG | mislabelled-official | **repaired: provenance note states the decomposition; LO4 carries an inline "(platform addition)" label; the note quotes what the official paragraph does and does not contain** |
| Module Content: portfolio choice | L01–L02 (matrix form, frontier, GMV/tangency closed-form) | substantively taught | none |
| CAPM and Consumption-CAPM with empirical testing | L03 (C-CAPM in SDF form) | substantively/partially taught | none |
| market efficiency | L03 (joint-hypothesis problem) | substantively taught | none |
| alpha vs beta | hub core lesson 1 (verified example) + L03 | substantively taught | none |
| value vs momentum | L03 + applied data exercise | partially taught | none |
| multi-factor frameworks and machine learning | L03; ML: hub core lesson 3 (walk-forward, verified) | substantively taught | none |
| event studies | L03 + formula-summary row | partially taught | none |
| behavioural finance incl. prospect theory | overview sentence + checklist + one PS part | mention only | remains unresolved; visible via coverage map + audit; not this job's authoring scope |
| interest-rate risk and fixed-income | hub core lesson 2 (bootstrap/forward/immunise, verified) + L05 | substantively taught | none |
| frictions (liquidity, intermediation) | key definition + asides | mention only | remains unresolved (labelled via coverage/audit) |
| Description: yield-curve analysis | core lesson 2 + L05 | substantively taught; **attribution = Description, not Module Content** | **labelled in checklist note** |
| Description: arbitrage strategies | limits-to-arbitrage in L03–L04 only | partially taught; Description-sourced | **labelled** |
| Description: ESG + "themes related to the UN Sustainable Development Goals" | one key definition, one bullet, one 1-mark PS part; zero in lessons/qbank | mention only | **relabel job: overview "woven through every strategy discussion" replaced with honest attribution (official-description strand; platform gives definition + brief treatment only); meta description no longer lists ESG as covered; checklist note marks ESG as Description-anchored only** |
| Description: "equity and **macro** strategies"; "**dynamic** portfolio choice" | no macro-strategies topic exists | absent | **disclosed in checklist note** (macro-strategies named as having no counterpart) |
| Assessment "30% Individual project (Coursework) / 70% Examination" (bare) | hub/record said "written" | over-specification | **corrected** (record + hub, reason stated) |

**Counts (10 Module Content strands + 3 Description elements + 1 absent Description strand):
substantively 7, partially 3, mention-only 3, absent 1 (macro strategies) — unchanged by this pass
except that every provenance mislabel is now corrected and every gap explicitly labelled. 0 of 14
platform topics are published list items; all 14 have official prose anchors (provenance doc §3).**

### 1e. BUSI60011 Advanced ML — published items (Handbook p44: 4 topic bullets; 6 LOs; 60/20/20; prereq statement)

| Published item | Actual platform coverage | Classification | Action |
|---|---|---|---|
| Bullet 1: Multi-armed bandits and reinforcement learning | hub Lessons 1–2 (regret, UCB1, MDP, Q-learning; sims verified) | substantively taught | none |
| Bullet 2: Advanced architectures for neural networks | conceptual only (no transformer/CNN/RNN content); disclosed at the learning-order paragraph | partially taught (conceptual), honestly disclosed | disclosure retained; **checklist provenance note now also quotes the four published bullets** |
| Bullet 3: Language Models, self-supervised learning | key definitions + quiz + prose; conceptual | partially taught (conceptual), disclosed | as above; **meta description corrected — no longer advertises this block as computationally covered** |
| Bullet 4: Applications of ML to causal inference and economic analysis | hub Lesson 3 (FWL exact, DML sim verified 1.291 vs 1.003); economic data all simulated | substantively taught (causal); partially (economic applications) | none |
| 6 LOs — all correspond; LO4 official: "Develop specialised machine learning algorithms using fine-tuning" | hub LO4 read "…of pre-trained models" unlabelled | unsupported addition | **repaired: inline gloss label + provenance note quoting the official wording** |
| 4 LO-derived slugs (fine-tuning-pretrained-models, algorithm-selection, hyperparameter-tuning, prediction-vs-causal-evaluation) | taught at varying depth (see coverage map) | not published topics | **labelled in checklist note as outcome-derived, with "pre-trained" flagged as the platform's word** |
| Prereq statement names DSA (Y1) + ML (Y2) — the one published prereq of the four modules | hub prerequisites already name both | matches (source-supported) | none (recorded in assumptions.md entry) |
| Assessment 60/20/20, no exam | stated exactly | matches | none |

**Counts: published bullets 4 → substantively 2, partially/conceptual 2 (both pre-disclosed in
place; disclosure strengthened, denominator now stated). No content changes.**

---

## 2. Repair decisions (smallest sufficient form, per item)

| # | Defect | Chosen form | Why smallest sufficient |
|---|---|---|---|
| R1 | FE official sub-topic "Factor Structure and Time-Series Properties" absent from list and untaught | substantive hub section (Core lesson 4) + checklist row + data registration + coverage entry + 2 quiz questions | a substantive section on an existing page — one rung below a dedicated lesson; a checklist row alone would be a checklist-only lie |
| R2 | FE description dropped "consumption-portfolio"; Merton/Euler strand untaught | official wording restored in record and (pre-existing) hub quote; gap labelled on hub as belonging to the Imperial course | transparent unresolved label — authoring a full intertemporal-choice lesson exceeds "one FE section" |
| R3 | FE/IPM "70% written examination" unsupported | "70% examination" in record + hubs, with one-clause reason | label |
| R4 | Derivatives hedge absent; 4 derived topics unlabelled | checklist provenance note quoting the hedge verbatim + per-topic labels | label |
| R5 | market-data-applications presented at official parity | coverage demotion to `enrichment` (override + regenerate) + hub overview attribution | label + honest map status; content retained as enrichment |
| R6 | IPM outcomes presented as published; ESG outcome unpublished | LO provenance note + inline LO4 label + crosswalk correction + audit correction note | label |
| R7 | IPM topics presented as official checklist | checklist provenance note (prose decomposition; Description-sourced items named; macro-strategies absence disclosed) | label |
| R8 | IPM overview ESG "woven through every strategy discussion" materially untrue of delivered content | sentence replaced with honest attribution (description strand vs platform delivery) | the one in-place prose change — the sentence was wrong, not good work |
| R9 | IPM meta advertised ESG as covered | meta reworded | label |
| R10 | AML LO4 "of pre-trained models" unsupported | inline gloss label + provenance note with official wording | label |
| R11 | AML 11 topics presented against unpublished denominator | checklist provenance note quoting the 4 published bullets + naming the 4 LO-derived slugs | label |
| R12 | AML meta advertised fine-tuning/self-supervised as covered | meta reworded ("conceptual (not computational) guide") | label |
| R13 | Audit carries false IPM claims + platform-list denominators for all four | four correction notes inserted after section headers, audit bodies preserved unedited | G9 precedent |
| R14 | Project-level records silent on the above | assumptions.md section + one uncertainties.js entry + crosswalk block | matches Year 1 / Year 3-core precedent |
| R15 | ES2 | — none — verified complete | verification only, per tasking ("Do not author new content") |

**Deliberately not done:** regeneration of `curriculum-years.js` via `tools/gen_curriculum_years.py`
— tested on a scratch copy first and found it resets every module's promoted `contentStatus`
("reviewed" → "planned"), so the FE topic/description/assessment changes were applied surgically to
the generated file instead (matching its exact style), with the same changes made in
`curriculum-research.json` so any future regeneration carries them. `data/coverage.js` *was*
regenerated because `tools/gen_coverage.py` round-trips byte-identical (verified before editing
overrides). `tools/check.py`'s pre-existing problems (Year 1 macro lessons 01–02 unregistered +
one broken ref — another batch's work in progress) were left alone. The Derivatives "20% class
participation" wording was deliberately **not** given a `(Practical)` tag (report §5.3.3: the
handbook does not tag it for this module). IPM audience-list drift ("risk managers", "structured
product teams" missing from the saved description) remains recorded in the provenance doc but was
not repaired — it sits in the saved description field, is not learner-facing on the hub, and the
tasking scoped IPM to outcomes/topics/ESG framing.

## 3. Files changed (every one, with the exact nature of the change)

1. `data/curriculum-research.json` — FE: 13th topic `factor-structure-time-series-properties`
   inserted after `volatility-and-entropy-bounds` (mirrors the handbook's SDF-heading position and
   the hub checklist); description now reads "uses to understand how time and risk impact optimal
   consumption-portfolio decisions and asset prices"; assessment → "30% individual project
   (coursework); 70% examination"; officialProvenance.topics updated (recordedSlugCount 13,
   perTopicProvenance +1 `official_exact` row, slugsWithNoSupportInOfficialText and contradictions
   record the repairs). IPM: assessment → "70% examination"; contradictions item 2 records the
   repair. File remains valid JSON; formatting (indent=1, literal unicode) unchanged; 4891→4896
   lines before the second write.
2. `data/curriculum-years.js` — surgical: FE topic entry added; FE description word restoration;
   FE + IPM assessment strings (lines 2366/2475 before edit). Structure re-validated: 3 sections,
   35 modules, FE topics 13. Not regenerated (see §2).
3. `docs/coverage-overrides.json` — 2 new entries: FE `factor-structure-time-series-properties`
   (substantively_taught, hubEvidence + pending-verification note) and Derivatives
   `market-data-applications` (enrichment, research-quoting note). 285→287 entries.
4. `data/coverage.js` — regenerated by `tools/gen_coverage.py`: 386 topics (was 385) — enrichment 1,
   partially_taught 95, substantively_taught 138, uncertain 48, uncovered 104.
   `tools/check_coverage.py`: clean.
5. `content/year-3/financial-engineering-and-stochastic-calculus.html` — assessment sentence
   ("70% an examination (the handbook gives the weight but not the format…)"); 2 quiz questions
   appended (existing five untouched; ids/answers/patterns preserved). Pre-existing at session
   start and **verified this pass, not re-authored**: Core lesson 4, the 13th checklist row, the
   checklist provenance note, the overview's verbatim consumption-portfolio quote and
   belongs-to-Imperial label, factor-structure/time-series entries in Key definitions and the
   formula table.
6. `content/year-3/derivatives-and-structured-products.html` — checklist provenance note (hedge
   verbatim + five published bullets identified + four platform additions individually labelled);
   overview market-data clause relabelled as platform enrichment.
7. `content/year-3/investment-and-portfolio-management.html` — LO4 inline label + LO provenance
   note; checklist provenance note; overview ESG sentence replaced; meta description reworded;
   assessment sentence corrected.
8. `content/year-3/advanced-machine-learning.html` — LO4 inline gloss label + LO provenance note;
   checklist provenance note (4 published bullets quoted; 4 LO-derived slugs named); meta
   description reworded.
9. `docs/FULL_CURRICULUM_FIDELITY_AUDIT.md` — four blockquote correction notes (FE, Derivatives,
   IPM, AML) inserted directly under each section's header bullets; audit bodies preserved
   unedited.
10. `docs/EFDS_2024_COHORT_CROSSWALK.md` — "Provenance correction (7 August 2026)" block added to
    the IPM section (ESG "hub learning outcome" is not Imperial-published; no published topic list).
11. `docs/assumptions.md` — new section "Year 3 quant-elective provenance corrections
    (7 August 2026)", five bullets.
12. `data/uncertainties.js` — one consolidated YEAR 3 QUANT-ELECTIVE PROVENANCE entry (array
    re-parsed OK: 25 entries).
13. `docs/repair/phase3-G5-G6.md` — this record (new).

`content/year-2/essential-skills-2.html` — **no change** (verified complete).

## 4. Numbers verified (recomputed independently with python3 this pass)

FE Core lesson 4, worked example 1 (a=0.97, b=−2.5, E[f]=0.06, σ(f)=0.18): R_f=1.030928 (net
3.093%); Var(f)=0.0324; λ=0.083505; β=0.5 premium 0.041753 (page's "4.175%" ✓); σ(m)=0.45;
bound 0.463918; factor Sharpe 0.3333; reverse loading b=−1.796296. Worked example 2: conditional
means 0.97/0.97; conditional σ 0.05/0.15; conditional bounds 0.051546/0.154639; unconditional
mean 0.97, Var 0.0125, σ 0.111803, bound 0.115261. Solution 1 (a=0.96, b=−3, σ(f)=0.20):
R_f=1.041667 (net 4.167%), λ=0.125, β=0.8 excess 0.10. Solution 2 (λ=0.07, Var=0.04, R=1.02):
a=0.980392, b=−1.715686, σ(m)=0.343137, bound 0.35 = market Sharpe 0.35 (equality, |ρ|=1). New
quiz numeric: σ(m)/E[m] = 2×0.15/0.98 = 0.306122 → 0.306 (tolerance 0.002). New quiz MC: mean
pins R_f (unchanged); bound doubles with conditional volatility → answer index 2; existing FE MC
answers are both 1, so indices are varied. All five pre-existing FE quiz answers re-checked:
5.26 (1/0.95−1), index 1, 0.055 (0.10−0.045), index 1, 0.40 ((1.04−0.90)/0.35) ✓.

## 5. Verification runs

- `python3 tools/check.py` — the G5-G6-relevant problem ("data-topic slug
  factor-structure-time-series-properties not in curriculum topics") is resolved; remaining 6
  problems + 1 advisory all pre-date this job and belong to the Year 1 macro batch.
- `python3 tools/check_coverage.py` — clean, 386 topics.
- `curriculum-years.js` structural re-parse — 3 sections / 35 modules / FE topics 13.
- `curriculum-research.json` — `json.load` clean.
- `uncertainties.js` array re-parse — 25 entries.
- FE hub quiz JSON re-parse — 7 questions; every MC has patterns length == choices length and
  in-range answer.
- Generator-drift test recorded in §2 (gen_curriculum_years.py NOT run against the live tree;
  baseline restored byte-identical from scratchpad copy after the test).

## 6. Explicitly unresolved (honest labels applied, no content authored)

- FE: intertemporal consumption-portfolio choice (Merton/Euler reading) — labelled on the hub as
  belonging to the Imperial course; ICAPM and the entropy half of the bounds remain
  mention-only/thin (visible in the coverage map and audit).
- IPM: ESG/SDG, behavioural finance and liquidity/intermediation remain definition-level
  (now honestly attributed everywhere a learner meets them); macro strategies absent (disclosed).
- AML: architectures / language models / self-supervised / fine-tuning block remains conceptual —
  pre-existing in-place disclosure retained, denominator now published alongside.
- ES2: the Creative Problem Solving variant has no published syllabus; uncertain-cohort-dependent
  label retained.
- FE Core lesson 4 itself: authored in the August 2026 repair batch, **pending independent
  verification** — labelled on the page, in the coverage note and here.

---

## 7. Re-verification pass (7 August 2026, later session, same job key)

A second G5-G6 session found this record already present and re-verified every claim against the
tree rather than re-doing the work. Results:

- **ES2 hub** (`content/year-2/essential-skills-2.html`): banner paragraphs (lines 37–40), mirror
  note (46), checklist framing (72) and assessment section (263) all present and matching
  `research-y2.md` §BUSI50007 verbatim quotes. No change needed.
- **FE**: Core lesson 4 present in full (intuition, formal box both directions + conditional HJ,
  2 worked examples, interpretation/limitations, 3 practice questions with solutions); 13th
  checklist row; checklist provenance note; overview consumption-portfolio quote and
  belongs-to-Imperial label; Key definitions + formula-table entries; assessment sentence. Lessons
  01–05 re-grepped: zero factor-structure occurrences, confirming the hub section is the sole (and
  sufficient) treatment. Quiz re-parsed: 7 questions, every MC has patterns length == choices
  length and in-range answer; MC answer indices 1, 1, 2 (varied).
- **Arithmetic recomputed from scratch with python3** (independent of §4's run): all of worked
  example 1 (R_f 1.030928, λ 0.083505, β=0.5 premium 4.175%, σ(m) 0.45, bound 0.463918, factor
  Sharpe 0.3333, reverse b −1.796296), worked example 2 (conditional bounds 0.051546/0.154639,
  unconditional σ 0.111803, bound 0.115261), solutions 1–2 (R_f 1.041667, λ 0.125, excess 0.10;
  a 0.980392, b −1.715686, bound 0.35 = market Sharpe), new quiz numeric 0.306122, pre-existing
  quiz answers 5.26 / 0.055 / 0.40, and the case study (0.375, 0.3713, 18.56). All match the page.
- **Data files**: `curriculum-research.json` FE topics = 13 incl.
  `factor-structure-time-series-properties`, description carries "optimal consumption-portfolio
  decisions", FE + IPM assessment strings bare "70% examination"; `curriculum-years.js` matches
  (lines 2305/2338/2366/2475); `coverage-overrides.json` 287 entries incl. both new ones;
  `coverage.js` 386 topics.
- **Derivatives hub**: hedge quoted verbatim in checklist note; five published bullets identified;
  four platform additions individually labelled; overview market-data clause carries the
  enrichment attribution. **IPM hub**: LO4 inline "(platform addition)" label, LO + checklist
  provenance notes (macro-strategies absence disclosed), honest overview ESG sentence, reworded
  meta, corrected assessment sentence. **AML hub**: LO4 inline gloss label, LO note quoting the
  official wording, checklist note quoting the four published bullets and naming the four
  LO-derived slugs, reworded meta.
- **Docs**: four audit correction notes (lines 553/649/819/930), crosswalk block (line 153),
  assumptions.md §"Year 3 quant-elective provenance corrections", uncertainties.js entry
  (array re-parses, 25 entries).
- **Checkers**: `tools/check_coverage.py` clean (386 topics); `tools/check.py` now **fully
  clean** (213 files, 187 quizzes, 1 pre-existing advisory in an Econometrics 2 lesson outside
  this job's scope) — the Year 1 macro problems noted in §5 were fixed by that batch in the
  interim.

No repairs were needed in this pass; zero content edits made. The FE Core lesson 4 label
"authored in repair batch, pending independent verification" is retained — this re-check was run
inside the same repair programme and does not discharge the independence requirement.
