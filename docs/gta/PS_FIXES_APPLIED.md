# Probability and Statistics (BUSI40002) — ground-truth-alignment fixes applied

Module: `y1-probability-and-statistics` (plus the `fc-probability` strand where the analyst's fix list names it).
Analyst report: `docs/gta/PS_ALIGNMENT.md`.

## 2026-12-19 — wave 2 GTA batch (fixer)

All arithmetic in new content was verified with standalone Python (`python3 -I`)
before writing. Every newly authored question, note and section carries the
verification label ("Ground-truth aligned, December 2026 — authored in GTA
batch, pending independent verification" or its short form). No course prose,
questions, numbers-with-stories or solutions were copied; all new items are
fresh examples in the same format/genre/mark-weighting. Issue-register defects
PS-C01..C07, PS-D01, PS-D02 were routed around as specified (notably: correct
squared-mean intermediate shown in the uniform-variance mock question (C06);
conditional densities derived with supports carried and integral-to-1 checks
(C02); conditional variances labelled as conditional (D01); A2/i.i.d.
discussion separates across-pair independence from within-pair dependence and
from population restriction (C07); the Var(ΣXᵢ) vs Var(nX) trap is called out
explicitly in the final-mock solutions and common errors (C05); no β̂₀
derivation was published (C03)).

### PS-1 (HIGH) — three OLS assumptions as the exam-facing list
- `content/year-1/probability-and-statistics/lesson-06-correlation-to-regression.html`:
  new primary section "The three assumptions, as BUSI40002 states them" ((A1)
  E[u|X]=0 with the E[Y|X] equivalence and no-distributional-assumption note;
  (A2) (Xᵢ,Yᵢ) i.i.d. with the C07-safe discussion; (A3) finite non-zero
  fourth moments of u and X), inserted before the classical table; the
  five-assumption classical/Gauss–Markov section relabelled "Enrichment —"
  with a deprioritise note; course-dialect note added to the slope-inference
  section (large-sample normal, not exact t, on real papers).
- Hub `content/year-1/probability-and-statistics.html`: formula-summary row
  added for the three assumptions; t-CI row annotated (exams provide a normal
  table only).

### PS-2 (HIGH) — dedicated session-11 lesson
- Created `content/year-1/probability-and-statistics/lesson-07-hypothesis-testing-confidence-intervals.html`:
  full lesson in the course's large-sample z dialect (critical values
  1.645/1.96/1.28; t-statistic with s²ₓ; standard error; p-value; one- and
  two-sided; two-means Var(d̂)=s₁²/n₁+s₂²/n₂; CI↔test duality;
  reject/fail-to-reject never "accept"; ten-step workflow in the platform's own
  words; Z-table reading box incl. negative z; Student-t flagged optional with
  links to the fc statistical-inference lessons). Worked examples and quiz
  items use fresh verified numbers (one-sample t=2.4, p≈0.0164, CI
  (2.11,3.09); two-sample SE=0.420289, t=−2.1414, p≈0.0324, CI
  (−1.7238,−0.0762); table lookup 0.64108).
- Registered as l07 in `data/parts/module-y1-probability-and-statistics.lessons.js`
  with a "sits with session 11" note; hub roster row added ("Six"→"Seven"
  lessons); hub cross-map section reordered to put lesson 7 first with the fc
  lessons as the deeper follow-up; suggested-route paragraph updated.

### PS-3 (HIGH) — exam-format mocks
- `data/parts/assessments-y1-probability-and-statistics-extra.js`: appended
  `ps-y1-probability-and-statistics-midterm-mock` (4 multi-part probability
  questions × 10 marks, ~60 min; one-notes-page/calculator conditions in the
  brief; symbolic counting convention stated and enforced; binomial-recognition
  element; two-stage Bayes with a loaded die; moment-identity proof
  E[X(X−1)]=σ²+µ²−µ with Poisson deduction; U(2,6) E/Var/E[1/X] with the
  squared-mean intermediate demanded) and
  `ps-y1-probability-and-statistics-final-mock` (6 multi-part questions × 10
  marks, 120 min; two notes pages, calculator, Φ values quoted inline; genres
  mirror the practice final one-for-one: non-identical Bernoulli sum, CLT
  average of 48 spins, three independent N(0,1) combinations, three-assumptions
  applied scenario (randomised trial length — C07-safe), two indicators on
  U{1..12}, bivariate uniform on a triangle with labelled conditional
  moments). Even marks stated as a platform convention; 70/60/50/40 disclaimer
  kept; both labelled pending independent verification. All numbers verified
  (midterm: 4/15, C(8,6)/C(30,6), C(8,2)C(22,4)/C(30,6), C(6,2)(8/30)²(22/30)⁴,
  1/3, 5/36, 1/10, Var=4/3, ln3/4; final: E=3.25, Var=0.5375, 0.9996, 0.1324,
  SE=0.3307, 0.869, 0.5645, 6, 0.5, −1/36, 7/18, 5/6, f_X=1−x/2, Var=2/9,
  X|Y=½~U(0,1)).

### PS-4 (HIGH) — hub assessment section rewritten
- Hub: "How this module is assessed" rewritten from the real materials (30%
  probability-only early-November midterm with binomial recognition leaned on
  in 2024; 70% two-hour January final across the whole module; aids: 1/2 A4
  double-sided notes pages, calculator, normal table at the final; strict
  show-your-work rubric; psets unmarked but reviewed in weekly tutorials), plus
  a DSA-style `box connect` linking both mocks.

### PS-5 (HIGH) — multiple-choice conversion
- `data/parts/module-y1-probability-and-statistics.js`: all 5 base MCQ items
  converted to numeric/short answer-generation items (answers 2.0; (19.02,
  20.98); 0.25; 5; 5), distractor teaching folded into the explanations.
- `data/parts/module-y1-probability-and-statistics.qbank.js`: all 55 MCQ items
  (25 retrieval, 12 conceptual, 10 calculation, 5 interpretation, 3 derivation
  — the analyst's "45" undercounted) converted to numeric/short, stems kept,
  distractor teaching folded into explains.
- `data/parts/assessments-y1-probability-and-statistics-extra.js`: the
  cumulative test's 4 `type:"mc"` items converted to `short` with markScheme
  and model (covariance/independence; infinite-variance LLN/CLT; Uniform
  MoM-vs-MLE; omitted-variable bias). Zero mc items remain in the module's
  content (verified by executing the files under jsc).

### PS-6 (MEDIUM) — enrichment relabelling (nothing deleted)
- Lesson 01: waiting-times (geometric/negative-binomial) section labelled
  enrichment. Lesson 04: Markov/Chebyshev section labelled enrichment (kept as
  the lesson's proof route to the weak law). Lesson 05: prominent
  where-the-course-draws-its-line box (moment estimators/consistency/divisors
  core; MLE/Fisher/MSE apparatus enrichment, pointing forward to
  Econometrics 1). Hub: Mini-lesson 3 (MLE) enrichment note; checklist topic
  `maximum-likelihood-estimation` keeps its slug with a label note (syllabus
  "if time allows"; not examined in the 2024-25 evidence); quiz t-item and
  MLE-item explains gained dialect/enrichment sentences. Qbank: enrichment
  prefixes on the Markov/Chebyshev, MSE, Cramér–Rao, likelihood/Fisher/
  invariance/asymptotic-normality/MLE-family, Berry–Esseen, rule-of-three and
  AR(1)/Newey–West items; four flashcards (Chebyshev, MSE, MoM-vs-ML, Fisher)
  relabelled. Base module: Student's-t flashcard gained the optional-status
  note. Timed set 2's brief gained a scope note marking its content as depth
  work. Cumulative test: Chebyshev, MSE and MoM-vs-MLE items tagged.
  Lessons registry: l04/l05 summaries annotated.

### PS-7 (MEDIUM) — drilled-but-missing genres
- (a) Lesson 02: new "Pareto distribution" worked section (valid-pdf check,
  cdf, moment-existence thresholds α>1/α>2, worked numbers at α=3 and 3/2,
  CLT finite-variance flag, checkpoint with fresh operational-loss numbers);
  practice Q7 E[1/X] for U(1,5) by LOTUS (ln5/4≈0.4024) with Jensen comparison
  and the [0,5] divergence part.
- (b) Lesson 01: practice Q7 expected-utility/Jensen insurance item (√w
  utility; E[u]=9.5; CE=90.25; max premium 9.75 > E[L]=9) with full solution.
- (c) Lesson 03: new worked section "Conditional densities on a shrinking
  support" (f=8xy on 0≤y≤x≤1; marginal 4x³; conditional 2y/x² on [0,x];
  integral-to-1 audit; conditional moments labelled; boundary caution —
  routes around PS-C02 and PS-D01, both cited); practice Q7 bivariate uniform
  on the triangle (0,0),(4,0),(0,2) in the practice-final Q6 genre with
  labelled conditional moments (X|Y=1 ~ U(0,2), Var(X|Y=1)=1/3 vs marginal
  8/9).
- (d) fc strand: `content/foundation-companion/probability/lesson-01-axioms-counting.html`
  practice Q6 (symbolic counting with the exam convention stated: 4!·11!/15! =
  1/C(15,4); C(5,2)C(9,4)/C(14,6)) with Solution 6;
  `data/parts/module-fc-probability.qbank.js` gained 2 new answer-generation
  items (symbolic answers 3!6!/9! = 1/C(9,3); C(5,2)C(9,4)/C(14,6), both
  verified).

### PS-8 (MEDIUM) — dialect notes
- Lesson 01: pdf-for-discrete dialect note in the formal-definition box.
- Lesson 03: "law of iterated expectations (LIE)" alias note at the
  law-of-total-expectation definition; LIE flashcard added to the qbank.
- Lesson 02: course-Z-table note at the worked example's table-reading step;
  lesson 07 carries the full Z-table reading box (negative-z rows and the
  1−Φ(z) route) plus a table-lookup practice item and quiz item.

### PS-9 (MEDIUM) — week-by-week map
- Hub: new section "Week by week against the real module" mapping the 13
  sessions to platform lessons (1–2→fc-probability L01–L03; 3–4→L01–L02;
  5→midterm mock; 6–7→L03 (+normal in L02); 8–9→L04+L07; 10–11→L07+L06;
  12–13→final mock + L05's MLE half as enrichment), with the tutorial cadence
  (each tutorial reviews the prior week's pset; no tutorial in midterm week;
  pre-midterm tutorial is Q&A), midterm timing (early November), and the
  week-1 maths toolkit (IBP, double integrals) linked to fc integration and
  multivariable modules. `data/term-position.js` untouched.

### PS-10 (MEDIUM) — officialTopics arrays
- `data/parts/module-y1-probability-and-statistics.lessons.js`: officialTopics
  added to all seven lessons (l01/l02/l03 probability-distributions; l04
  sampling-and-sampling-distributions + central-limit-theorem; l05
  point-estimation + maximum-likelihood-estimation (with enrichment note in
  the summary); l06 correlation-analysis + simple-linear-regression; l07
  principles-of-statistical-inference + confidence-intervals +
  hypothesis-testing).

### PS-11 (MEDIUM) — defect routing
- See the preamble above; each new item that touches a defect genre carries the
  correct treatment (C02/C05/C06/C07/D01 explicitly; D02 wording "the real
  papers" used throughout, never "the 2024 paper" for the November-2023-headed
  document; C01's boundary issue avoided by checking supports and totals in
  every joint-density item; C03 avoided by publishing no β̂₀ sampling-error
  derivation).

### PS-12 (LOW) — textbooks, overview summary, timed-set briefs
- Hub textbooks: Larsen & Marx 6e ("LM") and Stock & Watson 4e ("SW") promoted
  as the course's core texts, Blitzstein & Hwang as course-listed
  supplementary, with the any-edition-works guidance paraphrased; previous
  platform picks kept below.
- `data/parts/module-y1-probability-and-statistics.js`: overview lesson
  summary gained the assessed-format sentence.
- `data/parts/assessments-ps-year1-a.js`: PS brief (text only, surgical)
  gained the normal-tables-only aids note; and the timed-set-2 brief in the
  extra file carries the same note plus the enrichment scope note.

### PS-13 (LOW) — week-2 learner callout
- Hub: cohort-framed `box connect` inside the week-by-week section routing
  this-week material to fc-probability L02–L03 (conditional
  probability/Bayes/independence/Monty Hall), PS1 review to fc-probability L01
  and the counting convention, and flagging the PS2-genre work (independence
  proofs, rare-disease-style Bayes) as next tutorial's review; timing stated
  only as "early in the autumn term" / "early November".

### Verification
- All six edited/created `.js` files parse clean under
  `/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc`
  and execute correctly under a window/EFDS shim (lesson count 8 incl.
  overview; 60 module questions, 0 with `choices`; 18 flashcards; 3 problem
  sets with all HTML fields; 14 cumulative-test items, 0 mc; fc 63 questions).
- Lesson-07 quiz JSON parses and every item is numeric/short with the required
  fields. All edited HTML files balance their div/details/table tags; no new
  raw `<` inside maths (three pre-existing hub occurrences, all followed by
  digits, were left as found).
- New-content arithmetic verified by
  `/private/tmp/claude-501/s/587272773773/scratchpad/scripts/verify_ps_wave2.py`
  and `verify_ps_wave2b.py` (python3 -I), all PASS.
