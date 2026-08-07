# Deep official-source pass — Year 1 modules (BUSI40001–BUSI40012)

**Programme:** BSc Economics, Finance and Data Science (L1N3), Imperial College Business School
**Pass run:** 6 August 2026
**Scope:** the nine credit-bearing Year 1 modules, plus the zero-credit pre-study item BUSI96039
**Rule applied:** official Imperial sources only; nothing quoted that was not actually retrieved;
every fact tagged with the academic year or intake it belongs to.

---

## 1. Fetch log

| # | URL | Status | What it is | Year it describes |
|---|-----|--------|-----------|-------------------|
| S1 | `https://www.imperial.ac.uk/media/imperial-college/study/programme-specifications/icbs/25x2f26/L1N3-BSc-Economics-Finance-and-Data-Science-2025-26.pdf` | **fetched-ok** (403 to a bare client; 200 with a normal browser User-Agent). 11 pages, 266,459 bytes | Programme Specification 2025-26 | **teaching year 2025-26**, cohort "2025-26 entry" |
| S2 | `https://www.imperial.ac.uk/staff/tools-and-reference/quality-assurance-enhancement/programme-information/programme-specifications/` | **fetched-ok** | QA programme-specification directory | current (checked 6 Aug 2026) |
| S3 | `https://imperialcollegelondon.box.com/s/r8nudvdzolozdppcb08zno841e8378kp` → `https://imperialcollegelondon.app.box.com/index.php?rm=box_download_shared_file&shared_name=r8nudvdzolozdppcb08zno841e8378kp&file_id=f_1336683554265` | **fetched-ok**. Server-side filename: `BSc Economics Finance and Data Science Y1 handbook 2025-26.pdf`, 44 pages, 1,230,581 bytes | **Year 1 Programme Handbook 2025-26** | **teaching year 2025-26** |
| S4 | `https://www.imperial.ac.uk/business-school/programmes/programme-information/` | **fetched-ok** | Handbook index page (links to S3) | current |
| S5 | `https://www.imperial.ac.uk/study/courses/undergraduate/economics-finance-data-science/` | **fetched-ok**, 169,218 bytes | Prospectus course page | **2027 entry** (page self-labels "Showing course information for 2027") |
| S6 | `https://www.imperial.ac.uk/study/courses/undergraduate/2026/economics-finance-data-science/` | **fetched-ok** | Prospectus course page | **2026 entry** |
| S7 | `https://www.imperial.ac.uk/business-school/undergraduate/economics-finance-data-science/` | **fetched-ok**, 256,185 bytes | Business School programme page | undated marketing page; faculty list matches 2025-26 module leaders |
| S8 | `https://www.imperial.ac.uk/business-school/undergraduate/economics-finance-data-science/student-experience/` | **fetched-ok** | Student-experience page | undated; **no curriculum content** |
| S9 | `https://efds-timetable.business-degrees.imperial.ac.uk/p/1` | **fetched-ok (unusable)** — Ceros interactive; page returns only the title "BSc Economics, Finance and Data Science Timetable". No timetable text extractable without executing the player. | unknown | — |
| S10 | `https://www.imperial.ac.uk/study/courses/undergraduate/economics-finance-data-science/2026/` | **404** | — | — |
| S11 | `https://www.imperial.ac.uk/media/.../icbs/26x2f27/L1N3-...-2026-27.pdf` (probed) | **404** | — | — |
| S12 | `https://www.imperial.ac.uk/media/.../icbs/24x2f25/L1N3-...-2024-25.pdf` (probed) | **404** | — | — |
| S13 | `https://www.imperial.ac.uk/staff/tools-and-reference/quality-assurance-enhancement/programme-information/programme-handbooks/` | **fetched-ok** | QA handbook page — **templates only**, no EFDS handbook | — |
| S14 | Web search for a public module catalogue carrying `BUSI40001`/`BUSI40008` descriptors, restricted to `imperial.ac.uk` | **no such page exists** — the only hit is S1 | — | — |

### Confirmations about source availability (updates the 2 Aug 2026 record)

- **Still no 2026-27 programme specification for L1N3.** Re-checked on 6 August 2026: the QA
  directory (S2) now shows a "2026/27 entry" tab for several departments (2 `26x2f27` links exist
  site-wide, both Aeronautics), but the Imperial Business School section lists **only `25x2f26`
  PDFs**, and `L1N3` appears exactly once, as the 2025-26 file. The directory states access to
  earlier years requires contacting the Quality Assurance and Enhancement team. *(S2, checked
  6 Aug 2026)*
- **The Year 1 handbook on the public page is still the 2025-26 edition** — proven by the
  server-side filename and by the PDF cover page, which reads "BSc Economics, Finance and Data
  Science / Programme Handbook 2025-26 / Year 1". *(S3, checked 6 Aug 2026)*
- **There is no public Imperial module-descriptor catalogue for BUSI4xxxx codes.** The spec itself
  says so: "The Module Handbook is available via the Hub once the module commences. Module
  descriptions are available in the Programme Handbook." *(S1 p.11)* The Hub (Insendi) is
  authenticated. So S1 + S3 are the *only* official sources of module-level detail, and S3 is the
  only source of descriptions, learning outcomes, content lists and assessment splits.

---

## 2. Programme-level facts not already in `data/curriculum-research.json`

All from the **2025-26** spec (S1) or **2025-26** Year 1 handbook (S3) unless stated.

**Governance and identity (S1)**
- Programme Lead: **Dr Pedro Rosa Dias**. Date of introduction: **October 23**. Date of programme
  specification/revision: **October 25**. Student cohorts covered: **2025-26 entry**.
- Main locations of study: **South Kensington Campus & White City Campus**.
- QAA Subject Benchmark Statements used: **Economics, Finance, Computing**. UK external reference
  points named: BSc Economics (LSE), BSc Finance (LSE), BSc Data Science (LSE), BSc Computer
  Science and Economics (St Andrews), BA Economics (Cambridge).
