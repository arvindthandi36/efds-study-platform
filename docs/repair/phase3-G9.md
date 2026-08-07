# Phase 3 repair record — G9: Year 3 core (BUSI60003, BUSI60001, BUSI60002, I-Explore)

**Job:** provenance and honesty pass, not a content job. **Date:** 7 August 2026.
**Inputs read end to end:** all four hubs (`content/year-3/essential-skills-3.html`,
`final-project-questions-and-methods.html`, `final-project-report.html`, `i-explore.html`),
`docs/repair/research-core-y3.md`, `docs/repair/provenance-core-y3.md`, the four
`officialProvenance` blocks in `data/curriculum-research.json` (lines 1749–2095),
`docs/FULL_CURRICULUM_FIDELITY_AUDIT.md` (ES3 §695–714, FP-I §716–735, FP-II §737–756,
I-Explore §800–819), `docs/assumptions.md`, `data/uncertainties.js`, `sources.html` renderer.
**Constraint honoured:** no new lessons authored; no edits to `data/generated.js` /
`data/assessments.js`; no build run; every existing id, slug, URL, answer index and
choices/patterns length preserved.

---

## 1. Evidence table (built before any repair)

Published material for these four modules is thin by design: **no Module Content list exists for
any of them** (BUSI60002 publishes one sentence; BUSI60001 and BUSI60003 have no heading at all;
I-Explore has no outline of any kind). The table therefore classifies (a) every published learning
outcome and (b) every published structural/assessment fact against actual current platform
coverage, judged by reading the hubs in full, and then (c) the platform's own recorded topic slugs
against their official anchors.

### 1a. BUSI60003 Essential Skills 3 — published items (Handbook 2025-26 p32 + spec p9)

| Published item | Platform coverage (hub read in full) | Classification |
|---|---|---|
| LO1 ethical dilemmas + handling strategies | Core lesson 1: frameworks, 5-step protocol, worked fintech case, 2 practice Qs w/ model answers, quiz Q1-type items | substantively taught |
| LO2 ethics of collecting/storing/sharing data | Core lesson 2: four properties, research re-use audit, 2 practice Qs | substantively taught |
| LO3 privacy-law effectiveness + compliance demands | Privacy law taught in depth, but jurisdiction (UK GDPR/DPA 2018) is the platform's own framing — the published LO is jurisdiction-free; organisational-compliance side thin (one audit example) | partially taught (with an unlabelled editorial framing → now labelled) |
| LO4 ethical **and sustainability** consequences of AI | Bias/oversight taught (lesson 3); sustainability half (energy, water, lifecycle, compute) entirely absent | partially taught; sustainability half absent → now labelled unresolved |
| Assessment 70% individual report / 20% group presentation / 10% peer | Stated honestly; group/peer components had no individual-substitution label | checklist only → repaired (label) |
| Cohort fact: ES3 listed for 2025-26 + 2026 entry; 2027 entry lists "Topics in Emerging Technologies" | Was on sources.html only, not on hub (audit flagged this) | absent from hub → repaired (label) |
| Skills mapping p9: Data analysis blank for this module | Nowhere on platform | absent → recorded (assumptions/uncertainties + hub note) |
| Topic list | **None published.** The 9 slugs are inferred; audit said "9 official topic slugs" | mislabelled official → repaired (hub callout + audit correction + assumptions + uncertainties) |

### 1b. BUSI60001 Final Project: Questions and Methods — published items (Handbook p31 + spec p9)

| Published item | Platform coverage | Classification |
|---|---|---|
| LO1 devise well-posed research question | Core lesson 1 (anatomy, trichotomy, MDE feasibility arithmetic verified by audit), practice + PS | substantively taught |
| LO2 critically assess and synthesise literature | Lesson 3 synthesis matrix + practice; search technique/exemplar absent (content gap, out of G9 scope) | partially taught |
| LO3 justify and plan a methodology | Core lesson 2 (selection decomposition, matching table, DiD worked) + lesson 3 skeleton | substantively taught |
| LO4 collaborate in a group, giving/receiving feedback | One paragraph; group-based by nature | mention only → labelled with individual equivalents |
| Assessment verbatim "55% Group research proposal presentation **(10 mins)**" | Hub omitted the published duration | detail gap → repaired (added, quoted verbatim) |
| Assessment 35% individual 750-word lit review / 10% peer evaluation | Stated honestly; peer element unlabelled for solo study | repaired (label) |
| Topic list | **None published** (no Module Content heading, 1 of only 2 outlines without one). Platform's 9 slugs: 7 official-paraphrase, 2 editorial (`empirical-research-design`, `project-planning`) per provenance pass | inference already disclosed in assumptions.md; hub itself said nothing → repaired (hub callout naming the two editorial slugs) |

### 1c. BUSI60002 Final Project: Report — published items (Handbook p42 + spec p9)

