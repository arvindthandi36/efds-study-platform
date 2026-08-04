# A6 independent verification — Derivatives and Structured Products (Year 3)

**Verifier scope (one module only).** Files inspected end to end:

- `content/year-3/derivatives-and-structured-products/lesson-01-forwards-futures-payoffs-parity.html`
- `content/year-3/derivatives-and-structured-products/lesson-02-binomial-pricing-american-dividends.html`
- `content/year-3/derivatives-and-structured-products/lesson-03-black-scholes-implied-vol-surface.html`
- `content/year-3/derivatives-and-structured-products/lesson-04-greeks-delta-hedging.html`
- `content/year-3/derivatives-and-structured-products/lesson-05-spreads-exotics-structured-products.html`
- `data/parts/module-y3-derivatives-and-structured-products.lessons.js`
- `data/parts/module-y3-derivatives-and-structured-products.qbank.js`
- `data/parts/assessments-y3-derivatives-and-structured-products-extra.js`

**What was checked, with counts.**

| Check | Count | Result |
|---|---|---|
| Python code blocks executed in page order, state preserved, output compared **line-for-line** against the page's stated output | 26 executed (10 skipped: debugging tasks / model answers inside `<details class="solution">`) | 26/26 exact match |
| Independent re-implementation of every numeric claim in prose, tables, worked examples, "stop and practise" answers and complete solutions | ≈ 330 distinct numbers | 8 defects (below); all others reproduced |
| Assessed items whose correct-answer index / numeric answer was independently re-derived | 101 (55 qbank MCQ + 27 lesson-quiz items + 5 problem-set questions with 20 marked sub-parts + 14 module-test items) | 0 wrong answer keys; 1 distractor/explanation mismatch |
| Per-part mark tags summed against stated totals | problem set 5×8 = 40 vs `marks: 40`; module test 12×3 + 2×2 = 40 vs stated 40 | both agree |
| KaTeX hazard scan: raw `<` followed by a letter inside `\( \)` or `$$ $$` across all 8 scope files | 0 found | clean |

**Convention checks performed explicitly.** Continuous vs discrete compounding (lesson 1 debugging task reproduces the 0.040884 phantom arbitrage exactly); dividend *yield* vs discrete *cash* dividend (escrowed-tree reconstruction rebuilt node by node, including the cum-dividend exercise test at step 3); per-unit vs per-1% Greeks (vega 27.642427 vs 0.276424, theta −8.909711/yr vs −0.024410/cal-day vs −0.035356/trading-day, rho 24.988808 vs 0.0024989/bp — all reproduce); sign conventions for short positions and for theta; annualisation √(1/252); P vs Q labelling (every "risk-neutral probability" in the module is correctly labelled and none is presented as a forecast); variance-reduction factor vs standard-error factor (see "Checked but correct").

---

### A6-DERIVA-001
- **Severity:** medium
- **File:** `data/parts/assessments-y3-derivatives-and-structured-products-extra.js`
- **Location:** problem set `ps-y3-derivatives-and-structured-products-timed-2`, Q5(d) — appears **twice**: in `markScheme` (Q5 line, "(d) B1 redemptions …") and in `solutionsHtml` (Q5 part (d))
- **Evidence:** "A five-year deposit turns 100 into \(100e^{0.15} = 116.183424\), so the note matches it when \(0.85g\times100 = 15.027380\), that is \(g = 19.0393\%\)"; mark scheme: "deposit \(100e^{0.15} = 116.183424\) so the note matches it at \(g = 15.027380/85 = 19.0393\%\)"
- **Reproduction:**
  ```python
  from math import exp
  dep = 100*exp(0.03*5)          # 116.18342427282831
  excess = dep - 100             # 16.18342427282831   <- the number that belongs here
  print(16.183424/85)            # 0.19039322352941174  -> 19.0393%  (the stated answer)
  print(15.027380/85)            # 0.17679270588235296  -> 17.6793%  (what the stated step gives)
  ```
  `15.027380` is the *four-year, r = 3.5%* figure from lesson 5's capital-protected note (`100e^{0.14} − 100`), carried across into a five-year, r = 3.0% question.
