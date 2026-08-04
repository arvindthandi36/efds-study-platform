# A6 independent verification — Probability and statistics

**Verifier:** A6 wave, independent (read-only on all content).
**Date:** 4 August 2026.
**Scope assigned:**

- `content/foundation-companion/probability/*.html` (6 lessons)
- `content/foundation-companion/statistical-inference/*.html` (6 lessons)
- `content/year-1/probability-and-statistics/*.html` (6 lessons)
- `data/parts/module-fc-{probability,statistical-inference}.*`,
  `module-y1-probability-and-statistics.*`,
  `assessments-fc-{probability,statistical-inference}-extra.js`,
  `assessments-y1-probability-and-statistics-extra.js`

**Method.** Every lesson in scope was converted to plain text and read; every
numerical claim in the sections I reached was independently recomputed in
`python3` (stdlib `math`/`fractions`, plus `numpy`/`scipy.stats` for
distribution functions and exact binomial/`t`/χ² tails). Runnable code was
executed with `tools/run_code_examples.py` over the three directories
(**34 blocks: 31 executed, 31 passed, 3 skipped as non-runnable**), and the
in-page `<textarea>` pyrunner simulations — which that tool does **not**
check, because their expected output has no preceding `<pre><code>` — were
extracted and executed separately (**5 pyrunner blocks executed; all
reproduced their stated output exactly, digit for digit**). `tools/check.py`
was run read-only (186 HTML files / 160 quizzes, QC clean); quiz ids in scope
were checked for duplicates (none).

**Result: 4 defects, none critical or high.** The arithmetic in this scope is
in unusually good condition: I recomputed roughly 480 distinct numerical
claims and 4 disagreed, all of them descriptive statements *about* a correct
computation rather than errors in the computations, derivations or answers
themselves. No quiz answer index, no worked-example result, no derivation and
no code output was found to be wrong.

I list separately below what I did **not** reach, since honesty about coverage
matters more than a long defect list.

---

### A6-PROB-001

- **Severity:** medium
- **File:** `content/foundation-companion/probability/lesson-01-axioms-counting.html`
- **Location:** "Difficult example — the birthday problem, computed exactly", Step 8 (line 219); and the same claim repeated in the confidence-check quiz `fc-probability-l01-check`, question 5 (`explain`).
- **Evidence:** Step 8, immediately after computing \(1-(364/365)^{23}=0.0612\):
  > "The two questions differ by a factor of roughly **11** at \(n = 23\), and the entire difference is *which set of comparisons the event is about*."

  and, in the quiz explanation for question 5:
  > "Matching YOUR birthday specifically involves only 23 comparisons and has probability \(1-(364/365)^{23} = 0.061\) — **about eleven times smaller**"
- **Reproduction:**
  ```python
  from math import exp
  def bd(n):
      p = 1.0
      for k in range(n): p *= (365 - k) / 365
      return 1 - p
  shared  = bd(23)                       # 0.5072972343239857
  yours   = 1 - (364/365) ** 23          # 0.06115058190745448
  print(shared / yours)                  # 8.2958692869306
  print(253 / 23)                        # 11.0   <- the ratio of COMPARISONS
  ```
- **Expected:** the two probabilities differ by a factor of **8.3** (0.5073 against 0.0612). The factor of 11 is the ratio of the *number of comparisons* (\(\binom{23}{2}=253\) pairs against 23 comparisons), not the ratio of the probabilities — and the quiz sentence attaches "eleven times smaller" explicitly to the probability 0.061.
- **Actual:** both places state 11 as the ratio between the two probabilities.
- **Recommended minimal fix:** in Step 8 change "a factor of roughly 11" to "a factor of roughly 8"; in the quiz `explain` change "about eleven times smaller" to "about eight times smaller". (If the author wants to keep the number 11, it must be re-attributed: "…and the *number of comparisons* differs by a factor of 11".) No other number on the page changes.
- **Confidence:** high

---

### A6-PROB-002

