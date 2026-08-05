# Stage B — independent answer-key re-solve: foundation-companion / statistical-inference

Scope: all embedded quizzes on `content/foundation-companion/statistical-inference/*.html`
(6 pages, 1 quiz block each, 5 questions each = 30 questions).

Method: for every question the stem + `choices` were extracted into a stems-only file with
`answer`, `explain`, `patterns` and `tolerance` stripped; the question was solved from the stem
alone (arithmetic in `python3`); only then was the stored key read and compared. Lesson prose was
not consulted before answering. READ-ONLY — no file in the platform was modified.

Legend: **A** = my independent answer, **K** = stored key.

---

## lesson-01-sampling-distributions-clt.html — `fc-statistical-inference-l01-check`

| # | Question (abbrev.) | A | K | Verdict |
|---|---|---|---|---|
| 1 | What is a sampling distribution? | idx 0 (distribution of a statistic across samples that might have been drawn) | 0 | agree |
| 2 | SE of mean, sigma=20, n=25 | 20/sqrt(25) = 20/5 = **4** | 4 (tol 0.01) | agree |
| 3 | Which statement is the CLT (vs LLN)? | idx 0 (standardised mean converges to N(0,1)) | 0 | agree |
| 4 | Die, sigma^2=35/12, n=36, sd of mean to 4 dp | sqrt((35/12)/36) = sqrt(0.0810185) = 0.2846375 -> **0.2846** | 0.2846 (tol 0.005) | agree |
| 5 | What makes the CLT approximation unreliable at n=200? | idx 0 (infinite variance / strong positive correlation) | 0 | agree |

Explain-text check: Q1 quotes sigma = 1.7078 for one roll and 0.2846 for the mean of 36 — both
reproduce (sqrt(35/12) = 1.7078251, /6 = 0.2846375). Q2 names the traps 20 and 0.8, Q4 names 1.7078
and 0.0810; none of those falls inside the stated tolerance. Patterns arrays: length 4 = len(choices),
`null` at the keyed index in Q1/Q3/Q5.

## lesson-02-estimators-properties.html — `fc-statistical-inference-l02-check`

| # | Question (abbrev.) | A | K | Verdict |
|---|---|---|---|---|
| 1 | MSE from bias 0.4, variance 0.09 | 0.09 + 0.4^2 = **0.25** | 0.25 (tol 0.001) | agree |
| 2 | Why divide by n-1? | idx 0 (E[sum (Xi-Xbar)^2] = (n-1)sigma^2) | 0 | agree |
| 3 | Unbiased but NOT consistent | idx 0 (X_1) | 0 | agree |
| 4 | Uniform(0,theta), n=5, MSE = theta^2/[n(n+2)] | 1/(5*7) = 1/35 = 0.0285714 -> **0.0286** | 0.0286 (tol 0.002) | agree |
| 5 | Biased var 0.648 + bias^2 0.04 vs unbiased var 0.8 | 0.688 < 0.800 -> biased preferred, idx 0 | 0 | agree |

Explain-text check: Q1 traps 0.49 and 0.4681 both outside tol 0.001. Q4 cross-reference
"2*Xbar has MSE theta^2/(3n) = 1/15 = 0.066667, better by 35/15 = 2.33" reproduces exactly.
Nearest wrong-formula value 1/[(n+1)(n+2)] = 0.0238 is 0.0048 away, outside tol 0.002 — good.
Patterns arrays: length 4, `null` at key.

## lesson-03-maximum-likelihood.html — `fc-statistical-inference-l03-check`

| # | Question (abbrev.) | A | K | Verdict |
|---|---|---|---|---|
| 1 | What does L(0.4) = 0.03456 mean? | idx 0 (prob. of the data if p were 0.4; not a distribution over p) | 0 | agree |
| 2 | Poisson MLE, 12 months summing to 24 | lambda-hat = xbar = 24/12 = **2** | 2 (tol 0.01) | agree |
| 3 | Why maximise the log-likelihood? | idx 0 (sum, underflow, strictly increasing) | 0 | agree |
| 4 | Exponential MLE of rate, mean 4.0 days | 1/xbar = **0.25** per day | 0.25 (tol 0.005) | agree |
| 5 | Why does d(loglik)/dtheta = 0 fail for Uniform(0,theta)? | idx 0 (boundary maximum, no stationary point) | 0 | agree |

