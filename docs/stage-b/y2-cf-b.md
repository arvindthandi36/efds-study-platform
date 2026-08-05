# Stage B subject-matter verification — batch `y2-cf-b`

Verifier: independent Stage B pass. **Read-only** — no file in `content/`, `data/`, `js/` or
`tools/` was modified.

Pages in scope (all four read end to end, including prose, definition boxes, worked
examples, tables, solutions, code blocks and embedded quiz JSON):

1. `content/year-2/corporate-finance/lesson-01-time-value-of-money.html`
2. `content/year-2/corporate-finance/lesson-06-capm-beta.html`
3. `content/year-2/corporate-finance/lesson-07-market-efficiency-factors.html`
4. `content/year-2/corporate-finance/lesson-08-python-portfolio-analytics.html`

Everything numeric below was recomputed from the stem/inputs with `python3` (and
`numpy`/`scipy` for regressions and t-distribution critical values). No arithmetic was
copied from the page. All ten embedded/printed code blocks were executed; the eight blocks
carrying an `expected-output` element were diffed against their stored output.

Headline: **20 quiz questions solved independently, 0 disagreements with the stored answer
keys. ~285 individual numeric claims recomputed, 1 materially wrong explanatory claim
found (lesson 01), plus stale module-navigation metadata on lessons 06–08.**

---

## 1. `lesson-01-time-value-of-money.html`

### Recomputation log

**Simple example (£1,000 at 5% effective for 3 years)**

| Claim on page | Recomputed | Verdict |
|---|---|---|
| year-by-year 1050 → 1102.50 → 1157.625 | 1050, 1102.5, 1157.625 | ✓ |
| `1000 × 1.05³ = 1.157625 → £1,157.63` | 1157.6250 | ✓ |
| simple interest £1,150 | 1000(1+3×0.05) = 1150 | ✓ |
| interest-on-interest £7.63 | 1157.625 − 1150 = 7.625 | ✓ |

**Intermediate example (Bank A nominal 6% monthly vs Bank B 6.10% annual)**

| Claim | Recomputed | Verdict |
|---|---|---|
| 0.06/12 = 0.005 | 0.005 | ✓ |
| (1.005)¹² = 1.0616778, EAR 6.1678% | 1.06167781186 → 6.16778% | ✓ |
| A adds "about 0.168 pp" over the 6% quote | 6.16778 − 6 = 0.1678 pp | ✓ |
| FV^A = 5000(1.005)²⁴ = 5000×1.1271598 = £5,635.80 | 1.12715978, 5635.7989 | ✓ |
| FV^B = 5000(1.061)² = 5000×1.1257210 = £5,628.61 | 1.125721, 5628.605 | ✓ |
| difference £7.19 in A's favour | 7.1939 | ✓ |

**Difficult example (£15,000 → £20,000 in 5 years, three conventions)**

| Claim | Recomputed | Verdict |
|---|---|---|
| target factor 4/3 = 1.333333… | 1.3333333 | ✓ |
| ln(4/3) = 0.2876821 | 0.28768207245 | ✓ |
| /5 = 0.0575364, e^· = 1.0592238, r = 5.9224% EAR | 0.05753641, 1.05922384, 5.92238% | ✓ |
| /60 = 0.0047947, e^· = 1.0048062, r⁽¹²⁾ = 5.7675% | 0.00479470, 1.00480621, 5.76746% | ✓ |
| continuous r = 5.7536% | 5.753641% | ✓ |
| three verifications all return £20,000 | 20000.02, 19999.98, 19999.96 (rounding of the quoted rates) | ✓ |
| ordering 5.7536 < 5.7675 < 5.9224 | confirmed | ✓ |

**Applied EFDS example (Fisher relation)**

| Claim | Recomputed | Verdict |
|---|---|---|
| 1.06/1.035 = 1.0241546, r_real = 2.4155% | 1.024154589, 2.415459% | ✓ |
| approximation 2.5% overstates by "about 0.085 pp" | 2.5 − 2.4154589 = 0.0845411 pp | ✓ |
| "drops the cross-term iπ = 0.06 × 0.035 = 0.0021, scaled by the deflator" | iπ = 0.0021, iπ/(1+π) = 0.002029; **actual gap = 0.000845 = r_real·π** | ✗ **see B-y2-cf-b-001** |
| (1.06)¹⁰ = 1.7908477 → £17,908.48 | 1.79084770 | ✓ |
| (1.035)¹⁰ = 1.4105988 | 1.41059876 | ✓ |
| 17908.48 / 1.4105988 = £12,695.66 | 12695.6562 | ✓ |
| cross-check 10000×(1.0241546)¹⁰ = £12,695.66 | 12695.6576 | ✓ |
| "only 27% better off, not 79%" | 26.957% real, 79.085% nominal | ✓ |

