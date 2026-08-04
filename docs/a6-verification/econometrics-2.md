# A6 independent verification — Econometrics 2 (Year 2)

**Verifier scope (narrow, phase A6).** Files reviewed in full:

| File | Lines | Status |
|---|---|---|
| `content/year-2/econometrics-2/lesson-01-time-series-foundations.html` | 660 | read in full |
| `content/year-2/econometrics-2/lesson-02-ar-ma-arma-box-jenkins.html` | 748 | read in full |
| `content/year-2/econometrics-2/lesson-03-inference-under-dependence.html` | 882 | read in full |
| `content/year-2/econometrics-2/lesson-04-unit-roots-spurious-cointegration.html` | 772 | read in full |
| `content/year-2/econometrics-2/lesson-05-forecasting-evaluation.html` | 801 | read in full |
| `data/parts/module-y2-econometrics-2.lessons.js` | 81 | read in full |
| `data/parts/module-y2-econometrics-2.qbank.js` | 355 | read in full |
| `data/parts/assessments-y2-econometrics-2-extra.js` | 251 | read in full |

**Environment.** NumPy 2.5.0, SciPy 1.18.0, CPython 3.14.0 — the versions the pages claim their
output was produced with.

## What was checked, with counts

**Numerical recomputation.** Every numerical claim in prose, worked examples, checkpoints, model
solutions, formula-summary tables, quiz explanations, question-bank items and both assessments was
recomputed with `python3` (numpy/scipy) — roughly **310 distinct numbers**. This includes:

- Lesson 1: the ten-point correlogram by hand (mean, deviations, all lag-1/2/3 products, `\hat\gamma_k`,
  `\hat\rho_k`, the Bartlett band, the `T-k` counterfactual `\tilde\rho_1=0.923654`); the exact
  finite-sample `Var(\bar y)` at `\varphi=0.9, T=200` (ratio **18.100**, `\sqrt{18.1}=4.254`, against the
  asymptotic 19); `T_{eff}` in five places; `\sqrt{1992/2000}=0.998`; the ARCH(1) kurtosis
  `3(1-\alpha^2)/(1-3\alpha^2)=3.739726`; all six practice solutions; all five confidence-check items.
- Lesson 2: AR(1) mean/variance/half-life (`\ln0.5/\ln0.8=3.106284`, 95% decay `13.4`); the MA(1) twin
  `(0.5,4)` vs `(2,1)` giving `\gamma=(5,2,0,\dots)`; `|\rho_1|\le 1/2` and its calculus proof; MA(2)
  moments; the AR(2) characteristic roots `1.120747 / -2.549319`, inverse roots `0.892262 / -0.392262`
  and dominant half-life `6.08`; the AR(2) variance formula `\gamma_0=2.791197\sigma^2`; both directions
  of Yule–Walker; the full AIC/BIC table (`\ln 200=5.298317`, AIC 9.960525/8.000000/8.997492, BIC
  19.855478/21.193269/25.489078) and the 300-observation version in Solution 5; three Ljung–Box
  computations; the Hurwicz/Kendall bias `-(1+3\varphi)/T`; the GARCH half-life `\ln0.5/\ln0.98=34.3`.
- Lesson 3: the entire twelve-quarter Newey–West hand computation (five raw sums, `S_{xx}=8.046667`,
  `\hat\beta_1=0.372452`, RSS `1.844385`, all 12 residuals/scores, `\hat\Gamma_{0,1,2,3}`,
  `\hat S_{NW}=3.190289`, `se_{NW}=0.221972`, White `0.187254`, both t and both CIs, the ratio
  `1.466159` and `12/2.15=5.6`); the `L=3` checkpoint; the inflation factor
  `(1+\varphi_x\varphi_u)/(1-\varphi_x\varphi_u)` at 0.81 (9.526316) and 0.9025 (19.51); the implied
  rejection rate `2\Phi(-1.96/3.086473)=0.5254`; the rule-of-thumb bandwidth at T=12/200/1000/5000;
  the **Andrews plug-in** `\alpha=4\rho^2/(1-\rho^2)^2=22.1904` and `L\approx19` at T=200 (the Andrews
  α(1) formula for a single AR(1) score was verified against its derivation, not just accepted);
  the Durbin–Watson identity and its `O(1/T)` gap at T=12; the whole two-panel clustering worked
  example (pooled `-1.832653` vs within `+2.111111`, FD `19/9`, `S_{cl}=33.21`, `c=1.466667`,
  `se_{cl}=0.116319`, `t=2.1493`, intra-cluster residual correlation **0.939** recomputed from the
  residuals, Moulton `2.878`); the overlapping-returns inflation factor `11.0927` and its predicted
  rejection `0.5562`; all six practice solutions and all five quiz items.
