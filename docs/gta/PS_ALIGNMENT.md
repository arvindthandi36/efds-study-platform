# BUSI40002 Probability and Statistics — ground-truth alignment report (wave 2)

Date: 2026-12-19. Analyst: read-only pass over the extracted text of the real Imperial
course PDFs in `/private/tmp/claude-501/s/587272773773/scratchpad/gta/pdf-text/` (prefix `ps-`),
the corrections guide
`/Users/arvindthandi/Downloads/Probability and Statistics/01_Project_Upload/Y1_ProbStats_B00_START_HERE_Contents_Corrections_and_Bridge.txt`,
and the module's rows in
`/Users/arvindthandi/Downloads/Course Quality Register/Issue_Register.csv`,
compared against the platform's PS module (hub, lessons 01–06, registry, qbank, assessments)
and the foundation-companion probability strand.

**Evidence limitations (stated once, honestly):**

- `ps-official-solutions.txt` truncates at "PAGE 12 of 19", mid-way through the Problem Set 5
  solution. Official solutions to PS5 (most), PS6, PS7, PS8 and PS9 are therefore **not in the
  extracted evidence**; their known defects are taken from the B00 corrections, which audited them.
- `ps-midterm-and-practice-solns.txt` truncates at "PAGE 3 of 7", inside Q1 of the November-2023
  midterm. The full question list and solutions of both real midterms are **not visible**; what is
  known is Q1 (ten dice, five red five green) on both papers, the instruction blocks, and the
  tutor's annotation that binomial knowledge underpins several questions.
- Per-question **mark allocations are not printed** anywhere in the extracted papers. Timing of the
  midterm is not stated in the extraction (the final is stated as two hours on the practice paper).
- `week4_officehour_qandas.pdf`, weeks 5–6 tutorial notes and the handwritten lecture notes (B02)
  were not extracted; week 5 had no tutorial and week 6 was midterm Q&A per the week-4 plan.
- B00 cautions that historical exam instructions "do not establish the permitted aids or format for
  a different year's assessment". Under the platform's hard rule 7 the 2024-25 delivery IS the
  2024-entry cohort's delivery, so the practice-paper formats below are the correct calibration
  target, with this caveat recorded.
- Extraction scrambles stacked fractions and superscripts; all mathematics asserted below was
  reconstructed and checked independently, never transcribed.

---

## 1. Real course map

Module leader Fanyin Zheng (lectures), tutorial leader Ragvir Sabharwal (weekly tutorial classes).
Grading: **midterm exam 30% (sat 6 November), final exam 70% (January exam period)**. Problem sets
unmarked but "you will not do well if you do not work on problem sets"; each set is reviewed in
detail in the following week's tutorial. Core texts Larsen & Marx 6e (cited "LM" per lecture) and
Stock & Watson 4e ("SW"); supplementary Blitzstein & Hwang. Two extra lectures were scheduled
(late November 9–11am; mid-December 2–3pm).

### Sessions as delivered (syllabus + slide outlines)

| # | Lecture content | Refs | Platform home today |
|---|---|---|---|
| 1 | Sets/events, probability axioms and properties, counting: multiplication rule, permutations, combinations, birthday problem | LM 2.1–2.3, 2.6–2.7 | fc-probability L01 |
| 2 | Conditional probability, law of total probability, Bayes' rule, independence (pairwise vs mutual), Monty Hall | LM 2.4–2.5 | fc-probability L02–L03 |
| 3 | Discrete and continuous RVs, pdf/pmf, cdf, binomial, uniform | LM 3.1–3.4 | y1 L01, L02 |
| 4 | Expectation and variance, properties, functions of RVs, moment generating functions; IBP review | LM 3.5, 3.6, 3.12 | y1 L01, L02 |
| 5 | Midterm review (PS4) | — | — |
| 6 | Joint/marginal/conditional distributions, independence of RVs, transforming/combining RVs | LM 3.7, 3.8, 3.11 | y1 L03 |
| 7 | Expectation/variance of sums and products, covariance, correlation, **normal distribution incl. linear combinations**, conditional expectation, intro to statistics, moment estimators | LM 3.8, 3.9, 5.1, 5.2 | y1 L03, L02 (part) |
| 8 | Data and random sampling, moment estimators, finite-sample properties (unbiasedness, efficiency), large-sample properties: convergence in probability/distribution, **LLN, CLT** | LM 4.3, 5.2, 5.4, 5.7; SW 2.6, 3.1 | y1 L04, L05 (part) |
| 9 | CLT normal approximations, sample-variance estimators (σ̂² vs s²ₓ), **hypothesis testing**: Type I/II, significance level, critical values, t-statistic, standard error, p-value, one/two-sided, difference of two means, **confidence intervals**; small-sample t marked OPTIONAL | SW 2.4, 3.2 | **no dedicated y1 lesson** |
| 10 | Linear regression, OLS derivation, **the three OLS assumptions**, properties of OLS estimators | SW 4 | y1 L06 |
| 11 | OLS large-sample properties, standard errors, CIs, hypothesis tests on coefficients, R² and fit | SW 4 | y1 L06 |
| 12/13 | Final review; MLE listed "if time allows" — B00: "no dedicated MLE lecture is established" | — | y1 L05 (MLE) |

