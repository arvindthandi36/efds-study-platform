# A6 independent verification — Financial Engineering and Stochastic Calculus

**Verifier scope (one module).** Five lesson pages plus three data files:

- `content/year-3/financial-engineering-and-stochastic-calculus/lesson-01-no-arbitrage-replication-binomial.html`
- `content/year-3/financial-engineering-and-stochastic-calculus/lesson-02-conditional-expectation-martingales.html`
- `content/year-3/financial-engineering-and-stochastic-calculus/lesson-03-brownian-motion-quadratic-variation.html`
- `content/year-3/financial-engineering-and-stochastic-calculus/lesson-04-ito-lemma-black-scholes-pde.html`
- `content/year-3/financial-engineering-and-stochastic-calculus/lesson-05-risk-neutral-valuation-monte-carlo.html`
- `data/parts/module-y3-financial-engineering-and-stochastic-calculus.lessons.js`
- `data/parts/module-y3-financial-engineering-and-stochastic-calculus.qbank.js`
- `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js`

All five lesson pages were read end to end. Every numerical claim on them was recomputed
with `python3` (numpy / scipy.stats.norm), never accepted on inspection.

## What was checked, with counts

| Check | Count | Result |
|---|---|---|
| Code blocks executed against their stated expected output (`tools/run_code_examples.py`, read-only) | 24 executed, 24 passed, 0 failed, 10 skipped as non-runnable | pass |
| Deliberately broken "debugging task" blocks (skipped by the tool) reproduced by hand with the page's own seeds | 5 of 5 (L1 B5, L2 B5, L3 B7, L4 broken block, L5 broken block) | all reproduce to the printed digit |
| Binomial trees rebuilt node by node (prices, values, Δ, B, decisions) | 11 distinct trees | all agree |
| `d < R < u` and `q ∈ (0,1)` verified at every tree in scope | 11 of 11 | all hold |
| Replication ↔ risk-neutral ↔ SDF/state-price three- and four-way price agreement | L1 central example (3 routes), L1 checkpoints, L5 central example (4 routes) | agree to machine precision |
| Multi-period backward induction and closed-form binomial cross-check | L2 3-step and 2-step call, L2 solution 1, PS2 Q1, module test Q4 | agree |
| American / Snell envelope rebuilt at every node incl. exercise decisions and early-exercise premium | L2 3-step (6 nodes) and 2-step (3 nodes) | agree |
| Tower-property and conditional-expectation numerics | L2 checkpoint 1, solutions 2 and 6, PS2 Q2(a) | see A6-FINANC-001 |
| Discounted-price martingale claims under Q (and failure under P) | L2 claims 1–2 + block 3, L5 blocks 1–2 | agree |
| Quadratic-variation / first-variation theory and simulation tables | L3 parts 1–4, blocks 3–4, solutions 3–4, PS2 Q2(b) | agree |
| Ito's lemma applications (ln S, S², S³, 1/S, W²−t, W³−3tW, exponential martingale, OU) | 8 | agree, incl. the −σ²/2 log drift |
| Black–Scholes PDE derivation, four-term residual, and finite-difference convergence | L4 (2 points + 4 extra), L4 checkpoint, PS2 Q4(c), module test Q10 | residuals reproduce to ~1e-16 |
| Dividend-yield extension (r−q in the first-order term only) and its residual | L4, PS2 Q4(d), qbank | agree (8.652529 vs 10.450584; 19.290324 vs 20.981064) |
| Girsanov / change-of-measure reweighting demonstration | L5 blocks 1–2, checkpoint, solution 2 | agree; σ invariance confirmed |
| Monte Carlo standard errors, 95% intervals, required sample sizes | 12 separate computations | agree |
| Variance-reduction factors: control variate 1/(1−ρ²), antithetic 1/(1+ρ), work-adjusted | L5 table + blocks 3 and 6, L5 checkpoint, solutions 3 and 5, qbank ×2, PS2 Q5(c), module test Q13 | agree; variance-vs-standard-error distinction stated correctly everywhere except A6-FINANC-004 |
| Euler–Maruyama vs exact-GBM discretisation bias (bias/h, paired standard errors, positivity failure) | L5 blocks 4–5 (9+4 rows), PS2 Q5(d), module test Q14 | agree |
| Quiz correct-answer indices | 25 lesson-quiz questions + 61 qbank questions + 14 module-test questions = 100 | all point at the genuinely correct choice |
| Numeric-answer quiz values recomputed | 13 lesson quiz + 10 qbank calculation + 9 module test | all correct |
| Mark tags summed against stated totals | PS2: 8+8+8+8+8 = 40 ✓ (sub-parts 2+2+2+2, 2+3+2+1, 3+2+2+1, 3+2+2+1, 2+2+2+2 all = 8); module test: 12×3 + 2×2 = 40 over 14 questions ✓ | consistent |
| KaTeX hazard scan: raw `<` followed by a letter inside `\( \)` or `$$ $$` | 0 found across all 8 files | clean |
| Relative `href` targets resolve on disk | 0 broken of all links in the five lesson pages | clean |
| Financial conventions audited explicitly | gross `R = 1+r` (L1–L2) vs continuous `r` (L3–L5) kept separate; continuous dividend yield q vs discrete dividend; per-unit Greeks (Γ per unit S, Θ per year) used consistently; short-position and theta signs; annualisation by √252 not 252; P vs Q labelled on every probability | no defect found |

