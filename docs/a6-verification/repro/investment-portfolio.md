# A6 independent reproduction audit — scope `investment-portfolio`

Auditor: independent reproduction pass. Read-only over all content, data, js and tools.
All arithmetic below was recomputed from the questions' own stated premises with `python3`;
no verifier arithmetic was copied. Every quoted passage was read from the current file on disk
(located by content via `grep`, not by the finding's line numbers).

Files in scope:

- `content/year-3/investment-and-portfolio-management/lesson-01-portfolio-mathematics-matrix-form.html`
- `content/year-3/investment-and-portfolio-management/lesson-03-capm-factors-alpha-beta.html`
- `content/year-3/investment-and-portfolio-management/lesson-04-estimation-error-shrinkage-costs.html`
- `content/year-3/investment-and-portfolio-management/lesson-05-fixed-income-risk-var-attribution.html`
- `data/parts/module-y3-investment-and-portfolio-management.qbank.js`
- `data/parts/assessments-y3-investment-and-portfolio-management-extra.js`

**FIX-01 note.** None of the eleven findings in this scope concerns a raw `<` inside KaTeX, so
FIX-01 is not implicated in any of them. (Incidentally, lesson 1 line 130 still carries raw
`<` in `\(\sigma_{AB}<\sigma_B^2\)`, `\(\rho\sigma_A<\sigma_B\)` and `\(\rho<0.8\)`; these are
`<` followed by `\` or a digit, which no HTML parser reads as a tag start, and line 204 shows
the genuinely hazardous `<` before a letter already escaped as `\sum_{i&lt;j}`. Consistent with
FIX-01 having targeted only the hazardous class. Out of scope; not reported as a defect.)

**Summary of verdicts**

| id | severity | classification |
|---|---|---|
| A6-INVEST-001 | medium | confirmed-defect |
| A6-INVEST-002 | medium | confirmed-defect |
| A6-INVEST-003 | low | confirmed-defect |
| A6-INVEST-004 | low | confirmed-defect |
| A6-INVEST-005 | low | confirmed-defect |
| A6-INVEST-006 | low | confirmed-defect |
| A6-INVEST-007 | low | confirmed-defect |
| A6-INVEST-008 | low | confirmed-defect |
| A6-INVEST-009 | low | confirmed-defect |
| A6-INVEST-010 | medium | confirmed-defect |
| A6-INVEST-011 | trivial | confirmed-defect (two sites, four figures) |

All eleven reproduce. None is a false positive, none is already fixed, none is a tooling defect.
That is an unusually clean batch, so each entry below records the independent computation in
full so the aggregate can be audited.

---

## A6-INVEST-001 — "volatility of 83.8%" in the Common-mistakes box

**Severity:** medium · **Classification: confirmed-defect**

### What is on disk now

`lesson-01-portfolio-mathematics-matrix-form.html`, line 458:

> (i) Feeding a correlation matrix into \(\mathbf{w}^\top\Sigma\mathbf{w}\) without the conversion
> \(\sigma_{ij}=\rho_{ij}\sigma_i\sigma_j\) — the debugging task above, which produced a
> "volatility" of \(83.8\%\).

The debugging task it refers to is on the same page. Its code (line ~421) and its stated output
(line ~437) are:

```
C  = np.array([[1.0, 0.7, -0.2],
               [0.7, 1.0, -0.1],
               [-0.2, -0.1, 1.0]])
w = np.array([0.5, 0.3, 0.2])
var_p = w @ C @ w                      # <-- suspect line
```
```
  'variance' 0.538000
  'sigma_p'  0.733485
  weighted-average volatility 0.152000
```

and the task's own solution (line 448) says "the reported volatility of \(73.35\%\) exceeds the
weighted-average volatility of \(15.2\%\) by a factor of \(4.83\)".

### My computation

```
w @ C @ w              = 0.538
sqrt(0.538)            = 0.73348483283569   -> 73.35 %
w @ sd  (sd=.16,.20,.06) = 0.152
0.733485 / 0.152       = 4.825558           -> 4.83
correct sqrt(w'Σw)     = 0.12781236         -> 12.781 %
```

### Verdict

Reproduced. The broken block's "volatility" is 73.35%, and both the printed lab output and the
solution paragraph on the same page say so. `83.8%` matches nothing: no plausible variant of the
quadratic form yields 0.838 (that would need a "variance" of 0.702). It is an isolated slip in
the Common-mistakes box.

`83.8` occurs exactly once in the file (checked with `grep -oF`), so the replacement is unique.

### Minimal edit

- file: `content/year-3/investment-and-portfolio-management/lesson-01-portfolio-mathematics-matrix-form.html`
- old: `a "volatility" of \(83.8\%\)`
- new: `a "volatility" of \(73.35\%\)`

---

## A6-INVEST-002 — Kupiec statistic stated as 7.73

**Severity:** medium · **Classification: confirmed-defect**

### What is on disk now

`data/parts/module-y3-investment-and-portfolio-management.qbank.js`, line 398:

> `q: "A risk report shows 12 VaR exceptions over 500 days for a 99% model. The Kupiec
> proportion-of-failures statistic is 7.73 against a 5% critical value of 3.84. The correct
> conclusion is:"`

Its own `explain` field (line 403) cites `\(\Pr(X\ge12)=0.005208\)`, `LR=3.91` for 10 exceptions
and `LR=1.54` for 8.

`lesson-05-fixed-income-risk-var-attribution.html` line 317 states the same statistic for the same
data as `7.110710`, p-value `0.007662`.

### My computation

Using the formula printed on the lesson page,
\(LR_{uc}=-2\ln[(1-p)^{n-x}p^{x}]+2\ln[(1-x/n)^{n-x}(x/n)^{x}]\):

```
n=500, x=12, p=0.01  -> LR = 7.110709542123487 ,  p-value 0.00766248
n=500, x=10          -> LR = 3.913619576461244 ,  p-value 0.04789634   (page says 3.91 / 3.913620)
n=500, x=8           -> LR = 1.538276728771692 ,  p-value 0.21487449   (page says 1.54 / 1.538277)
chi2_1 95% critical  -> 3.8414588
exact binomial P(X>=12) = 0.005208044                                   (page says 0.005208)
```

Variants that could conceivably have produced 7.73 — none does:

```
n=250,x=12 -> 19.016186   n=500,x=11 ->  5.419085   n=500,x=13 -> 8.973293
n=250,x=11 -> 15.890620   n=250,x=13 -> 22.317015
binomial score (12-5)^2/(500*0.01*0.99) = 9.898990
```

### Verdict

Reproduced. 7.73 is unattainable; the correct figure is 7.11 and the rest of the item (the
`answer: 1` index, the "reject on frequency grounds but say nothing about clustering" conclusion,
the comparison LRs in `explain`) is right either way. `7.73` occurs once in the file.

### Minimal edit

- file: `data/parts/module-y3-investment-and-portfolio-management.qbank.js`
- old: `The Kupiec proportion-of-failures statistic is 7.73 against a 5% critical value of 3.84.`
- new: `The Kupiec proportion-of-failures statistic is 7.11 against a 5% critical value of 3.84.`

---

## A6-INVEST-003 — 99.9% simulated \(t_4\) VaR in the fat-tail table

**Severity:** low · **Classification: confirmed-defect**

### What is on disk now

`lesson-05-fixed-income-risk-var-attribution.html`, line 310 (99.9% row):

> `<tr><td>99.9%</td><td>£218,004.88</td><td>£357,826.05</td><td>£358,589.99</td><td>1.6414</td>…`

The page's own lab output, line 497:

> `99.9%  normal VaR £218,004.88  t VaR £357,826.05 (simulated £357,858.71)  ratio 1.6414 | …`

### My computation

I re-ran the page's blocks 3 and 4 verbatim (seed chain `default_rng(31415)`, block 4 consuming
the RNG after block 3's 1,000 + 1,000,000 normal draws, then 2,000,000 paths). Script:
`/private/tmp/.../scratchpad/repro_l05.py`. Output reproduced the page's expected-output blocks
**exactly, digit for digit**, including:

```
  simulated t sd £70,582.29 against the normal sd £70,546.44
   95.0%  ... t VaR £106,344.76 (simulated £106,383.47) ...
   99.0%  ... t VaR £186,912.22 (simulated £186,917.25) ...
   99.9%  ... t VaR £357,826.05 (simulated £357,858.71) ... t ES £483,186.05 (simulated £480,140.36)
```

So the figure the page's code actually produces at 99.9% is **£357,858.71**, not £358,589.99
(£731.28 too high). The 95% and 99% simulated VaR cells and all three simulated ES cells in the
table match my run exactly; only this one cell is wrong.

### Verdict

Reproduced, and by an exact re-run of the seeded simulation rather than by inference.
`358,589.99` occurs once in the file.

### Minimal edit

- file: `content/year-3/investment-and-portfolio-management/lesson-05-fixed-income-risk-var-attribution.html`
- old: `<td>£357,826.05</td><td>£358,589.99</td>`
- new: `<td>£357,826.05</td><td>£357,858.71</td>`

---

## A6-INVEST-004 — supplied \(\mathbf{x}\) in timed paper 2, question 1(c)

**Severity:** low · **Classification: confirmed-defect**

### What is on disk now

`data/parts/assessments-y3-investment-and-portfolio-management-extra.js`, line 38 (question) and
line 54 (worked solution), paper `ps-y3-investment-and-portfolio-management-timed-2`:

> (c) The solution of \(\boldsymbol\Sigma\mathbf{x}=\mathbf{1}\) is
> \(\mathbf{x}=(0.00633246,\,0.00095574,\,0.00053860)\).

> Its entries sum to \(0.00633246+0.00095574+0.00053860=0.00782680\). Dividing,
> \(\mathbf{w}=(0.808977,\ 0.122129,\ 0.068894)\)…

Stated inputs: \(\sigma=(12\%,20\%,30\%)\), \(\rho_{12}=0.30,\rho_{13}=0.10,\rho_{23}=0.50\), so
the mark scheme's \(\Sigma=\begin{pmatrix}144&72&36\\72&400&300\\36&300&900\end{pmatrix}\) (%²).

### My computation

```
x = solve(Σ, 1)   = (0.0063316993, 0.0009558824, 0.0005392157)
sum               =  0.0078267974          -> 0.00782680   (page's 1'x is CORRECT)
w = x/sum         = (0.808977, 0.122129, 0.068894)          (matches the mark scheme exactly)
1/sum             = 127.766180 %²  -> vol 11.303370 %       (matches)
w'μ               = 4.710856 %                              (matches)

residual check on the PRINTED x:
Σ @ (0.00633246, 0.00095574, 0.00053860) = (1.00007712, 0.99981312, 0.99943056)   ≠ 1
w from the printed x = (0.809074, 0.122111, 0.068815)       ≠ (0.808977, 0.122129, 0.068894)
```

### Verdict

Reproduced. The supplied \(\mathbf{x}\) is not the solution of \(\Sigma\mathbf{x}=\mathbf{1}\)
(residuals up to 5.7×10⁻⁴), while every downstream figure in the mark scheme is derived from the
*true* solution. The component errors happen to cancel in the sum, which is why `0.00782680` and
the variance `127.766180 %²` are right. A candidate following the instruction "work to six decimal
places" and normalising the printed vector gets \(w_1=0.809074\) against a mark scheme of
`0.808977` — a visible disagreement at the fourth decimal.

Each of the three components appears twice in the file (question and solution); both sites need
the same substitution. Substituting the corrected components leaves the printed sum unchanged:
0.00633170 + 0.00095588 + 0.00053922 = 0.00782680 ✓.

### Minimal edit (two sites, same file)

- file: `data/parts/assessments-y3-investment-and-portfolio-management-extra.js`
- old (site 1, line 38): `\\(\\mathbf{x}=(0.00633246,\\,0.00095574,\\,0.00053860)\\)`
- new: `\\(\\mathbf{x}=(0.00633170,\\,0.00095588,\\,0.00053922)\\)`
- old (site 2, line 54): `\\(0.00633246+0.00095574+0.00053860=0.00782680\\)`
- new: `\\(0.00633170+0.00095588+0.00053922=0.00782680\\)`

---

## A6-INVEST-005 — supplied \(\mathbf{x}\) in timed paper 2, question 2(b)

**Severity:** low · **Classification: confirmed-defect**

### What is on disk now

Same file, line 39 (question), line 46 (mark scheme), line 57 (worked solution):

> (b) The solution of \(\boldsymbol\Sigma\mathbf{x}=\mathbf{e}\) is
> \(\mathbf{x}=(0.01829231,\,0.01460633)\).

> M1 for \(\mathbf{1}^{\top}\mathbf{x}=0.03289864\) and \(\mathbf{w}=(0.556021,0.443979)\);
> A1 for excess return \(6.775918\%\) and volatility \(13.928992\%\); A1 for Sharpe \(0.486461\).

Stated inputs: excess returns \(e=(5\%,9\%)\), volatilities (14%, 22%), \(\rho=0.25\), so
\(\Sigma=\begin{pmatrix}196&77\\77&484\end{pmatrix}\) (%²) — as the mark scheme itself states.

### My computation

```
x = solve(Σ, e)  = (0.0194186766, 0.0155057064)
1'x              =  0.0349243830   -> 0.03492438      (page says 0.03289864)
Σ @ (0.01829231, 0.01460633) = (4.70998017, 8.47797159)   ≠ (5, 9)
true_x / stated_x = (1.06157596, 1.06157443)   -> the stated vector is the truth / 1.0615756

decisive cross-check — the mark scheme's own Sharpe ratio is sqrt(e'Σ⁻¹e):
  e · true_x   = 0.23664474  -> sqrt = 0.486461   == the mark scheme's 0.486461  ✓
  e · stated_x = 0.22291852  -> sqrt = 0.472142   ✗

normalised weights are scale-invariant, so both give w = (0.556021, 0.443979);
w'Σw = 194.016725 %² -> 13.928989 %, w'e = 6.775916 % — the mark scheme's downstream figures.
```

### Verdict

Reproduced, and the Sharpe cross-check settles it: `0.486461` can only come from the true
\(\mathbf{x}\). The printed vector is proportional to the truth, so it corrupts nothing
downstream, but it is inconsistent with the \(\Sigma\) and \(\mathbf{e}\) printed two lines
above it, and the stated \(1^\top x\) is correspondingly wrong. A candidate who verifies the
supplied datum (which a well-taught candidate will) finds it false.

`0.01829231`, `0.01460633` and `0.03289864` each occur twice in the file; all sites need editing.

### Minimal edit (three substitutions, same file)

- file: `data/parts/assessments-y3-investment-and-portfolio-management-extra.js`
- old (line 39): `\\(\\mathbf{x}=(0.01829231,\\,0.01460633)\\)`
- new: `\\(\\mathbf{x}=(0.01941868,\\,0.01550571)\\)`
- old (line 57): `\\mathbf{x}=(0.01829231,0.01460633)\\), whose entries sum to \\(0.03289864\\)`
- new: `\\mathbf{x}=(0.01941868,0.01550571)\\), whose entries sum to \\(0.03492438\\)`
  (no leading `\\(` here — on line 57 the fragment is preceded by `\\boldsymbol\\Sigma^{-1}\\mathbf{e}=`)
- old (line 46): `M1 for \\(\\mathbf{1}^{\\top}\\mathbf{x}=0.03289864\\)`
- new: `M1 for \\(\\mathbf{1}^{\\top}\\mathbf{x}=0.03492438\\)`

---

## A6-INVEST-006 — "dropping the correlation term gives £171,690 … 4.6%"

**Severity:** low · **Classification: confirmed-defect**

### What is on disk now

`lesson-05-fixed-income-risk-var-attribution.html`, confidence check
`y3-investment-and-portfolio-management-l05-check`, question 1 `explain` (line 740):

> Variance \(=(6\times0.0120)^2+(4\times0.0035)^2+2(6)(4)(-8.4\times10^{-6})=0.005184+0.000196-0.000403=0.0049768\)
> (£m)², so \(\sigma=£70{,}546.44\). VaR \(=2.326348\times70{,}546.44=£164{,}115.56\).
> **Dropping the correlation term gives £171,690 and over-states the risk by 4.6%**;
> a million-path Monte Carlo on the same distribution returns £164,075.84, confirming the figure.

### My computation

```
true variance   = 0.072^2 + 0.014^2 + 2*6*4*(-8.4e-6) = 0.0049768   (£m)²
sigma           = £70,546.4386
VaR99           = 2.3263479 * 70,546.4386 = £164,115.5575           (page: £164,115.56  ✓)

variance without the correlation term = 0.005184 + 0.000196 = 0.005380
sigma_nc        = £73,348.4833
VaR_nc          = £170,634.0882
overstatement   = 170,634.0882/164,115.5575 - 1 = 0.0397192 -> 3.97 %  (≈ 4.0 %)
```

The page's £171,690 corresponds to \(\sigma=£73{,}802.6\), i.e. a variance of 0.0054469 — which
is not obtainable from these inputs by any of the natural slips (dropping the term gives 0.005380;
sign-flipping it gives 0.0057828 → £183,155). The two printed figures are internally consistent
with each other (171,690/164,115.56 − 1 = 4.615%), so a single wrong σ propagated to both.

### Verdict

Reproduced. Everything else in the item — `answer: 164116`, tolerance 60, σ = £70,546.44,
VaR = £164,115.56, the Monte Carlo cross-check £164,075.84 (which my re-run of block 3 also
reproduced exactly) — is correct.

### Minimal edit

- file: `content/year-3/investment-and-portfolio-management/lesson-05-fixed-income-risk-var-attribution.html`
- old: `Dropping the correlation term gives £171,690 and over-states the risk by 4.6%`
- new: `Dropping the correlation term gives £170,634 and over-states the risk by 4.0%`

---

## A6-INVEST-007 — 18.03% attributed to the wrong error mode

**Severity:** low · **Classification: confirmed-defect**

### What is on disk now

`lesson-01-portfolio-mathematics-matrix-form.html`, confidence check
`y3-investment-and-portfolio-management-l01-check`, question 1 `explain` (line 605):

> The covariance is \(0.4(0.30)(0.20)=0.024\). The three terms are \(0.25(0.09)=0.0225\),
> \(0.25(0.04)=0.01\) and \(2(0.5)(0.5)(0.024)=0.012\), summing to \(\sigma_p^2=0.0445\), so
> \(\sigma_p=\sqrt{0.0445}=0.210950\), that is \(21.10\%\). Answering \(25\%\) averages the
> volatilities…; **answering \(18.03\%\) drops the factor of two on the cross term.**

### My computation

σ_A = 0.30, σ_B = 0.20, ρ = 0.4, w = 0.5, σ_AB = 0.024.

```
full          0.0225 + 0.0100 + 0.0120 = 0.0445   -> sqrt = 0.21095023  -> 21.10 %   (answer ✓)
half the cross term (factor of two dropped)
              0.0225 + 0.0100 + 0.0060 = 0.0385   -> sqrt = 0.19621417  -> 19.62 %
cross term dropped ENTIRELY
              0.0225 + 0.0100          = 0.0325   -> sqrt = 0.18027756  -> 18.03 %
weighted average of volatilities                                        -> 25.00 %   (✓)
```

### Verdict

Reproduced. 18.03% is the *omit-the-covariance-entirely* answer; the *drop-the-factor-of-two*
answer is 19.62%. The two distinct error modes are conflated. Question 3 of the same check
distinguishes them correctly ("Omitting the doubling gives 0.014405; summing only the diagonal
gives 0.012425"), and the page's Common-mistakes box names "dropping the factor of two on the
cross terms" as a canonical `algebra-slip`, so the phrase is the page's house wording and the
number is the slip. Correcting the number is therefore the smaller and safer of the two possible
repairs. `18.03` occurs once in the file.

### Minimal edit

- file: `content/year-3/investment-and-portfolio-management/lesson-01-portfolio-mathematics-matrix-form.html`
- old: `answering \\(18.03\\%\\) drops the factor of two on the cross term`
- new: `answering \\(19.62\\%\\) drops the factor of two on the cross term`

(Equally valid alternative, not recommended because it changes more words: keep 18.03% and change
the clause to "drops the cross term altogether".)

---

## A6-INVEST-008 — CAPM alpha distractors misattributed

**Severity:** low · **Classification: confirmed-defect**

### What is on disk now

`lesson-03-capm-factors-alpha-beta.html`, confidence check
`y3-investment-and-portfolio-management-l03-check`, question 1 `explain` (line 703):

> The required return is \(r_f+\beta(\mathbb{E}[R_m]-r_f)=0.03+1.30(0.055)=0.03+0.0715=0.1015\),
> that is \(10.15\%\). Alpha is \(11.00-10.15=0.85\) percentage points.
> **Answering \(3.85\) applies beta to the whole market return rather than the premium;
> answering \(-0.15\) uses \(\beta=1.0\).**

Stated inputs: \(r_f=3\%\), premium 5.5%, β = 1.30, realised 11%. `answer: 0.85, tolerance: 0.02`.

### My computation

```
correct                      11 - (3 + 1.30*5.5)  = 11 - 10.15 = +0.85   (answer ✓)
forget to add r_f            11 -       1.30*5.5  = 11 -  7.15 = +3.85   <- this is 3.85
beta on whole market (8.5),
  r_f not re-added           11 -       1.30*8.5  = 11 - 11.05 = -0.05
beta on whole market,
  r_f also added             11 - (3 + 1.30*8.5)  = 11 - 14.05 = -3.05
use beta = 1.0               11 - (3 +  1.0*5.5)  = 11 -  8.50 = +2.50   <- the beta=1 answer
use beta = 1.0 on whole mkt  11 - (3 +  1.0*8.5)  = 11 - 11.50 = -0.50
```

I could not reconstruct −0.15 from any combination of these premises; the nearest reachable value
is −0.05.

### Verdict

Reproduced, and both halves of the sentence are wrong:

1. 3.85 is the *forgot the risk-free rate* error, not the *beta on the whole market return* error.
2. β = 1.0 gives +2.50, not −0.15; −0.15 corresponds to nothing.

The numeric `answer: 0.85` and tolerance are correct, so only the `explain` text is at fault.
The smallest repair that makes both clauses true keeps the sentence structure and changes one
phrase and one number.

### Minimal edit

- file: `content/year-3/investment-and-portfolio-management/lesson-03-capm-factors-alpha-beta.html`
- old: `Answering \\(3.85\\) applies beta to the whole market return rather than the premium; answering \\(-0.15\\) uses \\(\\beta=1.0\\).`
- new: `Answering \\(3.85\\) forgets to add the risk-free rate; answering \\(2.50\\) uses \\(\\beta=1.0\\).`

---

## A6-INVEST-009 — immunisation intermediates off in the sixth decimal (two sites)

**Severity:** low · **Classification: confirmed-defect**

### What is on disk now

`lesson-05-fixed-income-risk-var-attribution.html`, line 194 (Step 2 of "Immunisation, and how it fails"):

> Investing \(0.583333\times73.069021=£42.623929\)m in the short zero buys
> \(42.623929/0.888996=£47.945748\)m of face; investing \(0.416667\times73.069021=£30.445092\)m
> in the long zero buys \(30.445092/0.555265=£54.830491\)m of face.

and line 676 (Complete solutions, Solution 3(d)):

> assets \(=21.682440(1.04)^{-5}+29.557969(1.04)^{-20}=17.821206+13.490050=£31.311256\)m

### My computation

```
PV(liability) = 100 * 1.04^-8 = 73.069020500

(7/12) * PVL              = 42.623595292      page: 42.623929   (off by +3.34e-4)
0.583333 * 73.069021      = 42.623571227      (neither reading gives 42.623929)
(5/12) * PVL              = 30.445425208      page: 30.445092   (off by -3.33e-4)
0.416667 * 73.069021      = 30.445449773

exact face amounts:
  (7/12)*100*1.04^-5      = 47.945747894      page: 47.945748   ✓
  (5/12)*100*1.04^+7      = 54.830490801      page: 54.830491   ✓

but with the PRINTED intermediates:
  42.623929 / 0.888996    = 47.946142615      ≠ 47.945748  (off by £375)
  30.445092 / 0.555265    = 54.829841607      ≠ 54.830491  (off by £649)
with the corrected ones:
  42.623595 / 0.888996    = 47.945766910      (≈ 47.945748, residue from the rounded price)
  30.445425 / 0.555265    = 54.830441321

Solution 3(d):
  21.682440 * 1.04^-5     = 17.821385177      page: 17.821206  (off by -1.79e-4)
  29.557969 * 1.04^-20    = 13.489871208      page: 13.490050  (off by +1.79e-4)
  correct sum             = 31.311256385  -> 31.311256         page total ✓
  50 * 1.04^-12           = 31.229852479  -> 31.229852         page ✓ (surplus +0.081404 ✓)
```

### Verdict

Reproduced at **both** sites. In each pair the two components are displaced by equal and opposite
amounts, so the totals (73.069021 and 31.311256) and everything downstream — face amounts,
convexities, all the surpluses, the twist results, and the lab output at lines 423–428 which I
checked against the exact algebra — are correct. The defect is that the printed intermediates do
not reproduce the very next number in the same sentence: a student dividing the printed
`42.623929` by `0.888996` gets £47.946143m, not the stated £47.945748m.

`42.623929` and `30.445092` each occur twice on line 194 (once as a product, once as a numerator);
`17.821206` and `13.490050` occur once each.

### Minimal edit (one file, one substitution per line)

- file: `content/year-3/investment-and-portfolio-management/lesson-05-fixed-income-risk-var-attribution.html`
- old (line 194): `Investing \(0.583333\times73.069021=£42.623929\)m in the short zero buys \(42.623929/0.888996=£47.945748\)m of face; investing \(0.416667\times73.069021=£30.445092\)m in the long zero buys \(30.445092/0.555265=£54.830491\)m of face.`
- new: `Investing \(0.583333\times73.069021=£42.623595\)m in the short zero buys \(42.623595/0.888996=£47.945748\)m of face; investing \(0.416667\times73.069021=£30.445425\)m in the long zero buys \(30.445425/0.555265=£54.830491\)m of face.`
- old (line 676): `=17.821206+13.490050=£31.311256\)m`
- new: `=17.821385+13.489871=£31.311256\)m`

---

## A6-INVEST-010 — marginal-inclusion threshold ρ < 0.8 does not follow from σ_A = 16%, σ_B = 20%

**Severity:** medium · **Classification: confirmed-defect**

### What is on disk now

`lesson-01-portfolio-mathematics-matrix-form.html`, line 129 (display) and line 130 (paragraph):

> $$\frac{d\sigma_p^2}{dw}\Big|_{w=0}=2\bigl(\sigma_{AB}-\sigma_B^2\bigr).$$
>
> A small holding in \(A\) reduces portfolio risk precisely when \(\sigma_{AB}<\sigma_B^2\), that
> is when \(\rho\sigma_A<\sigma_B\). With \(\sigma_A=16\%\) and \(\sigma_B=20\%\) the threshold is
> \(\rho<0.8\): at any correlation below \(0.8\), a first slice of the <em>more</em>
> volatile-looking asset lowers total risk even though its own volatility is lower than \(B\)'s
> only by a margin the correlation can undo.

### My computation

Derivative check (independent): with \(\sigma_p^2(w)=w^2\sigma_A^2+(1-w)^2\sigma_B^2+2w(1-w)\sigma_{AB}\),
\(\frac{d}{dw}=2w\sigma_A^2-2(1-w)\sigma_B^2+2(1-2w)\sigma_{AB}\); at \(w=0\) this is
\(2(\sigma_{AB}-\sigma_B^2)\). The display and the stated inequality \(\rho\sigma_A<\sigma_B\)
are both correct. The threshold therefore is \(\rho<\sigma_B/\sigma_A\).

```
sigma_B / sigma_A = 0.20 / 0.16 = 1.25    <- threshold implied by the page's own inputs
sigma_A / sigma_B = 0.16 / 0.20 = 0.80    <- the printed threshold (the reciprocal)
```

0.80 is the threshold for the *reverse* question — adding B to a portfolio held entirely in A
(\(\sigma_{AB}<\sigma_A^2 \Leftrightarrow \rho\sigma_B<\sigma_A \Leftrightarrow \rho<0.8\)).

### Verdict

Reproduced. This is the only place in the module where a printed numerical threshold does not
follow from the printed inputs, and a learner who reproduces it gets 1.25. Two independent
symptoms confirm the roles were transposed rather than the arithmetic merely slipping:

1. the printed threshold is exactly the reciprocal, i.e. σ_A/σ_B; and
2. the same sentence calls A "the *more* volatile-looking asset" while σ_A = 16% < σ_B = 20%.

Nothing else on the page depends on this pair for this purpose: the ρ-limits table (line 118) and
the perfect-hedge calculation (line 121) use σ_A = 16%, σ_B = 20% and are correct as they stand;
the "Stop and practise" checkpoint immediately below uses a different pair (σ_A = 25%, σ_B = 15%,
A genuinely the more volatile) and is correct.

**Which repair.** Two are available and only one keeps the pedagogical point ("a *more* volatile
asset can still lower risk"). Swapping the two volatilities in this sentence makes the threshold
0.8 correct (0.16/0.20), makes "more volatile-looking" correct, and — with `lower` changed to
`higher` — makes the concessive clause correct too, in three token changes. The alternative
(keep 16/20 and print 1.25) makes the condition vacuously true for every admissible correlation
and forces the surrounding sentence to be rewritten, so I do not recommend it. Confidence: high on
the defect, medium on which repair the author intended.

### Minimal edit

- file: `content/year-3/investment-and-portfolio-management/lesson-01-portfolio-mathematics-matrix-form.html`
- old: `With \(\sigma_A=16\%\) and \(\sigma_B=20\%\) the threshold is \(\rho<0.8\): at any correlation below \(0.8\), a first slice of the <em>more</em> volatile-looking asset lowers total risk even though its own volatility is lower than \(B\)'s only by a margin the correlation can undo.`
- new: `With \(\sigma_A=20\%\) and \(\sigma_B=16\%\) the threshold is \(\rho<0.8\): at any correlation below \(0.8\), a first slice of the <em>more</em> volatile-looking asset lowers total risk even though its own volatility is higher than \(B\)'s only by a margin the correlation can undo.`

(Three tokens change: `16`→`20`, `20`→`16`, `lower`→`higher`. The threshold, the inequality above
it, and the derivative display are all left untouched and all become mutually consistent.)

---

## A6-INVEST-011 — four last-digit rounding slips (two files)

**Severity:** trivial/low · **Classification: confirmed-defect** (all four sites reproduce)

### Site 1 — `lesson-01…matrix-form.html`, allocation table row a = 0.20 (line 282) and Solution 5(c) (line 583)

On disk:

> `<tr><td>\(0.20\)</td><td>\(0.011549\)</td><td>\(10.746\%\)</td></tr>`
>
> *(c)* At \(a=0.20\): \(f=0.64(0.014400)+0.04(0.032400)+2(0.20)(0.80)(0.003240)=0.009216+0.001296+0.001037=0.011549\),
> so \(\sigma_p=0.107465\), that is \(10.746\%\).

My computation of the whole table, from the problem's own inputs
(σ_P = 12%, σ_K = 18%, ρ = 0.15, so σ_KP = 0.00324):

```
 a=0.000  var 0.014400000  vol 12.000000000 %   page 12.000 ✓
 a=0.050  var 0.013384800  vol 11.569269640 %   page 11.569 ✓
 a=0.100  var 0.012571200  vol 11.212136282 %   page 11.212 ✓
 a=0.200  var 0.011548800  vol 10.746534325 %   page 10.746 ✗  (3 d.p. -> 10.747)
 a=0.2768 var 0.011311071  vol 10.635352100 %   page 10.635 ✓
 a=0.300  var 0.011332800  vol 10.645562456 %   page 10.646 ✓  (rounded UP, not truncated)
```

The a = 0.30 row settles the convention: the page rounds to nearest (10.645562 → 10.646). By that
convention 10.746534 must print as **10.747%**. The stated variance `0.011549` and
`\(\sigma_p=0.107465\)` are both correctly rounded; only the percentage was truncated rather than
rounded — a double-rounding artefact (0.107465 → "10.746"). `10.746` occurs twice in the file.

### Site 2 — `lesson-04-estimation-error-shrinkage-costs.html`, Solution 2(b) (line 685)

On disk:

> *(b)* \(\sqrt q=0.816497\). Edges: \((1-0.816497)^{2}=0.033671\) and \((1+0.816497)^{2}=3.299599\).
> Implied condition number \(=3.299599/0.033671=97.996\) — roughly 98, against a true condition
> number of 1.

Part (a) of the same solution fixes \(q=N/T=40/60=0.666667\).

My computation:

```
q = 40/60 = 0.6666666667 ,  sqrt q = 0.816496581   (page's 0.816497 ✓)
(1 - sqrt q)^2 = 0.033673505   -> 0.033674     page: 0.033671   ✗
(1 + sqrt q)^2 = 3.299659829   -> 3.299660     page: 3.299599   ✗
ratio          = 97.989795     -> 97.990       page: 97.996     ✗

even carrying the page's own rounded 0.816497 through:
(1-0.816497)^2 = 0.033673351 , (1+0.816497)^2 = 3.299661351 , ratio = 97.990288
```

So all three printed figures are wrong in their last digits, and the error is not explained by the
page's own rounding of √q. The narrative reading ("roughly 98, against a true condition number of
1") is unaffected. `0.033671` and `3.299599` each occur twice within that single sentence.

### Verdict

All four figures reproduce as wrong. Purely cosmetic — no conclusion anywhere depends on them,
and each passage is internally self-consistent — but they are genuinely mis-rounded rather than
merely improvable, so I classify them as a (trivial) confirmed defect rather than an optional
improvement.

### Minimal edits

- file: `content/year-3/investment-and-portfolio-management/lesson-01-portfolio-mathematics-matrix-form.html`
  - old (line 282): `<td>\(0.011549\)</td><td>\(10.746\%\)</td>`
  - new: `<td>\(0.011549\)</td><td>\(10.747\%\)</td>`
  - old (line 583): `so \(\sigma_p=0.107465\), that is \(10.746\%\)`
  - new: `so \(\sigma_p=0.107465\), that is \(10.747\%\)`
- file: `content/year-3/investment-and-portfolio-management/lesson-04-estimation-error-shrinkage-costs.html`
  - old (line 685): `Edges: \((1-0.816497)^{2}=0.033671\) and \((1+0.816497)^{2}=3.299599\). Implied condition number \(=3.299599/0.033671=97.996\)`
  - new: `Edges: \((1-0.816497)^{2}=0.033674\) and \((1+0.816497)^{2}=3.299660\). Implied condition number \(=3.299660/0.033674=97.990\)`

---

## Notes on method and residual risk

- Every seeded claim was re-executed, not inferred. The lesson-05 VaR/ES lab (blocks 3 and 4,
  `default_rng(31415)`, 1,000 + 1,000,000 + 2,000,000 draws) reproduced the page's expected-output
  blocks digit-for-digit on this machine, which is what makes A6-INVEST-003 and the
  £164,075.84 cross-check in A6-INVEST-006 decidable rather than merely plausible.
- Two findings (004, 005) were adjudicated by an independent invariant rather than by matching the
  verifier: the mark scheme's own `127.766180 %²` and `0.486461` can only be produced by the true
  Σ⁻¹1 and Σ⁻¹e, which proves the *supplied* vectors are the corrupt objects and the downstream
  mark scheme is sound.
- The only judgement call in the batch is which of two repairs A6-INVEST-010 should take. The
  defect itself is not a judgement call: 0.20/0.16 = 1.25 ≠ 0.8.
- No file was modified by this audit other than this report.
- All 17 proposed `old` strings were verified byte-exact and **unique** in their target files with
  `grep -oF | wc -l` (each returned exactly 1) before being written down here.