- Accreditation: EQUIS received 2006, renewal 2030; AACSB International received 2012, renewal 2028.
- **CIMA**: "Exemptions from some Chartered Institute of Management Accountants (CIMA) professional
  examinations are possible through the Accredited degree accelerated route." — relevant to
  BUSI40005 Accounting.

**FHEQ Level 4 (= Year 1) programme learning outcomes (S1 pp.3-4; identical text in S3 p.7)**
Six bullets. The two that matter for this platform:
- "Develop programming skills and the ability to 'data wrangle' and visualise data. Understand and
  implement some commonly used data structures."
- "Use basic statistical and computational techniques **(e.g. using R or Python)** to produce and
  analyse macroeconomic, financial and accounting data…"
These are *programme-level* Year 1 outcomes and are **not** in the saved record at all.

**Entry and admissions**
- 2025-26 spec (S1): A-levels A\*AA with A\* in Mathematics; IB 39 points including 7 in HL
  Mathematics; IELTS 7.0 overall (min 6.5 each); "All applicants will be required to take an
  admissions test."
- **2027 entry (S5)** names the test: "You must sit the **Test of University Admissions (TMUA)**".
  S5 also gives applications:places **13:1 (2025)** and typical offer A\*AA / A\*A\*A.

**Teaching, workload, assessment (S1 pp.4-6)**
- "You are taught through a combination of lectures, tutorials, as well as **computing labs**."
- Each ECTS credit = 25 hours → **1500 hours per academic year**; "around 25% of study time on
  lectures, seminars and other scheduled activity (around 400 hours) and around 75% … independent
  study (around 1100 hours)".
- Assessed coursework examples: problem sets, project reports, oral presentations, poster
  presentations. Examination examples: in class or online tests, final unseen examination.
- Optional additional cost: recommended laptop spec (Intel i5/i7, 8/16GB RAM, 512GB, 13"/15";
  MacBook Pro 13" 16GB/512GB).

**Module-type definitions — the Core/Compulsory distinction (new detail)**
- The **spec** footnote (S1 p.8) defines only Compulsory and Elective, and says both "can be
  compensated". It never defines *Core*.
- The **handbook** (S3 p.17) supplies the missing definition: "Core modules are those which serve a
  fundamental role within the curriculum… **Core modules must therefore be taken and passed in order
  to achieve the degree.**" And (S3 p.22) "**The core Year 1 modules cannot be compensated.**"
- New numeric detail (S3 p.22): "Compensated passes can be awarded for up to a **maximum of 15 ECTS
  credits per credit level**"; compensation normally applies when the module overall is
  **30.00-39.99%**; a resit or resubmission caps the module overall at **40%**.
- ⇒ the saved `specNotes` sentence "Only Year 1's BUSI40001-40003 are labelled Core (must be passed,
  cannot be compensated)" is **correct**, but its authority is the *handbook*, not the spec.

**Year 1 delivery mechanics (S3, 2025-26 only)**
- "Modules on the BSc run in **10-week blocks**." Minimum attendance expectation **80%**.
- Year planner: Welcome Week w/c 29 Sep 2025; Autumn teaching 6 Oct – Fri 12 Dec 2025; **Autumn
  exams w/c 5 Jan 2026**; Spring teaching 12 Jan – Fri 20 Mar 2026; revision week w/c 27 Apr 2026;
  **Spring exams from 4 May 2026 over a two-week period**; Summer term 18 May – Fri 5 June 2026
  ("**All summer term activities in Y1 are compulsory**" — DepSoc Week, First Year Challenge,
  careers workshops); **resits in August**.
- **BUSI96039 Plagiarism Awareness**: pre-study, September 2025, status "Required", **0 ECTS**,
  100% coursework. Examination marks are withheld until the online plagiarism module is completed.
- External examiners for the programme in 2025-26: Dr Antonio Mele (LSE), Dr Malek El Diri (Leeds
  University Business School), Dr Annika Johnson (Bristol University).
- "**Specimen questions are provided ahead of the examination to guide you on content only.** The
  format is subject to change."
- Coursework feedback target: "approximately **15 working days** after the submission deadline".
- Undergraduate generic marking bands (Appendix 1): First — Outstanding **85-100**, Excellent
  **70-84**; Upper Second — Good **60-69**; Lower Second — Satisfactory **50-59**; Third — Pass
  **40-49**; Fail **0-39**. *(This is Imperial's own band structure, which the platform currently
  says it does not mirror.)*
- Y1 support named: Head of Year **Ragvir Sabharwal**; Programme Manager (Years 1 & 2) Demi Rice;
  Programme Coordinator Kuzi Ngaru; Senior Programme Manager Liz Ebdale; Programme Director Edina
  Hamzic-Maguire; contact `efds@imperial.ac.uk`. Academic Advisor (AcAd) group meetings **once per
  term** in Year 1.

**Cohort context (S7, undated marketing page)** — "Class of 2028: 149 students, 53% female students,
26 nationalities". On the normal three-year reading this is the cohort that entered October 2025,
i.e. the Year 1 cohort of 2025-26.

---

## 3. Official Year 1 structure table, per source and per year

| Code | Title | 2025-26 spec (S1) | 2025-26 handbook (S3) | 2026 entry (S6) | 2027 entry (S5) |
|---|---|---|---|---|---|
| BUSI96039 | Plagiarism Awareness | *absent* | Pre-study Sept 2025, Required, 0 ECTS, 100% cw | *absent* | *absent* |
| BUSI40001 | Mathematical Foundations | Core, AU, 7.5 | Autumn, Core, 7.5, 30% cw / 70% exam | Autumn | Autumn |
| BUSI40002 | Probability and Statistics | Core, AU, 7.5 | Autumn, Core, 7.5, 30% / 70% | Autumn ("Probability & Statistics") | Autumn |
| BUSI40003 | Introduction to Data Science | Core, AU, 7.5 | Autumn, Core, 7.5, **40% / 60%** | Autumn | Autumn |
| BUSI40004 | Big Issues in Economics and Finance | Compulsory, AU, 5 | Autumn, Compulsory, 5, 30% / 70% | Autumn | Autumn |
| BUSI40005 | Accounting | Compulsory, SP, 5 | Spring, Compulsory, 5, 30% / 70% | Spring | Spring |
| BUSI40006 | Microeconomics 1 | Compulsory, SP, 7.5 | Spring, Compulsory, 7.5, 30% / 70% | Spring | Spring |
| BUSI40007 | Macroeconomics 1 | Compulsory, SP, 7.5 | Spring, Compulsory, 7.5, **40% / 60%** | Spring | Spring |
| BUSI40008 | Data Structures and Algorithms | Compulsory, SP, 7.5 | Spring, Compulsory, 7.5, **40% / 60%** | Spring | Spring |
| BUSI40012 | Essential Skills 1: Self-awareness and Effective Collaboration | Compulsory, **AU**, 5 | **Spring (Jan–Mar 2026)**, Compulsory, 5, **100% cw / no exam** | **"Autumn, Spring, Summer term"** | **"Autumn, Spring, Summer term"** |
| — | Credit total | 60 | 60 | — | — |