Four defects follow. None is critical or high.

---

### A6-FINANC-001
- **Severity:** medium
- **File:** `content/year-3/financial-engineering-and-stochastic-calculus/lesson-02-conditional-expectation-martingales.html`
- **Location:** "Complete solutions" → Solution 6, part *(c)* (the best-mean-squared-predictor numerical check), lines ~534–538
- **Evidence:** as written —

  > \(c=115\): \(0.36(152.0875-115)^2+0.48(119.025-115)^2+0.16(93.15-115)^2=0.36\times1375.4832+0.48\times16.2006+0.16\times477.4225=495.173953+7.776300+76.387600=579.337656\).
  >
  > \(c=120\): \(0.36\times1030.5306+0.48\times0.9506+0.16\times718.2225=370.991025+0.456300+114.915600=486.462656\).
  >
  > \(c=\hat X=126.787500\): \(0.36\times640.0490+0.48\times60.2129+0.16\times1128.1626=230.417640+28.902180+180.506025=440.392500\).

- **Reproduction:**
  ```python
  vals=[152.0875,119.025,93.15]; pr=[0.36,0.48,0.16]
  for c in (115,120,126.7875):
      terms=[(v-c)**2 for v in vals]
      prods=[p*t for p,t in zip(pr,terms)]
      print(c,[round(t,6) for t in terms],[round(x,6) for x in prods],
            round(sum(prods),6), round(sum(prods),6))
  # 115     [1375.482656, 16.200625, 477.4225]     [495.173756, 7.7763, 76.3876]        579.337656
  # 120     [1029.607656,  0.950625, 720.9225]     [370.658756, 0.4563, 115.3476]       486.462656
  # 126.7875[ 640.09,     60.256406, 1131.481406]  [230.4324, 28.923075, 181.037025]    440.3925
  ```
- **Expected:** for `c=120` the squared deviations are `1029.607656`, `0.950625`, `720.9225` with products `370.658756`, `0.456300`, `115.347600`; for `c=126.7875` they are `640.090000`, `60.256406`, `1131.481406` with products `230.432400`, `28.923075`, `181.037025`.
- **Actual:** the page prints `1030.5306` and `718.2225` (products `370.991025`, `114.915600`) for `c=120`, and `640.0490`, `60.2129`, `1128.1626` (products `230.417640`, `28.902180`, `180.506025`) for `c=126.7875`. The `c=115` line is also out in the fourth decimal (`1375.4832` for `1375.482656`, product `495.173953` for `495.173756`).
  The three **stated totals** (`579.337656`, `486.462656`, `440.392500`) are all correct — they equal `Var + (mean−c)²` exactly — but the printed components do **not** sum to them: the page's own `c=120` terms sum to `486.362925` (stated `486.462656`) and its `c=126.7875` terms sum to `439.825845` (stated `440.392500`, a gap of `0.567`). A learner reproducing the arithmetic, especially at `c=\hat X` where the total is claimed to *be* the conditional variance, gets visibly inconsistent numbers.
- **Recommended minimal fix:** replace the six squared deviations and six products with the recomputed values above; the totals, the ordering claim, and the follow-up values for `c=125` (`443.587656`) and `c=110` (`722.212656`) are already correct and need no change.
- **Confidence:** high

---

