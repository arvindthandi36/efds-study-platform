# A6 independent verification — Econometrics 1 additions

**Verifier scope (narrow, phase A6).** Four files:

- `content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-out.html` (584 lines)
- `data/parts/module-y2-econometrics-1.qbank.js` (40 questions, 8 flashcards)
- `data/parts/module-y2-econometrics-1.lessons.js` (1 lesson registry entry)
- `data/parts/assessments-y2-econometrics-1-extra.js` (cumulative module test, 14 questions, 40 marks)

**What was checked, with counts.**

| Item | Count | Method |
|---|---|---|
| Python code blocks executed in page order, state preserved, page seeds | 5 (4 with `expected-output`, 1 debugging task) | run manually with byte-exact diff against `<pre class="expected-output">`; also via `tools/run_code_examples.py` |
| Numeric claims in lesson prose / worked examples / solutions recomputed | 61 | `python3` + `numpy` + `scipy.stats` |
| Proofs / derivations checked line by line | 8 (normal equations by calculus; SOC/positive definiteness; geometric/Pythagoras derivation; `P` symmetry & idempotence; `M` symmetry, idempotence, `MX=0`, `PM=0`; traces; unbiasedness + `Var(b)=σ²(X'X)⁻¹`; FWL statement + proof + 3 corollaries) | algebraic check, plus numerical confirmation where an identity is asserted |
| FWL numerical demonstration | Block 2, n=200, 3 correlated controls | re-run: full-regression and two-step coefficients agree to **all 16 significant figures** (`2.0470359499953...`), residual vectors agree, raw-`y` variant agrees |
| Multicollinearity / VIF claims | 11 (lesson body, checkpoint, solution 4, interview paragraph, Block 4 table, qbank, exam) | recomputed |
| MC correct-answer indices verified against choice text | 47 (40 qbank + 4 exam MC + 3 lesson-quiz MC) | read every choice, checked index |
| Numeric-answer values verified | 13 (2 lesson quiz + 10 exam + tolerances) | recomputed |
| Mark tags vs `markScheme` | 14 questions | tags `[3×12, 2×2]` sum to **40** ✓, allocation matches "Q1–Q9 and Q11–Q13 = 3, Q10 and Q14 = 2" ✓ |
| KaTeX hazards (raw `<` + letter inside `\( \)` / `$$ $$`) | all 4 files | **0 found** (as expected after the platform-wide fix) |
| Internal links in the lesson | 14 | all resolve |
| Build sync (parts → `data/generated.js`, `data/assessments.js`) | 64 marker lines | in sync |
| Within-module duplicate scan | whole platform | `tools/check_duplicates.py`: no within-module duplicates |

Eight findings below. **No arithmetic error was found anywhere** — every number in the lesson, the qbank, the flashcards and the module test recomputed exactly. The findings are two mathematically-true distractors, one answer-position problem, and five smaller consistency/explanation defects.

---

### A6-ECON1A-001

- **Severity:** medium
- **File:** `content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-out.html`
- **Location:** "Confidence check" quiz, quiz id `y2-econometrics-1-l09-check`, question 3 (`"Frisch-Waugh-Lovell says the multiple-regression coefficient on \(x_1\) equals the coefficient from regressing:"`), choice index **2**; line 529.
- **Evidence:** the choice offered as a wrong answer (pattern tag `"notation-misread"`) is

  > "the residuals of \\(y\\) on the other regressors, against \\(x_1\\) itself, with the other regressors still included"

  with `"answer": 0`.