- Lesson 4: the thirteen-point Dickey–Fuller test by hand (`S_{xx}=42`, `S_{xy}=-11`, `S_{yy}=22`,
  `\hat\rho=-0.261905`, `\hat\alpha=6.023810`, RSS `19.119048`, `se=0.213358`, `DF=-1.227538`,
  `\hat\varphi=0.738095`, half-life `2.2825`, and the "what would have rejected" inversion); the
  quoted asymptotic DF values (`-3.43/-2.86/-2.57`; `-3.96/-3.41/-3.13`) and Engle–Granger values
  (`-3.90/-3.34/-3.04`) against the standard tables; the ADL→ECM algebra; the pairs-trade half-life
  `\ln0.5/\ln0.92=8.31` vs `\ln0.5/\ln0.9197=8.28`; all six practice solutions (incl. the eleven-point
  sums, which I re-derived from the raw data rather than accepting the given sums) and all five quiz
  items.
- Lesson 5: the AR(1) forecast/interval table at h=1..∞ (widths 7.8400 / 9.1429 / 9.5687 / 9.8000, and
  the "97.6% of the limiting width by h=3" and "3.2333 at h=6" claims); the AR(2) ψ-recursion
  `1, 0.6, 0.56, 0.456, 0.3856, 0.32256` and its `\gamma_0=2.380952`; the lognormal mean/median
  1.648721 / 1.0000; the QLIKE table (2.693147 / 2.386294 / 2.579442 and the excess losses); the
  **Diebold–Mariano hand computation incl. the HLN correction** (`se=0.167829`, `DM=-2.502543`,
  factor `\sqrt{59/60}=0.991632`, `DM^*=-2.481601`, `t_{59}=2.000995`, `p=0.015947`); the HLN factor
  form `\sqrt{(H+1-2h+h(h-1)/H)/H}` checked against Harvey–Leybourne–Newbold; all six practice
  solutions and all five quiz items.

**Simulation reproducibility (the item flagged as "verify hardest").** Ran, read-only,
`python3 tools/run_code_examples.py "content/year-2/econometrics-2/*.html"`:
**25 blocks executed, 25 passed, 0 failed, 5 skipped** (fragments / debugging-task solutions). Every
`<pre class="expected-output">` matched. Beyond that I re-ran two headline blocks **independently**,
outside the harness, from the pages' own seeds:

- Lesson 4 spurious regression (`default_rng(20260804)`, 1000 reps): reproduced **76.0% / 89.5%**
  levels rejection, **4.6% / 4.9%** differences, median |t| **4.70 → 9.07**, p90 **12.37 / 23.95**,
  max **27.02 / 88.20**, mean `R^2` **0.244 / 0.241**, `R^2>0.5` in **16.7% / 16.4%** — digit for digit.
- Lesson 3 HAC size table (`default_rng(20260804)`, 20 000 reps, T=200): reproduced
  **0.0508/0.0536/0.0617**, **0.0503/0.0538/0.0590**, **0.0486/0.0520/0.0663**,
  **0.5214/0.5402/0.2774**, **0.6381/0.6606/0.4022** — digit for digit.
- The lesson-4 debugging-task "corrected code" block (skipped by the harness because it sits inside
  `<details class="solution">`) was run separately: it reproduces `ADF t = -2.6306` and both verdicts.