### A6-FINANC-002
- **Severity:** low
- **File:** `content/year-3/financial-engineering-and-stochastic-calculus/lesson-02-conditional-expectation-martingales.html`
- **Location:** "Debugging task — a pricer that mixes present values with intrinsic values" → `<details class="solution">`, paragraph "What the bug does, mechanically", line ~413
- **Evidence:**

  > It has invented \(0.931949\) at that node, and \(\mathbb{Q}\)-weighting it back two steps — the node is reached with probability \((1-q)^{2}=0.2704\) — contributes \(0.2704\times0.931949=0.252039\), which is the whole of the reported overpricing of \(9.388250-9.136251=0.251999\) up to the rounding of the printed figures.

- **Reproduction:**
  ```python
  print(24 - 24/1.02**2)          # 0.9319492502883513   (the invented amount, as stated)
  print(0.2704*0.9319492502883513) # 0.2519990532779742
  # broken block rerun end-to-end (page's own code) gives 9.388249840559057
  print(9.388249840559057 - 9.136251)  # 0.2519988405590574
  ```
- **Expected:** `0.2704 × 0.931949 = 0.251999`, which matches the overpricing `0.251999` *exactly*, not merely "up to rounding".
- **Actual:** the page states the product as `0.252039`, which is wrong by `4.0e-5` and manufactures an apparent (nonexistent) discrepancy against the `0.251999` it is being compared with.
- **Recommended minimal fix:** change `0.252039` to `0.251999`; optionally soften "up to the rounding of the printed figures" since the agreement is then exact to six decimals.
- **Confidence:** high

---

### A6-FINANC-003
- **Severity:** low
- **File:** `content/year-3/financial-engineering-and-stochastic-calculus/lesson-01-no-arbitrage-replication-binomial.html`
- **Location:** "Confidence check" quiz `y3-financial-engineering-and-stochastic-calculus-l01-check`, question 5 (numeric, levered equity, answer `19.85`) — the `explain` field
- **Evidence:**

  > Answering 10 forgets to discount and ignores the risk-neutral weighting; answering 30 prices \(V_0 - F/R\), which is a forward rather than an option and ignores limited liability.

- **Reproduction:**
  ```python
  V0, F, R = 120.0, 110.0, 1.03
  print(V0 - F/R)            # 13.203883495145632
  # equivalently E^Q[V1 - F]/R with q = 0.511111:
  q=(1.03-0.80)/(1.25-0.80)
  print((q*40 + (1-q)*(96-110))/1.03)   # 13.203883495145634
  ```
- **Expected:** the forward-style valuation `V_0 − F/R` equals **13.203883**, so the distractor commentary should either quote 13.20 or drop the identification. (The other distractor is fine: "answering 10" is `V_0 − F = 120 − 110 = 10`, exactly the undiscounted, unweighted figure described.)
- **Actual:** the explanation asserts that 30 is `V_0 − F/R`. It is not; 30 is the *physical* expected equity payoff `0.75 × 40`, a different error entirely. The correct answer index and value (`19.85`) are unaffected.
- **Recommended minimal fix:** replace "answering 30 prices \(V_0 - F/R\)" with "answering 13.20 prices \(V_0 - F/R\)", or relabel 30 as the undiscounted physical expected payoff \(\pi(V_1^u-F)\).
- **Confidence:** high

---

### A6-FINANC-004
- **Severity:** low
- **File:** `data/parts/module-y3-financial-engineering-and-stochastic-calculus.qbank.js`
- **Location:** Conceptual block, question "For which payoff would antithetic variates be expected to FAIL to reduce variance?" (line ~313), `explain` field, final sentence
- **Evidence:**

  > A linear payoff has \(\rho = -1\) and the technique removes the variance entirely.

  The choice this sentence refers to is *"A forward contract, whose payoff is linear in \(S_T\)"*.
- **Reproduction:**
  ```python
  import numpy as np; from math import sqrt, exp
  rng=np.random.default_rng(1); S0,r,sig,T,K=100.,0.04,0.30,0.75,100.
  Z=rng.standard_normal(4_000_000); b=sig*sqrt(T)
  a=S0*np.exp((r-0.5*sig**2)*T+b*Z)-K
  c=S0*np.exp((r-0.5*sig**2)*T-b*Z)-K
  print(np.corrcoef(a,c)[0,1], -exp(-b*b))     # -0.934588  vs analytic -0.934728
  pair=0.5*(a+c)
  print(a.var(ddof=1)/2/pair.var(ddof=1), 1/(1-exp(-b*b)))  # 15.289 vs 15.320
  ```
  Analytically, for a payoff affine in \(S_T\) under GBM the within-pair correlation is
  \(\rho=-e^{-\sigma^{2}T}\), giving efficiency \(1/(1+\rho)=1/(1-e^{-\sigma^{2}T})\), finite.