**Python block (conventions comparison).** Executed verbatim. Output:
`annual 1338.23 / quarterly 1346.86 / monthly 1348.85 / daily 1349.83 / continuous 1349.86`,
EARs 6.00000 / 6.13636 / 6.16778 / 6.18313 / 6.18365 %. The prose claims £1,338.23,
£1,348.85, ceiling £1,349.86 and "daily within 3p of the limit" — actual gap
1349.8589 − 1349.8255 = £0.0333, i.e. 3.3p, and 3p on the displayed 2-dp figures. Consistent
rounding, not a defect.

**Solutions 1–5**

| Solution | Claim | Recomputed | Verdict |
|---|---|---|---|
| 1 | (1.045)⁸ = 1.4221006 → £4,977.35 | 1.42210061, 4977.3521 | ✓ |
| 1 | total interest £1,477.35; simple £1,260.00; IoI £217.35 | 1477.3521 / 1260 / 217.3521 | ✓ |
| 1 | "about 15% of total interest"; IoI > 1/7 of simple | 14.71%; 217.35/1260 = 17.25% > 14.29% | ✓ |
| 2 | 0.059/12 = 0.0049167; (1.0049167)¹² = 1.0606219 → 6.0622% | 0.00491667, 1.06062190, 6.06219% | ✓ |
| 2 | (1.03)² = 1.0609 → 6.0900%; choose B | confirmed; B > A | ✓ |
| 3 | ln1.5 = 0.4054651, ln1.065 = 0.0629748, T = 6.4385 y | 0.40546511, 0.06297480, 6.43853 | ✓ |
| 3 | 0.4385 × 12 = 5.26 months → "6 y 5 m" | 5.262 | ✓ |
| 3 | with annual crediting passes £12,000 only at year 7 | 8000×1.065⁶ = 11673.14; ×1.065⁷ = 12431.89 | ✓ |
| 4 | (1.07)⁴ = 1.3107960; PV = £114,434.28 | 1.31079601, 114434.2818 | ✓ |
| 5 | ln1.08 = 0.0769610 = 7.6961%; e^· = 1.0800 | 0.07696104 | ✓ |

### Quiz `y2-cf-l01-check` — solved independently, then compared

| # | My independent answer | Stored key | Match |
|---|---|---|---|
| 1 | (1.01)¹² − 1 = 12.6825% → "12.68%" (index 3) | 3 | ✓ |
| 2 | 2000×(1.04)⁶ = 2000×1.26531902 = 2530.638 | 2530.64 (tol 0.05) | ✓ |
| 3 | ln2/ln1.08 = 0.6931472/0.0769610 = 9.00647 | 9.01 (tol 0.05) | ✓ |
| 4 | 1000·e^0.15 = 1161.8342 | 1161.83 (tol 0.05) | ✓ |
| 5 | only a fall in r raises PV → index 2 | 2 | ✓ |

Internal agreement of the distractor explanations also checked: (1.06)² − 1 = 12.36% ✓,
(1.03)⁴ − 1 = 12.5509% ✓, simple-interest 2000×1.24 = £2,480 ✓, 72/8 = 9 ✓,
(1.05)³ → £1,157.63 ✓. `patterns` arrays carry exactly one `null`, at the correct index, in
both MC items.

### Conceptual review

Definitions (EAR, nominal-m, continuous limit, Fisher), the recognition rule, the
`compounding-convention` trap box and the diagnosis section are all accurate. The
inequality rail "EAR ≥ nominal, equality only at m = 1" is correct for positive rates.
The claim "(1.01)¹² − 1 = 12.68% per year, not 12%" is correct.

**One defect**: the Fisher-approximation *mechanism* in Applied step 2 (B-y2-cf-b-001).

---

## 2. `lesson-06-capm-beta.html`

### Recomputation log

**Simple example (r_f = 2%, E[R_m] = 8%)** — premium 6%; 2 + 1.2(6) = 9.2 ✓;
2 + 0.5(6) = 5.0 ✓; 2 − 0.2(6) = 0.8 ✓; anchors β=0 → 2%, β=1 → 8% ✓.

**Intermediate example (six months, market model by hand).** I re-ran the whole regression
with `numpy`:

| Claim | Recomputed | Verdict |
|---|---|---|
| f̄_m = 1, r̄ = 1.2 | 1.0, 1.2 | ✓ |
| d_m = (1,−2,2,−1,−3,3); d_r = (0.7,−1.4,2.2,−1.1,−2.9,2.5) | identical | ✓ |
| S_mm = 28, S_mr = 25.2 | 28.0, 25.2 | ✓ |
| β̂ = 0.9, α̂ = 0.3 | 0.9, 0.3 | ✓ |
| fitted (2.1,−0.6,3.0,0.3,−1.5,3.9) | identical | ✓ |
| residuals (−0.2,0.4,0.4,−0.2,−0.2,−0.2), Σ = 0 | identical, Σ = 2.2e−16 | ✓ |
| SSR = 0.48, SST = 23.16, R² = 0.9793 | 0.48, 23.16, 0.97927 | ✓ |
| s² = 0.12; SE(α̂) = √(0.12(1/6+1/28)) = √0.0242857 = 0.1558 | 0.02428571, 0.1558387 | ✓ |
| t_α = 1.93 vs t₀.₉₇₅,₄ = 2.776 | 1.92507; scipy t crit = 2.7764 | ✓ |
| SE(β̂) = √(0.12/28) = 0.0655, t_β = 13.7 | 0.0654654, 13.7477 | ✓ |

**Difficult example.** Proofs of β = Cov(r,f)/Var(f), σ² = β²σ_m² + σ_ε², and
β_p = Σ w_i β_i are each correct and each names its rule (bilinearity, Cov(X,X)=Var(X),
orthogonality). Numerical part (c):

| Claim | Recomputed | Verdict |
|---|---|---|
| s_m² = 28/5 = 5.6; s_r² = 23.16/5 = 4.632; s_ε² = 0.48/5 = 0.096 | identical | ✓ |
| 0.81×5.6 + 0.096 = 4.632 = s_r² exactly | 4.536 + 0.096 = 4.632 | ✓ |
| systematic share 4.536/4.632 = 97.9% = R² | 0.9792746 (identical to R² to 7 dp) | ✓ |
| β_p = 0.5(0.9) + 0.5(1.5) = 1.2; E[R_p] = 9.2% | 1.2, 9.2 | ✓ |
| route check 0.5(7.4) + 0.5(11.0) = 9.2 | 9.2 | ✓ |

Note the divisor discipline is right: the identity holds because *all three* sample
variances use n−1 = 5 (the regression s² = SSR/(n−2) is a different object, used only for
inference). The page states the divisor explicitly.

**Applied EFDS example.** β_X = 0.00128/0.0016 = 0.8, β_Y = 1.4, β_Z = 1.0 ✓;
required 7.0 / 10.0 / 8.0 ✓; alphas +0.5 / −0.5 / 0 ✓; verdicts buy / sell / fair ✓.
Code block executed — prints exactly `X: beta 0.80 required 7.00% alpha +0.50% -> buy`,
`Y: … 1.40 … 10.00% … -0.50% -> sell`, `Z: … 1.00 … 8.00% … +0.00% -> fair`, agreeing with
the prose.

**Common-mistake box.** biotech 3 + 0.6(5) = 6% ✓ vs index 3 + 1.0(5) = 8% ✓.

**Solutions 1–5**

| Solution | Claim | Recomputed | Verdict |
|---|---|---|---|
| 1 | β̂ = 18/15 = 1.2; α̂ = 1.5 − 1.2 = 0.3 | 1.2, 0.3 | ✓ |
| 2 | premium 5.5; 1.5+0.6(5.5) = 4.8; 1.5+1.8(5.5) = 11.4 | 4.8, 11.4 | ✓ |
| 3 | β²σ_m² = 1.21×25 = 30.25; total 46.25; σ = 6.8007 | 30.25, 46.25, 6.800735 | ✓ |
| 3 | share 30.25/46.25 = 0.6541 ("about 65%") | 0.654054 | ✓ |
| 4 | f̄=1, r̄=2; S_mm=6, S_mr=12; β̂=2, α̂=0 | identical | ✓ |
| 4 | residuals (0,0,−1,1), Σ=0, Σd_mε̂=0; SSR=2, SST=26, R²=0.9231 | identical, 0.923077 | ✓ |
| 5 | α̂ = 0.7 − 0.8(0.5) = 0.3; t = 2.5 > 2.00; annualised 3.6% | 0.3, 2.5, 3.6 | ✓ |

### Quiz `y2-cf-l06-check` — solved independently, then compared

| # | My independent answer | Stored key | Match |
|---|---|---|---|
| 1 | 0.00096/0.0012 = 0.8 | 0.8 | ✓ |
| 2 | 2.5 + 1.2×5.5 = 9.1 | 9.1 | ✓ |
| 3 | CAPM predicts α_i = 0 ∀i → index 1 | 1 | ✓ |
| 4 | 0.3(1.5) + 0.7(0.8) = 1.01 | 1.01 | ✓ |
| 5 | Q, because the SML runs on beta → index 1 | 1 | ✓ |