- **Reproduction:** the described regression — dependent variable `ỹ = M₂y`, regressors `[x₁, W]` where `W` is the other-regressor block — returns exactly the full-regression coefficient, because by FWL applied to *that* regression the coefficient on `x₁` is `x̃₁'M₂ỹ / (x̃₁'x̃₁) = x̃₁'M₂M₂y / (x̃₁'x̃₁) = x̃₁'ỹ / (x̃₁'x̃₁) = β̂₁`.

  ```python
  import numpy as np
  rng = np.random.default_rng(7); n = 100
  x1 = rng.normal(size=n)
  W  = np.column_stack([np.ones(n), rng.normal(size=(n,2)) + 0.4*x1[:,None]])
  y  = 1 + 2*x1 + W[:,1:] @ np.array([0.7,-0.4]) + rng.normal(size=n)
  X  = np.column_stack([W[:,0], x1, W[:,1:]])
  bfull = np.linalg.lstsq(X, y, rcond=None)[0]
  res   = lambda v, W: v - W @ np.linalg.lstsq(W, v, rcond=None)[0]
  yt    = res(y, W)
  print(bfull[1])                                      # 2.0986733268549917
  print(np.linalg.lstsq(X, yt, rcond=None)[0][1])      # 2.0986733268549917  <- choice 2
  ```
- **Expected:** every distractor is false, so that a learner selecting it has made an identifiable error.
- **Actual:** choice 2 is a true statement of a (less familiar) FWL variant, agreeing with the keyed answer to machine precision. A learner who knows the theorem well is marked wrong. The `explain` field does not mention this variant — it discusses a *different* one ("regressing raw \\(y\\) on \\(\tilde x_1\\)"), which is not among the choices.
- **Recommended minimal fix:** change the distractor to something false, e.g. "the residuals of \\(y\\) on the other regressors, against \\(x_1\\) itself, with the other regressors **dropped**" (that half-residualised simple regression does *not* reproduce β̂₁), and keep `answer: 0`.
- **Confidence:** high

---

### A6-ECON1A-002

- **Severity:** medium
- **File:** `data/parts/module-y2-econometrics-1.qbank.js`
- **Location:** lines 129–133, retrieval question 25 (`"The Frisch–Waugh–Lovell theorem states that the multiple-regression coefficient on \(x_2\) equals the slope from:"`), choice index **2**.
- **Evidence:**

  > choices[2]: "Regressing \\(y\\) on the residuals of \\(x_2\\), without residualising \\(y\\)"  — `answer: 0`

  and the question's own `explain` concedes it: *"(Residualising only \\(x_2\\) also reproduces the coefficient, because the residual maker is idempotent and symmetric, but the symmetric statement is the one to remember …)"*.
- **Reproduction:** same script as A6-ECON1A-001; `y` regressed on `[1, x̃₂]` gives `2.098673326854991` against the full-regression `2.0986733268549917` (agree to 15 s.f.). The lesson page itself states the identity twice (corollary "Residualising \\(y\\) is optional", line 200; solution 5, line 505).
- **Expected:** the distractor should be false, or the stem should ask for *the* canonical statement rather than what the coefficient "equals".
- **Actual:** two of the four choices are true; the `explain` acknowledges this but the grader still marks choice 2 wrong. This is the sharper case of the two, because the true-distractor status is documented in the item itself.
- **Recommended minimal fix:** replace choice 2 with a false variant (e.g. "Regressing the residuals of \\(y\\) on the residuals of \\(x_2\\) *after also residualising the other regressors on each other*"), or reword the stem to "…is most usefully stated as:".
- **Confidence:** high

---

### A6-ECON1A-003

- **Severity:** medium
- **File:** all three content/data files with MC items (`…lesson-09….html`, `…qbank.js`, `assessments-y2-econometrics-1-extra.js`)
- **Location:** every multiple-choice item added in this batch.
- **Evidence:** **47 of 47** new MC questions carry `answer: 0` / `"answer": 0` — 40/40 in the qbank, 4/4 in the cumulative module test, 3/3 in the lesson confidence check. Not one correct answer sits at index 1, 2 or 3.
- **Reproduction:**
  ```bash
  grep -c "answer: 0," data/parts/module-y2-econometrics-1.qbank.js       # 40
  grep -n  "answer:" data/parts/module-y2-econometrics-1.qbank.js | grep -v "answer: 0,"   # (no output)
  grep -n '"answer": 0' content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-out.html | wc -l  # 3
  grep -n "answer: 0," data/parts/assessments-y2-econometrics-1-extra.js  # 4 hits
  grep -n "shuffle\|Math.random" js/quiz.js                                # (no output — choices are NOT randomised)
  ```
  `js/quiz.js` line 76 renders `q.choices` with `forEach` in source order, so the displayed order is the authored order.