- **Expected:** \(\rho=-1\) and complete variance removal hold for a payoff **linear in the driving shock \(Z\)**, not for one linear in \(S_T\) (which is log-linear in \(Z\)). A forward under GBM gives \(\rho\approx-0.935\) here and a large but finite efficiency of about 15×.
- **Actual:** the explanation attributes \(\rho=-1\) and exact variance elimination to a forward contract. Note that the module's own derivation question (same file, line ~447) states the correct version — "which is what happens for a payoff linear in the shock" — so the two are internally inconsistent. The correct-answer index (0, the straddle) is unaffected.
- **Recommended minimal fix:** change the sentence to "A payoff linear in the driving shock has \(\rho=-1\) and the technique removes the variance entirely; a forward, being linear in \(S_T\) rather than in \(Z\), has \(\rho=-e^{-\sigma^{2}T}\) and a large but finite gain."
- **Confidence:** high

---

### A6-FINANC-005
- **Severity:** low
- **File:** `content/year-3/financial-engineering-and-stochastic-calculus/lesson-01-no-arbitrage-replication-binomial.html`
- **Location:** "Debugging task — a pricer that believes in probabilities", BLOCK 5 `<pre class="expected-output">` (lines ~350–354)
- **Evidence:** the code block ends with

  ```python
  print(f"  physical expected stock return = {(0.6*Su + 0.4*Sd)/S0 - 1:+.4%}, risk-free = {R - 1:+.4%}")
  ```

  but the expected-output block stops after the `P(up) = 0.80` row.
- **Reproduction:**
  ```python
  Su, Sd, S0, R = 100.0, 64.0, 80.0, 1.04
  print(f"  physical expected stock return = {(0.6*Su+0.4*Sd)/S0-1:+.4%}, risk-free = {R-1:+.4%}")
  # physical expected stock return = +7.0000%, risk-free = +4.0000%
  ```
- **Expected:** the expected-output block should carry the line
  `  physical expected stock return = +7.0000%, risk-free = +4.0000%`, since the page states
  "Every output shown is the actual printed output of the block above it".
- **Actual:** the final printed line is absent. The four displayed rows are all correct
  (4.615385 / 7.692308 / 9.230769 / 12.307692 with gaps 3.589744 / 0.512821 / 1.025641 / 4.102564,
  reproduced exactly). Every other expected-output block on the five pages is complete.
- **Recommended minimal fix:** append the missing line to the `expected-output` block.
- **Confidence:** high

---

## Checked but correct

Everything below was recomputed and matched. Listed so that a later pass need not repeat it.

**Lesson 1 (no-arbitrage, replication, one-period binomial).**
Central example \(S_0=80,u=1.25,d=0.80,R=1.04,K=84\): Δ = 0.444444, B = −27.350427, \(V_0=8.205128\) by
replication, by \(q=0.533333\), and by \(m=(0.854701,1.121795)\) with \(\mathbb E[m]=0.961538=1/R\) — three
routes, zero disagreement; \(\mathbb E[mS_1]=80.000000\); the π = 0.30 and π = 0.90 re-runs (m = (1.709402,
0.641026) and (0.569801, 4.487179)) both return 8.205128; elasticity 4.333333 and the 17% / 7% / 4%
expected-return decomposition (13 pp = 4.333333 × 3 pp). Put 8.974359 and parity −0.769231 = 80 − 84/1.04.
Digital 5.128205 = 10 ψ_u; Arrow prices 0.512821 and 0.448718 summing to 1/R. Two-risky-asset extraction
ψ = (0.45, 0.50), R = 1.052632, q = 0.473684, claim (12,3) at 6.90 with weights (+1.25, −0.25). Levered firm
\(V_0=120,F=110,R=1.03\): q = 0.511111, E₀ = 19.848975, D₀ = 100.151025, sum exactly 120, promised yield
9.834%, spread 683 bp, physical expected payoff 106.50 and its 103.398 PV, risk premium 3.247, recovery
87.27% / LGD 12.73%, physical 25% vs risk-neutral 48.9% default, asset 13.75% = 0.165408 × 51.14% +
0.834592 × 6.34% (WACC identity exact). Checkpoint F = 130: 9.924488 + 110.075512 = 120, yield 18.101%,
recovery 73.85%. Solutions 1–6 including the arbitrage cash-flow table (+0.396226), the bid–ask sizing
(0.555556 × 0.72 = 0.400) and the break-even borrowing return \(R_b=1.075949\) (159 bp). Blocks 1–4 outputs.
Quiz Q1 0.4444, Q2 0.5333 (with the r-for-R slip giving −1.688889), Q3 idx 2, Q4 idx 1 (q = 1.2, 1−q = −0.2),
Q5 19.85.

