# Phase 3 repair record — G9: Year 3 core (BUSI60003, BUSI60001, BUSI60002, I-Explore)

**Job:** provenance and honesty pass, not a content job. **Date:** 7 August 2026.
**History note (recorded for provenance of this record itself):** a first G9 attempt died
mid-stream. Its edits to the three BUSI hubs, the four audit correction notes, the
`docs/assumptions.md` section and the six `data/uncertainties.js` entries survived in the tree
and were verified rather than redone by this pass; its `content/year-3/i-explore.html` edit had
been reverted and survived only as a salvaged diff, which this pass checked claim-by-claim
against `docs/repair/research-core-y3.md` (§6.1–§6.5) before re-applying it. Its early report
also survived and its evidence table was re-verified against the live files below.

**Inputs read end to end by this pass:** all four hubs (`content/year-3/essential-skills-3.html`,
`final-project-questions-and-methods.html`, `final-project-report.html`, `i-explore.html`),
`docs/repair/research-core-y3.md`, `docs/repair/provenance-core-y3.md`,
`docs/FULL_CURRICULUM_FIDELITY_AUDIT.md` (ES3 §719–752, FP-I §754–782, FP-II §784–808,
I-Explore §869–900), `docs/assumptions.md`, `data/uncertainties.js`,
`docs/stage-b/fixes-scope-11.md`.
**Constraints honoured:** no new lessons authored; no edits to `data/generated.js` /
`data/assessments.js`; no build run; every existing id, slug, URL, answer index and
choices/patterns length preserved; existing good work preserved (the only replaced sentence is
the factually wrong one).

---

## 1. Evidence table (verified against the live hubs before the remaining repair)

Published material for these four modules is thin by design: **no Module Content list exists for
any of them** (BUSI60002 publishes one sentence; BUSI60001 and BUSI60003 have no heading at all;
I-Explore has no outline of any kind — research report §3.3, §4.2, §5.3, §6.6). The table
classifies (a) every published learning outcome and (b) every published structural/assessment
fact against actual platform coverage, judged by reading the hubs in full, and (c) the
platform's recorded topic slugs against their official anchors (provenance notes §1–§4:
35 slugs → 26 official-paraphrase, 8 editorial, 1 uncertain).

### 1a. BUSI60003 Essential Skills 3 — published items (Handbook 2025-26 p32 + spec p9)

| Published item | Platform coverage (hub read in full) | Classification (before → after) |
|---|---|---|
| LO1 ethical dilemmas + handling strategies | Core lesson 1: frameworks, 5-step protocol, worked fintech case, 2 practice Qs with model answers, quiz coverage | substantively taught |
| LO2 ethics of collecting/storing/sharing data | Core lesson 2: four properties, research re-use audit, 2 practice Qs | substantively taught |
| LO3 privacy-law effectiveness + compliance demands | Privacy law taught in depth, but UK GDPR/DPA 2018 jurisdiction is the platform's framing — the published LO is jurisdiction-free; compliance side thin | partially taught, unlabelled editorial framing → labelled (callout quotes the LO verbatim) |
| LO4 ethical **and sustainability** consequences of AI | Bias/oversight taught (lesson 3); sustainability half entirely absent | partially taught → sustainability half labelled unresolved (coverage note) |
| Assessment 70% report / 20% group presentation / 10% peer | Split stated honestly; group/peer had no solo-study labels | checklist only → repaired (individual-equivalent labels) |
| Cohort fact: ES3 for 2025-26 + 2026 entry; 2027 entry lists "Topics in Emerging Technologies" | Was on sources.html only | absent from hub → repaired (uncertain-cohort-dependent label in callout) |
| Skills mapping p9: Data analysis blank for this module | Nowhere on platform | absent → recorded (callout + assumptions + uncertainties) |
| Topic list | **None published.** Audit claimed "9 official topic slugs" | mislabelled official → repaired (hub callout + audit correction note + assumptions + uncertainties) |

### 1b. BUSI60001 Final Project: Questions and Methods — published items (Handbook p31 + spec p9)

