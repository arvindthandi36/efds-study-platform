# Deep official-source pass — Year 3 economics/finance electives (group B)

**Scope:** BUSI60020 Economics and Finance of Climate Change · BUSI60047 Behavioural and
Experimental Insights · BUSI60054 Big Data for Economic Growth and Development · BUSI60012 Text
Mining in Economics and Finance · BUSI60052 Mergers, Acquisitions and Private Equity
**Researched:** 7 August 2026 · **Sources:** official Imperial College London / Imperial Business
School pages and PDFs only. No student forums, no third-party sites.
**Baseline compared against:** `data/curriculum-research.json` (research pass of 2 August 2026),
`data/sources.js`, `docs/assumptions.md`, `data/uncertainties.js`.
**Method:** reused the retrieval route recorded in `docs/repair/research-y3-quant.md` (Box-hosted
handbook via `box_download_shared_file`; browser User-Agent for imperial.ac.uk PDFs).

---

## 1. Fetch log — every URL attempted this pass, with status

| # | URL | Status |
|---|-----|--------|
| 1 | `https://imperialcollegelondon.app.box.com/index.php?rm=box_download_shared_file&shared_name=u5h9l58dirp05v8fqfcq10x98ssccym3&file_id=f_2030673282674` | **fetched-ok** — `BSc Economics Finance and Data Science Y3 handbook 2025-26 v2.pdf`, 55 pp, 1,219,605 bytes, MD5 `58308eeb17ab59629af651fdc303f22c` — **byte-identical to the copy analysed 6 Aug 2026** (same MD5) |
| 2 | `https://www.imperial.ac.uk/media/imperial-college/study/programme-specifications/icbs/25x2f26/L1N3-BSc-Economics-Finance-and-Data-Science-2025-26.pdf` (browser UA) | **fetched-ok** — 11 pp, 266,459 bytes, MD5 `83e773771f80a859fa6087923ce8e276` — identical to the 6 Aug copy |
| 3 | `https://www.imperial.ac.uk/business-school/programmes/programme-information/` | **fetched-ok** (HTTP 200, 167,882 B) — EFDS "Programme Handbook Year 3" still links `box.com/s/u5h9l58dirp05v8fqfcq10x98ssccym3`, i.e. the 2025-26 handbook remains the current public version on 7 Aug 2026 |
| 4 | `https://www.imperial.ac.uk/study/courses/undergraduate/2026/economics-finance-data-science/` | **fetched-ok** (HTTP 200, 165,361 B) — **2026 entry** prospectus |
| 5 | `https://www.imperial.ac.uk/study/courses/undergraduate/economics-finance-data-science/` | **fetched-ok** (HTTP 200, 169,218 B) — serves **2027 entry** |
| 6 | `https://www.imperial.ac.uk/computing/current-students/courses/busi60012/` | **404** |
| 7 | `…/courses/busi60020/` | **404** |
| 8 | `…/courses/busi60047/` | **404** |
| 9 | `…/courses/busi60052/` | **404** |
| 10 | `…/courses/busi60054/` | **404** |
| 11 | `…/programme-specifications/icbs/26x2f27/L1N3-BSc-Economics-Finance-and-Data-Science-2026-27.pdf` | **404** — the 2026-27 spec is still unpublished on 7 Aug 2026 |

**Negative result, stated plainly:** as for the quant electives, there is **no public Imperial module
catalogue or descriptor page** for any of these five codes (fetches 6–10). The **only** official
source of per-module description / outcomes / topics / assessment is the **Year 3 Programme
Handbook 2025-26 (v2)**. The prospectus pages publish the module title and nothing else.

## 2. Year attribution

Identical to `research-y3-quant.md` §2 and re-verified: handbook facts below are **2025-26
teaching-year** facts (cohort that entered 2023-24); spec facts are **2025-26-entry-cohort** facts;
prospectus facts are tagged 2026 entry / 2027 entry. The 2026-27 spec and handbooks remain
unpublished (fetches 3 and 11).