- **Expected:** correct answers distributed across positions, so that the assessment measures knowledge rather than position.
- **Actual:** a learner who always clicks the first option scores 100% on every new MC item in this module without reading. This weakens the qbank, the lesson quiz and the cumulative test simultaneously. (Context: the bias is platform-wide — `data/generated.js` shows 750/1066 answers at index 0 — so this is a systemic issue that this batch amplifies rather than one this batch invented.)
- **Recommended minimal fix:** permute the choice arrays of roughly three quarters of the new items and update `answer` and the parallel `patterns` array (the `null` entry must move with the correct choice). No explanation text needs to change except where it says "Option 3 fails…" / "The last option is…" (qbank lines 112, 149, 176), which are position-referential and must be re-worded or re-indexed.
- **Confidence:** high

---

### A6-ECON1A-004

- **Severity:** low
- **File:** `content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-out.html`
- **Location:** corollary 2 of the FWL proof (line 201) versus the second "Common mistake" trap box (line 431).
- **Evidence:** the same sentence pattern with reciprocal factors —

  - line 201: "A two-step regression run naively in software reports standard errors that are too small, **by the factor \\(\sqrt{(n-k)/(n-k_1)}\\)**"
  - line 431: "packages that forget this report standard errors that are too small **by \\(\sqrt{(n-k_1)/(n-k)}\\)**"
- **Reproduction:** with the page's own Block 2 design (`n = 200`, `k = 5`, second stage `k₁ = 1`):
  ```python
  import math
  n, k, k1 = 200, 5, 1
  print(math.sqrt((n-k)/(n-k1)))   # 0.989847  -> SE_naive / SE_correct
  print(math.sqrt((n-k1)/(n-k)))   # 1.010256  -> SE_correct / SE_naive
  ```
  The page's own printed output is `SE_naive = 0.185181`, `SE_correct = 0.187071`, ratio `0.98990`. A third statement (line 346) uses the >1 convention: "the ratio is \\(\sqrt{(n-1)/(n-k)}\\)".
- **Expected:** one convention used consistently, or the direction spelled out.
- **Actual:** the two sentences assert reciprocal factors for the identical claim. Only line 201 matches "too small **by the factor** X" in the multiplicative sense that the page's own numbers demonstrate (0.9898 × correct = naive).
- **Recommended minimal fix:** in line 431 write "…too small by the factor \\(\sqrt{(n-k)/(n-k_1)}\\)", matching line 201 and the Block 2 output; or rewrite both as "the correct SE is \\(\sqrt{(n-k_1)/(n-k)}\\) times the naive one".
- **Confidence:** high

---

### A6-ECON1A-005

- **Severity:** low
- **File:** `content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-out.html`
- **Location:** paragraph after Block 4 (collinearity table), line 408.
- **Evidence:**

  > "The predicted factor is \\(\sqrt{\mathrm{VIF}}\\), and \\(\sqrt{7133.74} = 84.5\\) against the realised \\(77.5\\): the two differ because \\(s^2\\) **and the sample variance of \\(z_1\\)** also fluctuate from design to design"
- **Reproduction:** `z1` is drawn once *outside* the loop (Block 4, line 382 of the file: `z1 = rng4.normal(size=n4)`), so its sample variance is identical in every row of the table. Re-running the block with diagnostics:
  ```python
  import numpy as np
  rng4 = np.random.default_rng(2026); n4 = 200
  z1 = rng4.normal(size=n4); SST1 = ((z1-z1.mean())**2).sum()
  rows = []
  for rho in [0.0,0.5,0.9,0.99,0.9999]:
      z2 = rho*z1 + np.sqrt(1-rho**2)*rng4.normal(size=n4)
      Xc = np.column_stack([np.ones(n4), z1, z2])
      yc = Xc @ np.array([1.,2.,1.]) + rng4.normal(scale=1.0, size=n4)
      bc = np.linalg.solve(Xc.T@Xc, Xc.T@yc); ec = yc - Xc@bc
      s2 = ec@ec/(n4-3); se1 = np.sqrt((s2*np.linalg.inv(Xc.T@Xc))[1,1])
      Wc = np.column_stack([np.ones(n4), z2])
      r = z1 - Wc @ np.linalg.lstsq(Wc, z1, rcond=None)[0]
      rows.append((1/(1-(1-(r@r)/SST1)), se1, s2))
  print("SST1 (constant):", SST1)                       # 238.2556137128721, identical for every row
  print("SE ratio          :", rows[-1][1]/rows[0][1])  # 77.5043
  print("sqrt(VIF ratio)   :", np.sqrt(rows[-1][0]/rows[0][0]))  # 84.3883
  print("sqrt(s2 ratio)    :", np.sqrt(rows[-1][2]/rows[0][2]))  # 0.9184
  print("product           :", 84.3883*0.9184)          # 77.5043  <- exact decomposition
  ```