- **Expected:** `0.85g × 100 = 16.183424`, hence `g = 16.183424/85 = 19.0393%`.
- **Actual:** the stated intermediate is `15.027380`; a candidate reproducing the mark scheme's own arithmetic obtains 17.6793%, not the 19.0393% the same sentence asserts.
- **Recommended minimal fix:** replace `15.027380` with `16.183424` in both the `markScheme` and `solutionsHtml` occurrences. The final answer 19.0393% is already correct and needs no change.
- **Confidence:** high

---

### A6-DERIVA-002
- **Severity:** low
- **File:** `content/year-3/derivatives-and-structured-products/lesson-03-black-scholes-implied-vol-surface.html`
- **Location:** line 204, "Where the solvers fail…" → *Failure 2*; and line 691, Complete solutions → Solution 3(a)
- **Evidence:** "The no-arbitrage floor is \(S_0-Ke^{-rT}=152.40-101.744050=50.655950\), so the quote is 0.005950 *below* the floor"; and "The quote 50.60 is below it by 0.005950"
- **Reproduction:**
  ```python
  from math import exp
  floor = 152.40 - 105*exp(-0.042*0.75)   # 50.65594957235734
  print(floor - 50.60)                    # 0.05594957235734199
  ```
- **Expected:** 0.055950 below the floor.
- **Actual:** 0.005950 (out by a factor of ten), in two places.
- **Recommended minimal fix:** change `0.005950` to `0.055950` at both occurrences.
- **Confidence:** high

---

### A6-DERIVA-003
- **Severity:** low
- **File:** `content/year-3/derivatives-and-structured-products/lesson-04-greeks-delta-hedging.html`
- **Location:** line 190, central worked example, Step 5 "Scale to the position" table, Rho row
- **Evidence:** "Rho | −24.99 per basis point | Small — 100 basis points of rate rise costs about 2,499, under one per cent of the premium."
- **Reproduction:**
  ```python
  premium = 10000*8.007997     # 80079.97  (short 10,000 calls at 8.007997)
  print(2498.88/premium)       # 0.031205  -> 3.12%
  ```
  (position rho = −10,000 × 24.988808 = −249,888.08 per unit of r → −24.9888 per bp → −2,498.88 for 100 bp; the −24.99 and −2,499 figures themselves are correct.)
- **Expected:** about 3.1% of the premium.
- **Actual:** "under one per cent of the premium" — understates rho's relative size by a factor of roughly three. (No other quantity on the page is 249,888/…; "premium" is unambiguous here.)
- **Recommended minimal fix:** replace "under one per cent of the premium" with "about 3% of the premium" (the qualitative point — rho is the smallest of the five — survives unchanged).
- **Confidence:** high on the arithmetic; medium on authorial intent.

---

### A6-DERIVA-004
- **Severity:** low
- **File:** `content/year-3/derivatives-and-structured-products/lesson-04-greeks-delta-hedging.html`
- **Location:** line 180 (worked example, "The theta arithmetic in full") and line 642 (Complete solutions → Solution 1, Theta)
- **Evidence:**
  - line 180: "the first term is \(-100\times0.390923\times0.25/(2\times0.707107)=-9.773074/1.414214=-6.910449\); the second is \(-0.04\times98.019867\times0.509872=-1.999262\); the sum is \(-8.909711\)"
  - line 642: "First term: \(-\dfrac{9.773074}{1.414214}=-6.910449\). Second term: … \(+0.04\times98.019867\times0.490128=+1.921532\). Sum: \(\Theta_p=-4.988917\)"
- **Reproduction:**
  ```python
  print(9.773074/1.414214)              # 6.9106048  (not 6.910449)
  print(0.04*98.019867*0.509872)        # 1.9991034  (not 1.999262)
  print(0.04*98.019867*0.490128)        # 1.9216913  (not 1.921532)
  # full precision: first term 6.910606819, call 2nd 1.999104647, put 2nd 1.921690046
  ```
- **Expected:** first term −6.910607, call second term −1.999105, put second term +1.921690.
- **Actual:** the three stated components are each out by ≈1.6 × 10⁻⁴; the *totals* (−8.909711 and −4.988917) are correct, so the error is confined to the displayed decomposition. A learner redoing the stated division 9.773074/1.414214 does not obtain the stated 6.910449.
- **Recommended minimal fix:** replace −6.910449 → −6.910607 (both places), −1.999262 → −1.999105, +1.921532 → +1.921690.
- **Confidence:** high

