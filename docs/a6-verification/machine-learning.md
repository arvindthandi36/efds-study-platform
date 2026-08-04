# A6 independent verification — Machine Learning (Year 2)

**Verifier scope (read-only).** Files checked:

- `content/year-2/machine-learning/lesson-01-learning-problem-bias-variance.html`
- `content/year-2/machine-learning/lesson-02-penalised-regression-cv.html`
- `content/year-2/machine-learning/lesson-03-classification-metrics.html`
- `content/year-2/machine-learning/lesson-04-trees-forests-boosting.html`
- `content/year-2/machine-learning/lesson-05-ml-for-economic-analysis.html`
- `data/parts/module-y2-machine-learning.lessons.js`
- `data/parts/module-y2-machine-learning.qbank.js`
- `data/parts/assessments-y2-machine-learning-extra.js`

**What was checked, with counts.**

| Item | Count | Method |
|---|---|---|
| Lesson pages read in full (all prose, all boxes, all checkpoints, all solutions) | 5 | manual, with every number recomputed |
| Numeric claims recomputed with `python3` | ~250 | numpy/scipy; exact fractions where the source claims exactness |
| Python code blocks executed in page order with page seeds | 34 (29 executed, 5 skipped as non-runnable/debug) | `python3 tools/run_code_examples.py "content/year-2/machine-learning/*.html"` → **29 passed, 0 failed**; every `expected-output` block reproduced |
| Lesson-quiz questions (5 confidence checks) | 25 (11 numeric answers + 14 MC indices) | each answer independently recomputed; each MC index checked against the choice text |
| Question-bank items | 55 MC indices + 8 flashcards | all 10 "calculation" and 3 "derivation" items recomputed from scratch |
| Timed problem set `ps-y2-machine-learning-timed-2` | 5 questions / 20 parts, 40 marks | every value recomputed; per-part mark tags counted against stated marks |
| Cumulative exam `y2-machine-learning-module-test` | 14 questions (9 numeric + 5 MC) | every value recomputed; mark allocation summed |
| KaTeX hazard scan (raw `<`+letter inside `\( \)` or `$$ $$`) | 8 files | scripted scan — **0 hazards found**, as expected after the platform-wide fix |

**Verified hardest (per brief), all confirmed correct unless listed below.** Bias–variance decomposition and its three-point exact budget (including the "against a fresh observation" σ² term, which is present and correctly handled everywhere); the `pσ²/n` trace-of-hat-matrix proof; ridge closed form + positive-definiteness/invertibility proof + eigenbasis shrinkage + exact MSE(λ) minimisation; lasso soft-thresholding derived by cases and subdifferential in the orthogonal design, checked against coordinate descent; three-fold CV computed fold by fold; one-standard-error rule; leakage demonstration (screening inside vs outside the fold, 0.3597 vs 0.9622 against Var(y)=0.7660) — re-run and reproduced; nested CV; logistic likelihood/score/Hessian/concavity/IRLS and the six-borrower Newton path (reproduced to 6 d.p., including β̂₁=0.732488, se 0.552327, LR 2.564798, p 0.109266, McFadden 0.308352); every confusion-matrix metric, both ROC-AUC routes with the tie rule, average precision; the threshold-as-decision arithmetic (t\*=0.090909, £464,400 saving, £508,000 value added — all reproduced); Brier/Murphy decomposition and the case-control ln(τ₁/τ₀) correction; Gini/entropy split arithmetic and the full cost-complexity path; bagging variance ρσ²+(1−ρ)σ²/B and every instance of it; the three boosting rounds by hand (SSE 220 → 98.5 → 43.375 → 20.59375, splits x≤9, x≤13, x≤5 — reproduced exactly); DML orthogonalisation, cross-fitting, and the Monte Carlo (naive bias +0.8586 with SD 0.0150; plug-in bias −0.3983 with SD 0.0069; DML bias +0.0016, coverage 0.93) — **re-run and reproduced: the naive and plug-in estimators are genuinely biased and DML is not, with the stated numbers.**

---