Explain-text check: Q1's integral claim int_0^1 p^2(1-p)^3 dp = B(3,4) = 2!3!/6! = 1/60 is correct.
Q4's E[lambda-hat] = n/(n-1) * lambda is the correct bias for the exponential rate MLE. Traps
(24 for Q2, 4 for Q4) sit far outside tolerance. Patterns arrays: length 4, `null` at key.

## lesson-04-confidence-intervals.html — `fc-statistical-inference-l04-check`

| # | Question (abbrev.) | A | K | Verdict |
|---|---|---|---|---|
| 1 | Correct reading of a 95% CI (2.1, 5.7) | idx 2 (property of the procedure over repeated samples) | 2 | agree |
| 2 | n=16, s=1.20, t=2.13145, margin of error to 4 dp | 2.13145 * 1.20/4 = 0.639435 -> **0.6394** | 0.6394 (tol 0.002) | agree |
| 3 | Multiplier for n=10, sigma unknown | idx 1 (t_{9,0.975} = 2.2622) | 1 | agree |
| 4 | Smallest n for half-width 0.50, sigma=1.80, z=1.95996 | (1.95996*1.80/0.50)^2 = 49.7851 -> ceil = **50** | 50 (tol 0.5) | agree |
| 5 | 2 defaults in 40, Wald gives (-0.0175, 0.1175) | idx 3 (Wald has broken down; use Wilson) | 3 | agree |

Independent verification of the numbers quoted in Q5's stem/choices: Wald with z = 1.96 gives
(-0.017542, 0.117542) -> (-0.0175, 0.1175) as stated; Wilson at z = 1.959964 gives
(0.013821, 0.165039) -> (0.0138, 0.1650) as stated. Both reproduce.
Q2's named traps 0.1599 (divide by n) and 0.5880 (use z) reproduce and are outside tol 0.002.
Patterns arrays: length 4, `null` at key (idx 2 for Q1, idx 1 for Q3, idx 3 for Q5).

Defect found on this page — see **B-q-fc-statinf-001** (Q4 explain: half-width at n = 49 is 0.5040,
not the stated 0.5041).

## lesson-05-hypothesis-testing-power.html — `fc-statistical-inference-l05-check`

| # | Question (abbrev.) | A | K | Verdict |
|---|---|---|---|---|
| 1 | p = 0.31, "no effect" — what is missing? | idx 1 (power against the smallest effect that would have mattered) | 1 | agree |
| 2 | sigma=4, n=64, two-sided 5%, critical c to 4 dp | 1.95996 * 4/8 = 0.97998 -> **0.9800** | 0.98 (tol 0.005) | agree |
| 3 | Which change INCREASES power? | idx 2 (increase the sample size) | 2 | agree |
| 4 | n for delta=1, 80% power, 5% two-sided, sigma=4 | ((1.95996+0.84162)*4/1)^2 = 11.20632^2 = 125.5816 -> **126** | 126 (tol 0.5) | agree |
| 5 | 95% CI (0.12, 2.08): which nulls are rejected? | idx 2 (all mu0 outside the interval) | 2 | agree |

Independent verification of the explain arithmetic on Q4: at n = 126, se = 0.356348, ncp = 2.80624,
two-sided power = Phi(0.84628) + Phi(-4.76620) = 0.801304 -> 0.80130 as stated; at n = 125 the power
is 0.798177 -> 0.79818 as stated; the one-sided-z variant gives ((1.64485+0.84162)*4)^2 = 98.92 -> 99
as stated. Q2's named traps (0.1225 from dividing by n; 0.8224 from z = 1.64485) both reproduce and
are far outside tol 0.005. Q1's "51.6% power" cross-reference matches the 0.516 in the page's worked
example. Patterns arrays: length 4, `null` at key.

## lesson-06-p-values-abuse-replication.html — `fc-statistical-inference-l06-check`