## 3. Prospectus elective lists (2026 entry and 2027 entry) — what they say about these five

Both prospectus pages publish an identical 12-item elective list (bare titles, no codes/terms/
descriptions), introduced by a plain "Electives" heading:

- **Present on both lists:** Behavioural and Experimental Insights · Big Data for Economic Growth
  and Development · Economics and Finance of Climate Change · Mergers, Acquisitions and Private
  Equity — continuity evidence across 2026 and 2027 intakes for four of our five.
- **Absent from both lists: Text Mining.** Independently re-confirmed this pass (7 Aug 2026).
  `docs/assumptions.md` (item 11) records the omission **only for 2027 entry**; the **2026-entry
  omission is not recorded anywhere in the saved registers** and should be added. For the 2025-26
  teaching year the module is fully documented and timetabled in the handbook; the absence bears on
  **future cohorts**, not on the saved 2025-26 record.
- 2027 entry also lists compulsory "Topics in Emerging Technologies" in place of Essential Skills 3
  (already recorded in `assumptions.md` item 11; unchanged).

---

## 4. BUSI60012 — Text Mining in/for Economics and Finance (handbook pp34-35)

### 4.1 Confirmed exactly as saved
- Spec p9 + handbook p18 row: `BUSI60012  Text Mining in Economics and Finance  Elective  AU  7.5` —
  code, elective, **Autumn**, **7.5 ECTS** confirmed. Planner (p19): Autumn teaching 29 Sep – 12 Dec
  2025, exam week commencing 5 Jan 2026.
- **Learning outcomes: 6 published, 6 recorded — every saved outcome corresponds to an official
  bullet.** Official verbs: *Appraise · Choose · Recommend and evaluate · Generate · Formulate ·
  Critically appraise*. No saved outcome lacks an official counterpart.
- Assessment split 30/70 matches (p35: `30% Individual project` / `70% Examination`).

### 4.2 Official text the saved record paraphrases or omits
- **Module Leader: Julio Amador Diaz Lopez** (`j.amador@imperial.ac.uk`); **Tutorial Lead: Alina
  Serban** (`alina-.serban18@imperial.ac.uk`, as printed) — pp14, 34. Not in the saved record.
- Official LO4 verbatim: *"Generate modern, open-source programming languages to analyse actual
  data."* [sic] — the saved *"Write open-source code to analyse real text data"* is a cleaned-up
  reading of a garbled official sentence; "text" is not in official LO4. Defensible, but it is the
  platform's repair of Imperial's wording.
- Official LO6 has a second clause the saved LO drops: *"…as well as in consultancy and
  international organisations' reports."*