- **Severity:** low
- **File:** `content/foundation-companion/probability/lesson-05-expectation-variance-proofs.html`
- **Location:** confidence-check quiz `fc-probability-l05-check`, question 2 (`"\\(\\operatorname{Var}(X)=4\\), \\(\\operatorname{Var}(Y)=9\\) and \\(\\operatorname{Cov}(X,Y)=2\\). Compute \\(\\operatorname{Var}(3X-2Y)\\)."`), final sentence of `explain`.
- **Evidence:**
  > "Two frequent slips: squaring only one coefficient, and taking \(2ab=+12\) — the product \(ab=-6\) is negative, so the positive covariance REDUCES the variance of a long–short combination. **Answering 96 forgets the covariance term entirely.**"
- **Reproduction:**
  ```python
  a, b, VX, VY, C = 3, -2, 4, 9, 2
  print(a*a*VX + b*b*VY + 2*a*b*C)   # 48  (correct answer)
  print(a*a*VX + b*b*VY)             # 72  <- what "forgetting the covariance" gives
  print(a*a*VX + b*b*VY + 24)        # 96  <- what the +2ab sign slip gives
  ```
- **Expected:** dropping the covariance term gives **72**, not 96. The value 96 is produced by the sign slip \(2ab=+12\) that the *previous* sentence already names, so the two sentences are internally inconsistent, and a learner who answers 96 is handed the wrong diagnosis.
- **Actual:** the explanation attributes 96 to omitting the covariance term.
- **Recommended minimal fix:** replace the last sentence with "Answering 72 forgets the covariance term entirely; answering 96 is the sign slip above." (Answer index, tolerance and pattern id are all correct and need no change.)
- **Confidence:** high

---

### A6-PROB-003

- **Severity:** low
- **File:** `content/foundation-companion/statistical-inference/lesson-04-confidence-intervals.html`
- **Location:** section "Coverage put to the test — a simulation", paragraph "Reading the result", immediately after the first simulation's expected output (`t-interval coverage : 0.94805`).
- **Evidence:**
  > "The \(t\) interval covers 94.81% of the time against a nominal 95% — agreement to within the simulation's own noise, whose standard error is \(\sqrt{0.95 \times 0.05/20000} = 0.00154\), so 94.81% is **within 0.13 standard errors** of target."
- **Reproduction:** the simulation itself was extracted from the page's `<textarea>` and executed; it reproduces `0.94805 / 0.9151 / 2.4995` exactly. Then:
  ```python
  import math
  se = math.sqrt(0.95 * 0.05 / 20000)   # 0.0015411035007422442  (the page's 0.00154 is right)
  print((0.95 - 0.94805) / se)          # 1.2653270848199525
  # using the observed proportion in the SE instead:
  se2 = math.sqrt(0.94805 * 0.05195 / 20000)
  print((0.95 - 0.94805) / se2)         # 1.2419...
  ```
- **Expected:** 94.81% is about **1.27 standard errors** below the nominal 95% (a gap of 0.00195 against a standard error of 0.00154). The stated 0.13 is out by a factor of ten.
- **Actual:** "within 0.13 standard errors of target".
- **Recommended minimal fix:** change "within 0.13 standard errors" to "about 1.3 standard errors". The surrounding conclusion ("agreement to within the simulation's own noise") survives unchanged — 1.3 standard errors is ordinary — so nothing else on the page moves.
- **Confidence:** high

---

### A6-PROB-004

- **Severity:** low
- **File:** `content/foundation-companion/statistical-inference/lesson-05-hypothesis-testing-power.html`
- **Location:** the "Stop and practise" checkpoint that follows the central worked example (power of the 64-month test), final paragraph of the `<details>` answer.
- **Evidence:**
  > "Compare the same calculation at \(\mu = 0.5\): \(\Phi(1.0 - 1.95996) = \Phi(-0.95996) = 0.17008\) — a genuinely profitable strategy earning 6 points a year would be missed five times in six."
- **Reproduction:**
  ```python
  from scipy.stats import norm
  print(norm.cdf(-0.95996))                          # 0.16853767343374443
  print(norm.cdf(-0.95996) + norm.cdf(-2.95996))     # 0.17007606837327463
  ```