---

### A6-DERIVA-005
- **Severity:** low
- **File:** `content/year-3/derivatives-and-structured-products/lesson-05-spreads-exotics-structured-products.html`
- **Location:** Complete solutions → Solution 5(d) (five-year note, issuer credit spread)
- **Evidence:** "…the budget after costs would be \(100-82.283466-1.50=16.216534\) and the fair participation \(16.216534/18.60=0.871857=87.19\%\). The comparison shows that an investor … could obtain **87.26%** participation … against the 65% the note offers … a gap of 22.19 percentage points"
- **Reproduction:**
  ```python
  from math import exp
  z = 100*exp(-(0.03+0.009)*5)   # 82.28346580560184
  P = (100 - z - 1.50)/18.60     # 0.8718566771181808 -> 87.19%
  print(87.19 - 65)              # 22.19  <- the gap quoted two clauses later
  ```
- **Expected:** 87.19% (as computed in the same sentence, and as required by the 22.19-point gap quoted immediately afterwards).
- **Actual:** 87.26% — internally inconsistent with both the displayed calculation and the follow-on arithmetic.
- **Recommended minimal fix:** change "87.26%" to "87.19%".
- **Confidence:** high

---

### A6-DERIVA-006
- **Severity:** low
- **File:** `content/year-3/derivatives-and-structured-products/lesson-04-greeks-delta-hedging.html`
- **Location:** line 235 ("Three things to take from the table") and line 576 (Common mistakes, second face of "Confusing the two volatilities, and the two thetas")
- **Evidence:** "the financing benefit of \(+0.007933\) … Confusing the two is the commonest error … and the difference is **29% of the theta figure**"; and "At the working parameters those are \(-0.035356\) and \(-0.027423\), a difference of **29% of the theta figure**."
- **Reproduction:**
  ```python
  theta_dt = 0.035355997879125356      # |Theta|*dt
  carry    = 0.027423042931137124      # 0.5*Gamma*S^2*sigma_i^2*dt
  d = theta_dt - carry                 # 0.007932954947988232
  print(d/theta_dt)   # 0.2244  -> 22.4% of the THETA figure
  print(d/carry)      # 0.2893  -> 28.9% of the CARRY figure
  ```
- **Expected:** the difference is 22.4% of the theta figure (equivalently 28.9% of the carry figure).
- **Actual:** "29% of the theta figure" — 29% is the ratio to the *other* number, not to theta.
- **Recommended minimal fix:** either "22% of the theta figure" or "29% of the true carry"; whichever is chosen, apply it at both occurrences.
- **Confidence:** high on the arithmetic; medium on whether "the theta figure" was meant as the denominator (the wording is what makes it wrong).

---

### A6-DERIVA-007
- **Severity:** low
- **File:** `content/year-3/derivatives-and-structured-products/lesson-01-forwards-futures-payoffs-parity.html`
- **Location:** line 262–263, "Bound 4: a dividend can make early exercise of a call optimal"
- **Evidence:** prose — "Exercising immediately before \(t_1\) obtains the share and the dividend: value \(S_{t_1}-K+D\) **where \(S_{t_1}\) is the cum-dividend price**. Holding instead leaves a call on the ex-dividend share, worth at least \((S_{t_1}-D)-Ke^{-r(T-t_1)}\)." Display — \(S_{t_1}-K+D\ >\ S_{t_1}-D-Ke^{-r(T-t_1)}+D\).
- **Reproduction:** with \(S_{t_1}\) cum-dividend, exercising just before the ex-date delivers the share (which still carries the entitlement), worth \(S_{t_1}-K\), not \(S_{t_1}-K+D\); and the continuation value is the prose's \((S_{t_1}-D)-Ke^{-r(T-t_1)}\), not that quantity plus \(D\). The display's right-hand side therefore contradicts the prose statement two lines above it by exactly \(+D\). Because the spurious \(+D\) appears on **both** sides it cancels, so the stated conclusion \(D>K(1-e^{-r(T-t_1)})\) is correct and the numerical threshold \(75(1-e^{-0.012})=0.894622\) reproduces exactly.
- **Expected:** either \(S_{t_1}-K > S_{t_1}-D-Ke^{-r(T-t_1)}\) (cum-dividend reading, matching the prose), or \(S_{t_1}-K+D > S_{t_1}-Ke^{-r(T-t_1)}\) with \(S_{t_1}\) relabelled ex-dividend.
- **Actual:** the two conventions are mixed inside one derivation; the displayed inequality does not match the continuation value stated in the immediately preceding sentence.
- **Recommended minimal fix:** delete the trailing `+D` on the right-hand side of the display and the `+D` on the left, keeping the cum-dividend labelling — i.e. `$$S_{t_1}-K\ >\ S_{t_1}-D-Ke^{-r(T-t_1)}\quad\Longleftrightarrow\quad D\ >\ K(1-e^{-r(T-t_1)}).$$`
- **Confidence:** high (the conclusion is unaffected; this is a derivation-step defect, not a wrong answer).

