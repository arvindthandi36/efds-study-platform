# Deep official-source pass — Year 3 core

**Scope:** BUSI60001 Final Project: Questions and Methods · BUSI60002 Final Project: Report ·
BUSI60003 Essential Skills 3 · I-Explore
**Researched:** 6 August 2026 · **Sources:** official Imperial College London / Imperial College
Business School / Centre for Languages, Culture and Communication (CLCC) pages and PDFs only.
**Baseline compared against:** `data/curriculum-research.json` (research pass of 2 August 2026),
`data/sources.js`, `docs/assumptions.md`, `docs/FULL_CURRICULUM_FIDELITY_AUDIT.md`.

---

## 1. Fetch log (every URL attempted, with status)

| # | URL | Status |
|---|-----|--------|
| 1 | `https://www.imperial.ac.uk/media/imperial-college/study/programme-specifications/icbs/25x2f26/L1N3-BSc-Economics-Finance-and-Data-Science-2025-26.pdf` | **fetched-ok** — 11 pp, 260 KB, full text extracted |
| 2 | `https://www.imperial.ac.uk/media/imperial-college/study/programme-specifications/icbs/26x2f27/L1N3-BSc-Economics-Finance-and-Data-Science-2026-27.pdf` | **404** |
| 3 | `https://www.imperial.ac.uk/staff/tools-and-reference/quality-assurance-enhancement/programme-information/programme-specifications/` | **fetched-ok** |
| 4 | `https://www.imperial.ac.uk/study/courses/undergraduate/economics-finance-data-science/` | **fetched-ok** — serves **2027 entry** |
| 5 | `https://www.imperial.ac.uk/study/courses/undergraduate/economics-finance-data-science/2026/` | **404** |
| 6 | `https://www.imperial.ac.uk/study/courses/undergraduate/2026/economics-finance-data-science/` | **fetched-ok** — serves **2026 entry** (new URL pattern, not in `sources.js`) |
| 7 | `https://www.imperial.ac.uk/study/courses/undergraduate/2025/economics-finance-data-science/` | **200 but not a 2025 page** — byte-identical (MD5 `3865464108bf…`) to #4; silently serves the 2027-entry page. No 2025-entry prospectus exists. |
| 8 | `https://www.imperial.ac.uk/business-school/undergraduate/economics-finance-data-science/` | **fetched-ok** — 2027-entry marketing page |
| 9 | `https://www.imperial.ac.uk/business-school/undergraduate/economics-finance-data-science/student-experience/` | **fetched-ok** — contains nothing on Year 3 core modules |
| 10 | `https://www.imperial.ac.uk/business-school/programmes/programme-information/` | **fetched-ok** |
| 11 | `https://www.imperial.ac.uk/business-school/programmes/bsc-economics-finance-data-science/course/modules` | **403 "Access denied"** (WebFetch and direct request; search-indexed but retired path) |
| 12 | `https://imperialcollegelondon.box.com/s/u5h9l58dirp05v8fqfcq10x98ssccym3` | **301 → `app.box.com`**, then **fetched-ok**: file is `BSc Economics Finance and Data Science Y3 handbook 2025-26 v2.pdf`, 1,219,605 bytes, 55 pp, full text extracted |
| 13 | `https://www.imperial.ac.uk/i-explore/` | **fetched-ok** (resolves to the CLCC I-Explore hub) |
| 14 | `https://www.imperial.ac.uk/admin-services/centre-for-languages-culture-and-communication/i-explore/year-3-modules/` | **fetched-ok** — *not previously used* |
| 15 | `…/i-explore/module-restrictions/` | **fetched-ok** — *not previously used* |
| 16 | `…/i-explore/choosing-your-module-preferences/` | **fetched-ok** — *not previously used* |
| 17 | `…/i-explore/what-is-i-explore/` | **fetched-ok** |
| 18 | `…/i-explore/ug-handbook/` | **fetched-ok** |
| 19 | `…/i-explore/ug-handbook/i-explore-degree-requirement/` | **fetched-ok** — *not previously used* |
| 20 | `…/i-explore/ug-handbook/compulsory-must-pass/` | **fetched-ok** — *not previously used* |
| 21 | `…/i-explore/ug-handbook/i-explore-switching-policy/` | **fetched-ok** |
| 22 | `…/centre-for-languages-culture-and-communication/imperial-horizons/taking-a-module-for-credit/` | **fetched-ok** — *not previously used* |
| 23 | `…/i-explore/stemm-modules/demystifying-machine-learning-theory-and-applications/` | **fetched-ok** (sample STEMM descriptor) |
| 24 | `…/i-explore/stemm-modules/`, `…/imperial-horizons-modules/`, `…/bpes-modules/` | **fetched-ok** (strand index pages; no ECTS stated) |
| 25 | 7 × BPES module-outline PDFs under `/media/imperial-college/administration-and-support-services/clcc/i-explore/` | **fetched-ok** |
| 26 | `https://www.imperial.ac.uk/engineering/departments/computing/current-students/courses/busi60022/` | **fetched-ok but no descriptor content returned** (thin/JS page) |
| 27 | `https://efds-timetable.business-degrees.imperial.ac.uk/p/1` | **fetched-ok but unreadable** — JS-only flipbook, no extractable text |