Explanations agree internally: Q2's "market total return here 8%" = 2.5 + 5.5 ✓; Q4's
0.45 + 0.56 = 1.01 ✓; Q3's reasoning (betas differ legitimately, ε exists, R² < 1) is
correct. `patterns` arrays: one `null`, at the key index, in both MC items.

### Conceptual review

The assumption list, the SML geometry, the "insurance" reading of negative beta, the
distinction between the CML (volatility axis, efficient portfolios only) and the SML (beta
axis, all assets), and the `conditions-ignored` diagnosis are all correct and correctly
hedged. Interview paragraph is accurate.

Checked and **not** a defect: the parenthetical "betas are ratios of same-frequency
moments, so the monthly inputs need no annualisation — the √12s would cancel anyway."
Annualising each volatility by √12 scales both the covariance and the market variance by
(√12)² = 12, so the ratio is unchanged. Loosely worded but true.

**No numerical or conceptual defect found.** Only the stale "Lesson 6 of 8" counter
(B-y2-cf-b-003).

---

## 3. `lesson-07-market-efficiency-factors.html`

### Recomputation log

**Simple example (autocorrelation test).** 1/√250 = 0.0632456 ✓ (page 0.0632);
t = 0.06/0.0632456 = 0.94868 ✓ (page 0.949); ρ̂² = 0.0036 = 0.36% ✓; |t| < 1.96 → fail to
reject ✓.

**Intermediate example (fund alpha).** α̂ = 0.80 − 1.1(0.50) = 0.25 ✓;
t = 0.25/0.11 = 2.27273 ✓ (page 2.27); scipy t₀.₉₇₅,₅₈ = 2.00172 ✓ ("2.00");
12 × 0.25 = 3.0 ✓; 1.0025¹² − 1 = 0.0304160 → 3.04% ✓; IR = 0.25/1.8 = 0.138889 ✓;
× √12 = 0.481125 → 0.48 ✓.

**Difficult example (two-factor regression by hand).** I re-estimated with
`numpy.linalg.lstsq` on the design matrix [1, f_M, f_V]:

| Claim | Recomputed | Verdict |
|---|---|---|
| f̄_M = 1, f̄_V = 0.5, r̄ = 1.7 | 1.0, 0.5, 1.7 | ✓ |
| d_M, d_V, d_r as listed | identical | ✓ |
| S_MM = 28, S_VV = 12, S_MV = 0 | 28, 12, 0 (exactly) | ✓ |
| S_Mr = 33.6, S_Vr = 7.2 (term-by-term as printed) | 33.6, 7.2 | ✓ |
| β̂_M = 1.2, β̂_V = 0.6, α̂ = 0.2 | lstsq coef = [0.2, 1.2, 0.6] | ✓ |
| fitted (1.7,−1.3,4.7,−0.1,−0.7,5.9) | identical | ✓ |
| residuals (−0.2,0.4,0.4,−0.2,−0.2,−0.2), Σ = 0 | identical | ✓ |
| SSR = 0.48, SST = 45.12, R² = 0.989 | 0.48, 45.12, 0.98936 | ✓ |
| s² = 0.48/3 = 0.16; SE = 0.076 and 0.115 | 0.16; 0.0755929, 0.1154701 | ✓ |
| t = 15.9 and 5.2 | 15.8745, 5.19615 | ✓ |

The claim that orthogonal regressors (S_MV = 0) make each multiple-regression slope equal
its simple-regression slope is correct, and it is verified here by the lstsq output.

**Applied EFDS example (event study).**

| Claim | Recomputed | Verdict |
|---|---|---|
| E[r] = 0.53, −0.67, 0.29 | 0.53, −0.67, 0.29 | ✓ |
| AR = 0.37, 3.77, −0.59 | identical | ✓ |
| CAR = 3.55 | 3.55 | ✓ |
| SE(CAR) = 0.9√3 = 1.559 | 1.5588457 | ✓ |
| t = 3.55/1.559 = 2.28 > 1.96 | 2.27733 | ✓ |
| day +1 t = −0.59/0.9 = −0.66 | −0.65556 | ✓ |

**Solutions 1–5**