### A6-MACHIN-001
- **Severity:** medium
- **File:** `content/year-2/machine-learning/lesson-04-trees-forests-boosting.html`
- **Location:** section "Impurity measures compared: Gini, entropy and variance", paragraph **"Why misclassification is not used to grow"** (line ~117); the same numbers are repeated in the lesson-04 confidence check, quiz id `y2-machine-learning-l04-check`, question 2 `explain`.
- **Evidence:** "Consider a node of 400 observations, 200 in each class, and a split producing children of \\((300,100)\\) and \\((100,300)\\). Misclassification: the parent errs on \\(200/400=0.5\\); each child errs on \\(100/400\\) of the whole, total \\(0.5\\) — no improvement recorded, yet the split is plainly informative."
- **Reproduction:**
  ```python
  # children (300,100) and (100,300) hold 400 observations each => the node holds 800, not 400
  # parent misclassification = 1 - 400/800 = 0.5
  # weighted child misclassification = (100 + 100)/800 = 0.25
  print(1 - 400/800, (100+100)/800)      # 0.5 0.25  -> the split HALVES misclassification
  g = lambda p: 2*p*(1-p)
  print(g(0.5), g(0.75), 0.5*g(0.75)+0.5*g(0.75))   # 0.5 0.375 0.375  (Gini part is correct)
  ```