**Not found anywhere:** any public Imperial module-catalogue or module-descriptor page for
BUSI60001, BUSI60002 or BUSI60003. The Business School publishes no public module directory; the
spec itself says (p11, 2025-26) *"Module descriptions are available in the Programme Handbook."*
The only per-module detail that exists publicly is the Year 3 Programme Handbook.

---

## 2. Year-attribution frame (read this before using anything below)

Three different academic-year objects are involved and the saved record does not fully separate them.

- **Programme Specification 2025-26** states on p2: *"Student cohorts covered by specification
  2025-26 entry"*, *"Date of programme specification/revision October 25"*. Its Year 3 table
  therefore describes what **2025-26 entrants** will take in **Year 3 = 2027-28**.
- **Year 3 Programme Handbook 2025-26 (v2)** describes Year 3 **as taught in 2025-26** — i.e. the
  cohort that entered in 2023-24. Its Year 3 structure table is identical to the spec's, so the two
  agree, but they are statements about different cohorts.
- **Prospectus pages** describe an **intake**: `/2026/` = 2026 entry, default page = 2027 entry.

Saved record status: `rawSpec.notes` does record "2025-26 entry cohort", but `specNotes` then
describes the spec and handbooks as one merged 2025-26 picture. Worth tightening.

---

## 3. BUSI60001 — Final Project: Questions and Methods

### 3.1 Confirmed exactly as saved

Programme Specification 2025-26, p9 (2025-26 **entry** cohort), Year 3 / FHEQ Level 6 table —
verbatim row: `BUSI60001  Final Project: Questions and Methods  Compulsory  AU  5`.
Identical row in the Year 3 Handbook 2025-26 p18. So code, title, **compulsory**, **Autumn**,
**5 ECTS** are confirmed by two official sources.

Description, the four learning outcomes and the 35/55/10 assessment in
`data/curriculum-research.json` match the Year 3 Handbook 2025-26 p31 outline.

### 3.2 New official detail (2025-26 teaching year, Y3 Handbook)

- **Module leader: Cloda Jenkins**, `c.jenkins@imperial.ac.uk` (p31 and p14 staff table). She is
  also **Head of Year** for Year 3 (p6). **No tutorial lead is listed** for this module, unlike
  every elective except Industrial Organisation.
- **The group presentation is 10 minutes.** Handbook p31 assessment, verbatim:
  *"55% Group research proposal presentation (10 mins)"*. The saved record's assessment string omits
  the duration.
- Full assessment strings verbatim: *"35% Individual 750-word Literature Review (Coursework)"* ·
  *"10% Peer evaluation of individual contribution to research proposal group work (Coursework)"*.
- **Official skills mapping** (Handbook p9 table, "Skill development in Year 3 modules"): BUSI60001
  is starred in **all six** columns — Communication; Working effectively with others;
  Problem-solving and research; Data analysis; Digital literacy; Professional skills including
  awareness of SDG goals. This is published Imperial data and is not in the saved record.
- Description detail not in the saved paraphrase: *"You will work with your module lead, guest
  lecturers and your peers to refine your question and research proposal"*, and the module
  *"will focus on providing guidance, in stages, on how to develop a research proposal"* and on
  *"adding to your existing understanding of potential methodologies you can use to analyse
  quantitative and qualitative data"*.