---

### A6-DERIVA-008
- **Severity:** low
- **File:** `data/parts/module-y3-derivatives-and-structured-products.qbank.js`
- **Location:** questions array, calculation question "A commodity trades at 60 with continuous storage costs of 2% a year…" (38th question object), choice `[0]` vs its `explain`
- **Evidence:** choices are `["61.23", "64.35", "63.08", "58.85"]`, `answer: 1`; the explanation says "subtracting the storage rate gives \(60e^{0.03} = 61.83\), which treats a cost as a dividend."
- **Reproduction:**
  ```python
  from math import exp
  print(60*exp(0.03))   # 61.82727...  -> 61.83, not 61.23
  print(60*exp(0.07))   # 64.35047...  -> the keyed answer, correct
  print(60*exp(0.05))   # 63.07704...  -> distractor [2], correct
  ```
- **Expected:** the distractor generated by the named error is 61.83.
- **Actual:** the offered distractor is 61.23, so the explanation names a value that is not among the choices. The **answer key itself is correct** (`answer: 1` → 64.35); only the distractor/explanation pairing is broken.
- **Recommended minimal fix:** change choice `[0]` from `"61.23"` to `"61.83"`.
- **Confidence:** high

---

### A6-DERIVA-009
- **Severity:** low
- **File:** `content/year-3/derivatives-and-structured-products/lesson-01-forwards-futures-payoffs-parity.html`
- **Location:** confidence-check quiz `y3-derivatives-and-structured-products-l01-check`, question 2 (numeric, answer 3.47, tolerance 0.03)
- **Evidence:** "A **one-year** European call struck at \(K=110\) … is quoted at \(c=8.40\); the continuously compounded rate is \(r=3.6\%\) and the options have \(T=0.75\) years to run."
- **Reproduction:**
  ```python
  from math import exp
  print(8.40 - 112 + 110*exp(-0.036*0.75))   # 3.4697  (matches the key and the explanation)
  print(8.40 - 112 + 110*exp(-0.036*1.00))   # 2.5108  (a reader taking "one-year" literally)
  ```
  2.5108 is 0.96 outside the ±0.03 tolerance, so the ambiguity is graded as wrong.
- **Expected:** a single, consistent maturity.
- **Actual:** the stem says "one-year" and then supplies `T = 0.75`. The worked explanation uses 0.75 throughout, so the key is right; the stem is internally inconsistent.
- **Recommended minimal fix:** delete "one-year" (or change it to "nine-month") in the stem.
- **Confidence:** high

---

## Checked but correct

Everything below was independently recomputed and **agrees**; it is recorded so the next verifier need not repeat it.

**Lesson 1 — forwards, futures, payoffs, parity (≈70 numbers).** All three cost-of-carry examples (76.0023; 1897.3373 with the 30.8426-point dividend effect and the 1.6% claim; 66.2586 and the 66.2551 lump-sum variant); the implied convenience yield 0.033121; both "stop and practise" answers (2470.5020, the shorted 0.9936867 units, 0.5020 profit; and 49.5025 / −0.297508 / +0.300498). The put–call parity worked example end to end: \(Ke^{-rT}=73.2214\), \(c-p=0.978572\), the model cross-check \(c=6.314965\), \(p=5.336393\) at σ=28% and \(c=p=5.851243\) at \(K=F_0\); the arbitrage gap +0.371428, the four legs, the five-state settlement table (every row nets to zero), 0.380450 at maturity, £3,714.28 on 10,000 shares, and the reverse case (−0.528572 / 0.541411). The payoff-vs-profit table including all financed columns (premiums 6.4684 and 5.4660) and both break-even pairs (81.3150 / 81.4684, 69.6636 / 69.5340). The five-day margin account, the £1,520 call, the −£190 total and the −0.6867 timing cost. The two-period futures-vs-forward model by four independent routes (104.613750 / 104.298661 / +0.315089; −0.271315 reversed; 104.550000 deterministic) and \(B(0,2)=0.95878508\). Early-exercise bounds: 21.7786 vs intrinsic 20, \(K(1-e^{-rT})=1.7786\), BS 22.5040, the put thresholds 1.7786 and 16.0029, and the dividend threshold 0.894622. Debugging block: 73.262312, 73.221428, 0.040884, \(e^{0.048}-1=4.917066\%\), \(\ln 1.048=4.688359\%\), and the 0.041875 shortfall.

