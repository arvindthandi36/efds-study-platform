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

## Stage 11 · Depth upgrade — batch A4 (COMPLETE, Opus)
- Scope as approved: Econometrics 2, Machine Learning, Operations Research. 15 lessons, 5 per module.
  * Econometrics 2: stationarity/ergodicity/ACF; AR-MA-ARMA with Box-Jenkins; inference under dependence (HAC/Newey-West, DW, Breusch-Godfrey, clustering); unit roots, spurious regression, Dickey-Fuller, cointegration and ECM; forecasting with strict no-lookahead evaluation and Diebold-Mariano.
  * Machine Learning: bias-variance decomposition derived; ridge/lasso/elastic net with cross-validation from scratch; logistic regression, full metric family, threshold-as-decision-problem and calibration; CART/bagging/random forests/boosting; ML for economic analysis incl. double/debiased ML demonstrated against a biased naive estimate.
  * Operations Research: LP formulation and geometry; simplex with duality, weak duality proved, shadow prices tied to Lagrange multipliers; integer programming with branch-and-bound by hand; KKT and convex duality; dynamic programming and the Bellman equation with backward induction and value iteration.
- Data: 3 registries (5 entries each), 3 question banks (+55 each), 3 second timed sets, 3 cumulative module tests, 3 additive hub rosters.
- PRE-FLIGHT: working directory confirmed; fresh ID baseline; SHA-256 manifest of 257 A1-A3 files (docs/a1-a3-hashes.txt); LOCAL git checkpoint b3bd85d (337 files, zero remotes — a copied backup folder was rejected because check.py scans **/*.html recursively and would have been corrupted by it).
- INTERRUPTION HANDLED: the econometrics-2 data agent stalled mid-stream (API). Its completed work (lessons 04-05, all 5 registry entries, hub roster) was left untouched; a single follow-up agent wrote only the 2 missing files (qbank, assessments-extra).
- ALL ELEVEN GATES PASS:
  1 build.py OK (35 assessment parts)
  2 check.py QC clean (171 HTML files, 145 quizzes)
  3 tests.html 19/19
  4 runtime validation 0 issues
  5 id-preservation: nothing lost (127->142 files, 123->138 lesson ids, 130->145 quiz ids, 73->76 PS; 53 module keys and 466 slugs unchanged)
  6 A1-A3 SHA-256 integrity: of 257 hashed files, exactly 5 changed and all 5 were expected — the 3 A4 hub roster inserts plus the 2 build outputs. No A1-A3 content file modified.
  7/11 rosters and internal links clean (18 multi-lesson modules, 89 lesson pages)
  8 mathematical checks: all 34 A4 numeric quiz answers independently recomputed — 34/34 correct (3 initial flags were auditor error: a spurious factor in my HAC formula, an omitted irreducible-noise term, and using lambda=2 where the question sets lambda=1)
  9 code execution: 75/75 new A4 blocks run; 259/259 platform-wide
  10 duplicates: zero within-module duplicates platform-wide; 12 cross-module repeats reported as advisory (legitimate where one module builds on another)
- DEFECT FOUND AND FIXED (A4 file, in scope): assessments-y2-machine-learning-extra.js used \[ ... \] display delimiters, which the renderer does not configure (it registers only $$...$$ and \(...\)); 11 display equations would have shown as literal text. Replaced with $$; verified in-browser (259 KaTeX renders, 0 literal delimiters). Flagged by the follow-up agent's own review.
- CHECKER DEFECT FOUND AND FIXED (not a weakening): run_code_examples.py treated any "..." as a placeholder marker, so a block whose DOCSTRING contained an ellipsis was skipped, starving later blocks of its definitions and producing 3 false NameError failures. Now only a bare "..." statement line counts. This makes MORE blocks execute, not fewer.
- Module depth: econometrics-2 6 lessons/61 bank questions; machine-learning 6/60; operations-research 6/61.
- Stage A progress: 61 of ~87 lessons. Zero open defects. A5 NOT launched.

## Stage 12 · Depth upgrade — batch A5 (COMPLETE, Opus 5)
- Scope as approved: y3-financial-engineering-and-stochastic-calculus, y3-derivatives-and-structured-products, y3-investment-and-portfolio-management. 15 lessons, 5 per module, plus 3 registries, 3 qbanks (+55 each), 3 timed sets, 3 cumulative module tests, 3 additive hub rosters.
  * FE: no-arbitrage/replication/one-period binomial/SDF; conditional expectation, martingales, multi-period trees, optimal stopping; random walks -> Brownian motion, quadratic variation; Ito processes, Ito's lemma, Black-Scholes PDE derived by delta-hedging and verified numerically; risk-neutral valuation, change of measure (Girsanov intuition), Monte Carlo with antithetic/control variates and discretisation error.
  * Derivatives: forwards/futures/payoff-profit diagrams/put-call parity with a worked arbitrage; CRR binomial incl. American exercise, dividends and convergence to Black-Scholes; implied volatility by Newton-Raphson, smile and surface; Greeks derived, delta-hedging simulated across rebalancing frequencies; spreads, digital/barrier/Asian exotics, structured notes decomposed with participation rate and issuer margin, scenario/stress, counterparty and model risk.
  * IPM: matrix portfolio mathematics; frontier, GMV and tangency in closed form with realistic constraints and the explicit warning that unconstrained Markowitz is not investable; CAPM/CCAPM, factor models, alpha vs beta, event studies; estimation error, shrinkage, turnover and transaction costs; duration/convexity, VaR by three routes, expected shortfall with a subadditivity violation, stress testing, Sharpe/Sortino/information ratios.
- PRE-FLIGHT: cwd confirmed; RESUME_STATE.md updated with full A1-A4 state, inventory, A4 gate results, checkpoint hashes, manifests, A5 scope, agent split and recovery instructions; fresh ID baseline; SHA-256 manifest of 281 A1-A4 files; local git checkpoint ee05a83 (zero remotes).
- ALL SEVENTEEN GATES PASS:
  1 build.py OK · 2 check.py QC clean · 3 tests.html 19/19 · 4 runtime validation 0
  5 id-preservation: nothing lost (142->157 files, 138->153 lesson ids, 145->160 quiz ids, 76->79 PS; 53 module keys and 466 slugs unchanged)
  6 A1-A4 SHA-256: of 281 files exactly 5 changed, all expected (3 A5 hub roster inserts + 2 build outputs)
  7/12 rosters and internal links clean (21 multi-lesson modules, 104 lesson pages)
  8/9/10 mathematics: all 44 A5 numeric quiz answers independently recomputed (replication deltas, risk-neutral weights, binomial/American prices, BM probabilities, quadratic variation, Ito drift, BS PDE residual, MC path counts and variance reduction, forward prices, put-call parity, CRR factors, d1, implied vol, vega/gamma P&L/break-even, portfolio variance and vol, GMV and tangency weights, CAL, alpha, event-study t, duration+convexity repricing, VaR, ES) — 44/44 correct
  11 code execution: 74/74 new A5 blocks run clean
  13 duplicates: zero within-module duplicates platform-wide
  14 KaTeX: verified in-browser (883 renders, 0 literal delimiters after fix)
  15 crosswalk written and verified against the stored official sources: docs/EFDS_2024_COHORT_CROSSWALK.md
  16/17 docs updated
- DEFECT FOUND AND FIXED (A5, in scope): 11 raw "<" characters inside KaTeX expressions across 3 A5 lessons (e.g. \(0\le t<T\)) where "<" was immediately followed by a letter — the HTML parser treated them as tag starts and swallowed the rest of the expression, so the maths rendered as literal text. Replaced with &lt; at exactly those 11 positions (the other 54 raw "<" occurrences are followed by digits, backslashes or spaces and render correctly, so were left alone). Verified in-browser: 883 KaTeX renders, 0 literal delimiters.
- Auditor error noted for honesty: 3 of my initial 44 maths checks flagged wrongly because I worked from truncated question text (variance-vs-standard-error reduction factor; a question asking for q not delta; wrong weights and sigma_23). All authored answers were correct.
- Artefact disclosed: an agent created .claude/launch.json inside the project (a local preview config). Harmless, inside the project folder, affects no gate; left in place rather than deleted.
- Module depth: FE 59,493 words / 6 pages; Derivatives 70,781 / 6; IPM 67,507 / 6.
- Stage A progress: 76 of ~87 lessons. Zero open defects. A6, A7 and Stage B NOT launched.

## Stage 13 · Depth upgrade — A6 independent verification (PARTIAL, honestly reported)
- PRE-FLIGHT: cwd confirmed; RESUME_STATE.md updated with full A1-A5 state, disk-recounted inventory, A5 gate results, checkpoint hashes, manifest/tool paths, verifier split and recovery instructions; fresh ID snapshot; SHA-256 manifest of 305 files; local checkpoint 0d2d5c0 (zero remotes); build.py + check.py passed before launch.
- SIX read-only verifiers launched; each could write only its own report under docs/a6-verification/ and returned only counts, to protect context.
- **4 of 6 scopes completed**: foundations-maths, probability-statistics, optimisation-or, platform-audit.
- **2 of 6 scopes FAILED** (agents stalled on all 6 attempts, no reports): econometrics-ml and finance. Their material — Econometrics 1 additions, Econometrics 2, Machine Learning, Corporate Finance additions, Financial Engineering, Derivatives, Investment & Portfolio Management — is NOT independently verified by A6 and is reserved for A7.
- Effort in completed scopes: ~310 + ~480 numerical claims recomputed; 48 LP solves, 4 simplex tableaux, 5 branch-and-bound trees, 9 KKT problems, 7 Bellman tables; 333 code blocks executed platform-wide (333 pass); 79 problem sets + 18 exams schema/mark-arithmetic audited; 1,067 questions + 576 flashcards duplicate-scanned; ~2,300 KaTeX regions scanned; 305 files hash-verified. Verifiers self-withdrew 19 disagreements as their own error.
- FINDINGS: 21 total — 1 critical, 2 high, 5 medium, 13 low.
- FIX-01 APPLIED (A6-PLAT-001 critical, -002 high, -003 high; one root cause): raw "<" followed by a letter inside KaTeX puts HTML5 into the tag-open state, destroying everything to the next ">". Independently enumerated with a new tool (tools/fix_katex_lt.py) BEFORE editing: 40 occurrences in 20 files — a superset of what was reported. Impact included the correct answer of two cumulative module tests, up to ~1,255 characters of a single solutionsHtml, and the whole Diebold-Mariano passage of econometrics-2 L05. Escaped to &lt; only where genuinely hazardous. Post-fix: scanner 0 remaining; build/check/rosters/duplicates clean; id-preservation diff IDENTICAL (157/153/160/79/53/466); in-browser 516 KaTeX renders, 0 literals, restored passage present.
- The other 18 findings (5 medium, 13 low) are documented in docs/A6_VERIFICATION_REPORT.md and left UNFIXED: the A6 rule requires independent reproduction before any content edit, and context was exhausted. They are reserved for A7 alongside the two unrun scopes.
- A7 and Stage B NOT launched.

## Stage 14 · A6 verification COMPLETED (all 11 scopes) — fixes still pending
- State verified against disk and Git before work: HEAD d9b1bca, branch main, zero remotes, all 7 inventory figures matching (157 pages / 1,120,852 words / 53 modules / 153 lessons / 160 quizzes / 79 PS / 18 exams). No discrepancies found between RESUME_STATE.md and disk.
- Pre-continuation checkpoint 7129ef7 (build OK, check clean, fresh ID snapshot, 305-file manifest).
- The two scopes that stalled in the first A6 attempt were re-run as SEVEN narrow single-module scopes, in two batches of 4 and 3. ALL SEVEN COMPLETED. A6 verification coverage is now 11 of 11 scopes.
  * Batch 1 (4/4): econ1-additions, econometrics-2, machine-learning, corporate-finance-additions — 0 critical, 0 high, 12 medium, 18 low, 32 false positives self-withdrawn.
  * Batch 2 (3/3): financial-engineering, derivatives, investment-portfolio — 0 critical, 0 high, 5 medium, 20 low, 28 false positives self-withdrawn.
- CUMULATIVE A6 FINDINGS: 76 (1 critical, 2 high, 22 medium, 51 low) across 11 reports; 79 disagreements self-withdrawn by verifiers as their own error.
- The only critical and high findings share one root cause and were ALREADY FIXED as FIX-01 (40 KaTeX "<" hazards across 20 files). No critical or high finding remains open.
- Verifier headlines report the content itself as numerically sound: simulations reproduce digit-for-digit from stated seeds; FWL matches to machine precision; the DML bias comparison re-runs exactly; every MM/tax-shield/WACC figure reproduces; all 101 derivatives quiz/exam answer keys correct; every IPM correct-answer index right. The open findings are predominantly wrong stated numbers in prose, mislabelled distractors and imprecise claims — not broken mathematics.
- STOPPED HERE at the context limit. The 73 open medium/low findings have NOT been independently reproduced and NOTHING has been fixed beyond FIX-01, because the A6 rule forbids editing on trust.
- A7 NOT started. Stage B NOT started and not approved.

## Stage 15 · A6 fix phase + A7 final quality control — STAGE A COMPLETE (5 August 2026, Opus 5)
- PRE-FLIGHT: state verified against disk and Git before any work — HEAD a7c6cde, branch main, clean tree, ZERO remotes, `shasum -c docs/a6b-hashes.txt` 0 mismatches over 305 files, all 11 A6 scope reports present, build OK, check.py clean, id-preservation unchanged. **No discrepancies between RESUME_STATE.md and disk.** Pre-fix checkpoint 639a65b.
- REPRODUCTION (the A6 rule discharged): all 73 open findings (22 medium, 51 low) independently reproduced — one agent per verification scope, each required to read current disk bytes, recompute every number from the source page's own stated premises, and re-run seeded simulations from their stated seeds. Reports: docs/a6-verification/repro/*.md.
- ADVERSARIAL AUDIT: every confirmed-defect AND every false-positive call given to a second agent instructed to REFUTE it (65 audits). Auditing both directions was deliberate — a wrong "false positive" silently buries a real bug. The audit OVERTURNED 1 call and CORRECTED THE PROPOSED EDIT IN 16, which is the main reason to run it.
- CLASSIFICATION of the 73: 64 confirmed defects · 3 tooling defects · 3 optional improvements · 2 curriculum uncertainties · 1 false positive · 1 already fixed by FIX-01.
- TWO NEW DEFECTS FOUND DURING REPRODUCTION, absent from the original 76: A6-CORPOR-002b (PV term printed 93.342518; 105/1.04^3 = 93.344618, so the displayed terms did not sum to the displayed total) and A6-DERIVA-008b (60e^0.05 printed 63.0770; it is 63.0763, and storage 1.2735 should be 1.2742). Both verified independently before logging.
- THE OVERTURNED CALL: A6-DERIVA-008 was reproduced as a wrong distractor, then downgraded to optional-improvement on audit — the same qbank does the same thing elsewhere with values nobody would call typos, so it is that file's authoring convention, not a defect. NOT changed. Its adversary found the real slip beside it (008b above).
- FIX PHASE: 64 defects applied in 11 file-disjoint scopes, 64/64 applied, 0 failed. Fixers were forbidden to touch data/generated.js and data/assessments.js (AUTO-GENERATED) or to run the build; tools/build.py was run once centrally afterwards. Each scope then independently verified by a different agent re-reading disk bytes, recomputing arithmetic and auditing git diff hunk by hunk.
- ERROR CAUGHT IN A FIX BRIEF ITSELF: the A6-PLAT-007 brief said entropy bounds carry a mark in "question 1(d)"; they are in question 3 (the third <li> of questionsHtml is "The stochastic discount factor"; question 1 is "Mean-variance and the CAPM"). The fixer reproduced the brief faithfully; the post-fix verifier caught the underlying error. Corrected before commit, and the fix record itself amended. Fix commit aa66e71.
- INTEGRITY GATE: 44 files changed since 639a65b, EVERY ONE maps to a defect ID; the only unmapped files are the two auto-generated build outputs. Independently re-derived by the diff-discipline sweep over 90 hunks / 336 new-side fragments.
- A7 QC: six independent read-only sweeps (maths regression, links/anchors, data schema, render/KaTeX, diff discipline, docs honesty) plus a completeness critic. 23 findings. The maths sweep recomputed all ~82 changed numeric values AND sampled ~200 untouched claims across 15 files as a regression check. The links sweep was CLEAN over 3,916 hrefs, 250 fragments, 961 id attributes, 0 orphan pages.
- SIX A7 DEFECTS FOUND AND FIXED: A7-001 (a `\,` thin space before a superscript = KaTeX parse error, so an OLS-variance distractor rendered as red raw LaTeX — pre-existing, confirmed against the site's own KaTeX 0.16.11); A7-002 (mark scheme awarding B1+B1=2 against a [3] tag — same class as A6-CORPOR-001 but at sub-part granularity, which totals-only checking cannot see); A7-003 (M1/A1 for a [1]-tagged part); A7-004 (exam-level id duplicating its own quiz id, the only cross-namespace collision); A7-005 (=1.388/0.675=2.056 where the expression shown evaluates to 2.055225); A7-006 (the standing KaTeX gate scanned 321 files and missed js/onboarding.js and data/mappings.js — globs widened).
- ONE A7 FINDING REJECTED as a false positive: missing data-subject on two quiz divs is deliberate and documented in both module files' own headers ("No subject tag is applied because the module sits outside the platform's technical subject areas").
- ALL FOURTEEN GATES PASS: build OK · check.py QC clean (186 HTML / 160 quizzes) · rosters clean (21 modules, 104 lesson pages) · no within-module duplicates · KaTeX `<` gate 0 in 0 · id-preservation nothing lost (157/153/160/79/53/466) · code 333/333 · tests.html 19/19 · validateData 0 · console 0 errors · RUNTIME KATEX PARSE GATE 24,156 regions / 0 errors · WHOLE-CORPUS RENDER GATE 153/153 pages loaded in a real browser, 61,911 KaTeX nodes, 0 .katex-error, 0 literal delimiters · integrity mapping clean · project fragment verified end-to-end.
- METHOD NOTE (near-miss worth recording): the first run of the runtime KaTeX gate reported 25 parse errors. All were a HARNESS artefact — the data layer stores `&lt;` entities which the browser decodes on innerHTML insertion BEFORE KaTeX sees them, so feeding raw stored strings to KaTeX fails where the real path succeeds. That is FIX-01 working as designed. The gate was corrected to decode first, then reported 0. A second harness artefact (20 "errors" on algebra.html) was my regex mis-parsing the double-backslash JS-literal form; the page renders 222 KaTeX nodes with 0 errors.
- DOCS CORRECTED after the honesty sweep: RESUME_STATE.md claimed "not a git repository … no commits or pushes were ever made" (false since the pre-A4 checkpoint, and contradicted by its own citation of commit hashes) and described the A6 fix phase as not done; completion-report.md presented v1 figures as current (now marked SUPERSEDED); open-defects.md read "Open: (none)" (now carries all six); the cohort crosswalk said "cross-linked to" where no hyperlink exists and classified ESG "not covered" while two identically-treated topics were called "thin".
- INVENTORY recounted from disk: 157 content pages (186 HTML files incl. 29 shells) · 1,121,123 words (the long-quoted 1,120,852 predates the fix-phase prose edits; re-running the same routine against the pre-A6 tree reproduces 1,120,852 exactly) · 53 modules · 153 registered lessons · 160 quizzes · 79 problem sets · 18 timed exams.
- SIX ITEMS LEFT OPEN, all in docs/open-defects.md. The important one is O4: subject-matter verification has ONLY EVER covered the Stage A additions — 61 of 104 lesson pages and 40 of 53 hub pages are named in no verification report, 502 of 804 embedded quiz questions sit on pages nobody has recomputed, and no automated gate checks mathematical truth (check.py verifies an answer index is in range, never that it is right). Also open: choice-position bias (819/1,161 MC items key index 0, nothing shuffles at render time, and no minimal fix exists because 46 explanations reference choice positions); module tests scored by count not published marks (7.86% of answer patterns cross a band); 9 unreachable exam markSchemes; 2 unimplemented checks advertised in check.py's docstring; and a code gate narrower than "333/333" implies (91 blocks skipped, 44 of them still showing the learner an unchecked expected output; 76 expected lines dropped by an over-broad timing regex).
- Report written: docs/A7_FINAL_QUALITY_REPORT.md (authoritative).
- STAGE A IS COMPLETE. No lessons or modules were added; no content was broadly rewritten — every edit was a minimal, individually reproduced correction. STAGE B NOT STARTED and not approved. Local-only throughout: zero remotes, nothing pushed, published or deployed.

## Stage 16 · STAGE B — subject-matter verification of all legacy content (COMPLETE, 5 August 2026, Opus 5)
- SCOPE re-derived from the A6 reports' DECLARED remits rather than incidental mentions (a page named only under "Not checked / out of scope" does NOT count as covered): 30 uncovered lesson pages, 52 uncovered hub pages, 428 quiz questions, 364,254 words, 18,670 KaTeX regions. This differs from A7's indicative 61/40/502, which used a looser test; the two sets do not nest (more uncovered hubs, fewer uncovered lessons). Stage B took the SUPERSET — it verified all 82 uncovered pages AND re-solved the 376 quiz questions on A6-covered pages, so all 804 answer keys platform-wide are independently worked.
- METHOD: every page read end to end; every worked example, formula application, table cell and prose figure recomputed from first principles in python3 without copying the page's own arithmetic; seeded simulations re-run from their stated seeds; code blocks executed and diffed against expected-output; formula sheets and definition boxes checked against standard statements for missing hypotheses, dropped factors, wrong signs; economics/finance reasoning checked, not only arithmetic. EVERY quiz question solved FROM THE STEM ALONE before the stored answer index or explain text was read.
- RELIABILITY: 7 of the first 18 batches failed on API stalls/dropped connections; re-run at halved scope, then one at a single page per agent. No batch was reported complete on a partial run. One report (fc-hubs-c) was complete on disk but lost its structured return to a disconnect; its findings were transcribed from its own report and marked as such.
- COVERAGE ACHIEVED: **157/157 content pages · 804/804 quiz questions · ZERO answer-key disagreements platform-wide.** Not one correct-answer index in the platform is wrong; established independently in both passes.
- FINDINGS: 180 total — 82 confirmed defects (3 high, 34 medium, 45 low), 92 optional improvements, 2 curriculum uncertainties, 2 false positives, 2 tooling defects.
- SECOND REVIEW of the 55 confirmed defects whose correction was not mathematically obvious: 19 upheld as proposed, **34 upheld with the fix CORRECTED by the reviewer**, 1 overturned, 1 cannot-fix-safely. The review changed the proposed edit in 62% of cases — over half the first-pass corrections would have been wrong, incomplete or would have introduced a new error if applied as written. OVERTURNED: B-y2h-2-004, where the first verifier substituted "proportion of MSE surviving" for "proportion gained" and misread a correct sentence.
- 80 DEFECTS FIXED in file-disjoint scopes, each independently verified afterwards by a different agent re-reading bytes, recomputing arithmetic and auditing git diff hunk by hunk. All scopes clean, no collateral damage, none skipped or failed.
- THE THREE HIGH-SEVERITY DEFECTS, all teaching a wrong idea rather than a wrong digit: (1) B-fc-python-013 — Lo's Sharpe standard error applied to the ANNUALISED Sharpe with n = 36 MONTHLY observations, understating it by sqrt(12); the second reviewer correctly returned NO single-span edit because the convention was load-bearing across NINE mutually consistent passages and a partial fix would have been strictly worse, so it was fixed as one coordinated nine-site pass with independently verified numbers (se 0.168 -> 0.5777 ~= 1/sqrt(3); "one standard error from zero" -> 0.31; interval -0.15..+0.51 -> -0.95..+1.31; "8.5 years" -> ~100 years; "34 years" -> ~400 years), quiz answer index untouched. (2) B-fc-python-012 — return attribution reversed: alpha is 94% of the headline gap, not "a quarter", contradicting the page's own Solution 5. (3) B-y3h-4-002 — the "Nordhaus-flavoured" discounting calibration was given STERN's rate of pure time preference and the passage then attributed the famous disagreement to eta and g rather than delta, inverting the central point of the best-known debate in climate economics (Nordhaus DICE-2016R gives r = 4.40%, not 3.1%).
- TWO SYSTEMIC PATTERNS: lesson counters and end-of-module pointers wrong in THREE modules (Corporate Finance and Econometrics 1 have nine lessons but every page read "Lesson N of 8", and lesson 8 of each declared itself final with no forward link; fc-integration L09 likewise despite L10 existing) — a learner following page navigation would silently have skipped a whole lesson in each case, now corrected with forward links; and several quiz distractors carried mistake-pattern tags that did not match their misconception, so a wrong answer routed revision to the wrong topic (Dijkstra ties -> probability-misinterpretation; greedy-vs-DP -> mean value theorem; binomial risk-neutral probability -> integration limits), all retagged to ids that resolve, array lengths unchanged.
- DELIBERATE INTERPRETATION, stated openly: four numeric tolerances were corrected because the band graded the WRONG METHOD as correct (Bayes base rate accepted the answer dropping the P(not default) weight; the EAR question accepted e^0.06-1 which its own explanation names as an error; a forward-rate question accepted the linear route; and a growing-perpetuity question REJECTED the correct answer rounded to the nearest pound). "Preserve quiz behaviour" was read as protecting the engine, scoring and persistence, not a tolerance that lies to the learner. No answer value was altered. Multiple-choice options were NOT reordered, per instruction.
- ALL SIXTEEN GATES PASS: build OK · check.py QC clean (186 HTML / 160 quizzes) · rosters clean · no within-module duplicates · KaTeX < gate 0/0 · id-preservation nothing lost (157/153/160/79/53/466) · code 333/333 · quiz+answer-key validation 804 questions 0 structural problems · every mistake-pattern id resolves · tests.html 19/19 · validateData 0 · console 0 errors · runtime KaTeX 24,156 regions / 0 parse errors · WHOLE-CORPUS RENDER 153/153 pages, 61,953 KaTeX nodes, 0 errors, 0 literal delimiters · integrity 61 changed files ALL mapped to a defect id (80 distinct ids) · clean tree after commit.
- data/generated.js and data/assessments.js are UNCHANGED from the Stage B baseline: every fix landed in a content page, not a data/parts source. Build re-run to confirm idempotence.
- O4 in docs/open-defects.md is now CLOSED. Five items remain open (choice-position bias, mark-weighted scoring, unreachable exam markSchemes, two unimplemented check.py checks, the narrow code gate) — none is a wrong answer or a broken derivation.
- Report: docs/STAGE_B_REPORT.md. VERDICT: the platform is ready for normal learning use. No Stage C proposed. Local-only throughout: zero remotes, nothing pushed, published or deployed.
