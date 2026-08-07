# Deep official-source pass — Year 3 economics electives (group A)

**Scope:** BUSI60019 Advanced Macroeconomics · BUSI60004 Industrial Organisation · BUSI60007
Health Economics · BUSI60049 Development Economics
**Researched:** 7 August 2026 · **Sources:** official Imperial College London / Imperial College
Business School pages and PDFs only. No student forums, no third-party sites.
**Baseline compared against:** `data/curriculum-research.json` (`/curriculum/years[2]/modules[15]`,
`[11]`, `[12]`, `[7]` and the matching `/rawSpec` rows).
**Method:** identical retrieval route to `docs/repair/research-y3-quant.md` — both PDFs
re-downloaded this pass and **MD5-verified byte-identical** to the copies that pass used, so page
references are interchangeable between the two reports.

---

## 1. Fetch log — every URL attempted this pass, with status

| # | URL | Status |
|---|-----|--------|
| 1 | `https://imperialcollegelondon.app.box.com/index.php?rm=box_download_shared_file&shared_name=u5h9l58dirp05v8fqfcq10x98ssccym3&file_id=f_2030673282674` | **fetched-ok** — `BSc Economics Finance and Data Science Y3 handbook 2025-26 v2.pdf`, 55 pp, 1,219,605 bytes, MD5 `58308eeb17ab59629af651fdc303f22c` (matches quant pass), full text extracted |
| 2 | `https://www.imperial.ac.uk/media/imperial-college/study/programme-specifications/icbs/25x2f26/L1N3-BSc-Economics-Finance-and-Data-Science-2025-26.pdf` | **fetched-ok with browser UA** — 11 pp, 266,459 bytes, MD5 `83e773771f80a859fa6087923ce8e276` (matches quant pass) |
| 3 | `https://www.imperial.ac.uk/study/courses/undergraduate/2026/economics-finance-data-science/` | **fetched-ok (HTTP 200)** — 2026-entry prospectus; all four module titles present (see §3) |
| 4 | `https://www.imperial.ac.uk/study/courses/undergraduate/economics-finance-data-science/` | **fetched-ok (HTTP 200)** — serves 2027 entry; all four module titles present |
| 5 | `https://www.imperial.ac.uk/business-school/programmes/programme-information/` | **fetched-ok (HTTP 200)** — still links the same Box handbook share `u5h9l58dirp05v8fqfcq10x98ssccym3`; still no 2026-27 handbook |
| 6 | `https://www.imperial.ac.uk/computing/current-students/courses/busi60019/` | **404** |
| 7 | `…/courses/busi60004/` | **404** |
| 8 | `…/courses/busi60007/` | **404** |
| 9 | `…/courses/busi60049/` | **404** |

**Negative result, stated plainly:** as with the quant electives, there is **no public Imperial
module-catalogue page** for any of these four codes (fetches 6–9). The **only** official source of
per-module description / outcomes / topics / assessment is the **Year 3 Programme Handbook 2025-26
v2**. Every module-level quotation below is therefore a **2025-26 teaching-year** fact.

**Year attribution** follows `research-y3-quant.md` §2 exactly and is not repeated here: handbook =
Year 3 **as taught 2025-26** (2023-24 entry cohort); spec = **2025-26 entry** cohort; prospectus
default URL = **2027 entry**; `/2026/` URL = **2026 entry**.

---

## 2. Structure-table confirmations (spec p9 + handbook p18, identical rows)

| Code | Title as printed | Status | Term | Credits | Matches saved record? |
|---|---|---|---|---|---|
| BUSI60019 | Advanced Macroeconomics | Elective | SP | 7.5 | **Yes** on all five fields |
| BUSI60004 | Industrial Organisation | Elective | SP | 7.5 | **Yes** |
| BUSI60007 | Health Economics | Elective | AU | 7.5 | **Yes** |
| BUSI60049 | Development Economics | Elective | SP | 7.5 | **Yes** |

Both official structure tables agree with each other and with the saved record for all four
modules. No title-spelling conflict exists for any of the four (unlike BUSI60048's
Products/Projects problem, re-confirmed in passing on both tables this pass).