- **Expected:** \(\Phi(-0.95996)=0.16854\). The quoted 0.17008 is the *full two-sided power*, i.e. the main term **plus** the wrong-tail term \(\Phi(-3.0-1.95996)=\Phi(-2.95996)=0.00154\) — the same second term the checkpoint's own formula (quoted three lines above, and used correctly for \(\mu=1.5\)) includes. So the displayed equation asserts a false value for \(\Phi(-0.95996)\), while the final number 0.17008 is correct as a power and matches the power table's row \(\mu=0.50 \to 0.1701\).
- **Actual:** the two-term power is written as if it were the one-term main effect, so a reader who looks up \(\Phi(-0.96)\approx0.1685\) cannot reproduce the line.
- **Recommended minimal fix:** write the second term in, matching the style used earlier in the same answer: "\(\Phi(1.0-1.95996)+\Phi(-1.0-1.95996)=\Phi(-0.95996)+\Phi(-2.95996)=0.16854+0.00154=0.17008\)". No downstream number changes ("missed five times in six" is \(1-0.17008=0.830\) ✓).
- **Confidence:** high

---

## Checked but correct

Counts below are of *distinct numerical or logical claims independently
recomputed and confirmed*, not of characters read.

**Code and simulations (36 blocks).** `tools/run_code_examples.py` over all
three directories: 31 executed, 31 passed, 3 skipped as non-runnable. In
addition, all 5 in-page pyrunner `<textarea>` simulations (which that tool does
not reach) were extracted and run: the CLT/coverage simulations in
statistical-inference lesson 4 (`0.94805 / 0.9151 / 2.4995` and
`0.8933 / 0.9304 / 0.9423`), and both p-value simulations in lesson 6
(`0.64285 / 0.1373`, and the 200-strategy factor-zoo block giving
`t = 2.921`, in-sample Sharpe `0.924`, `9` of 200 significant, out-of-sample
`t = -0.857`). All reproduced the stated output exactly.

**fc-probability (≈150 claims).**
- L01: birthday problem to 6 d.p. at \(n=10,20,22,23,30,40,50,57\); the
  \(1-e^{-n(n-1)/730}\) approximation (0.500002, gap 0.007295); three-event
  inclusion–exclusion on the 200-firm screen (150/85/55/10/50); Boole
  bracketing; \(0.97^5\), \(0.97^{40}\), \(\ln0.75/\ln0.97=9.4448\);
  \(\binom{12}{5}=792\), \(\binom{11}{4}=330\), \(120/792=5/33\);
  \(12^6\)-month problem (\(385/1728\), ratio 19.2); \(0.98^n\) threshold
  \(n=15\). All correct.
- L02: every tree/total-probability figure (2/15, 7/15, 8/15, 3/10, 2/9,
  7/24, 21/40, 17/24, 36/85); the dice independence tests (\(1/12=1/12\)
  against \(6/72\neq5/72\)); the conditional-independence bond example
  (0.002325, ratio 1.6533, 0.062, ten-name tail ratio **1585.09**, joint
  survival 0.710159 against naive 0.317650); all five solutions.
- L03: the full false-positive paradox (0.00495 / 0.04975 / 0.0547 /
  0.090494 = 99/1094, NPV 0.99995); the odds form (LR = 19.8, posterior odds
  0.0994975); the sequential table (0.663305, 0.975004) and the mixed case
  (0.0010473); both sensitivity tables (base-rate row 0.0194→0.9519,
  specificity row 0.0905/0.3322/0.8326); break-even prior \(5/104\);
  prosecutor's fallacy (prior odds \(5\times10^{-7}\), posterior 1/3, 2.0
  expected coincidental matches); the credit screen end to end (17/89,
  1/137, \(p^*=1/6\), EV −116.854 / 764.964 / 608.00 / 628.80, £20.80 per
  applicant, £1.04m); all five solutions including the fraud screen
  (27/124, 1/292, EV 40.05 against 12.50).
- L04: the four families' pmfs, means and variances derived; Bin(20,0.05)
  masses and tails; Bin(12,0.6) table and exact fraction
  \(21{,}395{,}421/48{,}828{,}125\); Geom(0.35) and Geom(0.2) results;
  Bin(500,0.004) against Pois(2) including the £720,000 buffer at
  \(F(6)=0.995466\); all five solutions including the granularity result
  (£86,311 → £61,031 = \(86{,}311.07/\sqrt2\)).
