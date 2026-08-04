# Build log — stage reports

## Stage 1 · Research & verification (complete)
- **Created:** `data/curriculum-research.json`, `data/curriculum-years.js`, `data/resources.js` (61 verified links), `data/sources.js`, `data/uncertainties.js`, `docs/curriculum-report.md`, `docs/assumptions.md`.
- **Features:** curriculum verified against the official 2025–26 programme specification (L1N3) + handbooks; adversarial cross-check found no material discrepancies; 16 uncertainties recorded honestly.
- **Tests:** resource links individually fetched (2 Aug 2026); spec/handbook conflicts documented.
- **Unfinished:** none.

## Stage 2 · Scaffold, schemas & engine (complete)
- **Created:** `css/main.css`; `js/` core, engine, quiz, validate, render, dashboard, weekly, plan, onboarding, flashcards, settings, pyrunner, tests; 29 top-level pages; seed data (`current-plan.js`, `mistake-patterns.js`, `subjects.js`, `mappings.js`); `tools/` generators, build, check, set_content_status; README, package.json, `docs/architecture.md`, `docs/content-guide.md`.
- **Features:** editable plan (add/remove/drag-reorder/status/confidence/mistakes/links), diagnostic onboarding (suggestions never auto-applied), prerequisite engine (locked/nearly/ready/completed/stretch), five separate progress systems, weekly companion with workload caps + pause/exam/revision-only modes, search with year/subject/difficulty/readiness filters, bookmarks, notes, flashcards + formula mode + random questions, export/import/reset, dark/light themes, in-browser Python runner.
- **Tests:** 19/19 in-browser tests pass (engine, storage, quiz scoring end-to-end, malformed-data handling, import/export, cross-references).
- **Unfinished:** none.

## Stage 3 · Deep reference modules (complete, final verification pass pending for two)
- **Integration and its applications** (`fc-integration`): 9 lessons + hub + formula sheet + 2 module quizzes + problem set + timed assessment + data registry. Status: **reviewed** (arithmetic verification pass queued).
- **Econometrics 1** (`y2-econometrics-1`): 8 lessons + hub + assessments. Independently verified — ~350 numerical claims recomputed, 13 issues found and fixed. Status: **complete**.
- **Corporate Finance and Capital Markets** (`y2-corporate-finance-and-capital-markets`): 8 lessons + hub + assessments. Verifier recomputed ~340 numbers on lessons (zero genuine arithmetic errors; 5 prose defects fixed); hub/parts written after that snapshot. Status: **reviewed** (re-verification queued).
- **Tests:** `tools/check.py` — all three modules link-clean and quiz-valid.

## Stage 4 · Projects, interview cards, assessments data (written; verification pass pending)
- 17 projects with real, individually verified datasets, prerequisite gates, rubrics summing to 100, GitHub structures.
- 24 interview cards with ten-second/plain/technical/natural answers, follow-ups, mistakes, plan links.
- 2 diagnostics + 3 problem sets + 3 timed exams aggregated. Still missing: 2 economics essays, 2 finance case studies, 1 integrated data task (agent blocked by session limit; queued).
- **Tests:** schema validation 0 issues; quiz JSON all parses; cross-references resolve.

## Stage 5 · Systematic expansion (queued — blocked by session limit until 22:40 London)
- Remaining: 16 foundation companion pages, 33 year-module pages, their data parts, and three verification agents. The 16 outstanding `check.py` problems are exactly the links into these future foundation pages.

## Next concrete stage
At the 22:40 limit reset (auto-triggered): relaunch expansion workflow → re-run data-content leftovers → final verification workflow (fc-integration + corporate-finance re-verify, projects/cards verify) → `build.py` + `check.py` to zero → browser QC (mobile, dark mode, maths rendering) → truthful `docs/completion-report.md`.

## Stage 6 · Assessment expansion + full verification (complete)
- 67 problem sets/practice sheets live (ladders, singles, sheets, module sets, integrated task) — all adversarially verified across two passes; 25+ corrections applied, each recomputed before editing.
- All 49 expansion pages verified (6 verifiers, 19 issues fixed); statuses promoted to `reviewed` in data and page badges.
- Final gates: check.py zero problems (106 pages, 80 quizzes); tests.html 19/19; runtime validation 0; browser QC on a clean origin (incl. mobile breadcrumb fix).
- Honest completion report written: docs/completion-report.md.

