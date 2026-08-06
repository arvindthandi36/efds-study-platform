# Deep official-source pass — Year 3 quant electives

**Scope:** BUSI60050 Financial Engineering and Stochastic Calculus · BUSI60048 Derivatives and
Structured Products · BUSI60051 Investment and Portfolio Management · BUSI60011 Advanced Machine
Learning
**Researched:** 6 August 2026 · **Sources:** official Imperial College London / Imperial College
Business School pages and PDFs only. No student forums, no third-party sites.
**Baseline compared against:** `data/curriculum-research.json` (research pass of 2 August 2026),
`data/sources.js`, `docs/FULL_CURRICULUM_FIDELITY_AUDIT.md`.

---

## 1. Fetch log — every URL attempted, with status

| # | URL | Status |
|---|-----|--------|
| 1 | `https://www.imperial.ac.uk/media/imperial-college/study/programme-specifications/icbs/25x2f26/L1N3-BSc-Economics-Finance-and-Data-Science-2025-26.pdf` | **403 to a plain client; fetched-ok with a browser UA** — 11 pp, 266,459 bytes, MD5 `83e773771f80a859fa6087923ce8e276`, full text extracted |
| 2 | `…/programme-specifications/icbs/26x2f27/L1N3-BSc-Economics-Finance-and-Data-Science-2026-27.pdf` | **404** |
| 3 | `https://www.imperial.ac.uk/staff/tools-and-reference/quality-assurance-enhancement/programme-information/programme-specifications/` | **fetched-ok** — now carries a **2026/27 entry** column; see §2 |
| 4 | `https://imperialcollegelondon.box.com/s/u5h9l58dirp05v8fqfcq10x98ssccym3` | **301 → app.box.com, fetched-ok** — shared-link metadata resolves file `f_2030673282674` |
| 5 | `https://imperialcollegelondon.app.box.com/index.php?rm=box_download_shared_file&shared_name=u5h9l58dirp05v8fqfcq10x98ssccym3&file_id=f_2030673282674` | **fetched-ok** — `BSc Economics Finance and Data Science Y3 handbook 2025-26 v2.pdf`, 55 pp, 1,219,605 bytes, MD5 `58308eeb17ab59629af651fdc303f22c`, full text + layout coordinates extracted |
| 6 | `https://www.imperial.ac.uk/business-school/programmes/programme-information/` | **fetched-ok** — EFDS Year 3 handbook link is still #4; **no 2026-27 handbook published** |
| 7 | `https://www.imperial.ac.uk/study/courses/undergraduate/economics-finance-data-science/` | **fetched-ok** — serves **2027 entry** |
| 8 | `https://www.imperial.ac.uk/study/courses/undergraduate/2026/economics-finance-data-science/` | **fetched-ok** — serves **2026 entry** |
| 9 | `https://www.imperial.ac.uk/study/courses/undergraduate/2027/economics-finance-data-science/` | **fetched-ok** — same page as #7 |
| 10 | `https://www.imperial.ac.uk/business-school/undergraduate/economics-finance-data-science/` | **fetched-ok** — 2027-entry marketing page |
| 11 | `…/economics-finance-data-science/student-experience/` | **fetched-ok** — zero elective content |
| 12 | `…/economics-finance-data-science/careers/` | **fetched-ok** — zero elective content |
| 13 | `…/economics-finance-data-science/class-profile/` | **fetched-ok** — zero elective content |
| 14 | `https://www.imperial.ac.uk/business-school/programmes/bsc-economics-finance-data-science/course/modules` | **403 "Access denied"** (retired path, still search-indexed) |
| 15 | `https://www.imperial.ac.uk/computing/current-students/courses/busi60011/` | **404** |
| 16 | `…/courses/busi60048/` | **404** |
| 17 | `…/courses/busi60050/` | **404** |
| 18 | `…/courses/busi60051/` | **404** |
| 19 | `…/courses/busi60043/` | **fetched-ok** — proves the Computing descriptor pattern exists for *some* BUSI codes, but **not for any of our four** |
| 20 | `https://www.imperial.ac.uk/business-school/undergraduate/brochure/` | **fetched-ok** — no module descriptions, no PDF link |
| 21 | `https://ibconnect.imperial.ac.uk/ibexchange23/incoming-exchange-resources/` | **fetched-ok** — contains none of our four codes |
| 22 | `https://efds-timetable.business-degrees.imperial.ac.uk/p/1` | **fetched-ok but unreadable** — Ceros JS experience; `…/data.json` 404s; no extractable per-module contact hours |
| 23 | `https://www.imperial.ac.uk/people/{a.buraschi,h.bhamra,s.sundaresan,j.lieber}` | **200 but empty** — all four return the same 4,151-byte JS shell ("Discovery" SPA); no server-rendered teaching detail |