| Solution | Claim | Recomputed | Verdict |
|---|---|---|---|
| 1 | (a) weak, (b) semi-strong, (c) strong only, (d) supports efficiency, (e) supports semi-strong | agrees with my own classification of all five | ✓ |
| 2 | 1/√625 = 0.04; t = −2.0; reject | 0.04, −2.0 | ✓ |
| 2 | ρ₁² = 0.0064 = 0.64% | 0.0064 | ✓ |
| 3 | α̂ = 0.90 − 1.3(0.55) = 0.185 | 0.185 | ✓ |
| 3 | t = 1.54 < 1.98 (118 df) | 1.54167; scipy crit 1.98027 | ✓ |
| 3 | annualised 2.22%; IR = 0.1233 → 0.43 | 2.22, 0.123333, 0.427239 | ✓ |
| 4 | 1.1(5.5) = 6.05; 0.4(3) = 1.2; E[R] = 9.25%; CAPM-only 8.05; α_CAPM = 1.2 | 6.05, 1.2, 9.25, 8.05 | ✓ |
| 5 | AR = 1.2 and 0.4; CAR = 1.6; SE = 0.8√2 = 1.131; t = 1.41 | 1.2, 0.4, 1.6, 1.131371, 1.41421 | ✓ |

### Quiz `y2-cf-l07-check` — solved independently, then compared

| # | My independent answer | Stored key | Match |
|---|---|---|---|
| 1 | semi-strong (and strong, whose set contains it) → index 1 | 1 | ✓ |
| 2 | 1.1 − 0.9(0.6) = 0.56 | 0.56 | ✓ |
| 3 | joint-hypothesis definition → index 1 | 1 | ✓ |
| 4 | SE = 1/20 = 0.05; t = 0.10/0.05 = 2.0 | 2 (tol 0.01) | ✓ |
| 5 | multiple testing / data-snooping → index 1 | 1 | ✓ |

Explanation internal agreement checked: Q4's ρ̂² = 0.01 = "1 per cent" ✓; Q5's "200 × 0.05 ≈
10 expected false positives" ✓.

Checked and **not** a defect: Q3's `patterns` array is
`["probability-misinterpretation", null, null, "conditions-ignored"]` — two nulls, one of
which sits on a *wrong* choice (index 2). `js/quiz.js:124` reads
`pattern = q.patterns[given] || null`, and the schema comment at `js/quiz.js:20` shows the
wrong-choice diagnosis is explicitly optional (`[null, null, "sign-error"]`). A null on a
distractor simply logs no mistake pattern. Legal, not a defect.

### Conceptual review

The three EMH forms and their information sets, the "act of exploiting a pattern erases it"
intuition, the joint hypothesis statement, the factor-model definition (Fama–French SMB/HML
described correctly), the statistical-vs-economic significance point, survivorship and
look-ahead bias, the post-earnings-announcement-drift discussion, and the data-snooping
diagnosis are all accurate. Practice Q2's "twelve years of weekly returns (n = 625)" is
fine (12 × 52.14 ≈ 626); n was chosen so 1/√n = 0.04 exactly.

**No numerical or conceptual defect found.** Only the stale "Lesson 7 of 8" counter
(B-y2-cf-b-004).

---

## 4. `lesson-08-python-portfolio-analytics.html`

Every code block was written to disk and executed under `python3`. The eight
`expected-output` blocks were compared line by line.

| Block | Executed output vs stored `expected-output` |
|---|---|
| Simple example (prices → returns) | **identical**, all 7 printed lines |
| Intermediate (two-asset moments) | **identical**, all 5 lines |
| GMV by Gaussian elimination | **identical**, all 5 lines |
| Applied 12-month three-asset report | **identical**, all 11 lines |
| Small task (`simple_returns`) | **identical**, 4 lines |
| Medium task (50/40/10 portfolio) | **identical**, 3 lines |
| Challenge task (grid vs closed form) | **identical**, 2 lines |
| Debugging task (fixed script) | **identical**, 2 lines |

### Hand-calculation cross-checks

**Simple example.** 102/100−1 = 0.02, ln = 0.019803 ✓; −0.029412 / −0.029853 ✓;
+0.060606 / +0.058841 ✓; −0.009524 / −0.009569 ✓. Prose claim that the simple returns sum
to 0.04167 ≠ 0.04: my sum is 0.0416705 ✓. Σℓ = ln 1.04 = 0.039221 ✓.

**Intermediate example.** r̄_A = 1, r̄_B = 0.5 ✓; deviations and squares as listed
(Σ 22 and 8.5) ✓; s_A² = 4.4, s_A = 2.0976 ✓; s_B² = 1.7, s_B = 1.3038 ✓;
cross-products = −8.5, s_AB = −1.7 ✓; ρ̂ = −1.7/(2.0976×1.3038) = −0.62163 ✓;
portfolio mean 0.8 ✓; variance 1.584 + 0.272 − 0.816 = 1.04 ✓; sd 1.0198 ✓;
weighted-average sd 1.7801 ✓.

