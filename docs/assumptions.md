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

## Platform-level assumptions

- The user's current-plan seed reflects the topic list they specified; all statuses start unassessed and are set only by the user (onboarding or plan editor). No progress is ever pre-filled.
- Readiness thresholds (the 0-5 mastery scale and per-lesson gates) are design choices tuned for cautious unlocking, not measurements.
- Practice grade classifications (70/60/50/40 bands) are for self-calibration only and are not Imperial grade boundaries.
- Imperial teaches Year 1 data science in R; this platform's coding pathway uses Python as its primary language (per the user's requirement) and says so where relevant.