| # | Question (abbrev.) | A | K | Verdict |
|---|---|---|---|---|
| 1 | Correct reading of p = 0.03 | idx 1 (tail probability of the data under H0) | 1 | agree |
| 2 | P(at least one of 20 true nulls significant), 4 dp | 1 - 0.95^20 = 1 - 0.3584859 = 0.6415141 -> **0.6415** | 0.6415 (tol 0.002) | agree |
| 3 | PPV: prior 0.10, power 0.80, alpha 0.05, 2 dp | 0.08/(0.08+0.045) = 80/125 = **0.64** | 0.64 (tol 0.01) | agree |
| 4 | BH at q = 0.10 rejecting p(7) = 0.051 | idx 0 (BH bounds the expected false PROPORTION) | 0 | agree |
| 5 | 200-strategy backtest winner, t = 2.92 -> -0.86 | idx 2 (winner's curse; need the search count) | 2 | agree |

Independent verification of the explain arithmetic: Q1's minimum Bayes factor -e*p*ln(p) at p = 0.03
is 0.285955 -> 0.28595, and at even prior odds P(H0 | data) >= 0.28595/1.28595 = 0.22235 -> 0.2224,
both as stated. Q2's simulation cross-reference 0.64285 with SE sqrt(0.6415*0.3585/20000) = 0.00339
matches the figures in the page. Q3's variants reproduce: power 0.35 -> 0.035/0.08 = 0.4375; prior
0.02 -> 0.016/0.065 = 0.24615 -> 0.2462. Q5's "9 in the run shown" matches the page's expected output
block (`how many of 200 had p < 0.05 : 9`, winner t = 2.921, Sharpe 0.924, out-of-sample t = -0.857),
and Phi^-1(1 - 1/200) = 2.5758 -> 2.576 as stated. Patterns arrays: length 4, `null` at key.

---

## Cross-cutting mechanical checks

- Quiz-block census: exactly one `<script type="application/json">` quiz per page, six pages, five
  questions each — 30 questions, all re-solved. No page carries a second quiz.
- Every `patterns` array on every MC question has length 4 = `len(choices)`, has exactly one `null`,
  and that `null` sits at the keyed index.
- Every pattern id used across the six quizzes (`notation-misread`, `probability-misinterpretation`,
  `conditions-ignored`, `algebra-slip`, `units-scaling`, `inequality-direction`) resolves in
  `data/mistake-patterns.js`.
- Every numeric question carries a `tolerance`; grading in `js/quiz.js:118` is absolute
  (`Math.abs(val - q.answer) <= tol`).
- Agreement: **30 of 30** stored keys match my independent answer. No disagreement on any key.

## Findings

### B-q-fc-statinf-001 — low — `explain` misreports the half-width at n = 49

`content/foundation-companion/statistical-inference/lesson-04-confidence-intervals.html`, quiz Q4
(`fc-statistical-inference-l04-check`, question index 3), `explain` text.

The explanation justifies rounding up with: "49 would leave the half-width at 0.5041". The half-width
at n = 49 is z*sigma/sqrt(n) = 1.95996 * 1.80 / 7 = 0.5039897, i.e. **0.5040** to 4 dp, not 0.5041.
(Using z = 1.959964 instead gives 0.5039907 — still 0.5040.) The keyed answer 50 and every other
number in the explanation (49.785, 7.05586, 199.14 -> 200) are correct; only this one digit is wrong.

Fix: change `0.5041` to `0.5040`.

### B-q-fc-statinf-002 — low — sample-size tolerances accept the un-rounded real value

`lesson-04-confidence-intervals.html` Q4 (`answer` 50, `tolerance` 0.5) and
`lesson-05-hypothesis-testing-power.html` Q4 (`answer` 126, `tolerance` 0.5).

Both stems demand an integer ("the smallest sample size that achieves this"; "give the smallest
adequate integer") and both explanations make rounding UP the teaching point. With absolute tolerance
0.5, a student who stops at the raw real value is graded correct: |49.785 - 50| = 0.215 <= 0.5 and
|125.582 - 126| = 0.418 <= 0.5. The classic trap of rounding DOWN is correctly rejected in both
(|49 - 50| = 1, |125 - 126| = 1), so this is a leniency rather than a wrong key.

Fix (optional): tighten both tolerances to 0.1, which still accepts 50 / 126 exactly and rejects
49.785 / 125.58 as well as 49 / 125.