*Observed in passing, not my scope:* handbook p18 and spec p9 both print **BUSI60054 Big Data for
Economic Growth and Development as "Elective SP"**, yet the same handbook's Autumn outlines list
(p30), Autumn staff table (p14), Autumn planner column (p19) and skills-mapping Autumn block (p9)
all place it in **Autumn**. That internal contradiction affects the elective set's term layout and
is recorded nowhere in the project.

---

## 3. Prospectus pages (2026-entry and 2027-entry)

All four modules appear **by title only** — no code, term, credits, description, outcomes or
assessment — on both the 2026-entry and 2027-entry prospectus pages, inside the Year 3 accordion.
Two details worth recording:

- Both prospectus pages print **"Industrial organisation"** with a lower-case "o" (and a trailing
  zero-width space, as on several titles). Cosmetic; the spec and handbook both capitalise it.
- **New observation this pass:** the Year 3 *compulsory* list differs between intakes. 2026 entry
  lists *Essential Skills 3*; **2027 entry lists "Topics in Emerging Technologies" in its place**.
  The 12-elective list is identical across both intakes (confirming the quant pass §3). No module
  of mine is affected, but the saved record and `sources.js` nowhere mention Topics in Emerging
  Technologies. *(2026-entry / 2027-entry facts; teaching years 2028-29 / 2029-30 respectively.)*

---

## 4. BUSI60019 — Advanced Macroeconomics (handbook pp45–46)

### 4.1 Confirmed exactly as saved

Elective · SP · 7.5 ECTS (two official sources, §2). Assessment (p46): `30% Individual project
(Coursework)` / `70% Examination` — the saved 30/70 split matches. Six saved learning outcomes,
six official bullets, one-to-one correspondence.

### 4.2 What Imperial publishes (2025-26 teaching year)

- **Module Leader: Patrick Schneider** (`p.schneider@imperial.ac.uk`); Tutorial Lead **tbc**
  (pp15, 45). No staff names in the saved record.
- **Official Module Description, in full (two sentences):** *"This module introduces the machinery
  modern dynamic macroeconomics uses to understand the cycles and crises economies face, and the
  policies governments can use to manage them. Building on concepts and modelling techniques from
  Year 1 and Year 2, you will analyse macroeconomic data, solve and analyse dynamic macroeconomic
  models, and investigate policy decisions."*
- **Six official learning outcomes** (verbs: *Demonstrate · Construct · Apply · Analyse · Evaluate ·
  Develop*), including LO5's named episodes *"the 2008 crisis, the COVID recession, or the Great
  Depression"* and LO6's *"when interest rates should rise or fall, and when a policymaker should
  run a surplus or deficit."*
- **Module Content = a preamble paragraph + five bullets**, introduced **unhedged**: *"The
  following specific topics will be covered:"*
  1. Models of fluctuations driven by supply and monetary shocks, with open economy extensions
  2. Monetary and fiscal policy (e.g., Taylor rules, Ricardian equivalence)
  3. Models and narratives of crises as episodes of dramatic qualitative change
  4. Mathematical techniques such as dynamic optimisation and analysis of systems of equations
  5. Econometric analysis of time series data and the use of natural experiments in macroeconomics
- The preamble is official support for much of the saved description: *"'modern macro'
  approach"*, micro-foundations, *"disciplining our models with data"*, *"the importance of
  identification in macroeconomics, with applications using both time-series and cross-sectional
  methods"*, and — key for the prereq question — *"Some of the topics will build on those seen in
  **Macroeconomics 2**. The key distinction will be in how they are covered: you will be expected to
  display a higher level of rigour in solving models…"*
- **Skills mapping (p9):** starred Communication · Problem-solving and research · Data analysis ·
  Digital literacy · Professional skills incl. SDG; **not** Working effectively with others.
- **No exam duration, no reading list, no named software, no formal prerequisite** published.

### 4.3 Comparison with the saved record