## Stage 7 · Depth-upgrade Phase 1 — audit (complete)
- Mechanical inventory: `tools/depth_inventory.py` → `docs/depth-inventory.json` (52 modules; exact pages/words/quizzes/examples/solutions/code/PS/flashcards/bank counts).
- Qualitative audit: 6 read-only agents, 52/52 modules → merged in `docs/depth-audit.json`.
- Deliverables: `docs/DEPTH_AUDIT.md` (~49k words; per-module strengths, gaps, proposed lesson structures, tiers) and `docs/MODULE_EXPANSION_PLAN.md` (preservation rules, Phase 1b UX prerequisites, new fc-statistical-inference module, 8 phases in 4-6-agent batches, ~1,450 est. agent-hours).
- No content edited; check.py/tests unaffected. Next: Phase 1b (sticky TOC, Essentials/Full modes, checkpoints, hub upgrades, guide §4b), then Phase 2 batch 2.1.

## Stage 8 · Depth upgrade — Phase 1b + Stage A start
- Approved scope: Stage A only (~87 lessons, quantitative core) per docs/STAGE_A_QUANT_PLAN.md; Advanced ML and all non-core expansion deferred to Stage B pending Stage A verification + quality report.
- Phase 1b UX built once and verified: sticky lesson TOC (data-lesson-toc), Essentials/Full study modes (persisted; .full-only), stop-and-practise checkpoints, hub lesson rosters with done-states, content-guide §4b. build.py + check.py clean after.
- id-preservation tooling added (tools/id_snapshot.py); baseline captured pre-A1.
- Batch A1 launched: fc-optimisation + fc-multivariable, 3 agents each (lessons 1-3 / lessons 4-6 + hub + registry / qbank + 2nd timed set + cumulative test).

### Batch A1 — interim state (halted by exhausted usage credits)
- Landed and gate-checked: optimisation lessons 1-3; multivariable lessons 1-4 + hub roster + registry + qbank + 2nd timed set + cumulative test. id-preservation OK (+7 files, +12 lesson ids, +7 quiz ids, +1 PS; nothing lost).
- Outstanding in A1: optimisation lessons 4-6, optimisation hub/qbank/assessments-extra, multivariable lessons 5-6. check.py currently reports only the expected forward-references into those files.
- HARD BLOCKER: subagents refused with "out of usage credits" (not a time-window reset). Resume: Workflow({scriptPath: workflows/scripts/efds-stage-a1-wf_a273a584-713.js, resumeFromRunId: "wf_a273a584-713"}) — 3 agents cached, 3 re-run.
- build.py duplicate-key check fixed to ignore .lessons.js push-files (assignment-only matching).

### Batch A1 — COMPLETE (resumed on Opus after credit top-up)
- Resume ran only the 3 failed agents (3 cached, 0 landed files regenerated). Script edited first so the multivariable agent wrote lessons 5-6 ONLY and was told not to touch the landed lesson-04 — timestamps confirm it: mv L04 20:49 (pre-stop) vs L05/L06 21:30, opt L04-06 21:25-21:40.
- Delivered: fc-optimisation 6 lessons + hub roster + registry + 55-question qbank + 8 flashcards + 2nd timed set + cumulative module test; fc-multivariable identically. Both modules now 7 registry lessons, 60 bank questions, 15-16 flashcards.
- Depth achieved: optimisation 44,269 words / 7 pages / 35 quiz questions; multivariable 41,165 words / 7 pages / 34 quiz questions (was ~5,500 words, 5 quiz questions each).
- GATES ALL CLEAN: build.py OK; check.py "QC clean" (20 forward-refs resolved to 0); tests.html 19/19; EFDS.validateData() 0; id-preservation OK (77->89 files, 74->86 lesson ids, 80->92 quiz ids, 67->69 problem sets, 52 module keys and 462 topic slugs unchanged — nothing lost).
- UX layer verified on real Stage A content (lesson-05): sticky TOC 26 links, mode toggle, 3 checkpoints, 2 full-only blocks, 5 solutions, 5-question quiz, 613 KaTeX renders; Essentials mode hides 4,799 of 9,224 words while keeping the quiz visible; toggle restores exactly.
- Arithmetic spot-check (sympy, independent): lesson-05 quiz Q2 lambda=2 and Q4 lambda=1/10 both confirmed. Full recomputation remains the A6/A7 verification wave's job.
- build.py duplicate-key detector fixed to match assignments only, so .lessons.js push-files no longer false-positive.
- STOPPED after A1 per instruction. A2 NOT launched.

