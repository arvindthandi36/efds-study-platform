# Assumptions and uncertainties

Everything below is stated so that no curriculum claim silently overreaches its source. Items come from the research pass (access date 2 August 2026).

- Module title conflict: the 2025-26 programme specification prints BUSI60048 as 'Derivatives and Structured Projects', but the Year 3 handbook's module outline uses 'Derivatives and Structured Products'. The spec version appears to be a typo, so the map deviates from the spec here and uses 'Products'.
- Module title variant: the spec titles BUSI60012 'Text Mining in Economics and Finance' while the handbook uses 'Text Mining for Economics and Finance'. The spec title is used per the stated authority rule.
- Term conflict for Essential Skills 1 (BUSI40012): the spec places it in Autumn (used here), but the 2025-26 handbook timetable teaches it in Spring and the public course page shows it spanning the year.
- Term conflict for Big Data for Economic Growth and Development (BUSI60054): the spec and handbook structure tables list Spring (used here), but the handbook's 2025-26 year planner and module outlines place delivery in Autumn.
- Essential Skills 2 (BUSI50007) is listed 'Autumn/Spring' in the spec; the handbook places teaching in Spring. The 2026-entry prospectus renames the module 'Essential Skills 2: Creative Problem Solving' (year-long), suggesting a redesign for later cohorts; the 2025-26 spec name 'Emotional Intelligence in the Workplace' is used, and no public syllabus for the Creative Problem Solving variant was found.
- Related Year 1 anomaly: page 34 of the Year 1 handbook lists 'BUSI40009 Essential Skills 1: Creative Problem Solving' in a heading, but both official tables and the module description confirm BUSI40012 'Self-awareness and Effective Collaboration'; the BUSI40009 line appears to be a leftover typo.
- The current course page for 2027 entry lists a compulsory Year 3 module 'Topics in Emerging Technologies' in place of Essential Skills 3, and omits Text Mining from its electives. No code or description for that module is publicly available, so it is excluded; this map follows the 2025-26 spec, which lists Essential Skills 3 (BUSI60003).
- Topics for Essential Skills 2 were inferred from the official module blurb plus standard emotional-intelligence curriculum content — the handbook publishes no topic list for it.
- Topics for Final Project: Questions and Methods, Final Project: Report, and I-Explore were inferred from module descriptions; final-project content varies with each group's chosen question, and I-Explore content, assessment and credit size (5 or 7.5 ECTS) depend entirely on the module the student selects, which is why the Year 3 total ranges from 60 to 62.5 ECTS.
- Elective availability varies year to year with staff availability (per the spec); students take 5 of the listed electives. In 2025-26 six ran in Autumn and seven in Spring. This map lists all 13 from the spec table.
- Prerequisite links (prereqs) are editorial inferences about natural learning progression for independent study; Imperial publishes no formal per-module prerequisite lists in the spec or handbooks.
- Assessment weightings are taken from the 2025-26 handbooks and may change between years; the spec itself gives only programme-level assessment policy.
- Only the 2025-26 programme specification is publicly downloadable (checked 2 August 2026); no 2026-27 spec had been posted, and earlier-year specs require contacting Imperial's Quality Assurance team. The programme was introduced in October 2023, so content for earlier cohorts could differ.
- A required zero-credit pre-study item, BUSI96039 Plagiarism Awareness (September, 100% coursework), exists in Year 1 but is excluded from the map as it is not one of the credit-bearing modules.
- Industrial Organisation's module leader was listed as 'tbc' for 2025-26, so its delivery details may be less stable than other electives.
- Difficulty ratings (introductory/intermediate/advanced by year level) and subject tags are editorial judgements made for the independent-study site, not official Imperial classifications.

## Year 1 provenance correction (6 August 2026)

Checked against the Imperial **2025-26 Year 1 Programme Handbook, Section 3** —
retrieved 6 August 2026, the first time this project has held that document. It is
the only official source publishing module descriptions, learning outcomes and
Module Content lists; the programme specification does not carry them.

