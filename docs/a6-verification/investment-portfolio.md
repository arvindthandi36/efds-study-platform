# A6 independent verification — Investment and Portfolio Management (Year 3)

**Verifier scope (one module only).** Five lesson pages under
`content/year-3/investment-and-portfolio-management/`, plus
`data/parts/module-y3-investment-and-portfolio-management.lessons.js`,
`data/parts/module-y3-investment-and-portfolio-management.qbank.js` and
`data/parts/assessments-y3-investment-and-portfolio-management-extra.js`.

**What was checked, with counts.**

| Item | Count | Method |
|---|---|---|
| Executable code blocks | 24 executed (11 skipped as non-runnable) | `python3 tools/run_code_examples.py "content/year-3/investment-and-portfolio-management/*.html"` — 24/24 pass, every `expected-output` block matches |
| Numerical prose claims recomputed | ~230 | every table row, worked-example step, "Stop and practise" answer, "Common mistakes" figure and "Complete solutions" part, re-derived from scratch in `numpy`/`scipy` |
| Second-route cross-checks | 14 | GMV/tangency closed form vs `scipy.optimize` SLSQP; hyperbola `(Am²−2Bm+C)/D` vs `w'Σw`; exact bond repricing vs Taylor; parametric VaR/ES vs order statistics; two-asset algebraic tangency vs `Σ⁻¹e`; Ledoit–Wolf / ridge / constant-correlation horse race re-simulated end to end (2,000 draws, seed 2026) |
| Question-bank items (answer index + numerics) | 55 MCQ + 8 flashcards | all 55 correct-answer indices read against their choices; all 10 calculation items recomputed |
| In-lesson confidence checks | 25 (5 per lesson) | all answers and tolerances recomputed; all MC indices checked |
| Cumulative module test | 14 questions | all 12 numeric answers recomputed; both MC indices checked |
| Timed problem set 2 | 5 questions, 20 sub-parts | every mark-scheme value recomputed |
| Mark-tag arithmetic | 2 assessments | problem set: `[2,2,3,1] [1,3,2,2] [2,2,2,2] [2,3,2,1] [2,2,2,2]` = 5×8 = **40** ✓ matches `marks: 40`. Cumulative test: `[3×9, 2, 3×3, 2]` = **40** over 14 questions ✓ matches the stated allocation |
| KaTeX `<`-hazard scan | 9 files | raw `<` followed by a letter inside `\( \)` or `$$ $$`: **0 hits** — the platform-wide fix holds here |
| Registry integrity | 5 lesson entries | all `url` targets exist on disk; ids `l01`–`l05` unique |

**Financial conventions verified explicitly.** Discrete annual compounding throughout the
fixed-income material (stated on the page and used consistently); modified vs Macaulay duration
(`D* = D/(1+y)`, checked against a central difference at `h = 1e-6`); convexity as
`P''/P` with the `t(t+1)(1+y)^{-(t+2)}` form (checked against the second central difference);
excess vs total returns in every Sharpe/tangency/CAPM computation; sign convention for losses
in VaR/ES stated before use; `√h` time scaling justified by independence and cross-checked
against a direct ten-day simulation; annualisation by `×12` for means and `×√12` for
volatilities and Sharpe ratios; all probabilities in this module are under P (no risk-neutral
claims arise). No Monte Carlo variance-reduction or control-variate claim appears anywhere in
the module, so the `1/(1−ρ²)` vs `1/√(1−ρ²)` trap does not arise here.

**Result: 0 critical, 0 high, 3 medium, 8 low.** The mathematical substance of all five lessons
is sound. Every closed form (GMV, frontier hyperbola, two-fund separation, tangency, maximum
Sharpe, Ledoit–Wolf, Jagannathan–Ma, no-trade band, duration/convexity, normal and Student-*t*
VaR/ES, Kupiec, Brinson) was re-derived or re-solved numerically and agrees. Every correct-answer
index in all 94 multiple-choice/numeric assessment items points at the genuinely correct choice.
The findings below are wrong stated numbers and mislabelled distractors, not wrong methods.

---

### A6-INVEST-001