- **Expected:** the stated reason for the 84.5 vs 77.5 gap should be the reason that actually operates.
- **Actual:** `SST₁ = 238.2556` is constant across all five rows — `z₁` never changes. The gap decomposes exactly into (a) the baseline row not being truly orthogonal (`VIF_base = 1.0017`, which turns `√7133.74 = 84.46` into `84.39`) and (b) the redrawn noise, `√(s²_last/s²_base) = 0.9184`. The named cause "the sample variance of \\(z_1\\)" contributes nothing, and a learner who tries to verify the claim will find it invariant.
- **Recommended minimal fix:** replace "and the sample variance of \\(z_1\\)" with "and the baseline row is not exactly orthogonal (its own VIF is 1.0017)".
- **Confidence:** high

---

### A6-ECON1A-006

- **Severity:** low
- **File:** `data/parts/module-y2-econometrics-1.qbank.js` and `data/parts/assessments-y2-econometrics-1-extra.js`
- **Location:** qbank coding question 2 (lines 178–182) versus cumulative module test Q9 (lines 69–74).
- **Evidence:** the two items are the same question, including overlapping distractors:

  - qbank: *"In statsmodels, `sm.OLS(y, X).fit()` is run with X taken straight from a DataFrame of regressors. What has been forgotten?"* → answer "`sm.add_constant(X)` — statsmodels does not add an intercept automatically…"; distractors include "`cov_type='HC1'`" and "Converting the DataFrame to a NumPy array".
  - module test Q9: *"A script runs `sm.OLS(y, X).fit()` with X taken straight from a DataFrame of three regressors…"* → answer "`sm.add_constant(X)` was omitted, so the model was fitted through the origin…"; distractors include "The standard errors were left at their classical setting" and "The DataFrame should have been converted to a NumPy array first". The two `explain` fields share near-identical sentences ("Unlike R's formula interface, statsmodels' array [API|interface] includes only the columns you supply / supplied…").
- **Reproduction:** side-by-side read; `tools/check_duplicates.py` does **not** cover `EFDS.assessments`, only `EFDS.moduleData`, so it reports "no within-module duplicates" without inspecting the module test.
- **Expected:** the cumulative test samples the module without reusing a bank item verbatim (the file header claims distinctness from "every lesson quiz", and the qbank header claims "none of their items is repeated").
- **Actual:** a learner drilling the bank then sitting the test meets the same item twice, so the test measures recall of the bank rather than of lesson 7.
- **Recommended minimal fix:** re-key the module test Q9 to a different lesson-7 failure (e.g. a `.fit()` on a design containing an all-ones column *plus* `add_constant`, or an index-misalignment between `y` and `X` after `dropna`).
- **Confidence:** high

---

### A6-ECON1A-007

- **Severity:** low
- **File:** `content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-out.html` and `data/parts/module-y2-econometrics-1.qbank.js`
- **Location:** lesson confidence-check Q5 (line 540) versus qbank calculation/interpretation question 2 (lines 207–210).
- **Evidence:** two near-identical items about de-meaning in a 500-firm panel give different dummy counts without stating the intercept convention:

  - lesson quiz: "The slope equals that from including **499** firm dummies, but the residual variance must be computed with the degrees of freedom the dummies would have consumed"
  - qbank: "The slope equals the coefficient from including **500** firm dummies, by Frisch–Waugh–Lovell — but the degrees of freedom must be adjusted by hand"