**Lesson 2 (conditional expectation, martingales, trees).**
Three-step tree \(S_0=100,u=1.15,d=0.90,R=1.02,q=0.48\): all 10 stock nodes, all 10 call values
(11.871850 / 20.663437 / 4.213149 / 34.210784 / 8.952941 / 0 / 52.0875 / 19.025 / 0 / 0), all six (Δ, B) pairs
in the hedge table, the closed-form binomial sum 11.871850, the self-financing roll-forward on the up-down-up
path, and the risk-premium reading (stock 1.05, call 1.186279, elasticity 5.542620, 2% + 5.542620 × 3% =
18.63%). Tower-property checkpoint 134.895 / 105.570 / 119.646 = 1.0404 × 115. Physical failures
\(\mathbb E^{\mathbb P}[S_3]\) = 106.1208 / 115.7625 / 128.613867 with discounted 100 / 109.085589 / 121.195720.
American put K = 105: every Snell node (0, 6.041176, 24.000000, 3.079815, 15.078201, 9.136251), the single
exercise node with margin 2.058824, the near-tie 0.078201, European 8.601162, premium 0.535088 (5.9%).
Two-step checkpoints: call 8.821223, American put 8.006920, European 6.957324, premium 1.049596 (13.1%).
Solutions 1–5 (incl. \(K(1-R^{-3})=5.768\)) and solution 6(a)–(b). Blocks 1–4 outputs. Quiz Q1 idx 2 (down-node
93.636), Q2 8.8212, Q3 idx 3, Q4 21.9412 (reversed children 21.147059), Q5 idx 1.

**Lesson 3 (Brownian motion, quadratic variation).**
Checkpoint probabilities 0.239750 / 0.577350 / 0.638163 / 0.045500. Hand path Q₄ = 0.54 (0.65 sd below 1,
sd = 0.707107), V₄ = 1.4 vs \(\mathbb E[V_4]=1.595770\). Refinement tables (Q_n means/sds against \(T\sqrt{2/n}\);
\(V_n\) against \(\sqrt{2nT/\pi}\); sin(2πt) quadratic variation falling as 1/n with total variation 4).
Second checkpoint Q₈ = 1.11, sd 1, V₈ = 2.7 vs 3.191538, \(W_2=0.3\). GBM closed forms 117.351087 / 110.241144 /
42.820840 / 0.502471 / 0.391362 and the 0.87-standard-error agreement. Realised-variance block and the
8.9%-of-variance ↔ 4.5%-of-volatility conversion. Blocks 1–7 outputs incl. the broken simulator.
Solutions 1–6 (Chebyshev 0.02 at n = 10⁶, true tail ≈ 1e-12; \(f=3t+2\) QV 0.225 attaining the bound;
lognormal 67.492940 / 58.969656 / 37.576324 / 0.486704 / 0.375400; 17.0% ± 0.8 pp; 10-day factor
3.162278 not 10). The 5-sigma "once in 7,000 years" figure (5.733e-7 → 6,922 years). Quiz Q1 0.1587,
Q2 0.54, Q3 idx 1, Q4 19.05, Q5 idx 2.