| Published item | Platform coverage | Classification (before → after) |
|---|---|---|
| LO1 devise well-posed research question | Core lesson 1 (anatomy, trichotomy, MDE arithmetic — audit recomputed 2.8016, 1570/arm, 2.3772, all correct) | substantively taught |
| LO2 critically assess and synthesise literature | Lesson 3 synthesis matrix + practice; search technique/exemplar absent (content gap, outside G9 scope) | partially taught → named in coverage note |
| LO3 justify and plan a methodology | Core lesson 2 (selection decomposition, matching table, DiD −0.5 worked) + lesson 3 skeleton | substantively taught |
| LO4 collaborate in a group, giving/receiving feedback | One paragraph; group-based by nature | mention only → labelled with individual equivalents |
| Assessment verbatim "55% Group research proposal presentation **(10 mins)**" | Hub omitted the published duration | detail gap → repaired (quoted verbatim in callout and assessment section) |
| Assessment 35% individual 750-word lit review / 10% peer | Stated honestly; peer unlabelled for solo study | repaired (label + 48-hour self-review swap in case study) |
| Topic list | **None published.** 9 slugs: 7 official-paraphrase, 2 editorial (`empirical-research-design`, `project-planning`) | inference disclosed only in assumptions.md → repaired (hub callout naming the two editorial slugs) |

### 1c. BUSI60002 Final Project: Report — published items (Handbook p42 + spec p9)

| Published item | Platform coverage | Classification (before → after) |
|---|---|---|
| Module Content, official and in full: *"This will depend on the project topic chosen by each group."* | Hub paraphrased but never quoted it | repaired — quoted verbatim on hub callout |
| LO1 gather/organise/analyse primary and/or secondary data | Cleaning dedicated (lesson 1; £89,286 median recomputed by audit); sourcing/primary collection thin | partially taught → named in coverage note |
| LO2 combined theoretical–empirical framework | Overview mention + report-structure slot only | mention only → named in coverage note |
| LO3 integrate and interpret results | Core lesson 3 rewrite example (0.52/7.2 = 7.2% ≈ "about 7%", verified) | substantively taught |
| LO4 write up findings professionally incl. limitations | Core lessons 2–3 | substantively taught |
| LO5 work effectively in a team with mutual feedback | Mention only; 15% peer unlabelled | repaired (individual-equivalent labels; case-study self-audit swap) |
| Assessment 85% group report / 15% peer, both coursework — **no presentation exists** | Platform slug `presenting-findings` has no official anchor | editorial slug at parity → repaired (callout + "treat as enrichment" in coverage note) |
| Handbook p6 "R, Python, SQL" quote | Programme-level Year 3 expectation, not a BUSI60002 requirement | recorded on hub callout |

### 1d. I-Explore — published items (spec p9 / Handbook p18 row; CLCC pages, 2026-27 cycle)

| Published item | Platform coverage | Classification (before → after) |
|---|---|---|
| One for-credit module outside home department, compulsory, no opt-out | Overview + quiz Q1 | substantively covered |
| CLCC restrictions: L1N3 barred from exactly **five** named BPES modules; rest of BPES open | Hub stated the opposite ("chooses from the Horizons and STEMM families") | **contradicted → corrected in place this pass**, correction recorded in callout/audit/assumptions/uncertainties |
| Credit size: spec/handbook "5 or 7.5" ECTS vs CLCC flat "5 ECTS" | Only the spec value shown | uncertain (open conflict) → surfaced on hub + uncertainties + assumptions; badge follows the spec |
| Mark counting: CLCC "not included in the calculation of your final degree result" vs spec/handbook aggregate-all-modules (Year 3 weight 57.50%) | Nowhere on platform | uncertain (open conflict) → surfaced on hub (callout + assessment section), no side taken |
| Selection mechanics 2026-27 (6 May–2 Jun, six ranked choices, algorithm, August email, mid-Sept switching; languages first/second preference, Level 2) | One sentence | partially covered → sourced summary added with explicit cycle-year label |
| Learning outcomes | **0 published**; the hub's 4 are editorial | recorded on hub callout |
| Topic list | none published; 8 slugs editorial/paraphrase | recorded on hub callout + coverage note |

---

## 2. Repair decisions (smallest sufficient form, per item)