- **Year 1 learning outcomes in this project are paraphrases, not Imperial's
  published wording.** Three modules record an outcome Imperial does not publish
  at all: BUSI40001 ("Recognise and exploit convexity and concavity…"),
  BUSI40002 ("Apply maximum likelihood as a general estimation principle") and
  BUSI40003 ("Manage analysis code reproducibly using Git, GitHub and Markdown").
- **Year 1 topic lists are editorial expansions of shorter published lists.**
  BUSI40002 publishes five content bullets against ten recorded slugs; two of them
  — `sampling-and-sampling-distributions` and `point-estimation` — appear in no
  official text, as does `reflective-practice` under BUSI40012.
- **BUSI40004, BUSI40006 and BUSI40012 publish expressly non-exhaustive lists**
  ("topics such as", "topics covered vary but can include, for example", "may
  include"). The platform renders all three as fixed, tickable checklists, so
  ticking every box on those modules does not mean Imperial's syllabus is covered.

Nothing was deleted — every outcome and topic is retained and reclassified in the
`officialProvenance` block of `data/curriculum-research.json`. Year 1 fidelity
ratios in `docs/FULL_CURRICULUM_FIDELITY_AUDIT.md` must be re-derived against the
handbook. Full detail: `docs/YEAR1_OFFICIAL_BASELINE_CORRECTION.md`.

Years 2 and 3 are unaffected: their handbooks have not been retrieved, so their
records rest on the specification and web pages as before.

## Year 3 core provenance corrections (7 August 2026)

Checked against the Imperial **2025-26 Year 3 Programme Handbook v2** and the CLCC I-Explore
pages — deep official pass of 6–7 August 2026 (`docs/repair/research-core-y3.md`). The 6 August
note above that Year 3 records "rest on the specification and web pages" is superseded for the
Year 3 core: the Year 3 handbook has now been retrieved and mined.

- **BUSI60003 Essential Skills 3's topic list is inferred, not official** — a correction to this
  file, which previously listed only Essential Skills 2, the two Final Project modules and
  I-Explore as having inferred topic lists. The Year 3 Handbook outline for BUSI60003 (p32) has no
  Module Content heading (one of only two of the handbook's sixteen outlines without one; the
  other is BUSI60001) and the specification publishes no module descriptions at all (p11:
  "Module descriptions are available in the Programme Handbook."). The fidelity audit's earlier
  claim of "9 official topic slugs" for this module was wrong and now carries a correction note.
- **BUSI60002's lack of fixed content is officially stated, not merely inferred.** Handbook p42,
  Module Content in full, verbatim: "This will depend on the project topic chosen by each group."
- **Cohort attribution of the Essential Skills 3 switch:** the 2026-entry prospectus still lists
  Essential Skills 3; "Topics in Emerging Technologies" replaces it only from the 2027 entry, with
  no published code, description, credit value or term. The Text Mining omission noted earlier is
  present on the 2026-entry page too (same 12 electives) — it is not a 2027-only signal.
- **The published Essential Skills 3 privacy learning outcome is jurisdiction-free** ("Evaluate
  the effectiveness of current data privacy laws and regulations in protecting individual rights,
  and assess the challenges presented to businesses and organisations required to work within
  these regulations."); the platform's UK GDPR / Data Protection Act 2018 framing is its own
  teaching choice. Imperial's Year 3 skills-mapping table (Handbook p9) does not star Data
  analysis for this module, so the platform's data-science subject tag for it is also editorial.
- **BUSI60001's group presentation is officially ten minutes** — handbook verbatim: "55% Group
  research proposal presentation (10 mins)"; the earlier saved assessment string omitted the
  duration. The module hub now quotes it.
- **I-Explore: EFDS students are NOT restricted to Horizons + STEMM.** CLCC's module-restrictions
  page (2026-27 cycle) bars L1N3 students from five named BPES modules — "Accounting Online,
  Business Economics, Managerial Economics Online, Corporate Finance Online, Finance & Financial
  Management ... due to the overlap with the core content of your degree" — and leaves the rest of
  the BPES strand open (seven modules in the 2026-27 catalogue). The platform's earlier "Horizons
  and STEMM only" claim was an editorial inference stated as fact and has been corrected on the
  I-Explore hub.
- **I-Explore credit size is an open conflict between official sources:** the EFDS spec and Year 3
  handbook say "5 or 7.5" ECTS (Year 3 credit total 60-62.5); CLCC says "All I-Explore modules
  contribute 5 ECTS towards your degree." No official page reconciles the two. The platform
  follows the spec — the authority for L1N3 — and records the conflict without resolving it.
- **Whether the I-Explore mark counts towards the EFDS degree classification is an open conflict:**
  CLCC states the mark "will appear on your transcript, but will not be included in the
  calculation of your final degree result"; the EFDS spec and handbook compute classification from
  aggregate module marks for all modules with year weightings (Year Three 57.50%) and carve
  nothing out. The platform records the conflict and takes no side.

## Year 3 quant-elective provenance corrections (7 August 2026)

Checked against the Imperial **2025-26 Year 3 Programme Handbook v2** — deep official pass of
6 August 2026 (`docs/repair/research-y3-quant.md`), provenance mapping in
`docs/repair/provenance-y3-quant.md`, repairs recorded in `docs/repair/phase3-G5-G6.md`.

- **BUSI60048 Derivatives and Structured Products publishes an expressly provisional topic list** —
  handbook p48, verbatim: "The topics covered will vary but could include a selection from the
  following examples:" followed by five bullets. This is the fourth express non-exhaustive list on
  the programme (after the Year 1 trio) and the only Year 3 one. Four of the platform's nine topics
  are its own additions: no-arbitrage-principle and structured-products paraphrase official text,
  replication-arguments is a platform inference, and market-data-applications has no official
  anchor at all (demoted to enrichment; the skills mapping gives BUSI60048 no Data-analysis star).
  The hub now quotes the hedge and labels all four.
- **BUSI60051 Investment and Portfolio Management publishes no bulleted learning outcomes and no
  topic list** — its Learning Outcomes section (p51) is a single prose paragraph and its Module
  Content is prose. The platform's four outcome bullets and fourteen topics are its own
  decomposition; the ESG outcome ("Situate investment decisions within sustainable-finance and ESG
  frameworks") has no support even in the outcomes paragraph — ESG is anchored in the Description
  only (which also names "themes related to the UN Sustainable Development Goals"). Now labelled on
  the hub, in the fidelity audit (correction note) and in the cohort crosswalk.
- **BUSI60050 Financial Engineering: the official sub-topic "Factor Structure and Time-Series
  Properties"** (SDF heading, p37) was missing from the platform's topic list; restored 7 August
  2026 as a thirteenth topic with a dedicated hub core lesson (authored in the repair batch,
  pending independent verification). The official description's "optimal consumption-portfolio
  decisions" wording — dropped by the earlier saved description — is restored in the record and on
  the hub, which labels the full consumption-portfolio treatment as belonging to the Imperial
  course.
- **"70% written examination" was the platform's over-specification for BUSI60050 and BUSI60051** —
  the handbook says bare "70% Examination", and the programme demonstrably uses oral examinations
  (BUSI60048's exam is oral), so "written" cannot be assumed. Corrected to "70% examination" in the
  record and on both hubs.
- **BUSI60011 Advanced Machine Learning publishes four topic bullets** (p44); seven of the
  platform's eleven topics decompose them and four derive from the learning outcomes instead.
  "of pre-trained models" in recorded learning outcome 4 is a platform gloss — the official outcome
  reads "Develop specialised machine learning algorithms using fine-tuning". Both now labelled on
  the hub. (Positive finding: the handbook's Module Content preamble names Data Structures and
  Algorithms (Year 1) and Machine Learning (Year 2), officially corroborating this module's saved
  prereqs — the one module of the four with a published prerequisite statement.)

## Platform-level assumptions

- The user's current-plan seed reflects the topic list they specified; all statuses start unassessed and are set only by the user (onboarding or plan editor). No progress is ever pre-filled.
- Readiness thresholds (the 0-5 mastery scale and per-lesson gates) are design choices tuned for cautious unlocking, not measurements.
- Practice grade classifications (70/60/50/40 bands) are for self-calibration only and are not Imperial grade boundaries.
- Imperial teaches Year 1 data science in R; this platform's coding pathway uses Python as its primary language (per the user's requirement) and says so where relevant.