**Lesson 4 (Ito, Black–Scholes PDE).**
Central example table (0.055 / 0.110 / 0.424264 / 55.813904 / 61.070138 / 27.120736) and the 9.4174%
mean–median gap; \(\sigma=\sqrt{2\mu}=0.447214\). \(d(S^2)\) with \(\mathbb E[S_T^2]=4465.096077\) and
Var = 735.534333 by two routes. \(d(1/S)\) with \(\mathbb E[1/S_T]=0.019604\) by two routes. OU with
θ = 2: mean 0.054060, sd 0.014862, stationary 0.015 (99.08%), half-life 0.3466. Checkpoint
95.777389 / 121.756924 / 0.602494 / \(e^{0.24}=1.271249\). PDE verification at \(S=95,t=0.4\): price
4.9621415613, Δ = 0.47608261, Γ = 0.02705823, Θ = −6.89729629, four terms summing to ~1e-16, and the
finite-difference residual ladder incl. the cancellation blow-up at h = 0.001. Greeks checkpoint at
\(S=110,t=0.25\): 3.520725 + 4.418018 − 7.141392 → V = 15.94702 vs 15.947067. Dividend extension
\(d_1=0.2,d_2=0\), 8.652529 vs 10.450584, drop 1.798055, modified residual ~1e-16. Delta-hedge P&L table
and the \(1/\sqrt n\) checks (0.4579 vs 0.4543; 0.3205 vs 0.3162). Broken block ratio 1.093960 vs
\(e^{0.09}=1.094174\). Solutions 1–6 (incl. Var = 9133.148163 two ways; the risk-report inconsistency of
1.93 with Θ = −7.129665 / Γ = 0.006526). Quiz Q1 0.0412, Q2 idx 0, Q3 15.95, Q4 idx 2, Q5 idx 0.

**Lesson 5 (risk-neutral valuation, Girsanov, Monte Carlo).**
Four-route tree \(S_0=80,S_u=96,S_d=68,R=1.03,K=85\): 5.492372 by replication, by q = 0.514286, by
ξ = (0.857143, 1.214286) with \(\mathbb E^{\mathbb P}[\xi]=1\), and by m = (0.832178, 1.178918) with
\(1/\mathbb E[m]=1.03\); the Q return 1.03 vs the P return 1.06. Put checkpoint 10.374480 with the tilt
reversing at p = 0.45. Girsanov MGF derivation, λ = 0.233333, λ√T = 0.202073, N(d₁) = 0.671045,
N(d₂) = 0.572599, P-probability 0.649906 (gap 7.73 pp), closed form 14.315338, blocks 1–2 reweighting
outputs and the σ-invariance to six decimals. MC table: all four 95% intervals recomputed from the stated
standard errors; control factor 8.386 = 1/(1−0.938488²); antithetic 1.993 vs 1/(1+ρ) = 1.987; combined
35.008; per-path sd 20.242056 and the 157k / 630k / 15.74M vs 4.5k / 18k / 450k sample sizes.
Checkpoint se 0.0204, interval [7.381317, 7.461283], 3,996,654 paths, ρ = 0.95 factor 10.256 → 389,674
(with the correct sd-vs-variance warning). Discretisation table: every bias/h ratio (0.1324 … 0.5357),
the h column, and the "paired se eighty times smaller" claim. Euler positivity thresholds −3.9645 /
−5.5250 / −1.4867 / −2.0719 with Φ = 3.678e-5 / ~0 / 0.068550 / 0.019139 against observed 0.0026% /
0% / 6.8586% / 3.7484%. Antithetic-failure block (straddle 0.545 vs 0.544; squared payoff 0.656 vs 0.647).
Broken standard-error block: 0.045188 vs 0.032058, ratio 0.709441 = √(1+ρ), and the "+0.837 ⇒ 26% too
small" direction warning. Solutions 1–6. Quiz Q1 0.518519, Q2 idx 0 (incl. the correct
\(\mathbb E^{\mathbb Q}[1/\xi]=1\) remark), Q3 4,000,000, Q4 5.26 (with 2.294 as the se factor), Q5 idx 0.

**`module-y3-...qbank.js`** — 61 questions (31 retrieval, 12 conceptual, 10 calculation, 5 interpretation,
3 derivation, matching the header comment) and 8 flashcards. All 61 `answer` fields are `0` and in all
61 cases the first choice is the genuinely correct one. All ten calculation answers recomputed:
0.005; 13.31% (\(e^{0.125}=1.133148\)); 0.30 for \(d(S^3)\) (with the general \(n\mu+\tfrac12 n(n-1)\sigma^2\));
0.040000 / 1.386294 for the OU; 5.062500 for the gamma term; q = 0.555556; ξ_u = 0.793651 (ξ_d = 1.481481,
weights summing to 1); λ = 0.400000; N = 497,854; factor 2.777778 (se 1.666667). The interpretation
questions' embedded figures (1.271249 gap; 0.117 vs 0.006 interval) also check out.