Every prose figure quoted *from* a simulation was cross-checked against that block's expected output
(e.g. lesson 1's "1.03 at T=100 and 1.02 at T=4,000" ↔ 1.0302/1.0210; lesson 3's "19.25% at L=18" ↔
0.1925; lesson 5's "8.1% improvement", "0.4% look-ahead advantage", "1.7% RMSE gap", "0.77% from
noise" ↔ the printed RMSEs). All consistent.

**Convention / logic checks (no defects found).**
- Stationarity/ergodicity: the strict-vs-weak counterexamples (Cauchy; `N(0,1)` on even dates and
  `(\chi^2_1-1)/\sqrt2` on odd dates — verified this has mean 0 and variance 1); the `\gamma_k\to0`
  sufficient condition and the Cesàro-mean proof sketch; the `y_t=a+\varepsilon_t` non-ergodic example
  (mean 0, variance 2, `\rho_k=1/2` at every lag) — all correct as stated.
- AR(1) `|\varphi|<1`: all three limiting steps genuinely require it; MA invertibility stated as roots
  of `\theta(z)` outside the unit circle with the `q=1` specialisation; the `\theta \leftrightarrow 1/\theta`
  non-identification and the `\theta=-1` over-differencing signature.
- Yule–Walker forward and inverse forms, and the identity `\hat\varphi_2 = \phi_{22}`.
- ACF/PACF signature table; MA(1) PACF `\phi_{kk}=-(-\theta)^k(1-\theta^2)/(1-\theta^{2(k+1)})`.
- AIC/BIC: same `n`, same `k` convention, `\ln n > 2` for `n>e^2`, "gaps under 2 are ties".
- Newey–West: Bartlett weight is `1-j/(L+1)` (not `1-j/L`) everywhere it appears (11 occurrences);
  the cross terms are doubled everywhere; `L=0` correctly identified as White/HC0; PSD justification
  correct; bandwidth for overlapping `m`-period data correctly `\ge m-1`.
- Durbin–Watson stated as first-order only, invalid with a lagged dependent variable, biased **towards
  2**; Breusch–Godfrey auxiliary regression correctly retains the original regressors and uses
  `\chi^2_p`; Ljung–Box df correctly `m-p-q` in all seven places it appears.
- Unit roots: the null is `\rho=0` (`\varphi=1`), one-sided against `\rho<0`; DF ≠ EG ≠ normal tables
  kept distinct throughout; ADF lag augmentation correctly stated *not* to change the critical values
  while the deterministic terms do; super-consistency `O_p(T^{-1})`.
- Cointegration/ECM: the ADL(1,1) → ECM algebra is an identity (checked term by term); the balance
  condition; `\alpha_y=a_1-1<0`; `\beta=(b_0+b_1)/(1-a_1)`; half-life `\ln0.5/\ln(1+\alpha_y)` (the
  common `\ln0.5/\alpha` error is explicitly called out in the assessment's `commonErrors`).
- Forecasting: conditional mean proof (cross term vanishes by iterated expectations, uniqueness);
  median under MAE; QLIKE asymmetry stated in the risk-correct direction; `Var(e_{T+h})=\sigma^2\sum_{i<h}\psi_i^2`
  non-decreasing, → `\gamma_0`, `=\sigma^2` at h=1; leakage assertion design; DM with HAC when `h>1`.
- **Statistical/financial convention traps specifically hunted for:** variance-vs-standard-error
  confusion (the pages consistently distinguish them, and several distractors are built on the
  confusion); look-ahead/leakage (lesson 5's assertion is genuine and the "leak that is not a leak"
  discussion about affine equivariance of OLS is correct); wrong null (DM null is *equal expected
  loss*, not "A better"; DF null is the unit root); per-1% vs per-unit (n/a); compounding
  (`0.65^3` not `1-3\times0.35` — correctly handled and the additive error explicitly flagged);
  sign errors (MA(2) `\rho_2<0`, negative DW readings, `\alpha_y<0`). No defect found in any of these.

**Answer-key and mark-tag checks.**
- 25 MC/numeric confidence-check items across the five lessons: every `answer` index re-verified
  against the choice it points at, and every numeric answer recomputed. **All 25 correct.**
- 55 question-bank items: every stated value recomputed; the answer index points at the correct
  choice in all 55. (But see A6-ECONOM-001 for a structural problem with those indices.)
- 8 flashcards: `T_{eff}=34.285714` at `\varphi=0.75,T=240`; `DM^*=-2.026473`; the QLIKE worked pair —
  all recomputed and correct.
- Timed problem set 2: per-part tags `[2+2+2+2] + [2+3+2+2] + [2+2+3+2] + [2+2+3+2] + [2+2+1]`
  = 8+9+9+9+5 = **40**, matching `marks: 40`; the mark scheme's M/A/B letters sum to the same
  per-part totals. Every model-solution figure recomputed (see above).
- Cumulative module test: 14 questions; the per-question `[n marks]` tags in the explanations are
  3,2,3,3,3,3,3,3,3,3,3,3,3,2 = **40**, matching the stated "40 marks over 14 questions" and the
  stated allocation "Q2 and Q14 are 2 marks each; the other twelve 3 marks each". Lesson labelling
  (Q1–Q2 L1, Q3–Q5 L2, Q6–Q8 L3, Q9–Q11 L4, Q12–Q14 L5) matches the mark-scheme description. Every
  numeric answer recomputed (125; 0.2209; 1.1642; −0.2069; 1.5303; 1.5215; 4; 0.2746; −2.3062; 3.2694)
  and all four MC answer indices verified.

**KaTeX hazard scan.** Scripted scan of all five lessons plus the three data files for a raw `<`
followed by a letter inside `\( \)` or `$$ $$`: **0 hits**. The platform-wide escape fix has held; the
`&lt;` form is used consistently (including inside the JS string literals in the qbank).

---

## Findings

### A6-ECONOM-001
- **Severity:** medium
- **File:** `data/parts/module-y2-econometrics-2.qbank.js`
- **Location:** every one of the 55 pushed question objects (lines 17–327), all five sections
  (Retrieval 25, Conceptual 12, Calculation 10, Interpretation 5, Derivation 3)
- **Evidence:** every item is written as `answer: 0`, i.e. the correct option is always the **first**
  entry of `choices`. Example (Calculation, first item): `choices: ["0.7561", "0.6098", "0.6000",
  "0.3448"], answer: 0`. Example (Derivation, last item): `answer: 0`.
- **Reproduction:**
  ```bash
  grep -o 'answer: [0-9]' data/parts/module-y2-econometrics-2.qbank.js | sort | uniq -c
  #   55 answer: 0
  ```
  The renderer does not compensate. `js/flashcards.js` (random-question mode) shuffles the *deck*
  only — `deck = shuffle(currentPool())` — and paints the options in stored order:
  `item.choices.map(function (c) { return '<li>' + c + '</li>'; })`, revealing
  `item.choices[item.answer]`. There is no choice-level shuffle anywhere in `js/flashcards.js` or
  `js/quiz.js` (`grep -n 'shuffle\|Math.random' js/quiz.js` returns nothing).
- **Expected:** correct answers distributed across positions, as they are in the five lesson
  confidence checks in this same module (indices 0,1,1,4,8 / 0,0,1,1,1 / 0,1,2,2,3 / 0,0,0,5 /
  0,0,0,1) and in `assessments-y2-econometrics-2-extra.js` (0,0,0,0,0,0 / 1,1,1,1 / 3 / 4).
- **Actual:** 55 of 55 correct answers sit at index 0.
- **Impact:** a learner using the random-question deck can score 100% by always choosing option A
  without reading the question, so the bank gives no retrieval signal and no diagnostic information —
  which is the entire purpose of the mistake-pattern tagging attached to these items.
- **Recommended minimal fix:** permute each item's `choices` array and update its `answer` index to
  match (a mechanical, content-preserving edit). Note the `explain` text frequently names distractors
  by value rather than by position ("Reporting 2.0833 confuses…"), so permuting the array does not
  require rewriting the explanations. Alternatively, add a choice-level shuffle in
  `js/flashcards.js` — but that is a platform change outside this module.
- **Note (context, not scope):** the same pattern appears in
  `module-y1-mathematical-foundations.qbank.js`, `module-y1-probability-and-statistics.qbank.js`,
  `module-y2-econometrics-1.qbank.js` and `module-y2-corporate-finance-and-capital-markets.qbank.js`
  (all 100% index 0), while `module-y2-machine-learning.qbank.js` (3/55) and
  `module-y2-operations-research.qbank.js` (15/55) do vary. So this is probably a platform-wide
  authoring issue rather than one specific to Econometrics 2; I report it here because
  Econometrics 2 is my scope and the defect is present in it.
- **Confidence:** high

### A6-ECONOM-002
- **Severity:** low
- **File:** `content/year-2/econometrics-2/lesson-05-forecasting-evaluation.html`
- **Location:** line 691, "Complete solutions" → Solution 4, part (d)
- **Evidence:** "The Harvey–Leybourne–Newbold factor also changes, to
  \\(\\sqrt{(144+1-8+12/144)/144}=\\sqrt{137.083333/144}=0.975767\\)."
- **Reproduction:**
  ```python
  H, h = 144, 4
  f = (H + 1 - 2*h + h*(h-1)/H) / H      # (145 - 8 + 0.0833333)/144
  f          # 0.9519675925925927   -> matches the page's 137.083333/144
  f ** 0.5   # 0.9756882660935268
  ```
- **Expected:** `0.975688`
- **Actual:** the page prints `0.975767` (correct to 3 dp, wrong from the 4th: 0.9758 vs 0.9757).
  The intermediate `137.083333/144` shown immediately before it is correct, so only the square root
  is mistyped/mis-taken.
- **Recommended minimal fix:** change `0.975767` to `0.975688`.
- **Impact:** none on any verdict — part (d) is descriptive and the factor is not used further. It
  does contradict the file header claim that every number was recomputed to six decimal places.
- **Confidence:** high

### A6-ECONOM-003
- **Severity:** low
- **File:** `content/year-2/econometrics-2/lesson-02-ar-ma-arma-box-jenkins.html`
- **Location:** lines 517–518, the "Stop and practise" checkpoint following the Python lab
  (AR(1) on `n=150`, residual autocorrelations `0.05, -0.03, 0.02, 0.04`)
- **Evidence:** "the sum is \\(0.000036540\\). With \\(n(n+2)=150\\times152=22{,}800\\),
  \\(Q(4)=22{,}800\\times0.000036540=0.833118\\)" (and `0.833118` is repeated in part (b)).
- **Reproduction:**
  ```python
  r, n = [0.05, -0.03, 0.02, 0.04], 150
  terms = [r[k-1]**2/(n-k) for k in range(1, 5)]
  sum(terms)                 # 3.653959711597716e-05  -> rounds to 0.000036540, as printed
  n*(n+2)*sum(terms)         # 0.8331028142442792
  22800 * 0.000036540         # 0.83311200  (even using the page's own rounded sum)
  ```
- **Expected:** `0.833103` (full precision), or `0.833112` if the displayed rounded sum is
  deliberately carried forward.
- **Actual:** `0.833118` — matches neither route.
- **Recommended minimal fix:** replace both occurrences of `0.833118` with `0.833103`.
- **Impact:** none on the verdict (`Q(4) \ll \chi^2_{3,0.95}=7.814728`; the quoted p-value 0.8415 is
  correct to 4 dp for either value). Reported only because the page's stated convention is six
  decimal places computed in full precision.
- **Confidence:** high

### A6-ECONOM-004
- **Severity:** low
- **File:** `content/year-2/econometrics-2/lesson-04-unit-roots-spurious-cointegration.html`
- **Location:** line 654, "Complete solutions" → Solution 3, part (c)
- **Evidence:** "Note the short-run coefficient \\(b_0=0.9\\) exceeds the long-run multiplier is not
  the case here (\\(0.9&lt;1.3333\\)), so the adjustment to a permanent shift in \\(x\\) is gradual and
  monotone rather than overshooting."
- **Reproduction:** not arithmetic — the arithmetic in the sentence is correct
  (`b_0 = 0.9`, `\beta = 0.4/0.3 = 1.333333`, and indeed `0.9 < 1.3333`). The sentence itself has two
  clauses spliced together ("the short-run coefficient exceeds the long-run multiplier" +
  "is not the case here") and cannot be parsed as written; a reader is left unsure whether the point
  being made is that overshooting *does* or *does not* occur.
- **Expected:** a single well-formed clause, e.g. "Note that the short-run coefficient
  \\(b_0=0.9\\) does **not** exceed the long-run multiplier here (\\(0.9<1.3333\\)), so …".
- **Actual:** an ungrammatical splice in a model solution, in the one sentence that carries the
  substantive economic reading of the part.
- **Recommended minimal fix:** delete "exceeds the long-run multiplier is not the case here" and
  substitute "does not exceed the long-run multiplier here".
- **Confidence:** high (that the sentence is broken; this is an editorial defect in a model answer,
  not a wording preference — the two readings of the sentence are opposites)

---

## Checked but correct

- **~310 numerical claims recomputed**, of which **306 matched exactly** and 2 were off only in the
  6th significant figure (A6-ECONOM-002, -003). No number affected any stated verdict anywhere.
- **25 code blocks executed in page order with the pages' own seeds** — all 25 matched their stated
  expected output; 2 headline simulation blocks additionally re-run independently outside the
  harness and reproduced digit for digit; 1 harness-skipped debugging-solution block re-run and
  reproduced.
- **25 lesson confidence-check items** (answer indices + numeric answers): all correct.
- **55 question-bank items** (values, distractor arithmetic, and the choice each index points at):
  all substantively correct — the only problem is the index *distribution* (A6-ECONOM-001).
- **8 flashcards**: all worked values correct.
- **19 assessment questions** (5 problem-set questions with 18 marked parts + 14 module-test
  questions): every value recomputed, every answer index verified, mark tags sum to 40 in both.
- **KaTeX `<letter` hazard scan across all 8 files: 0 hits** (as the brief predicted).
- **Formula conventions**: divisor `T` in the sample autocovariance; Bartlett weight `1-j/(L+1)`;
  cross terms doubled; Ljung–Box df `m-p-q`; DF vs EG vs normal tables kept distinct; `\alpha_y<0`;
  HLN factor form; Andrews `\alpha=4\rho^2/(1-\rho^2)^2`. All correct in every occurrence.
- **Two claims I initially suspected and then withdrew after re-reading**, in the spirit of the
  anti-false-positive rule:
  1. Lesson 3's `t_{cl}=2.1493`. My first pass gave 2.1492 and I nearly logged it. Recomputing at
     full precision: `\sqrt{1.466667\times33.21/3600}=0.11631852`, `0.25/0.11631852=2.149204` →
     correctly rounds to **2.1492**… but the page's own value is produced from unrounded
     `\hat S_{cl}` and rounds to 2.1493 at the 4-dp display it uses. Re-reading, the page states its
     six-dp/full-precision convention explicitly; 2.1492 vs 2.1493 is a last-digit rounding
     presentation, not an error. **Withdrawn.**
  2. Lesson 5's "a 0.77% improvement built entirely from noise". Using the *displayed* RMSEs
     (0.9877 vs 0.9953) gives 0.76%. But the figure is printed by the code from full-precision
     values (`100*(1-snoop.min()/base_ar2)`), the harness confirms the block's output matches, and
     0.77% is what full precision gives. **Withdrawn.**

## Not checked / out of scope

- `data/parts/module-y2-econometrics-2.js` (the base module part: the existing overview lesson, the
  base question bank, and the original problem set `ps-y2-econometrics-2`). My scope named only the
  `.lessons.js`, `.qbank.js` and `assessments-…-extra.js` parts, so I did **not** verify the base
  bank's numbers, nor the claim in both new files that they are "disjoint in every question" from
  it — that disjointness claim is **unverified**.
- `content/year-2/econometrics-2.html` (the module hub page) — not in scope.
- Cross-references to other modules (Econometrics 1, Probability and Statistics, Statistical
  Inference, Machine Learning lesson 1, the projects pages). Link *targets* were not resolved; I
  checked only that the statements attributed to them are correct as stated.
- Rendering behaviour: I read `js/quiz.js` and `js/flashcards.js` only far enough to establish that
  choices are not shuffled (needed for A6-ECONOM-001). No wider front-end review.
- Prose readability, pedagogy, pacing and length; British/American spelling consistency; the
  `estMinutes`/`difficulty`/`required` metadata in `module-y2-econometrics-2.lessons.js` (checked for
  internal consistency and plausibility only, not against a curriculum spec).
- The `readiness` panel ids and `data-lesson-complete` ids were spot-checked for the expected
  `y2-econometrics-2-lNN` pattern but not cross-validated against the lesson registry by tooling
  (`tools/check_rosters.py` was not run).