- **Published Module Content: 5 bullets** (saved topics: 10), preambled *"Topics covered in this
  module will include:"* — **explicitly non-exhaustive** ("will include"). The five bullets:
  business/policy applications · representing text as data (word counts → *"embedding vectors that
  retain information on semantic relations among words"*) · dictionary methods for content measures ·
  supervised and unsupervised ML for text with *"strengths and weaknesses of different modelling
  approaches"* · published literature and policy reports using text mining.
- Saved topics `central-bank-communication` and `policy-regulatory-judicial-text` are official but
  come from the **Module Description** (central banks' communications; *"policy makers' speeches,
  regulatory and judiciary decisions, and product marketing"*), not the Module Content list.
- **Word-level additions with no official anchor:** "document-term matrices"
  (`word-counts-document-term-matrices` — official says only *"counting individual words in
  documents"*) and "topic-style modelling" (`unsupervised-topic-methods` — official says only
  *"both supervised and unsupervised"*). Neither phrase appears anywhere in the handbook or spec.
  No saved slug is entirely unanchored.
- Official build-on statement: *"building on techniques developed in Year 1 and 2 of the degree"* —
  generic; **no module named**. The saved `prereqs` (`y2-machine-learning`,
  `y1-data-structures-and-algorithms`) remain **editorial** (contrast BUSI60011, where Imperial
  names the modules).
- Skills mapping (p9, star positions verified): **Communication · Problem-solving and research ·
  Data analysis · Digital literacy · Professional skills incl. SDG**; not starred *Working
  effectively with others*.
- **Not published:** exam duration, "written" or otherwise; software (LO4's "open-source programming
  languages" names none); reading list; contact hours.

### 4.3 Discrepancies against the saved record
1. **"70% written examination" is over-specified.** Handbook: bare *"70% Examination"*. The same
   handbook proves Imperial writes *"50% 2 hour written examination"* (BUSI60049, p50) when it means
   to — so both "written" and any duration are unsourced additions here. Applies identically to
   BUSI60047, BUSI60052 and BUSI60020 below.
2. **Title split is *inside* the handbook, not just spec-vs-handbook.** `assumptions.md` item 6 says
   the spec uses "in" while "the handbook uses 'for'". In fact the handbook's own structure table
   (p18) prints **"in"**, while its contents (p3), skills table (p9), staff table (p14), year
   planner (p19) and outline header (p34) print **"for"**. The saved title ("in") follows the
   structure tables; the assumption note should be restated as an internal handbook conflict.
3. Topic count: **5 published vs 10 saved** — the saved list is a platform decomposition (legitimate,
   but any "N of M official topics" arithmetic must use 5, hedged, as Imperial's count).

---

## 5. BUSI60047 — Behavioural and Experimental Insights (handbook p36)

### 5.1 Confirmed exactly as saved
- Spec p9 + handbook p18: `BUSI60047  Behavioural and Experimental Insights  Elective  AU  7.5`.
  Term Autumn is consistent across **all** handbook locations (pp9, 14, 18, 19, 30).
- **Learning outcomes: 4 published, 4 recorded, all correspond** (official: *Explain behavioural
  economics theory and its relevance in decision making · Design experiments to test the predictions
  of such theory · Interpret and discuss empirical evidence on behavioural insights in economics and
  finance · Apply behavioural insights to a variety of real-world situations*).
- Assessment 30/70 matches (`30% Individual project` / `70% Examination`).

### 5.2 Official text the saved record paraphrases or omits
- **Module Leader: Zeynep Gurguc** (`z.gurguc@imperial.ac.uk`); **Tutorial Lead: Enya Turrini**
  (`e.turrini@imperial.ac.uk`) — pp14, 36. Not in the saved record.
- **Published Module Content is a prose sentence, not a bullet list**, and it simply repeats the
  description: *"Topics will include: behavioural decision theory, prospect theory, mental
  accounting, time inconsistency and self-control, reciprocity and social preferences. Each topic
  combines theory with the design of experiments aimed at testing them empirically, as well as
  applications to relevant questions in economics and finance."* — **6 named topics** plus the
  experiments/applications method clauses. Saved topics: 10.
- Official description opener: *"This module provides the rudiments of behavioural and experimental
  economics."* — "rudiments" (introductory framing) is not carried in the saved description.
- Skills mapping (p9): **Communication · Problem-solving and research · Digital literacy ·
  Professional skills incl. SDG**; **not** starred for *Working effectively with others* **nor for
  *Data analysis*** — one of the few Year 3 electives with no Data-analysis star. The saved
  `subjects` tag `statistics`; the skills table is an official counter-signal worth noting.
- **Not published:** exam duration, software, reading, prerequisites (no build-on statement at all —
  the saved `prereqs` are pure editorial), contact hours.

### 5.3 Discrepancies against the saved record
1. **Saved slug `loss-aversion-reference-dependence` appears in NO official text.** Neither "loss
   aversion" nor "reference dependence" occurs anywhere in the handbook or spec (grep-verified).
   Standard components of prospect theory, so a defensible derivation — but it must be labelled
   platform-derived, not published.
2. **"present bias" is not Imperial's term.** Saved description: *"prospect theory, mental
   accounting, present bias and self-control…"*. Official: *"time inconsistency and self-control"*.
   The saved `topics[]` entry gets it right (`time-inconsistency-self-control`); the description
   substitutes a term Imperial never uses.
3. Saved topic `interpreting-experimental-evidence` is anchored in **LO3**, not the Module Content;
   `experimental-design` and `applications-economics-finance` are anchored in the content's method
   clauses. All official, attribution differs.
4. "70% **written** examination" — same over-specification as §4.3.1.
5. Topic count: **6 published (prose) vs 10 saved.**

---

## 6. BUSI60054 — Big Data for Economic Growth and Development (handbook pp39-40)

### 6.1 Confirmed exactly as saved
- Spec p9 + handbook p18 structure rows: `BUSI60054  Big Data for Economic Growth and Development
  Elective  SP  7.5`.
- **Learning outcomes: 5 published, 5 recorded, all correspond** (official: *Analyse and evaluate
  leading theories… · Select and apply the appropriate methods for using big data… · Critically
  assess both overview and original research papers at the frontier… · Design your own research,
  including empirical strategy and academic writing · Evaluate and interpret geospatial data*).
- **Assessment matches verbatim including the absence of an exam** (p40): `30% Individual problem
  set` / `70% Individual final paper (Coursework)`. The saved record correctly carries no
  examination — and correctly does **not** append "written examination" here.

### 6.2 The term conflict — confirmed, and larger than recorded
`assumptions.md` item 8 / `uncertainties.js` record: structure tables say Spring (used by the saved
record), *"but the handbook's 2025-26 year planner and module outlines place delivery in Autumn."*
**Confirmed — and the Autumn evidence is broader than the note says.** Four handbook locations put
BUSI60054 in Autumn for teaching year 2025-26:
1. Year planner p19 — listed under Autumn electives (29 Sep – 12 Dec 2025 block);
2. "Autumn module outlines" section list, p30;
3. Year 3 Teaching Staff table p14 — under "Autumn Modules";
4. Skills Mapping p9 — under "Autumn term".

Against that, the handbook structure table (p18) and spec structure table (p9) both print SP. The
uncertainty note should be updated to count all four Autumn placements; the operational (Autumn)
reading is the majority evidence for the 2025-26 teaching year. Note the module is 100% coursework,
so no exam-week placement exists to break the tie.

### 6.3 Official text the saved record paraphrases or omits
- **Module Leader: Sam Asher** (`sam.asher@imperial.ac.uk`); **Tutorial Lead: Christoph Goessmann**
  (`c.goessmann@imperial.ac.uk`) — pp14, 39. Not in the saved record.
- **Published Module Content: 6 bullets** (saved: 12), preambled *"Topics will include:"* —
  non-exhaustive. Verbatim: *"Growth models: Solow, O-Ring, etc."* (note Imperial's own "etc.") ·
  *"Structural transformation and urbanisation"* · *"Geospatial data and econometrics"* · *"Culture
  and development"* · *"Natural resources"* · *"Partial vs general equilibrium"*.
- Saved topics `infrastructure-and-development`, `migration`, `firm-productivity` and the
  "corruption" half of `corruption-measurement` are official but come from the **Module
  Description** (*"infrastructure, migration, urbanization, firm productivity, natural resources,
  and corruption"*), not the content bullets.
- The lecture/tutorial split is published (p39, verbatim): *"While not a strict division, lectures
  will generally focus more on economic concepts, econometric methods, and understanding the
  literature, while tutorials will focus more on data science concepts for using big new data
  sources."* The saved description carries the gist accurately.
- Skills mapping (p9): **Communication · Problem-solving and research · Data analysis · Digital
  literacy · Professional skills incl. SDG**; not *Working effectively with others* (consistent with
  fully individual assessment).
- **Not published:** software, reading, prerequisites (no build-on statement; saved `prereqs`
  editorial), contact hours.

### 6.4 Discrepancies against the saved record
1. **"satellite" appears in NO official text** (grep-verified across handbook and spec). The saved
   description leads with *"satellite imagery, geospatial records and text"* and the saved topic
   `text-and-satellite-data` is titled "Text and satellite data as economic evidence"; Imperial says
   *"geospatial, text, and other data sources"*. Satellite imagery is a plausible instantiation of
   geospatial data, but it is the platform's word, not Imperial's.
2. `corruption-measurement` — "corruption" is official (description); "measurement" is an addition.
3. Term: the saved `Spring` follows the structure-table authority rule but sits against four
   handbook placements saying Autumn (§6.2). Keep the assumption, but strengthen the recorded
   uncertainty.
4. Topic count: **6 published vs 12 saved** (three of the extra six drawn from the description, see
   §6.3; `partial-vs-general-equilibrium` etc. map cleanly).

---

## 7. BUSI60052 — Mergers, Acquisitions and Private Equity (handbook p38)

### 7.1 Confirmed exactly as saved
- Spec p9 + handbook p18: `BUSI60052  Mergers, Acquisitions and Private Equity  Elective  AU  7.5`.
  Autumn consistent across all handbook locations (pp9, 14, 18, 19, 30).
- **Learning outcomes: 4 published, 4 recorded, all correspond** (official: *Appraise mergers and
  acquisition deals · Evaluate the viability of reasons for undertaking M&A deals as well as the
  benefits and disadvantages of such deals to different concerned parties · Synthesise an
  understanding of how Private Equity functions as an asset class · Compare private equity returns
  with other asset classes*).
- Assessment 30/70 matches (`30% Group project` / `70% Examination`) — the only one of the five with
  a **group** project, and the saved record has it right.

### 7.2 Official text the saved record paraphrases or omits
- **Module Leader: Gilles Chemla** (`g.chemla@imperial.ac.uk`); **Tutorial Lead: Yangshen Yang**
  (`y.yang08@imperial.ac.uk`) — pp14, 38. Not in the saved record.
- **The entire published Module Description is one sentence** (p38): *"This module introduces the
  fundamental tools for valuing mergers, acquisitions and private equity deals."* The saved
  description is a merge of description + LOs + content bullets — accurate in substance, but it is
  platform prose carried as though published (same pattern flagged for BUSI60050 in the quant pass).
- **Published Module Content: 5 bullets** (saved: 10), preambled *"Topics will include:"* —
  non-exhaustive. Verbatim: *"The role of mergers and acquisitions"* · *"Valuation principles for
  mergers and acquisitions"* · *"Private Equity and Venture Capital in the Economy, Venture Capital
  and ESG"* · *"Start-up valuation and selecting private equity investments"* · *"How and when to
  exit a private equity deal"*.
- Saved topics `winners-and-losers-in-ma` and `pe-returns-benchmarking` are anchored in **LO2 and
  LO4** respectively, not the content list; `deal-rationales…` is anchored in LO2. Official,
  attribution differs.
- Skills mapping (p9): **Communication · Working effectively with others · Problem-solving and
  research · Digital literacy · Professional skills incl. SDG**; **not** starred for *Data
  analysis*. The WWO star — which the other four modules here lack — is consistent with the 30%
  group project. The missing Data-analysis star is worth remembering when writing hub prose.
- **Not published:** exam duration, software, reading, prerequisites (saved `prereqs` editorial),
  contact hours.

### 7.3 Discrepancies against the saved record
1. **"synergies" appears in NO official text** (grep-verified). The saved slug
   `deal-rationales-and-synergies` is half-anchored: "reasons for undertaking M&A deals" is LO2;
   "synergies" is the platform's word.
2. **Saved LO1 adds an unpublished qualifier.** Saved: *"Appraise merger and acquisition deals
   **using appropriate valuation methods**"*; official LO1 is just *"Appraise mergers and
   acquisition deals"*. The addition is plausible (valuation is in the description) but it is not in
   the official outcome.
3. Saved description's *"Private-equity returns are benchmarked against other asset classes
   **throughout**"* — "throughout" is unsupported; official support is a single LO (LO4).
4. "70% **written** examination" — same over-specification as §4.3.1. Also the handbook does not tag
   the group project "(Coursework)" for this module; the saved "(coursework)" tag is an inference.
5. Topic count: **5 published vs 10 saved.**

---

## 8. BUSI60020 — Economics and Finance of Climate Change (handbook p47)

### 8.1 Confirmed exactly as saved — the cleanest record of the five
- Spec p9 + handbook p18: `BUSI60020  Economics and Finance of Climate Change  Elective  SP  7.5`.
  Spring consistent everywhere (pp9, 15, 18, 19, 41). Spring teaching 12 Jan – 20 Mar 2026;
  exams from week commencing 27 Apr 2026 (p19).
- **Learning outcomes: 5 published, 5 recorded, all correspond** (official: *Examine, using
  economics and finance concepts and tools, the impact of climate change · Document and analyse the
  implication of climate change on businesses and the economy · Evaluate, using economics and
  finance analytical methods, the potential impact of transition mitigation and physical climate
  risks · Estimate the potential of; need for; and impact of adaptation · Critique the efficacy of
  climate policy tools*).
- Assessment matches including the Coursework tag (p47): `30% Individual report (Coursework)` /
  `70% Examination` — of the five, only this module's coursework line carries an official
  "(Coursework)" tag, and the saved record mirrors it.
- **All 12 saved topics are anchored in the 9 published content bullets** — the saved list is a
  clean split of Imperial's compound bullets (e.g. official *"The Economics of Emissions Mitigation
  and Carbon Capture (incl. natural)"* → saved `economics-of-mitigation` + `carbon-capture`;
  *"Quantifying transition and physical risks."* → two saved topics). **No unsupported slugs.**

### 8.2 Official text the saved record paraphrases or omits
- **Module Leader: Enrico Biffis** (`e.biffis@imperial.ac.uk`); **Tutorial Lead: tbc** — pp15, 47.
- **This is the only module of the five whose Module Content has no hedging preamble** — the nine
  bullets follow the "Module Content" heading directly, with no "Topics will include" line. Imperial
  makes no explicit completeness claim either; but among the five, this list is the only one not
  marked provisional.
- Official build-on statement the saved record omits: *"The course builds on earlier discussions of
  climate change in Year 1 and Year 2 of the degree."* Generic — no module named — so the saved
  `prereqs` (`y2-microeconomics-2`, `y2-corporate-finance-and-capital-markets`) remain
  **editorial**, but the build-on sentence itself is official and worth carrying.
- Official audience triple: *"governments, corporations, and households"* — saved says "governments,
  firms and households" (trivial paraphrase).
- The nine official content bullets verbatim: *Economic Growth, Technology and Greenhouse Gas
  Emissions · The Economics of Emissions Mitigation and Carbon Capture (incl. natural) · Climate
  policy and international trade · Carbon accounting and emissions trading · Uncertainty analysis
  and Integrated Assessment models · Introduction to climate finance · Quantifying transition and
  physical risks. · Green finance instruments. · Climate sensitive valuation*.
- Skills mapping (p9): **Communication · Problem-solving and research · Data analysis · Digital
  literacy · Professional skills incl. SDG**; not *Working effectively with others*.
- **Not published:** exam duration, software, reading, contact hours.

### 8.3 Discrepancies against the saved record
1. "70% **written** examination" — same over-specification as §4.3.1. This is the only discrepancy
   of substance; everything else checks out.
2. Minor: official LO3's phrase is *"transition mitigation and physical climate risks"* (no hyphen);
   the saved *"transition-mitigation"* hyphenation is one reading of an ambiguous official phrase.
   The module description's own phrasing (*"the impact of transition and physical climate risks"*)
   suggests "transition [risks], mitigation…" was probably intended as "transition" + "physical" —
   flag as ambiguous rather than resolve.

---

## 9. Findings that would change a fidelity judgement (most consequential first)

1. **BUSI60054 term:** saved "Spring" rests on the two structure tables; **four** handbook locations
   (planner p19, Autumn outlines p30, staff table p14, skills mapping p9) put 2025-26 delivery in
   **Autumn**. Already a recorded assumption, but the recorded note undercounts the Autumn evidence
   (says "year planner and module outlines" only). Any study-planning feature keyed to term should
   treat Autumn as the operational answer for 2025-26.
2. **"70% written examination" is an unsourced addition on all four exam-bearing modules**
   (BUSI60012, BUSI60047, BUSI60052, BUSI60020). The handbook says bare "Examination", and
   demonstrates elsewhere (BUSI60049: *"50% 2 hour written examination"*) that mode and duration are
   stated when intended. No exam duration is published for any of the five.
3. **Unsupported content words, grep-verified absent from all official text:** "loss aversion" /
   "reference dependence" (BUSI60047 — the only wholly unanchored slug in this group), "satellite"
   (BUSI60054), "synergies" (BUSI60052), "present bias" (BUSI60047 description), "document-term
   matrices" and "topic-style modelling" (BUSI60012), "measurement" in `corruption-measurement`
   (BUSI60054), "using appropriate valuation methods" in saved LO1 (BUSI60052).
4. **Topic denominators:** Imperial publishes 5 (BUSI60012) · 6-in-prose (BUSI60047) · 6 (BUSI60054)
   · 5 (BUSI60052) · 9 (BUSI60020) content items vs saved lists of 10 · 10 · 12 · 10 · 12. Four of
   the five lists are hedged non-exhaustive (*"Topics will include:"* / *"Topics covered in this
   module will include:"*); **BUSI60020 alone has no hedge**. Any "N of M official topics"
   arithmetic must use Imperial's counts.
5. **Text Mining is missing from the 2026-entry prospectus elective list as well as 2027-entry**
   (both re-fetched 7 Aug 2026). The saved registers record only the 2027 omission. For the 2025-26
   teaching year the module ran normally (Autumn, handbook pp34-35).
6. **Title conflicts:** BUSI60012 "in" (structure tables, and the saved record) vs "for" (five other
   handbook locations, including the handbook's own contents and outline header) — the recorded
   assumption frames this as spec-vs-handbook and should be restated as an internal handbook split.
7. **Learning-outcome fidelity is clean across all five:** published counts 6/4/5/4/5 = recorded
   counts, every saved outcome maps to an official one, no saved outcome is invented (contrast
   BUSI60051 in the quant pass). Paraphrase-level notes only (§§4.2, 7.3.2).
8. **New official detail absent from the saved record:** module leaders and tutorial leads for all
   five (pp14-15, 34-47); the per-module skills-mapping stars (p9) — including two official
   counter-signals (no Data-analysis star for BUSI60047 and BUSI60052) and one positive signal (WWO
   star for group-assessed BUSI60052); BUSI60020's official Y1/Y2 build-on sentence; BUSI60012's
   official "consultancy and international organisations' reports" LO clause.

## 10. What is simply not published (all five modules, 2025-26)

- exam duration or format ("written"/oral) for any exam; coursework word counts
- reading lists or textbooks; named software or languages (BUSI60012's "open-source programming
  languages" names none)
- prerequisites by module name — BUSI60012 and BUSI60020 carry generic "builds on Year 1 and 2"
  sentences; BUSI60047, BUSI60052, BUSI60054 carry none. All saved `prereqs` in this group remain
  **editorial**.
- contact hours, lecture/tutorial counts, week-by-week schedules (BUSI60054's lecture-vs-tutorial
  division of labour, §6.3, is the closest thing published)