**Difficult example (GMV).** I solved Σz = 1 independently: z = (63/272, 5/68, 29/544).
Every hand step on the page reproduces: 35z₂ + 8z₃ = 3 ✓; 68z₂ = 5 ✓; z₃ = 29/544 ✓;
z₁ = 63/272 ✓; common denominator 544 gives (126, 40, 29)/544 summing to 195/544 ✓;
w = (126, 40, 29)/195 = (0.646154, 0.205128, 0.148718) ✓; σ²_GMV = 544/195 = 2.789744 ✓;
sd = 1.670253 ✓; × √12 = 5.7859 ✓; decimals 0.231618 / 0.073529 / 0.053309 ✓; below the
least-volatile asset (√4 = 2) ✓.

**Applied example prose.** Sharpes 0.73 / 0.39 / 0.64 and EW 1.01 ✓ (from the executed
run); equity–bond correlation −0.237 → "−0.24" ✓; naive average of the three annualised
volatilities = (12.42 + 2.83 + 9.00)/3 = 8.0818 → "8.08%" ✓ and 5.30 is 34% below it
("about a third") ✓; final wealth 1.0788 → "7.88 per cent year" vs 12 × mean = 7.73% ✓;
MDD 2.22% ✓; SE of an annualised mean from one year = the full 12.4 pp annualised vol ✓.

**Solutions 1–5.**

| Solution | Claim | Recomputed | Verdict |
|---|---|---|---|
| 1 | 21.50/20 − 1 = 0.075; 20.64/21.50 − 1 = −0.04 | 0.075, −0.04 exactly | ✓ |
| 1 | ln 1.075 = 0.072321; ln 0.96 = −0.040822 | 0.07232066, −0.04082199 | ✓ |
| 1 | total 0.032; 1.075 × 0.96 = 1.032; Σℓ = 0.031499 = ln 1.032 | 0.031498667 both ways | ✓ |
| 2 | σ_AB = 3; σ_p² = 6.25 + 1 + 1.5 = 8.75; σ_p = 2.958 | 8.75, 2.9580399 | ✓ |
| 3 | w* = 1/23 = 0.0435; σ_p² = 2093/529 = 3.9565; σ_p = 1.989 | 0.0434783, 3.9565217, 1.9891007 | ✓ |
| 4 | SR_m = 0.32; × √12 = 1.109; check 9.6/8.6603 = 1.109 | 0.32, 1.1085125 both routes | ✓ |
| 5 | β = 0.0006/0.0004 = 1.5 | 1.5 | ✓ |

**Challenge task prose.** grid w = 0.35 with sd 0.6955 ✓; closed form
w* = 3.4/9.5 = 0.357895 with sd 0.6951 ✓; both asset sds 2.0976 and 1.3038 → "2.10 and
1.30" ✓; the float-accumulation note about the `1.0000001` bound is correct.

**Debugging task.** Bug 1 (IndexError from `range(len(prices))` with `prices[t+1]`) —
confirmed by execution. Bug 2 (× 12 instead of × √12) — correct. Fixed output
`[0.04, -0.0288, 0.0693, 0.0185]` and 14.32% reproduced exactly; the prose "monthly sd
4.13%", "4.13 × √12 = 14.32%" and "buggy 4.13 × 12 = 49.6%" all check out (4.13492%,
14.3238%, 49.619%); compounding to 110/100 = 1.10 ✓.

### Quiz `y2-cf-l08-check` — solved independently, then compared

| # | My independent answer | Stored key | Match |
|---|---|---|---|
| 1 | 86/80 − 1 = 0.075 | 0.075 | ✓ |
| 2 | √(12 × 9) = √108 = 10.392 → index 1 | 1 | ✓ |
| 3 | n−1 for unbiasedness after estimating means → index 1 | 1 | ✓ |
| 4 | σ_AB = 12; var = 4 + 9 + 6 = 19; sd = 4.3589 | 4.36 (tol 0.02) | ✓ |
| 5 | log returns add over time → index 1 | 1 | ✓ |

Distractor arithmetic checked: Q2's √108 = 10.3923 ✓ and "annual variance 108 %²" ✓;
Q4's "forgetting the factor 2 gives 16, sd 4" ✓ (4 + 9 + 3 = 16). Q3's explanation carries
one imprecision — see B-y2-cf-b-005.

### Conceptual review

Simple-vs-log return properties (log adds across time, simple aggregates across a
portfolio), the n−1 divisor, GMV algebra, the annualisation scaling table
(mean ∝ T, variance ∝ T, sd ∝ √T, Sharpe ∝ √T), drawdown on the compounded wealth path,
and the pandas/NumPy `ddof` warning are all correct.