Codes and ECTS values appear **only** in S1 and S3. Neither prospectus page (S5, S6) publishes a
module code, a credit value or a module description — they publish titles grouped by term and
nothing else. This is worth stating plainly because the saved source register credits S5/S7 with
"per-year module listings" and "module descriptions"; the listings are real, the descriptions are not.

---

## 4. Per-module official record

For every module below: **Description**, **Learning Outcomes** and **Module Content** are the
handbook's own section headings, quoted as published in the **2025-26 Year 1 Programme Handbook
(S3)**. Assessment splits likewise. Module leaders are named in S3 and their titles corroborated on
S7. **No Year 1 module publishes prerequisites, reading lists, or contact hours anywhere** — see §6.

---

### BUSI40001 Mathematical Foundations — Core, Autumn, 7.5 ECTS *(2025-26)*

**Module leader (2025-26, S3 p.30):** Harjoat Bhamra, `h.bhamra@imperial.ac.uk`.
Title on S7: "Harjoat S. Bhamra — Professor of Finance". **New — not in the saved record.**

**Description as published (S3 p.30):** "Economics, finance and data science are inherently
quantitative subjects and mathematics and statistics are therefore required to express concepts,
analyse data and develop algorithms for tackling various problems that arise in these fields. For
example, if we want to price an option in finance, analyse an auction in economics or develop a
classification algorithm in data science then we will need tools from mathematics and statistics.
This module aims to introduce you to some of the key mathematics and statistics tools that you will
need. These tools include concepts from linear algebra, multivariable calculus and probability
theory."

**Learning Outcomes as published — there are FOUR, not five (S3 p.30):**
1. "Recognise matrix notation and have a good understanding of some of the main concepts from linear algebra."
2. "Solve basic problems requiring probabilistic thinking."
3. "Solve problems using calculus."
4. "Apply mathematical thinking to key questions in economics and finance."

**Module Content as published (S3 p.30) — three components, ten named items:**
- *Linear Algebra:* linear independence, subspaces, matrix rank, and eigenvectors and eigenvalues.
- *Multivariable calculus:* gradients and Hessians of a function, Taylor's Theorem and convex / concave functions.
- *Real Analysis:* Set Theory and Logic, Numbers (Rationals, Irrationals, Fields, Reals), Sequences, Series and Convergence.

**Assessment (S3 p.30):** 30% In-class Test (coursework); **70% 3-hour Examination**.

**Against the saved record.** Term, credits, status, assessment: exact match. Topics: the saved 11
slugs are all traceable — 9 map one-to-one onto the content list, `linear-independence-and-subspaces`
merges two published items, and two (`foundations-of-probability`,
`modelling-economics-and-finance-problems`) come from the *description* and LO4 rather than the
content list. Learning outcomes: **contradiction** — the record holds five paraphrased outcomes
against four published ones (see §5A).

---

### BUSI40002 Probability and Statistics — Core, Autumn, 7.5 ECTS *(2025-26)*

**Module leader (2025-26, S3 p.31):** Fanyin Zheng, `f.zheng@imperial.ac.uk`.
S7: "Associate Professor of Analytics & Operations". **New.**

**Description as published (S3 p.31):** "This module aims at introducing you to statistics. It builds
on the probability material covered in Mathematical Foundations and covers statistical inference
including the Central Limit Theorem, confidence intervals, hypothesis testing, correlation and linear
regression analysis and maximum likelihood estimation. It provides the basis on which Econometrics
and Data Science module will build in years 2 and 3."

> Note: this sentence is the **only** official statement anywhere of an intra-programme dependency —
> it says explicitly that BUSI40002 builds on BUSI40001. It is a description, not a formal
> prerequisite, but it is the closest official thing to one and it supports exactly one of the
> record's editorial `prereqs` edges.