- **LOs: 6 published / 6 recorded.** All six saved LOs are compressed paraphrases of the official
  bullets (e.g. saved *"Command the conceptual foundations"* vs official *"Demonstrate a clear
  grasp of the conceptual underpinnings"*). **No recorded outcome lacks an official counterpart.**
- **Topics: 5 published bullets / 13 recorded.** Every saved slug is anchored somewhere official,
  but only 8 of 13 trace to the Module Content bullets; the rest come from the preamble or the LOs:
  `general-equilibrium-macro` (LO1 only), `dynamic-programming-basics` (LO3 only — Module Content
  says just "dynamic optimisation"), `historical-crisis-case-studies` (LO5 only),
  `microfoundations-and-aggregation` ("aggregation" is LO1-only; "micro-foundations" is in the
  preamble), `natural-experiments-in-macro` (bullet 5, genuine).
- **One-word over-specification:** saved topic *"Models and narratives of **financial** crises"* —
  the official bullet is *"Models and narratives of crises as episodes of dramatic qualitative
  change"*, with no "financial". The 2008 example in LO5 makes the inference defensible, but the
  qualifier is the platform's.
- **"70% written examination" is again over-specified** — handbook says bare *"70% Examination"*
  (same issue as quant pass §8.6; BUSI60048's oral exam shows "written" cannot be assumed).
- **The saved description is a merge, not the published description.** Its claims (pitched above
  Macro 2, identification via time-series and cross-sectional methods, the three historical
  episodes) are all official — but they come from the Module Content preamble and LO5, not from the
  two-sentence Module Description.
- **Prereqs:** saved `y2-macroeconomics-2` gains partial official support (*"build on those seen in
  Macroeconomics 2"* — a build-on statement, not a formal prerequisite). Saved `y2-econometrics-2`
  has **no** official anchor; keep it labelled editorial.

---

## 5. BUSI60004 — Industrial Organisation (handbook p43)

### 5.1 Confirmed exactly as saved

Elective · SP · 7.5 ECTS (§2). Assessment (p43): `30% Individual project (Coursework)` /
`70% Examination` — saved 30/70 matches. Five saved learning outcomes, five official bullets,
one-to-one (official verbs: *Analyse · Appraise · Evaluate · Explain · Critically compare*).

### 5.2 What Imperial publishes (2025-26 teaching year)

- **Module Leader: tbc. Tutorial Lead: tbc.** (pp15, 43 — both blank). **The only Year 3 module
  outline in the handbook with no named module leader at all.** The saved record names no staff, so
  nothing breaks, but any future staff claim for this module has no official source.
- **Official description** (one paragraph): apply IO theories and empirical methods to firm
  strategies, *"building on your microeconomics foundations from Year 1 and Year 2"*; formally
  model strategic interactions *"between firms and between firms and their consumers, considering
  the ability and incentives to distort market outcomes"*; used *"by businesses making strategic
  decisions and by competition (anti-trust) authorities investigating market power concerns"*; and
  a closing data sentence: *"…how data is obtained, including through company data, surveys, web
  scraping, experiments and wider Big Data techniques."*
- **Module Content is prose, double-hedged, and names five example topics.** Verbatim: *"The topics
  covered will vary but could include a selection from the following examples: evaluating
  elasticity of demand and supply at product and firm level, examining pricing in network markets,
  identifying dynamic incentives for strategic entry barriers, structural analysis of vertical
  contracting and estimating switching and search costs."* Sector cases: *"for example energy
  markets, online shopping and financial markets."* And again: *"The choice of topics and cases
  will vary each year…"*
- **Correction to `research-y3-quant.md` §5.2:** that report said the *"topics covered will vary
  but could include a selection from the following examples"* hedge *"appears on no other Year 3
  module outline I read."* **BUSI60004 carries the identical hedge sentence.** It is a
  two-module pattern (BUSI60048 and BUSI60004), not a Derivatives one-off.
- **Skills mapping (p9):** starred Communication · Problem-solving and research · Digital literacy ·
  Professional skills incl. SDG; **not** Working effectively with others and **not Data analysis** —
  confirming the quant pass's coordinate reconstruction that IO is one of the Year 3 modules with
  no Data-analysis star.
- **No exam duration, no reading list, no named software, no formal prerequisite** published.

### 5.3 Comparison with the saved record — the main finding for this module

- **LOs: 5 published / 5 recorded**, all paraphrases. Mild drift in saved LO5: *"in competition
  cases"* for official *"assessing strategic behaviour in markets."* No unpublished outcome.
- **Topics: 5 published example topics / 10 recorded.** All ten saved slugs have official anchors,
  but only five sit in the Module Content examples; the other five are lifted from the Description
  (`game-theoretic-firm-interaction`, `market-power-and-welfare`, `antitrust-policy-and-investigations`,
  `data-acquisition-methods`) or from the sector sentence (`sector-case-studies`). **No unsupported
  slug.**
- **The saved record does not carry the hedge — and this is the consequential gap.** Imperial
  presents the topic list as explicitly provisional *twice over* ("will vary… could include a
  selection"; "will vary each year"). The saved record presents ten fixed topics. Any fidelity
  audit computing "N of 10 topics covered" for IO is scoring against a list Imperial itself refuses
  to commit to.
- **Data-analysis tension worth flagging:** the saved record tags IO with subject `data-science`
  and a `data-acquisition-methods` topic (both defensible from the Description's Big Data
  sentence), yet the official skills mapping gives IO **no Data analysis star**. Same pattern the
  quant pass found for BUSI60048.
- Small wording drift: saved *"online retail"* for official *"online shopping"*; saved
  *"70% written examination"* for bare *"70% Examination"* (unsupported "written", as in §4.3).
- **Prereqs:** saved `y2-microeconomics-2` gains partial support (*"building on your
  microeconomics foundations from Year 1 and Year 2"* — foundations, not a named module).
  `y2-econometrics-1` has no official anchor; editorial.

---

## 6. BUSI60007 — Health Economics (handbook p33)

### 6.1 Confirmed exactly as saved

Elective · **AU** · 7.5 ECTS (§2) — the only Autumn module of the four, matching the saved record.
Assessment (p33): `30% Individual project` / `70% Examination` — saved 30/70 matches. Six saved
learning outcomes, six official bullets, one-to-one.

### 6.2 What Imperial publishes (2025-26 teaching year)

- **Module Leader: Samantha Burn** (`s.burn@imperial.ac.uk`); **Tutorial Lead: Zhengnan Zhu**
  (`z.zhu18@imperial.ac.uk`) — pp14, 33. The only module of the four with a named tutorial lead.
- **Official Module Description, in full (two sentences):** *"This module analyses economic
  interaction between patients, providers, pharmaceutical markets and government, building on
  economics, data science and econometrics foundations in Years 1 and 2. The topics covered include
  market failure in healthcare markets, moral hazard and adverse selection in healthcare,
  pharmaceutical innovation, evaluation of health technologies and efficiency and equity in
  health."*
- **Six official learning outcomes** (*Classify and assess · Analyse · Formulate · Examine ·
  Assess · Critique*), including LO6: *"Critique the effectiveness of alternative health policies
  using empirical data and econometrics and data science methods."*
- **Module Content = six bullets**, introduced with the hedge *"Topics covered include:"*
  1. Markets and market failures in healthcare
  2. Equity and efficiency in healthcare
  3. Risk and uncertainty in health insurance markets
  4. The agency relationship and the possibility of supplier induced demand
  5. Determinants of the demand and the supply of healthcare
  6. Valuation and measurement of cost and benefit in healthcare markets
- **Skills mapping (p9):** starred Communication · Problem-solving and research · Data analysis ·
  Digital literacy · Professional skills incl. SDG; **not** Working effectively with others.
- **No exam duration, no reading list, no named software, no formal prerequisite** published.

### 6.3 Comparison with the saved record

- **LOs: 6 published / 6 recorded**, all paraphrases (saved *"Model the doctor-patient agency
  relationship"* vs official *"Formulate the doctor-patient agency relationship using appropriate
  economic models"*, etc.). No unpublished outcome.
- **Topics: 6 published bullets / 12 recorded.** All twelve saved slugs are officially anchored,
  but exactly **half do not come from the Module Content list**: `moral-hazard-in-insurance` and
  `adverse-selection-in-health` (Description only — the content bullets never name moral hazard or
  adverse selection), `pharmaceutical-innovation-pricing` (Description + LO4),
  `health-technology-assessment` (Description's *"evaluation of health technologies"* — the saved
  title upgrades this to the term of art "Health technology assessment"),
  `competition-and-regulation-healthcare` (LO5 only), `empirical-health-policy-evaluation`
  (LO6 only). **No unsupported slug.**
- **Two small additions in the saved assessment string:** the handbook prints *"30% Individual
  project"* with **no "(Coursework)" tag** for this module (unlike IO and Advanced Macro), and bare
  *"70% Examination"* — the saved *"(coursework)"* and *"written"* are both platform additions.
- **One-word drift in the description:** saved *"pharmaceutical firms"* vs official
  *"pharmaceutical markets"*. Also the saved framing *"The central puzzle is why healthcare markets
  fail"* is the platform's editorial arc, not Imperial's sentence — though market failure is
  officially topic 1.
- **Prereqs:** the Description's *"building on economics, data science and econometrics foundations
  in Years 1 and 2"* is generic partial support for the saved prereq pair; no module is named.
  Keep the specific `y2-microeconomics-2` / `y2-econometrics-1` labelled editorial.

---

## 7. BUSI60049 — Development Economics (handbook pp49–50)

### 7.1 Confirmed exactly as saved

Elective · SP · 7.5 ECTS (§2). Assessment (p50): `50% 2 hour written examination` /
`35% Individual (1200 words) or group project (2500 words) (Coursework)` /
`15% In-class participation (Practical)`. The saved 50/35/15 split, the **two-hour written**
duration, and the **1,200/2,500 word counts** all match — this is the only module of the four
whose exam duration (and word counts) Imperial publishes at all, and the only one where "written"
is Imperial's own word. Four saved learning outcomes, four official bullets, one-to-one (official
verbs: *Analyse · Synthesise · Evaluate · Appraise*).

### 7.2 What Imperial publishes (2025-26 teaching year)

- **Module Leader: Karmini Sharma** (`k.sharma3@imperial.ac.uk`); Tutorial Lead **tbc** (pp15, 49).
- **Official description** ends: *"You will also learn to use programs to go through coursework
  assignments, using real data collected by researchers."* — *"programs"*, unnamed. **No software
  is specified.**
- **Module Content = six grouped bullets** under the heading *"Main topics for module:"*, several
  with roman-numeral sub-points (the richest topic list of the four):
  1. *Poverty, inequality and development* — poverty measurement, poverty traps, *"big push
     policies of asset transfers, conditional and unconditional cash transfers"*
  2. *Women's economic empowerment and development* — (i) social norms and gender attitudes causing
     adverse outcomes in labour markets, marriage markets and households, supply and demand side;
     (ii) LMIC-specific factors: *"violence in the household, sexual harassment in public spaces
     and other spatial frictions"*
  3. *Intra-household issues* — bargaining and consumption decisions; *"simple bargaining models
     with a discussion of one or two key papers"*
  4. *Health and education* — demand and supply of healthcare and education in LMICs
  5. *Labour markets* — organisation and frictions: (i) firm-side, (ii) matching, (iii) job-seeker
     side; repercussions for firm and worker outcomes
  6. *Firms* — (i) size distribution and types, (ii) production and management organisation,
     (iii) misallocation of inputs within and across firms and its aggregate consequence,
     (iv) policies for compliance with laws and regulations
- **Skills mapping (p9):** starred Communication · Problem-solving and research · Data analysis ·
  Digital literacy · Professional skills incl. SDG; **not** Working effectively with others —
  noteworthy given the optional *group* project.
- **No reading list, no named software, no prerequisite** published.

### 7.3 Comparison with the saved record

- **LOs: 4 published / 4 recorded**, all paraphrases. Saved LO2 *"Synthesise scholarly debates into
  policy-relevant conclusions"* compresses official *"to come up with solutions to various problems
  related to development"* — "policy-relevant conclusions" is the platform's phrase. Saved LO3
  drops "inequality" from the official macro-issues list ("poverty, misallocation and inequality").
  No unpublished outcome.
- **Topics: 6 published grouped bullets / 12 recorded.** Ten of the twelve saved slugs decompose
  the six bullets; the final two — `randomised-controlled-trials` and
  `difference-in-differences-methods` — come from **LO4** (*"empirical tools, such as randomised
  controlled trials and difference in differences among others"*) and the description's
  *"empirical strategies"*; the Module Content list itself never names either method. **No
  unsupported slug.**
- **The saved assessment drops the "(Practical)" tag** on the 15% in-class participation, which the
  handbook prints for this module (contrast BUSI60048, where the quant pass correctly found no such
  tag exists to add). If the record carries category tags anywhere, this one is official and
  missing.
- **"analysed in statistical software" is an over-specification.** Official text says only *"use
  programs"*. The substance (real researcher-collected data in coursework) is fully official; the
  phrase "statistical software" is the platform's.
- **Prereqs** (`y2-microeconomics-2`, `y2-econometrics-1`): the Development Economics outline
  contains **no "building on" clause at all** — alone among the four. Both saved prereqs are
  entirely editorial for this module.

---

## 8. Cross-module summary table (all handbook 2025-26 teaching-year facts)

| | BUSI60019 Adv Macro | BUSI60004 IO | BUSI60007 Health | BUSI60049 Dev Econ |
|---|---|---|---|---|
| Handbook outline | pp45–46 | p43 | p33 | pp49–50 |
| Module leader | Patrick Schneider | **tbc** | Samantha Burn | Karmini Sharma |
| Tutorial lead | tbc | tbc | Zhengnan Zhu | tbc |
| LOs published / recorded | 6 / 6 | 5 / 5 | 6 / 6 | 4 / 4 |
| Recorded LOs Imperial doesn't publish | none | none | none | none |
| Topic bullets published / recorded | 5 / 13 | 5 examples (prose) / 10 | 6 / 12 | 6 grouped / 12 |
| Saved slugs with no official anchor | none | none | none | none |
| List exhaustive as published? | Firm: *"The following specific topics will be covered:"* | **No — double hedge:** *"will vary but could include a selection from the following examples"* + *"will vary each year"* | Hedged: *"Topics covered include:"* | Mild: *"Main topics for module:"* |
| Assessment | 30 (Cwk) / 70 Exam | 30 (Cwk) / 70 Exam | 30 / 70 Exam (no Cwk tag) | 50 (2h written) / 35 (Cwk, 1200/2500 w) / 15 (Practical) |
| Exam duration published | no | no | no | **yes — 2 hours** |
| Software named | no | no | no | no (*"programs"*) |
| Official build-on statement | *"Macroeconomics 2"* + Y1/Y2 techniques | Y1/Y2 *"microeconomics foundations"* | Y1/Y2 econ, data-sci, econometrics *"foundations"* | **none** |
| Data-analysis skills star | yes | **no** | yes | yes |

**Recurring saved-record issues, none contradicting title/code/term/credits:**
1. *"written examination"* asserted for BUSI60019, BUSI60004 and BUSI60007 where the handbook says
   bare *"Examination"* (only BUSI60049's "written" is official) — extends quant pass §8.6 from two
   modules to five.
2. Saved `description` fields are platform merges of Description + Module Content + LOs, carried as
   though published (worst for Advanced Macro; mildest for Development Economics).
3. Recorded topic counts run 2–2.6× the published lists, with the surplus drawn from Descriptions
   and LOs — legitimate decomposition, but any "N of M official topics" arithmetic should state
   Imperial's own counts (5 / 5 / 6 / 6) alongside.
4. All `prereqs` remain editorial. Partial build-on support exists for Macro 2 (BUSI60019) and Y1/Y2
   micro foundations (BUSI60004); BUSI60049 has no build-on sentence at all.

**Corrections to earlier project documents surfaced this pass:**
- `research-y3-quant.md` §5.2: the "topics will vary" hedge is **not unique to BUSI60048** — 
  BUSI60004 carries the identical sentence (§5.2 above).
- Nowhere in the project: BUSI60054's AU/SP contradiction inside the official documents (§2), and
  the 2027-entry prospectus swap of Essential Skills 3 for Topics in Emerging Technologies (§3).

## 9. What is simply not published (all four modules)

No reading list or textbook; no named software or language (BUSI60049's *"programs"* is the closest
approach); no contact-hour breakdown or week-by-week schedule; no formal prerequisite; no exam
duration or word counts **except BUSI60049**, which publishes both. Year-level context (10-week
blocks, 80% attendance expectation, term dates, the five-elective-average classification uplift
rule at handbook p22) is unchanged from `research-y3-quant.md` §8.7 — same byte-identical document.
