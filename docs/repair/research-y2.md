# Deep official-source research pass — Year 2 (BUSI50001–BUSI50009)

**Scope:** Imperial College London, BSc Economics, Finance and Data Science (L1N3), Year 2 /
FHEQ Level 5 — all nine modules BUSI50001–BUSI50009.
**Research date:** 6 August 2026. **Sources used:** official Imperial College London and Imperial
College Business School web properties only.
**Baseline compared against:** `data/curriculum-research.json` (extraction of 2 August 2026) and
`docs/FULL_CURRICULUM_FIDELITY_AUDIT.md`.

---

## 0. Fetch log — every URL attempted, with status

Note on method: `www.imperial.ac.uk` returns **HTTP 403 to default agents**. All fetches below used
a standard desktop browser User-Agent; without it every Imperial page 403s. This matters for
reproducibility of any future pass.

| # | URL | Status | What it gave |
|---|---|---|---|
| 1 | `https://www.imperial.ac.uk/media/imperial-college/study/programme-specifications/icbs/25x2f26/L1N3-BSc-Economics-Finance-and-Data-Science-2025-26.pdf` | **fetched-ok** (11 pp, 266,459 B, sha256 `f2ba358d…`) | 2025-26 programme spec; Year 2 structure table; Level 5 programme learning outcomes |
| 2 | `https://www.imperial.ac.uk/staff/tools-and-reference/quality-assurance-enhancement/programme-information/programme-specifications/` | **fetched-ok** | 2026/27-entry EFDS spec still `*Programme specification is in development` |
| 3 | `.../programme-specifications/icbs/26x2f27/L1N3-BSc-Economics-Finance-and-Data-Science-2026-27.pdf` | **404** | no 2026-27 spec published |
| 4 | `.../programme-specifications/icbs/24x2f25/L1N3-BSc-Economics-Finance-and-Data-Science-2024-25.pdf` | **404** | no 2024-25 spec published |
| 5 | `https://www.imperial.ac.uk/study/courses/undergraduate/economics-finance-data-science/` | **fetched-ok** | live prospectus page — now serves **2027 entry** |
| 6 | `.../undergraduate/economics-finance-data-science/2026/` | **404** | — |
| 7 | `.../undergraduate/economics-finance-data-science/2027/` | **404** | — |
| 8 | `https://www.imperial.ac.uk/study/courses/undergraduate/2026/economics-finance-data-science/` | **fetched-ok** | genuine archived **2026-entry** page |
| 9 | `https://www.imperial.ac.uk/study/courses/undergraduate/2025/economics-finance-data-science/` | **200 but redirects** to #5 | **not** an archived 2025-entry page |
| 10 | `https://www.imperial.ac.uk/study/courses/undergraduate/2027/economics-finance-data-science/` | **200 but redirects** to #5 | same live page |
| 11 | `https://www.imperial.ac.uk/study/courses/undergraduate/2028/economics-finance-data-science/` | **404** | no 2028-entry page yet |
| 12 | `https://www.imperial.ac.uk/business-school/undergraduate/economics-finance-data-science/` | **fetched-ok** | Year 2 module names only |
| 13 | `.../economics-finance-data-science/curriculum/` | **404** | no such sub-page exists |
| 14 | `.../economics-finance-data-science/student-experience/` | **fetched-ok** | no module-level content |
| 15 | `https://www.imperial.ac.uk/business-school/programmes/programme-information/` | **fetched-ok** | handbook links (Box) |
| 16 | `https://imperialcollegelondon.box.com/s/6faqntl4xwxil7z7jbfb4ra5h00npum3` → `app.box.com/index.php?rm=box_download_shared_file&shared_name=…&file_id=f_2030679807900` | **fetched-ok** (45 pp PDF, 1,281,183 B, sha256 `399657d3…`) | **EFDS Programme Handbook 2025-26 — Year 2**; the single richest source |
| 17 | `https://efds-timetable.business-degrees.imperial.ac.uk/` | **fetched-ok** | Ceros embed shell only; no text |
| 18 | `https://view.ceros.com/imperial-college/bsc-economic-finance-data-science-3` + `https://media.ceros.com/imperial-college/doc-version-json/v11/experience-version-67cec009777d3.js` | **fetched-ok** | Imperial-authored "Your learning journey"; Year 2 prose. Third-party host, undated |
| 19 | `https://www.imperial.ac.uk/study/apply/course-changes/` | **fetched-ok** | generic College-wide change policy, nothing EFDS-specific |
| 20 | `https://www.imperial.ac.uk/business-school/blogs/student-blog/year-two-wisdom-bsc-economics-finance-and-data-science/` | **fetched-ok** | Imperial-published **student blog** (26 Sep 2024). **Contains no curriculum detail** — advice only. Not used as evidence |