- **Reproduction:** both are correct under their implicit conventions (499 dummies *plus* an intercept; 500 dummies *without* an intercept — the qbank `explain` confirms the latter with "500 group means were also fitted"). Neither says which. Including 500 dummies **and** an intercept is the dummy-variable trap that the same lesson warns about at line 83 and the same qbank tests at line 74.
- **Expected:** consistent counting, or an explicit "(with an intercept)" / "(without an intercept)".
- **Actual:** the two statements read as contradictory to a learner meeting both, and one of the readings is the very error the module elsewhere flags as fatal.
- **Recommended minimal fix:** add "(alongside the intercept)" to the lesson quiz choice and "(with no separate intercept)" to the qbank choice.
- **Confidence:** high

---

### A6-ECON1A-008

- **Severity:** low
- **File:** `content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-out.html`, `data/parts/module-y2-econometrics-1.qbank.js`, `data/parts/assessments-y2-econometrics-1-extra.js`
- **Location:** lesson line 123 and line 172; qbank lines 34–42; module test Q6 (line 55).
- **Evidence:** the lesson introduces the decomposition with never-defined abbreviations in one convention —

  > "gives \\(\mathrm{SST} = \mathrm{SSE} + \mathrm{SSR}\\), which is where \\(R^2 = \mathrm{SSE}/\mathrm{SST}\\) comes from" (line 123)

  and the Python output prints `SSR = 12.0` for the **residual** sum of squares — while the qbank and the module test use the letter-permuted convention, "TSS = ESS + RSS" (qbank line 35) and "the restricted model has RSS = 200" (module test Q6).
- **Reproduction:** the abbreviations are never expanded anywhere in the lesson. `SSE` is "explained sum of squares" in Wooldridge but "error sum of squares" in Greene, Hayashi, most statistics texts and every major software package; under that reading line 123 says `R² = residual/total`, i.e. exactly backwards. The lesson's other numbers are unambiguous and correct (line 172: `SST = 44`, `R² = 1 − 4/44 = 10/11 = 0.9091` ✓, verified), so this is a naming hazard, not an arithmetic error.
- **Expected:** the three-letter abbreviations spelled out once at first use, and one convention across the module's four new files.
- **Actual:** a reader who imports the commoner reading of `SSE` inverts the `R²` formula at line 123, and then meets the reversed acronyms `ESS`/`RSS` in the bank and the test.
- **Recommended minimal fix:** at line 123 write "\\(\mathrm{SST} = \mathrm{SSE} + \mathrm{SSR}\\) (total = explained + residual), which is where \\(R^2 = \mathrm{SSE}/\mathrm{SST}\\) comes from", and add "(= RSS)" beside the first `SSR` in the Block 1 commentary.
- **Confidence:** medium

---

## Checked but correct

**Code (5 blocks).** All four blocks with declared output reproduce **byte-exactly** against `<pre class="expected-output">`, run in page order with state preserved and the page's own seeds (`default_rng(20260804)`, `default_rng(11)`, `default_rng(2026)`). The fifth block is the deliberately broken `ols_broken`; it produces exactly the values the solution claims — `coefficients: [5.75, -7.5]`, `SSR: 87.00000000000004`, `sum of residuals: 7.499999999999995` — and the claimed dummy-variable-trap behaviour was verified independently: `np.linalg.solve` raises `LinAlgError: Singular matrix` (det = 5.26e-17) while `np.linalg.lstsq` returns the minimum-norm solution `[8.3333, 2., 6.6667, 1.6667]`, slope exactly 2, as stated.

**FWL numerical demonstration (the headline check).** Full-regression `b[1]` and the two-step estimate agree to **machine precision** — identical float64 bit patterns, not merely the 12 printed digits (`2.0470359499953...`). Residual vectors agree to `< 1e-10`; the raw-`y` variant agrees; `correct SE = 0.187071`, `naive SE = 0.185181`, understatement `1.0103%` (page says 1.01% ✓).