### What the tutorials and problem sets actually drill (emphasis counts)

Each tutorial reviews the previous week's problem set line by line. Appearance counts
(pset questions + tutorial reviews + exam-paper appearances in the visible evidence):

- **Regression (OLS algebra, assumptions, interpretation)** ~7: PS8 (4 qs), PS9 Q3 (Stock–Watson
  test-score genre), week-10 tutorial, practice final Q4.
- **Conditional probability / Bayes / LOTP / independence** ~7: PS2 (3 qs), PS4 Q3 (Monty Hall
  variant), practice midterm Q2, weeks 2–3 tutorials (incl. rare-disease false-positive intuition).
- **Counting** ~6: PS1 Q3–Q4 (teams; Galileo's dice), practice midterm Q1, real midterm Q1 (both
  years), week-2 tutorial counting review.
- **Joint/marginal/conditional distributions, support regions** ~6: PS5 (4 qs), week-7 tutorial
  (support sketching, double integrals, conditional uniform on [0, 1−x]), practice final Q6
  (bivariate uniform on a triangle).
- **Estimators, LLN/CLT, normal approximation** ~6: PS7 Q1–Q4, week-9 tutorial, practice final Q2.
- **Covariance, sums of RVs, Poisson, MGFs** ~5: PS6 (4 qs), week-8 tutorial (Poisson MGF, E and
  Var; t and χ² as "extra topics"), the variance slide (Var of a sum ≠ Var of a scaled single RV).
- **Expectation/variance identities, Jensen, expected utility** ~4: PS4 Q1 (insurance/utility,
  names "Jensen's Inequality"), PS4 Q2 (Pareto: valid pdf, cdf, when mean/variance are infinite),
  practice midterm Q3 (prove E[(X−c)²] = σ² + (µ−c)²) and Q4 (uniform E, Var, E(1/X)).