- **Severity:** medium
- **File:** `content/year-3/investment-and-portfolio-management/lesson-01-portfolio-mathematics-matrix-form.html`
- **Location:** line 458, `<h2>Common mistakes</h2>` → "Correlations, covariances and units confused", item (i)
- **Evidence:** "Feeding a correlation matrix into \\(\\mathbf{w}^\top\Sigma\mathbf{w}\\) without the conversion \\(\sigma_{ij}=\rho_{ij}\sigma_i\sigma_j\\) — the debugging task above, which produced a \"volatility\" of \\(83.8\%\\)."
- **Reproduction:**
  ```python
  import numpy as np
  C = np.array([[1.0,0.7,-0.2],[0.7,1.0,-0.1],[-0.2,-0.1,1.0]])
  w = np.array([0.5,0.3,0.2])
  print(w @ C @ w, np.sqrt(w @ C @ w))   # 0.538  0.7334848
  ```
- **Expected:** 73.35% — the value the debugging block on the same page prints
  (`'sigma_p'  0.733485`, line 434) and the value quoted in that task's own solution
  ("the reported volatility of \\(73.35\%\\) exceeds the weighted-average volatility of
  \\(15.2\%\\) by a factor of \\(4.83\\)", line 448).
- **Actual:** 83.8%.
- **Recommended minimal fix:** change `83.8\%` to `73.35\%` on line 458.
- **Confidence:** high

### A6-INVEST-002

- **Severity:** medium
- **File:** `data/parts/module-y3-investment-and-portfolio-management.qbank.js`
- **Location:** interpretation question 51 of 55 — "A risk report shows 12 VaR exceptions over 500 days for a 99% model…"
- **Evidence:** "The Kupiec proportion-of-failures statistic is 7.73 against a 5% critical value of 3.84."
- **Reproduction:**
  ```python
  import numpy as np
  def lr(n,x,p):
      return (-2*((n-x)*np.log(1-p)+x*np.log(p))
              +2*((n-x)*np.log(1-x/n)+x*np.log(x/n)))
  print(lr(500,12,0.01))   # 7.110709542123487
  ```
  Lesson 5 states the same statistic for the same data as **7.110710** with p-value 0.007662
  (`lesson-05-fixed-income-risk-var-attribution.html`, "Backtesting" paragraph). No variant of
  the test reproduces 7.73: `n=250` gives 19.02, `x=13` gives 8.97, `x=11` gives 5.42, and the
  binomial score statistic `(12−5)²/(500·0.01·0.99)` gives 9.90.
- **Expected:** 7.11 (or 7.110710).
- **Actual:** 7.73.
- **Recommended minimal fix:** change `7.73` to `7.11` in the question stem. The `answer: 1` index
  and the stated conclusion (reject on frequency grounds) are correct either way.
- **Confidence:** high

### A6-INVEST-003

- **Severity:** low
- **File:** `content/year-3/investment-and-portfolio-management/lesson-05-fixed-income-risk-var-attribution.html`
- **Location:** line 310 — "Fat tails and stress testing", the `t₄` comparison table, 99.9% row, column "\\(t_4\\) VaR (simulated)"
- **Evidence:** `<td>£357,826.05</td><td>£358,589.99</td>`
- **Reproduction:** the page's own Python lab (block 4, line 497, seed chain `default_rng(31415)`
  continued from block 3, 2,000,000 paths) prints
  `99.9%  normal VaR £218,004.88  t VaR £357,826.05 (simulated £357,858.71)`.
  The runner confirms that block's expected output matches, so £357,858.71 is the figure the
  page's code actually produces.
- **Expected:** £357,858.71
- **Actual:** £358,589.99 (£731 too high)
- **Recommended minimal fix:** replace `£358,589.99` with `£357,858.71` in the table cell.
  (The 95% and 99% simulated cells, and the three simulated ES cells, all match the lab exactly.)
- **Confidence:** high

### A6-INVEST-004

- **Severity:** low
- **File:** `data/parts/assessments-y3-investment-and-portfolio-management-extra.js`
- **Location:** `ps-y3-investment-and-portfolio-management-timed-2`, question 1(c)
- **Evidence:** "The solution of \\(\boldsymbol\Sigma\mathbf{x}=\mathbf{1}\\) is \\(\mathbf{x}=(0.00633246,\,0.00095574,\,0.00053860)\\)."
- **Reproduction:**
  ```python
  import numpy as np
  sd = np.array([12.,20.,30.]); C = np.array([[1,.3,.1],[.3,1,.5],[.1,.5,1.]])
  S  = np.outer(sd,sd)*C
  x  = np.linalg.solve(S, np.ones(3))
  print(x)                     # [0.00633170 0.00095588 0.00053922]
  print(S @ np.array([0.00633246,0.00095574,0.00053860]))
                               # [1.00007712 0.99981312 0.99943056]  <- not 1
  print(0.00633246/0.00782680) # 0.809074  (from the stated x)
  print(x[0]/x.sum())          # 0.808977  (the mark scheme's value)
  ```