- Term shape (Handbook p19 Year Planner, 2025-26): Autumn teaching 29 Sep – 12 Dec 2025, with
  **no teaching w/c 20 Oct — "International Study Trip week"**; Autumn-module examinations w/c
  5 Jan 2026.

### 3.3 Not published

**No topic list, no reading list, no prerequisites.** The Year 3 Handbook prints a `Module Content`
heading for **14 of its 16 module outlines**; BUSI60001 is one of the **two** that have none
(the other is BUSI60003). No handbook outline anywhere in the document contains a reading list,
textbook list or prerequisite statement. The platform's nine topic slugs are therefore inference —
which `docs/assumptions.md` already discloses. **Confirmed, no change needed.**

---

## 4. BUSI60002 — Final Project: Report

### 4.1 Confirmed exactly as saved

Spec 2025-26 p9 verbatim: `BUSI60002  Final Project: Report  Compulsory  SP&SU  7.5`; identical in
Handbook p18. Description, five learning outcomes and 85/15 assessment match Handbook p42.

### 4.2 New official detail (2025-26 teaching year, Y3 Handbook)

- **Module leader: Cloda Jenkins**, `c.jenkins@imperial.ac.uk` (p42, p15). No tutorial lead listed.
- **Imperial explicitly publishes that this module has no fixed content.** Handbook p42, under a
  `Module Content` heading, verbatim in full: *"This will depend on the project topic chosen by
  each group."* This is the strongest possible official support for the platform's "topics are
  inferred" caveat, and is quotable.
- Assessment verbatim: *"85% Group research report (Coursework)"* ·
  *"15% Peer assessment of individual contribution to group research project (Coursework)"*.
- **Official skills mapping** (Handbook p9): starred in **all six** skill columns.
- **Summer delivery is real and datable.** Year Planner p19 (2025-26): Spring teaching 12 Jan –
  20 Mar 2026; Spring examinations from w/c 27 Apr; then a Summer block explicitly headed
  *"Compulsory modules: Final Project: Report"* running w/c 11 May – 5 Jun 2026, with
  **"Final Report submission (Deadline tbc)"** in the week commencing **25 May 2026**. The saved
  record has the term as "Spring & Summer" but no delivery shape.
- **Plagiarism screening.** Handbook p25, verbatim: *"All final year projects/ reports/ essays will
  be submitted to plagiarism detection software."* (TurnitinUK is named on the same page.)
- **Group submission mechanics.** Handbook p23: coursework is marked anonymously via a random
  identifier, but *"practical assessments (e.g. participation, video submissions and presentations)
  and supervised projects, cannot be marked anonymously"*; *"For group assignments, please choose
  one person to submit your group assignment."*
- **There is a prize attached to this work.** Handbook p28: *"Imperial Business School Prize for the
  Best Group Project on the BSc Economics, Finance and Data Science — Awarded annually for the best
  group project performance - £100 per student in group."*
- **Late-submission rule that bites on the report** (Handbook p24): work up to one day late is
  *"marked but capped at the pass mark"*; more than one day late is *"not accepted as a valid
  attempt and mark of zero will be recorded."*

### 4.3 Software / programming language

No module outline names a language. The only official Year 3 statement is the Head of Year's
welcome (Handbook p6): students should *"make sure you are confident jumping into R, Python, SQL
and other programming software."* That is a programme-level expectation for Year 3, **not** a
BUSI60002 module requirement, and should be tagged as such if used.

### 4.4 Prospectus-level workload evidence (2026 entry and 2027 entry)

Both `/study/courses/undergraduate/2026/economics-finance-data-science/` and the 2027-entry page
publish a "Balance of teaching and learning" key with three bands — *Lectures and tutorials*,
*Independent study*, *Final project* — and give **Year 3 = 20% / 60% / 20%** (Years 1 and 2 =
25% / 75%). So Imperial publicly attributes **20% of Year 3 study time to the final project**.
Caveat: the labels render as CMS placeholder text (*"Title 1 goes here"*) on both pages, so the
band-to-percentage mapping follows the key's order and is not printed in words. New evidence; not
in the saved record.

---

## 5. BUSI60003 — Essential Skills 3

### 5.1 Confirmed exactly as saved

