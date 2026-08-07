# Evaluation report — scope: text-mining (Job G8 portion)

**Draft file:** `content/year-3/text-mining-in-economics-and-finance.html` (hub; draft 521 lines vs main 444; verified DRAFT == MAIN + DIFF via `patch`)
**Brief (verbatim):** "text-mining 6/3/1 of 10; text-mining's document-term-matrix slug has specific provenance notes — check the research report and honour them."
**Evidence base:** `docs/repair/research-y3-econ-b.md` §4 (BUSI60012) · `data/curriculum-research.json` → `curriculum.years[2].modules[14].officialProvenance` · `docs/coverage-overrides.json` · `docs/id-baseline.json` · `data/assessments.js` · `data/mistake-patterns.js`

**Verdict: LAND_WITH_FIXES** (3 substantive fixes, 1 minor; all localised, nothing structural).

---

## 0. What the draft adds

- A provenance paragraph for the topic checklist (the brief's named requirement).
- Three new hub sections: Core lesson D (word embeddings), E (unsupervised/k-means/topic models), F (applied literature, EPU index, critical-reading checklist) — targeting exactly the 3 partially-taught + 1 uncovered topics recorded in `docs/coverage-overrides.json` (which shows precisely the brief's 6/3/1 split: 6 substantively_taught, 3 partially_taught — word-embeddings, unsupervised-topic-methods, critical-reading-text-mining — 1 uncovered — policy-regulatory-judicial-text).
- 3 new formula-table rows, 3 new quiz questions (Q6 MC, Q7 numeric, Q8 MC).
- A corrected assessment paragraph (bare "70% Examination", removing the unsourced "written").
- No new lesson files, no lessons.js change, no new links, no new ids.

## 1. Completeness — PASS

- File ends properly (`</body></html>`, complete final section).
- Custom `html.parser` stack check: **zero tag-balance errors**, zero unclosed tags at EOF (draft and main both clean).
- The single `<script type="application/json">` quiz block **parses**; 8 questions (5 pre-existing + 3 new).
- No lesson added ⇒ three-way (file / lessons.js / roster) consistency not applicable; confirmed no `data/parts/module-y3-text-mining*` diff exists in the snapshot.
- **Phantom-content check (known failure mode):** the draft claims "The problem set's question 2 assesses embedding similarity with different vectors" (Lesson D), "question 5 assesses topic-model reading with different numbers" (Lesson E), and "the problem set's question 5(c)" (Lesson F). Verified against `data/assessments.js` `ps-y3-text-mining-in-economics-and-finance`: Q2 is "Embeddings and semantic similarity" with vectors (2,1,0)/(3,2,0)/(0,1,2) — different from the lesson's; Q5 is "Topic models and critical reading" with θ=(0.7,0.3), 0.08/0.01 — different numbers; Q5(c) is a structured three-concern critique of a described study. **All three claims TRUE — no phantom content.**
- "Core lessons D and E, added in the August 2026 repair batch" — D and E do exist in this draft. TRUE.
- `p.muted` class exists in `css/main.css`. House label "Authored in the August 2026 repair batch (G8); pending independent verification." present on **all three** new sections and matches the landed convention (cf. G1 pages: "authored in the August 2026 repair batch (G1); pending independent verification").

## 2. Curriculum mapping — PASS with 2 quote defects

The checklist provenance paragraph (the brief's named requirement) was checked phrase-by-phrase against research-y3-econ-b.md §4 and officialProvenance:

| Draft claim | Research doc | Match |
|---|---|---|
| five bullets, preamble "Topics covered in this module will include:", expressly non-exhaustive | §4.2 verbatim | EXACT |
| "counting individual words in documents" | §4.2 verbatim | EXACT |
| "embedding vectors that retain information on semantic relations among words" | §4.2 verbatim | EXACT |
| "strengths and weaknesses of different modelling approaches" | §4.2 verbatim | EXACT |
| "document-term matrices" and "topic-style modelling" labelled platform's, not Imperial's; official wording quoted for each | §4.2 / findings item 3 | EXACT — **the DTM-slug provenance note is honoured in full** |
| central-bank + policy/regulatory/judicial rows sourced to the Description, not Module Content; "policy makers' speeches, regulatory and judiciary decisions, and product marketing" | §4.2 verbatim | EXACT |
| title split *inside* the handbook: structure table "in" vs contents/skills/staff/planner/outline "for"; page follows structure table | §4.3.2 | EXACT (all 5 "for" locations correct) |
| no prerequisites published; build-on sentence names no module; predecessors editorial | §4.2 | EXACT |
| "70% Examination" bare; "written" would be platform's assumption | §4.3.1 verbatim | EXACT |
| "ten rows below are this platform's decomposition" | §4.3.3 | EXACT (10 rows counted) |
| pp34–35, recorded 7 August 2026, Handbook 2025-26 v2 | header/§4 | EXACT |

Lesson provenance labels:
- Lesson D: quotes "embedding vectors that retain information on semantic relations among words" — EXACT; "endpoint of Imperial's second published content bullet" — correct.
- **Lesson E — DEFECT.** Presents as verbatim: *"how to use machine learning tools, both supervised and unsupervised, to analyse text"*. This phrase appears **nowhere** in the research doc. The doc's verbatim fragments for bullet 4 are only *"both supervised and unsupervised"* and *"strengths and weaknesses of different modelling approaches"*. Unverifiable claimed-verbatim quote → must be reworded (fix 2).
- **Lesson F — DEFECT.** Presents as verbatim: *"the published literature in economics and finance"*. Not quoted in the research doc; the doc records bullet 5 only in paraphrase ("published literature and policy reports using text mining"). Unverifiable claimed-verbatim quote → must be reworded (fix 3). Lesson F's other quote, *"…as well as in consultancy and international organisations' reports"* (LO6 second clause), is an EXACT match, and its attribution to LO6 is correct.
- Coverage is not overstated: "The ten rows below are this platform's decomposition"; enrichment/editorial phrasings labelled as the platform's; new sections carry repair-batch + pending-verification labels.

## 3. Correctness — 42 numeric claims recomputed, 1 wrong, 1 marginal

All recomputed from first principles with python3 (scripts in scratchpad).

**Lesson D (embeddings):** count vectors raise (2,0,2,0), tighten (1,0,0,0), cut (0,1,2,1), ease (0,1,0,1) — all ✓ from the six sentences. Raw cosines 0.7071 / 0.5774 / 0.5774 ✓ (fraction forms ✓). df: rates 4, inflation 3, growth 2, slack 2 ✓; IDFs ln(6/4)=0.4055, ln2=0.6931, ln3=1.0986 ✓. Weighted cosines 0.8632 / 0.8865 / 0.2336 ✓ (all three, 4 d.p. exact). Analogy: x=(0,4) ✓; cos(x,ease)=1.000 ✓; cos(x,hold)=0.7071 ✓; ease is nearest among all five vectors (cut scores 0.9701 < 1.000) ✓. Practice D1: cos(tighten,cut)=0 ✓, dot-product decomposition ✓.
**WRONG:** "the tighten→loosen direction \((-3,3)\) is the same for both word pairs" — raise→cut = (−3,3) but tighten→ease = (−3,2). Not the same vector, not even parallel (cosine between offsets 0.9806). The analogy still resolves to ease because x=(0,4) is exactly collinear with ease=(0,3); the *offsets* differ. Fix 1.

**Lesson E (k-means):** d2→c1 0.2828 ✓, d2→c2 2.1213 ✓, d4→c1 2.1213 ✓, d4→c2 0.2828 ✓; centroids (1.9,0.3), (0.4,1.8) ✓; own-centroid distances all 0.1414 ✓. **MARGINAL:** "at least 1.98 from the other" — true minimum is 1.4√2 = 1.9799 (< 1.98 by 0.0001). Fix 4 (minor). Practice: 2.4042 / 2.1213 / 2.1213 / 1.8385 ✓, clusters {d1},{d2,d3,d4} ✓; "recovers on later iterations" verified by running k-means to convergence (iter 1 → {d1,d2},{d3,d4}, converged at the same optimum as the lesson) ✓.

**Lesson F (EPU):** rates 0.0120/0.0150/0.0150 ✓, mean 0.0140 ✓, index 85.7 / 107.1 / 107.1 ✓. Formula-table EPU row consistent ✓. "Raw counts would rank month 3 lowest" (9 < 12 < 18) ✓.

**Quiz explains:** Q6 explain numbers (0.5774, 0.2336 vs 0.8865) ✓; Q7 (85.7, tolerance 0.2 sensible) ✓. Provenance counts: "five bullets" ✓, "ten rows" ✓.

**Runnable code:** the draft adds no new runnable/pyrunner blocks (Lessons A–C blocks unchanged from main; spot-reran the Lesson A and case-study scripts — outputs match their `expected-output` blocks exactly).

**Literature claims (qualitative):** Tetlock/WSJ column with general-purpose list, Loughran–McDonald finance dictionary for 10-Ks, Baker–Bloom–Davis EPU construction, all described qualitatively and accurately; "no findings are invented" holds — no numeric findings are attributed to any paper.

## 4. Blind quiz solves — 3/3 agreement

Protocol caveat: the full diff (including keys) was read for the completeness check before the stem-only extraction script was run; solves below were nonetheless derived independently from the stems.
- Q6 (MC, embedding conflation): solved [3] (ubiquitous "rates" context; IDF/PMI down-weighting) — stored answer 3. **AGREE.**
- Q7 (numeric, EPU): 12/1000=0.0120, 18/1200=0.0150, 9/600=0.0150; mean 0.0140; 0.0120/0.0140×100 = 85.71 → 85.7 — stored 85.7 ± 0.2. **AGREE.**
- Q8 (MC, topic-model first requirement): solved [0] (validation by reading + external check) — stored answer 0. **AGREE.**

Mechanics: patterns arrays length == choices length (4/4) on both new MCs; `null` sits at the answer index; answer indices in range; MC answer positions across the full quiz are 1,1,2,3,0 — varied, new ones (3, 0) improve the spread. All pattern slugs (`conditions-ignored`, `notation-misread`, `units-scaling`) exist in `data/mistake-patterns.js`.

Nit (no fix required): Q7's stem "normalised so the mean rate is 100" is compressed — strictly the *index* mean is 100 (mean rate is 0.0140); solvable as written, and the lesson text says it correctly ("normalised so the sample mean is 100").

## 5. Links + IDs — PASS

- Added lines contain **zero** new hrefs (grep over `+` lines). All references to problem set/quiz are prose, verified to exist (§1).
- No new lesson/quiz/topic ids. The quiz keeps its existing id `y3-text-mining-in-economics-and-finance-quiz` (present in `docs/id-baseline.json` → no collision question arises). Checklist `data-topic` keys unchanged.
- No dependency on any other draft in the recovery set.

## 6. Brief conformance

**Delivered:**
- The 6/3/1-of-10 gap map is addressed head-on: Lesson D → `word-embeddings` (partial→taught), Lesson E → `unsupervised-topic-methods` (partial→taught), Lesson F → `critical-reading-text-mining` (partial→taught) and `policy-regulatory-judicial-text` (uncovered→at least partial).
- The DTM-slug provenance instruction is honoured exactly as the research report specifies: the checklist provenance paragraph names "document-term matrices" (and "topic-style modelling") as platform phrasings, quotes Imperial's actual wording for each, gives Imperial's 5-bullet count with the non-exhaustive preamble, attributes the two Description-sourced rows, discloses the in/for title split as an internal handbook conflict, and marks the prerequisites editorial.
- Bonus conformance to research §4.3.1: hub's "70% written examination" corrected to bare "70% Examination" with an explicit honesty note.

**Undone / left for other work:**
1. `docs/coverage-overrides.json` is NOT updated by the draft — after landing, its text-mining entries (still 6/3/1 with notes like "no worked example, no analogy arithmetic") are stale. Proposed replacement entries are in the structured output.
2. `data/curriculum-research.json` `assessment` field still reads "30% individual project (coursework); 70% written examination" — the data-side counterpart of the hub fix (likely another scope's file; flagged, not a defect of this draft).
3. Lessons D–F have no runnable code block (A–C each have one; official LO4 is code-focused) and no `box connect` "Connection:" divs mapping lesson→checklist topics as A–C carry. Consistency/enrichment gaps, not blockers.
4. Register updates the research doc recommends (restating assumptions.md item 6 as an internal-handbook split; recording the 2026-entry prospectus omission) are not in this file set.
5. Quiz title "Confidence check: representations, dictionaries and classifiers" now understates scope (also embeddings/EPU/topic models). Cosmetic.

## 7. Fixes required (exact)

1. **Lesson D, Step 4 (draft line 294) — wrong claim.**
   OLD: `the tighten→loosen direction \((-3,3)\) is the same for both word pairs, and that shared direction is what "retaining semantic relations" means concretely`
   NEW: `the raise→cut offset \((-3,3)\) carried over to tighten lands at \((0,4)\), exactly along ease's direction (tighten→ease is \((-3,2)\), nearly the same offset), and that shared direction is what "retaining semantic relations" means concretely`
2. **Lesson E provenance (draft line 308) — unverifiable claimed-verbatim quote.**
   OLD: `the unsupervised half of Imperial's fourth published content bullet, verbatim: <em>"how to use machine learning tools, both supervised and unsupervised, to analyse text"</em> with their <em>"strengths and weaknesses"</em>`
   NEW: `the unsupervised half of Imperial's fourth published content bullet — machine learning for text, <em>"both supervised and unsupervised"</em> (verbatim), with the <em>"strengths and weaknesses of different modelling approaches"</em>`
3. **Lesson F provenance (draft line 328) — unverifiable claimed-verbatim quote.**
   OLD: `and <em>"the published literature in economics and finance"</em> and policy reports that use it`
   NEW: `and the published literature and policy reports that use it`
4. **Lesson E, re-assign step (draft line 316) — minor overstatement.**
   OLD: `and at least 1.98 from the other`
   NEW: `and about 1.98 from the other`

## 8. Verdict

**LAND_WITH_FIXES.** The draft is honest, tightly sourced where the brief demanded it (the DTM-slug provenance is exemplary), arithmetically clean in 41/42 checked claims, with all three new quiz keys independently confirmed and all cross-references to the problem set real. The three substantive defects are one wrong vector claim and two quotes presented as verbatim that the research report cannot support — precisely the class of error the house rules exist to catch, and each has a one-line fix.