- **Expected:** `x = (0.00633170, 0.00095588, 0.00053922)`, which is the vector the mark scheme's
  answer `w = (0.808977, 0.122129, 0.068894)` is derived from.
- **Actual:** the printed `x` is not the solution of `Σx = 1` (residuals up to 5.7×10⁻⁴), and a
  candidate who normalises it as instructed obtains `w₁ = 0.809074` against the mark scheme's
  `0.808977` — a mismatch at the 4th decimal, on a paper that instructs "work to six decimal
  places". The stated `1ᵀx = 0.00782680` happens to be correct because the component errors cancel.
- **Recommended minimal fix:** replace the three components with `0.00633170`, `0.00095588`,
  `0.00053922`. Everything downstream (weights, 4.710856%, 11.303370%, the equal-covariance
  127.766180 %²) is already correct and needs no change.
- **Confidence:** high

### A6-INVEST-005

- **Severity:** low
- **File:** `data/parts/assessments-y3-investment-and-portfolio-management-extra.js`
- **Location:** `ps-y3-investment-and-portfolio-management-timed-2`, question 2(b)
- **Evidence:** "The solution of \\(\boldsymbol\Sigma\mathbf{x}=\mathbf{e}\\) is \\(\mathbf{x}=(0.01829231,\,0.01460633)\\)."
- **Reproduction:**
  ```python
  import numpy as np
  S = np.array([[196.,77.],[77.,484.]]); e = np.array([5.,9.])
  print(np.linalg.solve(S,e))                       # [0.01941868 0.01550571]
  print(S @ np.array([0.01829231,0.01460633]))      # [4.70998 8.47797]  <- not (5,9)
  ```
- **Expected:** `x = (0.01941868, 0.01550571)`, with `1ᵀx = 0.03492438`.
- **Actual:** the stated vector is the true solution divided by 1.0615756, so `Σx` returns
  `(4.71, 8.48)` rather than `(5, 9)`. It is *proportional* to the truth, so the normalised
  tangency weights `(0.556021, 0.443979)` and everything after them are unaffected; but a
  candidate who verifies the given datum finds it inconsistent with the stated `Σ` and `e`.
- **Recommended minimal fix:** replace with `(0.01941868, 0.01550571)` and change the mark
  scheme's `\(\mathbf{1}^{\top}\mathbf{x}=0.03289864\)` to `0.03492438`. No other value in
  the question or mark scheme changes.
- **Confidence:** high

### A6-INVEST-006

- **Severity:** low
- **File:** `content/year-3/investment-and-portfolio-management/lesson-05-fixed-income-risk-var-attribution.html`
- **Location:** confidence check `y3-investment-and-portfolio-management-l05-check`, question 3, `explain` field
- **Evidence:** "Dropping the correlation term gives £171,690 and over-states the risk by 4.6%"
- **Reproduction:**
  ```python
  import numpy as np; from scipy import stats
  z = stats.norm.ppf(0.99)
  s_nc = np.sqrt(0.072**2 + 0.014**2)          # correlation term removed
  s    = np.sqrt(0.0049768)                    # true portfolio sigma
  print(s_nc*z*1e6, s*z*1e6, s_nc/s - 1)
  # 170634.09  164115.56  0.03972
  ```
- **Expected:** £170,634 and 3.97%.
- **Actual:** £171,690 and 4.6%. (The question's own answer, `164116`, and the rest of the
  explanation — σ = £70,546.44, VaR = £164,115.56, the Monte Carlo cross-check £164,075.84 —
  are all correct.)
- **Recommended minimal fix:** replace `£171,690` with `£170,634` and `4.6%` with `4.0%`.
- **Confidence:** high

### A6-INVEST-007

- **Severity:** low
- **File:** `content/year-3/investment-and-portfolio-management/lesson-01-portfolio-mathematics-matrix-form.html`
- **Location:** confidence check `y3-investment-and-portfolio-management-l01-check`, question 1, `explain` field
- **Evidence:** "answering \\(18.03\%\\) drops the factor of two on the cross term"
- **Reproduction:** σ_A = 30%, σ_B = 20%, ρ = 0.4, w = ½, so σ_AB = 0.024.
  ```python
  import numpy as np
  print(np.sqrt(0.0225+0.01))        # 0.180278  -> 18.03%  : cross term dropped ENTIRELY
  print(np.sqrt(0.0225+0.01+0.006))  # 0.196214  -> 19.62%  : factor of two dropped
  ```