**Lesson 2 — binomial (≈90 numbers).** The one-period desk example both ways (Δ = 0.416667, B = −28.052805, c = 5.280528; put Δ = −0.583333, B = 53.135314, p = 6.468647; parity −1.188119) and both "stop and practise" sets including the \(S_1^2/100\) claim (66.059406). The CRR moment table at n = 4/12/52/252/2520 — all 25 entries reproduce to the printed digit. The full four-step tree: u/d/R/q = 1.161834 / 0.860708 / 1.010050 / 0.495945; every share node and every call node; the binomial-sum cross-check 9.847792; \(\mathbb E^Q[S_T]=83.264862=80e^{0.04}\); parity 1.215266; European put 8.632526; BS 10.086240. The self-financing roll-forward along up-up-down-up (Δ = 0.575043 → 0.780488 → 0.969307 → 0.928543, bonds −36.155688 → −73.544276, terminal 25.988705). The complete American-put node table (all 10 nodes, three exercises, premium 0.603911 = 7.00%, and the European 21.110834 at the (2,2) node). Continuous yield δ = 2.5%: q = 0.475047 and prices 8.741089 / 9.002919 / 8.971513 / 8.973327 against BS 8.973494. Discrete cash dividend: \(S^*_0=87.088663\), the whole reconstructed tree, the cum-dividend exercise tests 57.582212 and 22.182591 against continuations 55.398126 and 19.998505, European 14.692844, American 15.739722, premium 1.046878 (7.13%), threshold 0.815914. The whole 19-row convergence table plus the averaging column, and every ratio claim (18×, 14×). All eight practice solutions, including the n = 2 tree (q = 0.498825, c = 6.962087, p = 5.473281, BS 7.760257, 10.3% shortfall), the n = 3 American put (q = 0.492117, European 13.507594, American 13.835733, premium 0.328139 = 2.43%, exercise at (2,2) only, and the 22.452288-vs-21.798070 propagation), the q-expansion check (0.495833 vs 0.495945, gap 1.1 × 10⁻⁴) and the n = 161 averaging (10.073706 → 10.087027, +0.000787).

**Lesson 3 — Black–Scholes and implied vol (≈75 numbers).** The forward problem step by step (d₁ = 0.177351, d₂ = −0.047816, N = 0.570384 / 0.480932, \(Ke^{-rT}=150.193598\), c = 14.693621, p = 12.487220, vega 51.831723). The Monte Carlo verification table (all five rows) and the z-score −0.094; the tree route 14.693899 / 14.694344. The Newton–Raphson table (0.20 → 0.2928588332 → 0.2929413021 → 0.2929413023) and the eight-row bisection table; the vega reconciliation 3.29 × 0.5183 = 1.71. Both solver failures: the 1.011 × 10¹⁴ step from a 1.19 × 10⁻¹⁵ vega, the 19.2714% answer from a σ = 1.20 start, and the full walk 0.400000 → 0.277863 → 0.217527 → 0.173409 → 0.107001 → −17.396262 with vega 3.20 × 10⁻³. The entire 9 × 5 Merton jump-diffusion implied-vol surface (45 cells, all exact), the mean jump −0.134978, total variance 0.056250 / 23.7171%, the 4.6217 and 0.7508 skew spreads, the full one-σ mispricing ladder (9 rows, both error columns), the seven-row ATM-forward term structure with total variances, and the forward variance 0.054415 → 23.3271%. All eight practice solutions, including vega 25.166278 / 0.251663 and the 5.080997 revaluation, the 0.068737 \(N(d_1)-N(d_2)\) gap, the Newton step 0.014736 → 5.200417 and the 890× error reduction, and the three-month vegas 0.0914 / 0.3006 / 0.0608.