Spec 2025-26 p9 verbatim: `BUSI60003  Essential Skills 3  Compulsory  AU  5`; identical in
Handbook p18. Description, four learning outcomes and 70/20/10 assessment match Handbook p32.

### 5.2 New official detail (2025-26 teaching year, Y3 Handbook)

- **Module leader: Esma Koca**, `e.koca@imperial.ac.uk` (p32, p14). No tutorial lead listed.
- **Official skills mapping** (Handbook p9): BUSI60003 is starred in **five of six** columns —
  Communication, Working effectively with others, Problem-solving and research, Digital literacy,
  Professional skills including awareness of SDG goals. **Data analysis is the one blank.**
  Imperial itself does not classify this module as a data-analysis module.
- Description wording worth quoting exactly: the module covers *"the opportunities and risks
  introduced by emerging technologies like artificial intelligence"*, and
  *"how humans and AI systems interact in decision-making, where different forms of bias can arise,
  and how issues of data ethics and integrity shape practice."*
- The published learning outcome on privacy is jurisdiction-free: *"Evaluate the effectiveness of
  current data privacy laws and regulations in protecting individual rights, and assess the
  challenges presented to businesses and organisations required to work within these regulations."*
  No statute, no country. (Relevant to the audit's UK-GDPR concern — see §8.)

### 5.3 **CONTRADICTION with the saved record — no topic list is published**

`docs/FULL_CURRICULUM_FIDELITY_AUDIT.md` line 669 states that BUSI60003's *"9 official topic slugs"*
come *"from the 2025-26 spec and Year 3 handbook"*, and notes that `assumptions.md` does **not**
flag this module's topic list as inferred.

**That is not supportable from the sources.** The 2025-26 spec contains no module descriptions at
all (it prints only the code/title/status/term/credit table and points to the handbook). The Year 3
Handbook 2025-26 p32 outline for BUSI60003 has exactly three sections — Module Description,
Learning Outcomes, Assessment — and **no `Module Content` heading**. It is one of only two outlines
in the whole 55-page handbook lacking one (the other is BUSI60001). Imperial publishes no topic
list for Essential Skills 3.

The nine Essential Skills 3 topic slugs are therefore **inferred**, exactly like the Final Project
and I-Explore ones, and are currently mislabelled as official.

### 5.4 Year attribution of the Essential Skills 3 → Topics in Emerging Technologies switch

Now pinned down precisely, which the saved record could not do:

| Source | Academic-year object | Year 3 compulsory list |
|---|---|---|
| Programme Spec 2025-26 (p9) | 2025-26 **entry** cohort | Final Project Q&M · Final Project Report · **Essential Skills 3** · I-Explore |
| Y3 Handbook 2025-26 (p18) | Year 3 **taught** 2025-26 | same four |
| `/study/courses/undergraduate/2026/…` | **2026 entry** | Final Project Q&M · Final Project Report · **Essential Skills 3** · I-Explore |
| `/study/courses/undergraduate/economics-finance-data-science/` (default) | **2027 entry** | Final Project Q&M · Final Project Report · **Topics in Emerging Technologies** · I-Explore |
| `business-school/undergraduate/economics-finance-data-science/` | 2027 entry (Class of 2028 stats, 13 Jan 2027 deadline) | same as 2027 entry |

So: **Essential Skills 3 survives into the 2026 intake and is replaced only from the 2027 intake.**
The saved uncertainty ("the current course page for 2027 entry lists … Topics in Emerging
Technologies") is correct but incomplete — it never confirmed that 2026 entry still has
Essential Skills 3.

No BUSI code, description, credit value or term is published anywhere for Topics in Emerging
Technologies. (`WebSearch` restricted to imperial.ac.uk surfaced only the two prospectus pages;
the Business School's own `…/course/modules` path returns 403.)

**Secondary correction:** the saved uncertainty says the 2027-entry page *"omits Text Mining from
its 12 electives."* True — but the **2026-entry page omits it too**, with the same 12 electives.
The omission is not a 2027-only signal.

---

## 6. I-Explore

### 6.1 Confirmed exactly as saved

Spec 2025-26 p9 verbatim: `Various  I-Explore  Compulsory  AU/SP  5 or 7.5`; identical in
Handbook p18; Year 3 `Credit Total 60-62.5`.

### 6.2 **Major new source — the CLCC I-Explore Year 3 pages name EFDS explicitly**

`…/i-explore/year-3-modules/` (page header: **"Module Options for Year 3 students in 2026-27"**),
verbatim: *"The following students take their I-Explore module in Year 3: Business School (EFDS),
Chemistry, Faculty of Engineering - all Departments*"* — with the footnote *"Except for the Dyson
School of Design Engineering who take their I-Explore module in Year 2."* The same statement is
repeated on `…/ug-handbook/i-explore-degree-requirement/`.

Selection process (2026-27 cycle), verbatim from `…/choosing-your-module-preferences/`:
- *"The I-Explore module selection period is 6 May - 2 June 2026."*
- *"you will be asked to choose six modules and rank them in order of preference"*
- *"I-Explore modules are allocated via an algorithm which aims to maximise overall group happiness."*
- *"I-Explore module allocations will be confirmed by email in August."*
- Switching (`…/i-explore-switching-policy/`): a switch-request form closes *"by the date specified
  in mid-September"*, waiting-list places are offered *"before the first week of term, after which
  it will not be possible to change your module."*

Full published Year 3 option set for **2026-27** (from `…/year-3-modules/`) — five strands:
- **STEMM, Autumn only (10 weeks), 6 modules**: An Accessible Introduction to Quantum Technologies;
  Creating Evidence-Based Solutions to Environmental Pollution and Health; Innovation,
  Communication and Teamwork across Disciplines; Researching Academic Integrity in an Artificial
  Intelligence Driven World; Technologies to Combat Climate Change; The Science of Crowds.
- **STEMM, Spring only (10 weeks), 9 modules**: Beyond Slides (NEW); Demystifying Machine Learning:
  Theory and Applications; How to Outreach; Origins (Online); Space Mining; The Science of Learning;
  Thinking Through Materials; Virtual Reality: from Concept to Creation; What's missing from your
  degree? (NEW).
- **Horizons – Change Makers (20 weeks), 4 modules.**
- **Horizons – Languages (20 weeks), 10 languages**, levels 2–6 depending on language.
- **Horizons – Humanities & Social Sciences (20 weeks), 14 modules** (incl. Global Economics;
  Contemporary Philosophy and Artificial Intelligence; Management and Decision-Making).
- **Business School (BPES), 6 Autumn + 6 Spring.**

Page caveat, verbatim: *"The I-Explore modules listed are those currently offered. All the
information is indicative and is subject to change."*

### 6.3 **CONTRADICTION — EFDS students are not restricted to Horizons + STEMM**

`docs/FULL_CURRICULUM_FIDELITY_AUDIT.md` line 774 flags a platform claim, stated without a tag,
that *"EFDS students therefore choose from Horizons and STEMM only."*

The official CLCC restrictions page (`…/i-explore/module-restrictions/`) says the opposite, verbatim
under the heading **Business School (EFDS)**:

> *"L1N3 students cannot take any of the following modules: Accounting Online, Business Economics,
> Managerial Economics Online, Corporate Finance Online, Finance & Financial Management. This is
> due to the overlap with the core content of your degree."*

Five BPES modules are barred by name; the rest of the BPES strand is open to L1N3. Cross-reading
the BPES outline PDFs linked from the Year 3 page gives the BPES modules an **L1N3 student can**
take in 2026-27, with their official BUSI codes:

| Module | Code (from official outline PDF) | Term |
|---|---|---|
| Entrepreneurship | **BUSI60041** | Autumn |
| Entrepreneurship Online | **BUSI60042** | Autumn |
| Managing Innovation | **BUSI60045** | Autumn |
| Business Problem Solving (Consulting Skills) Online | no code printed on the outline | Spring |
| Business Strategy | **BUSI60039** | Spring |
| Leading Teams & Organisations | **BUSI60022** | Spring |
| Project Management as Decision Science | **BUSI60046** | Spring |

Also official, same restrictions page: language modules *"can only be selected as a first or second
choice preference"*, start at Level 2, need *"a GCSE, completed a Level 1 Horizons module or
equivalent"*, and are *"not intended for native or near-native speakers"*. And on both the Year 3
and restrictions pages: *"If you wish to choose a BPES module, please ensure you are available
during the BPES examination week. Examinations cannot be rescheduled…"*

### 6.4 **CONTRADICTION — two official Imperial sources disagree on I-Explore credit size**

- **EFDS Programme Spec 2025-26 p9 and Y3 Handbook p18:** I-Explore = **"5 or 7.5"** ECTS;
  Year 3 credit total **60-62.5**.
- **CLCC, `…/imperial-horizons/taking-a-module-for-credit/`, verbatim:** *"All I-Explore modules
  contribute 5 ECTS towards your degree."* The same page separates this from Horizons *degree
  credit* (a different status), of which it says *"All two-term modules are worth 5 or 7.5 ECTS."*
- **CLCC STEMM module page** (Demystifying Machine Learning), verbatim: *"1-term module worth
  5 ECTS"* and *"I-Explore modules are worth 5 ECTS credit towards your degree"*, with
  *"approximately 105 hours of independent study in total during the module."*

Unresolved from public sources. The likeliest reading is that CLCC's "5 ECTS" is the college-wide
default while the EFDS spec allows for a 7.5-ECTS variant, but **no official page states this**.
Do not merge the two. Not in the saved record at all.

### 6.5 **CONTRADICTION — does the I-Explore mark count towards the degree?**

- **CLCC, `…/i-explore/ug-handbook/compulsory-must-pass/`, verbatim:** *"You will receive a
  numerical mark that will appear on your transcript, but will not be included in the calculation
  of your final degree result."* Repeated verbatim on `…/taking-a-module-for-credit/` and on the
  STEMM module descriptor.
- **EFDS Programme Spec 2025-26 p10 and Y3 Handbook p21, verbatim:** classification is determined
  through *"Aggregate Module marks for all modules"* and *"Year Weightings"*, with Year Three
  weighted 57.50%. Neither document carves I-Explore out.

Two official Imperial sources in direct tension. This is material: it decides whether I-Explore
carries any classification weight for an EFDS student. **Not in the saved record.** Report as an
open conflict; do not pick a side.

Also new, same CLCC page: *"if you do not pass this module but you achieve a mark between 30.00 to
39.99 (inclusive) your I-Explore module may be eligible for compensation"*, and
*"There is no option to opt-out of taking an I-Explore module"* (degree-requirement page).

### 6.6 Absence worth recording

**I-Explore appears nowhere in the Year 3 Programme Handbook** beyond the single structure-table
row on p18 — it is absent from the Year Planner (p19), from the skills-mapping table (p9), from the
teaching-staff contacts (pp14-15) and from the module outlines. The only handbook prose is the
Programme Director's welcome (p5): *"Your iExplore module also presents an opportunity to expand
your horizons and to try something new."* So the Business School itself publishes essentially
nothing about it; everything usable comes from CLCC.

---

## 7. Programme-level material that bears on all four modules

New relative to `rawSpec` in `curriculum-research.json`:

- **FHEQ Level 6 programme learning outcomes** — four bullets, Spec 2025-26 p4, reprinted in
  Handbook p8. `rawSpec` stores award/credits/assessment/progression notes but **no learning
  outcomes at any level**. The Level 6 set is the closest official statement of what the Year 3
  core is meant to deliver, e.g. *"Justify, interpret and communicate insights from the evaluation
  of real-world problems in finance and economics. Transfer the analytical skills developed in the
  context of economics to other settings. Develop system thinking and apply empathy to define
  solutions via leadership, ethics, awareness, diversity and societal impact (LEADS)."*
- **Classification uplift rules keyed to electives** (Handbook pp21-22): borderline uplift requires
  *"No compensated modules or assessment that has been re-taken … in year three"* **and** an average
  of at least 70/60/50% *"in the five elective modules in year three of the BSc"*. The Year 3 core
  modules do not feed the uplift test. Also: *"Candidates who fall within 2% of the boundary … may
  be considered for the higher classification"*; n9.50 and above rounds up.
- **Compensation cap** (Handbook p22): *"Compensated passes can be awarded for up to a maximum of
  15 ECTS credits per credit level."* Saved record has the compensation rule but not the cap.
- **Programme team, 2025-26**: Programme Director/lead **Dr Pedro Rosa Dias** (spec p2; signs the
  handbook welcome as "Pedro"); **Head of Year 3: Professor Cloda Jenkins**; **Programme Manager
  Year 3: Mary Weathers**; team address `efds.year3@imperial.ac.uk`, Ground Floor, 52 Princes Gate.
- **QAA/benchmark framing** (spec p1): benchmark statements Economics, Finance, Computing; UK
  external reference points named as LSE BSc Economics / Finance / Data Science, St Andrews BSc
  Computer Science and Economics, Cambridge BA Economics. Accreditation: EQUIS (2006, renewal 2030),
  AACSB (2012, renewal 2028). Main locations: South Kensington **and White City**.
- **Workload** (spec p5): ~400 hours scheduled (~25%) and ~1100 hours independent (~75%) per year.
- **CIMA** (spec p4): *"Exemptions from some Chartered Institute of Management Accountants (CIMA)
  professional examinations are possible through the Accredited degree accelerated route."*
- **Spec change caveat** (spec p7): *"The modules, structure and assessments presented in this
  Programme Specification are correct at time of publication but might change…"*
- **Publication state as of 6 Aug 2026:** still no 2026-27 EFDS programme specification (direct
  `26x2f27` URL 404s; the QA listing page covers 2025/26 and 2026/27 entry but links only the
  2025-26 PDF for L1N3), and the Business School's handbook link still resolves to the **2025-26 v2**
  Year 3 handbook. The saved record's 2 Aug 2026 finding still holds four days later.

---

## 8. Items that would change a fidelity judgement

Ranked by impact.

1. **Essential Skills 3 topics are inferred, not official** (§5.3). The audit's Essential Skills 3
   entry rests on "9 official topic slugs … from the 2025-26 spec and Year 3 handbook" and
   explicitly contrasts it with Essential Skills 2. The handbook publishes no `Module Content` for
   BUSI60003 and the spec publishes no descriptions at all. The module needs the same "topics
   inferred" caveat the Final Project pages carry, and the `docs/assumptions.md` inferred-topics
   list needs BUSI60003 added. This also weakens the audit's over-trust mitigation for that page,
   since the 9-item checklist is not an official checklist.
2. **The I-Explore "Horizons and STEMM only" claim is contradicted by name** (§6.3). CLCC's
   restrictions page bars exactly five BPES modules for L1N3 and leaves seven BPES options open,
   with BUSI codes. The audit already flags this claim as "stated-without-a-tag"; it is now
   demonstrably wrong, not merely untagged.
3. **Whether the I-Explore mark counts towards classification is an open conflict between official
   sources** (§6.5). Any platform statement in either direction is currently unsupported.
4. **I-Explore credit size: CLCC says a flat 5 ECTS, the EFDS spec says 5 or 7.5** (§6.4). The
   platform's 60-62.5 Year 3 total follows the spec, which is the right authority for L1N3 — but
   the conflict should be disclosed rather than the range presented as uncontested.
5. **BUSI60002's "no fixed content" is officially stated, not merely inferred** (§4.2). The
   platform can quote Imperial directly instead of relying on its own caveat.
6. **The Essential Skills 3 → Topics in Emerging Technologies switch starts at 2027 entry, not
   2026** (§5.4), and the Text Mining omission is present on the 2026-entry page too. The saved
   uncertainty implies both are 2027-only signals.
7. **Assessment detail gap:** BUSI60001's group presentation is officially 10 minutes (§3.2).
8. **Essential Skills 3 is not a data-analysis module by Imperial's own skills mapping** (§5.2) —
   the platform tags it `subjects: ["data-science"]`, which the mapping does not support; and the
   published privacy learning outcome names no jurisdiction, so the page's UK GDPR / DPA 2018
   framing remains the platform's own choice (the audit's existing concern, now confirmed against
   the primary text).

---

## 9. Explicitly not published anywhere official

For BUSI60001, BUSI60002 and BUSI60003:
- no topic/syllabus list (except BUSI60002's "depends on the project" statement)
- no reading list or set text — **no** module outline in the 55-page Year 3 Handbook carries one
- no prerequisites — the handbook and spec state none for any Year 3 module
- no named software or programming language at module level
- no contact-hours or lecture-count breakdown
- no public module-descriptor page (Business School publishes no public module catalogue)

For I-Explore: no EFDS-specific content, assessment or credit statement from the Business School;
everything is CLCC-level and generic, and the two CLCC/Business-School conflicts above are unresolved.