**Var(b) = σ²(X'X)⁻¹ Monte Carlo.** Reproduces exactly; every entry of the 3×3 measured covariance matrix, including the off-diagonals, agrees with the formula to `O(1/√40000)`. Mean of `b` over 40,000 draws `[1.0034, 2.002, −0.5008]` against `[1, 2, −0.5]`.

**Proofs.** Normal equations by matrix calculus (expansion of `S(b)`, the `y'Xb = b'X'y` scalar-transpose step, both vector-derivative rules, the `2X'X` Hessian and the `c'X'Xc = ‖Xc‖² > 0` strictness argument); the projection/Pythagoras derivation including the vanishing cross term and the uniqueness clause; `P' = P`, `PP = P`, `M' = M`, `MM = M`, `PX = X`, `MX = 0`, `PM = 0`, `tr(P) = k`, `tr(M) = n − k`, `e = Mu`, `e'e = u'Mu`, `E[e'e] = σ²(n−k)`; `b = β + (X'X)⁻¹X'u`, conditional unbiasedness, and the sandwich collapse. All steps valid; the assumption doing the work in each is correctly attributed (A3 for unbiasedness, A4 for the variance) in the lesson, the qbank proof questions and module test Q14. FWL proof (`M₂X₂ = 0`, `M₂e = e`, `X̃₁'e = X₁'e = 0`, uniqueness of the normal equations) and all three corollaries — including the OVB rearrangement `β̃₁ = β̂₁ + (X₁'X₁)⁻¹X₁'X₂β̂₂` — verified.

**Hand arithmetic (all recomputed in numpy).** Central worked example `x = (1..5)`, `y = (6,6,8,12,13)`: `X'X = [[5,15],[15,55]]`, det 50, `(X'X)⁻¹ = [[1.1,−0.3],[−0.3,0.1]]`, `β̂ = (3,2)`, `e = (1,−1,−1,1,0)`, both normal equations, `e'e = 4`, `s² = 4/3`, `SE = (1.2111, 0.3651)`, `t₁ = 5.4772`, `t₃` crit `3.1824`, `SST = 44`, `R² = 10/11 = 0.9091`. Checkpoint `x = (0,1,2,3)`: `det 20`, `β̂ = (1.7, 2.2)`, `e = (0.3,0.1,−1.1,0.7)`, `s² = 0.9`, `SE = (0.7937, 0.4243)`, `t = 5.19`, `R² = 0.9308`. FWL worked example: `X'X`, `X'y`, the full Gaussian-elimination sequence step by step, `β̂ = (10,2,5)`, `e = (1,−2,1,1,−2,1)`, all three orthogonality audits, `s² = 4`, de-meaned `x̃`/`ỹ`, `β̂₁ = 8/4 = 2`, second-stage residuals identical, `SE = 1`, naive `SE = 0.7746` (22.54%, page rounds to 23%). Practice-3 example: full model `ŷ = 5 + 3x + 4D` confirmed by OLS, `β̂₁ = 48/16 = 3`, `SE = 0.5`, `t = 6`. Solution 4: `x̃₁'x̃₁ = 10`, `Var = 0.4`, `SE = 0.6325`, `VIF = 25`, orthogonal benchmark `0.1265`, ratio exactly 5. VIF benchmarks (0.5→2→1.41; 0.9→10→3.16; 0.99→100→10).

**Quiz / exam keys.** All 47 MC keys point at the correct choice text (the two true-distractor problems above are separate — the keyed choice is right in both). All `patterns` arrays are length-4 and align with `choices`, with `null` at the keyed index. Numeric keys recomputed: lesson quiz `2` and `2`; module test `8`, `0.36`, `1.1904`, `5.2941`, `28.4025`, `9.6`, `6`, `2`, `1`, `2.2361` — all exact, tolerances sensible. Reference values checked with `scipy`: `F(2,60)₀.₉₅ = 3.1504` ("about 3.15" ✓), `χ²(2)₀.₉₅ = 5.9915` ("5.991" ✓), `e^0.09 − 1 = 9.4174%` ("9.42%" ✓), `e^0.05 − 1 = 5.1271%` ("under 0.13 pp" ✓), `√5 = 2.23607`, `√12 = 3.46410`, `√10 = 3.16228`.

**Mark scheme.** 14 questions; per-question `[n marks]` tags are `3,3,3,3,3,3,3,3,3,2,3,3,3,2` → **40**, matching both the stated total and the stated allocation (Q1–Q9 and Q11–Q13 at 3, Q10 and Q14 at 2). Exam object shape matches the existing `y2-econometrics-1` exam (no top-level `id`; `quiz.id` unique across the repo).

**Convention/leakage checks that came back clean.** No look-ahead or leakage (all designs are cross-sectional, errors redrawn per replication with the design held fixed — the correct setup for a `Var(b|X)` check). Variance vs standard error handled correctly everywhere VIF appears (three separate items explicitly key the square root and name the confusion as the trap). Null hypotheses stated correctly (BP against homoskedasticity with `q` = number of auxiliary regressors; `F` with `q` restrictions over `n−k`). Degrees of freedom `n−k` used consistently with `k` counting the intercept. Signs correct in the OVB direction arguments. `t` vs normal multipliers correct (1.96 flagged as large-sample; 1.645 correctly identified as the one-sided 5% / two-sided 90% value). The claim "multicollinearity biases nothing, only inflates variance" is stated correctly in all five places it appears. Perfect collinearity correctly separated from near-collinearity.

**Other structure.** Qbank composition matches its header exactly (25 retrieval / 6 proof / 3 coding / 2 interview / 4 calculation = 40); 8 flashcards, all `type` and `subject` values valid against `data/subjects.js`. Lesson registry entry: id, url, `data-page-id`, `data-readiness-lesson` and `data-lesson-complete` all agree; `required` levels match the prose prerequisites. 14 internal links all resolve. `tools/check_duplicates.py`: no within-module duplicates (the one `y2-econometrics-1` cross-module flashcard repeat pre-dates this batch). Parts are in sync with `data/generated.js` and `data/assessments.js`. Zero KaTeX `<`-hazards in all four files.

**Considered and deliberately NOT reported (would have been false positives).**

1. Module-test Q1 (selection bias) *looks* like a repeat of `y2-econometrics-1-exam` Q1 despite the header's "distinct in every question" claim — but the stem, the scenario, the choice set and the keyed index all differ; only the underlying concept is shared, which is expected in a cumulative test. Likewise Q2 and Q10 re-use question *types* with different numbers.
2. The three VIF items keyed at `R² = 0.75 / 0.80 / 0.90` are not duplicates — deliberate spaced variation.
3. "understated by 23%" (actual 22.5403%) and "√7133.74 = 84.5" (actual 84.4615) are correct to the stated precision.
4. The qbank's "500 firm dummies" is *not* wrong on its own (see A6-ECON1A-007 — it is right without an intercept); only the unstated convention against the lesson's "499" is reported.
5. `tr(P) = k`, `0 ≤ hᵢᵢ ≤ 1`, "average leverage `k/n`", "ridge is `(X'X + λI)⁻¹X'y`" — all checked and correct.
6. Block 4's baseline row is labelled "vs independent" although its realised correlation is 0.0416; the resulting distortion is 0.09% and the text does not depend on it.

## Not checked / out of scope

- Lessons 1–8 of `y2-econometrics-1` and the pre-existing `module-y2-econometrics-1.js`, `assessments-y2-econometrics-1.js` (base parts) — only read where needed to test duplication claims.
- Rendering: KaTeX output was checked only by static hazard scan, not by loading the page in a browser; the `\begin{pmatrix}…&…\end{pmatrix}` blocks in the JS files (raw `&`, no `&amp;`) were not confirmed to render, only confirmed to be free of the `<`-hazard.
- The readiness widget, plan-topic wiring, module-hub listing and `projects.html` cross-reference behaviour at runtime.
- Prose quality, pedagogical sequencing and estimated-minutes calibration.
- Statistical power / calibration of the Monte Carlo block beyond confirming the stated agreement (40,000 reps reproduce exactly, so no re-seeding sensitivity study was run).