## Stage 9 · Depth upgrade — batch A2 (COMPLETE, Opus)
- Delivered 19 lessons: fc-probability 6, NEW fc-statistical-inference 6 (module registered in curriculum.js + hub + base registry), fc-python 4 (numpy/pandas/matplotlib+MC/capstone), prereq pack 1 (fc-algebra 2: completing-the-square + polynomials; fc-exponents-logs 1: log-linearisation). Plus probability & inference qbanks, 2 extra timed sets, 2 cumulative module tests, additive hub rosters on 5 hubs.
- GATES: build.py OK; check.py QC clean; tests.html 19/19; runtime validation 0; id-preservation OK (89->109 files, 86->105 lesson ids, 92->112 quiz ids, 69->71 PS, 52->53 module keys, 462->466 slugs — nothing lost).
- CODE EXECUTION: all 63 new A2 code blocks execute (63/63); whole platform 126/126 pass, 44 skipped as non-runnable by design.
- MATHS SPOT-CHECK: 24 answers across all 12 probability/inference quizzes independently recomputed (combinatorics, Bayes/PPV, binomial & Poisson, variance identities, SE/CLT, MSE, MLE, t-intervals, sample size, power, FWER, PPV) — 24/24 correct.
- Environment: scipy 1.18.0 and pandas 3.0.5 installed (absent during A1), so pandas/scipy examples are now genuinely verifiable.
- TOOLING: tools/run_code_examples.py added (cumulative per-page execution; skips indented fragments, prose-flagged debugging exercises, and model answers inside details.solution that assume reader-applied fixes; ignores machine-dependent timing lines). check.py placeholder pattern tightened — "to be written" occurs in legitimate prose.
- DEFECT D1 RAISED THEN WITHDRAWN: multivariable lesson-06 gradient-check output was verified correct in its true pedagogical context (post-sign-fix, pre-chain-factor-fix, at the false destination) — reproduces to every digit. See docs/open-defects.md. No content change made; open defects now zero.
- OUTSTANDING Stage A work (honest): fc-python, fc-algebra and fc-exponents-logs still have base-level qbanks (6 questions each) and no -extra assessments; their quota top-up belongs to the later assessment batch. A3 NOT launched.

## Stage 10 · Depth upgrade — batch A3 (COMPLETE, Opus)
- Delivered 15 lessons: y1-mathematical-foundations 6 (logic/sets/proof, number systems & reals, sequences/series/TAYLOR, matrices/elimination/rank incl. row-rank=column-rank proof, eigenvalues/quadratic forms, probability & modelling); y1-probability-and-statistics 6 (discrete RVs, continuous/normal, joint+total expectation & variance, sampling/LLN/CLT, estimation/MLE, correlation->OLS bridge); prereq pack 2 exactly as planned (rational functions & asymptotes, continuity theorems/IVT+EVT, complexity & big-O); reference gap-fills (fc-integration l10 Type II improper integrals & failing expectations, y2-econometrics-1 l09 matrix OLS & Frisch-Waugh-Lovell, y2-cf l09 payout policy & Modigliani-Miller).
- Data: 2 new qbanks (+55 each) and 2 second timed sets + 2 cumulative tests for MF and P&S; 3 retrieval-weighted qbank top-ups (+40 each) and 3 cumulative module tests for the reference modules; 8 additive registry parts; additive hub rosters on 8 hubs.
- ALL TEN GATES PASS:
  1 build.py OK (32 assessment parts)
  2 check.py QC clean (156 HTML files, 130 quizzes)
  3 tests.html 19/19
  4 runtime validation 0 issues
  5 id-preservation: nothing lost (109->127 files, 105->123 lesson ids, 112->130 quiz ids, 71->73 PS; module keys 53 and slugs 466 unchanged)
  6 maths spot-check: ALL 30 numeric answers across all 12 new MF and P&S lesson quizzes independently recomputed - 30/30 correct (two initial flags were auditor error from truncated question text: PS-L01Q2 asks for VARIANCE of total loss = 0.7899; PS-L06Q3 tests H0 beta=1 not 0, t=2.2482 with p, t-crit and CI all reproducing)
  7 code execution: 56/56 new A3 blocks run clean
  8 rosters/links: 15 multi-lesson modules, 74 lesson pages, rosters and internal links clean (new tools/check_rosters.py)
  9 A1/A2 integrity: all 54 files SHA-256 verified byte-identical (docs/a1-a2-hashes.txt)
  10 logs updated
- Module depth now: MF 67,132 words / 7 pages; P&S 67,815 / 7; fc-integration 41,863 / 11; econometrics-1 46,801 / 10; corporate-finance 49,802 / 10.
- Zero open defects. A4 NOT launched.
