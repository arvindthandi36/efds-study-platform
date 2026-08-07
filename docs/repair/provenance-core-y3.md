# Provenance working notes — Year 3 core (from docs/repair/research-core-y3.md)

**Inputs:** `docs/repair/research-core-y3.md` (deep official-source pass, researched 6 Aug 2026) read
end to end against the four saved records in `data/curriculum-research.json`
(`y3-final-project-questions-and-methods`, `y3-final-project-report`, `y3-essential-skills-3`,
`y3-i-explore`), plus that file's `specNotes`, `uncertainties`, `verification` and `rawSpec` blocks.
Provenance judgements are taken **strictly from the report**; `uncertain` is used only where the
report itself leaves the matter unsettled.

**Year-attribution frame (report §2), applies to everything below:** the Programme Specification
2025-26 describes the **2025-26 entry cohort** (whose Year 3 is 2027-28); the Year 3 Handbook
2025-26 v2 describes Year 3 **as taught in 2025-26**; the CLCC I-Explore pages describe the
**2026-27 selection cycle**; prospectus pages describe intakes (2026 entry vs 2027 entry). The
saved record's `rawSpec.notes` records the entry-cohort framing, but `specNotes` merges spec and
handbooks into one 2025-26 picture — the report says this is "Worth tightening".

**Provenance vocabulary:** official_exact | official_paraphrase | editorial | prerequisite |
enrichment | cross_module | uncertain. Note that for all four modules the *topic lists as lists*
are unpublished (report §9); a per-topic tag of `official_paraphrase` therefore means the topic
restates official description / learning-outcome / assessment / CLCC-page wording that the report
confirms, **not** that it comes from a published syllabus.

---

## 1. BUSI60001 — Final Project: Questions and Methods (`y3-final-project-questions-and-methods`)

- **Published vs recorded LOs:** 4 published (Handbook p31; report: "the four learning outcomes …
  match") / 4 recorded. No extra, no missing.
- **Published vs recorded topics:** 0 published / 9 recorded. Handbook p31 outline is one of only
  **two** of the handbook's 16 outlines with **no `Module Content` heading** (the other is
  BUSI60003). Report §3.3: "The platform's nine topic slugs are therefore inference — which
  `docs/assumptions.md` already discloses. Confirmed, no change needed."
- **Exhaustive?** No — nothing published to be exhaustive; no non-exhaustiveness wording exists
  because no content section exists at all.