**Not found anywhere:** a public Imperial module catalogue or per-module descriptor page for any
BUSI5xxxx code. The Business School publishes no per-module web page for Year 2; the only
module-level descriptors in the public domain are the handbook outlines (#16).

---

## 1. Year-attribution frame (read this before any fact below)

Three distinct official records now exist, and they must not be merged:

| Record | What it describes | Year 2 label for BUSI50007 | Year 2 term for BUSI50007 |
|---|---|---|---|
| **Programme Specification 2025-26** (#1) — "Student cohorts covered by specification: 2025-26 entry" | 2025-26 entry cohort | "Essential Skills 2: Emotional Intelligence in the Workplace" | `AU/SP` |
| **Year 2 Programme Handbook 2025-26** (#16) — teaching year 2025-26, i.e. the 2024-entry cohort's Year 2 | **academic year 2025-26 as actually taught** | "Essential Skills 2: Emotional Intelligence in the Workplace" | Spring (structure table, module-outline section, and year planner all agree) |
| **Prospectus, 2026 entry** (#8) and **2027 entry** (#5) | intakes starting Oct 2026 / Oct 2027 | "Essential Skills 2: Creative Problem Solving" | "Autumn, Spring, Summer term" |

The handbook is the only source that describes a **teaching year** rather than an **intake**. It is
the correct authority for what a Year 2 student actually sits in 2025-26.

**Re-verified 6 Aug 2026, one year on from the last pass:** there is still **no published 2026-27
programme specification** for L1N3. Imperial's QA directory lists a 2026/27-entry column for
"BSc Economics, Finance and Data Science" carrying the footnote *"Programme specification is in
development."* The URL-pattern probe (#3) 404s. The saved record's claim on this point still holds.

---

## 2. Structural facts (2025-26) — confirmed, no change

Both #1 and #16 print the identical Year 2 table. Every code, title, status, term and ECTS value in
`data/curriculum-research.json` for Year 2 is **confirmed correct**. Credit total 60 ECTS.

Spec footnote, quoted verbatim (#1 p.8): *"Compulsory modules are those which are designated as
necessary to be taken as part of the programme syllabus. Compulsory modules can be compensated."*
No Year 2 module is labelled Core in either document.

Handbook header (#16 p.18): *"There are no elective modules in Year 2. The modules are designed to
provide a theoretical and practical grounding in all three subject areas of the degree."*

### Assessment splits — all nine confirmed against a second, independent table

The handbook's Year 2 structure table (#16 pp.18–19) gives a coursework/exam split per module,
independent of the per-module outlines. Both agree with each other **and** with the saved record:

| Code | Structure table (CW/Exam) | Module outline detail | Saved record |
|---|---|---|---|
| BUSI50001 | 30% / 70% | 30% Group Presentation; 70% 2-hour Exam | ✅ match |
| BUSI50002 | 25% / 75% | 25% Group Presentation; 75% 2-hour Exam | ✅ match |
| BUSI50003 | 30% / 70% | 30% Group Problem Sets; 70% 2-hour Exam | ✅ match |
| BUSI50004 | 20% / 80% | 10% Group Project; 10% Individual Problem Sets; 80% 2-hour Exam | ✅ match |
| BUSI50005 | 30% / 70% | 10% In-class quizzes; 20% Group Problem Sets; 70% Exam | ✅ match |
| BUSI50006 | 30% / 70% | 30% Individual Essay-Based Tasks with Programming; 70% 2-hour Exam | ✅ match |
| BUSI50007 | **100% / N/A** | 15% in-class activities; 35% individual reflective journal; 20% individual peer review of journal; 30% group project | ✅ match |
| BUSI50008 | 30% / 70% | 30% Group Written Assignment; 70% 2-hour Exam | ✅ match |
| BUSI50009 | 30% / 70% | 30% In-class test; 70% 2-hour Exam | ✅ match |

**No contradiction was found in any Year 2 assessment weighting.** This is the strongest
confirmation the saved record receives in this pass.

---

## 3. NEW official evidence not in `data/curriculum-research.json`

### 3.1 Module leaders — nine names and Imperial emails, entirely absent from the project

Source: Year 2 Programme Handbook 2025-26 (#16), module-outline pages 31–42. Academic year 2025-26.
Grepping the repository confirms none of these names appears anywhere in the project (the only hits
are false positives: "Lieberman" in an OR reading list and "Farkas' lemma" in a KKT lesson).

| Code | Module | Module leader (2025-26) | Email as printed |
|---|---|---|---|
| BUSI50001 | Microeconomics 2 | **Tommaso Valletti** | t.valletti@imperial.ac.uk |
| BUSI50002 | Econometrics 1 | **Simon Quinn** | simon.quinn@imperial.ac.uk |
| BUSI50003 | Machine Learning | **Jonas Lieber** | j.lieber@imperial.ac.uk |
| BUSI50004 | Corporate Finance and Capital Markets | **Franklin Allen** | f.allen@imperial.ac.uk |
| BUSI50005 | Operations Research | **Kalyan Talluri** | kalyan.talluri@imperial.ac.uk |
| BUSI50006 | Databases and Cloud Computing | **Fintan Nagle** | f.nagle@imperial.ac.uk |
| BUSI50007 | Essential Skills 2 | **Maria Farkas** | m.farkas@imperial.ac.uk |
| BUSI50008 | Macroeconomics 2 | **John Finlay** (email prints as `r.finlay@…`) | r.finlay@imperial.ac.uk |
| BUSI50009 | Econometrics 2 | **Ragvir Sabharwal** | r.sabharwal23@imperial.ac.uk |

This is materially useful: knowing that Kalyan Talluri (revenue management) leads OR, and Franklin
Allen leads Corporate Finance, tells you which textbook tradition each module is likely to follow —
a better-grounded basis for the platform's textbook inference than generic subject convention.

### 3.2 Programme-level FHEQ Level 5 learning outcomes — never captured

Six programme-level Level 5 outcomes are printed in both #1 (pp.3–4) and #16 (p.9). The saved
`rawSpec` records the Year 2 *module table* but not these. Bullet 3 is the one the platform should
care about most (2025-26, spec #1, verbatim):

> "Formulate and solve different classes of optimisation problems via software. Demonstrate ability
> to run Monte-Carlo simulation. Understand core problems of machine learning (supervised and
> unsupervised learning) and to implement standard algorithms from ML. Demonstrate knowledge of
> data-base theory and different approaches to storing data."

And bullet 2 (2025-26, spec #1, verbatim):

> "Demonstrate understanding of causal inference and the ability to apply econometric methods in the
> context of economics and finance, including randomised experiments, matching, regression analysis,
> instrumental variables and two-stage least squares, as well panel data and time series analysis."

This is the **only** official statement that puts **matching** and **two-stage least squares** at
Level 5 with the force of a programme outcome, and it is separate from BUSI50002's own module page.
See §5.1 — it bears directly on the Econometrics 1 fidelity verdict.

### 3.3 A contradiction *inside* the 2025-26 documents themselves

Level 5 outcome **bullet 6** differs between the two 2025-26 official documents:

- **Programme Specification 2025-26** (#1 p.3): *"Demonstrate the ability to articulate ideas and
  concepts visually and verbally, embracing uncertainty and seeking new opportunities by exploration
  and experimentation. Understand how to communicate and perform effectively within a team and
  within an organisation."*
- **Year 2 Handbook 2025-26** (#16 p.9): *"Demonstrate the ability to think creatively about
  complex, ambiguous, uncertain and systemic issues, and use problem solving skills to develop
  innovative solutions. Understand, define, and reframe problems, and generate solutions or
  alternative approaches for existing ones."*

Bullets 1–5 are identical between the two. Only bullet 6 — the Essential Skills bullet — diverges,
and the handbook's version is unmistakably a **creative-problem-solving** outcome. Yet the same
handbook's module outline (p.39) still titles BUSI50007 "Emotional Intelligence in the Workplace"
and teaches EI.

**Interpretation (mine, flagged as inference):** the Essential Skills 2 redesign toward Creative
Problem Solving was already drafted into the Level 5 outcome set for 2025-26 while the delivered
module remained the EI version. This strengthens — and dates earlier than previously thought — the
existing uncertainty note about the BUSI50007 rename. It is not merely a prospectus-marketing
change; it has reached the official Level 5 outcome list.

### 3.4 Other new operational facts (all 2025-26, handbook #16)

- *"Modules on the BSc run in 10-week blocks."* (p.16) — the only official statement of module length.
- Minimum attendance expectation **80%** per module, monitored; below that triggers a meeting with
  Head of Year / DUGS (p.16).
- Teaching platform is **the Hub**, with **Ed Discussion** Q&A boards at programme level and for
  most modules (pp.16–17). All module materials, including readings, are behind the Hub — which is
  why no reading list is public.
- Coursework feedback target in the handbook is *"approximately 15 working days"* (p.22); the spec
  says *"within two weeks"* (#1 p.6). Minor divergence; handbook is the operative one.
- Compensated passes capped at **15 ECTS per credit level**; module average 30.00–39.99% is the
  compensation band; resit-capped module mark 40% (p.23).
- 2025-26 external examiners for the programme: Dr Antonio Mele (LSE), Dr Malek El Diri (Leeds
  University Business School), Dr Annika Johnson (Bristol) (p.21).
- 2025-26 Year 2 calendar (p.20): Autumn teaching 6 Oct – 12 Dec; **Autumn exams w/c 5 Jan**;
  Spring teaching 12 Jan – 20 Mar; revision week w/c 27 Apr; **Spring exams over a two-week period
  from 4 May**; resits in August.
- Year 2 skills-mapping matrix (p.11): every Year 2 module is starred for Communication, Working
  effectively with others, Problem-solving and research, Digital literacy and Professional skills;
  **Data analysis is starred for all except BUSI50001, BUSI50004 and BUSI50007.**
- Programme team contact `efds@imperial.ac.uk`; Head of Year Farid Ahmed (p.12).

### 3.5 Prospectus wording change between intakes (new)

The 2026-entry page says *"a further nine **core** modules"* for Year 2; the 2027-entry page says
*"a further nine **compulsory** modules"* (the same swap happens in the Year 1 sentence). The
underlying HTML container class is `course-core-module-…` on both, so this is prospectus copy, not a
status change — but it is worth knowing, because **Core vs Compulsory is exactly the distinction
that governs compensation**, and the 2025-26 spec is unambiguous that no Year 2 module is Core.

---

## 4. Per-module findings

For each module: the published description, learning outcomes and topic list from the Year 2
Programme Handbook 2025-26 (#16), compared against `data/curriculum-research.json`.

**Three facts hold for all nine modules and are stated once here:**
- **Prerequisites:** Imperial publishes **none**. Neither the spec nor the handbook contains a
  prerequisite, pre-requisite or co-requisite statement for any Year 2 module. The saved record's
  `prereqs` remain editorial inference — correctly flagged already.
- **Reading:** **no reading list is published** for any Year 2 module. The handbook states readings
  live on the Hub (login-gated). Any textbook on the platform is inference.
- **Software:** named languages appear for only two modules (BUSI50003, BUSI50006 — both "R and / or
  Python"). BUSI50005's optimisation is "via software" at programme level with **no named tool**.

---

### BUSI50001 Microeconomics 2 — Compulsory · Autumn · 7.5 ECTS

**Published description** (#16 p.31, 2025-26) — note this is *not* the text in the saved record:
> "This module builds on Microeconomics 1 to explore important contemporary questions. Emphasis is
> given to how public policy can change economic outcomes. We first bring demand and supply together
> in the analysis of general equilibrium. We then explore social welfare and consider issues of
> efficiency, distribution, and inequality. The role of government intervention will be explored in a
> range of different contexts, such as the provision of public goods and the presence of
> externalities, with applications to environmental pollution and climate change. The module will
> also explore problems of asymmetric information, examining adverse selection and moral hazard, with
> applications to insurance and health."

**Published learning outcomes** (verbatim, #16 p.31): "Apply suitable theoretical frameworks to
analyse the market system and its outcomes, as well as market failure." · "Analyse the effect of
economic policy in shaping market outcomes in terms of both efficiency and equity." · "Reason using a
combination of analytical techniques, diagrammatic analysis and verbal reasoning" · "Critically
discuss the role of government in a range of different areas of the economy"

**Published topic list — exactly 10 bullets** (#16 p.31): Recap of Micro 1 · Monopoly + Pricing ·
Demand Estimation (with an application to Uber) · Oligopoly (Cournot + Bertrand + Sequential Games) ·
Repeated Games + Collusion · Competition Policy and practical cases · Asymmetric Information ·
Adverse Selection, Signaling, Screening · Principal Agent · Auctions

**Delta vs saved record:** the saved list has **11** topics. Two of them —
`general-equilibrium-and-welfare` and `public-goods-and-externalities` — are **not in Imperial's
published "Module Content" list**; they come from the *description* paragraph. They are still
official content, but they sit at a different evidential tier. Conversely the saved list has no
standalone "Asymmetric Information" heading, and renders "Principal Agent" as
`moral-hazard-principal-agent` (moral hazard is from the description, not the topic list).

---

### BUSI50002 Econometrics 1 — Compulsory · Autumn · 7.5 ECTS

**Published description** (#16 p.32, 2025-26):
> "This module introduces you to econometrics and its use in addressing relevant causal nexuses in
> economics and finance. It begins from a discussion of the concept of causality and covers issues
> such as randomised experiments, selection bias, regression analysis, instrumental variables,
> matching and regression discontinuity designs."

**Published learning outcomes** (verbatim): "Explain the conceptual foundations of regression
analysis and interpret regression estimates" · "Develop an experimental setting for concrete
questions in economics and finance and use this to assess causality" · "Review the merits and
limitations of policy evaluations" · "Interpret estimates from standard models of binary and
multinomial choice"

**Published topic list — exactly 7 bullets** (#16 p.32): Simple Linear Regression and Ordinary Least
Squares · Randomised experiments · Natural experiments · Instrumental variables estimation ·
Difference-in-differences estimation · Panel data (Pooled OLS and Fixed Effects estimation) ·
Discrete choice and Maximum Likelihood

**Delta vs saved record — the most consequential finding of this pass.** The saved list has **10**
topics. Three of them are **absent from Imperial's published Module Content list** and derive solely
from the description sentence: `causality-and-selection-bias`, `matching-methods`,
`regression-discontinuity`. See §5.1 — this bears directly on the audit's
"MATERIALLY MISALIGNED" verdict.

---

### BUSI50003 Machine Learning — Compulsory · Autumn · 7.5 ECTS

**Published description** (#16 p.33, 2025-26):
> "This module introduces the three machine learning paradigms, supervised machine learning,
> unsupervised machine learning and reinforcement learning. Each of these paradigms considers
> different problems and has developed and studied algorithms to solve these problems. These
> algorithms can be used for economic analysis, from reduced form causal inference over structural
> estimation to solving games. The methods are tailored for 'high-dimensional' data and to allow for
> nonlinearity."

**Published learning outcomes** (verbatim, 6 of them): "Articulate and discuss the main problem areas
in machine learning including supervised learning, unsupervised learning and reinforcement learning" ·
"Discuss the bias-variance trade-off, and the curse of dimensionality." · "Understand and implement
model assessment and selection approaches." · "Evaluate the strengths and limitations of some of the
main machine learning algorithms." · **"Apply these algorithms using the specialised packages in R
and / or Python"** · "Assess the suitability of these algorithms for economic analysis."

**Published topic list — 5 bullets naming ~17 items** (#16 p.33): "Curse of dimensionality and
bias-variance trade-off. Cross-validation, cyclic coordinate descent, stochastic gradient descent." ·
"Penalized regression, trees, forests, and neural networks." · "K-nearest neighbours, dimension
reduction, factor analysis, matrix completion." · "Model selection and inference after model
selection." · "An introduction to bandit problems and reinforcement learning. Application of these
methods to economic analysis."

**Delta vs saved record:** none material. The saved 13 topics are a faithful regrouping of the named
items. **Stated software: R and/or Python** — official, module-level.

---

### BUSI50004 Corporate Finance and Capital Markets — Compulsory · Autumn · 7.5 ECTS

**Published description** (#16 p.34, 2025-26):
> "This module presents the foundations of finance, with the goal of providing you with analytical
> skills applicable to real world situations. Most of the major financial decisions made by corporate
> financial managers, both inside the firm and in interaction with the external capital markets, are
> covered. Topics addressed include criteria for making investment decisions, the time value of
> money, basic portfolio choice, the Capital Asset Pricing Module [*sic* — Model] and overview of its
> limitations and extensions, the relation between risk and return, the valuation of financial assets
> and liabilities, capital structure and payout choices."

**Published topic list — 13 bullets** (#16 pp.34–35), including two the handbook states separately
and precisely: *"Static Portfolio Choice: choosing risk exposure, optimal portfolio of risky assets,
mean-variance portfolio choice theory"* and *"Static Equilibrium Asset Pricing: Capital Asset Pricing
Model"*.

**Delta vs saved record:** none material — this is the closest 1:1 match of the nine. Saved
learning-outcome wording is a light paraphrase of the four published outcomes.

---

### BUSI50005 Operations Research — Compulsory · Spring · 7.5 ECTS

**Published description** (#16 p.37, 2025-26):
> "Operations Research (OR) provides us with tools from optimisation, probability and mathematical
> modeling to aid in our understanding and optimisation of complex systems. Applications of OR are
> widespread today and include revenue management in the airline and hotel industries, portfolio
> optimisation in finance, and the design of auctions for online advertising. This module aims to
> provide you with an introduction to some of the main tools of OR including linear and integer
> programming, dynamic programming and Monte-Carlo methods."

**Published learning outcomes** (verbatim): "Formulate and solve linear and integer optimisation
problems" · "Use Lagrange multiplier methods to formulate and solve constrained optimisation
problems" · "Formulate and solve some simple dynamic programming problems" · "Run a Monte-Carlo
simulation"

**Published topic list — only 4 bullets** (#16 p.37): "The formulation of linear programs and their
solution via the Simplex algorithm" · "The formulation of integer programs (IPs) and modeling via
binary decision variables. Solution of IPs via branch-and-bound" · "Lagrange multipleir [*sic*]
methods for solving constrained optimisation problems" · "An introduction to dynamic programming (DP)
and the Bellman equation for modeling sequential decision making"

**Delta vs saved record:** the saved list has **9** topics. Two are not in the published Module
Content list: `monte-carlo-simulation` (from the description **and** learning outcome 4 — so
strongly official) and `or-applications` (from the description's *motivating* sentence about where OR
is applied — **framing, not a stated teaching topic**). No software is named for this module in any
official source; the only optimisation-software statement is the Level 5 programme outcome
*"Formulate and solve different classes of optimisation problems via software."*

---

### BUSI50006 Databases and Cloud Computing — Compulsory · Spring · 5 ECTS

**Published description** (#16 p.38, 2025-26):
> "The storage and management of data is a key activity for many businesses and organisations. The
> design of database systems is an integral component of data science; all modern businesses rely on
> databases to operate successfully. This module introduces the relational paradigm for data storage,
> which organises data in a series of tables with rows (records) and columns (attributes). We will see
> how to use SQL (Structured Query Language) to query and load relational databases. We will also
> consider the more recent development of no-SQL databases, which compromise on the relational
> approach and are often used for storing non-structured data. This module also introduces the
> essential modern approach of renting virtual machines to outsource data storage and compute
> workloads, known as cloud computing."

**Published learning outcomes** (verbatim): "Understand the theory of relational databases" · "Build
relational databases and use SQL to interact with them for management and analytic purposes" ·
**"Connect with SQL databases from R and / or Python"** · "Describe the basic ideas behind non-SQL
databases" · "Discuss the concepts and techniques for storing data in the cloud and cloud computing"

**Published topic list — 6 bullets** (#16 p.38): Relational structure and normal-form · Primary and
foreign keys · Joins · SQL · Non-SQL databases · Some approaches to cloud computing and storage

**Delta vs saved record:** saved has 10 topics — a reasonable expansion, all traceable to the
description or the outcomes. Two wording notes: (a) Imperial writes **"no-SQL" / "non-SQL"**
throughout, never "NoSQL"; (b) the saved learning outcome *"Describe the core ideas behind NoSQL
databases **and when to prefer them**"* adds a clause ("when to prefer them") that is **not** in
Imperial's published outcome. **Stated software: SQL, plus R and/or Python for connectivity.**
Note the assessment wording is distinctive and worth preserving: *"30% Individual Essay-Based Tasks
with Programming"*.

---

### BUSI50007 Essential Skills 2: Emotional Intelligence in the Workplace — Compulsory · 5 ECTS

**Term:** spec (#1) `AU/SP`; handbook (#16) places it **unambiguously in Spring** — it appears in the
Spring block of the structure table (p.19), under the "Spring Module Outlines" divider (p.36), and in
the Spring column of the year planner (p.20). Handbook and spec disagree; both are 2025-26.

**Published description** (#16 p.39, 2025-26):
> "This module explores the art of self-management and its critical role in enabling success at work.
> We will explore how self-awareness, emotional intelligence (EI), and communication skills can help
> us understand ourselves and others, resolve conflict and build better relationships in the
> workplace. It will provide you with the tools, techniques, and approaches to become the master of
> yourself and your emotions and ensure that they are working for you, and not against you when
> interacting and communicating with colleagues, clients and other stakeholders."

**Published "Module Content" — reproduced in full, because this is the whole of it:**
> "This module helps you develop your knowledge of what emotional intelligence (EI) is, how to build
> your personal EI abilities and enhance your skills in reading and interacting with others in the
> workplace."

**Confirmed: Imperial publishes NO topic list for BUSI50007.** One sentence, no bullets. This
independently re-confirms the existing uncertainty note in `docs/assumptions.md` and
`data/uncertainties.js` — the platform's 12 topics are an inference and there is no official list to
check them against. The four published learning outcomes and the four-part coursework split are the
only checkable yardsticks, and both are recorded correctly.

**Rename evidence, now three-layered:**
1. Level 5 outcome bullet 6 in the **2025-26 handbook** is already a creative-problem-solving outcome (§3.3).
2. **2026-entry** prospectus (#8): "Essential Skills 2: Creative Problem Solving", "Autumn, Spring, Summer term".
3. **2027-entry** prospectus (#5): identical.
Against this, Imperial's own "Your learning journey" interactive (#18, undated, linked from the live
Business School page) still reads *"You will also continue your Essential Skills series with a look at
emotional intelligence in the workplace."* — i.e. Imperial's public estate is internally inconsistent
today. **No syllabus, learning outcomes, topic list or assessment split has been published for the
Creative Problem Solving variant.** Searched: prospectus pages, Business School pages, handbooks page,
QA directory. Nothing.

---

### BUSI50008 Macroeconomics 2 — Compulsory · Spring · 7.5 ECTS

**Published description** (#16 p.40, 2025-26):
> "This module is the second module entirely devoted to macroeconomics. You will learn how to analyse
> macroeconomic data concerning short run fluctuations and long run growth. You will further learn how
> to build, solve, and interpret macroeconomic models that deepen your understanding of these
> phenomena. Examples of questions you will address, with a mixture of theory and data, will be: why
> are there large gaps in per capita income across different countries? Why do employment and output
> fluctuate within a country over time? What is the role of interest rate policy in managing these
> fluctuations? What causes changes in the level of inequality over time, and does this matter for
> macroeconomic policy?"

**Published topic list — 7 bullets** (#16 p.40), notably more specific than the saved paraphrase:
"Time Series Analysis of Macroeconomic Variables. Summary of Facts on Macroeconomic Variables" ·
"Growth: Facts about Economic Growth across Time **and Space**, Exogenous Savings and Growth (Solow
Model)" · "Using the Solow Model: Total Factor Productivity and the Solow Residual" · "Consumption,
Savings and Interest Rates: basic **two-date** consumption-savings model and the impact of interest
rates on consumption-savings decision, dynamic intertemporal consumption-savings decisions in
discrete-time (**dynamic and static forms of the intertemporal budget constraint**) and Ricardian
Equivalence" · "Monetary Policy: Stabilization Policies and Rules vs. Discretion" · "Fiscal Policy:
Taxation, Public Debt, and Redistribution" · "Introduction to Dynamic Macroeconomic Models: Euler
equations and optimal growth in the Ramsey model."

**Delta vs saved record:** saved has 11 topics; `inequality-and-macro-policy` is **not** in the
published Module Content list, but it *is* in the description and in learning outcome 3 ("Assess key
facts about inequality and consider their macroeconomic implications") — so it is properly official.
Two small paraphrase drifts in the saved record: "across time **and countries**" for Imperial's
"across Time and Space", and "Two-period consumption-savings choice" for Imperial's "**two-date**"
model. Notably, the handbook lists **no business-cycle/RBC topic** even though learning outcome 2 is
about business cycles.

---

### BUSI50009 Econometrics 2 — Compulsory · Spring · 5 ECTS

**Published description** (#16 p.42, 2025-26):
> "This module will introduce you to the econometrics of univariate and multivariate time series. It
> complements the materials discussed in Econometrics 1 with a discussion of time-ordered data
> characterised by inter-temporal dependence. The module covers the celebrated ARIMA class of models
> for time series, model selection and estimation, stationarity and ergodicity, non-stationarity,
> out-of-sample forecasting (with financial applications), and structural vector autoregressions
> (SVAR) (with macroeconomic applications)."

**Published learning outcomes** (verbatim): "Demonstrate a clear understanding of data structures such
as panel data and time series" · "Formulate empirical strategies to overcome endogeneity in
econometric analysis by taking advantage of the panel structure of the data" · "Conduct the analysis
of time series data with a focus on applications to finance and macroeconomics" · "Conduct
out-of-sample forecast"

**Published topic list — 10 bullets** (#16 p.42): Introducing time series analysis and ARMA models ·
Measuring dependence and defining stationarity · Analysing and justifying ARMA models · Conducting
asymptotically valid inference · Model selection and estimation · Non-stationarity (and a modelling
plan) · Forecasting (theory and practice) · Multivariate time series · Dynamic causal effects (in
macroeconomics) · Time series regressions, and panels.

**Delta vs saved record:** saved has 12; `ergodicity` and `structural-var` come from the description
rather than the Module Content list (both officially attested). This module **independently and
definitively confirms** that BUSI50009 is a time-series module and contains **no** IV, RDD, matching
or discrete-choice teaching — which is exactly what the audit's Econometrics 1 over-trust finding
rests on. That finding stands.

---

## 5. Flags for `docs/FULL_CURRICULUM_FIDELITY_AUDIT.md`

### 5.1 Econometrics 1 (BUSI50002) — the "MATERIALLY MISALIGNED" verdict needs a precision edit, not a reversal

The audit penalises the platform for `matching-methods` (checklist-only) and
`regression-discontinuity` (mention). New evidence sharpens both sides of that:

- **Softening:** neither topic appears in Imperial's published **Module Content** list for BUSI50002.
  Both come only from the description clause *"covers issues such as … matching and regression
  discontinuity designs."* The audit's summary table treats all 10 saved topics as equal-weight
  "official topics"; Imperial's own published syllabus enumerates **7**.
- **Hardening:** **matching is named in the programme-level FHEQ Level 5 learning outcome** (§3.2) —
  a stronger, programme-wide commitment than a module topic list. RDD is not.
- **Unchanged:** the audit's core over-trust finding — that the platform tells learners IV, matching,
  RDD, panel and discrete choice "are treated properly in the Econometrics 2 reference module" — is
  **confirmed false** by the primary handbook source. BUSI50009's published description, outcomes and
  10 topics are entirely time series and panels.

**Recommended edit:** keep the verdict; re-state the denominator as "7 published topics + 3
description-derived", and cite the Level 5 outcome as the authority for matching rather than the
BUSI50002 description alone.

### 5.2 The audit's phrase "official learning outcomes reproduced verbatim" is not accurate

At line 393 the audit says of Econometrics 2 that *"all four official learning outcomes [are]
reproduced verbatim from data/curriculum-research.json"*. That is true of the platform-vs-JSON
relationship but **not** of the JSON-vs-Imperial relationship. The JSON's `learningOutcomes` are
**editorial paraphrases**, not Imperial's published wording. Examples:

| Saved (JSON) | Imperial (handbook 2025-26) |
|---|---|
| "Demonstrate a clear grasp of data structures such as panels and time series" | "Demonstrate a clear **understanding** of data structures such as **panel data** and time series" |
| "Produce **and evaluate** out-of-sample forecasts" | "Conduct out-of-sample forecast" |
| "Apply appropriate theoretical frameworks to assess how the market system performs and where it breaks down" | "Apply **suitable** theoretical frameworks to **analyse the market system and its outcomes, as well as market failure**" |
| "Describe the core ideas behind NoSQL databases **and when to prefer them**" | "Describe the basic ideas behind **non-SQL** databases" |

The same applies to every `description` field: none of the nine is Imperial's published description.
Any audit sentence that treats the JSON as a verbatim transcript of Imperial should be re-worded, and
the verbatim text in §4 above is available to replace the paraphrases if the owner wants true fidelity.

### 5.3 Topic lists are unions of two evidential tiers, and the audit does not distinguish them

Across the nine modules, the saved topic counts exceed Imperial's published Module Content lists:

| Code | Imperial published topic bullets | Saved topics | Saved topics with **no** Module Content bullet |
|---|---|---|---|
| BUSI50001 | 10 | 11 | general-equilibrium-and-welfare; public-goods-and-externalities |
| BUSI50002 | 7 | 10 | causality-and-selection-bias; matching-methods; regression-discontinuity |
| BUSI50003 | 5 bullets, ~17 named items | 13 | — |
| BUSI50004 | 13 | 13 | — |
| BUSI50005 | 4 | 9 | monte-carlo-simulation (also in LO4); or-applications (motivational framing only) |
| BUSI50006 | 6 | 10 | relational-data-model; storing-unstructured-data; sql-from-r-and-python (in LO3) |
| BUSI50007 | **0 — none published** | 12 | all 12 |
| BUSI50008 | 7 | 11 | inequality-and-macro-policy (also in LO3) |
| BUSI50009 | 10 | 12 | ergodicity; structural-var |

Only `or-applications` (BUSI50005) is genuinely weak — it derives from a sentence about where OR is
*applied in the world*, not what the module *teaches*. Everything else is description- or
outcome-derived and defensible. But the audit's per-module denominators would be more honest if it
recorded which tier each topic came from — particularly for BUSI50005, where "7 of 9 dedicated"
against a 4-bullet published syllabus reads very differently.

### 5.4 Confirmations that need no action

- Every Year 2 code, title, status, term, ECTS: **confirmed**.
- Every Year 2 assessment split, against two independent tables: **confirmed**.
- BUSI50007 has no published topic list: **re-confirmed**; the existing caveat is correct.
- No 2026-27 spec exists: **re-confirmed one year on**.
- The BUSI50007 term conflict (spec AU/SP vs handbook Spring): **re-confirmed**.
- No public prerequisite list exists: **confirmed** (the `prereqs` inference caveat is right).
- No public reading list exists: **confirmed**.

---

## 6. What is genuinely not published

To be explicit about the ceiling on any further research:

- No lecture-by-lecture schedule for any Year 2 module.
- No reading list, core text or bibliography for any Year 2 module.
- No prerequisite or co-requisite statement for any Year 2 module.
- No contact-hour breakdown per module (the "example timetable" is a Ceros image deck with no
  extractable text; only the programme-level 25%/75% scheduled-vs-independent split is published).
- No topic list at all for BUSI50007.
- No syllabus of any kind for "Essential Skills 2: Creative Problem Solving".
- No public module descriptor page for any BUSI5xxxx code — the handbook outline is the only one.
- No exam papers, specimen papers or marking schemes (the handbook says specimen questions are
  released internally, on the Hub).