| Published item | Platform coverage | Classification |
|---|---|---|
| Module Content, official and in full: *"This will depend on the project topic chosen by each group."* | Hub paraphrased the idea but never quoted the official statement | repaired — official sentence now quoted verbatim on hub |
| LO1 gather/organise/analyse primary and/or secondary data | Cleaning dedicated (lesson 1, six-row example verified by audit); sourcing/primary collection thin | partially taught |
| LO2 combined theoretical-empirical framework | Overview mention + report-structure slot only | mention only → named in honest coverage note |
| LO3 integrate and interpret results | Core lesson 3 rewrite example (0.52/7.2 ≈ 7% verified) | substantively taught |
| LO4 write up findings professionally incl. limitations | Core lessons 2–3 | substantively taught |
| LO5 work effectively in a team with mutual feedback | Mention only; 15% peer assessment unlabelled for solo study | repaired (label) |
| Assessment 85% group report / 15% peer, both coursework — **no presentation exists in this module** | Platform slug `presenting-findings` has no official anchor | editorial slug presented as parity → repaired (hub callout + checklist note) |
| Handbook p6 "R, Python, SQL" quote | Programme-level Year 3 expectation, not a BUSI60002 requirement | recorded on hub callout (guards the programming framing) |

### 1d. I-Explore — published items (spec p9 / Handbook p18 row; CLCC pages, 2026-27 cycle)

| Published item | Platform coverage | Classification |
|---|---|---|
| Requirement: one for-credit module outside home department, compulsory, no opt-out | Overview + quiz Q1 | substantively covered |
| CLCC restrictions page: L1N3 barred from exactly **five** named BPES modules; rest of BPES open | Hub stated the opposite — "chooses from the Horizons and STEMM families" (editorial inference stated as fact; audit line ~813 flagged it untagged; research §6.3 shows it wrong) | **contradicted → corrected to sourced position, contradiction recorded** |
| Credit size: spec/handbook "5 or 7.5" ECTS vs CLCC "All I-Explore modules contribute 5 ECTS" | Hub showed only the spec value, conflict nowhere | uncertain (open conflict) → surfaced on hub + uncertainties.js + assumptions.md |
| Mark counting: CLCC "not included in the calculation of your final degree result" vs spec/handbook aggregate-all-modules classification (Year 3 weight 57.50%) | Nowhere on platform | uncertain (open conflict) → surfaced, no side taken |
| Selection mechanics 2026-27 (6 May–2 Jun window, six ranked choices, algorithmic allocation, August email, mid-Sept switching; languages first/second preference only, Level 2 start) | One sentence ("popular options fill, so ranked preferences matter") | partially covered → sourced summary added with explicit cycle-year label |
| Learning outcomes | **0 published**; the hub's 4 are editorial | recorded on hub callout |
| Topic list | none published; 8 slugs editorial/paraphrase per provenance pass | recorded on hub callout |

---

## 2. Repair decisions (smallest sufficient form, per item)

| # | Defect | Chosen form | Why smallest sufficient |
|---|---|---|---|
| R1 | ES3 topics mislabelled official (audit) + no provenance framing on hub | provenance callout on hub + audit correction note + assumptions.md bullet + uncertainties.js entry | label repair; no content missing that G9 may author |
| R2 | ES3 UK-GDPR framing undocumented; jurisdiction-free LO | one clause in hub callout quoting the LO verbatim; assumptions/uncertainties entries | label |
| R3 | ES3 2027-entry replacement caveat absent from hub | clause in hub callout (cohort-dependent label); uncertainties.js refinement (2026 entry keeps ES3; Text Mining omission not 2027-only) | label |
| R4 | ES3 thin rows tickable at parity (sustainability half absent etc.) | honest coverage note under checklist (Health-Economics style) | transparent unresolved label — authoring barred |
| R5 | ES3/FP group + peer assessment components unlabelled for solo study | one- to two-sentence individual-equivalent labels in each "How this module is assessed" + in the two applied case studies' swap steps | label; no group/oral activity retained unlabelled |
| R6 | FP-I hub silent on its own topic-list inference; presentation duration omitted | provenance callout (names the 2 editorial slugs; quotes "(10 mins)" verbatim); honest coverage note | label |
| R7 | FP-II hub lacks the quotable official "no fixed content" sentence; `presenting-findings` has no official anchor | provenance callout quoting Handbook p42 verbatim; names the editorial slug; honest coverage note | label |
| R8 | I-Explore hub states falsehood (Horizons+STEMM only) | correct the sentence in place + correction recorded in callout, audit note, assumptions.md, uncertainties.js | factual correction (the one place existing text is changed rather than added to — it is wrong, not good work) |
| R9 | I-Explore credit-size conflict unrecorded | hub callout bullet + uncertainties.js + assumptions.md; badge kept on spec authority | recorded uncertainty, both sources quoted, unmerged |
| R10 | I-Explore mark-counting conflict unrecorded | hub callout bullet + sentence in assessment section + uncertainties.js + assumptions.md; no side taken | recorded uncertainty |
| R11 | Audit ES3 section claims "9 official topic slugs" | correction note inserted after the section header block; audit body preserved unedited | per job spec: correction note, not rewrite |
| R12 | Audit FP-I/FP-II headers "Official topics: 9" ambiguous; I-Explore untagged-claim flag superseded | short correction notes in each section | per job spec |

Sections 3–5 (files changed, verification, unresolved) completed below after edits.