**Defects**: the stale "Lesson 8 of 8" + "final lesson of the module" navigation
(B-y2-cf-b-002) and the covariance-bias wording in quiz Q3 (B-y2-cf-b-005).

---

## Findings

### B-y2-cf-b-001 — `lesson-01`, Applied EFDS example, Step 2 — wrong cross-term named for the Fisher approximation error
**Severity: medium · confirmed-defect · fixIsObvious: false**

The page states, correctly, that i − π = 2.5% overstates the exact real return
2.4155% "by about 0.085 percentage points", and then explains why:

> expanding the exact relation, 1+r_real = (1+i)(1+π)^{-1} ≈ (1+i)(1−π) = 1 + i − π − iπ,
> so the approximation drops the cross-term iπ = 0.06 × 0.035 = 0.0021, scaled by the
> deflator.

The named term does not reproduce the stated gap:

* actual gap = (i − π) − (i − π)/(1 + π) = 0.025 − 0.0241546 = **0.00084541** (0.0845 pp) ✓ as stated;
* iπ = **0.0021** (0.21 pp) — 2.5× too large;
* iπ "scaled by the deflator" = 0.0021/1.035 = **0.0020290** (0.20 pp) — still 2.4× too large.

The correct cross-term is r_real·π, not iπ. From (1+i) = (1+r)(1+π) we get
i = r + π + rπ, hence i − π = r(1+π) and r = (i−π)/(1+π); the approximation r ≈ i − π drops
**rπ = 0.0241546 × 0.035 = 0.00084541**, which equals the stated 0.0845 pp exactly.
(The page's own expansion route, r ≈ i − π − iπ = 2.29%, actually *under*shoots the exact
2.4155% by 0.126 pp, because (1+π)⁻¹ ≈ 1 − π drops π² as well — so the box's chain of
approximations is internally inconsistent with its own conclusion in both magnitude and,
for the two-term version, sign of the error.)

A learner following the stated mechanism cannot recover the stated number. The rest of the
Fisher section (exact rate, deflation, cross-check at the real rate, tax caveat) is
correct.

Proposed replacement for the explanatory clause (needs a second opinion because it rewrites
a derivation):

> old: `Why: expanding the exact relation, \(1+r_{\text{real}} = (1+i)(1+\pi)^{-1} \approx (1+i)(1-\pi) = 1 + i - \pi - i\pi\), so the approximation drops the cross-term \(i\pi = 0.06 \times 0.035 = 0.0021\), scaled by the deflator.`
> new: `Why: the exact relation rearranges to \(i = r_{\text{real}} + \pi + r_{\text{real}}\pi\), so \(i - \pi = r_{\text{real}}(1+\pi)\). The approximation \(r_{\text{real}} \approx i - \pi\) therefore drops the cross-term \(r_{\text{real}}\pi = 0.0241546 \times 0.035 = 0.000845\) — exactly the 0.0845-point overstatement above.`

### B-y2-cf-b-002 — `lesson-08` declares itself the last lesson of a module that has nine
**Severity: medium · confirmed-defect · fixIsObvious: false**

`lesson-08` line 24: `Lesson 8 of 8`, and line 560: "This is the final lesson of the module
— return to the … hub". But the module has **nine** lessons:

* `content/year-2/corporate-finance-and-capital-markets.html` lines 63–65 list
  `lesson-09-payout-capital-structure.html` as the ninth item under "Lessons in recommended
  order";
* `data/generated.js:5341` pushes `y2-cf-l09` ("Payout policy and capital structure",
  application, 60 min) onto the module's lessons array;
* `content/year-2/corporate-finance/lesson-09-payout-capital-structure.html` exists with a
  full quiz `y2-cf-l09-check`.

A learner who follows the page's Next-action text stops one lesson early; the Next-action
paragraph also offers no forward link to lesson 9 (it only links backwards and to the hub).
Fix requires rewording the paragraph and adding the forward link, so it is not a mechanical
substitution.

Note for the fixer: the hub itself still says "Take … the end-of-module quiz after Lesson 8"
(same file, line 68), so the module-structure story needs settling in one place before the
page text is edited.

### B-y2-cf-b-003 — `lesson-06` lesson counter says "of 8"
**Severity: low · confirmed-defect · fixIsObvious: false**

Line 24: `Corporate Finance and Capital Markets · Lesson 6 of 8 · ~60 minutes`. The module
contains nine lessons (evidence as in B-y2-cf-b-002). `~60 minutes` agrees with
`estMinutes: 60` in `data/generated.js`, so only the denominator is stale. Marked
non-obvious only because it shares the unresolved "is l09 part of the module?" question
with B-y2-cf-b-002 — the arithmetic itself is not in doubt.