- L05: LOTUS, variance identity, covariance and variance-of-a-sum proofs
  line by line; the 60/40 portfolio (σ_AB = 36, Var 108.52, sd 10.4173, the
  ρ-table 12.2/10.4173/9.5520/5.8); the joint pmf table (Cov 0.14,
  ρ 0.3761, Var(X+Y) 1.0875 by two routes); the equicorrelated
  diversification table (400→120, \(20\sqrt{0.3}=10.9545\)); minimum-variance
  weight \(4/31\) with \(V=60.3871\); hedge ratio 0.64 with residual 144;
  all five solutions.
- L06: standard-error arithmetic (0.004386, N = 739,124), the two
  bias-vs-noise checkpoints, the birthday-with-364-days value 0.508275, the
  ES cross-check \(E[D\mid D\ge4]=4.184903\Rightarrow\pounds1{,}046{,}226\),
  \(\binom{48}{5}/\binom{52}{5}=0.658842\), \(\sqrt{1/12}=0.288675\), the
  rare-event sample sizes (22,809 and \(3.84\times10^{8}\)), and solution 5's
  4.5-vs-0.80 standard-error diagnosis.

**fc-statistical-inference (≈190 claims).**
- L01: the two derivations; the variance-inflation factor 15.7 (and
  \(n_{\text{eff}}=3.185\)); Chebyshev-vs-CLT gap (0.04 against
  \(5.73\times10^{-7}\)); the 36-dice example **including the exact
  convolution** \(P(\text{total}\ge137)=0.153357\) against 0.145948 plain and
  0.152754 continuity-corrected; the poll example against exact
  Bin(400,0.6) (0.022654); the hand-built sampling distributions for
  \(\{1,2,3,4\}\) and \(\{1,1,1,5\}\) including the \(\gamma/\sqrt n\)
  identity; the fund applied example (SE 0.580948, 2,025 months,
  \(1/\sqrt{2n}\), Sharpe 0.6158 = \(1.377/\sqrt5\)); the uniform-maximum
  counterexample; and all five solutions including exact
  Bin(500,0.02) \(P(X\ge15)=0.081357\).
- L02: MSE decomposition; the \(n-1\) proof and the nine-sample enumeration
  from \(\{1,2,3\}\); \(c_4\) at \(n=5,12,30\); the four-estimator comparison
  and its break-even \(|\mu|=3.8987\); the Uniform\((0,\theta)\) MSE table
  (\(1/15\), \(2/42\), \(1/35\)) and the \(n=10\) figures; median efficiency
  \(2/\pi\); the shrinkage example (\(c^*=0.654731\), 34.5% MSE cut) and its
  checkpoint (0.869565, 13.0%); all five solutions.
- L03: Bernoulli/Poisson/normal/exponential MLEs with second-order checks and
  Fisher information; the 12-month Poisson example (\(\hat\lambda=2\),
  SE 0.408248, \(P(X\ge5)=0.052653\)); the Cauchy numerical example —
  **including the claimed second local maximum at \(\theta=26.75\) with
  \(\ell=-38.9467\)**, which I located by fine grid search and confirmed,
  along with the log-likelihood gap 27.51; the applied normal fit
  (\(\Phi(-0.177778)=0.429449\), VaR −6.6018%, Sharpe 0.6158,
  \(\Phi(-3.178)=0.00074\)); all five solutions.
- L04: the pivot derivation and inversion; \(t\) quantiles and the
  15.4 / 8.8 / 4.3 / 1.2 per-cent width penalties; the ten-return example
  (\(s^2=3.24\), margin 1.28764) plus the 90%/99% checkpoint; the Wald
  failure and the **Wilson interval recomputed from scratch**
  \((0.013821,0.165039)\) and the exact **Clopper–Pearson**
  \((0.006114,0.169197)\); the 9/250 backtest intervals (Wald
  \((0.012908,0.059092)\), Wilson \((0.019053,0.066990)\)); sample-size
  planning (50 and 200 months, \(n=139\), the polling 1067.1); the
  Sharpe-ratio delta-method interval and the 187-month requirement; the
  ~83% future-mean figure (exactly \(2\Phi(1.96/\sqrt2)-1=0.8342\)); the
  χ² variance interval \((1.5329,10.7984)\); all five solutions including
  \(P(\ge3\text{ misses of }40)=0.323264\).