| # | Defect | Chosen form | State |
|---|---|---|---|
| R1 | ES3 topics mislabelled official; no hub provenance framing | hub callout + audit correction note + assumptions bullet + uncertainties entry | survived from first attempt; verified |
| R2 | ES3 UK-GDPR framing undocumented against jurisdiction-free LO | LO quoted verbatim in hub callout; assumptions/uncertainties entries | survived; verified |
| R3 | ES3 2027-entry replacement caveat absent from hub; Text Mining omission mis-attributed | uncertain-cohort-dependent clause in callout; refined uncertainties entry | survived; verified |
| R4 | ES3 thin rows tickable at parity | honest coverage note under checklist | survived; verified |
| R5 | ES3/FP group + peer components unlabelled for solo study | individual-equivalent labels in assessment sections + case-study swap steps | survived; verified |
| R6 | FP-I silent on its topic-list inference; "(10 mins)" omitted | provenance callout naming the 2 editorial slugs; duration quoted verbatim; coverage note | survived; verified |
| R7 | FP-II lacked the official no-fixed-content quote; `presenting-findings` unanchored | callout quoting Handbook p42 verbatim; editorial slug named; coverage note | survived; verified |
| R8 | I-Explore hub stated a falsehood (Horizons+STEMM only) | sentence corrected in place + callout correction bullet quoting the CLCC ban list verbatim | **applied this pass** (salvaged diff, re-verified against research §6.3 first) |
| R9 | I-Explore credit-size conflict unrecorded on hub | callout bullet, both sources quoted, unmerged | **applied this pass** |
| R10 | I-Explore mark-counting conflict unrecorded on hub | callout bullet + sentence in assessment section, no side taken | **applied this pass** |
| R11–R12 | Audit "9 official topic slugs" claim; ambiguous "Official topics: 9" headers; superseded untagged-claim flag | blockquote correction notes under all four section headings; audit bodies preserved unedited | survived; verified |
| R13 | Stage-B change-log `docs/stage-b/fixes-scope-11.md` records the fix that *introduced* the false BPES claim, with no pointer to its refutation | SUPERSEDED blockquote under the B-y3h-8-003 heading; record body preserved unedited | **applied this pass** (new; smallest sufficient form for an honest trail) |

## 3. Files changed

**By this pass (7 August 2026, completion of G9):**

1. `content/year-3/i-explore.html` — one correction plus three additions (the salvaged diff,
   applied verbatim after claim-by-claim verification):
   - Correction (the only replaced wording anywhere in G9, because it was factually wrong): the
     overview clause "though BPES is itself Business School-taught, so an EFDS student … chooses
     from the Horizons and STEMM families" replaced with the sourced position (five named BPES
     modules barred, rest open, pointer to the provenance note).
   - Provenance-and-uncertainties callout after the "This page mirrors…" paragraph: BPES
     correction with the CLCC ban list quoted verbatim; credit-size conflict (both sources
     quoted, unmerged); mark-counting conflict (both sources quoted, no side taken); 2026-27
     selection mechanics with explicit cycle-year label; note that the outcomes and checklist
     are editorial (0 published LOs, 0 published topics).
   - Honest coverage note under the topic checklist (option-family rows at definition depth
     deliberately; final row sits on the two open conflicts).
   - One sentence in "How this module is assessed" pointing at the mark-counting conflict.
2. `docs/stage-b/fixes-scope-11.md` — SUPERSEDED note under B-y3h-8-003 (R13); body unedited.
3. `docs/repair/phase3-G9.md` — this record (new file).

**Verified as already in place from the first G9 attempt (no re-edit needed):**

4. `content/year-3/essential-skills-3.html` — provenance callout, honest coverage note,
   individual-equivalent assessment labels (R1–R5).
5. `content/year-3/final-project-questions-and-methods.html` — provenance callout, coverage
   note, "(10 mins)" quoted in the assessment section, individual equivalents, 48-hour
   self-review swap in the applied case study (R5–R6).
6. `content/year-3/final-project-report.html` — provenance callout with the verbatim Module
   Content sentence, coverage note, individual equivalents, case-study self-audit swap (R5, R7).
7. `docs/FULL_CURRICULUM_FIDELITY_AUDIT.md` — four blockquote correction notes (lines 721–733,
   756–763, 786–793, 871–883); audit bodies preserved unedited (R11–R12).