**Learning Outcomes as published — FOUR (S3 p.31):**
1. "Explain the fundamental principles underlying probability and statistics theory."
2. "Solve basic problems requiring probabilitic and statistical thinking." *(sic — "probabilitic" is the handbook's own typo)*
3. "Apply statistical inference methods, such as confidence intervals and hypothesis testing in data analysis."
4. "Describe the probability and statistics foundations for simple linear regression models used in economics and finance"

**Module Content as published (S3 p.31) — "Topics covered include:"**
Distributions · Inference · Confidence intervals · Hypothesis testing · Correlation and linear
regression analysis. **Five bullets. That is the entire published topic list.**

**Assessment (S3 p.31):** 30% In-class Test (Coursework); 70% 2-hour Examination.

**Against the saved record.** Term/credits/status/assessment: exact match. Learning outcomes:
**contradiction** — record has five, handbook has four; the record's fifth ("Apply maximum likelihood
as a general estimation principle") is not a published outcome, though MLE *is* named in the
description. Topics: the record's 10 slugs expand a 5-bullet list. Eight are traceable
(`central-limit-theorem` and `maximum-likelihood-estimation` from the description); **two are not
published in any official source at all**: `sampling-and-sampling-distributions` and
`point-estimation`.

---

### BUSI40003 Introduction to Data Science — Core, Autumn, 7.5 ECTS *(2025-26)*

**Module leader (2025-26, S3 p.32):** Fintan Nagle, `f.nagle@imperial.ac.uk`.
S7: "Senior Teaching Fellow Business Analytics". **New.**

**Description as published (S3 p.32):** "Data science is an interdisciplinary field that draws on
statistics, computer science and engineering to extract knowledge from structured and unstructured
data-sets across a wide range of application domains. Key problems in data-science include how to
efficiently store and access very large data-sets, exploratory analysis and visualisation of these
data-sets, and the use of statistical and algorithmic approaches to gain actionable insights from
these data-sets. **This module will use the statistical programming language R and the Tidyverse
suite of packages** to explore some of these aspects of data-science. It will focus on exploratory
data analysis (EDA) and visualisation, some aspects of data acquisition and preprocessing, as well as
workflow processes such as the use of Git and GitHub for version control."

**Learning Outcomes as published — FOUR (S3 p.32):**
1. "Apply data wrangling methods to synthesise usable data sets."
2. "Discover patterns and trends from data."
3. "Generate insightful visual representations of data."
4. "Tell informed and coherent stories with data."

**Module Content as published (S3 p.32) — five bullets:**
- "Provide an introduction to programming in R and emphasise good programming techniques"
- "Show how the Tidyverse suite of packages in R can be used to (i) read and pre-process data-sets (ii) slice-and-dice datsets and (iii) create interesting and informative data visualisations." *(sic "datsets")*
- "Show you how to use the R / RStudio integrated development environment (IDE) together with the Markdown markup language to analyse a data-set and 'tell a story' with it."
- "Introduce the Git / Github approach to version control and show you how to use it within the RStudio IDE."
- "Show you how to implement some basic statistical procedures in R."

**Assessment (S3 p.32):** 40% Group Presentation and report (Coursework); 60% 2-hour Examination.

**Stated software/language — the strongest official statement in Year 1.** R, the Tidyverse, the
RStudio IDE, Markdown, Git/GitHub. **R is named five times in five bullets.** There is no mention of
Python anywhere in this module's outline.

**Against the saved record.** Term/credits/status/assessment: exact match. Learning outcomes:
**contradiction** — record has five, handbook has four; the record's fifth ("Manage analysis code
reproducibly using Git, GitHub and Markdown") is content, not a published outcome. Topics: all 11
record slugs are traceable to the description or content list; the word "reproducible" in
`reproducible-reporting-markdown` is an editorial gloss — the handbook says only "the Markdown markup
language".

---

### BUSI40004 Big Issues in Economics and Finance — Compulsory, Autumn, 5 ECTS *(2025-26)*

**Module leader (2025-26, S3 p.33):** Pedro Rosa Dias, `p.rosa-dias@imperial.ac.uk` — also the
Programme Lead named in S1 and, per S7, "Associate Professor of Health Economics — Academic Director,
Undergraduate suite". **New.**

**Description as published (S3 p.33):** "This module introduces you to the use of economics reasoning
and data science tools to address key contemporary issues such as global inequality, the occurrence of
financial crises, climate change and migration. The module will focus on systematising competing
hypotheses to explain these issues and using data to empirically validate or refute them."

**Learning Outcomes as published — FOUR (S3 p.33):**
1. "Apply economic concepts to formulate explanatory hypotheses for real-world issues."
2. "Quantify outcomes and determinants."
3. "Use data to assess the validity of competing explanations adduced for key contemporary issues in economics and finance."
4. "Critically appraise competing explanations for topical contemporary issues by weighing the evidence supporting each of them."

**Module Content as published (S3 p.33) — one sentence, and it is explicitly open-ended:**
"The module will cover **topics such as** global inequality, the occurrence of financial crises,
climate change, migration, Brexit and the COVID-19 pandemic."

**Assessment (S3 p.33):** 30% Group Presentation (Coursework); 70% 2-hour Examination.

**Against the saved record.** Everything structural matches, and this is the one Year 1 module where
the record's outcome *count* is right (4). The record's four LOs are still rewordings, not quotations.
Topics: the record's 11 slugs are all traceable (6 named issues + 5 method topics drawn from the LOs
and description), but the official list is a single "topics such as" clause — **the published content
is expressly non-exhaustive and non-fixed**, which a tickable eleven-item checklist misrepresents as
a closed syllabus.

---

### BUSI40005 Accounting — Compulsory, Spring, 5 ECTS *(2025-26)*

**Module leader (2025-26, S3 p.35):** Jeremy Fernando, `j.fernando@imperial.ac.uk`.
S7: "Senior Teaching Fellow". **New.**

**Description as published (S3 p.35):** "Accounting is the language used to measure and communicate a
firm's economic events to its internal and external stakeholders. A solid understanding of this
language is one of the building blocks of business. The main aim of this module is to ensure that you
have a good understanding of what information is disclosed through financial statements, how these
financial statements are prepared and how the information can be used for both internal and external
uses. We will discuss principles and practices of financial accounting and key concepts underlying
corporate financial statements (the balance sheet, income statement, and statement of cash flows). We
will address the principal accounting rules and conventions used to record the most common and
significant transactions of a firm. And we will use financial statements to assess a company's
performance and financial position. We will also use financial information to help inform senior
decision-makers within an organisation make production and sales decisions, both in the long-term and
short-term."

**Learning Outcomes as published — FOUR (S3 p.35):**
1. "Prepare and interpret key financial statements, including the balance sheet, income statement, and statement of cash flows, for both external financial reporting and internal decision-making purposes."
2. "Evaluate a company's financial performance and position using financial statements, ratio analysis, and other non-statutory information for both external reporting and internal decision-making."
3. "Apply the rules and conventions of financial statements."
4. "Discuss the application of different cost analysis techniques and discounting in short-run and long-run management decisions."

**Module Content as published (S3 p.35) — six bullets:**
- "Construction and interpretation of the three main financial statements: balance sheet, income statement and statement of cash flows."
- "Recording common and significant transactions, including dealing with depreciation, accruals and prepayments, bad and doubtful debts, non-current asset disposals, writing down inventory."
- "Annual report and ratio analysis to assess a company's performance and financial position."
- "Application of cost volume profit analysis to product sales and production decisions."
- "Financial planning in the form of budgets."
- "Long-term business investment decisions, in the form of discounted cash flow techniques."