**Negative result, stated plainly:** there is **no public Imperial module catalogue or module-descriptor
page** for BUSI60050, BUSI60048, BUSI60051 or BUSI60011. The programme specification says so itself
(p11, 2025-26): *"Module descriptions are available in"* the Programme Handbook. The **only** official
source of per-module description / outcomes / topics / assessment for these four modules is the
**Year 3 Programme Handbook 2025-26 (v2)**. Everything in §§4–7 below that is not a structure-table
row comes from that one document.

---

## 2. Year attribution — read this before using anything below

Four distinct academic-year objects are in play. They must not be merged.

| Object | What it describes | Applies to |
|---|---|---|
| **Programme Specification 2025-26** (p2: *"Student cohorts covered by specification 2025-26 entry"*, *"Date of programme specification/revision October 25"*) | The Year 3 table for students **entering in 2025-26** | Their Year 3 = **2027-28** |
| **Year 3 Programme Handbook 2025-26 v2** | Year 3 **as taught in 2025-26** | The cohort that entered **2023-24** |
| **`/study/courses/undergraduate/2026/…`** | **2026 intake** prospectus | Their Year 3 = 2028-29 |
| **`/study/courses/undergraduate/economics-finance-data-science/`** (default) | **2027 intake** prospectus | Their Year 3 = 2029-30 |

**All four module outlines in §§4–7 are 2025-26 *teaching-year* facts** (handbook), not 2025-26
*entry-cohort* facts. The saved `curriculum.specNotes` describes spec and handbooks as one merged
"2025-26" picture; that conflation should be tightened.

**New this pass (2026-27 status).** The QA programme-specifications directory now shows a
**2026/27 entry** column. The EFDS row in that column reads *"BSc Economics, Finance and Data
Science\*"* with **no link**, and the page footnote reads verbatim: *"\*Programme specification is in
development."* So `data/sources.js` entry 2's note ("Confirmation that 2025–26 is the newest
published spec") is **still true on 6 Aug 2026**, but it is now true for a different reason and
should be restated: the 2026-27 spec exists as a planned item and is explicitly unpublished.
Likewise the Business School programme-information page still links only the **2025-26** Year 1/2/3
handbooks — no 2026-27 handbook exists publicly.

---

## 3. What the prospectus and marketing pages actually publish (and do not)

Checked #7, #8, #10 above. For all four of our modules these pages publish **the module title and
nothing else** — no code, no term, no credits, no description, no outcomes, no assessment. Verbatim
markup on both prospectus pages is a bare `<ul><li>` list inside a collapsed accordion.

Facts worth recording anyway:

- **2026 entry (#8) and 2027 entry (#7) list an identical set of 12 electives**, and all four of our
  modules appear on both. So Financial Engineering, Derivatives, IPM and Advanced ML have
  *continuity* evidence across 2026 and 2027 intakes.
- **Text Mining in Economics and Finance is absent from the 2026-entry list as well as the
  2027-entry list.** The saved record (`sources.js` entry 3 note) flags this only for 2027 entry.
  *(Not my four modules, but it changes the shape of the elective set our modules sit in, so it is
  recorded here.)*
- The Business School page (#10) hedges harder than the prospectus: *"Options across Economics,
  Finance and Data Science **may include** modules such as:"*. Nothing in the saved record carries
  that hedge.
- Neither prospectus page states a Year 3 elective term. **Term (AU/SP) for all four modules comes
  only from the spec and handbook structure tables**, which agree.

---

## 4. BUSI60050 — Financial Engineering and Stochastic Calculus

### 4.1 Confirmed exactly as saved

Programme Specification 2025-26 p9 and Year 3 Handbook 2025-26 p18, identical rows:
`BUSI60050  Financial Engineering and Stochastic Calculus  Elective  AU  7.5`.
Code, title, **elective**, **Autumn**, **7.5 ECTS** — confirmed by two official sources.
Handbook p37 assessment: `30% Individual project` / `70% Examination` — the saved 30/70 split matches.
Handbook p37 lists it under **Autumn module outlines** (p30) and the year planner (p19) puts it in
the Autumn teaching block.

### 4.2 New official detail not in the saved record

*(All from Year 3 Handbook 2025-26, teaching year 2025-26.)*

- **Module Leader: Harjoat Bhamra** (`h.bhamra@imperial.ac.uk`); **Tutorial Lead: Farid Kaveh**
  (`farid.kaveh20@imperial.ac.uk`) — handbook pp14, 37. No staff names anywhere in the saved record.
- **Official description opens "This module introduces the machinery modern financial economics uses
  to understand how time and risk impact optimal *consumption-portfolio* decisions and asset
  prices."** and continues **"The module will also teach you the *basics* of stochastic calculus and
  applications in financial engineering."** (p37). Two calibration words the saved paraphrase drops —
  see §4.3.
- **One official sub-topic is missing from the saved topic list entirely:** under the Stochastic
  Discount Factor bullet the handbook names *"Factor Structure and Time-Series Properties"* (p37).
  There is no corresponding entry in `topics[]`.
- The official bullet structure is **five grouped headings**, not twelve flat topics (p37):
  1. *Static Portfolio Choice and Equilibrium Asset Pricing:* Optimal Portfolio Choice and
     Mean-Variance Analysis, Capital Asset Pricing Model, Arbitrage Pricing Theory, Multifactor
     Models and Cross-section of Expected Returns
  2. *The Stochastic Discount Factor:* Complete Markets, Incomplete Markets, Risk Premia and the SDF,
     Volatility and Entropy Bounds, **Factor Structure and Time-Series Properties**
  3. *Intertemporal Risk and Dynamic Programming*
  4. *Intertemporal Risk and Introduction to Continuous-Time Models:* Random Walks and Brownian
     Motion, Ito Calculus, Girsanov's Theorem, **Physical and Risk-Neutral Probability Measures**,
     **Stochastic Discount Factor** *(the SDF appears a second time, in continuous time)*
  5. *Factor Models, Intertemporal CAPM, Risk Premia, Martingales*
- **Skills mapping (handbook p9)** — a per-module official table absent from the saved record.
  BUSI60050 is starred for **Communication · Problem-solving and research · Data analysis · Digital
  literacy · Professional skills including awareness of SDG goals**, and is **not** starred for
  *Working effectively with others* (consistent with 30% *individual* project + exam).
- **Teaching shape:** modules run in **10-week blocks** (p16); Autumn teaching 29 Sep – 12 Dec 2025
  with **no teaching in the week commencing 20 Oct (International Study Trip week)**; the exam sits
  in the week commencing **5 Jan 2026** (p19). **Minimum attendance expectation 80%**, monitored via
  the My Imperial Campus app (p16).
- **No stated software, no stated reading, no stated prerequisite** for this module anywhere in the
  handbook or the spec. The only programme-level statement is the Head of Year's (p6): students
  should arrive *"confident jumping into R, Python, SQL and other programming software."* That is a
  Year-3-wide remark, not a BUSI60050 requirement, and should be cited as such.

### 4.3 Discrepancies against the saved record

1. **"portfolio choice" for "optimal consumption-portfolio decisions."** Saved description: *"…uses
   to handle time and risk in portfolio choice and asset pricing."* Official: *"optimal
   consumption-portfolio decisions and asset prices."* The dropped word is load-bearing — it is the
   Merton/Euler-equation reading of the module.
2. **"written examination" is over-specified.** Saved: *"70% written examination."* Handbook: *"70%
   Examination"* — bare. Imperial demonstrably uses non-written exams on this programme (BUSI60048 is
   40% *oral*), so "written" is an unsupported addition. Same issue on BUSI60051.
3. **Saved `description` is a topic summary, not the published description.** The official
   description is three sentences; the saved one narrates the syllabus arc ("builds from static
   portfolio theory… then crosses into continuous time"). Accurate in substance, but it is the
   platform's prose being carried as though published.
4. Learning outcomes: four saved, four official, wording lightly rephrased (official verbs are
   *Analyse · Appraise · Evaluate · Compose*). No substantive difference.

---

## 5. BUSI60048 — Derivatives and Structured Products

### 5.1 Confirmed exactly as saved

Spec p9 and Handbook p18 structure tables both print the title as **"Derivatives and Structured
*Projects*"**; the handbook contents page (p3), the staff table (p15), the year planner (p19) and the
module outline itself (p48) all print **"Products"**. This reproduces the conflict already recorded in
`docs/assumptions.md` — **confirmed again, independently, this pass.**
Row: `BUSI60048  …  Elective  SP  7.5`. Assessment (p48): `40% Individual oral exam` /
`40% Individual report (Coursework)` / `20% Class participation` — the saved 40/40/20 split matches
verbatim. Four learning outcomes match (official verbs: *evaluate · estimate · explain · propose*).

### 5.2 New official detail not in the saved record

- **Module Leader: Savitar Sundaresan** (`s.sundaresan@imperial.ac.uk`); Tutorial Lead **tbc**
  (handbook pp15, 48).
- **The topic list is explicitly provisional.** The handbook preamble (p48) reads verbatim: *"The
  topics covered will vary but could include a selection from the following examples:"* — a hedge
  that appears on **no other** Year 3 module outline I read, and which the saved record does not
  carry.
- **The published topic list is five bullets, not nine** (p48):
  Introduction to Derivatives · Option pricing using the Binomial Model · Risk-neutral pricing of
  financial products · Black Scholes Model · Hedging in the Black-Scholes Model.
- Official description in full (p48): *"The module will introduce you to the standard models uses
  [sic] to price and hedge derivatives, ranging from vanilla products to more complex structured
  products."* That is the **whole** published description — one sentence.
- **Skills mapping (p9):** BUSI60048 is starred for **Communication · Problem-solving and research ·
  Digital literacy · Professional skills including awareness of SDG goals**. It is **not** starred for
  *Working effectively with others* **nor for *Data analysis*** — one of only three Year 3 modules
  (with Essential Skills 3 and Industrial Organisation) carrying no Data-analysis star.
- Spring teaching 12 Jan – 20 Mar 2026; assessment window from the week commencing 27 Apr 2026
  (p19). No stated software, reading or prerequisite.

### 5.3 Discrepancies against the saved record — **the most consequential set in this report**

1. **Four of the nine saved topics are not published Imperial topics.** Official bullets cover five
   of the saved nine (introduction-to-derivatives, binomial-option-pricing, risk-neutral-valuation,
   black-scholes-model, hedging-and-the-greeks). The remaining four —
   `no-arbitrage-principle`, `structured-products`, `replication-arguments`,
   `market-data-applications` — are **derived**, not published. Two of them are defensible
   derivations (no-arbitrage is a named learning outcome; structured products is in the title and the
   description). `replication-arguments` is a reasonable inference from binomial pricing.
   **`market-data-applications` has no official anchor at all.**
2. **The saved description sentence "Pricing logic is exercised against real market data" is
   unsupported by any official Imperial text I retrieved**, and is contradicted in spirit by the
   handbook's own skills mapping, which gives BUSI60048 no *Data analysis* star. Treat this sentence
   as platform prose, not Imperial's.
3. The handbook does **not** tag "Class participation" as `(Practical)` for this module, unlike
   Development Economics (*"15% In-class participation (Practical)"*, p50). The saved record's plain
   "20% class participation" is therefore correct as written; do not add a category tag.

---

## 6. BUSI60051 — Investment and Portfolio Management

### 6.1 Confirmed exactly as saved

Spec p9 / Handbook p18: `BUSI60051  Investment and Portfolio Management  Elective  SP  7.5`.
Handbook p51 assessment: `30% Individual project (Coursework)` / `70% Examination` — saved 30/70
matches (but see the "written" caveat, §4.3 item 2).

### 6.2 New official detail not in the saved record

- **Module Leader: Andrea Buraschi** (`a.buraschi@imperial.ac.uk`); Tutorial Lead **tbc** (pp15, 51).
- **The official audience list is wider than the saved one.** Handbook p51 names *"fund managers,
  **risk managers**, trading desks, **structured product teams**, pension funds, and other financial
  institutions."* The saved description drops *risk managers* and *structured product teams*.
- **"equity and macro strategies"** is official (p51) and has no counterpart in the saved topic list —
  the saved record has factor/equity strategies but **no macro-strategies topic at all**.
- **"dynamic portfolio choice"** is named first in the official strategy list (p51); the saved list
  has the more static-sounding `portfolio-choice-foundations`.
- **"themes related to the UN Sustainable Development Goals"** is official (p51) and absent from the
  saved record, which frames the sustainability content as "ESG investing" only.
- **The weekly working method is published** (p51): *"Each week, students will work through case
  studies and realistic practical exercises designed to connect theory with real-world
  decision-making. Solutions will be discussed in class, and participants may be asked to present
  their analyses."* Saved record has the gist; the "may be asked to present" clause is new.
- **Skills mapping (p9):** starred for **Communication · Problem-solving and research · Data analysis ·
  Digital literacy · Professional skills including awareness of SDG goals**; not starred for *Working
  effectively with others*.
- No stated software, reading or prerequisite.

### 6.3 Discrepancies against the saved record — **contradiction, not just a gap**

1. **BUSI60051 has no bulleted learning outcomes in the handbook.** Where every other Year 3 outline
   opens *"By the end of this module, you will be able to:"* followed by bullets, BUSI60051's
   Learning Outcomes section (p51) is a **single prose paragraph**: *"This course provides a rigorous
   and comprehensive overview of the theory and practice of asset management. Students will gain a
   solid understanding of the key investment strategies employed by leading asset managers, hedge
   funds, pension funds, and mutual funds, and will develop the analytical tools needed to evaluate
   and apply these strategies in practice."*
   The saved record's **four bullet learning outcomes are a decomposition of that paragraph**, not a
   transcription.
2. **Saved learning outcome #4 — "Situate investment decisions within sustainable-finance and ESG
   frameworks" — is NOT an official learning outcome.** The official LO paragraph makes no mention of
   ESG, sustainability or the SDGs. ESG appears only in the **Module Description**. This directly
   contradicts `docs/FULL_CURRICULUM_FIDELITY_AUDIT.md`, which asserts it *is* one — see §8.
3. **`yield-curve-analysis` and `arbitrage-strategies` come from the Description, not the Module
   Content.** The official *Module Content* prose (p51) runs: portfolio choice → CAPM and
   Consumption-CAPM with empirical testing → market efficiency → alpha vs beta → value vs momentum →
   multi-factor frameworks and machine learning → event studies → behavioural finance incl. prospect
   theory and momentum effects → interest-rate risk and fixed-income portfolio management → frictions
   (liquidity, financial intermediation). Yield-curve analysis and arbitrage approaches appear one
   paragraph earlier, in the Description. Both are official; the attribution differs.
4. As with BUSI60050, the saved *"70% written examination"* over-specifies the handbook's bare
   *"70% Examination."*

---

## 7. BUSI60011 — Advanced Machine Learning

### 7.1 Confirmed exactly as saved

Spec p9 / Handbook p18: `BUSI60011  Advanced Machine Learning  Elective  SP  7.5`.
Handbook p44 assessment: `60% Individual project / presentation (Coursework)` / `20% Group problem
set (Coursework)` / `20% Group Q&A / presentation (Practical)` — the saved 60/20/20 matches verbatim,
including the `(Practical)` tag. **No examination component**, confirmed.
All six saved learning outcomes correspond to the six official bullets.

### 7.2 New official detail not in the saved record

- **Module Leader: Jonas Lieber** (`j.lieber@imperial.ac.uk`); Tutorial Lead **tbc** (pp15, 44).
- **Official prerequisite statement — this is the one module of the four that has one.** Handbook p44
  Module Content preamble, verbatim: *"The module will build on content covered in the **Data
  Structures and Algorithms (Year 1)** and **Machine Learning (Year 2)** modules, including topics such
  as:"*. This is **official corroboration of the saved `prereqs` array**
  (`y2-machine-learning`, `y1-data-structures-and-algorithms`), which the project elsewhere labels
  editorial. It can be upgraded to source-supported for this module only.
- **The published topic list is four bullets, not eleven** (p44):
  Multi-armed bandits and reinforcement learning · Advanced architectures for neural networks ·
  Language Models, self-supervised learning · Applications of Machine Learning to causal inference
  and economic analysis.
- **Skills mapping (p9): BUSI60011 is starred on all six skills** — Communication, Working effectively
  with others, Problem-solving and research, Data analysis, Digital literacy, Professional skills
  including awareness of SDG goals. It is one of only **three** Year 3 modules with a full row (the
  other two are both Final Project modules), which is consistent with its 100%-coursework,
  part-group assessment design.
- Spring teaching 12 Jan – 20 Mar 2026 (p19). No stated software, no stated reading — despite being
  the most computational elective on the list.

### 7.3 Discrepancies against the saved record

1. **Seven of the eleven saved topics are not published topics.** The four official bullets cover
   `multi-armed-bandits`, `reinforcement-learning`, `advanced-neural-architectures`,
   `language-models`, `self-supervised-learning`, `ml-for-causal-inference` and
   `economic-financial-applications` (the last two both sit inside official bullet 4). The remaining
   saved topics — `fine-tuning-pretrained-models`, `algorithm-selection`, `hyperparameter-tuning`,
   `prediction-vs-causal-evaluation` — are derived from the **learning outcomes**, not the topic list.
2. **"pre-trained" is an addition.** Official LO: *"Develop specialised machine learning algorithms
   using fine-tuning."* Saved: *"Build specialised models via fine-tuning **of pre-trained models**."*
   The official text never says *pre-trained*.
3. **The saved description embellishes.** Official (p44): *"…incorporating and expanding on knowledge
   of other machine learning tools and paradigms."* Saved: *"…how newer paradigms such as
   self-supervised learning and fine-tuning fit together."* Self-supervised learning and fine-tuning
   are official *elsewhere* in the outline (topic bullet 3 and LO 4 respectively), so this is a
   cross-section merge rather than an invention — but it is not what the description says.
4. **The official description does not contain the prediction-vs-causation framing the saved
   description leads with.** Saved: *"the distinction between prediction problems and causal
   questions treated as fundamental rather than incidental."* Official support exists in LOs 5–6 and
   topic bullet 4, but the "fundamental rather than incidental" emphasis is the platform's editorial
   judgement.

---

## 8. Findings that would change a fidelity judgement

Listed most consequential first. Each names the exact claim in
`docs/FULL_CURRICULUM_FIDELITY_AUDIT.md` that is affected.

### 8.1 CONTRADICTION — the IPM audit rests on a learning outcome Imperial does not publish

> Audit, IPM section: *"esg-and-sustainable-investing — this is a named OFFICIAL LEARNING OUTCOME
> ('Situate investment decisions within sustainable-finance and ESG frameworks')…"*
> and, in Provenance: *"…the four learning outcomes … come from the 2025-26 Year 3 Programme
> Handbook."*

**Both statements are false against the handbook.** BUSI60051's Learning Outcomes section (p51) is a
prose paragraph with no bullets and **no mention of ESG or sustainability**. The four bullets in
`curriculum-research.json` are a platform decomposition, and the ESG bullet in particular has no
official-LO status.

**What survives:** the audit's substantive verdict — that the platform advertises ESG as "woven
through every strategy discussion" while delivering one definition and one mark — **still stands**,
because ESG *is* official (in the Description, and via "themes related to the UN Sustainable
Development Goals"). But the severity framing changes: the platform is under-delivering against an
official *description* element, not failing a named learning outcome. The audit's "over-trust: YES"
mechanism (1) needs rewording; the "Provenance" paragraph needs correcting.

### 8.2 The "official topics" denominators are platform lists, not Imperial lists

The audit's per-module scores are computed against `topics[]` in `curriculum-research.json`. Imperial
publishes materially shorter lists:

| Module | Audit denominator | Imperial's published topic bullets | Derived by the platform |
|---|---|---|---|
| BUSI60048 Derivatives | 9 | **5** (and hedged: "topics covered will vary… a selection from the following examples") | 4 |
| BUSI60011 Advanced ML | 11 | **4** | 7 |
| BUSI60050 Fin. Engineering | 12 | 5 grouped headings, ~14 named sub-topics | — (but see 8.4) |
| BUSI60051 IPM | 14 | prose, no list | all 14 |

This does not make the platform wrong — decomposing a grouped syllabus into teachable topics is
legitimate — but every "N of M official topics" figure in the audit should be relabelled
**"N of M platform-derived topics"**, with Imperial's actual published count stated alongside.

### 8.3 Derivatives — "Strong fidelity, 8 of 9" should be restated, and its one gap re-scored

`market-data-applications`, the audit's single weak topic for BUSI60048, is **not an Imperial topic**.
Measured against Imperial's five published examples, the platform covers **5 of 5**. So:

- The **"Strong fidelity"** verdict is if anything *understated* against Imperial's actual list.
- **But the audit's Caveat 1 gets sharper, not softer.** The hub claims the module *"prices the
  pieces against real market data"*; that is now shown to be unsupported by Imperial's description
  **and** at odds with the handbook skills mapping, which gives BUSI60048 **no Data-analysis star**.
  The over-claim is the platform's alone, so it should be fixed in the hub prose rather than
  discharged as an Imperial coverage gap.
- The `market-data-applications` topic should probably be demoted to enrichment, or dropped.

### 8.4 Financial Engineering — one genuinely absent official topic

The saved 12-topic list omits **"Factor Structure and Time-Series Properties"** of the SDF, named in
handbook p37. The audit therefore never scored it. Add it and re-score; on the audit's own account of
the module ("the entire five-lesson build covers only 4 of the 12 official topics"), this is likely a
thirteenth topic with no coverage, which would worsen the module's ratio.

Separately, the audit's finding that *"intertemporal consumption-portfolio choice under risk, the
Merton/Euler-equation reading the official title implies, is not taught"* is now **directly
corroborated by Imperial's own wording** — the official description says *"optimal
**consumption-portfolio** decisions"*. That upgrades the finding from an inference about the title to
a documented mismatch.

### 8.5 Advanced ML — the gap is proportionally worse than scored

The audit records `advanced-neural-architectures`, `language-models`, `self-supervised-learning` and
`fine-tuning-pretrained-models` as conceptual-only (audit: *"this block is conceptual on this page and
computational in the Imperial course"*). Against Imperial's real four-bullet list, those four saved
topics collapse into **official bullets 2 and 3** — i.e. **2 of Imperial's 4 published topic bullets
are non-computational on the platform**, a 50% shortfall, versus the "5 dedicated of 11" the audit
reports. The audit's honesty disclosure at L72 remains the right mitigation, but the headline
"Broadly aligned with gaps" is generous once the denominator is corrected.

Also: `fine-tuning-pretrained-models` is not an Imperial topic and "pre-trained" is not Imperial's
word, so the `<meta name="description">` advertising *"fine-tuning and self-supervised learning"* as
covered content is over-claiming twice over.

### 8.6 "Written examination" is asserted where Imperial says only "Examination"

BUSI60050 and BUSI60051 both carry `70% written examination` in the saved record; the handbook says
`70% Examination`. Given BUSI60048 is assessed by *oral* exam, "written" cannot be assumed. Low
severity, easy fix, but it is an unsourced specific.

### 8.7 New official material that the audit could not have weighed

None of the following exists anywhere in `curriculum-research.json`, `sources.js` or the audit, and
all of it is per-module or Year-3-elective specific:

- **Module leaders and tutorial leads** for all four modules (handbook pp14–15).
- **The Year 3 Skills Mapping table** (handbook p9) — six skills × 16 Year 3 modules, giving an
  official per-module emphasis signal that could be cross-checked against what each hub claims to
  develop. Reconstructed from PDF text-placement coordinates; header columns verified by matching
  rotated header x-positions (Communication 212.0 · Working effectively with others 255.6 ·
  Problem-solving and research 322.4 · Data analysis 395.6 · Digital literacy 462.5 · Professional
  skills incl. SDG 509.8) to star x-positions (205.8 / 256.0 / 322.8 / 389.5 / 456.4 / 523.2).
- **A Year-3-elective-specific classification uplift rule** (handbook p22, verbatim): *"An average of
  at least 70% in the five elective modules in year three of the BSc for uplift to 1st class
  classification"*, with 60% → 2:1 and 50% → 2:2. `curriculum-research.json` records the
  7.5/35/57.5 year weights and the 70/60/50/40 boundaries but **not this elective-average uplift
  condition**, which is the single most consequential Year-3-elective rule for a student choosing
  quant electives.
- **Teaching calendar and shape** (handbook pp16, 19): 10-week blocks; 80% minimum attendance
  monitored via the My Imperial Campus app; Autumn 29 Sep – 12 Dec 2025 with a teaching-free
  International Study Trip week commencing 20 Oct; Spring 12 Jan – 20 Mar 2026; Autumn-module exams
  week commencing 5 Jan 2026; Spring-module exams from 27 Apr 2026; Ed Discussion + the Hub as the
  module platforms.
- **Workload split** (spec p5): ~25% scheduled (≈400 h/yr), ~75% independent (≈1,100 h/yr).
- **Elective availability caveat** (spec p9, verbatim): *"The range of electives available in a given
  year is dependent on staff availability (influenced by sabbaticals, retirements and
  resignations)."* The saved `specNotes` paraphrases this; the verbatim wording is stronger.

---

## 9. What is simply not published

For all four modules, Imperial publishes **no**:

- reading list or textbook (nothing in handbook or spec; the only reading statement is programme-level)
- named software or programming language at module level (the R/Python/SQL sentence is the Head of
  Year's Year-3-wide expectation, handbook p6)
- prerequisite — **except BUSI60011**, which names DSA (Y1) and ML (Y2) in its Module Content preamble
- contact-hour breakdown, lecture/tutorial counts, or week-by-week schedule
- exam duration or coursework word count (contrast BUSI60049, which publishes both)
- learning-outcome bullets for BUSI60051 (prose only)

The saved record's `prereqs` for BUSI60050, BUSI60048 and BUSI60051 therefore remain **editorial**,
and should stay labelled that way. Only BUSI60011's are source-supported.