- **cdf/pdf discipline** ~4: PS3 Q2–Q4 (cdf of a max, cdf↔pdf both ways, valid-pdf proofs), week 4.
- **Hypothesis testing** ~3 and rising into the final: PS7 Q5 (two-sample gender-pay test), lecture
  9, week-9 tutorial (a ten-step test workflow; "You NEVER accept a null... reject or
  fail-to-reject"; corrected test statistic 4.4722).
- **Law of iterated expectations, indicator variables** ~3: PS9 Q1–Q2 (coffee consumption), practice
  final Q5 (indicators of events on N).
- **Maximum likelihood: 0 appearances** in any pset, tutorial or visible exam question.

Also real but easy to miss: week-1 tutorial drills **integration by parts and double-integral
limits** as the maths toolkit; the hypergeometric distribution is taught through PS3 Q1;
exam papers instruct students to **leave factorials/binomial coefficients unevaluated**.

### Real exam format (assessment calibration target)

- **Midterm (30%, November, sat after the lecture-5 review).** In person, "Complete the exam by
  yourself", "No textbook, no access to internet", **one A4 double-sided page of notes allowed**,
  college-approved calculator allowed (2023 wording: "allowed but not necessary"). Strict
  show-your-work rubric: correct answers with no derivation get **no credit**; missing steps get
  partial credit only. Scope: sessions 1–4 (probability through expectation/variance of single
  RVs). Visible genres: counting with expressions left symbolic; the practice midterm's other
  genres are two-stage conditional/Bayes, a short moment-identity proof, and uniform E/Var plus
  E(1/X). The tutor's annotation on the 2024 paper: several questions hinge on recognising the
  binomial. Question count on the practice paper: 4 (multi-part); marks per question not printed.
- **Final (70%, January, two hours).** "The exam is two-hour long"; closed book; **two A4
  double-sided pages of notes**; calculator allowed; **a standard normal table is provided** (the
  course's table covers negative z explicitly); same show-your-work rubric; "write down any
  assumptions" if a question seems ambiguous. The practice final has **6 multi-part questions**
  spanning the whole module: (1) sum of independent non-identical Bernoullis — E, Var, P(X>0),
  P(X=2); (2) CLT/normal approximation of an average using the table; (3) linear combinations of
  independent standard normals; (4) "State the three assumptions of the linear regression model"
  and assess each in an applied randomised-price scenario; (5) indicator variables — expectations,
  independence check, Var(X+Y), E[(X+Y)²]; (6) bivariate uniform on a triangle — marginal and
  conditional means/variances. No t-table is provided and no question in the visible evidence
  requires one: inference is large-sample z-based (critical values 1.645, 1.96, 1.28 drilled).

### Notation and dialect as THIS course states it

- "pdf" is used for discrete mass functions too: slides 3 write "probability density (mass)
  function (pdf or pmf)", and the pset solutions say "its pdf p(k)" for the hypergeometric.
- Φ(z) for the standard normal cdf; "Z-table"; standardisation (X−µ)/σ.
- σ̂² = (1/n)Σ(Xᵢ−X̄)² (biased, consistent); **s²ₓ = (1/(n−1))Σ(Xᵢ−X̄)²** "often referred to as
  the sample variance". Standard error = "the estimated standard deviation of the estimator".
- "Finite sample properties" (unbiasedness, efficiency) vs "large sample properties" (consistency,
  convergence in probability →ᵖ, convergence in distribution, LLN, CLT). "Moment estimators".
- t-statistic |X̄−µ₀|/√(s²ₓ/n) compared with normal critical values; "p-value"; one-sided vs
  two-sided; Type I/II errors; significance level. Student-t itself is OPTIONAL (slides 9).
- **The three OLS assumptions** (slides 10, Stock–Watson): (A1) E(uᵢ|Xᵢ) = 0; (A2) (Yᵢ, Xᵢ) i.i.d.;
  (A3) finite non-zero fourth moments ("large outliers unlikely"). β̂₁ = S_xy-form; R², SER.
- "Law of iterated expectations" (PS9 wording; tutorials write "LIE") — not "tower property".
- Named in course: De Morgan's theorem, law of total probability, Bayes' rule, Monty Hall,
  Jensen's inequality, hypergeometric, Pareto, Poisson, MGF uniqueness (used to prove the sum of
  i.i.d. Bernoullis is binomial, weeks 7–8 tutorials).
- Not taught anywhere in the evidence: Markov's inequality, Chebyshev's inequality, MSE
  decomposition (the PS7 pre-class textbook excerpt mentions MSE only as "possibly"), Fisher
  information, Cramér–Rao, invariance of MLE, Berry–Esseen, Newey–West/AR(1) corrections,
  geometric and negative binomial families (the negative binomial appears only in B00's own
  authored bridge, which says so explicitly).

---

## 2. Where the platform stands

Six Y1 lessons (discrete RVs; continuous+normal; joint/conditional; sampling/LLN/CLT;
estimation/MLE; correlation→regression), a hub with three mini-lessons (CLT; CIs+tests; MLE), a
45-item MCQ qbank, a 5-question MCQ base bank, two timed problem sets (30/60 marks-minutes and
40/60), and a 90-minute cumulative module test (numeric + mc items). Sessions 1–2 territory lives
in the foundation companion (fc-probability L01–L06), and full CI/hypothesis-testing lessons live
in fc-statistical-inference L04–L06, cross-mapped from the hub. The hub's "How this module is
assessed" says 30% in-class test "rewards clean mechanics — standard errors, intervals, test
statistics" — which contradicts the real midterm's scope (pure probability). The platform's
inference practice is t-table-heavy and its estimation strand teaches substantial material the
course never touches.

---

## 3. Fix list

Hard-rule reminders for the fixer: never copy course prose/questions/numbers — fresh examples in
the same format only; never edit `data/generated.js`, `data/assessments.js`, `data/coverage.js`,
`docs/coverage-overrides.json`, `data/term-position.js`, `tools/`, `js/`; add or relabel, never
delete teaching content; KaTeX delimiters `$$...$$`/`\(...\)` only, `&lt;` for < inside maths in
HTML; no multiple choice; copy the structure (never content) of
`data/parts/assessments-ps-year1-c.js` for new assessment items; label new work with the existing
convention ("Ground-truth aligned, December 2026 — authored in GTA batch, pending independent
verification").

### PS-1 (HIGH) — Teach the course's three OLS assumptions as the exam-facing list

- **Evidence:** ps-slides10.txt p15: "(A1) E(ui|Xi) = 0", "(A2) ... independent and identically
  distributed", "(A3) 0 <E(u4 i) <∞"; ps-problem-sets-and-exam-qs.txt p15 (practice final Q4):
  "State the three assumptions of the linear regression model."; PS8 Q4 "the three OLS regression
  assumptions".
- **Platform currently:** `lesson-06-correlation-to-regression.html` teaches **five** "classical
  (Gauss–Markov) assumptions" including homoskedasticity, with exact t_{n−2} inference; the hub
  formula table follows suit. A learner answering the real final's "state the three assumptions"
  from this lesson would answer wrongly.
- **Change:** in lesson 06, add a clearly primary subsection "The three assumptions as BUSI40002
  states them" — (A1) E(u|X)=0 (equivalent to E(Y|X)=β₀+β₁X; no distributional assumption on u),
  (A2) (Xᵢ,Yᵢ) i.i.d. (random sampling; fails under temporal/spatial correlation), (A3) finite
  non-zero fourth moments (large outliers unlikely) — and relabel the existing five-assumption
  table as enrichment/Gauss–Markov with a sentence that the course examines the SW three. Note
  that course inference on β̂ is large-sample normal, not exact t. Mirror the three-assumption
  list in the hub's formula summary row for regression. When writing the A2 discussion, route
  around PS-C07 (see PS-11): i.i.d. is about independence ACROSS pairs; Xᵢ and Yᵢ may be dependent
  within a pair, and restricting the population (e.g. to clickers) does not by itself break i.i.d.
- **Files:** `content/year-1/probability-and-statistics/lesson-06-correlation-to-regression.html`,
  `content/year-1/probability-and-statistics.html`.

### PS-2 (HIGH) — Add a dedicated Y1 hypothesis-testing and confidence-intervals lesson (real gap)

- **Evidence:** ps-syllabus.txt session 11 "Hypothesis testing and confidence intervals";
  ps-slides09.txt pp8–16 (Type I/II, significance level, critical value 1.645 at 10%, t-statistic,
  standard error, p-value, one-sided 1.28, two-means test at 1.96, 95% CI); PS7 Q5 (two-sample
  wage test); ps-week9_class.txt: "You NEVER accept a null"; small-sample t is "OPTIONAL".
- **Platform currently:** no dedicated Y1 lesson; the hub's Mini-lesson 2 plus fc-statistical-
  inference L04–L05 carry the topic. The investigation requested by the orchestrator confirms this
  is a **real gap at Y1 level**: it is a named syllabus session, is drilled in PS7/week 9, and sits
  in the 70% final's territory; the fc lessons are deeper than, and dialect-different from, the
  course's large-sample z-based treatment.
- **Change:** author a new lesson (suggested `lesson-07-hypothesis-testing-confidence-intervals.html`,
  registered after L06 in `.lessons.js`, or renumbered between L04 and L05 if the owner prefers
  course order — renumbering must not break existing ids, so appending as L07 with an explicit
  "sits with session 11" note is safer). Content in the course's dialect: null/alternative;
  Type I/II errors; significance level as P(Type I); critical values 1.645/1.96/1.28; t-statistic
  with s²ₓ replacing σ²; standard error; p-value; one- vs two-sided; difference of two means with
  Var(d̂) = s²₁/n₁ + s²₂/n₂; the CI ↔ test link; reject / fail-to-reject wording (never "accept");
  present a systematic test-writing workflow (assumptions → hypotheses → statistic → null
  distribution → level → critical value → decision rule → computed value → conclusion →
  interpretation) **in the platform's own words** — do not reproduce the tutorial's "recipe" text.
  Student-t flagged as optional/enrichment, pointing to fc-statistical-inference for depth. Fresh
  worked example in the two-sample genre (new numbers, new story — not the wage table). Update the
  hub's cross-map table to put this lesson first and the fc lessons as the deeper follow-up.
- **Files:** new lesson file; `data/parts/module-y1-probability-and-statistics.lessons.js`;
  `content/year-1/probability-and-statistics.html`.

### PS-3 (HIGH) — Exam-format mocks matching the real papers (fresh questions only)

- **Evidence:** midterm instructions (ps-midterm-and-practice-solns.txt p3; ps-midterm-2024-
  tutorial.txt p2): "One A4-size double-sided page of notes is allowed", "Show your work";
  practice final (ps-problem-sets-and-exam-qs.txt p14): "The exam is two-hour long", "Two A4-size
  double-sided page of notes", "A Standard Normal distribution table is provided"; question
  genres as mapped in §1; exam wording: "you do NOT need to calculate them".
- **Platform currently:** both timed sets are good practice but neither mirrors either real paper:
  set 1 (30 marks) mixes CLT/t-interval/regression/MLE; set 2 (40 marks) examines Markov/
  Chebyshev/Fisher-information/MSE material the course does not teach; the cumulative test uses
  mc items and t-values. Nothing practises the midterm's probability-only scope or the final's
  six-question shape.
- **Change:** add to `assessments-y1-probability-and-statistics-extra.js` (structure copied from
  `assessments-ps-year1-c.js`, content entirely fresh):
  1. **Midterm-format mock** — 4 multi-part questions, ~60 minutes, brief reproducing the aid
     rules (one A4 double-sided notes page; calculator; show-your-work rubric described in
     platform words). Genres: (i) counting with answers left as factorials/binomial coefficients
     (state that convention in the brief), with a binomial-recognition element; (ii) a two-stage
     pick-then-repeat conditional/Bayes experiment; (iii) a short proof of a moment identity;
     (iv) a continuous density: E, Var and an E[g(X)] needing a log or power integral.
  2. **Final-format mock** — 6 multi-part questions, 120 minutes, two-page notes + calculator +
     "normal values provided" (quote the needed Φ values inline, as platform convention). Genres
     mirroring the practice final one-for-one: sum of independent non-identical Bernoullis;
     normal approximation of an average; linear combinations of independent normals; "state the
     three assumptions and assess each" in a fresh applied scenario (routed around PS-C07);
     indicator variables incl. Var(X+Y) with dependence; a bivariate uniform on a fresh polygonal
     region with conditional mean/variance (labelled correctly as conditional — see PS-D01).
  Use z-based inference only (no t-tables). Since real per-question marks are not visible, use
  even marks across questions and say so in the brief. Label both "pending independent
  verification"; keep the existing 70/60/50/40-bands disclaimer.
- **Files:** `data/parts/assessments-y1-probability-and-statistics-extra.js`.

### PS-4 (HIGH) — Correct the hub's assessment description

- **Evidence:** ps-syllabus.txt: "midterm exam (30%) and a final exam (70%)", "Problem sets are
  not marked"; ps-slides01.txt p5: "30% midterm exam (on Nov. 6th), 70% final exam (Jan. exam
  period"; midterm scope = sessions 1–4 (lecture 5 is the review; practice-midterm genres all
  pre-inference).
- **Platform currently:** hub §"How this module is assessed": "30% coursework in the form of an
  in-class test ... rewards clean mechanics — standard errors, intervals, test statistics" — the
  real midterm contains no inference at all; it is counting, conditional probability/Bayes, and
  expectation/variance of single RVs.
- **Change:** rewrite that section: 30% midterm exam in November covering the probability half
  (counting through expectation/variance; in the 2024 delivery it leaned on binomial
  recognition); 70% two-hour January final covering the whole module; closed book with one
  (midterm) / two (final) double-sided A4 note pages, calculator, normal table provided at the
  final; strict show-your-work marking; problem sets unmarked but reviewed in detail in weekly
  tutorials — "the key to doing well". Add the verification label.
- **Files:** `content/year-1/probability-and-statistics.html`.

### PS-5 (HIGH) — Remove multiple-choice format from this module's banks (platform hard rule)

- **Evidence:** platform rule 5 (no MCQs anywhere); `module-y1-probability-and-statistics.js`
  `questions` array (5 choice/answer items), `module-y1-probability-and-statistics.qbank.js`
  (45 choice/answer items), and the cumulative module test's four `type: "mc"` items in
  `assessments-y1-probability-and-statistics-extra.js`.
- **Change:** convert each item to the answer-generation schema used by
  `assessments-ps-year1-c.js` / the hub's confidence-check (`numeric` with tolerance, or `short`
  with markScheme/model): the stem usually survives verbatim; fold the distractor teaching value
  into `explain`/`markScheme` "common errors". Do not delete any item's content. Where an item's
  substance is beyond-course (see PS-6) also apply the enrichment label in the same pass.
- **Files:** `data/parts/module-y1-probability-and-statistics.js`,
  `data/parts/module-y1-probability-and-statistics.qbank.js`,
  `data/parts/assessments-y1-probability-and-statistics-extra.js`.

### PS-6 (MEDIUM) — Relabel beyond-course material as enrichment (never delete)

- **Evidence:** ps-syllabus.txt session 13: "Maximum likelihood estimator (if time allows)"; B00:
  "no dedicated MLE lecture is established"; MLE/Fisher/Chebyshev/Markov/MSE/Cramér–Rao/invariance/
  Berry–Esseen/AR(1) absent from every pset, tutorial and visible exam; geometric/negative
  binomial absent (B00 bridge calls its negative-binomial note "an authored supplement");
  small-sample t "OPTIONAL" (ps-slides09.txt p13).
- **Platform currently:** lesson 05 (whole MLE/MSE/Fisher apparatus), hub Mini-lesson 3 (MLE),
  lesson 04's Markov/Chebyshev sections, timed set 2 (Markov/Chebyshev/Fisher/MSE/AR(1)), ~20
  qbank items and several flashcards, lesson 01's geometric/negative-binomial section, and
  t-interval items — all presented as core module content.
- **Change:** following the IDS convention ("Enrichment beyond BUSI40003 as taught ...
  deprioritise for January exam revision"), prefix the affected lesson sections, summaries
  (`.lessons.js` and hub roster), timed-set-2 brief, and affected qbank items/flashcards with an
  explicit enrichment label naming what the course does and does not examine, and pointing MLE
  forward to Econometrics 1. Keep every item. The hub checklist topic
  "maximum-likelihood-estimation" keeps its slug but its label line should note "syllabus: if
  time allows; not examined in the 2024-25 evidence".
- **Files:** `content/year-1/probability-and-statistics/lesson-01...`, `lesson-04...`,
  `lesson-05-estimation-mle.html`, hub, `.lessons.js`, qbank, extra-assessments file.

### PS-7 (MEDIUM) — Add the drilled-but-missing topics (fresh examples in the same genres)

- **Evidence:** PS4 Q2 (Pareto: "Check the pdf is valid", cdf, when E/Var are infinite); PS4 Q1
  (expected utility, "this is called Jensen's Inequality"); practice midterm Q4(b) E(1/X) for a
  uniform; PS3 Q1 + week-4 tutorial (hypergeometric support reasoning); PS5 Q3/week-7 tutorial +
  practice final Q6 (joint densities on non-rectangular supports; conditional uniform);
  exam instruction "leave factorials ... in your answer".
- **Platform currently:** lesson 02 has no Pareto and no heavy-tail/infinite-moment example;
  the expected-utility/insurance genre is absent; joint-density-on-a-region practice exists but
  the conditional-density-support genre (f(y|x) uniform on a shrinking interval) is not drilled;
  counting items in fc-probability do not practise the "leave it symbolic" exam convention.
- **Change:** (a) lesson 02: add a Pareto-style worked subsection — valid-pdf check, cdf, E and
  Var finite only above parameter thresholds (fresh parameterisation; this is also the course's
  one infinite-moments example, worth flagging against the CLT's finite-variance condition);
  add one practice item computing E(1/X) or similar log-integral LOTUS case for a uniform.
  (b) lesson 01 or 03: one fresh expected-utility (concave u, insurance premium) practice item
  naming Jensen. (c) lesson 03: a worked example deriving f(y|x) on a triangular support with the
  support carried through the division and the integral-to-1 check (routes around PS-C02), plus
  one practice item in the practice-final Q6 genre. (d) fc-probability L01/qbank: one or two
  counting items whose required answer is a symbolic expression, with the convention stated.
- **Files:** `lesson-01...`, `lesson-02...`, `lesson-03...` under
  `content/year-1/probability-and-statistics/`; `content/foundation-companion/probability/
  lesson-01-axioms-counting.html` and/or `data/parts/module-fc-probability.qbank.js`.

### PS-8 (MEDIUM) — Notation/dialect alignment notes

- **Evidence:** ps-slides03.txt: "probability density (mass) function (pdf or pmf)"; PS3 solution:
  "its pdf p(k)" (discrete); PS9: "law of iterated expectations"; ps-slides09.txt: Φ(z), Z-table,
  s²ₓ, t-statistic, standard error definitions; course table covers negative z.
- **Platform currently:** platform consistently says "pmf" for discrete (good practice but the
  course papers say pdf); lesson 03 says "law of total expectation (tower property)" with no
  LIE alias; Z-table reading from a provided table (incl. negative z) is not practised — Φ values
  are always quoted inline.
- **Change:** (a) one-line dialect notes in lessons 01 and 03: "BUSI40002 and Larsen–Marx write
  pdf for discrete mass functions as well — expect `pdf p(k)` on course papers"; "this course's
  name for the law of total expectation is the law of iterated expectations (LIE)". Add an LIE
  flashcard alias in the qbank pass. (b) lesson 02 or the new lesson 07: a short "reading the
  Z-table" box — using Φ(−z) rows directly or 1−Φ(z), since the final provides a two-page table;
  one practice item that requires table-style lookup rather than a quoted value.
- **Files:** `lesson-01...`, `lesson-02...`, `lesson-03...`, new lesson 07, qbank.

### PS-9 (MEDIUM) — Hub week-by-week map and tutorial cadence

- **Evidence:** syllabus session list; slide outlines; tutorial plans ("PLAN FOR NEXT WEEK —
  Problem Set n"); week-4 plan: no week-5 tutorial, week-6 midterm Q&A; week-1 tutorial drills
  IBP and double-integral limits.
- **Platform currently:** the hub's learning order is dependency-based only; nothing tells a
  term-time learner which platform lesson corresponds to the current teaching week, that
  sessions 1–2 are taught IN the real module (not assumed), or that each week's tutorial reviews
  the previous problem set.
- **Change:** add a hub section "Week-by-week against the real module" with the §1 table mapped
  to platform lessons (sessions 1–2 → fc-probability L01–L03; 3–4 → L01–L02; 5 → midterm mock;
  6–7 → L03 (+ normal in L02); 8–9 → L04 + new L07; 10–11 → L06; 12–13 → final mock + L05 as
  enrichment), noting the midterm falls in early November and that weekly tutorials review the
  prior week's problem set (so practice cadence = one platform problem-set block per week). Flag
  the week-1 maths toolkit (IBP, double integrals) with links to fc-integration/multivariable.
  Keep cohort framing 2024-entry. Do not touch `data/term-position.js`.
- **Files:** `content/year-1/probability-and-statistics.html`.

### PS-10 (MEDIUM) — Add officialTopics declarations to the lesson registry

- **Evidence:** platform convention — `module-y1-introduction-to-data-science.lessons.js` carries
  `officialTopics` per lesson; the PS registry has none.
- **Change:** add `officialTopics` arrays to each PS lesson entry (and the new L07) mapping to the
  hub's recorded slugs (probability-distributions; sampling-and-sampling-distributions;
  central-limit-theorem; principles-of-statistical-inference; point-estimation;
  confidence-intervals; hypothesis-testing; correlation-analysis; simple-linear-regression;
  maximum-likelihood-estimation). L07 takes confidence-intervals + hypothesis-testing; L05 takes
  point-estimation (+ maximum-likelihood-estimation with the enrichment note of PS-6).
- **Files:** `data/parts/module-y1-probability-and-statistics.lessons.js`.

### PS-11 (MEDIUM) — Route around the course materials' own defects (Issue Register + B00)

The platform must not inherit these; most matter when authoring the new items above.

| Register id | Defect in the real materials | Platform action |
|---|---|---|
| PS-C01 | PS5 solution Q1 drops the x+y=3 boundary of the joint support (loses mass 5/42) | Any fresh sampled-chips/joint-discrete item must state the full integer support incl. the boundary; verify the pmf sums to 1 by enumeration. |
| PS-C02 | PS5 solution Q3 mis-simplifies a conditional density to 1/x with support [0,1/x] | New conditional-density teaching (PS-7c) derives f(y|x)=1/(1−x) on [0,1−x]-type supports and always checks the integral equals 1; never cite the official PS5 solution. |
| PS-C03 | PS8 solution Q2 flips a sign in the intercept-estimator identity (β̂₀ = β₀ + ū − x̄·Σ(xᵢ−x̄)uᵢ/Sxx is correct) | If lesson 06 or a mock derives β̂₀ unbiasedness, verify the minus sign with an exact-rational example before publishing. |
| PS-C04 | PS9 solution Q1(f) standardises by variance instead of SD | Platform already warns on this pattern; keep the explicit "divide by √Var" check in any CLT item. |
| PS-C05 | PS9 solution Q2 uses Var(100+100Y) for 100 people (reports SD 134.9, impossible >100 bound) | Add a fresh trap item (PS-3/PS-7 pass) contrasting Var(ΣXᵢ)=ΣVar(Xᵢ) (independent individuals) with Var(nX)=n²Var(X); this is also the tutorial's "variance slide" emphasis. |
| PS-C06 | Practice-midterm solution Q4(a) subtracts (b−a)²/4 as the squared mean of U(a,b) | Platform lesson 02 already subtracts (a+b)²/4 correctly — keep; any new uniform-variance item must show the correct intermediate. |
| PS-C07 | Practice-final Q4 solution conflates i.i.d. across pairs with independence within a pair, and over-reads the clicker restriction | PS-1/PS-3 assumption-discussion text must state: i.i.d. concerns independence across i; within-pair dependence of (Xᵢ,Yᵢ) is expected; population restriction limits generalisation, not i.i.d. |
| PS-D01 | Practice-final Q6(b) labels a conditional variance Var(X) | New bivariate-region items must label Var(X|Y=y) explicitly. |
| PS-D02 | midterm_2024_solution.pdf is headed November 2023 | Any platform text citing the midterm evidence must say "November-2023-headed paper" / "annotated 2024 midterm", never silently call the solution file the 2024 paper. |

- **Files:** wherever the corresponding PS-1/PS-3/PS-6/PS-7 edits land; no standalone file needed
  beyond this report.

### PS-12 (LOW) — Minor hub/registry wording

- **Evidence:** syllabus texts list; slides 1 logistics.
- **Change:** (a) hub "Recommended textbooks": Larsen & Marx and Stock & Watson are the course's
  CORE texts and Blitzstein & Hwang its named supplementary text — promote them above the
  platform's own picks and say so ("Any earlier version works just as well" is the course's
  advice; paraphrase). (b) Overview lesson summary in `module-y1-probability-and-statistics.js`
  still describes only the three mini-lessons; append the assessed-format sentence after PS-4
  lands. (c) The timed sets' briefs promising t-values should, after PS-6 relabelling, note the
  real papers provide normal tables only.
- **Files:** hub; `data/parts/module-y1-probability-and-statistics.js`;
  `data/parts/assessments-ps-year1-a.js` (brief text only, if the orchestrator permits editing
  that shared file — otherwise carry the note in the extra file's briefs).

### PS-13 (LOW) — Week-2 learner pointer

- **Evidence:** see §4 below.
- **Change:** a short "If you are in teaching week 2" callout on the hub routing the learner to
  fc-probability L02–L03 (conditional probability, Bayes) for this week's lecture, fc-probability
  L01 + counting practice for last week's PS1 review, and flagging that PS2-genre work
  (independence proofs, rare-disease Bayes) is what next week's tutorial will review. Keep it
  cohort-framed, no dates beyond "early in the autumn term".
- **Files:** `content/year-1/probability-and-statistics.html`.

---

## 4. What the real course teaches in week 2 (the learner is there now)

**Lecture (session 2):** conditional probability, the law of total probability, Bayes' rule, and
independence — including pairwise-vs-mutual independence and the Monty Hall analysis — per
ps-syllabus.txt ("2. Conditional probability and Bayes' rule") and ps-slides02.txt ("Outline:
Conditional probability ... Bayes' rule ... Independence", refs LM 2.4–2.5).

**Tutorial (week 2):** reviews Problem Set 1 — set algebra with the probability properties,
counting (multiplication rule, permutations, combinations, the two-teams-of-five double-count,
Galileo's dice), and the law of total probability car example — per ps-week2_class_24.txt ("PLAN:
Problem set 1 ... REVIEW OF LAST WEEK"). Problem Set 2 (conditional probability, independence
proofs for complements, the rare-disease Bayes question) is the week's homework, reviewed in the
week-3 tutorial.

**Platform route for this week:** fc-probability lessons 02–03 (conditional/independence; Bayes
and base rates), with lesson 01 for the PS1-review material; the Y1 module's own lessons begin at
session-3 territory.

---

## 5. Honest-coverage statement

The platform's six lessons cover sessions 3–8, 10 and 12 well at or above course depth, with
sessions 1–2 soundly covered in the foundation companion. The genuine gaps are: session 11 at Y1
level in the course's dialect (PS-2); exam-format calibration (PS-3, PS-4); the SW three-assumption
regression framing (PS-1); and a handful of drilled genres (PS-7). The platform also teaches a
substantial amount the course does not examine (MLE apparatus, concentration inequalities,
Fisher information, t-distribution inference) — valuable, but it must be labelled so a January
reviser can triage (PS-6). Where the evidence is incomplete — official solutions beyond PS5,
both real midterms past Q1, mark allocations, office-hour Q&As — this report says so rather than
inventing coverage claims.
