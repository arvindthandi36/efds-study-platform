# Module expansion plan — depth upgrade

Produced 4 August 2026 (Phase 1, alongside `DEPTH_AUDIT.md`). This is the
binding plan for upgrading the EFDS Companion from revision depth to
university-level depth. Everything stays local; nothing is deployed, uploaded
or pushed.

## Scale, honestly stated

The audit proposes **377 lessons across 52 modules** (Tier 1: 304 lessons /
39 modules; Tier 2: 49 / 8; Tier 3: 24 / 5), plus one **new** Tier 1 module,
at an estimated **~1,450 agent-hours** of authoring before verification.
This is a campaign, not a batch. Work proceeds in small reversible batches of
4–6 agents, each followed by build → check → tests → id-preservation audit →
log updates. Modules are re-statused only when they meet their tier standard.

## Preservation rules (binding on every batch)

1. Existing module pages become **module hubs** at their existing URLs.
   No URL, module id, quiz id, problem-set id, lesson id, checklist slug or
   registry key is ever removed or renamed — progress data must survive.
2. New lessons live at `content/<section>/<module-slug>/lesson-NN-<slug>.html`
   with NEW registry ids `<module-id>-lNN` added alongside the existing
   `-main`/`-overview` entry (which becomes the hub's own study unit).
3. Question-bank growth goes in `data/parts/module-<id>-qbank.js` (pushes into
   the existing registry's `questions`/`flashcards`; the `-qbank` suffix sorts
   after the base part in `tools/build.py`, so the target object always exists).
4. New assessments go in `data/parts/assessments-<id>-extra.js`. Existing
   verified problem sets are never edited except by a verifier-driven fix.
5. Hand-written verified content (the three reference modules, all 67 problem
   sets) is extended, never rewritten.

## Platform prerequisites (Phase 1b — before any content batch)

The lesson standard requires UX the platform does not yet have. Built once,
inline, before Phase 2:

- **Sticky contents navigation** on lesson pages (auto-generated from `<h2>`s).
- **Essentials / Full Study modes**: authors tag deep blocks
  (`class="full-only"`) and essentials blocks (`class="essentials"`); a
  persisted toggle shows Essentials (objectives, must-know definitions and
  formulas, one central worked example, common mistakes, checklist, short quiz)
  or everything.
- **Stop-and-practise checkpoints**: a styled component
  (`<div class="checkpoint">`) with 1–3 quick questions mid-lesson.
- **Hub upgrades**: lesson roster with estimated times and per-lesson progress,
  quick-revision summary, flashcard-deck link, interview section link.
- Content-guide §4b documenting all of the above for authors.

## The new module

- `fc-statistical-inference` — **Statistical inference** (Tier 1, deepest
  list): sampling distributions, CLT, estimators and their properties,
  maximum likelihood, confidence intervals, hypothesis testing, power,
  p-value interpretation and abuse. 8 lessons. Registered in
  `data/curriculum.js` with gates (probability ≥3), checklist and registry;
  slots between `fc-probability` and `fc-descriptive-statistics` in order.

## Registry exclusion (documented)

- **Topics in Emerging Technologies**: 2027-entry course-page mention only; no
  code, no public syllabus (see `docs/assumptions.md`). Excluded until a
  public syllabus exists; recorded in the audit.

## Phases and batches (4–6 agents each)

Priority follows the deepest-18 list; every batch = one module per agent
unless noted. Lesson counts are the audit's proposed structures.

**Phase 2 — foundations (7 batches, ~34 modules-lessons of work)**
- 2.1 fc-algebra (8), fc-functions-graphs (8), fc-exponents-logs (6), fc-limits-continuity (8) — 4 agents
- 2.2 fc-differentiation (9), fc-derivative-applications (8), fc-sequences-series (7), fc-trigonometry (6) — 4 agents
- 2.3 fc-optimisation (9), fc-multivariable (9), fc-vectors-matrices (8), fc-inequalities (Tier 2 refresh, 4) — 4 agents
- 2.4 fc-linear-algebra (10), fc-probability (10) — 2 agents (largest structures) + fc-integration gap-fill (retrieval quotas, cumulative test) — 1 agent
- 2.5 fc-statistical-inference (NEW, 8) — 1 agent + registration; fc-descriptive-statistics (7), fc-python (9) — 2 agents
- 2.6–2.7 foundation verification (arithmetic + structure + id-preservation) — 2×4 verifiers, then fixers

**Phase 3 — Year 1 quantitative (3 batches)**
- 3.1 y1-mathematical-foundations (11), y1-probability-and-statistics (10) — 2 agents; y1-introduction-to-data-science (8) — 1 agent
- 3.2 y1-data-structures-and-algorithms (10), y1-microeconomics-1 (8), y1-macroeconomics-1 (8) — 3 agents
- 3.3 verification + fixes — 4 agents

**Phase 4 — Year 2 quantitative (4 batches)**
- 4.1 y2-econometrics-1 gap-fill (quotas, cumulative test), y2-econometrics-2 (8) — 2 agents; y2-machine-learning (11) — 1 agent
- 4.2 y2-microeconomics-2 (9), y2-macroeconomics-2 (9), y2-operations-research (10) — 3 agents
- 4.3 y2-corporate-finance gap-fill, y2-databases-and-cloud-computing (8) — 2 agents
- 4.4 verification + fixes — 4 agents

**Phase 5 — Year 3 quantitative electives (4 batches)**
- 5.1 y3-financial-engineering-and-stochastic-calculus (11), y3-derivatives-and-structured-products (10) — 2 agents
- 5.2 y3-investment-and-portfolio-management (10), y3-advanced-machine-learning (10) — 2 agents
- 5.3 y3-advanced-macroeconomics (9), y3-big-data (8), y3-health-economics (7), y3-industrial-organisation (8), y3-economics-and-finance-of-climate-change (7) — 5 agents
- 5.4 verification + fixes — 4 agents

**Phase 6 — Tier 2 + Tier 3 (3 batches)**
- 6.1 y1-accounting (6), y1-big-issues (5), y3-behavioural (6), y3-development-economics (6) — 4 agents
- 6.2 y3-mergers-acquisitions (6), y3-text-mining (7), y3-final-project-questions-and-methods (5), fc-inequalities if not done in 2.3 — 4 agents
- 6.3 Tier 3: essential-skills 1/2/3, final-project-report, i-explore (3–5 sections each, frameworks/templates/rubrics/model responses/self-assessment) — 5 agents; then verification — included in Phase 8

**Phase 7 — assessment completion (3 batches)**
- Per-module qbank files to quota (retrieval/conceptual/calculation/interpretation/proof/coding/case/interview mix, difficulty ladder foundation→interview); second timed set + cumulative module test for every Tier 1 module; coding assignments + mini-projects for the deepest 18. 6 agents/batch.

**Phase 8 — final verification and acceptance (3 batches)**
- Fresh independent verification of every new lesson and assessment
  (arithmetic recomputed, code executed, links checked), duplicate
  question/flashcard sweep, resource-link liveness re-check, mobile +
  keyboard QC, `docs/completion-report-depth-upgrade.md` with exact counts.

## Acceptance criteria

Exactly as commissioned: every registered module audited (done, Phase 1);
every Tier 1/2/3 module meets its standard; all question quotas met; all
solutions complete with recomputed numbers; all code runs; all links resolve;
duplicates removed; build.py, check.py and browser tests pass; mobile and
keyboard navigation checked; final report records exact counts. Status ladder:
`drafted` → `reviewed` → `complete` only on the tier standard. This platform
does not replace an Imperial degree or official teaching, and says so.