**Lesson 4 — Greeks and delta hedging (≈80 numbers).** The density identity 39.092296 = 39.092296 and the cancelling terms 2.211394. The complete Greek set at S = K = 100, r = 4%, σ = 25%, T = 0.5 (delta 0.579856, gamma 0.022114, vega 27.642427, theta −8.909711, rho 24.988808) and every desk-unit conversion; the two parity identities (−3.920794 = −rKe^{-rT}, 49.009934 = KTe^{-rT}); the BS-PDE residual −1.39 × 10⁻¹⁵; gamma at 6 months / 1 week / 1 day (0.022114 / 0.113197 / 0.253280, ratios 11.5 and 2.24); vega at T = 1 (38.306483). The gap analysis: exact −435.61 / −448.20 at ±2 and −2,652.69 / −10,086.30 / −35,758.01 at +5% / +10% / +20% against the quadratic figures. The break-even 1.574852 and the whole nine-row daily P&L table including the financing term +0.007933. The hedging simulation (six frequencies, means, sds, sd√n constants 5.715 → 6.189, all five sd ratios against their √ predictions, the 2.8% extrapolation error, 2.2% of paths beyond 0.5). Transaction-cost, volatility-misestimation and stale-delta blocks including \([c(\sigma_i)-c(\sigma_r)]e^{rT}\) = −1.410371 / −2.820247 / +2.811891. The jump table and both approximation-error percentages (4.4/9.6 and 3.0/23.7). The broken-clock debugging block (0.001984 → delta 0.505064 vs 0.579700; 0.817594 vs 0.601613; sd ratio 5.7×). The book example (all three positions, totals −3,012.98 / −147.1383 / −8.5899 / −8,282.3 / +3,152.4; hedge 277.5393 contracts, residual delta −35.5296, residual vega −2,913.6 = 35.2%, theta collapse to +58.8). All six practice solutions. Delta's dependence on the marking volatility (0.583998 / 0.579856 / 0.579395).

**Lesson 5 — spreads, exotics, structured products (≈100 numbers).** The full strike ladder (10 prices), all five profit tables (45 cells), all five Greek rows, the butterfly put/call parity to 10⁻¹⁴, the collar credit 1.729293 and the zero-cost strike 117.2203, and all four risk-neutral probabilities quoted for the combinations (0.4213, 0.3035, 0.4163, 0.3482). The capital-protected note end to end: ZCB 86.935824, d₁ = 0.35 / d₂ = −0.05, call 17.052363, budgets 13.064176 / 11.864176, participations 76.61% / 69.57%, hedge cost 97.167241, margin 2.832759 = 2.83% = 0.7082%/yr, the nine-row scenario table against both benchmarks, the two break-evens (+25.0456%, −7.6884%) and the region probability 1 − 0.2713 − 0.4404 = 0.2883, the 3 × 3 stress grid (all nine cells and both bracketed margins), and the credit adjustment 82.861471 / 4.074353 / 1.0186% / 93.47%. Digitals: 0.499776, the four-row convergence table, the skew correction 0.527419 (+5.53%) and both smile-consistent spreads. Barriers: λ = 1.14, the two reflection weights, \(c_{di}=1.091236\), \(c_{do}=6.916761\) (86.37%), knock-out probability 0.5430, the BGK shift to 89.178019 and 7.131740. Asians: Var(ln G) = 0.010541, sd 0.102669, ratio 0.580786 → 1/√3, effective vol 14.43%, geometric exact 4.406507, CV estimate 4.554751, 43.12% discount, and the continuous-averaging debugging value 4.378450 with its 0.028057 / 0.028887 / 82-se consequences. **The barrier reverse convertible was re-derived from scratch** (no code block backs it): the Reiner–Rubinstein down-and-in put reproduces 4.831829 continuous and 4.614900 at the BGK-shifted barrier 69.360681 exactly; my own 200,000-path daily simulation gives 4.604 ± 0.025 raw and a control-variate estimate consistent with the page's 4.608100, a vanilla-put correlation of 0.8079 (page: 0.808192) and hence a variance reduction of 2.88× (page: 2.9×), and a daily-monitored touch probability of 0.1573 (page: 0.1569). The coupon C = 8.334210, the split 3.561971 / 4.772239 (57.3%), the plain-put coupon 12.847074 and the 4.512864 = 35.1% barrier effect all reproduce. All seven practice solutions, including the butterfly-as-density estimate 0.022419 vs the exact 0.022561 (0.63% low), \(\mathbb Q(95<S_T<105)=0.222774\), the super-replicating spread 0.510862, the 1,822 vs 1,825 variance-reduction reconciliation, and the capped/averaged-note questions.

