# Architecture

## Interpretation of the parallel-plan requirement

The user's existing mathematics/quant sequence (the **main plan**) is the single
source of truth about what they know. The EFDS platform is a **companion layer**:
it never schedules main-plan work, never merges its progress with EFDS progress,
and never recommends content whose prerequisites the plan does not support.
Concretely: `main-plan topic → prerequisite mastery → EFDS connection → applied
lesson → practice → finance/economics application → coding application →
interview explanation → project use`.

## Stack

Plain HTML + CSS + vanilla JS (ES5-compatible), no build step, no framework, no
server. Data ships as JS files assigning to a shared `window.EFDS` namespace so
the site works from `file://` (no fetch/CORS). KaTeX and the optional Pyodide
Python runner load from CDNs (the only online dependencies). State lives in
`localStorage` under the `efds:v1:` namespace, exportable/importable as JSON.

## Layers

| Layer | Files | Responsibility |
|---|---|---|
| Design system | `css/main.css` | tokens, themes (light/dark), components |
| Shell | `js/core.js` | storage, nav/topbar/footer injection, plan access, progress stores, search, notes/bookmarks, export/import/reset, readiness banners |
| Validation | `js/validate.js` | schema/reference checks on all data before use |
| Engine | `js/engine.js` | prerequisite resolution, readiness statuses, recommendations, weekly plan, workload protection, revision queue, five separate progress systems |
| Quiz | `js/quiz.js` | rendering, scoring, exam mode, mistake-pattern logging |
| Renderers | `js/render.js` | data-driven pages (years, subjects, curriculum, mappings, resources, projects, interview, assessments) |
| Apps | `js/dashboard.js js/weekly.js js/plan.js js/onboarding.js js/flashcards.js js/settings.js js/pyrunner.js js/tests.js` | one file per interactive page |
| Data | `data/*.js` | see below |
| Content | `content/**` | authored module hubs and lesson pages |
| Tools | `tools/*.py` | generators, build (part concatenation), QC checks |

## Data model

- `data/current-plan.js` → `EFDS.defaultPlan` — seed of the editable plan
  (live copy in `localStorage`). Topic: id, name, subject, order, prereqs,
  status (null or 0–5), confidence, dates, scores, notes, mistakes,
  revisionPriority, relatedEfds/Projects/Interview, readyForApplication.
- `data/curriculum.js` + generated `data/curriculum-years.js` →
  `EFDS.curriculum` — sections (foundation, year1–3) of modules with
  `required` gates (`{topic, level}` against plan topics), `planTopics`,
  topics (checklist slugs), contentStatus, source, assessment.
- generated `data/generated.js` → `EFDS.moduleData` — per-module lesson
  registries (the engine's unlock units), flashcards, question bank.
- `data/mappings.js` → maths→EFDS application map. `data/projects.js`,
  `data/interview.js`, `data/assessments.js` — concatenated from
  `data/parts/*.js` by `tools/build.py`. `data/resources.js` — verified links
  with per-entry verification dates. `data/sources.js` — the source register.

## Recommendation logic (engine rules)

1. Mastery = plan topic status 0–5; unassessed counts as 0 (never unlocks).
2. `evalReqs(required)`: met if every gate satisfied; **nearly** if exactly one
   gate is unmet AND (gap ≤ 1 level or the topic is Currently studying);
   otherwise locked.
3. Statuses: locked → nearly ready → ready → completed; `stretch`/extension
   content shows as **optional stretch** when ready and is suppressed entirely
   when stretch is disabled or ≥3 main-plan topics are in progress.
4. Scoring for recommendations: +4 applies a topic currently being studied,
   +3 ready, +1 nearly / reinforcement type / ≤30 min, −1 extension. Slots:
   one reinforcement, one application, one interview card, one optional stretch.
5. Workload: weekly companion budget = maxCompanionMinutesPerDay × studyDays;
   lesson caps, light-day/exam/paused/revision-only modes; overruns produce
   plain warnings, never guilt language. Main-plan overload (≥3 topics in
   progress, high-priority revision flags) suppresses stretch and reorders
   messaging.
6. Revision queue: mistake patterns logged ≥2 times, plan topics flagged
   medium/high, quizzes with best <60% — mapped back to foundation lessons.
7. Five progress systems (main plan, EFDS reinforcement, applied quant,
   interview readiness, project readiness) are computed independently and never
   merged.

## Testing

`tests.html` runs an in-browser suite (storage, plan editing, prerequisite
resolution, unlocking, recommendation modes, workload arithmetic, quiz scoring
incl. a DOM end-to-end case, malformed-data handling, export/import,
cross-reference integrity) with a snapshot/restore guard around `localStorage`.
`tools/check.py` performs static QC: internal links, duplicate ids, placeholder
scan, quiz-JSON validation, script-include consistency.