**Assessment (S3 p.35):** 30% In-Class Test (Coursework); 70% 2-hour Examination.

**Against the saved record.** Structure and assessment match. LO count matches (4) but wording is
paraphrase; note the record's LO2 ("Record common business transactions using standard reporting rules
and conventions") fuses a *content* bullet into what is officially the terser LO3 "Apply the rules and
conventions of financial statements". Topics: all 11 record slugs are traceable to the six bullets;
the only added vocabulary is "**double-entry**" in `double-entry-bookkeeping` — the handbook says
"Recording common and significant transactions" and never uses the phrase "double-entry".

**Related official fact not in the record:** CIMA exemptions via the accredited-degree accelerated
route (S1 p.4) — the only professional-body link the programme claims, and it lands on this module.

---

### BUSI40006 Microeconomics 1 — Compulsory, Spring, 7.5 ECTS *(2025-26)*

**Module leader (2025-26, S3 p.36):** Cloda Jenkins, `c.jenkins@imperial.ac.uk`.
S7: "Professor of Teaching in Economics — Associate Dean (Education Pedagogy and Innovation)". **New.**

**Description as published (S3 p.36):** "In this module we combine theoretical models and data analysis
to consider a mix of microeconomics questions. You will learn concepts and models, how to use them to
solve theoretical problems and how to apply them to real world situations. **Topics covered vary but
can include, for example,** evaluating how households make decisions about how many hours to work,
exploring the outcomes of strategic interactions and how the rules of the game can affect those
outcomes, examining pricing decisions of firms with and without market power and analysing situations
where government intervention is needed in markets."

**Learning Outcomes as published — FIVE (S3 p.36):**
1. "Apply suitable theoretical frameworks to analyse producer and consumer decisions in different contexts."
2. "Analyse the effect of economic policy in shaping consumer and producer decisions."
3. "Identify and apply an appropriate solution methodology for microeconomic problems."
4. "Reason using a combination of analytical techniques, diagrammatic analysis and verbal reasoning."
5. "Critically discuss the strengths and limitations of different models."

**Module Content as published (S3 p.36) — six bullets:**
- "Doing the Best You Can – making optimal decisions when there are constraints"
- "Strategic interactions and social dilemmas"
- "Strategic interactions and the rules of the game"
- "The firm and its customers"
- "Markets with many buyers and sellers"
- "Market success and market failure"

**Against the saved record.** Structure, LO count (5) and assessment (20% Group Project / 10% Peer
review / 70% 2-hour Examination) all match. Two things the record does not capture:
1. **The official description states the syllabus is variable** — "Topics covered vary but can include,
   for example, …". Five of the record's eleven topics (`labour-supply-decisions`,
   `pricing-and-market-power`, `government-intervention`, plus the LO-derived
   `evaluating-policy-effects` and `model-critique`) sit on that explicitly-variable sentence, not on
   the fixed six-bullet content list.
2. **The six published bullets are, near-verbatim, CORE Econ unit titles** ("Doing the best you can",
   "Social interactions", "The firm and its customers", "Markets with many buyers and sellers",
   "Market successes and failures"). The audit at `FULL_CURRICULUM_FIDELITY_AUDIT.md` already
   *suspects* a CORE-style syllabus and correctly says no source claims it. That remains true — but
   the wording match is now quotable evidence, and it should be recorded as a strong inference with
   its basis, not as an unsupported hunch.

---

### BUSI40007 Macroeconomics 1 — Compulsory, Spring, 7.5 ECTS *(2025-26)*

**Module leader (2025-26, S3 p.37):** David Miles, `d.miles@imperial.ac.uk`.
S7: "Professor of Financial Economics". **New.**

**Description as published (S3 p.37):** "This is the first module of the programme which is entirely
devoted to macroeconomics. You will learn about different aspects of the macroeconomy, such as GDP,
inflation, unemployment and what drives growth in output and incomes. There will be much attention
paid to understanding the causes of differences in average incomes across countries. The models
introduced in the module will help you answer questions about why negative macroeconomic events such
as recessions and crises occur, what causes them and how they might be avoided. The module will also
help understanding of the impacts of government fiscal decisions on taxing and spending and of central
banks' monetary policies"

**Learning Outcomes as published — FIVE (S3 p.37):**
1. "Understand macroeconomic systems and the way they work"
2. "Undertake comparative statics analysis and use probability and calculus to solve and analyse macroeconomic models"
3. "Outline the determinants and measurement of national income and its components (in the short and long run; as well as in open and closed economies), inflation and unemployment, business cycle fluctuations and economic growth"
4. "Understand the connections between macroeconomics and financial markets and the role of expectations and risk."
5. "Describe how the main macroeconomic models inform how economies respond to major events."

**Module Content as published (S3 p.37) — six grouped bullets:**
- "What is macroeconomics? Aggregate macroeconomic variables: output, consumption, inflation and unemployment"
- "National Accounts, Economic Measurement and Data"
- "Economic Growth – the Solow Model **and beyond**"
- "Goods and Financial Markets, Consumption, Savings, The updated IS-LM Model, Labor Markets, Unemployment, The AS-AD Model"
- "The Phillips Curve, Inflation, Nominal Money Growth, Interest Rates"
- "Expectations and Risk -- Links between Macroeconomics and Financial Markets Monetary and Fiscal Policy"

**Assessment (S3 pp.37-38):** 20% In-Class tests (Coursework); 20% Group Presentation and Report
(Coursework); 60% 2-hour Examination. *(Handbook structure table p.18 gives the rolled-up 40% / 60%.)*

**Against the saved record.** The best-matched module in Year 1. All five LOs correspond one-to-one to
the published five (reworded but not invented). All 14 topic slugs are traceable: 12 unpack the six
grouped bullets, and `cross-country-income-differences` and `recessions-and-crises` come from the
description. Only losses: the record's `solow-growth-model` title drops the published "**and beyond**",
and LO2's explicit "use **probability** and calculus" is softened in the record.