8. `docs/assumptions.md` — section "Year 3 core provenance corrections (7 August 2026)" with
   eight bullets and the supersession of the stale "Year 3 handbooks not retrieved" remark.
9. `data/uncertainties.js` — the six G9 entries (0-based indices 18–23; the file now holds 25
   entries, the 25th being G5-G6's later quant-elective entry). No existing entry edited.

**Files deliberately untouched:** `data/generated.js`, `data/assessments.js` (barred);
`tools/build.py` not run; `data/curriculum-research.json` (its four `officialProvenance` blocks
already record all of this from the 7 Aug provenance pass); `data/sources.js` (auto-generated
header; its I-Explore note is not wrong and sources.html renders the uncertainties entries);
all quiz JSON, ids, slugs, URLs, answer indices and choices/patterns lengths unchanged.

## 4. Verification (this pass, on the live files)

- **HTML:** all four hubs pass a full tag-balance parse (empty stack, zero mismatches) after the
  i-explore edit; each hub's `application/json` quiz block parses (5 questions each).
- **JS:** `data/uncertainties.js` array extracted and JSON-parsed — 25 entries; all six G9
  entries present and matched by content.
- **Wrong claim eliminated:** repo-wide grep shows "Horizons and STEMM" surviving only inside
  quoted correction/citation text: the hub callout's correction bullet, the audit correction
  note and its preserved (superseded) body, the stage-B change-log's preserved record under its
  new SUPERSEDED note, the research/provenance reports, the curriculum-research contradiction
  block, and the uncertainties entry.
- **Arithmetic recomputed by this pass:** decision-matrix totals 3.95 / 3.35 / 3.95 and
  reweighted 3.95 / 3.25 / 4.05; quiz numeric 0.5×4+0.3×2+0.2×5 = 3.6; BPES strand 6 AU + 6 SP
  = 12, 12 − 5 = 7 open — all confirmed. (The BUSI-hub arithmetic — fairness precisions, MDE,
  DiD, OLS slopes, £89,286 median, 0.52/7.2 — was independently recomputed by the fidelity
  audit, whose checks are quoted in §1; no numbers were altered by G9.)
- **Quotes checked against `docs/repair/research-core-y3.md`:** the five barred BPES modules
  (§6.3), "All I-Explore modules contribute 5 ECTS towards your degree" (§6.4), "will appear on
  your transcript, but will not be included in the calculation of your final degree result"
  (§6.5), "55% Group research proposal presentation (10 mins)" (§3.2), "This will depend on the
  project topic chosen by each group." (§4.2), the jurisdiction-free privacy LO (§5.2),
  selection window 6 May – 2 Jun 2026 and mechanics (§6.2), Year Three weight 57.50% (§6.5),
  Year 3 credit total 60-62.5 (§6.1) — all verbatim per the research report's quoted text.
- **No new arithmetic introduced** (no quiz questions or worked examples added — provenance
  job); no answer index touched, so no index-variation duty arises.
- **Year attribution:** handbook/spec facts labelled 2025-26; CLCC facts labelled 2026-27
  cycle; prospectus facts labelled by entry year (2026 entry vs 2027 entry).

## 5. Explicitly unresolved (honest labels applied, no side taken)

- **I-Explore credit size** — spec/handbook "5 or 7.5" ECTS vs CLCC flat 5 ECTS: open conflict
  on the hub, in assumptions.md and uncertainties.js; the badge follows the spec.
- **Whether the I-Explore mark enters the EFDS classification** — open conflict in the same
  three places, plus a warning sentence in the hub's assessment section.
- **ES3 content gaps a provenance job may not author** (sustainability half of the AI LO;
  data-integrity depth; organisational compliance) and **FP gaps** (FP-I presentation/planning
  depth; FP-II sourcing/theory-evidence/team depth): transparent labels in the hubs' honest
  coverage notes directing the learner to the Imperial course or the named reading — not
  silently tickable, not filled with filler.
- **Topics in Emerging Technologies (2027 entry)** — no code, description, credit or term
  published anywhere; labelled uncertain-cohort-dependent on the ES3 hub.