- L05: the rejection-region and power derivations; the **entire power table**
  (all nine rows, both terms); sample sizes 126 (two-sided) and 99
  (one-sided) with their verified achieved powers 0.80130 / 0.80028 and the
  \(n-1\) checks 0.79818; the Neyman–Pearson reduction; the **exact binomial
  VaR backtest** (\(P(X\ge c)\) for \(c=4\ldots8\); powers 0.17574 / 0.38403
  / 0.59603 / 0.93671; \(n=500\) region \(X\ge10\) size 0.03110 power
  0.80195; \(n=1000\) region \(X\ge16\) size 0.04787 power 0.97893); the
  duality proof; all five solutions.
- L06: uniformity proof; FWER table (0.0500→0.9941); Bonferroni bound and
  its realised 0.048830; the Holm and Benjamini–Hochberg worked tables (BH
  rejects 7, Holm/Bonferroni reject 2 — recomputed cutoff by cutoff); the
  PPV table (0.9412 / 0.6400 / 0.4375 / 0.2462) and the \(\alpha=0.010526\)
  solve; the momentum example (\(t=1.99758\), \(p=0.048043\), CI
  \((0.00542,1.23458)\), annualised Sharpe 0.6317); the Bonferroni critical
  values 3.023341 (m = 20) and 3.764824 (m = 300) with the implied
  \(SR^*=1.331066\); the minimum-Bayes-factor bounds \(-ep\ln p\) at
  \(p=0.05\) (0.40716 → \(P(H_0)\ge0.28935\)) and \(p=0.03\) (0.28595 →
  0.22237); all five solutions.

**Year-1 probability-and-statistics (≈140 claims, lessons 4–6 in full).**
- L04 (sampling, LLN, CLT): the mean/variance proofs and the equicorrelated
  variant (0.208, factor 4.56); the market-maker example (SE 0.90, total
  £3,000 ± £2,250, \(\Phi(-4/3)=0.09121\), Chebyshev bound 0.5625,
  \(n=7{,}611\) with the 0.00999 verification); Markov and Chebyshev proofs
  and the \(k=2,3,4\) comparison table; the WLLN proof; the MGF proof sketch
  and the Bernoulli special case; the hand-built \(\{2,4,4,10\}\) sampling
  distribution including its third moment and the \(1/\sqrt2\) skewness
  ratio; the polling sample sizes 5,556 (Chebyshev) and 1,068 (CLT); the
  Sharpe-horizon results (15.37 / 3.84 / 42.68 years); the **AR(1) variance
  ratios recomputed for \(\phi=0.1,0.2,-0.1\) at \(T=252\)**
  (1.2212 / 1.4975 / 0.8188, volatility factors 1.1051 / 1.2237 / 0.9049);
  the autocorrelation checkpoint (\(t\): 2.3238 → 1.7050); all six solutions.
- L05 (estimation and MLE): the MSE decomposition; the three-divisor
  efficiency table at \(n=5\) (0.5000 / 0.3600 / 0.3333 with
  \(c^*=n+1\)); the 2,400-loan example (\(\hat p=0.035\), SE 0.0037514,
  interval 276–424 bp, expected loss £9.45m and its £7.46m–£11.44m band);
  the zero-default segment (rule of three, exact \(1-0.05^{1/300}=0.009936\),
  Laplace \(1/302\)); method-of-moments vs MLE on Uniform\((0,\theta)\)
  including the logically-impossible-estimate example; the gamma moment
  match (\(k=2\), \(\vartheta=2.5\)); all four MLE derivations with their
  numeric instances (Poisson 32/8, exponential 40/8 with the 7/8 correction,
  normal 48/8 vs 48/7 and the 6.9% gap); invariance examples (odds 0.036269,
  \(0.965^{10}=0.700282\), \(0.25^3\)); the volatility-precision results
  (\(1/\sqrt{2n}\), \(n=193\), the ±19.6/8.7/4.4 per-cent benchmarks, the
  kurtosis inflation \(\sqrt{(\kappa-1)/2}=2\), annualisation 19.0%).