**Note:** LO2 is the only Year 1 learning outcome that names a specific mathematical prerequisite
capability ("use probability and calculus"). That is the official basis for the record's editorial
`prereqs` edge from BUSI40001/BUSI40002 into BUSI40007 — worth citing rather than leaving it as pure
inference.

---

### BUSI40008 Data Structures and Algorithms — Compulsory, Spring, 7.5 ECTS *(2025-26)*

**Module leader (2025-26, S3 p.39):** Ryan Cory-Wright, `r.cory-wright@imperial.ac.uk`.
S7: "Assistant Professor of Analytics and Operations". **New.**

**Description as published (S3 p.39):** "This module introduces you to the design of algorithms and
data structures for computational problem solving. The design of efficient computational methods for
sifting through large data sets lies at the core of modern technological innovation ranging from search
engines and social networks to healthcare, energy and finance. The module will familiarise you with key
algorithm design paradigms and central concepts of computational complexity and running-time analysis.
You will develop a working knowledge of basic algorithms (for problems such as search, sorting, and
shortest paths) and data structures, along with the necessary programming constructs.
The module will also serve as an introduction to the Python programming language, with the goal of
becoming proficient in organising and writing medium-sized programs for practical problem-solving. The
module will also cover debugging and good programming practices."

**Learning Outcomes as published — FOUR (S3 p.39):**
1. "Understand basic algorithms (such as search, sorting, and shortest paths) and data structures (such as arrays, lists, and graphs) and their representation in a programming language."
2. "Summarise why and how we analyse the efficiency of algorithms and data structures, as well as the workings of basic algorithms for problems like sorting, sorting and shortest paths." *(sic — "sorting, sorting" is the handbook's own duplication)*
3. "Describe the process of moving from a problem statement to formulating a computational solution method."
4. "Read, design, and implement medium-sized programs in Python."

**Module Content as published (S3 pp.39-40) — seven bullets:**
- "Algorithms and computational thinking"
- "Search and sorting algorithms;"
- "Data structures such as arrays, lists and graphs"
- "Representing networks with graph data structures; shortest-path problems"
- "Core programming concepts in Python including operators, variables, types, conditions, loops, functions, collections, file operations, exceptions, classes and object-oriented programming, the Python standard library"
- "Good programming practices and debugging"
- "Python data analytics libraries including numpy, pandas, matplotlib."

**Assessment (S3 p.40):** 20% Individual Problem Sets (Coursework); 20% Individual Tutorial Hand-In
(Practical); 60% 2-hour Examination. *(Structure table p.18: 40% / 60%.)*

**Stated software/language:** Python, plus numpy, pandas, matplotlib. Explicit. **`operators` is a
published Python topic that the record's `python-core-programming` slug title omits** — a trivial gap,
recorded for completeness.

**Against the saved record.** Structure, assessment and all four LOs correspond. All 13 topic slugs
traceable; `computational-complexity` comes from the description and LO2 rather than the content list
(the content list does not name complexity separately).

---

### BUSI40012 Essential Skills 1: Self-awareness and Effective Collaboration — Compulsory, 5 ECTS

**Module leader (2025-26, S3 p.41):** Maria Farkas, `m.farkas@imperial.ac.uk`.
S7: "Principal Teaching Fellow in Diversity and Inclusion — Academic Lead (Values and Culture)". **New.**

**Term — three official sources disagree. Do not merge them.**
- **2025-26 spec (S1 p.8): Autumn (AU).**
- **2025-26 handbook (S3): Spring.** Three independent places, not just a timetable:
  (a) the Year 1 Structure table, p.18, rows grouped under "Spring (Jan – Mar 2026)";
  (b) the Skills Mapping grid, p.10, which lists "BUSI40012 - Essential Skills 1" under **"Term 2"**;
  (c) the module outline itself sits inside the "**Spring Module Outlines**" section (pp.34-41).
  The 2 Aug 2026 record describes this as a *timetable* conflict; it is stronger than that — the
  handbook's own structure table places it in Spring.
- **2026 entry (S6) and 2027 entry (S5): "Autumn, Spring, Summer term."**

**Handbook page-34 anomaly, confirmed exactly as the record describes it.** The Spring Module Outlines
contents list on p.34 reads "**BUSI40009 Essential Skills 1: Creative Problem Solving**", while the
outline that follows on p.41 is "**BUSI40012 Essential Skills 1: Self-awareness and Effective
Collaboration**", and every structural table in S1 and S3 uses BUSI40012 with the Self-awareness title.
The p.34 line is a stale heading. (Note the Year 2 module is renamed "Essential Skills 2: Creative
Problem Solving" on both S5 and S6, which is plainly where that stray title came from.)

**Description as published (S3 p.41):** "This module focuses on the art of self-management and its
vital role in achieving success at work. You will learn how self-awareness, emotional regulation, and
effective communication can help you better understand yourself and others, resolve conflict, and build
stronger workplace relationships. The module equips you with practical tools and techniques to manage
your emotions so they work for you—not against you—when interacting with colleagues, clients, and
stakeholders. These skills are highly valued by employers and can set you apart in job searches and
internships."

**Learning Outcomes as published — FIVE (S3 p.41):**
1. "Describe how emotional intelligence differs from 'traditional' intelligence, as well as how it can be used to develop relationships and guide self-development"
2. "Identify the significance of self-awareness in collaboration, emotional regulation, and leadership."
3. "**Develop a better awareness of your self.**"
4. "Utilise a variety of communication tools related to challenging conversations, feedback, and networking."
5. "Explain how emotional regulation, self-awareness, and collaboration skills improve performance in the workplace and how they can be applied in various organisational settings."

**Module Content as published (S3 p.41) — "Topics covered in this module MAY include:" — SEVEN bullets:**
- "Self awareness, emotional intelligence and performance"
- "The impact of personality types on working style"
- "Understanding and developing empathetic capabilities"
- "How to effectively give and invite feedback"
- "Understanding what social identity theory (SIT) is and why it matters"
- "Values, and the impact differing values can have on communication and decision making"
- "How to manage challenging conversations for more effective collaboration"

**Assessment (S3 p.41):** 15% In-class activities; 35% Individual reflective journal entries; 20%
Individual peer review of reflective journal; 30% Group Project. **Exact match** to the record — and
the p.18 structure table independently confirms 100% coursework / no exam.

**Against the saved record.** Assessment: perfect. LO count matches (5) but the record's LO3 ("Deepen
awareness of your own values, personality and working style") substantially *expands* the published
"Develop a better awareness of your self." Topics: **the record lists 10 against seven published,
and the published seven are prefixed "may include"**. Of the three extras: `emotional-regulation-at-work`
and `networking-and-relationships` are traceable to the description and LO4; **`reflective-practice` [CORRECTION, Phase 6 verification 8 Aug 2026: emotional-regulation traces to the description and LOs 2 and 5, not LO4; networking alone traces to LO4. The ES1 hub callout has been corrected.]
("Reflective practice and journaling") is traceable to nothing but the assessment line** — it is not in
the content list, the LOs, or the description.

---

## 5. Contradictions with the saved record

### 5A. Learning outcomes are paraphrases, and three modules have an outcome too many — **material**

`data/curriculum-research.json` presents `learningOutcomes` as official. They are not verbatim in any
Year 1 module, and in three modules the *count* is wrong:

| Module | Official LO count (S3, 2025-26) | Saved record LO count | Extra outcome in the record |
|---|---|---|---|
| BUSI40001 | **4** | 5 | "Recognise and exploit convexity and concavity in optimisation settings" (this is *content*, not a published outcome) |
| BUSI40002 | **4** | 5 | "Apply maximum likelihood as a general estimation principle" (MLE is in the description, not the LOs) |
| BUSI40003 | **4** | 5 | "Manage analysis code reproducibly using Git, GitHub and Markdown" (content, not a published outcome) |
| BUSI40004 | 4 | 4 | — (wording still paraphrased) |
| BUSI40005 | 4 | 4 | — (record's LO2 imports a content bullet) |
| BUSI40006 | 5 | 5 | — |
| BUSI40007 | 5 | 5 | — |
| BUSI40008 | 4 | 4 | — |
| BUSI40012 | 5 | 5 | — (record's LO3 expands "Develop a better awareness of your self.") |

Worked example — BUSI40001, official vs saved, side by side:

| Official (S3 p.30) | Saved record |
|---|---|
| "Recognise matrix notation and have a good understanding of some of the main concepts from linear algebra." | "Manipulate matrices confidently and apply core linear algebra concepts such as rank, independence and eigenvalues" |
| "Solve basic problems requiring probabilistic thinking." | "Solve elementary problems that call for probabilistic reasoning" |
| "Solve problems using calculus." | "Apply single- and multivariable calculus techniques, including gradients, Hessians and Taylor approximations" |
| — | "Recognise and exploit convexity and concavity in optimisation settings" |
| "Apply mathematical thinking to key questions in economics and finance." | "Translate questions from economics and finance into precise mathematical form" |

The rewrites are not *wrong* about the module — they are a defensible, better-specified reading. The
defect is provenance: they are presented, and audited, as official text.

### 5B. Topic lists are editorial expansions of much shorter published lists — **material**

`curriculum.uncertainties` currently flags only Essential Skills 2, the Final Project modules and
I-Explore as having inferred topics, which implies the Year 1 lists are handbook-authoritative. The
expansion ratios:

| Module | Published content items | Saved topic slugs | Slugs not on the published content list |
|---|---|---|---|
| BUSI40001 | 10 | 11 | 2 (both traceable to description/LO) |
| BUSI40002 | **5** | 10 | 5 — of which **2 are unpublished anywhere**: `sampling-and-sampling-distributions`, `point-estimation` |
| BUSI40003 | 5 bullets | 11 | 0 unpublished (all inside the five bullets/description) |
| BUSI40004 | **1 sentence, "topics such as"** | 11 | 5 method topics from LOs/description |
| BUSI40005 | 6 | 11 | 0 unpublished; "double-entry" is added vocabulary |
| BUSI40006 | 6, plus a "topics covered **vary**" sentence | 11 | 5, all on the explicitly-variable sentence |
| BUSI40007 | 6 grouped | 14 | 2 (description) |
| BUSI40008 | 7 grouped | 13 | 1 (description/LO) |
| BUSI40012 | **7, "may include"** | 10 | 3 — of which **1 is unpublished anywhere**: `reflective-practice` |

Three modules — BUSI40004, BUSI40006, BUSI40012 — publish content lists that are **expressly
non-exhaustive or variable** ("topics such as", "Topics covered vary but can include, for example",
"Topics covered in this module may include"). The record and the site render all three as fixed,
closed, tickable checklists.

### 5C. Term of BUSI40012 — the handbook evidence is stronger than recorded — **moderate**

Recorded as "the spec places it in Autumn (used here), but the 2025-26 handbook *timetable* teaches it
in Spring". In fact the 2025-26 handbook places it in Spring in its **structure table**, its **skills
map**, and its **module-outline section ordering** — the timetable is the fourth of four. Meanwhile
both prospectus pages (2026 and 2027 entry) say "Autumn, Spring, Summer term". Keeping the spec's AU is
still a defensible authority rule, but the uncertainty note understates the counter-evidence.

### 5D. `data/sources.js` over-credits the two web pages — **minor but factual**

- The register says the course page (S5) supplied "per-year module listings, entry requirements,
  teaching approach" — accurate.
- The register says the Business School EFDS page (S7) supplied "**Module descriptions** and programme
  framing". S7 publishes **no module descriptions**. It publishes subject-area framing paragraphs
  (Economics / Finance / Data Science), an assessment-types list, and module *titles*. Every module
  description in the record came from S3, the handbook.
- **S7 currently states "You will complete eight compulsory modules in your first year" and lists
  eight**, omitting Essential Skills 1 — contradicting S1, S3, S5 and S6, all of which say nine. S7 is
  simply stale on this point. Worth recording so nobody "corrects" the record toward eight.

### 5E. Things the record got right, re-verified

Term, ECTS, Core/Compulsory status and the **assessment split of all nine modules** match the handbook
exactly, including the four-way Essential Skills 1 split and the coursework/exam rollups in the
structure table (40/60 for BUSI40003, BUSI40007, BUSI40008; 30/70 for the rest; 100% coursework for
BUSI40012). The BUSI96039 note, the BUSI40009 typo note, and the "only 2025-26 spec is public" note all
hold as of 6 August 2026.

---

## 6. What Imperial does **not** publish for Year 1 (verified absent, not merely unfound)

Searched the full text of S1 (11pp) and S3 (44pp) plus S5–S7:

- **No prerequisites.** The strings "prerequisite" / "pre-requisite" do not occur in the Year 1
  handbook or the spec. The only official dependency statements are prose: BUSI40002 "builds on the
  probability material covered in Mathematical Foundations", and BUSI40007's LO2 "use probability and
  calculus". Everything else in the record's `prereqs` remains editorial — correctly flagged already.
- **No reading lists, no textbooks.** The strings "reading list", "textbook" and "Reading" (as a
  heading) do not occur. S1 p.11: "The Module Handbook is available via the Hub once the module
  commences." So per-module reading exists only behind authentication.
- **No per-module contact hours.** Only the programme-level 25% / 75% split and the "10-week blocks"
  statement.
- **No per-module ILO-to-assessment mapping, no lecture schedule, no exam paper format** beyond
  duration and the note that specimen questions are issued "to guide you on content only".
- **No software named for six of nine modules.** Only BUSI40003 (R, Tidyverse, RStudio, Markdown,
  Git/GitHub) and BUSI40008 (Python, numpy, pandas, matplotlib) name tools, plus the programme-level
  "(e.g. using R or Python)". BUSI40001, 40002, 40004, 40005, 40006, 40007 and 40012 name none.

**One genuinely new per-module official artefact: the Skills Mapping grid (S3 p.10).** It attributes
six employability skills — Communication; Working effectively with others; Problem-solving and
research; Data analysis; Digital literacy; Professional skills including awareness of SDG goals — to
each Year 1 module by a star grid. Four modules carry all six stars: **Introduction to Data Science,
Big Issues in Economics and Finance, Macroeconomics 1, Data Structures and Algorithms**. The other five
carry partial sets. *Caveat: the exact column-to-star alignment for the partial rows cannot be
recovered reliably from PDF text extraction — the four all-six rows are unambiguous, the partial rows
would need the rendered table to attribute confidently. Do not encode the partial rows from this pass.*

---

## 7. Effect on `docs/FULL_CURRICULUM_FIDELITY_AUDIT.md`

Findings 5A and 5B change fidelity judgements. The audit's per-module "Provenance of what is taught"
paragraphs repeatedly certify the learning outcomes and topic lists as official, verbatim handbook
content. Specifically:

1. **Line 264 (Mathematical Foundations)** — "the 11 official topics, **the five learning outcomes** and
   the 30/70 assessment split are all reproduced verbatim from `data/curriculum-research.json`, which
   the verification note ties to the 2025-26 Year 1 Programme Handbook." The handbook publishes **four**
   outcomes, and none of the five in the JSON is a quotation. The chain "page ⇢ JSON ⇢ handbook" is
   verbatim only in its first link. This module currently carries the audit's only **"matches / Strong
   fidelity"** verdict; the scope claim under it needs restating.
2. **Line 138 (Accounting)** — "4 LOs **verbatim**". Count right, wording paraphrased; LO2 imports a
   content bullet.
3. **Line 201 (Essential Skills 1)** — "all 5 LOs verbatim, all 10 topic slugs … match … exactly. **Note
   the topic list here is NOT flagged as inferred … so the 10 slugs carry full handbook authority.**"
   That inference is unsound: the handbook publishes **seven** topics prefixed "may include", one of the
   record's ten (`reflective-practice`) appears in no official text, and the LOs are paraphrase.
4. **Lines 243, 285, 330-style provenance paragraphs (Macroeconomics 1, Microeconomics 1 and the
   Year 2/3 equivalents)** — "all 5 LOs verbatim, all N topic slugs" should read "all N LOs
   *correspond to* the published N" for those modules where the count is right.
5. **Line 285 (Microeconomics 1)** — the audit says the CORE-Econ resemblance "supports the inference …
   but the platform does not claim this and neither do the sources." Now upgradeable to a documented
   observation: the handbook's own six content bullets are near-verbatim CORE unit titles (§4,
   BUSI40006). Also add that the official description says topics **vary**.
6. **Line 224 (Introduction to Data Science, "MATERIALLY MISALIGNED")** — this verdict **stands and
   hardens**. The R→Python substitution is not a swap of an unstated convention: the handbook names R
   five times in five content bullets, names the Tidyverse, names the RStudio IDE, and the module's LOs
   sit on top of that toolchain. The programme-level Level 4 outcome "(e.g. using R or Python)" gives
   the substitution *some* cover at programme level but none at module level. Quote the bullets in the
   disclosure.
7. **New, applies to BUSI40004, BUSI40006, BUSI40012** — these three modules' published content lists
   are explicitly open-ended ("topics such as" / "vary but can include" / "may include"). Any place the
   site presents them as a closed, completable checklist overstates official structure. This is a
   distinct over-trust mechanism from the "thin coverage" one the audit already tracks.
8. **Grade bands** — the audit notes the platform's bands are not Imperial's. Imperial's actual
   undergraduate bands are now on record (§2, from S3 Appendix 1) if the platform wants to mirror them.

---

## 8. One-line summary

The 2025-26 spec and Year 1 handbook were both retrieved in full and confirm every structural fact in
the saved record (codes, titles, terms, ECTS, Core/Compulsory status, all nine assessment splits) plus
a large body of new context — nine named module leaders, exam durations, the 15-ECTS compensation cap,
the term calendar, Imperial's own marking bands, and R/Python attribution — but they also show that the
record's **learning outcomes are paraphrases** (with an invented fifth outcome in BUSI40001, 40002 and
40003) and that its **topic lists are editorial expansions** of published lists that are, in three
modules, expressly non-exhaustive.