**Variance-reduction trap explicitly cleared.** The module states the Asian control variate as a **variance** reduction of 1,825× with ρ = 0.999726 (1/(1−ρ²) = 1,825.0) and separately quotes the standard errors 0.015067 → 0.000353 (ratio 42.68 = √1,825). The reverse-convertible control variate is quoted as 2.9× from ρ = 0.808192 (1/(1−ρ²) = 2.879). Both are correct; neither confuses the variance factor with the standard-error factor.

**Assessment keys.** All 55 qbank items: every `answer` index points at the genuinely correct choice, and every calculation item (forward with storage 64.3505; q = 4/7; two-step call 3.1137; BS call 2.7929; American put 2.3490; short-put hedge "sell 1,900"; gamma gap −540; digital 0.6138; participation 83.5%; RC coupon 9.43) reproduces, as do all the illustrative figures inside the explanations. All 27 lesson-quiz items reproduce, including the distractor arithmetic quoted in the explanations (343.59; 13.33; 3.2000; 1.077884; 172%; 1.3086; 8.17). All 14 module-test items reproduce (3258.1215; 2.8578; 5.1282; 0.6056; 0.4050; 32.2530; −251.2; 0.8699; 89.36%) with their distractor arithmetic (3302.4044/44.28; 3.90; 0.1635; 2.03/26.80; 95.41%). All 5 problem-set questions reproduce, including the complete three-step CRR tree (u/d/R/q = 1.161834/0.860708/1.012578/0.504342, European put 6.493091, American put 6.677634 with the single exercise node at S = 44.449093, call 6.775037, parity 0.281946, BS 6.046916), the full Greek set at S = 250 (7.573017; 0.407737; 0.014117; 48.528167; −24.183231; 23.590309 and all unit conversions; position figures −815.4740 / −28.2346 / −970.5633 / +132.5109; break-even 3.464674; quadratic −508.2223 vs exact −510.7754 and −501.6628), the exotics question (digital 11.646831 vs spread 11.647456; DO 24.662543 = 92.83%; effective vol 17.3720%; se 0.15 and 2,250,000 paths) and the capped note (61.79% / 114.58% / margin 4.337552).

**KaTeX.** Zero remaining `<letter` hazards inside math delimiters across all eight files (the platform-wide fix holds for this module).

---

## Not checked / out of scope

- `data/parts/module-y3-derivatives-and-structured-products.js` (the pre-existing module registry, including the earlier 40-mark problem set `ps-y3-derivatives-and-structured-products` and the hub confidence check `y3-derivatives-and-structured-products-quiz`) — the brief named only the `.lessons.js`, `.qbank.js` and `assessments-…-extra.js` parts. The header comments of the extra file assert non-overlap with those sets; **the non-overlap claim itself was not verified** because the older set is out of scope.
- `data/parts/module-fc-derivative-applications.js` — a different module.
- The 8 flashcards in `qbank.js` were read for numeric claims (43.12%, σ/√3, the BGK shift, the participation formula — all consistent with the verified lesson values) but their pedagogic framing was not audited.
- Non-numeric prose (learning objectives, "why this matters", interview scripts, resource lists) was read for factual claims that would mislead a learner but not audited for style; no wording preferences are reported.
- Rendering/layout, build integration (`tools/build.py` output), cross-module link targets, and the module hub page were not exercised.
- The Monte Carlo figures for the *reverse convertible* (4.608100, se 0.014963, 0.1569, 0.808192) are prose-only with no seeded code block on the page; I reproduced them to within sampling error with my own seed but cannot confirm bit-for-bit reproducibility of the author's run. If exact reproducibility is a platform requirement, this paragraph is the one place in the module where a simulation result is asserted without runnable code behind it.
