# Completion report

> **SUPERSEDED — historical record of the v1 platform (3 August 2026).**
> Every inventory figure and gate result below describes the platform *before*
> the Stage A depth upgrade. It is retained as history and is **not** a
> statement of the current state. For the current state see
> `docs/A7_FINAL_QUALITY_REPORT.md` (authoritative), `docs/RESUME_STATE.md`
> and `docs/build-log.md`. As of 5 August 2026 the platform has 157 content
> pages (186 HTML files), 53 modules, 153 registered lessons, 160 quizzes,
> 79 problem sets and 18 timed exams — not the figures quoted below.

Date: 3 August 2026. This report states what exists, what was verified and how,
and what remains deliberately open. Nothing below overstates the state of the
platform.

## Final quality gates (all passing)

- `python3 tools/check.py` — **zero problems** across 106 HTML files and
  80 embedded quizzes (internal links, asset refs, quiz JSON parse + answer
  ranges + pattern arrays, checklist slugs vs curriculum, lesson-id registration,
  placeholder/banned-content scan).
- `tests.html` — **19/19** in-browser tests (storage, plan editing, prerequisite
  resolution incl. unassessed-locks, recommendation modes, workload arithmetic,
  mistake logging, revision queue, classification bands, DOM quiz scoring
  end-to-end, malformed-data handling, topic persistence, export/import
  round-trip, cross-reference integrity).
- `EFDS.validateData()` — 0 issues at runtime.
- Browser QC on a clean origin: navigation, readiness banners, quiz submission
  and persistence, dark/light themes, KaTeX rendering, mobile layout
  (breadcrumb collapse fix applied), assessments filters/anchors, search.

## What exists

| Area | Count | Verification |
|---|---|---|
| Foundation companion modules | 17 (incl. the 9-lesson Integration reference module) | adversarial arithmetic + structure pass; issues fixed |
| EFDS year modules | 35 (Y1: 9, Y2: 9, Y3: 17), incl. two more deep reference modules (Econometrics 1: 8 lessons; Corporate Finance: 8 lessons) | reference modules: ~700 numerical claims recomputed; expansion pages: 6 verifiers, 19 issues fixed |
| Registered lessons (engine units) | 74 | gates validated against plan topics |
| Problem sets / practice sheets | **67** (6 three-level foundation ladders, 11 foundation singles, 6 reference topic sheets, 28 module sets, 1 integrated data task, + reference-module sets) | two adversarial passes; 25+ fixes applied, every number recomputed with python3 |
| Timed mock assessments | 3 (exam mode, time limits, practice bands) | verified |
| Diagnostics | 3 (onboarding + probability/stats + Python) | code answers executed |
| Economics essays / finance case studies | 2 + 2 (with model answers and rubrics) | NPV/IRR/VaR arithmetic verified |
| Portfolio projects | 17, prerequisite-gated, rubrics sum to 100 | dataset URLs individually fetched; schema-verified |
| Interview cards | 24 (12 fields each) | examples recomputed; ids and gates validated |
| Resource library | 61 entries, each individually fetched | verified 2 Aug 2026, dates shown per entry |
| Flashcards / question bank | 466 / 284 | spot-verified within module passes |

## Curriculum fidelity

Structure mirrors the official Imperial **2025–26 programme specification**
(L1N3) and year handbooks; an independent verification pass found no material
discrepancies. 16 uncertainties are recorded in `docs/assumptions.md` and on
`sources.html`. Prerequisite gates between EFDS content and the user's plan are
editorial (Imperial publishes none) and are labelled as such.

## Content statuses (honest ladder)

- `complete` — the three reference modules (full checklist: ≥8 lessons each,
  2 quizzes, problem set, timed assessment, formula sheet, project link,
  verified resources, plan mappings, arithmetic-verified).
- `reviewed` — all other 49 modules: full pages with worked examples, quizzes,
  checklists and registries, adversarially verified and fixed. They do not
  carry the reference-module checklist (multiple dedicated lesson pages per
  topic), which is the honest difference between `reviewed` and `complete`.
- No module is `planned` or `drafted`; no placeholders exist anywhere.

## Deliberately open

- Deepening any `reviewed` module to the full reference standard (the
  content guide defines exactly what that takes).
- The optional Pyodide runner and KaTeX require internet; the site otherwise
  works offline from `file://`.
- Practice classifications are self-calibration bands, not Imperial boundaries
  — stated wherever they appear.

## Traceability

Research: `data/curriculum-research.json` → generators in `tools/` →
`docs/curriculum-report.md`, `docs/assumptions.md`, `sources.html`.
Build history: `docs/build-log.md`. Authoring contract:
`docs/content-guide.md`.