- **Expected:** 18.03% is the answer obtained by omitting the covariance term altogether;
  halving it (dropping the factor of two) gives 19.62%.
- **Actual:** the two error modes are conflated. Note the same page's question 3 explanation
  distinguishes them correctly ("Omitting the doubling gives 0.014405; summing only the diagonal
  gives 0.012425"), so this is an isolated slip.
- **Recommended minimal fix:** change the clause to "answering \\(18.03\%\\) drops the cross term
  altogether", or change the number to `19.62\%`.
- **Confidence:** high

### A6-INVEST-008

- **Severity:** low
- **File:** `content/year-3/investment-and-portfolio-management/lesson-03-capm-factors-alpha-beta.html`
- **Location:** confidence check `y3-investment-and-portfolio-management-l03-check`, question 1, `explain` field
- **Evidence:** "Answering \\(3.85\\) applies beta to the whole market return rather than the premium; answering \\(-0.15\\) uses \\(\beta=1.0\\)."
- **Reproduction:** r_f = 3%, premium = 5.5%, β = 1.30, realised = 11%. Correct alpha = 11 − (3 + 1.30·5.5) = **0.85** ✓ (the stated answer is right).
  - forgetting r_f: 11 − 1.30(5.5) = 11 − 7.15 = **+3.85**
  - β × total market return 8.5% (the convention used by the cumulative test's Q6, which
    labels it correctly): 11 − 1.30(8.5) = 11 − 11.05 = **−0.05**
  - β = 1.0: 11 − (3 + 5.5) = **+2.50**
- **Expected:** 3.85 is the "forgot the risk-free rate" error; the "beta on the whole market
  return" error gives −0.05; β = 1.0 gives +2.50.
- **Actual:** 3.85 is attributed to the wrong error, and −0.15 corresponds to no computation I
  could reconstruct from these inputs (nearest is −0.05).
- **Recommended minimal fix:** rewrite as "Answering \\(3.85\\) forgets to add the risk-free rate;
  answering \\(-0.05\\) applies beta to the whole market return of \\(8.5\%\\) rather than to the
  premium; answering \\(2.50\\) uses \\(\beta=1.0\\)." The numeric answer 0.85 and tolerance are correct.
- **Confidence:** high

### A6-INVEST-009

- **Severity:** low
- **File:** `content/year-3/investment-and-portfolio-management/lesson-05-fixed-income-risk-var-attribution.html`
- **Location:** two places — line 194 ("Immunisation, and how it fails", Step 2) and line 676 (Complete solutions, Solution 3(d))
- **Evidence:**
  - line 194: "Investing \\(0.583333\times73.069021=£42.623929\\)m in the short zero … investing \\(0.416667\times73.069021=£30.445092\\)m in the long zero"
  - line 676: "assets \\(=21.682440(1.04)^{-5}+29.557969(1.04)^{-20}=17.821206+13.490050=£31.311256\\)m"
- **Reproduction:**
  ```python
  PVL = 100*1.04**-8                       # 73.06902050
  print(PVL*7/12, PVL*5/12)                # 42.62359529  30.44542521
  print(21.682440*1.04**-5, 29.557969*1.04**-20)   # 17.82138518  13.48987121
  ```
- **Expected:** £42.623595m / £30.445425m, and 17.821385 + 13.489871.
- **Actual:** £42.623929m / £30.445092m, and 17.821206 + 13.490050. In both cases the two
  components are displaced by an equal and opposite ≈3.3×10⁻⁴ / 1.8×10⁻⁴, so the totals
  (73.069021 and 31.311256) and every downstream number — face amounts £47.945748m and
  £54.830491m, all surpluses, the twist results — are correct and match the lab output. A student
  who reproduces the stated intermediate `42.623929/0.888996` gets a face of £47.946123m rather
  than the £47.945748m stated one clause later.
- **Recommended minimal fix:** replace the four intermediate figures as above.
- **Confidence:** high

### A6-INVEST-010

- **Severity:** medium
- **File:** `content/year-3/investment-and-portfolio-management/lesson-01-portfolio-mathematics-matrix-form.html`
- **Location:** line 130, "Deriving the two-asset variance formula, and reading the correlation term" — the marginal-inclusion paragraph immediately below the displayed derivative
- **Evidence:** the display on line 129 is
  \\(\frac{d\sigma_p^2}{dw}\big|_{w=0}=2(\sigma_{AB}-\sigma_B^2)\\) (so the base portfolio is **B**
  and the asset being added is **A**), and line 130 reads: "A small holding in \\(A\\) reduces
  portfolio risk precisely when \\(\sigma_{AB}<\sigma_B^2\\), that is when \\(\rho\sigma_A<\sigma_B\\).
  With \\(\sigma_A=16\%\\) and \\(\sigma_B=20\%\\) the threshold is \\(\rho<0.8\\): at any correlation
  below \\(0.8\\), a first slice of the *more* volatile-looking asset lowers total risk even though
  its own volatility is lower than \\(B\\)'s only by a margin the correlation can undo."
- **Reproduction:** the stated inequality is ρσ_A < σ_B, so the threshold is ρ < σ_B/σ_A.
  ```python
  print(0.20/0.16)   # 1.25  <- threshold implied by the page's own sigma_A=16%, sigma_B=20%
  print(0.16/0.20)   # 0.80  <- the printed threshold; this is sigma_A/sigma_B, i.e. the
                     #          condition for adding B to a portfolio of A
  ```
- **Expected:** with σ_A = 16% and σ_B = 20%, ρ < σ_B/σ_A = **1.25** — the condition holds for
  every admissible correlation, so a first slice of A *always* lowers the risk of a B-only
  portfolio. Equivalently, if the author wants the threshold 0.8 and the phrase "more
  volatile-looking", the roles must be σ_A = 20%, σ_B = 16%.
- **Actual:** the printed threshold ρ < 0.8 is σ_A/σ_B, the reciprocal of what the stated
  inequality gives; and the sentence simultaneously calls A "more volatile-looking" and concedes
  "its own volatility is lower than B's". This is the only place in the module where a stated
  numerical threshold does not follow from the stated inputs, and a learner asked to reproduce it
  will not get 0.8.
- **Recommended minimal fix:** swap the two volatilities in this paragraph only — "With
  \\(\sigma_A=20\%\\) and \\(\sigma_B=16\%\\) the threshold is \\(\rho<0.8\\)" — which leaves every
  printed number intact and makes both the threshold and the "more volatile" description true.
  (Alternatively keep 16/20 and change the threshold to 1.25, dropping the "more volatile" clause.)
  Nothing else on the page depends on this pair: the ρ-limits table and the perfect-hedge
  calculation use σ_A = 16%, σ_B = 20% and are correct as they stand.
- **Confidence:** high on the defect; medium on which of the two edits the author intends

### A6-INVEST-011

- **Severity:** low
- **File:** two files (grouped: same class of last-digit slip)
- **Location:**
  1. `content/.../lesson-01-portfolio-mathematics-matrix-form.html` — "Further worked example — should a new asset be added?", Step 4 table row `a = 0.20`, and the identical figure in Solution 5(c)
  2. `content/.../lesson-04-estimation-error-shrinkage-costs.html` — Solution 2(b)
- **Evidence:**
  1. "\\(0.20\\) | \\(0.011549\\) | \\(10.746\%\\)"
  2. "Edges: \\((1-0.816497)^{2}=0.033671\\) and \\((1+0.816497)^{2}=3.299599\\). Implied condition number \\(=3.299599/0.033671=97.996\\)"
- **Reproduction:**
  ```python
  import numpy as np
  v = 0.64*0.0144 + 0.04*0.0324 + 2*0.2*0.8*0.00324
  print(v, np.sqrt(v)*100)          # 0.0115488  10.746530 -> 10.747% to 3 d.p.
  q = 40/60; s = np.sqrt(q)
  print((1-s)**2, (1+s)**2, (1+s)**2/(1-s)**2)
  # 0.0336735  3.2996598  97.98979
  ```
- **Expected:** 10.747%; MP edges 0.033674 and 3.299660, condition number 97.990.
- **Actual:** 10.746% (truncated rather than rounded); 0.033671, 3.299599, 97.996.
- **Recommended minimal fix:** cosmetic; correct the four figures. Neither affects any
  conclusion, and both are internally self-consistent within their own passage.
- **Confidence:** high

---

## Checked but correct

Everything below was recomputed and **agrees exactly** (to every digit printed):

**Lesson 1 — portfolio mathematics (≈55 claims).** Two-asset variance derivation; the
diversification-subtraction and perfect-hedge identities; `w* = σ_B/(σ_A+σ_B) = 0.555556` and the
riskless return 8.888889%; the four-row ρ-limits table (17.600 / 16.238 / 12.496 / 1.600%) and the
residual |0.096−0.080| = 0.016; the three-asset Σ, μ_p = 7.600%, the full six-term variance table
totalling 0.016336, σ_p = 12.781%, the 15.2% bound and 2.419pp gap, the 41% covariance share and
the −0.000384 net gilt contribution; the defensive allocation (5.400%, 7.045%); the N-asset
decomposition table at N = 1…∞ including all "excess over floor" percentages (82.574 / 47.196 /
21.106 / 11.056 / 5.672 / 2.307 / 1.160%), the 23-name-within-5% and 117-name-within-1%
thresholds, the 63%/6.3% split and the crisis floor 16.733%; the transitivity bound
[−1.00, −0.62] and eigenvalues (−0.8, 1.9, 1.9) with w'Σw = −0.027280; the infrastructure example
(β = 0.225, a* = 0.276786, 10.635%, −11.37%); the fund-vs-benchmark example (Cov = 0.011180,
ρ = 0.861887, β = 1.085437, Σa = (0.019136, 0.022960, −0.000600), betas summing to 1.000000,
contributions 58.57/42.16/−0.73%); the parameter counts 6/1,275/5,050/125,250 and 406-vs-5,050;
the dropped-factor-of-two figures (0.013240, 11.507%, −9.97%); all six practice-question solutions.

**Lesson 2 — frontier and tangency (≈60 claims).** The Gaussian elimination on
`M = 10⁴Σ` producing y = (1/720, 1/1350, 2/225); w_GMV = (15/119, 8/119, 96/119) = (0.126050,
0.067227, 0.806723); A = 110.185185, B = 5.324074, C = 0.337368, D = 8.827160 and both identity
checks; λ and γ at m = 0.07 and m = 0.06 with the resulting weights; the seven-row frontier table
including σ(m) at every target and the exact per-percentage-point weight slopes 0.111888 /
0.146853 / −0.258741; the two-fund-separation check θ = 0.520161; the tangency portfolio
(0.413311, 0.444256, 0.142433), μ_tan = 7.399322%, σ_tan = 13.154263%, SR = 0.410462 confirmed
three ways including √(C−2r_fB+r_f²A); the CAL placement a = 0.555625 and 2.236pp saving; the
six-asset universe — smallest eigenvalue 0.00012511, unconstrained weights, 345.32% gross,
long-only (0, 0.352485, 0, 0, 0, 0.647515) confirmed by exhaustive search over all 63 subsets,
the 35%-cap solution, all four Sharpe ratios (0.4490 / 0.4005 / 0.3923 / 0.3195), the 10.78%
price of investability, the truncate-and-rescale counterexample (0.400300 vs 0.400543), the five
KKT alphas (−0.0057, 0, −0.0077, −0.0123, −0.0016, 0), and the 27.5pp / 6×10⁻⁸ instability
contrast; the broken-tangency debugging task (0.397508, shortfall 0.012954, gilts 14.24 → 41.74%);
all six practice solutions including the eigenvalues (−0.408663, 1.5, 1.908663) and the
KKT alpha −0.023333.

**Lesson 3 — CAPM, factors, alpha/beta (≈50 claims).** The ten-month regression by hand and by
matrix algebra: S_xx = 60, S_xy = 78, S_yy = 175.40, β̂ = 1.3, α̂ = 0.4, residuals summing to
zero, SSR = 74, s = 3.041381, SE(β̂) = 0.392641, SE(α̂) = 1.038829, R² = 0.578107, t-critical
2.306004, CI [0.394569, 2.205431] of width 1.81, both t-tests and both p-values; the SE(β̂)
precision table at T = 24…600 (using z = 1.96 for the half-widths, consistently); the
rolling-beta simulation (205 windows, 44.4% outside [0.8, 1.2], predicted sd 0.2222); the SDF
worked example (m_good = 0.870717, m_bad = 1.020200, R_f = 1.057688, p = 0.956015,
premium 0.014471 by both routes, E[mR] = 1, the HJ bound binding at 0.079053) and its
unequal-probability practice version (0.085582 both sides); the equity-premium arithmetic
γ = 150, γ = 30 at ρ = 1, and 0.4% at γ = 10; the four-factor simulation table, the
omitted-variable decomposition (0.000820 + 0.001940 + 0.001978 = 0.004738 against 0.005244) and
the bootstrap-vs-analytic standard errors; the GRS worked example (scale 23.033557, ratio term
0.122845, statistic 2.829553, F crit 1.525380, p = 7.55×10⁻⁶, √0.16 → √0.3025); the earnings-surprise
event study (CAR = 0.055750, t = 2.682273, p = 0.007313, day-0 t = 4.242) and its practice version
(t = 1.541525, day-0 t = 2.155, n = 2 suffices at t = 2.180046); the double-subtraction debugging
task (β̂r_f = 0.001685 exactly); all six practice solutions including 1 − 0.95²⁵ = 0.7226.

**Lesson 4 — estimation error, shrinkage, costs (≈55 claims).** κ(Σ) = 21.0641 and eigenvalues
(883.6799, 54.3682, 41.9519); w* = (−0.0219, 0.3847, 0.6372), SR = 0.356563; all six rows of the
perturbation table (+42.51, +35.03, +32.34, −52.45, −36.88, −30.74 pp) and the 95-point range;
the flat-objective loss 0.356563 → 0.350448 (1.71%); λ_min amplification 326.6667/41.9519 = 7.79;
the analytic derivative ∂w₁/∂μ₁ = 93.9172 and its 46.96-vs-42.51 over-prediction; the SE(mean)
table and T ≥ 42.7 years; √(2/(T−1)) at 60/120/240/600 observations; the Marchenko–Pastur table
including all six intervals; the Ledoit–Wolf eigenvalue identity and the two-asset shrinkage
practice (780/20 = 39 → 666/134 = 4.970149, factor 7.85, near-hedge 20 → 134); **the entire
30-asset horse race re-simulated from scratch** — oracle 0.4889, 1/N 0.3120, true κ = 67.78,
true annual vols 17.30–33.54%, all seven construction scores, the 0.1025 average intensity, the
365.41 average sample condition number, the Chopra–Ziemba decomposition at 60/120/240/600 months,
the 24% sign-inversion diagnostic (0.41% vs 0.59%), and every row of the minimum-variance family
table (0.2279/15.182%/3.74, 0.2827/12.784%/2.60, 0.2991/12.736%/2.37, 0.3233/12.815%/1.43,
0.3193/10.757%/2.38, 0.3120/15.771%/1.00) plus the 21.5% chance of beating 1/N; the 60/40 drift
(8.97% turnover, 1.79 bp); **the full net-of-cost frontier table** and the break-even
c* = 13.876 bp, the fine-grid net optimum (0.3304, 0.3363, 0.3333) at 0.589% turnover scoring
0.351162 against 0.351284 for doing nothing; the 40-year backtest table and the 21.77%-vs-10.71%
realised-volatility diagnostic; the leakage debugging task (0.7553 > 0.4889 oracle); the
covariance-perturbation example (348.510638 → 352.271731, 6.33pp, 0.54%); the no-trade band
(1.78 / 0.83 / 3.13 pp, trade to 61.78, turnover 8.97 → 5.42%); all seven practice solutions.

**Lesson 5 — fixed income, VaR, ES, performance (≈60 claims).** The ten-year bond: P = 108.110896,
D = 8.190899, D* = 7.875864, C = 77.482001, both numerical-derivative checks, all seven rows of the
exact-vs-approximate table with every error to 6 d.p., the cube-law ratios, the par check at
+100 bp, the 3.11pp convexity asymmetry and the £143.10m/£157.52m/£142.02m money figures; the
five-year practice bond (104.329477, 4.477751, 4.264525, 23.444091, improvement factor 30.5); the
immunisation example (PV 73.069021, w = 7/12, faces 47.945748/54.830491, convexities
11.094675/221.893491/98.927515 vs 66.568047, all five parallel-shift surpluses, the second-order
prediction 0.4729 vs 0.3938, and both twist results −1.108851/+1.479353); the VaR portfolio
(σ = £70,546.44, the £15,454 diversification, all three parametric rows, all three ES multipliers,
the historical/Monte Carlo reconciliation and **both order-statistic standard errors** £8,328 and
£4,714 against discrepancies of £3,184 and £3,234, the −2.8%/+1.9% figures, and the √10 scaling
£518,978.96 vs £519,172.33); the ES derivation and the 1.2540/1.1457/1.0896 ratio; the
subadditivity violation (VaR 98 vs −4, ES 79.60/159.20 vs 101.264, 63.6%) and its 3%-default
practice version (194 vs −6, 118.80/237.60 vs 197.708, 83.2%); all six closed-form `t₄` VaR/ES
figures and all ratios; the Kupiec battery (7.110710, 3.913620, 1.538277, the exact binomial
0.005208, and the Basel green/red probabilities 0.892188 / 0.000250); the twelve-month track
record (0.958333%, 2.372363%, SR 0.319653/1.107311, benchmark 0.883749, σ_D = 1.333542%,
Sortino 0.568661/1.969900 and the 78% gap, IR 0.468318/1.622302, n ≥ 17.5, compounded
11.783438%/8.703171%, drawdown −3.200000%); the Brinson attribution and its exact reconciliation;
the ×10-instead-of-√10 debugging task (£1,122,176.61 over-statement, ratio 3.163); all eight
practice solutions.

**Assessments.** All 55 qbank correct-answer indices verified against their choices (Q38–Q47 also
recomputed: 17.78%, 0.786, 0.742, 6.28, −12.56%, £118,429, £148,515, 11.25 bp, 2.85, 14.82%);
all 8 flashcards including the MP condition number 482 at q = 0.833; all 25 in-lesson
confidence-check answers and MC indices; all 14 cumulative-test answers (13.9194, 1.235, 0.8049,
0.5709, 12.918, 7.5, 3.4, 2.5455, 5.6804, MC index 1, 7.0, −11.1424, £239,869, MC index 1) —
including independent repricing of the six-year 7%/6% bond used in Q12 (P = 104.917324,
D* = 4.834112, C = 30.173663, exact 93.169619) and the twelve active returns in Q14
(TE = 0.372847%, IR 0.648165 → 2.245310); all 20 sub-parts of the timed problem set
(Σ in %², 5.9%/172.8/13.145341%, the equal-covariance 127.766180 %², σ₁₂ = 77, tangency
0.556021/0.443979 with SR 0.486461, k = 1.328233 and CML 10.756306%, 4.95%/2.25%/t = 2.5/4.917
years, 1 − 0.95²⁰ = 0.641514 and Bonferroni crit 3.023341, eigenvalues 276/12 and κ = 23, the
−0.545455 → 0.000000 swing and 0.070711 SE fraction, shrunk 229.8/58.2 and κ = 3.948454,
c* = 12 bp, P = 96.702057 / D = 6.982167 / D* = 6.681499 / C = 54.868127, the +200 bp repricing
84.778123 with both errors, σ = £127,500 with VaR/ES/10-day figures, and the 3.5%-default
subadditivity numbers 148.5 / 151.5 / 104.55 / 152.211750); and both mark-tag totals.

## Not checked / out of scope

- `data/parts/module-y3-investment-and-portfolio-management.js` (the base part: the hub
  confidence check `y3-investment-and-portfolio-management-quiz` and its 5 questions) — not in the
  file list I was given. Someone should sweep it; it is small.
- `ps-y3-investment-and-portfolio-management` in `assessments-ps-year3-b.js` — the module's
  *first* timed set. Explicitly outside my file list, and I did not verify the extra file's claim
  that it shares no question with it.
- Cross-module hyperlink targets inside lesson prose (e.g. links to Year 1/Year 2 and other Year 3
  lessons). Only the five `url` fields in `.lessons.js` were resolved against the filesystem.
- Non-numerical empirical/finance-literature assertions (the size/value/momentum stylised facts,
  the FRTB and Basel traffic-light description, Roll's critique, Grossman–Stiglitz,
  Jagannathan–Ma, DeMiguel–Garlappi–Uppal, Chopra–Ziemba attributions). I read them for internal
  consistency and found none contradicting the module's own arithmetic, but I did not source them
  against the primary literature.
- Runtime/timing statements ("runs in under one second", "about half a second") and the stated
  library versions (numpy 2.5.0, scipy 1.18.0) — machine-dependent; the runner's own policy is to
  ignore timings.
- Rendering: I verified there are no raw `<letter` KaTeX hazards but did not open the pages in a
  browser, so I cannot speak to layout, table overflow or MathJax/KaTeX rendering of the long
  `\begin{pmatrix}` blocks.