**`assessments-y3-...-extra.js`** — Problem set 2: Q1 tree (\(S_0=64,u=1.25,d=0.80,R=1.04,K=70\)) rebuilt
completely: q = 0.533333, terminals 100 / 64 / 40.96, \(V_u=15.384615\), \(V_0=7.889546\),
\((\Delta_0,B_0)=(0.534188,-26.298488)\), \((\Delta_u,B_u)=(0.833333,-51.282051)\), both martingale audits.
Q2: min(2,5) = 2, Var = 3, Cov = 0; \(\mathbb E[Q_n]=4\), Var = 32/n, (4, sd 2) at n = 8 and (0.032, sd 0.178885
= 4.5% of the mean) at n = 1000; \(W^3-3tW\) drift exactly zero; 0.190494 vs 3.024. Q3: \(d(1/S)\),
\(\mathbb E[1/S_3]=0.02654591\) by two routes; OU (θ = 1.5) mean 0.041494, sd 0.011533, half-life 0.462098,
stationary 0.011547, and the 3.6-sd / 1.6e-4 negativity estimate. Q4: \(d_1=0.593612\), \(d_2=0.313612\),
price 20.981064 (supplied Φ values verified: 0.7236142 and 0.6230921), four terms −8.253662 + 5.619556 +
3.473348 − 0.839243 = −1.1e-16 with the page's own Γ = 0.00995528 and Θ = −8.253662 (both confirmed
analytically), dividend case \(d_1=0.522183\), 19.290324, drop 1.690740. Q5: se 0.024666, interval
[11.523756, 11.620444] containing the closed form 11.588551 (recomputed), N = 9,348,575, factor 6.510417,
se factor 2.551552, 1,435,942 draws, bias 0.006000 / 0.003000. Marks 8×5 = 40 and every sub-part tag sums
to its question total. Module test: all 14 answers recomputed (0.464286, 0.5, idx 0, 10.714286, idx 0, 3,
1.62, idx 0, 0.0252, −5.844, idx 0, 0.636831, 3,200,000, idx 0); mark tags in the `explain` fields
(3 × 12 + 2 × 2) sum to the stated 40 over 14 questions, and the allocation sentence in `markScheme`
(Q1–Q7 and Q9–Q13 at 3, Q8 and Q14 at 2) is self-consistent.

**`module-y3-...lessons.js`** — five registry entries; ids, urls (all five files exist on disk), titles,
`estMinutes`, `appliesTopics`, `domains` and summaries all consistent with the pages they point at.
No numerical claims.

## Not checked / out of scope

- `data/parts/module-y3-financial-engineering-and-stochastic-calculus.js` (the base part: 5 questions,
  9 flashcards) — not in my file list. The qbank header asserts non-overlap with it; I did not verify
  that claim, nor overlap with the hub quiz `y3-financial-engineering-and-stochastic-calculus-quiz`,
  the hub's practice questions, or the pre-existing `ps-y3-financial-engineering-and-stochastic-calculus`.
  **Duplicate detection across those files is therefore unverified.**
- `content/year-3/financial-engineering-and-stochastic-calculus.html` (the module hub) — out of scope,
  though several lesson claims reference it (e.g. the Hansen–Jagannathan bound, the hub's three-line
  call pricing). Those cross-references were not opened.
- Every other module the pages link to (corporate finance, operations research, econometrics 2,
  foundation companion). Link *targets* were confirmed to exist on disk; their *content* was not read,
  so claims of the form "this is the same theorem as X" were taken at face value.
- Rendering behaviour: I did not open the pages in a browser, so KaTeX was checked only by static scan
  (0 hazards) and quiz rendering / `data-readiness-lesson` / `data-lesson-complete` wiring was not
  exercised.
- Prose-level pedagogical judgements (pacing, tone, whether an explanation lands) — deliberately
  excluded per the brief.
- Two sub-1e-5 rounding drifts were found and **deliberately not reported** as defects, being consistent
  with the pages' own stated precision: the qbank distractor `12,446,342` (exact value 12,446,328) and
  the problem-set figure `1,435,942` (exact 1,435,941). Likewise the machine-dependent last digits of the
  PDE residuals, which lesson 4 explicitly disclaims.