### B-y2-cf-b-004 — `lesson-07` lesson counter says "of 8"
**Severity: low · confirmed-defect · fixIsObvious: false**

Line 24: `Corporate Finance and Capital Markets · Lesson 7 of 8 · ~60 minutes`. Same
evidence and same caveat as B-y2-cf-b-003. (`lesson-05-portfolio-theory.html` line 24 has
the same "of 8" and is outside this batch — flagging it so the fix is done as one sweep.)

### B-y2-cf-b-005 — `lesson-08` quiz Q3 explanation: covariance bias described as "too small" rather than "toward zero"
**Severity: low · optional-improvement · fixIsObvious: false**

The stored explanation reads: "Deviations are measured from the estimated means rather than
the true ones, which makes the raw average of products systematically too small; dividing
by n−1 instead of n exactly undoes that bias."

The unbiasedness claim and the answer key (index 1) are correct. But the *direction* claim
holds only for variances and positive covariances: E[(1/n)Σ(x−x̄)(y−ȳ)] = ((n−1)/n)σ_xy, so
the n-divisor estimator is biased **toward zero**, not downward. This lesson's own
intermediate example has σ̂_AB = −1.7 with n−1; with n the value would be −8.5/6 = −1.4167,
which is *larger*, not smaller. Since that negative covariance is the pedagogical centrepiece
of the page (it is what produces the diversification gap), a learner who takes "too small"
literally and applies it to the worked example gets the direction backwards.

Suggested wording: "…makes the raw average of products systematically too small **in
magnitude** (biased toward zero); dividing by n−1 …".

### B-y2-cf-b-006 — `lesson-01` tells the learner to log a topic the lesson metadata does not list
**Severity: low · optional-improvement · fixIsObvious: false**

The page says "This lesson applies the plan topics **sequences-series** and
**quant-finance-applications**" (line 30) and "log this session against
**sequences-series** and **quant-finance-applications**" (line 276). But
`data/generated.js:5165` gives `y2-cf-l01` `appliesTopics: ["quant-finance-applications"]`
only, and `required: [{topic: "algebra", level: 3}]` — no `sequences-series` entry, despite
the page's Prerequisites asking for "sequences and series at level 2 or better".

`js/engine.js:93` and `js/engine.js:238` use `appliesTopics` for the readiness reason text
and for recommendation scoring, so the lesson never scores or explains itself as applying
sequences-series even though the page says it does. Content is not wrong; the metadata and
the prose disagree. (Lesson 02 by contrast lists `sequences-series` in both `required` and
`appliesTopics`.) Fixing means deciding whether to add `sequences-series` to l01's
`appliesTopics`/`recommended` or to soften the prose — a judgement call, hence not obvious.

---

## Checked and explicitly NOT reported as defects

* `&lt;` inside KaTeX on lessons 01 and 06 (e.g. `\beta &lt; 0`, the ordering display in
  lesson 01's difficult example) — correct per FIX-01.
* `&lt;` inside `<code>`/`<pre>` blocks on lesson 08 (`{name:&lt;9}`, `while w &lt;= 1.0000001`,
  `if s &lt; best_sd`) — correct HTML escaping; the executed code behaves as printed.
* Lesson 01's "daily compounding already within 3p of the limit" — true gap £0.0333 (3.3p),
  and exactly 3p on the 2-dp figures the block prints. Consistent rounding.
* Lesson 06's "the √12s would cancel anyway" — correct: annualising both volatilities by
  √12 scales covariance and market variance alike, leaving beta unchanged.
* Lesson 07 quiz Q3's `patterns` array carrying a `null` on a wrong choice — permitted by
  the schema (`js/quiz.js:20`, `js/quiz.js:124`); it just logs no mistake pattern.
* Lesson 07 practice Q2's "twelve years of weekly returns (n = 625)" — 12 × 52.14 ≈ 626;
  625 is chosen so 1/√n = 0.04 exactly. A deliberate, harmless round number.
* Lesson 01's missing `<p class="lesson-meta">` line (lessons 05–08 have one) — presentation
  consistency, not subject matter.
* All 8 relative-link targets across the four pages resolve to existing files.

## Counts

* Pages verified end to end: **4**
* Quiz questions solved independently before reading the key: **20** (5 per page)
* Disagreements with stored answer keys: **0**
* Code blocks executed: **10**; `expected-output` blocks compared: **8**; mismatches: **0**
* Individual numeric claims recomputed: ~285
* Findings: 4 confirmed-defect (1 medium content, 1 medium navigation, 2 low navigation),
  2 optional-improvement