- L06 (correlation to regression): the OLS derivation, both normal equations,
  the Hessian test, TSS = ESS + RSS and \(R^2=r^2\); the checkpoint
  (\(S_{xx}=40\), \(\hat\beta_1=0.9\), \(r=0.839255\)); the **fund-beta
  central example verified end to end from the raw data**
  (\(\sum x=14\), \(\sum y=21\), \(\sum x^2=117\), \(\sum y^2=190.28\),
  \(\sum xy=146.2\); \(\hat\beta_1=1.199179\), \(\hat\beta_0=0.421150\),
  \(R^2=0.958162\), \(s=0.874352\), se 0.088595 / 0.303040, \(t=13.5356\)
  with \(p=8.52\times10^{-7}\), \(t=2.2482\) against 1 with \(p=0.054721\),
  intercept \(p=0.20204\), CIs \((0.994879,1.403478)\) and
  \((-0.277661,1.119961)\)); the prediction/residual checkpoint; the
  sampling-distribution derivation for \(\hat\beta_1\); the omitted-variable
  arithmetic (\(\delta=0.8\), bias 1.20); all six solutions including
  solution 1 (\(p=0.04850\)) and solution 6's \(S_{xx}\ge102.4725\).

**Structural.** `tools/check.py` clean over the whole platform; no duplicate
quiz ids among the 18 lesson pages in scope; the two places in
`module-fc-statistical-inference.qbank.js` and
`assessments-fc-statistical-inference-extra.js` where the phrase "95%
probability that \(\mu\) …" appears are both **distractors**, with the correct
frequentist wording as the keyed answer — the classic confidence-interval trap
is handled correctly wherever I found it.

---

## Not checked / out of scope

I did not reach the following, and nothing below should be read as having been
cleared:

1. **Year-1 lessons 01, 02 and 03 were not verified in detail.** I converted
   and structurally surveyed
   `lesson-01-random-variables-discrete.html`,
   `lesson-02-continuous-distributions-normal.html` and
   `lesson-03-joint-conditional-total-expectation.html`, and their code blocks
   are covered by the `run_code_examples.py` pass (all passed), but I did not
   recompute their worked examples, checkpoints, practice solutions or quiz
   answers. Lesson 03 in particular contains the **law of total expectation /
   total variance** material that the brief singles out, and it deserves a
   dedicated pass. Lesson 05's simulation lab and its practice solutions
   (filtered lines 164–345) were likewise not reached.
2. **The data-part files were only spot-checked.** For
   `module-fc-probability.qbank.js` (50 KB),
   `module-fc-statistical-inference.qbank.js` (59 KB),
   `module-y1-probability-and-statistics.qbank.js` (53 KB) and the three
   `assessments-*-extra.js` files (35–39 KB each) I ran targeted greps for the
   confidence-interval interpretation trap and for `P(H_0 | data)`-style
   inversions (clean), but I did **not** recompute the numeric answers in the
   bank questions, flashcards, or the extra timed assessments' mark schemes and
   solutions. That is several hundred unverified numbers.
   `module-*.lessons.js` registry entries (ids, `required`/`appliesTopics`
   gates, estMinutes) were not checked against the lesson files.
3. **`assessments-ps-probability.js`** (the problem-set ladder) was not in my
   file list and was not examined.
4. **Module hub pages** (`content/foundation-companion/probability.html`,
   `statistical-inference.html`, `content/year-1/probability-and-statistics.html`)
   were not in scope and were not read, so hub formula sheets and hub quizzes
   are unverified by this pass.
5. **Prose, pedagogy, British-English and banned-word compliance** were not
   audited; per the brief I reported only things that are wrong, broken,
   internally inconsistent or materially misleading.
6. **Curriculum-crosswalk claims** were not checked; my scope touched no
   Imperial-syllabus assertions that required
   `docs/EFDS_2024_COHORT_CROSSWALK.md`.
7. **Deliberate non-findings.** Three items I examined and decided *not* to
   report, recorded here so a later wave does not re-litigate them:
   (a) statistical-inference L06 solution 5 describes run A as "thirty times
   better sampled" than run B when the ratio is 25 — colloquial rounding of an
   order-of-magnitude comparison, not misleading;
   (b) statistical-inference L04 quiz 4 says \(n=49\) "would leave the
   half-width at 0.5041" where the exact value is 0.50399 — a last-digit slip
   that does not affect the argument;
   (c) Y1 L04's "a first-order autocorrelation of 0.3 or more means the naive
   standard error is at least 36% too small" uses the common idiom for
   "the true standard error is 36% larger" (\(\sqrt{1.3/0.7}=1.3628\)); the
   number is right and the phrasing is standard.
   Each is a style/rounding judgement, not a defect.