- **Handbook location:** Y3 Handbook 2025-26 v2 — outline p31; structure table p18; staff table
  p14 (leader Cloda Jenkins, no tutorial lead); skills mapping p9 (starred in all six columns);
  year planner p19 (Autumn 29 Sep–12 Dec 2025, no teaching w/c 20 Oct "International Study Trip
  week"; exams w/c 5 Jan 2026). Spec 2025-26 p9 row only.
- **Contradictions:** none. Detail gaps only: saved assessment omits the official duration —
  handbook verbatim *"55% Group research proposal presentation (10 mins)"*; module leader, skills
  mapping and term shape not in the saved record.
- **Per-topic provenance:**

| slug | provenance | anchor (per report) |
|---|---|---|
| formulating-research-questions | official_paraphrase | LO "Devise a well-posed research question…"; description "refine your question" |
| literature-review | official_paraphrase | LO "Critically assess and synthesise the related academic literature"; 35% literature-review assessment |
| writing-a-research-proposal | official_paraphrase | description "guidance, in stages, on how to develop a research proposal"; proposal-presentation assessment |
| quantitative-vs-qualitative-methods | official_paraphrase | description "potential methodologies you can use to analyse quantitative and qualitative data" |
| empirical-research-design | editorial | no specific official phrase; platform decomposition beyond LO3 |
| matching-methods-to-questions | official_paraphrase | LO "Justify and plan a methodology drawing on techniques from across the degree" |
| project-planning | editorial | official "in stages" describes the module's guidance, not a taught planning topic — meaning shifted |
| peer-feedback-and-teamwork | official_paraphrase | LO "Collaborate productively in a group, giving and receiving feedback"; 10% peer evaluation |
| presenting-a-research-plan | official_paraphrase | assessment "Group research proposal presentation (10 mins)" |

---

## 2. BUSI60002 — Final Project: Report (`y3-final-project-report`)

- **Published vs recorded LOs:** 5 published (Handbook p42) / 5 recorded.
- **Published vs recorded topics:** 0 published / 9 recorded. Handbook p42 **does** print a
  `Module Content` heading whose entire content is, verbatim: *"This will depend on the project
  topic chosen by each group."* Report §4.2: "the strongest possible official support for the
  platform's 'topics are inferred' caveat, and is quotable."
- **Exhaustive?** No, and officially so — Imperial states the module has no fixed content.
  Non-exhaustive wording (official, verbatim): *"This will depend on the project topic chosen by
  each group."*
- **Handbook location:** outline p42; structure table p18; staff p15 (leader Cloda Jenkins);
  skills mapping p9 (all six columns); year planner p19 (Spring 12 Jan–20 Mar 2026; Summer block
  "Compulsory modules: Final Project: Report" w/c 11 May–5 Jun 2026, "Final Report submission
  (Deadline tbc)" w/c 25 May 2026); p23 group/anonymous-marking mechanics; p24 late-submission
  rule; p25 plagiarism screening; p28 £100-per-student best-group-project prize. Spec p9 row.
- **Contradictions:** none — confirmation instead. One tagging caveat (report §4.3): "make sure
  you are confident jumping into R, Python, SQL and other programming software" is the Head of
  Year's **programme-level** Year 3 expectation (Handbook p6), "**not** a BUSI60002 module
  requirement" — relevant to the saved `subjects: ["programming"]` tag. Also new prospectus
  evidence: Year 3 balance of study = 20% final project (2026- and 2027-entry pages, CMS
  placeholder-label caveat).
- **Per-topic provenance:**

| slug | provenance | anchor (per report) |
|---|---|---|
| data-sourcing-and-collection | official_paraphrase | LO "Gather, organise and analyse primary and/or secondary data" |
| data-cleaning-and-wrangling | official_paraphrase | same LO ("organise"); description (confirmed matching p42) "locate, clean and analyse real data" |
| applying-methods-to-live-questions | official_paraphrase | LO "Build and adapt a combined theoretical-empirical framework for a research question" (the "econometric or machine-learning" specificity is editorial colouring; no methods named officially) |
| combining-theory-and-evidence | official_paraphrase | same LO — "combined theoretical-empirical framework" |
| interpreting-and-synthesising-results | official_paraphrase | LO "Integrate and interpret results to reach a defensible conclusion" |
| limitations-and-robustness | official_paraphrase | LO "Write up findings professionally, including key results and limitations" ("robustness" is editorial addition) |
| professional-report-writing | official_paraphrase | same LO; 85% group research report |
| team-based-research | official_paraphrase | LO "Work effectively in a team with mutual feedback"; 15% peer assessment |
| presenting-findings | editorial | no presentation exists in this module — assessment is 85% report + 15% peer assessment, both coursework; nearest official anchor is written "write up findings professionally" (the only presentation in the capstone is BUSI60001's proposal presentation) |

---

## 3. BUSI60003 — Essential Skills 3 (`y3-essential-skills-3`)

- **Published vs recorded LOs:** 4 published (Handbook p32) / 4 recorded.
- **Published vs recorded topics:** **0 published / 9 recorded.** This is the report's headline
  contradiction (§5.3, ranked #1 in §8): `docs/FULL_CURRICULUM_FIDELITY_AUDIT.md` line 669 claims
  the *"9 official topic slugs"* come *"from the 2025-26 spec and Year 3 handbook"*. Report:
  **"That is not supportable from the sources."** The spec prints no module descriptions at all
  (p11: *"Module descriptions are available in the Programme Handbook."*); the p32 outline has
  exactly three sections — Module Description, Learning Outcomes, Assessment — and **no
  `Module Content` heading** (one of only two such outlines, with BUSI60001). The nine slugs are
  "inferred, exactly like the Final Project and I-Explore ones, and are currently mislabelled as
  official"; `assumptions.md` needs BUSI60003 added to its inferred-topics list.
- **Exhaustive?** No — no published list; no non-exhaustiveness wording (no content section).
- **Handbook location:** outline p32; structure table p18; staff p14 (leader Esma Koca); skills
  mapping p9 — starred in five of six columns, **Data analysis blank**. Spec p9 row.
- **Contradictions (all per report):**
  1. §5.3 mislabelled-official topics, as above (the audit's over-trust mitigation for the page
     also weakens: "the 9-item checklist is not an official checklist").
  2. §5.4 year attribution of the switch: Essential Skills 3 **survives into the 2026 intake**
     (2026-entry prospectus lists it) and is replaced by Topics in Emerging Technologies **only
     from the 2027 intake**; the saved uncertainty is "correct but incomplete — it never confirmed
     that 2026 entry still has Essential Skills 3". No BUSI code/description/credit/term is
     published anywhere for the replacement.
  3. §5.4 secondary correction: the saved uncertainty says the 2027-entry page "omits Text Mining
     from its 12 electives" — true, "but the **2026-entry page omits it too**, with the same 12
     electives. The omission is not a 2027-only signal."
  4. §5.2/§8.8: the saved `subjects: ["data-science"]` tag is unsupported — Imperial's own skills
     mapping leaves Data analysis as "the one blank" for this module.
  5. §5.2/§8.8: the published privacy LO is jurisdiction-free (verbatim: *"Evaluate the
     effectiveness of current data privacy laws and regulations in protecting individual rights,
     and assess the challenges presented to businesses and organisations required to work within
     these regulations."*) — any UK GDPR / DPA 2018 framing is the platform's own choice.
- **Per-topic provenance** — every slug restates confirmed official description/LO wording, so
  the content is anchored even though the *list* is inferred and was mislabelled:

| slug | provenance | anchor (per report) |
|---|---|---|
| ethical-dilemmas-in-decisions | official_paraphrase | LO "Critically weigh ethical dilemmas facing business and policy decision-makers…" |
| stakeholder-analysis | official_paraphrase | description (confirmed matching p32) "weighs competing stakeholder interests" |
| data-ethics | official_paraphrase | LO "Analyse the ethics of collecting, storing and sharing data" |
| data-privacy-law | official_paraphrase | verbatim privacy LO (jurisdiction-free — keep it that way) |
| regulatory-compliance | official_paraphrase | same LO: "challenges presented to businesses and organisations required to work within these regulations" |
| human-ai-interaction | official_paraphrase | description verbatim "how humans and AI systems interact in decision-making" |
| bias-in-decisions | official_paraphrase | description verbatim "where different forms of bias can arise" |
| ai-ethics-and-sustainability | official_paraphrase | LO "…ethical and sustainability consequences of deploying AI"; description "opportunities and risks introduced by emerging technologies like artificial intelligence" |
| data-integrity | official_paraphrase | description verbatim "issues of data ethics and integrity shape practice" |

---

## 4. I-Explore (`y3-i-explore`)

- **Published vs recorded LOs:** **0 published / 4 recorded.** The Business School publishes
  nothing beyond the p18 structure row (report §6.6: absent from year planner, skills mapping,
  staff tables and module outlines; only prose is the p5 welcome, *"Your iExplore module also
  presents an opportunity to expand your horizons and to try something new."*). CLCC publishes
  process and options, not learning outcomes. All four recorded LOs are editorial; the fourth
  ("Meet the learning outcomes of the specific module selected") is a meta-statement.
- **Published vs recorded topics:** 0 published / 8 recorded. No topic list exists; what CLCC
  publishes is a **2026-27 option catalogue** (five strands: STEMM Autumn ×6, STEMM Spring ×9,
  Horizons Change Makers ×4, Horizons Languages ×10, Horizons H&SS ×14, plus BPES 6 Autumn +
  6 Spring), which several saved slugs paraphrase.
- **Exhaustive?** No. Official caveat on the option list, verbatim: *"The I-Explore modules
  listed are those currently offered. All the information is indicative and is subject to
  change."*
- **Handbook location:** Y3 Handbook p18 structure row only (`Various  I-Explore  Compulsory
  AU/SP  5 or 7.5`; Year 3 `Credit Total 60-62.5`); p5 welcome mention. Spec p9 identical row.
  Everything substantive is CLCC: `…/i-explore/year-3-modules/` ("Module Options for Year 3
  students in 2026-27"), `…/module-restrictions/`, `…/choosing-your-module-preferences/`,
  `…/ug-handbook/i-explore-degree-requirement/`, `…/ug-handbook/compulsory-must-pass/`,
  `…/i-explore-switching-policy/`, `…/imperial-horizons/taking-a-module-for-credit/`.
- **Contradictions (all three per report; none in the saved record):**
  1. **§6.3 — EFDS is NOT restricted to Horizons + STEMM.** Platform claim (audit line 774,
     untagged): *"EFDS students therefore choose from Horizons and STEMM only."* CLCC restrictions
     page, heading "Business School (EFDS)", verbatim: *"L1N3 students cannot take any of the
     following modules: Accounting Online, Business Economics, Managerial Economics Online,
     Corporate Finance Online, Finance & Financial Management. This is due to the overlap with the
     core content of your degree."* Only five BPES modules are barred; seven BPES options remain
     open to L1N3 in 2026-27 (Entrepreneurship BUSI60041, Entrepreneurship Online BUSI60042,
     Managing Innovation BUSI60045, Business Problem Solving (Consulting Skills) Online [no code
     printed], Business Strategy BUSI60039, Leading Teams & Organisations BUSI60022, Project
     Management as Decision Science BUSI60046). Report §8.2: "demonstrably wrong, not merely
     untagged."
  2. **§6.4 — credit size, two official sources disagree.** EFDS Spec p9 and Handbook p18:
     **"5 or 7.5"** ECTS, Year 3 total 60-62.5. CLCC, verbatim: *"All I-Explore modules contribute
     5 ECTS towards your degree."* (repeated on the STEMM descriptor: *"1-term module worth
     5 ECTS"*). Unresolved from public sources; the 5-default / 7.5-variant reading is "likeliest"
     but "no official page states this. **Do not merge the two.**" The saved 60-62.5 total follows
     the spec — the right authority for L1N3 — but the conflict must be disclosed.
  3. **§6.5 — does the mark count towards the degree?** CLCC, verbatim: *"You will receive a
     numerical mark that will appear on your transcript, but will not be included in the
     calculation of your final degree result."* (repeated on two further CLCC pages). EFDS Spec
     p10 / Handbook p21, verbatim: classification via *"Aggregate Module marks for all modules"*
     and *"Year Weightings"*, Year Three 57.50% — neither document carves I-Explore out. "Two
     official Imperial sources in direct tension… **Report as an open conflict; do not pick a
     side.**"
- **Per-topic provenance:**

| slug | provenance | anchor (per report) |
|---|---|---|
| imperial-horizons-options | official_paraphrase | CLCC Year 3 page: Horizons Change Makers / Languages / Humanities & Social Sciences strands |
| bpes-options | official_paraphrase | CLCC BPES strand (6 AU + 6 SP) and restrictions page — consistent with the *corrected* position that BPES is open to L1N3 bar five modules |
| stemm-department-modules | official_paraphrase | CLCC STEMM Autumn (6) and Spring (9) strands |
| languages-and-humanities | official_paraphrase | Horizons Languages (10 languages, levels 2-6) and H&SS (14 modules) strands; language rules on the restrictions page |
| science-communication-society | editorial | thematic gloss; not an official strand or stated theme (nearest options: "How to Outreach", "Innovation, Communication and Teamwork across Disciplines") |
| interdisciplinary-application | editorial | echoes Level 6 programme LO "Transfer the analytical skills…to other settings", but no official source ties that framing to I-Explore |
| module-selection-process | official_paraphrase | CLCC verbatim: selection 6 May–2 Jun 2026; "choose six modules and rank them"; "allocated via an algorithm which aims to maximise overall group happiness"; confirmation "by email in August"; switching policy |
| credit-outside-home-discipline | uncertain | the for-credit fact is official, but this topic's substance sits directly on the two open conflicts: credit size (5 vs "5 or 7.5", §6.4) and whether the mark enters classification (§6.5) — both unresolved; the report forbids picking a side |

---

## 5. Cross-cutting notes

- **No unsupported *counts* in the confirmed layer:** for all four records, code / title / status /
  term / credits and (for the three BUSI modules) LOs and assessment splits match the spec p9 row
  and handbook outlines exactly (with the "(10 mins)" omission on BUSI60001 the only assessment
  detail gap).
- **Explicitly not published anywhere official (report §9):** for BUSI60001/2/3 — no topic list
  (except BUSI60002's "depends on the project" statement), no reading lists, no prerequisites, no
  module-level software, no contact hours, no public module-descriptor pages. The saved `prereqs`
  arrays are editorial by the record's own declaration and confirmed unpublished.
- **Provenance tags not used:** `official_exact` (no saved topic reproduces official wording
  verbatim — saved descriptions are paraphrases per §3.2), `prerequisite`, `enrichment`,
  `cross_module` — none of the 35 saved slugs is drawn from another module's material or is
  beyond-syllabus enrichment; the weak slugs are platform inventions (editorial) rather than
  imports.
- **Tag totals:** 35 slugs → 26 official_paraphrase, 8 editorial, 1 uncertain.