- **Expected:** an example in which the misclassification rate records a gain of exactly zero, as the (correct) preceding sentence promises ("a split that ... does not change which class is in the majority in either child scores a decrease of exactly zero"). E.g. parent 800 with (600 class-1, 200 class-0), split into (300,150) and (300,50): misclassification 0.25 before and 0.25 after (majority unchanged in both children) while Gini falls from 0.375 to 0.357143. Alternatively the standard ESL pairing: parent (400,400), split A (300,100)/(100,300) and split B (200,400)/(200,0) — *both* score misclassification 0.25, so the criterion cannot rank them, while Gini gives 0.375 against 0.333333.
- **Actual:** the chosen split has children whose majority class *does* change, so misclassification falls 0.5 → 0.25 (a gain of 0.25, larger than Gini's 0.125). The stated arithmetic ("each child errs on 100/400 of the whole, total 0.5") is also internally impossible: two children of 400 cannot sit under a node of 400. The platform's own question bank contradicts the lesson here — `module-y2-machine-learning.qbank.js` (conceptual item "Why do trees use Gini or entropy...") says "The majority class changes in each child, so the misclassification rate **does** fall here".
- **Recommended minimal fix:** replace the illustrative split with one in which the majority class is unchanged in both children (numbers above), keeping the Gini/entropy comparison; mirror the change in the lesson-04 quiz Q2 `explain`, which repeats the same false "no recorded improvement" arithmetic. The MC answer index (2) and the conceptual claim (strict concavity) are correct and need no change.
- **Confidence:** high

### A6-MACHIN-002
- **Severity:** medium
- **File:** `content/year-2/machine-learning/lesson-04-trees-forests-boosting.html`
- **Location:** "Practice questions", question 5(d) (line ~822); contradicted by its own "Solution 5" (line ~888).
- **Evidence:** question: "(d) Explain why the same computation with \\(\nu=1\\) would give \\(\text{SSE}(F_1)=14.5\\), and say which of the two you would prefer and why." Solution 5(d): "With \\(\nu=1\\) ... \\(\text{SSE}(F_1)=1+1+0+0.25+0.25=2.5\\)."
- **Reproduction:**
  ```python
  import numpy as np
  x=np.array([1,2,3,4,5.]); y=np.array([3,5,4,12,11.])
  F0=y.mean()                      # 7.0
  r=y-F0                           # (-4,-2,-3,5,4); winning stump is x<=3.5
  L=x<=3.5
  F1=F0+1.0*np.where(L,r[L].mean(),r[~L].mean())   # nu=1 -> 4.0 and 11.5
  print(((y-F1)**2).sum())         # 2.5   (not 14.5)
  ```
- **Expected:** the question should quote 2.5 — which is exactly the winning within-block SSE computed in part (b), as the solution itself explains.
- **Actual:** the question asks the student to explain a value (14.5) that is not the answer to any part of the question; 14.5 does not arise from any of the four candidate splits at ν=1 (the alternatives are 50.0, 40.0, 2.5, 50.0).
- **Recommended minimal fix:** change "14.5" to "2.5" in question 5(d).
- **Confidence:** high

### A6-MACHIN-003
- **Severity:** medium
- **File:** `data/parts/assessments-y2-machine-learning-extra.js`
- **Location:** (i) `ps-y2-machine-learning-timed-2`, question 1(c) — question text, mark scheme and model solution; (ii) exam `y2-machine-learning-module-test`, quiz question 3 (`LESSON 1. ... Using the optimism \(p\sigma^{2}/n\) ...`), answer `0.4`.
- **Evidence:** "A least-squares model with \\(p\\) fitted parameters carries an expected in-sample **optimism of \\(p\sigma^{2}/n\\)**. Compute it for \\(p=8\\), \\(n=40\\), \\(\sigma^{2}=0.25\\)" → mark scheme/solution: "its training mean squared error is expected to sit about **0.05 below its test error**". Exam Q3: "Using the optimism \\(p\sigma^{2}/n\\), compute how far training mean squared error is expected to sit below test error", answer 0.4.
- **Reproduction:** the platform's own lesson 1 derives (Formula summary row "Training-error optimism", and the checkpoint after "The curse of dimensionality"):
  E[train MSE] = σ²(n−p)/n, E[in-sample test MSE] = σ²(n+p)/n ⇒ gap = **2pσ²/n**.
  ```python
  p,n,s2 = 8,40,0.25
  print(s2*(n-p)/n, s2*(n+p)/n, s2*(n+p)/n - s2*(n-p)/n)   # 0.2 0.3 0.10  (not 0.05)
  p,n,s2 = 25,250,4.0
  print(2*p*s2/n)                                          # 0.8   (exam Q3 says 0.4)
  ```
- **Expected:** the training–test gap is 2pσ²/n = 0.10 (problem set) and 0.80 (exam). The quantity pσ²/n is the *average variance of the fitted values* (lesson 1's "cost of parameters"), not the optimism.
- **Actual:** both assessment items label pσ²/n as the optimism and interpret the resulting 0.05 / 0.4 as the expected training-vs-test gap — a factor-of-2 error, and a direct contradiction of the lesson the questions cite.
- **Recommended minimal fix:** either change the stated formula to `2pσ²/n` and the answers to 0.10 and 0.8 (exam `answer: 0.8`, and the explain's arithmetic), or keep pσ²/n and re-word both items to "the variance cost of the fitted parameters" rather than "how far training error sits below test error".
- **Confidence:** high

### A6-MACHIN-004
- **Severity:** low
- **File:** `content/year-2/machine-learning/lesson-03-classification-metrics.html`
- **Location:** section "The confusion matrix and the metric family", paragraph "Precision depends on prevalence; recall and specificity do not" (line ~297).
- **Evidence:** "A screening rule with 90% sensitivity and 95% specificity has a precision of 0.5 at a 5% prevalence but **0.087** at a 0.5% prevalence."
- **Reproduction:**
  ```python
  ppv = lambda sens,spec,prev: sens*prev/(sens*prev + (1-spec)*(1-prev))
  print(ppv(0.90,0.95,0.05), ppv(0.90,0.95,0.005))   # 0.486486... 0.082949...
  ```
- **Expected:** 0.486 (≈0.49) and **0.083**.
- **Actual:** 0.5 (a loose rounding of 0.486, acceptable) and 0.087 (wrong; 0.087 corresponds to 95% sensitivity, not 90%).
- **Recommended minimal fix:** change "0.087" to "0.083" (and optionally "0.5" to "0.49").
- **Confidence:** high

### A6-MACHIN-005
- **Severity:** low
- **File:** `content/year-2/machine-learning/lesson-01-learning-problem-bias-variance.html`
- **Location:** section "Overfitting in action: polynomials of rising degree", paragraph beginning "**The test column is U-shaped**" (line ~309); echoed in "Why this matters in EFDS" ("a test error nineteen times worse than the best").
- **Evidence:** "The best model is **more than nineteen times** better than the most flexible one."
- **Reproduction:**
  ```python
  print(6.7671/0.3641, 0.3641*19)   # 18.5858...  6.9179  -> 19x would require test RMSE >= 6.918
  ```
- **Expected:** "more than eighteen times" (18.59×).
- **Actual:** the ratio of the degree-12 test RMSE (6.7671) to the degree-3 minimum (0.3641) is 18.59, so "more than nineteen times" is false as stated (the looser "nineteen times worse" in the introduction is defensible as rounding).
- **Recommended minimal fix:** change "more than nineteen times" to "more than eighteen times" (or "about nineteen times").
- **Confidence:** high

### A6-MACHIN-006
- **Severity:** low
- **File:** `data/parts/assessments-y2-machine-learning-extra.js`
- **Location:** `ps-y2-machine-learning-timed-2`, `markScheme`, question 3 (the logistic scorecard); question 3(d) is tagged *[2]* in `questionsHtml`.
- **Evidence:** mark scheme Q3(d): "M1 \\(p^{\star}=...=0.1\\); M1 at \\(t=0.5\\): TP 3, FP 2, FN 1, cost £5,500; at \\(t=0.4\\): ... £1,000; A1 applying \\(p^{\star}=0.1\\) flags all eight accounts ...".
- **Reproduction:**
  ```python
  import re
  s = open('data/parts/assessments-y2-machine-learning-extra.js').read()
  ms = re.search(r'markScheme: "([\s\S]*?)",\n\s*solutionsHtml', s).group(1)
  for stated, body in re.findall(r'<li><strong>\((\d+)\)</strong>([\s\S]*?)</li>', ms):
      print(stated, len(re.findall(r'\b[MAB]1\b', body)))
  # 8 8 / 8 8 / 8 9 / 8 8 / 8 8   -> question 3 carries 9 mark tags for 8 marks
  ```
- **Expected:** 8 mark tags in question 3 (2+2+2+2), matching the *[2]* on each part and the stated **(8)**.
- **Actual:** 9 tags; part (d) carries M1+M1+A1 = 3 marks against the *[2]* printed in the question. The paper's overall total is unaffected (the four other questions sum correctly to 8 each, and the paper's `marks: 40` matches 5×8 in `questionsHtml`).
- **Recommended minimal fix:** merge the two M1s in Q3(d) into a single M1 (or re-tag the question as *[3]* and rebalance another part).
- **Confidence:** high

### A6-MACHIN-007
- **Severity:** low
- **File:** `content/year-2/machine-learning/lesson-04-trees-forests-boosting.html`
- **Location:** "Complete solutions", Solution 1(b), split B left-child entropy (line ~835).
- **Evidence:** "\\(H_L=-0.125\log_2 0.125-0.875\log_2 0.875=0.375000+**0.168709**=0.543564\\)".
- **Reproduction:**
  ```python
  import math
  print(0.875*math.log2(1/0.875), 0.375+0.875*math.log2(1/0.875))  # 0.1685639 0.5435644
  print(0.375+0.168709)                                            # 0.543709 != stated 0.543564
  ```
- **Expected:** 0.168564 (the stated total 0.543564 is correct and matches the lesson's code output "entropy=0.543564").
- **Actual:** the second addend is printed as 0.168709, which does not sum to the stated total.
- **Recommended minimal fix:** change "0.168709" to "0.168564".
- **Confidence:** high

### A6-MACHIN-008
- **Severity:** low
- **File:** `content/year-2/machine-learning/lesson-01-learning-problem-bias-variance.html`
- **Location:** section "The curse of dimensionality", paragraph following the distance-concentration table (line ~330).
- **Evidence:** "In one dimension the farthest of the 500 points is **451 times as far** as the nearest; in one hundred dimensions it is 1.35 times as far."
- **Reproduction:** the table's column is `(far − near)/near`, so `far/near = column + 1`:
  ```python
  print(451.1786 + 1, 0.3470 + 1)   # 452.1786  1.3470
  ```
- **Expected:** "452 times as far" at p = 1 (the p = 100 figure, "1.35 times as far", correctly adds the 1).
- **Actual:** the p = 1 sentence quotes the column value itself as the ratio, so the two readings of the same column are inconsistent.
- **Recommended minimal fix:** change "451 times as far" to "452 times as far".
- **Confidence:** high

---

## Checked but correct

Everything below was recomputed independently and **agrees**:

**Lesson 1 (≈55 numeric claims).** Conditional-mean optimality proof; bias–variance derivation (both cross terms and the independence/definition arguments that kill them); the three-point design — biases −1/3, −1/3, 0; variances 1/12, 5/24, 1/4; EPEs 0.444444, 0.569444, 0.500000; the averaged budgets 5/9, 23/36, 1/2 and the pσ²/n values 0.0833/0.1667/0.2500; the trace-of-H proof; the polynomial table read-offs (0.3641 minimum at degree 3, degrees 3–6 spread 0.011, 0.3641²−0.35²=0.010, max |coef| 2.6×10⁸, Monte-Carlo error 1/√400000=0.0016); the σ²(n∓p)/n checkpoint (0.069417, 0.175583, gap 0.106167 = 2pσ²/n); distance concentration E[(U−V)²]=1/6, Var=7/180, CV = 1.183216/√p with 0.836660 (p=2) and 0.167332 (p=50); the standard-library runner's `exact` tuple and its crossover at σ²=1/6; all 5 quiz answers (0.4444; index 0; 0.0531; index 0; index 1).

**Lesson 2 (≈70 numeric claims).** Both checkpoint ridge systems (1.4/0.4 → 1.0/0.5 → 0.809524/0.476190; norms 2.12/1.25/0.882086); the collinear worked example (X'X=[[10,9],[9,10]], X'y=(21,20), OLS (1.578947,0.578947), ridge at λ=1,5,10,20,50 and the eigen-decomposition route, shrinkage 19/20 and 1/2, λ=9 for a 90% cut with 19/28=0.678571); the exact ridge MSE(λ) (b₁²=2, b₂²=0.5, MSE(0)=1.052632, MSE(1)=0.4275 with 59% cut, λ\*=σ²/b², joint optimum 1.7708 with MSE 0.393050, 62.7% reduction, 0.0015 flatness); m′(λ) quotient-rule algebra and m′(0)<0; soft-thresholding by three cases including the subdifferential condition, and the orthogonal example (2.1, 0.3 → 1.8, 0 at λ=6; ridge 1.3125, 0.1875); elastic-net orthogonal formula and its α→0,1 limits; the fold-by-fold CV table (every β̂, every squared error, CV(0)=1.964190, CV(4)=1.790192, 8.9% gain, sd 0.867320, se 0.500747, ceiling 2.290939, 1-SE choice λ=16); the four-observation checkpoint (1.55 vs 2.5625); the scikit-learn mapping `Lasso(alpha)=λ/(2n)`; the leakage figures 0.3597 / 0.9622 / Var(y) 0.7660 / in-sample R² 0.6672 and the nested-CV optimism +0.0292; solutions 1–6 (including the enet numbers 1.233333 and 0.033333); all 5 quiz answers.

**Lesson 3 (≈65 numeric claims).** Sigmoid/logit inversion and σ′; likelihood → log-likelihood → score X'(y−p) → Hessian −X'WX → concavity; the odds/marginal-effect checkpoint (0.141851, 2.225541, 0.268941, ME 0.097383 vs actual 0.127090); the six-borrower Newton path (ℓ: −4.158883, −2.923060, −2.877081, −2.876484; β₁: 4/7, 0.713509, 0.732187, 0.732488; score 4 → 0.604651; information 4.255699 → 3.277983; se 0.552327; z 1.326183; OR 2.080249; LR 2.564798 with p 0.109266; McFadden 0.308352; fitted p summing to exactly 3); divide-by-four rule and AME 0.112732; the saturated 2×2 (β̂₀=−2.944439, β̂₁=1.209838, cross-product 3.352941, se 0.330743, z 3.657936, CI (0.561593,1.858083) → (1.753464,6.411433), risk ratio 3.0, +11.8%); kNN distances and the ×10 rescaling; the whole confusion-matrix table (0.932/0.94, 0.42, 0.35, 0.969149, 0.030851, 0.381818, 0.659574, lift 7.0, imbalance 15.7); ROC table, trapezoid AUC 0.8125, pair-count 19.5/24, AP 0.792857; the cost checkpoint (0.0625, £450/£570, £720/£552); t\*=0.090909 with the ten-applicant table and totals £2,288 / £4,340 / £6,360 / £3,364; Murphy decomposition (0.006667 − 0.068889 + 0.222222 = 0.16, cross-checked directly as 4.80/30); ln 3 = 1.098612 and the 228-fold reliability deterioration; the whole applied lab (train/test default rates, 23 declines, 12/406 = 2.96%, AUC 0.7722 vs ceiling 0.7733, AP 0.2558 vs 0.0677, Brier 0.056708 vs 0.063088, cost saving £464,400 = 29.4%, empirical minimum £1,084,000 at 0.0824, flatness 5.4%/3.0%, value added £508,000, case-control shift +1.0979 vs ln3, balanced-accuracy identity (1+a−b)/2 = 0.513795); the training-data correlation claim 0.4929 (recomputed: 0.49294); solutions 1–6; all 5 quiz answers.

**Lesson 4 (≈55 numeric claims).** Impurity definitions and maxima; the twelve-applicant split search (root G 0.486111, H 0.979869; all 19 candidates in the code output; the four tabulated candidates including both info gains; winner years ≤ 3.5 with gain 0.340278; the Gini/entropy rank reversal at years ≤4.5 vs ≤6.5, 0.209921/0.173611 against 0.333923/0.343579; second split DTI ≤ 52.5 with gain 0.218750); the earnings-forecast checkpoint (0.48; 0.213333 vs 0.080000; entropy 0.419973 vs 0.124511); the complete pruning path (thresholds 1/12 and 1/3, weakest-link formula); the ρσ²+(1−ρ)σ²/B derivation and every instance (2.416/1.228, 39.6%/69.3%/49.2%; the checkpoint 4.95/4.545/4.5, 0.89%, 2.08 and 54.2%); the OOB table (0.327680 … 0.367879) and 0.368B; the mtry table read-offs (0.7659→0.8364, ρ̂ 0.8396→0.9160, peak 0.9226 at mtry 4 vs 0.9190); the three boosting rounds (all seven candidate SSEs at round 1, all leaf values, all three SSEs) and the four-observation checkpoint including SSE = 4 + 64(1−ν)^{2m}; importance figures (0.0055/0.0030/0.0011, 0.1709/0.1482, permutation −0.0006/−0.0001/−0.0002, 0.0406 vs 0.1301); the headline comparison table; solutions 1–6 (the σ²=27.880716 break-even, the T₁-never-appears path, the 1.52%/28.27% reductions, the ν=1 SSE 2.5); all 5 quiz answers (0.340278 with its 0.376736 distractor; indices 2, 4.545, 1, 3).

**Lesson 5 (≈45 numeric claims).** The eight-household design (all six corrected sums; group means 3.5/6.0 and 1.75/3.25; naive 2.5 with R² 25/69; X-only R² 1369/1380 = 0.992029; multiple regression −0.5 and 2; OVB reconciliation −0.5 + 3); the six-firm checkpoint (all sums, 6, 0.391304, −1, 3, δ=7/3); FWL residual vectors and −0.55/1.1 = −0.5 with ỹ = −0.5 d̃; the plug-in bias expansion and the O(n^{1/2−κ}) / O(n^{1/2−κ_m−κ_ℓ}) rates; the Neyman-orthogonality derivative argument; the DML checkpoint (0.48, se 0.032653, CI ±0.064, t 14.7); the causal-forest targeting checkpoint (ATE −0.595, −0.826667, −595 vs −620 kWh); the whole lab (M1/M2/M3 R² and coefficients, 75% understatement, nuisance R², plug-in −0.4016, DML +0.0416 with its interval, the 40-replication Monte Carlo and its 13-fold RMSE improvement, the kNN cross-fitting table, the faulty-code −0.0224); the subsidy NPV (912.5/182.5 kWh, £228.125/£45.625, payback 2.630137 y, annuity 7.721735, NPV £232.304156, break-even 0.170 kWh/day and the 0.330 margin); solutions 1–6 (all corrected sums, R² 0.262422/0.905590, θ̂=2, β̂ₓ=1.5, residual vectors, 3.2/1.6, DML 0.65 ± 0.030265, targeting £18.50/£32.00/£24.00 and the k<£5 crossover); all 5 quiz answers.

**Data files.** `module-y2-machine-learning.lessons.js`: five registry entries, ids/urls/summaries consistent with the pages. `module-y2-machine-learning.qbank.js`: all 55 answer indices point at the correct choice; all 10 calculation items recomputed (0.379167, 5.248, 0.358486, |T|=2, −0.9, 1.5, 0.475021, 0.5625, 0.6/0.015621, 27.04) including their distractor explanations; all 3 derivation items; all 8 flashcards. `assessments-y2-machine-learning-extra.js`: problem set — Q1 (MSE(c), c\*=9/13, MSE 36/13, 30.7692%), Q2 (OLS 13/7,−1/7; ridge (1,1/3); coordinate descent converging to (1,0), independently verified to satisfy the lasso KKT conditions; 1-SE λ=0.2), Q3 (p̂ 0.289050, ORs 2.225541/0.606531, AUC 12/16, t\*=0.1 and costs £5,500/£1,000/£2,000), Q4 (G 0.468750, H 0.954434, gains 0.150893 vs 0.031250, ensemble 5.51 with 98.3%, (7/8)⁸ = 0.343609), Q5 (6.5, 0.262422, 0.905590, θ̂=4, β̂ₓ=5, FWL 7.6/1.9, DML 0.7 ± 0.017150) and its ten `commonErrors`; exam — all 9 numeric answers and all 5 MC indices recomputed, and the mark allocation (2×2 + 12×3 = 40) verified against the per-question `[n marks]` tags in every `explain`.

**Also checked and found sound (no defect):** every `pattern`/`patterns` array is length-matched to its choices; no correct-answer index is mis-aimed anywhere in scope; leakage discipline is correct throughout (pre-processing, screening and standardisation are all fitted inside the fold in every code block, and the one deliberately leaked block is labelled as such); train/validation/test separation is stated and respected; time-series/clustered exceptions to CV and OOB are flagged in all five places they arise; the "against a fresh observation" σ² term is present in every instance of the decomposition (including the quiz distractor that omits it); Greeks-style unit conventions are not in scope but the analogous per-unit conventions (odds ratio vs probability change, per-fold vs pooled errors, SD vs SE) are used correctly.

**Candidate discrepancies examined and withdrawn (8):** (1) lesson 1's introductory "nineteen times worse" — defensible rounding of 18.59, only the "more than nineteen times" claim is reported; (2) lesson 2's "within 0.002 of the honest test figure" — actual 0.0023, rounding; (3) lesson 4's "Convergence is quick from above" — correct, it refers to the *in-bag* share (0.672 → 0.632), and Solution 4's "approaches from below" refers to the out-of-bag share, so the two are consistent; (4) the qbank's "(400,200) and (0,200) ... misclassification unchanged" — defensible, it means unchanged *relative to the other split* (both 0.25), which is the ESL comparison; (5) lesson 2 Solution 6's cross-reference "the orthogonal design of question 3 with s=10" — question 3 uses s=8, but every parameter is restated explicitly so no ambiguity results; (6) lesson 5 exam/interview claim that the DML bias is "+0.002" against the table's +0.0016 — rounding; (7) the λ=50 eigenbasis check 0.287298 vs my 0.287297 — rounding of 1011/3519; (8) lesson 3's approach of quoting `nan` precision for the approve-everyone row — correct behaviour, explicitly explained.

## Not checked / out of scope

- The **body** of the long lab programs was not line-audited for algorithmic subtleties beyond what execution proves: `tools/run_code_examples.py` ran all 29 runnable blocks in page order with the pages' own seeds and every `expected-output` matched, and I re-derived the *claims made about* those outputs, but I did not, for example, re-implement the from-scratch CART/forest/boosting code of lesson 4 in an independent framework to confirm it matches a reference implementation (scikit-learn is not installed, and installing it is forbidden here). The one independent-implementation check I did run — the lasso coordinate descent against the closed-form soft threshold, and the lasso KKT conditions for the problem set — passed.
- The five **`pyrunner`** textarea programs (browser-executed, standard library only) were read and their algebra verified, but not executed in the browser runtime.
- Cross-module consistency beyond the citations I happened to follow (e.g. whether Econometrics 1 lesson 9's FWL statement matches lesson 5's) was not systematically audited.
- Rendering/CSS/accessibility, link targets, `readiness` ids, and anything in `module-y2-machine-learning.js` (the base part) — outside the stated scope.
- Hub-level items (`y2-machine-learning-quiz`, `ps-y2-machine-learning`) — outside the stated scope.
