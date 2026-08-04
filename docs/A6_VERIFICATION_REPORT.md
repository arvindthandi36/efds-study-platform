# A6 verification report — merged (all 11 scopes)

Regenerated 76 findings from `docs/a6-verification/` on 4 August 2026.

## Scope coverage — 11 of 11 COMPLETE

| Scope | Report |
|---|---|
| corporate-finance-additions | `a6-verification/corporate-finance-additions.md` |
| derivatives | `a6-verification/derivatives.md` |
| econ1-additions | `a6-verification/econ1-additions.md` |
| econometrics-2 | `a6-verification/econometrics-2.md` |
| financial-engineering | `a6-verification/financial-engineering.md` |
| foundations-maths | `a6-verification/foundations-maths.md` |
| investment-portfolio | `a6-verification/investment-portfolio.md` |
| machine-learning | `a6-verification/machine-learning.md` |
| optimisation-or | `a6-verification/optimisation-or.md` |
| platform-audit | `a6-verification/platform-audit.md` |
| probability-statistics | `a6-verification/probability-statistics.md` |

The two scopes that stalled in the first A6 attempt (econometrics-ml, finance) were re-run as **seven narrow single-module scopes** and all completed.

## Totals

- **critical 1 · high 2 · medium 22 · low 51** (76 findings)
- **79 disagreements were self-withdrawn by verifiers** as their own error (19 + 32 + 28 across the three rounds) — the anti-false-positive rule working as intended.
- Every critical and high finding shares ONE root cause and is already **FIXED** (FIX-01, see `docs/A6_FIX_LOG.md`).

## Classification status

| Class | Count | Notes |
|---|---|---|
| Confirmed defect — FIXED | 3 | A6-PLAT-001/002/003, independently reproduced (40 occurrences found vs a sampled subset reported) |
| Reported, NOT yet independently reproduced | 73 | 22 medium + 51 low. The A6 rule forbids editing on trust; reproduction is the first task of the next session. |
| False positive | 79 | self-withdrawn by verifiers before reporting; not listed below |
| Checker/tooling defect | 0 new | (historical: the `...` docstring skip bug and the over-broad duplicate normaliser, both already fixed) |
| Curriculum uncertainty | 2 | A6-PLAT-007/008 on the cohort crosswalk |

**No critical or high finding remains open.**

## All findings

| Defect | Severity | Scope | File | Status |
|---|---|---|---|---|
| A6-PLAT-001 | critical | platform-audit | `data/parts/assessments-y3-financial-engineering-and-stochastic-c` | FIXED (FIX-01) |
| A6-PLAT-002 | high | platform-audit | `nine assessment part files (full list in Appendix A, rows 1–22)` | FIXED (FIX-01) |
| A6-PLAT-003 | high | platform-audit | `content/year-2/econometrics-2/lesson-05-forecasting-evaluation.h` | FIXED (FIX-01) |
| A6-CORPOR-001 | medium | corporate-finance-additions | `data/parts/assessments-y2-corporate-finance-and-capital-markets-` | open — reproduce then triage |
| A6-CORPOR-002 | medium | corporate-finance-additions | `data/parts/assessments-y2-corporate-finance-and-capital-markets-` | open — reproduce then triage |
| A6-CORPOR-003 | medium | corporate-finance-additions | `data/parts/assessments-y2-corporate-finance-and-capital-markets-` | open — reproduce then triage |
| A6-CORPOR-004 | medium | corporate-finance-additions | `data/parts/assessments-y2-corporate-finance-and-capital-markets-` | open — reproduce then triage |
| A6-CORPOR-006 | medium | corporate-finance-additions | `data/parts/assessments-y2-corporate-finance-and-capital-markets-` | open — reproduce then triage |
| A6-DERIVA-001 | medium | derivatives | `data/parts/assessments-y3-derivatives-and-structured-products-ex` | open — reproduce then triage |
| A6-ECON1A-001 | medium | econ1-additions | `content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-o` | open — reproduce then triage |
| A6-ECON1A-002 | medium | econ1-additions | `data/parts/module-y2-econometrics-1.qbank.js` | open — reproduce then triage |
| A6-ECON1A-003 | medium | econ1-additions | `all three content/data files with MC items (` | open — reproduce then triage |
| A6-ECONOM-001 | medium | econometrics-2 | `data/parts/module-y2-econometrics-2.qbank.js` | open — reproduce then triage |
| A6-FINANC-001 | medium | financial-engineering | `content/year-3/financial-engineering-and-stochastic-calculus/les` | open — reproduce then triage |
| A6-INVEST-001 | medium | investment-portfolio | `content/year-3/investment-and-portfolio-management/lesson-01-por` | open — reproduce then triage |
| A6-INVEST-002 | medium | investment-portfolio | `data/parts/module-y3-investment-and-portfolio-management.qbank.j` | open — reproduce then triage |
| A6-INVEST-010 | medium | investment-portfolio | `content/year-3/investment-and-portfolio-management/lesson-01-por` | open — reproduce then triage |
| A6-MACHIN-001 | medium | machine-learning | `content/year-2/machine-learning/lesson-04-trees-forests-boosting` | open — reproduce then triage |
| A6-MACHIN-002 | medium | machine-learning | `content/year-2/machine-learning/lesson-04-trees-forests-boosting` | open — reproduce then triage |
| A6-MACHIN-003 | medium | machine-learning | `data/parts/assessments-y2-machine-learning-extra.js` | open — reproduce then triage |
| A6-PLAT-004 | medium | platform-audit | `eight module/qbank part files and two lesson pages (Appendix A r` | open — reproduce then triage |
| A6-PLAT-005 | medium | platform-audit | `js/quiz.js` | open — reproduce then triage |
| A6-PLAT-006 | medium | platform-audit | `content/year-3/derivatives-and-structured-products/lesson-05-spr` | open — reproduce then triage |
| A6-PLAT-007 | medium | platform-audit | `docs/EFDS_2024_COHORT_CROSSWALK.md` | open — reproduce then triage |
| A6-PROB-001 | medium | probability-statistics | `content/foundation-companion/probability/lesson-01-axioms-counti` | open — reproduce then triage |
| A6-CORPOR-005 | low | corporate-finance-additions | `data/parts/assessments-y2-corporate-finance-and-capital-markets-` | open — reproduce then triage |
| A6-CORPOR-007 | low | corporate-finance-additions | `data/parts/module-y2-corporate-finance-and-capital-markets.qbank` | open — reproduce then triage |
| A6-CORPOR-008 | low | corporate-finance-additions | `data/parts/module-y2-corporate-finance-and-capital-markets.qbank` | open — reproduce then triage |
| A6-CORPOR-009 | low | corporate-finance-additions | `content/year-2/corporate-finance/lesson-09-payout-capital-struct` | open — reproduce then triage |
| A6-CORPOR-010 | low | corporate-finance-additions | `data/parts/assessments-y2-corporate-finance-and-capital-markets-` | open — reproduce then triage |
| A6-DERIVA-002 | low | derivatives | `content/year-3/derivatives-and-structured-products/lesson-03-bla` | open — reproduce then triage |
| A6-DERIVA-003 | low | derivatives | `content/year-3/derivatives-and-structured-products/lesson-04-gre` | open — reproduce then triage |
| A6-DERIVA-004 | low | derivatives | `content/year-3/derivatives-and-structured-products/lesson-04-gre` | open — reproduce then triage |
| A6-DERIVA-005 | low | derivatives | `content/year-3/derivatives-and-structured-products/lesson-05-spr` | open — reproduce then triage |
| A6-DERIVA-006 | low | derivatives | `content/year-3/derivatives-and-structured-products/lesson-04-gre` | open — reproduce then triage |
| A6-DERIVA-007 | low | derivatives | `content/year-3/derivatives-and-structured-products/lesson-01-for` | open — reproduce then triage |
| A6-DERIVA-008 | low | derivatives | `data/parts/module-y3-derivatives-and-structured-products.qbank.j` | open — reproduce then triage |
| A6-DERIVA-009 | low | derivatives | `content/year-3/derivatives-and-structured-products/lesson-01-for` | open — reproduce then triage |
| A6-ECON1A-004 | low | econ1-additions | `content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-o` | open — reproduce then triage |
| A6-ECON1A-005 | low | econ1-additions | `content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-o` | open — reproduce then triage |
| A6-ECON1A-006 | low | econ1-additions | `data/parts/module-y2-econometrics-1.qbank.js` | open — reproduce then triage |
| A6-ECON1A-007 | low | econ1-additions | `content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-o` | open — reproduce then triage |
| A6-ECON1A-008 | low | econ1-additions | `content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-o` | open — reproduce then triage |
| A6-ECONOM-002 | low | econometrics-2 | `content/year-2/econometrics-2/lesson-05-forecasting-evaluation.h` | open — reproduce then triage |
| A6-ECONOM-003 | low | econometrics-2 | `content/year-2/econometrics-2/lesson-02-ar-ma-arma-box-jenkins.h` | open — reproduce then triage |
| A6-ECONOM-004 | low | econometrics-2 | `content/year-2/econometrics-2/lesson-04-unit-roots-spurious-coin` | open — reproduce then triage |
| A6-FINANC-002 | low | financial-engineering | `content/year-3/financial-engineering-and-stochastic-calculus/les` | open — reproduce then triage |
| A6-FINANC-003 | low | financial-engineering | `content/year-3/financial-engineering-and-stochastic-calculus/les` | open — reproduce then triage |
| A6-FINANC-004 | low | financial-engineering | `data/parts/module-y3-financial-engineering-and-stochastic-calcul` | open — reproduce then triage |
| A6-FINANC-005 | low | financial-engineering | `content/year-3/financial-engineering-and-stochastic-calculus/les` | open — reproduce then triage |
| A6-FOUN-001 | low | foundations-maths | `content/year-1/mathematical-foundations/lesson-03-sequences-seri` | open — reproduce then triage |
| A6-INVEST-003 | low | investment-portfolio | `content/year-3/investment-and-portfolio-management/lesson-05-fix` | open — reproduce then triage |
| A6-INVEST-004 | low | investment-portfolio | `data/parts/assessments-y3-investment-and-portfolio-management-ex` | open — reproduce then triage |
| A6-INVEST-005 | low | investment-portfolio | `data/parts/assessments-y3-investment-and-portfolio-management-ex` | open — reproduce then triage |
| A6-INVEST-006 | low | investment-portfolio | `content/year-3/investment-and-portfolio-management/lesson-05-fix` | open — reproduce then triage |
| A6-INVEST-007 | low | investment-portfolio | `content/year-3/investment-and-portfolio-management/lesson-01-por` | open — reproduce then triage |
| A6-INVEST-008 | low | investment-portfolio | `content/year-3/investment-and-portfolio-management/lesson-03-cap` | open — reproduce then triage |
| A6-INVEST-009 | low | investment-portfolio | `content/year-3/investment-and-portfolio-management/lesson-05-fix` | open — reproduce then triage |
| A6-INVEST-011 | low | investment-portfolio | `two files (grouped: same class of last-digit slip)` | open — reproduce then triage |
| A6-MACHIN-004 | low | machine-learning | `content/year-2/machine-learning/lesson-03-classification-metrics` | open — reproduce then triage |
| A6-MACHIN-005 | low | machine-learning | `content/year-2/machine-learning/lesson-01-learning-problem-bias-` | open — reproduce then triage |
| A6-MACHIN-006 | low | machine-learning | `data/parts/assessments-y2-machine-learning-extra.js` | open — reproduce then triage |
| A6-MACHIN-007 | low | machine-learning | `content/year-2/machine-learning/lesson-04-trees-forests-boosting` | open — reproduce then triage |
| A6-MACHIN-008 | low | machine-learning | `content/year-2/machine-learning/lesson-01-learning-problem-bias-` | open — reproduce then triage |
| A6-OPTI-001 | low | optimisation-or | `content/year-2/operations-research/lesson-04-lagrange-kkt.html` | open — reproduce then triage |
| A6-OPTI-002 | low | optimisation-or | `content/year-2/operations-research/lesson-04-lagrange-kkt.html` | open — reproduce then triage |
| A6-OPTI-003 | low | optimisation-or | `content/year-2/operations-research/lesson-04-lagrange-kkt.html` | open — reproduce then triage |
| A6-OPTI-004 | low | optimisation-or | `data/parts/module-y2-operations-research.lessons.js` | open — reproduce then triage |
| A6-OPTI-005 | low | optimisation-or | `data/parts/module-y2-operations-research.qbank.js` | open — reproduce then triage |
| A6-OPTI-006 | low | optimisation-or | `data/parts/module-y2-operations-research.qbank.js` | open — reproduce then triage |
| A6-PLAT-008 | low | platform-audit | `docs/EFDS_2024_COHORT_CROSSWALK.md` | open — reproduce then triage |
| A6-PLAT-009 | low | platform-audit | `content/foundation-companion/integration.html` | open — reproduce then triage |
| A6-PLAT-010 | low | platform-audit | `data/parts/assessments-fc-integration.js` | open — reproduce then triage |
| A6-PROB-002 | low | probability-statistics | `content/foundation-companion/probability/lesson-05-expectation-v` | open — reproduce then triage |
| A6-PROB-003 | low | probability-statistics | `content/foundation-companion/statistical-inference/lesson-04-con` | open — reproduce then triage |
| A6-PROB-004 | low | probability-statistics | `content/foundation-companion/statistical-inference/lesson-05-hyp` | open — reproduce then triage |

---

# Full findings (verbatim from scope reports)

### A6-CORPOR-001
- **Severity:** medium
- **File:** `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js`
- **Location:** `markScheme` field (line 20), against the `[n marks: …]` tags at the head of each `explain`
- **Evidence:** markScheme: *"Allocation: Q1–Q9 and Q11–Q13 are 3 marks each (…); Q10 and Q14 are 2 marks each (1 for the verdict, 1 for the mechanism). Total 40."* The file header also asserts *"the per-question mark allocation is carried at the head of each explanation as well as in the markScheme field below — the two agree."*
- **Reproduction:** reading the 14 `explain` strings in order, the tags are: Q1 `[3]`, Q2 `[3]`, Q3 `[3]`, Q4 `[3]`, Q5 `[3]`, Q6 `[3]`, Q7 `[3]`, Q8 `[3]`, **Q9 `[2 marks: 1 for naming data snooping, 1 for the multiple-testing mechanism]`**, **Q10 `[3 marks: 1 for the monthly ratio, 1 for the correct annualisation factor, 1 for the value]`**, Q11 `[3]`, Q12 `[3]`, Q13 `[3]`, Q14 `[2]`. The two 2-mark items are the two multiple-choice questions, Q9 (LESSON 7, data snooping) and Q14 (PROOF), which is also what "1 for the verdict, 1 for the mechanism" describes. Q10 is the LESSON 8 Sharpe-ratio numeric, tagged 3.
- **Expected:** markScheme should read "Q1–Q8 and Q10–Q13 are 3 marks each; Q9 and Q14 are 2 marks each."
- **Actual:** markScheme names Q9 as a 3-mark question and Q10 as a 2-mark question — both wrong by one place.
- **Note:** the *total* is unaffected: 12 × 3 + 2 × 2 = 40, matching the stated 40 marks over 14 questions, and `estMinutes: 90` matches `timeLimitMin: 90`.
- **Recommended minimal fix:** in the `markScheme` string replace "Q1–Q9 and Q11–Q13" with "Q1–Q8 and Q10–Q13", and "Q10 and Q14" with "Q9 and Q14".
- **Confidence:** high

### A6-CORPOR-002
- **Severity:** medium
- **File:** `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js`
- **Location:** quiz `y2-corporate-finance-and-capital-markets-module-test`, Q4 (LESSON 3, 3-year 5% bond at 4%), `explain`
- **Evidence:** *"Forgetting to add the face value to the final coupon gives 13.3502, a magnitude error that the par check catches at once."*
- **Reproduction:**
```python
5/1.04 + 5/1.04**2 + 5/1.04**3   # -> 13.875455166135641
5/1.04 + 5/1.04**2 + 105/1.04**3 # -> 102.77509103322713  (the stated answer, correct)
100/1.04**3                      # -> 88.89963586709148   (the omitted face-value PV)
```
- **Expected:** 13.8755 (the three coupons alone).
- **Actual:** the explanation states 13.3502, which does not arise from the described error, nor from any near-miss I could reconstruct (a 3-year £5 annuity reaches 13.3502 only at a yield of about 6.02%).
- **Recommended minimal fix:** change "13.3502" to "13.8755".
- **Confidence:** high (the stated *answer*, 102.7751, is correct; only the distractor value in the explanation is wrong)

### A6-CORPOR-003
- **Severity:** medium
- **File:** `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js`
- **Location:** module test, Q6 (LESSON 4, two-asset portfolio standard deviation), `explain`
- **Evidence:** *"Substituting the correlation 0.3 in place of the covariance 60 in the cross term is the classic slip and gives 12.9%."*
- **Reproduction:**
```python
from math import sqrt
sqrt(0.4**2*100 + 0.6**2*400 + 2*0.4*0.6*60)   # -> 13.740451  (stated answer, correct)
sqrt(0.4**2*100 + 0.6**2*400 + 2*0.4*0.6*0.3)  # -> 12.654801  (the described slip)
sqrt(0.4**2*100 + 0.6**2*400)                  # -> 12.649111  (dropping the cross term entirely)
```
- **Expected:** 12.65% (both the described slip and the drop-the-cross-term variant land there).
- **Actual:** 12.9% is stated; no variant of the described error reaches it (12.9% would need a portfolio variance of 166.41 %², i.e. a cross term of 6.41 %²).
- **Recommended minimal fix:** change "12.9%" to "12.65%".
- **Confidence:** high (the answer 13.7405 and its "below the 16% weighted average" sanity check are both correct)

### A6-CORPOR-004
- **Severity:** medium
- **File:** `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js`
- **Location:** module test, Q12 (LESSON 9, WACC at `r_U`=10%, `r_D`=5%, τ=30%, D/E=0.7), `explain`
- **Evidence:** *"Using \\(D/E\\) directly as \\(D/V\\) is the most common slip and would give 8.35%; omitting \\((1-\tau)\\) discards the tax shield and gives 9.3824%."*
- **Reproduction:**
```python
rE = 12.45
# correct: E/V = 1/1.7, D/V = 0.7/1.7
(1/1.7)*rE + (0.7/1.7)*5*0.7        # -> 8.764706   (stated answer, correct)
10*(1 - 0.3*0.7/1.7)                # -> 8.764706   (identity check in the explain, correct)
(1/1.7)*rE + (0.7/1.7)*5            # -> 9.382353   (omitting (1-tau), correct as stated)
# the described slip: D/V = 0.7, hence E/V = 0.3
0.3*rE + 0.7*5*0.7                  # -> 6.185
0.3*rE + 0.7*5                      # -> 7.235   (slip plus no (1-tau))
(1/1.7)*rE + 0.7*5*0.7              # -> 9.7735  (D/V=0.7 but E/V left un-normalised)
10*(1 - 0.3*0.7)                    # -> 7.9     (slip inside the identity)
```
- **Expected:** 6.185% for the error as described (D/V = 0.7, E/V = 0.3).
- **Actual:** 8.35% is stated; none of the four plausible readings of "using D/E directly as D/V" produces it.
- **Recommended minimal fix:** change "8.35%" to "6.19%" (or restate the slip so that it matches whatever value was intended). The second distractor value, 9.3824%, is correct and needs no change.
- **Confidence:** high for "8.35% is not the value of the described slip"; medium on which single number the author intended.

### A6-CORPOR-005
- **Severity:** low
- **File:** `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js`
- **Location:** module test, Q2 (LESSON 2, NPV of −1000, 400, 500, 600 at 8%), `explain`
- **Evidence:** *"A common slip is to discount the year-3 flow by \\(1.08\times3\\) rather than \\(1.08^{3}\\), which is simple rather than compound discounting and gives 483.87 for that term."*
- **Reproduction:**
```python
600/(1.08*3)      # -> 185.185185   (what the written expression says)
600/(1 + 0.08*3)  # -> 483.870968   (what "483.87" and "simple discounting" mean)
```
- **Expected:** the divisor for simple discounting is \(1 + 0.08\times 3 = 1.24\).
- **Actual:** the expression printed is \(1.08\times 3 = 3.24\), which gives 185.19, not the quoted 483.87. The quoted value is right; the formula beside it is not.
- **Recommended minimal fix:** replace `\\(1.08\\times3\\)` with `\\(1+0.08\\times3\\)`.
- **Confidence:** high (the stated answer, NPV = 275.3391, is correct; the discount factors 370.370370 / 428.669410 / 476.299344 all reproduce exactly)

### A6-CORPOR-006
- **Severity:** medium
- **File:** `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js`
- **Location:** file header comment (lines 2–7) versus module-test Q9 and Q14
- **Evidence:** header: *"Distinct in every question from y2-corporate-finance-and-capital-markets-exam, …-ps1, ps-tvm-bonds, ps-portfolio-capm **and every lesson quiz**"*.
- **Reproduction:** two of the fourteen items are substantively the same question as an existing lesson-quiz item:
  1. **Q9** — *"A researcher tests 200 candidate trading rules on the same price history, reports the best one (in-sample t = 3.1) and concludes that markets are inefficient."* against `y2-cf-l07-check` question 5 — *"A researcher scans 200 candidate trading signals, finds one with an in-sample t-statistic of 3.1, and reports a new anomaly."* Identical scenario, identical numbers (200 and 3.1), identical correct concept (data snooping / multiple testing), and even the same "about 10 false positives among 200 tests at 5%" line in both explanations.
  2. **Q14** — *"Modigliani–Miller Proposition I holds that \(V_L = V_U\)… The argument establishing it is:"* against `y2-cf-l09-check` question 3 — *"Modigliani–Miller Proposition I is established by which argument?"* The four options are the same four propositions (arbitrage/homemade leverage; investor-preference assumption; accounting identity; empirical correlation) in permuted order. The same item appears a third time as the first proof/derivation item in the new qbank (*"Modigliani–Miller Proposition I is proved by:"*).
- **Expected:** either genuinely distinct items, or a header that does not claim distinctness from lesson quizzes.
- **Actual:** the header's distinctness claim is false for at least these two questions. `tools/check_duplicates.py` does not catch this because it compares exact strings and only within `moduleData.questions`.
- **Recommended minimal fix:** re-scenario Q9 (different number of tested rules and a different t statistic, or switch it to the joint-hypothesis problem, which the current explanation already names as the secondary objection) and re-scenario Q14 (e.g. ask which *assumption* the arbitrage step relies on, which is not yet asked anywhere); or soften the header comment.
- **Confidence:** high

### A6-CORPOR-007
- **Severity:** low
- **File:** `data/parts/module-y2-corporate-finance-and-capital-markets.qbank.js`
- **Location:** file header comment (lines 4–6) versus retrieval items 9, 13 and 14
- **Evidence:** header: *"that base part and every existing lesson quiz are untouched and **none of their items is repeated here**."*
- **Reproduction:** three of the 25 retrieval items restate an existing lesson-quiz item almost option for option:
  - qbank *"Modified duration relates to Macaulay duration by: \(D^{*}=D/(1+y)\)"* vs `y2-cf-l03-check` Q2 *"For an annual-pay bond at yield \(y\), the modified duration equals"* — same correct option and same first three distractors (\(D(1+y)\), \(D/(1+y)\), \(D\)).
  - qbank *"The sample variance of returns uses the divisor \(n-1\) rather than \(n\) because"* vs `y2-cf-l08-check` Q3 (same question about the same divisor, same correct reason).
  - qbank *"For two assets with weights \(w\) and \(1-w\), the portfolio variance is"* vs `y2-cf-l04-check` Q5 (same four candidate expressions, relabelled \(w_1, w_2\)).
  In addition the share-repurchase item is now templated three times across the batch with only the numbers changed — qbank item 23 (500,000 shares at £24, £3m bought back), `y2-cf-l09-check` Q1 (400,000 at £15, £900k) and module-test Q13 (800,000 at £12.50, £2m) — with near-verbatim explanations ("assets and share count fell in the same proportion… A DIVIDEND of the same £X would instead pay…").
- **Expected:** no repeats, per the header, or a header that acknowledges deliberate spaced repetition.
- **Actual:** three near-verbatim repeats plus one three-way template.
- **Recommended minimal fix:** replace the three repeated retrieval items with items on untouched ground (e.g. the annuity-due adjustment, the \(R^2 = \beta^2\sigma_m^2/\sigma_i^2\) identity, the covariance-units 10,000 factor), or amend the header claim. Vary the buyback template (e.g. make one of the three a debt-funded buyback).
- **Confidence:** high on the facts; medium on whether the project intends these to count as defects rather than deliberate reinforcement.

### A6-CORPOR-008
- **Severity:** low
- **File:** `data/parts/module-y2-corporate-finance-and-capital-markets.qbank.js`
- **Location:** interview-format item 1 (*"Debt is cheaper than equity, so shouldn't a firm borrow as much as it can?"*), `explain`
- **Evidence:** *"In the worked benchmark, moving from no debt to a debt-equity ratio of 2/3 raised \\(r_E\\) from 12% to 16% and left the WACC at 12%. With a 25% tax rate the WACC does fall — **to 10.59% at that gearing** …"*
- **Reproduction:**
```python
# tau = 0.25 at D/E = 2/3  ->  D/V = 0.4
rE = 0.12 + 0.06*0.75*(2/3)          # -> 0.15
0.6*rE + 0.4*0.06*0.75               # -> 0.108      = 10.80%
0.12*(1 - 0.25*0.4)                  # -> 0.108      identity check
# 10.5882% belongs to D = 4,000,000 WITH tax, where V_L = 8.5m and E_L = 4.5m
0.12 + 0.06*0.75*(4/4.5)             # -> 0.16
(4.5/8.5)*0.16 + (4/8.5)*0.06*0.75   # -> 0.1058824  = 10.5882%,  D/E = 8/9, not 2/3
```
- **Expected:** at the stated gearing (D/E = 2/3) the taxed WACC is 10.80% with \(r_E\) = 15%. 10.5882% is the WACC at the same debt *level* (£4,000,000), which under tax is a D/E of 8/9 because the equity is smaller (£4.5m, not £6m).
- **Actual:** "at that gearing" attaches 10.59% to D/E = 2/3, which a learner who recomputes will not reproduce.
- **Recommended minimal fix:** replace "at that gearing" with "at the same £4m of debt (where the taxed D/E is 8/9)", or change 10.59% to 10.80%.
- **Confidence:** high on the arithmetic; medium on severity, since "that gearing" could be read loosely as "that debt level".

### A6-CORPOR-009
- **Severity:** low
- **File:** `content/year-2/corporate-finance/lesson-09-payout-capital-structure.html`
- **Location:** confidence-check quiz `y2-cf-l09-check`, question 5 (debt-funded buyback, EPS +20%) — choice 0 (the keyed correct answer) and its `explain`
- **Evidence:** choice 0: *"It is unchanged — the repurchase cut the share count, and the price–earnings ratio **falls by the same proportion that EPS rose**"*. `explain`: *"EPS rises because the denominator shrank **and because interest is subtracted from a smaller equity base**"*.
- **Reproduction:** construct the benchmark case that produces exactly +20% EPS (all-equity firm, V = £10m, 1,000,000 shares at £10, EBIT £1.2m, `r_D` = 6%, no taxes):
```python
# solve (1.2e6 - 0.06D)/(1e6 - D/10) = 1.2 * 1.20
D = 0.24e6/0.084                    # -> 2,857,142.86
n = 1e6 - D/10                      # -> 714,285.71 shares
E = 10e6 - D                        # -> 7,142,857.14  ->  price 10.00, unchanged
eps0, eps1 = 1.2, (1.2e6-0.06*D)/n  # -> 1.20, 1.44   (+20%)
pe0, pe1  = 10/eps0, 10/eps1        # -> 8.3333, 6.9444
pe1/pe0 - 1                         # -> -0.16667
```
- **Expected:** the P/E falls by the *reciprocal* factor 1/1.20, i.e. by 16.67%, so that price = EPS × P/E is unchanged. It does not fall "by the same proportion that EPS rose" (20%).
- **Actual:** the keyed choice asserts equal proportions; and the explanation gives "interest is subtracted from a smaller equity base" as a *reason EPS rises*, when subtracting interest pushes EPS down — the share-count reduction is the only reason it rises.
- **Recommended minimal fix:** change the choice to "…the price–earnings ratio falls by exactly the offsetting factor, leaving the price unchanged", and in the explanation change "and because interest is subtracted from a smaller equity base" to "even though interest is now subtracted from the earnings".
- **Confidence:** high on the arithmetic; the keyed index (0) is still unambiguously the best answer, so this is a precision fix, not a mis-keyed question.

### A6-CORPOR-010
- **Severity:** low
- **File:** `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js`
- **Location:** module test, Q13 (and, less sharply, Q8) — the `[3 marks: …]` breakdowns
- **Evidence:** Q13 asks only *"How many shares remain outstanding?"* but its breakdown is *"[3 marks: 1 for the shares retired, 1 for the shares remaining, **1 for the price afterwards**.]"*. Q8 asks only for the CAPM alpha but allocates *"1 for the interpretation"*.
- **Reproduction:** the question types are `numeric` with a single `answer` (640000 and 1 respectively), so a candidate is scored on one value; a third of the marks in Q13 is attached to a quantity the question never asks for.
- **Expected:** each mark descriptor should map onto something the question asks the candidate to produce.
- **Actual:** one of three marks in each of Q13 and Q8 is unearnable as the question is worded.
- **Recommended minimal fix:** extend Q13's stem with "…and state the share price afterwards" (the explanation already works it out), or re-split the marks as "1 for the shares retired, 2 for the shares remaining". Same for Q8.
- **Confidence:** medium (arguably a deliberate convention across this platform's exam parts; I did not check the other modules' mark tags, which are outside my scope)

---

## Checked but correct

Everything below was recomputed and **agrees**. Counts are of independently recomputed numbers unless stated.

**Lesson — payout arithmetic (≈30 numbers).** Checkpoint 1 (a)–(d): price £20.00, dividend £5.00, ex-div £15.00, 12,500 shares retired, 37,500 remaining, price £20.00, all three wealth routes £4,000 (including the "proportional 25% = 50 shares" figure, which is the correct proportion since 12,500/50,000 = 25%). Main payout example: £2.5m/100,000 = £25.00; dividend £5.00; \(P_{ex}\) = £20.00; 20,000 shares retired; 80,000 remaining; \(P_{after}\) = £25.00; holder wealth £2,500 on all three routes; EPS £3.00 vs £3.75 (+25%); P/E 6.6667 in both cases (verified to 10 dp); homemade repurchase 500/20 = 25 shares → 125 × £20 = £2,500. I also derived the general EPS condition algebraically and confirmed the lesson's statement ("a repurchase raises EPS whenever the earnings yield exceeds the return the cash was earning") is exactly the condition \(r_{cash} < X/(nP)\).

**Lesson — dividend irrelevance with a funding share issue (≈20 numbers).** Project PV 2,200,000/1.10 = £2,000,000; £25.00 per share. Policy A: ex-div £20.00, £22.00 at t=1, 5.00 + 22.00/1.10 = £25.00. Policy B: residual to old holders (2,000,000 − 300,000)/100,000 = £17.00; new shares 300,000/17 = 17,647.0588; total count 117,647.0588; price check 2,000,000/117,647.0588 = £17.00 exactly; t=1 per-share £18.70 exactly; 18.70/1.10 = £17.00; wealth 8.00 + 17.00 = £25.00. I additionally checked the new investors' claim is fair: 17,647.0588 × 18.70 / 1.10 = £300,000, exactly what they paid. Policy C: 20,000 retired, £25.00, £27.50 = 25 × 1.10. Summary table rows all consistent.

**Lesson — central MM I/II example and its checkpoint (≈20 numbers).** \(V_U\) = 10,000,000; \(E_L\) = 6,000,000; interest 240,000; equity flow 960,000; \(r_E\) = 16% from cash flows **and** 16% from Proposition II (two genuinely independent routes, as the text claims); WACC = 0.6(0.16) + 0.4(0.06) = 12%; 1,200,000/0.12 = £10,000,000. Checkpoint at D = £8m: E = £2m, interest 480,000, flow 720,000, \(r_E\) = 36% both ways, WACC = 12%.

**Lesson — Proposition I arbitrage proof (both cases) and the priced trade (≈12 numbers).** The algebra of Case 1 (sell \(\alpha E_L\), borrow \(\alpha D\), buy \(\alpha V_U\); income \(\alpha(X - r_D D)\) unchanged; surplus \(\alpha(V_L - V_U)\)) and Case 2 (sell \(\alpha V_U\), buy \(\alpha E_L\) and \(\alpha D\); income \(\alpha X\) unchanged; surplus \(\alpha(V_U - V_L)\)) are both correct and both directions are shown, which is the requirement the text itself sets. The priced table: \(E_L\) = £7m, stake £70,000, income £9,600, borrow £40,000 (−£2,400), buy 1% of U for £100,000 (+£12,000), net cash +£10,000, income after = 12,000 − 2,400 = £9,600 unchanged, surplus = 0.01 × £1,000,000. The "where the proof is vulnerable" paragraph correctly identifies the three frictions (personal borrowing rate, tradability of the firm's debt, short selling).

**Lesson — Proposition II derivation and table (7 rows × 5 columns = 35 cells).** Steps 1–5 of the derivation are algebraically valid as written. Every table row recomputed: D/E of 0, 0.25, 0.5, 0.6667, 1, 2, 3 give D/V of 0, 0.2, 0.3333, 0.4, 0.5, 0.6667, 0.75 and \(r_E\) of 12, 13.5, 15, 16, 18, 24, 30 per cent, with WACC = 12.00% at every row (exact; the displayed rounded-weight arithmetic differs in the fourth decimal only, e.g. 0.6667(15) + 0.3333(6) = 12.0003, which is display rounding and not an error). The beta translation \(\beta_E = \beta_U + (\beta_U - \beta_D)D/E\) and its riskless-debt reduction \(\beta_U(1 + D/E)\) are correct, as is the "\(r_E\) line bends downward once \(r_D\) rises" amendment.

**Lesson — interest tax shield (≈20 numbers).** \(V_U\) = 900,000/0.12 = £7,500,000; taxable profit £960,000; tax £240,000; equity flow £720,000; total to all investors £960,000 vs £900,000 unlevered; difference £60,000 = τ × interest; PV = τD = £1,000,000; \(V_L\) = £8,500,000; \(E_L\) = £4,500,000; \(r_E\) = 16% from cash flows and 16% from tax-adjusted Proposition II; WACC = 0.529412(0.16) + 0.470588(0.045) = 0.1058824; and 900,000/0.1058824 = £8,500,000 exactly. Four-row table (D = 0, 2m, 4m, 6m): \(V_L\) 7.5/8.0/8.5/9.0m, \(E_L\) 7.5/6.0/4.5/3.0m, \(r_E\) 12.00/13.50/16.00/21.00%, WACC 12.0000/11.2500/10.5882/10.0000% — all exact, and the unlevered-flow/WACC route returns each \(V_L\) to the penny.

**Lesson — trade-off, recapitalisation and diagnosis (≈20 numbers).** Trade-off table (5 rows) exact, including both marginal statements (£4m→£6m: +£500,000 shield − £300,000 cost = +£200,000; £6m→£8m: +£500,000 − £750,000 = −£250,000) and the optimum at £6,000,000 / £8,550,000. Recapitalisation: £10.00 → £10.60, 1,132,075.47 shares retired, 3,867,924.53 remaining, 41,000,000/3,867,924.53 = £10.60 exactly, gain £600 on 1,000 shares. Tax checkpoint: τD = £3m, \(V_L\) = £33m, \(E_L\) = £23m, net gain £1.2m = 4% of £30m, break-even probability 3/12 = 25%. Diagnosis paragraph: the deliberately-wrong WACC 0.529412(0.12) + 0.470588(0.045) = 0.0847059 and its implied £10,625,000 both reproduce exactly.

**Lesson — practice-question solutions 1–5 (≈35 numbers).** Solution 1: £25.00, £3.00, £22.00, 24,000/176,000, £25.00, the 12% symmetry, 60 shares sold, £12,500 by two routes, EPS 3.50/3.9773, P/E 6.2857 both ways, +13.6% EPS. Solution 2: \(V_U\) = £9m, undervalued by £600,000, \(E_L\) = £5.4m, interest £150,000, equity flow £750,000, the full 2% Case-2 arbitrage (£180,000 raised, £168,000 spent, £18,000 income both sides, £12,000 surplus = 0.02 × 600,000), \(r_E\) = 12.5% both ways, WACC = 10%. Solution 3: \(r_E\) = 15.8% and WACC = 11% with no tax; \(r_E\) = 14.84% and WACC = 10.0222% with τ = 20%; and the independent identity \(r_U(1-\tau D/V)\) = 0.1002222 agreeing to seven decimals. Solutions 4 and 5 recomputed in full (£10.60, 1,132,075.47, £41m/3,867,924.53, £600; and £2m shield, £20.6m, £600,000 = 3%, 20% break-even probability).

**Lesson — code (4 blocks).** `tools/run_code_examples.py` on this file: **3 executed, 3 passed, 0 failed, 0 skipped**. The three `expected-output` blocks match the actual output exactly, including the no-tax benchmark table (all WACC 12.0000%, equity CF/\(E_L\) reproducing \(r_E\) at every debt level), the tax table, the two-route levered-value agreement at D = 2m/4m/6m, the shield cash-flow lines (interest 240,000, saving 60,000, PV 1,000,000, 960,000 vs 900,000), the arbitrage lines (70,000 + 40,000 − 100,000 = 10,000, income difference 0) and the trade-off table with its £6,000,000 optimum. State is genuinely carried across blocks (`EBIT`, `r_U`, `r_D`, `firm` are defined in block 1 and used in blocks 2 and 3). The `pyrunner` textarea also executes cleanly and its `equity CF/E_L` column reproduces \(r_E\) at every debt level under tax.

**Lesson — confidence-check quiz (5 questions).** Q1 numeric 340,000 correct (60,000 retired; the 15% symmetry and the £5,100,000/340,000 = £15.00 check both hold). Q2 numeric 21% correct (Prop II and the WACC cross-check 0.4(21) + 0.6(6) = 12 both verified). Q3 `answer: 0` points at the arbitrage option — correct. Q4 numeric 10.59% correct, and the two distractor values in its explanation (11.29% from omitting (1−τ); £8,500,000 from the reverse check) both reproduce. Q5 `answer: 0` points at the "unchanged" option — correct as keyed (see A6-CORPOR-009 for the wording precision only).

**Lesson — KaTeX and structure.** Zero raw `<`-followed-by-letter hazards inside `\( \)` or `$$ $$` anywhere in the four files (the platform-wide escape appears to have held: `V_L &gt; V_U`, `V_L &lt; V_U`, `g&lt;r` are all escaped; the remaining raw `<` characters are `|a|<1` and `g<0`, where `<` is followed by a digit and is therefore inert in HTML). 22 `<div>`/22 `</div>`, 8/8 `<details>`, 5/5 `<table>`, 6/6 `<pre>`; all five tables have matching header and body cell counts. All ten internal links resolve to files that exist.

**Module test — the 12 numeric answers.** Q1 EAR 9.3807% (and "understates by 0.38 percentage points" ✓); Q2 NPV £275.3391 with all three discount factors ✓; Q3 annuity £1,840.0218, plus the perpetuity sanity bound £4,166.67 and the annuity-due £1,950.4231 ✓; Q4 bond 102.7751 ✓; Q5 modified duration 3.8095 and the −0.95% for 25 bp ✓; Q6 σ = 13.7405% and the 16% weighted-average bound ✓; Q7 minimum-variance weight 80/85 = 0.9412 and the "A is safer, 5% vs 10%" reading ✓; Q8 alpha = 1 pp and the 10.4% double-counting distractor ✓; Q10 annualised Sharpe 0.8119 and the 2.8125 distractor ✓; Q11 \(r_E\) = 12.45% and the 13.5% no-tax comparison ✓; Q12 WACC 8.7647% by both the weighted formula and \(r_U(1-\tau D/V)\), plus the 9.3824% distractor ✓; Q13 640,000 shares, £12.50 unchanged, and the £2.50 dividend alternative ✓. The MC keys (Q9 → 0, Q14 → 0) both point at the correct choice. The test does sample all nine lessons in order as the header claims, and the mark total is 40.

**Question bank — 40 items.** Every `answer: 0` key points at a correct statement; I checked all 40 individually, including the ones with subtle distractors (continuous compounding \(e^r-1\) vs \(\ln(1+r)\); \(g<r\) convergence; NPV-vs-IRR units; convexity sign; the \(n-1\) correction making the estimate *larger*; \(w^*\) numerator carrying \(\sigma_B^2\); \(\sigma_i^2 = \beta_i^2\sigma_m^2 + \sigma_\varepsilon^2\); Sharpe scaling by \(\sqrt{12}\); \(\tau D\) with the rate cancelling; homemade leverage; asset substitution; Lintner smoothing). Embedded numbers recomputed and correct: (1.02)⁴ − 1 = 8.2432%; monthly Sharpe 0.25 → 0.8660 (not 3.0); τ = 0.20, D = £15m → £3m shield; 3,000,000/24 = 125,000 retired, 375,000 left, £9m/375,000 = £24, dividend alternative £6 → £18; 500 shares at £25 selling 60 → £1,500 + £11,000 = £12,500; £50m + £12m × 25% → £10.60 and 1,132,075 shares. The 8 flashcards are all correct, including \(\text{WACC} = r_U(1 - \tau D/V)\) and \(\beta_E = \beta_U(1 + D/E)\). The header's stated mix (25 retrieval, 6 proof, 2 interview, 7 conceptual = 40) matches the file exactly.

**Registry.** `module-y2-corporate-finance-and-capital-markets.lessons.js` appends `y2-cf-l09` with a URL that resolves, prerequisites (`algebra` 3, `quant-finance-applications` 1) that match the lesson's stated prerequisites, and no clash with the base part's `y2-cf-l01`…`l08`. The build has picked all three parts up: `y2-cf-l09` and the new qbank text are present in `data/generated.js`, and the module test is present in `data/assessments.js`.

**Conventions specifically hunted for and not found.** No variance-vs-standard-error confusion (Q6 asks for and returns a standard deviation; the covariance is carried in %² with units stated). No per-unit/per-1% Greek issues (none in scope). No compounding-convention errors — nominal-to-effective is handled correctly in Q1 and in qbank items 2 and 3, and the perpetuities are all consistently end-of-period. No leakage or look-ahead in the code (the code is deterministic algebra, no data, no seeds). No sign errors in the arbitrage proof (both directions carry the correct inequality). No book-vs-market-value slips: every equity value in the lesson is the residual \(V_L - D\) at market, and the WACC items all specify market weights. No mis-stated null hypotheses (the only inference item, Q9, is about the distribution of the maximum, which it states correctly).

### False positives I raised and then withdrew (16)

Recorded for honesty, because the brief asks for it:

1. "The buyback … raised the price in exactly the same proportion" (line 118) — reads as an absolute claim, but the surrounding sentence compares the two *policies* (£20 vs £25 against £3.00 vs £3.75), where +25% is right. Withdrawn.
2. Same for the flashcard "the price rose from £20 to £25 in the same proportion". Withdrawn.
3. "a repurchase raises EPS whenever the earnings yield on the cash used exceeds the return the cash was earning" — I derived the condition and it is exactly \(r_{cash} < X/(nP)\). Correct. Withdrawn.
4. Prop II table rows where the rounded weights give 12.0003% / 11.9994% — display rounding of a 4-dp weight, not a computational error. Withdrawn.
5. \(0.06 \times 0.75 \times 0.888889 = 0.04\) in the tax-adjusted Prop II line — exact. Withdrawn.
6. Checkpoint 1(d)'s "proportional 25% (50 shares)" — I initially read 25% as arbitrary; it is 12,500/50,000. Withdrawn.
7. Fractional share count 117,647.06 — I checked the price identity holds to the cent and the lesson flags the idealisation explicitly. Withdrawn.
8. Module test Q12's identity cross-check — verified it is the correct MM-with-tax identity for the \(r_E\) used, not a circular restatement. Withdrawn.
9. Solution 1's "assets and share count both fell by 12%" — both are exactly 12%. Withdrawn.
10. Solution 3(b)'s 0.082444 (true value 0.0824445) — truncation at 6 dp, consistent with the stated convention. Withdrawn.
11. qbank item 23's "a DIVIDEND of the same £3m would pay £6 per share and drop the price to £18" — correct on 500,000 shares. Withdrawn.
12. Module test Q8's 10.4% distractor — correct for \(r_f + \beta E[R_m]\). Withdrawn.
13. Module test Q10's 2.8125 distractor — correct for ×12. Withdrawn.
14. Module test Q3's £1,950.4231 annuity-due — correct. Withdrawn.
15. Diagnosis paragraph's 8.47% and £10,625,000 — both correct for the deliberately-wrong calculation being illustrated. Withdrawn.
16. `\(g<0\)` and `\(|a|<1\)` as KaTeX hazards — `<` is followed by a digit, which the HTML parser leaves as text; the hazard rule is `<` followed by a letter. Withdrawn.

## Not checked / out of scope

- The eight earlier lessons (`lesson-01`…`lesson-08`) and their quizzes, except where I had to read a specific question to test a duplication claim (lesson-02 Q1, lesson-03 Q2, lesson-04 Q5, lesson-07 Q5, lesson-08 Q3, lesson-09 quiz in full).
- `data/parts/assessments-y2-corporate-finance-and-capital-markets.js` (the pre-existing exam and problem sets) — I read only its question stems, to test the new test's distinctness claim; I did not verify its arithmetic.
- `data/parts/module-y2-corporate-finance-and-capital-markets.js` (base part) — read only for its 7 question stems, 14 flashcard fronts and lesson ids, for the duplication comparison. Its own numbers were not re-verified.
- The module hub page `content/year-2/corporate-finance-and-capital-markets.html` — I confirmed it exists but did not check that its formula sheet, topic checklist or assessment list were updated to mention lesson 9, which the lesson's "Next action" section promises they are.
- Whether the mark-descriptor convention flagged in A6-CORPOR-010 is a platform-wide pattern (that would require reading other modules' exam parts).
- Rendering behaviour in a browser (KaTeX output, quiz interactivity, `pyrunner` in Pyodide) — checked statically and by executing the Python locally, not in the page.
- `mistake-patterns` ids (`algebra-slip`, `conditions-ignored`, `notation-misread`, `units-scaling`, `compounding-convention`, `wrong-limits`, `probability-misinterpretation`, `causal-misinterpretation`) were not validated against `data/mistake-patterns.js`; that roster check belongs to `tools/check_rosters.py`.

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

### A6-FOUN-001

- **Severity:** low
- **File:** `content/year-1/mathematical-foundations/lesson-03-sequences-series-taylor.html`
- **Location:** Section "Duration and convexity are the first two Taylor terms", the
  paragraph immediately after the duration/convexity code block, beginning
  "Read the error columns as a demonstration of the \((x-a)^{n+1}\) factor…"
- **Evidence:** the sentence as written —

  > "At a 1 basis point shock the first-order error is \(0.000037\) — **four
  > hundredths of a penny on a hundred pounds** — and at 100 basis points it is
  > \(0.36\), **roughly a hundred times larger** for a hundred-fold larger shock
  > squared, exactly as a quadratic remainder predicts."

  Two numerical statements in that sentence are wrong: the unit conversion, and
  the stated error ratio.

- **Reproduction:**

  ```python
  cf = [(t, 5.0 if t < 10 else 105.0) for t in range(1, 11)]
  def price(y): return sum(a/(1+y)**t for t, a in cf)
  P0 = price(0.05)                       # 100.000000  (per 100 nominal)
  mac = sum(t*a/(1+0.05)**t for t, a in cf)/P0          # 8.107822
  mod = mac/1.05                                        # 7.721735
  for dy in (0.0001, 0.0100):
      err1 = price(0.05+dy) - P0*(1 - mod*dy)
      print(dy*1e4, "bp  first-order error =", round(err1, 6))
  # 1.0   bp  first-order error = 0.000037
  # 100.0 bp  first-order error = 0.361648

  # (a) the unit conversion
  print(0.000037 / 0.01, "pence")        # 0.0037 pence
  # (b) the ratio
  print(0.361648 / 0.000037)             # 9774.3
  ```

  Both page figures (0.000037 and 0.36) are themselves **correct** — they
  reproduce the page's own printed table exactly. The defect is only in the two
  descriptive claims attached to them.

- **Expected:**
  (a) The price is quoted per £100 nominal, so an error of `0.000037` price units
  is £0.000037 = **0.0037 pence ≈ four *thousandths* of a penny**.
  (b) The first-order error scales as \((\Delta y)^2\), so a hundred-fold larger
  shock gives a **≈10,000-fold** larger error; the measured ratio is
  **≈9,770**, which is exactly the point the sentence is trying to make.
- **Actual:** "four **hundredths** of a penny" (ten times too large) and
  "roughly **a hundred times** larger" (about 100 times too small, and it
  contradicts the "shock squared" clause in the same breath).
- **Recommended minimal fix:** replace the sentence with, e.g.

  > "At a 1 basis point shock the first-order error is \(0.000037\) — under four
  > thousandths of a penny on a hundred pounds — and at 100 basis points it is
  > \(0.36\), some ten thousand times larger for a hundred-fold larger shock,
  > exactly as the squared factor in a quadratic remainder predicts."

  No other line changes; the table, the code block, the "factor of 27" claim in
  the next sentence (0.361648 / 0.013341 = 27.1 ✓) and the whole surrounding
  derivation are correct as they stand.
- **Confidence:** high

---

## Checked but correct

Listed because the brief asks for honest positives, not only defects. Each item
below was recomputed independently and **agreed to every digit printed**.

**`fc-optimisation` (6 lessons — no defects found)**
- L1: EOQ (\(Q^*=200\), \(T=600\), \(T(150)=625\), \(T(250)=615\)); monopolist
  \(Q^*=12,P^*=36,\pi=268\) with \(\pi(11)=\pi(13)=266\); closed-interval sweeps;
  \(AC'=(MC-AC)/Q\) derivation and both numerical instances (19.75, 9.75); the
  \(f''=0\) terrace analysis of \(x^4-4x^3\); all 5 practice solutions; quiz (5).
- L2: all 4 stationary points of \(2x^3+6xy^2-3y^3-150x\) with signs, \(D\) values
  and function values (−500, +500, ±300); the 3-variable Hessian minors
  (2, 4, 16); OLS normal equations for (0,1),(1,3),(2,4) → \(\beta_0=7/6,\beta_1=3/2\),
  residuals \((-1/6,1/3,-1/6)\), SSR \(=1/6\); \(x^4+y^4-4xy\) has exactly 3 real
  stationary points; all 5 solutions; quiz (5).
- L3: the completing-the-square proof of all branches including \(A=0\); the
  \(D=0\) gallery; \(D=4n\sum(x_i-\bar x)^2\) identity and its check (24);
  all 5 solutions (incl. \(\pi=378/5=75.6\)); quiz (5).
- L4: chord/tangent/uniqueness proofs; \(e^{2x}-x\) minimum 0.846574;
  \(\ln\) chord check (1.4338 vs 1); the 3-variable minors (−2, +3, −4) and
  optimum (5,4,3) with \(\pi=82\); two-product monopolist (4,5;27,36;188);
  risk premium 82 → CE 81, \(\sqrt{82}=9.0554\); all 5 solutions incl.
  \(2x+e^x=0\) root −0.351734 with \(f=0.827184\); quiz (5).
- L5: **both** derivations of \(\nabla f=\lambda\nabla g\); the envelope proof; the
  cusp \(y^2=x^3\) constraint-qualification failure (system genuinely empty);
  cost-minimisation \(L=40,K=10,C=80,\lambda=4,C^*(q)=4q\); the **bordered
  Hessian** \(\det\bar H=-0.05\) matching \(C''(40)=0.05\); ellipse extremes ±8;
  quasi-linear corner solution and threshold \(m=1\); **two-constraint Markowitz**
  \(w=(\tfrac12,\tfrac34,-\tfrac14)\), \(V=3\), \(\mu=1\), \(\lambda=-6\) — I
  re-derived \(V^*(s)=9s^2-24s+18\) and confirmed \(\partial V^*/\partial s|_{s=1}=-6\),
  so the *negative* shadow price is genuinely correct; \(V^*(12.1)=3.10125\);
  Q5 exact re-solve 27.060043 (predicted 27.06); quiz (5).
- L6: convergence factors \(0.82\), \(-0.8\), \(-1.2\); \(x_{10}=0.687240\),
  \(y_{10}=0.214748\); gradient norm 41.23; the η-sweep readings (2.74, 0.595);
  KKT no-shorting run; and the **challenge task** end-to-end — Σ eigenvalues
  all positive, 9% portfolio σ = 16.2977%, 11% weights
  \([0.5759, 0.5871, -0.1629]\) with \(V=0.050927\), no-shorting
  \((\tfrac14,\tfrac34,0)\) with \(V=0.056875\), ban price \(0.005948\).

**`fc-multivariable` (6 lessons — no defects found)**
- L1: contour radii/gaps (0.586, 0.449, 0.379); the full Cobb–Douglas isoquant
  table (all 12 entries); ray spacing \(20\sqrt2,40\sqrt2,60\sqrt2\); MRS −1.5;
  parallel-line spacing \(6/\sqrt{13}=1.6641\); all 5 solutions; quiz (5).
- L2: both first-principles limits; all four second-order partials of
  \(\ln(x^2+y^2)\) and the harmonic identity; the tangent-plane estimate
  801.675 vs exact 801.635828 (error 0.039172 ≈ 0.005%); MRS \(-\tfrac23 y/x\)
  by two routes; elasticities \(-1/7\) and \(2/7\); Euler's identity
  \(16(33.75)+81(20)=2160\); all 5 solutions; quiz (5).
- L3: the whole directional-derivative compass; \(\theta=67.2°\) from
  \(\cos\theta=1.6/\sqrt{17}\); the exact-2.5 pair
  \(u_1=(0.9928,0.1196)\), \(u_2=(-0.3928,-0.9196)\); the 4-row descent table;
  \(\nabla Q\cdot(-0.390625,1)=0\); all 5 solutions; quiz (5).
- L4: all chain-rule results and their substitution cross-checks (48, 18, 3, 21,
  66, −2, 2, 12); implicit slopes (−1, −6.75, −4/5); growth accounting
  (3.3%, 0.8%, 3.4%, 4.75%, 0.5%).
- L5: the Taylor derivation of the \(D\)-test; the "numerical taste" pair
  (0.032 vs 0.030; 0.090 exact — I confirmed \(h^3+k^3=0\) along that direction);
  \(x^4+y^4-4xy\) full classification; the 3-variable minors (2, 3, 6) and
  \(f=-4/3\); budget tangency \(\lambda=3\); all 5 solutions.
- L6: the 0.64-per-step loss table; \(x=2(0.8)^{20}=0.023058\),
  loss \(5(0.64)^{20}=0.00066461\); the pathology table (0.1/0.45/0.5/0.75/1.0/1.05);
  \(2/\lambda_{\max}=0.13962\) for \(H=\begin{psmallmatrix}6&6\\6&10\end{psmallmatrix}\)
  and the \(|1-0.14\lambda_{\max}|\approx1.005\) slow-divergence claim;
  central-vs-forward difference (12, 12.03, error \(\tfrac h2 f_{xx}=0.03\));
  all 5 solutions; challenge task \(\pi(5.2,4)=264.48\).
  **D1 re-check:** the debugging task's Bug-1-fixed / Bug-2-present state is
  \((0.75,2.5)\) with \(f=-6.8125\) and true \(f_y=0.75+5-5=0.75\) — reproduced
  exactly. D1 was correctly withdrawn; the block is a pedagogical checkpoint,
  not an error.

**`fc-algebra`** — the monic and general completions; the quadratic-formula
derivation; the numeric parallel run on \(2x^2-12x+7\) (\(3\pm\sqrt{22}/2 =
3\pm2.345208\)); all three discriminant cases with vertex forms; the long
division of \(2x^3-3x^2-3x+2\) and its complete factorisation; remainder-theorem
values (3 and 3); the division-algorithm, remainder, factor and rational-root
proofs; the honest \(x^3-x-1\approx1.3247\) irrational-root caveat.

**`fc-functions-graphs`** — the full asymptote taxonomy including the *correct*
"differ by exactly one" caveat (with the \(x^4+1\) over \(x+1\) cubic-asymptote
counterexample, which I verified factorises as \((x+1)(x^3-x^2+x-1)+2\)); the
hole/vertical/horizontal analysis of \((2x^2-8)/(x^2-x-6)\) with all 5 sample
values; range-by-discriminant \(( -\infty,-1-2\sqrt3]\cup[-1+2\sqrt3,\infty)\)
and its calculus cross-check \(x=1\pm\sqrt3\); the four-branch analysis of
\((x^2-5x+6)/(x^3-4x)\); AC minimum £100 at \(q=20\) with the whole 8-column
table; the \(Y(L)\) saturation values; the P/E table.

**`fc-limits-continuity`** — ε–δ definition, one-sided limits, existence
criterion, the three (+1) discontinuity classes, and the IVT/EVT statements are
all stated with correct hypotheses (IVT gives \(c\in(a,b)\) with \(N\) *strictly*
between; EVT requires closed **and** bounded). Both IVT hypothesis-removal
counterexamples are genuine, including the rationals one. Market-clearing
bisection table reproduced to 5 d.p. at every row; \(p^*=3.910833\),
\(D=S=30.935987\); IRR \(=9.701\%\); \(x^3-4x+1\) roots −2.1149, 0.2541, 1.8608.

**`fc-integration` L10** — endpoint \(p\)-test statement and value formula;
\(\int_0^1\ln x=-1\) with the L'Hôpital step; \(\int_0^1 x^{-3/4}=4\);
\(3^{4/3}=4.3267\) and its divergent \(4/3\) sibling; the interior-singularity
split giving \(9/2\) and the honest "same answer, but by luck" note.

**Linear algebra hub** — the 2×2 Sylvester statement is correct as strict-PD
only; rank of the (1,2,3)/(2,1,0)/(4,5,6) matrix is 2 with \(\det=0\);
eigen-pair of \(\begin{psmallmatrix}4&1\\2&3\end{psmallmatrix}\); Σ positive
definite **three ways** (minors 4 & 8; squares \(4(x+y/2)^2+2y^2\); eigenvalues
5.5616 & 1.4384); equal-weight variance 2.75; the least-squares projection
\(a=2/3,b=1\) with residuals \((1/3,-2/3,1/3)\) orthogonal to both regressors.

**`y1-mathematical-foundations`**
- L3 (Taylor/series): the Lagrange-remainder statement and the "ξ is unknown but
  confined" discipline; \(\ln(1+r)\) at ±10% with bounds \(r^3/3=0.000333\) and
  \(0.001/2.187=0.000457\); \(e^{0.1}\) bound 0.00018420 vs error 0.00017092;
  \(\sqrt{1+x}\) bound \(4.43\times10^{-6}\) vs errors \(3.90/-4.10\times10^{-6}\);
  **both ε–N examples including the strict-inequality boundary
  (N = 499, not 498) and the float-vs-exact trap**; the monotone-bounded
  \(a_{n+1}=\sqrt{2+a_n}\to2\) argument in the correct order; variance drag
  \(\mu-\sigma^2/2=6\%\); and the bond figures — Macaulay 8.107822, modified
  7.721735, convexity 74.997682, and the par-bond annuity-factor coincidence —
  all reproduced exactly. (The one finding above is in this lesson.)
- L4 (matrices/rank): the three-fund system, its elimination, its solution
  (2,3,5) and its integer inverse (I confirmed \(AA^{-1}=I\), \(\det A=-1\));
  both redundancy cases with correct rank/augmented-rank trichotomy and a
  verified null vector; the dependence \(2v_1+v_2-v_3=0\); the pivot reading of
  \(B\).
- L5 (eigen/quadratic forms): the reflection \(M^2=25I\); \(A^k\) closed form
  with \(k=1,2,4\) checks (\(A^4=\begin{psmallmatrix}1037&518\\518&260\end{psmallmatrix}\));
  the 3×3 spectrum \(\{1,2,4\}\) with mutually orthogonal eigenvectors;
  **both symmetric-matrix proofs**; the credit-migration chain
  (\(\lambda=1,0.7\); \(\pi=(\tfrac23,\tfrac13)\); \(x_k=\tfrac23+\tfrac13(0.7)^k\)
  giving 0.9, 0.83, 0.72269, 0.676083; time constant 2.80 y); the defective
  \(\begin{psmallmatrix}3&1\\0&3\end{psmallmatrix}\); all four definiteness
  examples; the ridge shift rule with the \(X^\top X\) condition numbers
  (\(1.6\times10^9 \to 41\)); the PSD-covariance proof; the degenerate Σ with a
  genuine zero eigenvalue; the **impossible correlation matrix** — I confirmed
  \(w^\top Cw=-2.4\) for \(w=(-1,1,1)\) and that \(-0.8\) is an exact eigenvalue
  with that eigenvector; PC1 share 71.02%; equal-weight variance 0.0425 /
  volatility 20.62%.

**Data parts**
- All 165 qbank questions parse cleanly; `EFDS.moduleData[...].questions.push`
  / `.flashcards.push` targets correct; 55 per module as documented.
- Verified in full: `fc-optimisation` qbank (incl. Q38 −16, Q39 0, Q40 D = 20,
  Q41 100, Q42 y = 30, Q43 50, Q44 w₁ = 0.8 with V = 0.008, Q45 x₂ = 1,
  Q46 π = 64, Q47 b = 1.5 with the 10/5 distractor correctly diagnosed) and
  `fc-multivariable` qbank (incl. Q13 12, Q15 10, Q20 30, Q38 12, Q39 (5,7),
  Q40 5.6 with the \(\sqrt{32}\) range check).
- `assessments-fc-optimisation-extra.js` module test: all numeric answers
  recomputed (16, 78, −3, −32, λ = 3 with envelope check \(c^2/24\), x₁ = 1.2)
  and the three-branch stationary-point MC verified (the \((1,0)\) distractor
  really does fail \(f_y=0\)).
- All three `-extra` files carry the documented shape: one 60-min/40-mark timed
  problem set + one 90-min exam-mode cumulative test.

---

## Not checked / out of scope

Stated honestly. Nothing below is an implied criticism — it is simply where I
ran out of room after prioritising numerical claims and learner-misleading risk.

1. **`y1-mathematical-foundations` lessons 01, 02 and 06 were not read in full.**
   I read only fragments (definitions grepped during the KaTeX and quiz-schema
   sweeps, which they passed). Logic/sets/proof (L1), number systems and the
   reals (L2), and probability modelling (L6) therefore have **no line-by-line
   arithmetic verification from me**. L6 in particular contains a Kelly-style
   optimisation (\(\mathcal{R}''(\tfrac12)=-2\), \(\mathcal{R}''(0)=2\)) and
   conditional-probability worked examples that a later pass should recompute.
   *This is the largest gap in my coverage and I recommend it be re-scoped.*
2. **`y1-mathematical-foundations` L4** — I verified the central worked example,
   the redundancy cases, the checkpoint and the span/basis matrix, but did not
   read its practice solutions, its applied section, or its quiz answers
   individually (the quiz passed schema validation only).
3. **`y1-mathematical-foundations` L5** — practice questions and solutions, and
   the quiz, were not read individually (schema-validated only). The lesson body,
   which is where the hard claims live, was verified completely.
4. **Question banks** — 25 of the 55 `y1-mathematical-foundations` qbank
   questions were not individually verified, and no flashcards in any module were
   checked for correctness (only counted).
5. **Extra assessments** — I verified the `fc-optimisation` cumulative test's
   numeric answers. The two timed **problem sets** (`ps-fc-optimisation-timed-2`,
   `ps-fc-multivariable-timed-2`, `ps-y1-mathematical-foundations-timed-2`) had
   their metadata and structure checked but their `questionsHtml` /
   `markScheme` / `solutionsHtml` arithmetic was **not** recomputed. The
   `fc-multivariable` and `y1-mathematical-foundations` cumulative tests were
   likewise not verified question by question. This is a real gap: ~40 marks ×
   6 records of unverified solution arithmetic.
6. **Lesson-registry files** (`module-*.lessons.js`) — I did not cross-check
   `required` / `appliesTopics` / `estMinutes` metadata against the task briefs
   or the readiness engine; that is agent 6's platform-audit scope.
7. **Cross-module consistency** was not systematically audited. One benign
   observation I chose *not* to raise as a defect: `optimisation/lesson-06`
   parameterises a 1-D quadratic as \(f=\tfrac a2x^2\) (stability \(\eta<2/a\))
   while `multivariable/lesson-06` uses \(f=ax^2\) (stability \(\eta<1/a\)).
   Both are internally consistent and both reconcile to the stated general rule
   \(\eta<2/\lambda_{\max}\); `multivariable/lesson-06` never defines its \(a\)
   explicitly, which is a clarity matter rather than an error.
8. **Prose, pedagogy, British English, banned-word compliance and §4/§4b
   structural conformance** were not audited — out of scope for this agent.
9. **Browser rendering** was not exercised; my KaTeX check was static.

## Overall assessment

The mathematical content in this scope is, on the evidence of ~310 independent
recomputations, **unusually reliable**: every worked example, checkpoint,
practice solution, quiz answer and code output I checked reproduced exactly,
including several places where a lesson deliberately quotes a number to six
decimal places. The derivations are honest about their hypotheses — the
constraint qualification, the Weierstrass licence, the silent \(D=0\) branch, the
strict inequality in the ε–N definition, the difference between semi-definite and
definite — and the traps chosen for the mistake boxes are real traps with correct
counterexamples. The single finding is a two-clause misstatement in one
descriptive sentence, with the underlying figures and table correct.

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

### A6-OPTI-001

- **Severity:** low
- **File:** `content/year-2/operations-research/lesson-04-lagrange-kkt.html`
- **Location:** `<h2>KKT contains linear-programming duality</h2>`, first paragraph (line 156)
- **Evidence:** *"Apply the conditions to the workshop LP of [lesson 1](lesson-01-formulating-linear-programs.html), written as a minimisation in standard form: minimise \(-3x-5y\) subject to \(x-4\le0\), \(2y-12\le0\), \(3x+2y-18\le0\), \(-x\le0\), \(-y\le0\)."*
- **Reproduction:** The linear programme \(\max 3x+5y\) s.t. \(x\le4\), \(2y\le12\), \(3x+2y\le18\) does not appear anywhere in lesson 1. Lesson 1's running workshop problem is Northbank Instruments, \(\max 30x+20y\) s.t. \(2x+y\le100\), \(x+y\le70\), \(y\le50\), with optimum \((30,40)\) worth 1,700. The \(3x+5y\) programme is on the module hub (`content/year-2/operations-research.html`, lines 122–126) and is worked in lesson 2 under the heading *"A second tableau: the module hub's desks-and-chairs problem, priced"*, which correctly attributes it to the hub:

  ```
  $ grep -c "3x+2y\\\\leq18" content/year-2/operations-research/lesson-01-formulating-linear-programs.html
  0
  $ grep -n "3x+2y\\\\leq18" content/year-2/operations-research.html
  123:$$ \max_{x,y}\; 3x+5y \quad\text{s.t.}\quad x\leq4,\; 2y\leq12,\; 3x+2y\leq18,\; x,y\geq0. $$
  ```

  The mathematics of the section is entirely correct: I re-derived \(\mu_1=0\), \(\mu_3=1\), \(\mu_2=1.5\) from stationarity and confirmed against `linprog`, which reports `ineqlin.marginals = [-0., -1.5, -1.]` at \((2,6)\) with objective 36; the dual objective \(4(0)+12(1.5)+18(1)=36\) closes the gap exactly.
- **Expected:** the cross-reference should point at the module hub (and/or lesson 2's second-tableau section), where that programme actually lives.
- **Actual:** it points at lesson 1, where a reader following the link will find a different problem with different data.
- **Recommended minimal fix:** change *"the workshop LP of `<a href="lesson-01-formulating-linear-programs.html">lesson 1</a>`"* to *"the desks-and-chairs LP of the `<a href="../operations-research.html">module hub</a>`, priced by tableau in `<a href="lesson-02-simplex-and-duality.html">lesson 2</a>`"*. No numbers change.
- **Confidence:** high

---

### A6-OPTI-002

- **Severity:** low
- **File:** `content/year-2/operations-research/lesson-04-lagrange-kkt.html`
- **Location:** `<h2>KKT contains linear-programming duality</h2>` (line 158) and Solution 5(d) (line 450)
- **Evidence:** line 158: *"one further assembly hour is worth 1 (that is, £100), **one further unit of varnishing capacity** is worth 1.5 (£150), and further capacity on the **desk line** — the slack constraint — is worth nothing."* Line 450 repeats *"One extra unit of varnishing capacity is worth \(\mu_2=1.5\), that is £150."*
- **Reproduction:** The same three constraints are named differently in three places on the platform:
  - module hub (`content/year-2/operations-research.html:122`): \(x\)=desks, \(y\)=chairs; \(x\le4\) is the **desk line**, \(2y\le12\) is the **chair line (packing)**, \(3x+2y\le18\) is the **assembly bay**.
  - lesson 2 (line 259): \(s_1\) = unused **desk-line** capacity, \(s_2\) = unused **chair-line** capacity, \(s_3\) = idle **assembly** hours.
  - problem-set version (`data/parts/assessments-ps-year2-a.js:181`): \(x\)=bookcases, \(y\)=desks; **carpentry** \(x\le4\), **varnishing** \(2y\le12\), **assembly** \(3x+2y\le18\).

  Lesson 4 mixes the hub framing for constraint 1 ("desk line", where \(x\) is desks) with the problem-set framing for constraint 2 ("varnishing", where \(y\) is desks). Under the problem-set framing, "desk line" would have to be the \(y\) row, not the \(x\) row, so the two names in the same sentence describe mutually incompatible product labellings.
- **Expected:** one consistent naming per problem instance. Since lesson 4 links to lesson 2 and the hub, the hub/lesson-2 naming ("chair-line capacity") is the consistent choice.
- **Actual:** "varnishing capacity" for \(2y\le12\) alongside "desk line" for \(x\le4\).
- **Recommended minimal fix:** replace both occurrences of "varnishing capacity" with "chair-line capacity" in lesson 4. The multiplier values (£100 and £150) are correct and unchanged.
- **Confidence:** high

---

### A6-OPTI-003

- **Severity:** low
- **File:** `content/year-2/operations-research/lesson-04-lagrange-kkt.html`
- **Location:** `<h2>Why this matters in EFDS</h2>`, second paragraph (line 39); repeated in `<h2>Interview explanation</h2>` (line 501)
- **Evidence:** line 39: *"…raises minimum monthly variance from \(3.011111\) to \(3.181818\) in percent-squared units, and **the multiplier on the excluded asset predicts the improvement from a partial relaxation to four decimal places**."* Line 501: *"the multiplier on the excluded asset predicted the gain from a small partial relaxation **to about four decimal places**."*
- **Reproduction:** the lesson's own Block 3 table (lines 314–320) and its step 7 (line 215) give the exact half-variance function \(V(\delta)=\tfrac{35}{22}-\tfrac{13}{11}\delta+\tfrac{45}{11}\delta^{2}\), which I verified by direct constrained minimisation:

  ```python
  import numpy as np
  from scipy.optimize import minimize
  S = np.array([[4.,1,3],[1,9,8],[3,8,16]])
  def V(d):
      f = lambda t: 0.5*np.array([t[0], 1+d-t[0], -d]) @ S @ np.array([t[0], 1+d-t[0], -d])
      return minimize(f, [0.7], method='Nelder-Mead',
                      options={'xatol':1e-12,'fatol':1e-14}).fun
  for d in (0.005, 0.01, 0.05):
      print(d, V(0)-V(d), (13/11)*d, (13/11)*d - (V(0)-V(d)))
  # 0.005  0.00580682  0.00590909  0.00010227
  # 0.010  0.01140909  0.01181818  0.00040909
  # 0.050  0.04886364  0.05909091  0.01022727
  ```

  The gap is \(\tfrac{45}{11}\delta^{2}\). At the smallest \(\delta\) the lesson tests, 0.005, the gap is \(1.02\times10^{-4}\); at \(\delta=0.01\) it is \(4.09\times10^{-4}\). Agreement "to four decimal places" would require a gap below \(5\times10^{-5}\), i.e. \(\delta<0.0035\). At \(\delta=0.01\) the predicted 0.011818 and the actual 0.011409 do not even agree to three decimal places once rounded (0.012 against 0.011).
- **Expected:** a claim consistent with the lesson's own table — e.g. "predicts the improvement from a small relaxation to within \(4\times10^{-4}\) at \(\delta=0.01\)", or "to two decimal places".
- **Actual:** "to four decimal places", overstating the first-order accuracy by roughly an order of magnitude — and mildly undercutting the lesson's own (correct and well-made) point that a multiplier's prediction degrades quadratically.
- **Recommended minimal fix:** in both places replace "to four decimal places" / "to about four decimal places" with "to within \(4\times10^{-4}\) at a relaxation of 0.01". Everything else in the sentence is correct: \(271/90=3.011111\), \(35/11=3.181818\) and \(\mu_3=13/11=1.181818\) all reproduce exactly.
- **Confidence:** high

---

### A6-OPTI-004

- **Severity:** low
- **File:** `data/parts/module-y2-operations-research.lessons.js`
- **Location:** lesson entry `y2-operations-research-l01`, `summary` field (line 19)
- **Evidence:** *"…writing the objective and every resource, requirement and definitional constraint, **the standard modelling patterns for blending, scheduling and network flow**, and the convex-polyhedron geometry…"*
- **Reproduction:** lesson 1's three formulations are (i) a product mix, (ii) a feed blend, (iii) a portfolio with linear risk constraints. Scheduling appears only as a one-clause counter-example telling the reader that *"Make A on Mondays and B on Tuesdays" is a scheduling answer that needs binary variables* (line 78) — i.e. explicitly out of scope. Network flow does not appear at all in lesson 1; the phrase surfaces only in lesson 3, in the total-unimodularity aside.

  ```
  $ grep -ci "network flow" content/year-2/operations-research/lesson-01-formulating-linear-programs.html
  0
  ```
- **Expected:** a summary describing what the page contains — product mix, blending and a linear-risk-constraint portfolio.
- **Actual:** the summary advertises two modelling patterns the page does not teach. The `summary` field is the search string for the lesson, so a learner searching "network flow" is sent to a page that does not cover it.
- **Recommended minimal fix:** change "blending, scheduling and network flow" to "product mix, blending and portfolio allocation". No other field changes; the registry entry is otherwise correct (id, url, type, gates, `appliesTopics`, `domains` all validate, and `check_rosters.py` passes).
- **Confidence:** high

---

### A6-OPTI-005

- **Severity:** low
- **File:** `data/parts/module-y2-operations-research.qbank.js`
- **Location:** flashcard *"Binary modelling patterns — big-M and fixed charge"* (line 454)
- **Evidence:** *"Either–or: with binary \(z\), write constraint A \(\leq Mz\) and constraint B \(\leq M(1-z)\) **so exactly one binds**."*
- **Reproduction:** lesson 1 defines the term precisely (`lesson-01`, Formal definition box): *"Constraint \(i\) is **binding** (equivalently active, equivalently tight) at \(\mathbf{x}\) if \(\mathbf{a}_i^{\top}\mathbf{x}=b_i\)."* The big-M either/or device makes exactly one of the two constraints **enforced** and relaxes the other; an enforced constraint need not hold with equality. Concretely, on lesson 3's own example (\(3x+2y\le60\) or \(2x+5y\le80\)), the plan \((0,0)\) satisfies whichever constraint is enforced with strict slack, so neither binds. The corresponding multiple-choice question earlier in the same file (line 123) states the same device correctly — *"so exactly one is relaxed"* — so the file is internally inconsistent with itself as well as with the lesson's definition.
- **Expected:** "so exactly one is enforced" (as the MC item in the same file already says).
- **Actual:** "so exactly one binds", conflating *enforced* with *binding* in a memorisation card, where the wording is what the learner will retain.
- **Recommended minimal fix:** change "so exactly one binds" to "so exactly one is enforced and the other is relaxed". The formulation itself (\(Mz\) / \(M(1-z)\)) and the fixed-charge pattern beside it are correct.
- **Confidence:** high

---

### A6-OPTI-006

- **Severity:** low
- **File:** `data/parts/module-y2-operations-research.qbank.js` and `data/parts/assessments-y2-operations-research-extra.js`
- **Location:** file-header comments (qbank lines 4–6; assessments-extra lines 5–6)
- **Evidence:** qbank: *"that base part, the hub confidence check (y2-operations-research-quiz), **the two lesson quizzes (y2-operations-research-l04-check, -l05-check)** and ps-y2-operations-research are untouched, and no item of theirs is repeated here."* The assessments-extra header makes the identical claim.
- **Reproduction:** the batch created five lesson pages, each with its own confidence check:

  ```
  $ grep -h '"id": "y2-operations-research-l0' content/year-2/operations-research/*.html
    "id": "y2-operations-research-l01-check",
    "id": "y2-operations-research-l02-check",
    "id": "y2-operations-research-l03-check",
    "id": "y2-operations-research-l04-check",
    "id": "y2-operations-research-l05-check",
  ```

  **No actual duplication resulted** — I compared every question-bank and assessment item against all 25 lesson-quiz questions and found no repeat (the closest coincidence is that the qbank's shadow-price item and lesson 2's quiz Q3 both have the answer 42, but they are different programmes: \(\max 5x+3y\) s.t. \(x+y\le10,\ 2x+y\le16\) against \(\max 5x+4y\) s.t. \(x+y\le9,\ 3x+2y\le24\)). The defect is confined to the provenance comment.
- **Expected:** the header should name all five lesson quizzes as the set that must not be duplicated.
- **Actual:** it names two, so a future maintainer extending the bank could believe the l01–l03 quizzes do not exist and duplicate one of their items.
- **Recommended minimal fix:** in both headers, replace "the two lesson quizzes (y2-operations-research-l04-check, -l05-check)" with "the five lesson quizzes (y2-operations-research-l01-check … -l05-check)". Comment-only change; no rendered content is affected.
- **Confidence:** high

---

## Checked but correct

Everything below was independently recomputed and **agreed exactly** with the page.

**Lesson 1 — formulating linear programs (all correct)**

- Product-mix LP: five feasible vertices \((0,0),(50,0),(30,40),(20,50),(0,50)\) with values \(0, 1500, 1700, 1600, 1000\); optimum £1,700 at \((30,40)\); slacks \((0,0,10)\). Reproduced both by independent \(2\times2\)-system vertex enumeration and by `linprog`. The two intersections correctly discarded as infeasible — \((70,0)\) and \((25,50)\) — verified infeasible.
- Calibration cut to 30 slots: new optimum £1,650 at \((35,30)\), labour slack 5. ✓
- Blending problem: optimum \((240/17,\ 140/17)=(14.117647,\ 8.235294)\), cost exactly £10.00; both nutrient rows tight (540 g, 280 units) as exact fractions \(9180/17\) and \(4760/17\). Rounding claim \(12(14)+45(8.235294)=538.588<540\) ✓.
- Portfolio: \((0.30,0.50,0.20)\), 5.85%, beta exactly 1.00; the "beta binds" case analysis (both blocked cases give beta 1.3 and 1.1) ✓; return-per-beta ranking \(5.8\overline{3},\ 6.000,\ 5.625\) ✓; the one-parameter family \((1.5t,\ 1-2.5t,\ t)\), \(t\in[0.2,1/3]\), objective \(6.0-0.75t\) ✓.
- \(\binom{40}{20}=137{,}846{,}528{,}820>1.3\times10^{11}\) ✓.
- Multiple-optima claim at \(c_x=40\): \((30,40)\) and \((50,0)\) both worth 2,000 ✓.
- Bank checkpoint: optimum £7.20m at \((60,60)\); funds and capital bind, retail cap slack ✓.
- Practice 1 \((30/7,39/7)\), \(405/7=57.857143\); practice 3 refinery \((136,144)\), £12,544, both contracts exactly met; practice 5(a)–(d) verdicts; practice 6 \((2/15,\ 0.6,\ 4/15)\) worth 7.4% with the range \(t\in[4/15,7/15]\) — all ✓.
- Quiz: 42 at \((6,4)\); 34 at \((4,6)\); three MC answer indices correct ✓.
- Convexity proof and the "average cannot exceed both" vertex argument: logically sound; the place where \(\lambda\ge0\) is used is correctly identified.
- Machining shadow price of £10/hr previewed here: verified against lesson 2 (\(b_1=106\to1{,}760\)).

**Lesson 2 — simplex and duality (all correct)**

- Every tableau entry of the two-pivot run reproduced with exact `Fraction` arithmetic, including the intermediate \(1/2,\ -1/2\), the ratio lists \(\{50,70\}\) and \(\{100,40,50\}\), the final basis \(\{x,y,s_3\}\) and the \(z\)-row \(z+10s_1+10s_2=1700\).
- The reduced-cost reading \(-5 = 20-15\) ✓; \(\mathbf{b}^\top\mathbf{u}=100(10)+70(10)+50(0)=1700\) ✓.
- Second tableau (desks/chairs): both pivots, the final basis \(\{s_1,y,x\}\) with \(s_1=2\), the dual \((0,\tfrac32,1)\) and \(4(0)+12(1.5)+18(1)=36\) ✓; the \(b_3\in[12,24]\) range with \(z^\star=b_3+18\) ✓; \(b_3=19\to37\) and \(b_2^{\text{chair}}=13\to37.5\) ✓.
- **Weak-duality proof**: each of the three steps is valid and the sign condition invoked at each is correctly identified (\(\mathbf{x}\ge\mathbf{0}\) at step 1, transpose identity at step 2, \(\mathbf{u}\ge\mathbf{0}\) at step 3). Corollary (i) certificate \(\mathbf{u}=(15,5,0)\) checked dual-feasible with bound 1,850, and \((20,30)\) checked primal-feasible with value 1,200 ✓.
- **Strong duality via the terminal tableau** and the **derivation of complementary slackness** from the collapsed chain: both arguments are correct as written.
- **Right-hand-side ranging.** \(b_1\in[90,140]\) with \(z^\star=10b_1+700\): confirmed at \(b_1=90,95,100,120,140\) and confirmed to fail at 80, 85 (overstates by 25) and 150 (overstates by 100). \(b_2\in[50,75]\) with \(z^\star=10b_2+1000\): confirmed, including the value sticking at 1,750 for \(b_2=80\) and \(b_2=100\), and the range failing at \(b_2=45\). \(b_3\): price 0 above 40, \(z^\star=1500+5b_3\) below, giving 1,650 at \(b_3=30\) ✓.
- **Objective-coefficient ranging.** \(c_x\in[20,40]\), \(c_y\in[15,30]\), value \(30c_x+800\) and \(900+40c_y\), the ties at each endpoint (1,400 / 2,000 / 1,500 / 2,100) and the slope reading \(1\le c_x/c_y\le2\) — all verified by re-solving.
- **Degeneracy block.** \(\max 3x+2y\) s.t. \(x+y\le4\), \(x+3y\le6\), \(x\le3\): optimum \((3,1)\), \(z=11\), all three slacks zero; dual optimal set \(\mathbf{u}=(2-3t,\ t,\ 1+2t)\), \(t\in[0,2/3]\), dual objective identically 11; HiGHS's primal marginals land at \(t=2/3\) and the separate dual solve at \(t=0\), exactly as described. The non-uniqueness moral is correct.
- The broken-pivot debugging tableau (largest ratio) produces RHS \(-40\) and reported objective 2,100 — reproduced exactly; the model answer's diagnosis is correct.
- Practice 1 (tableau to \(x=6,y=3,z=42\), prices \((2,1)\)), practice 2 (\(45.6\) at \((2.8,3.6)\) with dual \((0.8,3.6)\)), practice 4 (\(b_2\in[50,75]\), overtime: buy 5 hours, net gain £10), practice 6 (degeneracy) — all ✓.
- Quiz: 1,760; 42; minimum ratio 40; both MC indices ✓.

**Lesson 3 — integer programming (all correct)**

- Rounding counterexample: \(Z_{LP}=39\) at \((13/7,0)\); round-up infeasible (14 > 13); round-down-and-fill 32 at \((1,1)\); true \(Z_{IP}=33\) at \((0,3)\) — verified by exhaustive enumeration. Integrality gap 6; the 3% loss figure \(1/33\) ✓.
- Checkpoint counterexample \(\max 15x_1+8x_2\) s.t. \(5x_1+3x_2\le11\): \(Z_{LP}=33\), \(Z_{IP}=31\) at \((1,2)\), gap 2 ✓.
- **Branch-and-bound tree (capital budgeting).** Every node bound recomputed as a fractional knapsack and cross-checked as an LP: root 22.0 fractional on \(y_3\); \(y_3{=}0\) integral at 20; \(y_3{=}1\) bound 21.5 fractional on \(y_1\); \(y_1{=}0\) integral at 21; \(y_1{=}1\) bound \(64/3=21.3\overline{3}\); \(y_2{=}0\) bound 21 pruned on tie; \(y_2{=}1\) infeasible at cost 12. Seven nodes; optimum £21m at \(\{P2,P3,P4\}\) costing exactly £10m — confirmed against all 16 subsets (13 affordable). The profitability-index critique (20 against 21) ✓.
- Checkpoint tree (budget 7, Q1/Q2/Q3): root 17.6, children 17 (integral) and \(17.3\overline{3}\), then 16.5 pruned and infeasible — verified against all 8 subsets ✓.
- **Big-M sizing.** Relaxation values \(2800-700000/M\): 800 at \(M=350\) (integral, tight), 1,050 at \(M=400\), 2,799.30 at \(M=10^6\), and 0 at \(M=200\) with the optimum cut off — all four reproduced with `linprog`; true integer optimum 800 ✓.
- **Cardinality portfolio.** Unconstrained LP 6.1750% with four names \((0,0.2417,0.0583,0.35,0.35)\), beta exactly 1.0; best \(\le3\)-name subset \(\{B,D,E\}\) at \((0.35,0.30,0.35)\) worth 6.0750% with beta 0.98 — confirmed by solving all 25 admissible subsets independently; cost of the mandate 0.1000 pp ✓. The root-relaxation argument \(\sum y_i = 1/U = 2.857 < 3\) ✓. The infeasible node \(y_B{=}y_D{=}y_C{=}1\): minimum achievable beta \(0.7(0.35)+1.0(0.35)+1.6(0.30)=1.075>1\) ✓.
- Relaxation-bound proof (\(P_{IP}\subseteq P_{LP}\)) and the pruning-validity argument: correct as written, including the bound-rounding refinement for integer objective coefficients.
- Logical-implication table, semi-continuous pattern, cardinality pattern: all standard and correctly stated. Practice 2(d) big-M sizing \(M_1=15\), \(M_2=0\) is right and unusually careful.
- Practice 5 relaxation formula \(8(350)-2000(350/M)\); practice 6 feasibility, cost and root-relaxation argument; all ✓.
- Counting claims: \(2^{50}\approx1.1\times10^{15}\); \(\binom{100}{1}+\binom{100}{2}+\binom{100}{3}=166{,}750\); budget sweep 9→20, 10→21, 12→26 — all ✓.
- Quiz: 33; 22; both MC indices; the NP-hardness statement (0-1 IP feasibility is NP-complete, one of Karp's 21; knapsack \(O(nW)\) pseudo-polynomial; totally unimodular matrices give integral relaxations) — all accurate and correctly hedged.

**Lesson 4 — Lagrange, KKT and convex duality (all correct)**

- Checkpoint 1: \((3,2)\), \(\mu_1=2\), \(f=2=(2/\sqrt2)^2\) ✓.
- Corner worked example: interior guess yields \((13/6,-1/6)\) and is correctly rejected; corner \((2,0)\) with \(\lambda=4\), \(\mu_y=2\), \(U=16\); Hessian of \(-U\) is \(\operatorname{diag}(4,8)\), positive definite ✓. Both perturbation checks reproduce: budget 2→2.01 gives \(U=16.0398\) (prediction 0.04); \(y\ge-0.01\) gives \(U=16.0194\) at \((2.01,-0.01)\) (prediction 0.02) ✓.
- Checkpoint 2 (\(\max 10x-x^2+y-2y^2\), \(x+2y\le4\)): interior guess \(y=-0.25\) rejected; corner \((4,0)\), \(\lambda=2\), \(\mu_y=3\), \(U=24\) ✓.
- **Constraint-qualification counterexample.** \(\max x\) s.t. \(y\le(1-x)^3,\ y\ge0\): feasible set \(x\le1\), optimum \((1,0)\); \(\nabla f=(-1,0)\), active gradients \((0,1)\) and \((0,-1)\), LICQ fails, stationarity requires \(-1=0\). Reproduced exactly. (See "Not checked" for the one solver-run figure I could not reproduce bit-for-bit.)
- **Sufficiency proof.** All four steps check out, and the claim that dual feasibility is used exactly once (step 3) and affineness exactly once (step 4) is accurate; the \(x^2+y^2=1\) non-convexity remark is right.
- **Lagrangian dual and weak duality**: derivation and concavity argument correct; the "any \(\boldsymbol\mu\ge\mathbf0\) certifies a lower bound" reading is right.
- **Minimum-variance portfolio.** \(\Sigma\) reproduces the stated correlations (\(1/6,\ 3/8,\ 2/3\)); eigenvalues \(2.813226,\ 4.427009,\ 21.759764\) ✓ (positive definite). Unconstrained \(\Sigma^{-1}\mathbf1/(\mathbf1^\top\Sigma^{-1}\mathbf1)=(23/30,\ 17/45,\ -13/90)\) with variance \(271/90\) ✓. Long-only optimum \((8/11,\ 3/11,\ 0)\), \((\Sigma\mathbf w)=(35/11,\ 35/11,\ 48/11)\), \(\lambda=35/11=3.181818=\mathbf w^\top\Sigma\mathbf w\), \(\mu_3=13/11=1.181818\) ✓. Cost of the ban \(169/990=0.170707\) %², \(0.048510\) pp of volatility ✓. Exact \(V(\delta)=\tfrac{35}{22}-\tfrac{13}{11}\delta+\tfrac{45}{11}\delta^2\) confirmed at \(\delta=0,\ 0.005,\ 0.01,\ 0.02,\ 0.05\), with the \(25{:}1\) gap ratio and the minimiser \(\delta=13/90\) matching the unconstrained weight ✓.
- Two-asset checkpoint: \((4/3,-1/3)\) with variance \(11/3\); constrained \((1,0)\) with variance 4, \(\lambda=4\), \(\mu_2=1\), cost \(1/3\), correlation \(5/6\) ✓. Practice 4(d) volatility cost \(2-\sqrt{11/3}=0.085146\) ✓.
- Practice 1: \((2.4,0.8)\), \(\mu_1=1.2\), \(f=1.8=9/5\) ✓. Practice 5 multipliers and dual objective 36 ✓.
- Quiz: \(\mu_y=1\) (corner \((3,0)\), \(\lambda=2\), \(U=15\)); \(\mu_3=0.6\); three MC indices ✓.

**Lesson 5 — dynamic programming (all correct)**

- Full \(V_1/V_2/V_3\) table and policy recomputed cell by cell for \(\beta=0.9\), \(W=4\); optimal plan \((2,1,1)\) worth \(3.124214\) matched against brute force over all 35 plans; the "30 action evaluations" count \((1{+}2{+}3{+}4{+}5)\times2\) ✓; \(V_1=V_2\) for \(w\le2\) ✓.
- Checkpoint \(\beta=0.8\), \(w_1=3\): \(V_2=(0,1,1.8,2.214214)\), \(V_1(3)=2.44\) at \(c=1\), plan \((1,1,1)\) ✓.
- **Continuous log-utility version.** \(c=w/(1+\beta)\) then \(w/(1+\beta+\beta^2)\); \(K_2=-1.270436\) and \(K_1=-2.844288\) recomputed from scratch; path \(36.900369\to66.254613\to34.870849\to32.952952\); total utility \(9.635723\); \(2.71\ln100+K_1=9.635723\) ✓; Nelder–Mead returns \((36.900370,\ 34.870847)\) and the same value ✓. The "rule contains no \(R\)" claim is correct.
- **Stochastic inventory.** \(\mathbb E[\min(D,x)]=(0,0.7,0.9)\); transition rows \((1,0,0),(0.7,0.3,0),(0.2,0.5,0.3)\); \(V_2=(1.10,2.10,2.70)\); \(\mathbb E[V_2\mid x]=(1.10,1.40,2.08)\); \(V_1=(2.78,3.78,4.78)\) with policy \((2,1,0)\); myopia cost \(0.28\) (10.07% of 2.78); the \(-0.40/+0.68\) decomposition ✓.
- Checkpoint variant (0.25, 0.5, 0.25): \(0.75/1.0\), \(V_2=(1.25,2.25,3.00)\), continuations \((1.25,1.50,2.1875)\), \(V_1(0)=3.1875\), myopia cost \(0.4375\) ✓.
- **Contraction argument.** The \(|\max\phi-\max\psi|\le\max|\phi-\psi|\) lemma and the contraction theorem are both correctly proved; the step using \(\sum_{s'}P=1\) is correctly identified.
- **Infinite-horizon inventory.** Value iteration from \(\mathbf0\) at \(\beta=0.95\) converges to \(V^\star=(34.9,\ 35.9,\ 36.9)\) with greedy policy \(a=(2,1,0)\) — i.e. base-stock at 2; the closed form \(0.05V(0)=0.7+0.95(1.1)=1.745\Rightarrow V(0)=34.9\) reproduces exactly; exact policy evaluation \((I-\beta P_\pi)^{-1}r_\pi\) agrees. The unit-spacing economic reading is right.
- **Error bound.** \(\beta=0.9\), \(\|V_1-V_0\|=2\): \(k\ge72.142\Rightarrow73\); \(20(0.9)^{73}=0.009136\) and \(20(0.9)^{72}=0.010151\) ✓. The \(\beta=0.999\) vs \(0.99\) "roughly ten times" claim checks out (986 vs ~12,200 sweeps, a factor of 12.4). The Block-3 truncation bound \(0.95^{400}\times2.7/0.05\approx6.6\times10^{-8}\) correctly dominates the observed \(4.39\times10^{-8}\).
- **Curse-of-dimensionality table.** \(50^d\) for \(d=1,2,3,4,6\) and \(100\times50^d\times20\) for \(d=1,2,3\) all correct; 125 GB at 8 bytes ✓; timings correctly flagged machine-dependent.
- **American put.** \(q=12.2/21=0.580952\); terminal \(121/100/82.644628\) with payoffs \(0/5/22.355372\); up node hold at \(2.054155\); down node exercise at \(14.090909\) against continuation \(12.032086\); root hold at \(6.958949\); European \(6.113121\); premium \(0.845829\) = 12.15% of the American and 13.84% of the European (quoted as 12.2% and 13.8%) ✓.
- Debugging task: the broken table (discount on the immediate payoff) reproduces node for node, including the tie at \(w=2\) resolved to \(c=1\) by tuple ordering, the recommended plan \((1,1,2)\) and its honest value \(3.045513\); the three stated symptoms are all genuine ✓.
- Practice 1–6 and all five quiz items (10; 50; 73; two MC indices) verified.

**Registry, question bank and assessments**

- `module-y2-operations-research.lessons.js`: five entries, ids match the five files and the readiness/completion divs; `type`, `estMinutes`, `difficulty`, gates, `appliesTopics`, `domains` (`quant-finance` is a valid subject id) all schema-valid; `check_rosters.py` passes.
- `module-y2-operations-research.qbank.js`: exactly 55 questions in the declared 25/12/10/5/3 split and 8 flashcards, as the header claims. **Every `answer` index re-read against its choice list — all 55 correct.** All 10 calculation items recomputed independently (40; shadow price 1 with \(10u_1+16u_2=42\); \(77/3=25.667\); integer 25 at \((3,1)\); \(\mu=4\); \(\mu_4=1.2\); shortest path 10 via A–B1–C2–D; \(6/0.15=40\); \(90/2.44=36.885246\); critical fractile \(5/8=0.625\)), together with every number appearing inside an explanation (\(5/9=0.556\); \(6/0.06=100\); \(6/0.85=7.06\); the \(V=(34.9,35.9,36.9)\) reading; the 0.011818/0.011409 pair; the greedy-13-against-10 network).
- `assessments-y2-operations-research-extra.js`, **timed problem set 2**: 40 marks / 60 min / 5 questions, matching the §8b exam convention; field set exactly as §8b requires. Q1 optimum \(z=28\) at \((4,4)\) with duals \((5/3,\ 2/3,\ 0)\) and \(w=28\) (£16.67 and £6.67 per hour) ✓. Q2 KKT at \((0,2)\) with \(\mu_1=4,\ \mu_3=2,\ \mu_2=\mu_4=0\), \(f=5\), and the relaxed \(y\le2.1\) giving exactly 4.61 against a predicted 4.60 ✓. Q3 knapsack: root 21.25 → \(\lfloor\cdot\rfloor=21\), tie-pruning justified, optimum 21 at \((1,1,0,0)\), and with \(z_1\le z_3\) the optimum falls to 20 at \((0,1,1,1)\) — all confirmed by exhaustive enumeration, including the "best under \(z_2=0\) is 19" aside. Q4 revenue management: \(V_2=(0,320,440,440)\), totals \((440,510,504,504)\), \(b^\star=1\), limit worth £6 ✓. Q5 binomial: \(q=0.563636\), terminal \(72/50/34.722222\), up hold \(0.839161\), down exercise \(10.333333\) against \(8.333333\), American \(4.790454\), European \(3.951293\), premium \(0.839161=0.436364\times2/1.04\) ✓. Mark scheme and model solutions agree with each other line for line.
- **Cumulative module test**: 14 questions, 40 marks, allocation \(12\times3+2\times2=40\) consistent with the mark-scheme text; the per-question `[n marks]` tags in the explanations match the mark scheme exactly (Q10 and Q14 carry `[2 marks]`, the rest `[3 marks]`); lesson labels Q1–Q2 / Q3–Q5 / Q6–Q8 / Q9–Q11 / Q12–Q14 match the stated sampling plan. All 14 answers recomputed: 23; the \(0.7A-0.3B\ge0\) blend algebra (and the \(3/13\) distractor); minimum ratio 4; \(u_1=7/3=2.333333\) with \(7u_1+20u_2=23\); \(u_2=0\); 16.25 with integer optimum 16 at \(\{1,3\}\); tie-pruning; big-M; \(\mu_y=2\) at \((3,0)\) with \(U=18\); LICQ/Slater statement; \(\mu_3=1.4\); route cost 10 (greedy 12); 46 sweeps with \(25(0.8)^{46}=0.000871\) and \(25(0.8)^{45}=0.001089\), and the "39 without the \(1/(1-\beta)\) factor" aside; terminal-condition reasoning.
- Base part `module-y2-operations-research.js` (not editable, read for consistency): all six bank questions and both numeric flashcards recomputed — 22 at \((2,3)\); Lagrangian minimum 20 at \((2,4)\); shortest path 7; \(SE=0.1\); the LP-relaxation-is-an-upper-bound item; newsvendor fractile 0.4. All correct.

**Structural / contract compliance (all pass)**

- `tools/check.py`: 186 HTML files, 160 quizzes, **QC clean**.
- `tools/check_rosters.py`: 21 multi-lesson modules, 104 lesson pages, **clean**.
- `tools/check_duplicates.py`: **no within-module duplicates** (the only flags are pre-existing cross-module flashcard overlaps originating in base parts, outside this batch).
- `tools/run_code_examples.py` on this scope: **21 executed, 21 passed, 5 correctly skipped** (fragments and debugging-task blocks).
- §4b compliance verified programmatically for all five pages: `data-lesson-toc` present on `<body>`; 3 `checkpoint` blocks each; the confidence-check quiz, both `box trap` blocks and the formula summary all **outside** `.full-only`; each lesson's central worked example outside `.full-only`, so the Essentials view remains a coherent mini-lesson.
- All 22 required §4 sections present in order on every page (lessons 4 and 5 place "Reliable resources" after "Next action", which the guide does not constrain).
- Cross-references verified by inspection: lesson 1's Bertsimas–Tsitsiklis reference is indeed on the hub; lesson 5's claim that the hub carries a two-stage shortest-path illustration is correct; the hub's desks-and-chairs answer (36 at \((2,6)\)) that lesson 2 relies on is correct. The one cross-reference that fails is A6-OPTI-001.

## Not checked / out of scope

- **The module hub page** `content/year-2/operations-research.html` was not verified as a whole — it is outside my file scope. I read and recomputed only the three items the lessons in scope depend on (the desks-and-chairs LP and its answer, the Bertsimas reference, and the two-stage shortest-path example). Its Monte Carlo / newsvendor case study, its confidence-check quiz `y2-operations-research-quiz`, its topic checklist and its resource list were **not** verified.
- **`ps-y2-operations-research`** (the module's pre-existing 30-mark intermediate problem set, in another parts file) was not verified; I used it only to confirm that the new timed set shares no question with it, as its brief claims.
- **The single figure I could not reproduce bit-for-bit** is in lesson 4, `<h2>Constraint qualification…</h2>` and Solution 6(d): the claim that SLSQP on the cubic counterexample returns \(x=1.000085\), \(y=-7.7\times10^{-16}\), infeasible by about \(6\times10^{-13}\). The three numbers are internally consistent — \((1-1.000085)^3=-6.14\times10^{-13}\), so \(y-(1-x)^3=+6.1\times10^{-13}\) — but the exact values depend on the starting point and the SciPy build, and no code block is supplied. Across seven starting points on scipy 1.18.0 I obtained \(x\) between \(0.99966\) and \(1.00093\) with infeasibilities from \(5\times10^{-15}\) to \(8\times10^{-10}\). The qualitative claim the lesson makes — that the solver returns a marginally infeasible point slightly past \(x=1\) because it is chasing first-order conditions with no solution — is fully supported. I am **not** raising this as a defect: it is a non-deterministic solver aside, not a mathematical claim, and it is self-consistent.
- **Machine-dependent timings** in lesson 5 Block 5 (0.17 / 0.45 / 12.39 / 734.15 ms) were not compared, as the page itself and the code-example runner both exclude timing lines from comparison by design.
- **Rendered appearance** (KaTeX output, study-mode toggle behaviour, readiness painting) was not inspected in a browser; only the source markup and the static validators.
- Prose quality, British-English conformance and banned-word usage were **not** systematically audited — `tools/check.py` covers those and reports clean.

### A6-PLAT-001

- **Severity:** critical
- **File:** `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` (line 147); `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js` (line 95)
- **Location:** exam `y3-financial-engineering-and-stochastic-calculus-module-test`, quiz Q3, `choices[0]` (the correct answer, `answer: 0`); exam `y2-corporate-finance-and-capital-markets-module-test`, quiz Q14, `choices[0]` (the correct answer, `answer: 0`)
- **Evidence:** FE, line 147:
  `choices: ["\\(d<R<u\\)", "\\(u>1\\) and \\(d<1\\)", "\\(R=1\\)", "the physical probability \\(p\\) lies strictly between 0 and 1"]`
  CF, line 95, choice 0 (extract): `... with \\(\\alpha(V_L-V_U)\\) left over; if \\(V_L<V_U\\), buy BOTH claims on the levered firm and sell the unlevered one`
- **Reproduction:** `js/quiz.js:76` builds each option as
  `'<label class="choice"><input type="radio" …><span>' + c + '</span></label>'`
  and assigns the result with `container.innerHTML = html` (line 89). A raw `<`
  immediately followed by an ASCII letter enters the HTML5 *tag open* state, so
  everything up to the next `>` is consumed as a bogus start tag. Reproduced:

  ```python
  from html.parser import HTMLParser
  def plain(s):
      class P(HTMLParser):
          def __init__(self): super().__init__(); self.t=[]
          def handle_data(self,d): self.t.append(d)
      p=P(); p.feed(s); p.close(); return ''.join(p.t)
  print(repr(plain('<span>\\(d<R<u\\)</span></label>')))
  # -> '\\(d'
  ```
  For the CF choice the same procedure returns the text truncated at
  `"… left over; if \(V_L"` — 70 visible characters destroyed.
- **Expected:** FE Q3 option A should read \(d<R<u\); CF Q14 option A should
  present the full two-directional arbitrage argument.
- **Actual:** FE Q3 option A renders as the literal three characters `\(d`.
  CF Q14 option A stops mid-clause at `if \(V_L`. In both cases the **correct**
  answer is the mutilated one, and it is the only option that looks broken —
  which actively steers the learner to a wrong answer on a timed cumulative test.
- **Recommended minimal fix:** escape the offending `<` as `&lt;` inside those
  two strings only (`"\\(d&lt;R&lt;u\\)"`, `"… if \\(V_L&lt;V_U\\), buy BOTH …"`),
  then re-run `python3 tools/build.py`. KaTeX renders `&lt;` correctly.
- **Confidence:** high

---

### A6-PLAT-002

- **Severity:** high
- **File:** nine assessment part files (full list in Appendix A, rows 1–22)
- **Location:** `markScheme` / `solutionsHtml` / `questionsHtml` of
  `ps-y3-derivatives-and-structured-products`, `ps-y3-development-economics`,
  `ps-y3-financial-engineering-and-stochastic-calculus`,
  `ps-y3-advanced-macroeconomics`, `ps-y1-mathematical-foundations-timed-2`,
  `ps-y1-probability-and-statistics-timed-2`, `ps-y2-operations-research-timed-2`,
  `ps-y3-financial-engineering-and-stochastic-calculus-timed-2`, and the
  explanations of `y2-econometrics-2-module-test` and
  `y3-financial-engineering-and-stochastic-calculus-module-test`
- **Evidence:** e.g. `assessments-y3-financial-engineering-and-stochastic-calculus-extra.js:62`
  `"<li><p><strong>(a)</strong> No arbitrage requires \\(d<R<u\\), and \\(0.80<1.04<1.25\\) holds, …"`
- **Reproduction:** `js/render.js:428` injects `ps.markScheme` and
  `ps.solutionsHtml` with `innerHTML`. Measuring visible text before/after
  escaping the hazards (same `plain()` helper as above):

  | id / field | visible characters destroyed |
  |---|---|
  | `ps-y1-mathematical-foundations-timed-2.solutionsHtml` | 1255 |
  | `ps-y3-financial-engineering-…-timed-2.solutionsHtml` | 960 |
  | `ps-y3-financial-engineering-….solutionsHtml` | 927 |
  | `ps-y1-probability-and-statistics-timed-2.solutionsHtml` | 904 |
  | `ps-y3-advanced-macroeconomics.solutionsHtml` | 884 |
  | `ps-y2-operations-research-timed-2.solutionsHtml` | 702 |
  | `ps-y3-derivatives-and-structured-products.markScheme` | 673 |
  | `ps-y3-derivatives-and-structured-products.solutionsHtml` | 656 |
  | `ps-y3-development-economics.questionsHtml` | 583 |
  | `y2-econometrics-2-module-test` Q2 `.explain` | 528 |
  | `y3-financial-engineering-…-module-test` Q1 `.explain` | 376 |
  | `y3-financial-engineering-…-module-test` Q3 `.explain` | 228 |

  Independent corroboration: my mark-scheme M/A audit initially scored
  `ps-y3-derivatives-and-structured-products` at 32 of 40 marks. Reading the
  rendered text shows why — Question 2's entire nine-mark scheme is swallowed
  after `(9) (a) B1 \(d=0.85`. The eight "missing" marks are the deleted text.
- **Expected:** complete mark schemes and solutions.
- **Actual:** on the live page a learner loses whole question parts of the model
  solutions and mark schemes — in the worst case 1255 characters (roughly a
  full question's worked answer).
- **Recommended minimal fix:** replace each hazardous raw `<` (Appendix A rows
  1–22) with `&lt;`, then `python3 tools/build.py`. No maths changes.
- **Confidence:** high

---

### A6-PLAT-003

- **Severity:** high
- **File:** `content/year-2/econometrics-2/lesson-05-forecasting-evaluation.html` (line 758); `content/year-1/probability-and-statistics.html` (line 119)
- **Location:** econometrics-2 L05 "Interview explanation" paragraph;
  probability-and-statistics hub, "Step 3 — read off the normal"
- **Evidence:** L05: `… so the error variance is \(\sigma^{2}\sum_{i<h}\psi_i^{2}\) &mdash; increasing in \(h\) …`
  Hub: `… (using the symmetry \(P(Z>-a)=P(Z<a)\)).</p>`
- **Reproduction:** parsing every page in `content/` and `*.html` with
  `html.parser` and collecting start tags whose name is not a legal element name
  yields exactly two files:
  ```
  content/year-1/probability-and-statistics.html      bogus tag: 'a)\\)).<'
  content/year-2/econometrics-2/lesson-05-…html       bogus tag: 'h}\\psi_i^{2}\\)'
  ```
  Escaping only the hazards inside `\( \)` and re-measuring visible text:
  L05 line 758 loses **1241 characters**; the hub line 119 loses 7 characters
  *and* its `</p>`.
- **Expected:** the interview paragraph should end "…which is why long-horizon
  forecasts of a stationary series are just the mean…" and continue through the
  evaluation discussion; the hub should show the rendered identity
  \(P(Z>-a)=P(Z<a)\).
- **Actual:** L05's interview paragraph stops dead at "the error variance is
  \(\sigma^{2}\sum_{i" and the remaining ~1240 characters (the whole
  in-sample-vs-out-of-sample and Diebold–Mariano discussion) never appear on the
  page. The hub shows the unrendered literal `\(P(Z>-a)=P(Z` and its paragraph's
  closing tag is consumed. Unlike PLAT-001/002 this breaks at page load, with no
  JS involved.
- **Recommended minimal fix:** `<h` → `&lt;h` on L05 line 758; `<a` → `&lt;a`
  on the hub line 119.
- **Confidence:** high

---

### A6-PLAT-004

- **Severity:** medium
- **File:** eight module/qbank part files and two lesson pages (Appendix A rows 23–40, minus rows 38 and 40 which are PLAT-003)
- **Location:** flashcard `back` fields, question-bank `choices`/`explain`
  fields, and two embedded lesson quiz explanations
- **Evidence:** e.g. `module-y2-econometrics-2.qbank.js:252` `\\(s<t\\)`;
  `module-fc-probability.js:42` `\\(P(a<X\\leq b)=F(b)-F(a)\\)`;
  `content/year-1/probability-and-statistics/lesson-04-sampling-lln-clt.html:540`
  (quiz JSON `explain`).
- **Reproduction:** the flashcard deck, random-practice bank and quiz feedback
  are all injected with `innerHTML` (`js/quiz.js:89`, `:138`; `js/render.js`).
  Measured destruction per item:

  | item | visible characters destroyed |
  |---|---|
  | `y2-econometrics-2` question `.explain` | 615 |
  | `y1-probability-and-statistics` question `.explain` | 444 |
  | `fc-probability` flashcard `.back` | 332 |
  | `y2-corporate-finance…` question `.explain` (×3) | 262 / 221 / 213 |
  | `fc-integration` flashcard `.back` | 135 |
  | `y3-advanced-macroeconomics` flashcard `.back` | 126 |
  | `y2-corporate-finance…` question `.choices` | 85 |
  | `y2-corporate-finance…` flashcard `.back` | 71 |
  | `fc-limits-continuity` flashcard `.back` | 44 |
  | `fc-probability` flashcard `.back` | 22 |
  | lesson-04-sampling-lln-clt quiz Q1 `.explain` | 502 |
  | lesson-01-numpy-vectorised-finance quiz Q2 `.explain` | 311 |

- **Expected:** complete flashcard backs and quiz explanations.
- **Actual:** truncated mid-sentence at the `<`; e.g. the `fc-probability`
  flashcard "Portfolio variance — formula" loses its whole 332-character
  explanation after `2\sum_{i`.
- **Recommended minimal fix:** same one-character escape per site, then rebuild.
- **Confidence:** high

**Tooling gap behind PLAT-001…004:** `tools/check.py` has no KaTeX-hazard rule,
which is why 40 sites survived five batch sign-offs and an A5 pass that fixed
11 of them. A rule of the shape "raw `<` followed by `[A-Za-z/!?]` inside
`\( … \)` or `$$ … $$`" would have caught all 40. (Reported as an observation;
I did not edit any tool.)

---

### A6-PLAT-005

- **Severity:** medium
- **File:** `js/quiz.js` (lines 108–147) against nine `assessments-*-extra.js` files
- **Location:** the nine cumulative module tests that state per-question marks —
  `fc-integration-`, `y2-corporate-finance-and-capital-markets-`,
  `y2-econometrics-1-`, `y2-econometrics-2-`, `y2-machine-learning-`,
  `y2-operations-research-`, `y3-derivatives-and-structured-products-`,
  `y3-financial-engineering-and-stochastic-calculus-`,
  `y3-investment-and-portfolio-management-module-test`
- **Evidence:** each of the nine opens every explanation with a tag such as
  `"[3 marks: 1 for \(\Delta x\), 1 for the correct sample points, 1 for the value.]"`
  and the per-question marks are unequal, e.g. `fc-integration-module-test`:
  `[3,3,3,3,3,3,3,3,3,2,3,3,3,2]`, summing to 40. `js/quiz.js` scores
  `var pct = Math.round(100 * correct / cfg.questions.length);` and then feeds
  that percentage to `classify(pct)` with the 70/60/50/40 practice bands.
- **Reproduction:**
  ```python
  marks=[3,3,3,3,3,3,3,3,3,2,3,3,3,2]           # sums to 40
  cls=lambda p:'First' if p>=70 else '2:1' if p>=60 else '2:2' if p>=50 else 'Third' if p>=40 else 'Fail'
  # 8 of 14 correct, all of them 3-mark questions
  print(round(100*8/14), cls(round(100*8/14)))   # 57 2:2   <- what the page shows
  print(round(100*24/40), cls(round(100*24/40))) # 60 2:1   <- what the stated scheme gives
  # 7 of 14 correct, the seven cheapest
  print(round(100*7/14), cls(round(100*7/14)))   # 50 2:2
  print(round(100*19/40), cls(round(100*19/40))) # 48 Third
  ```
- **Expected:** the score and band shown should match the mark scheme the test
  itself publishes, or the test should not publish unequal marks.
- **Actual:** two demonstrable band crossings. Separately, the `markScheme`
  field carried by those exam objects is **never rendered anywhere** —
  `grep -rn markScheme js/` returns only `render.js:428` and `:486`, both on
  `problemSets`; `quizBlock()` reads only `d.title`, `d.estMinutes` and
  `d.quiz`. Six further module tests (`fc-multivariable-`, `fc-optimisation-`,
  `fc-probability-`, `fc-statistical-inference-`,
  `y1-mathematical-foundations-`, `y1-probability-and-statistics-module-test`)
  state no marks at all, so the Stage A cumulative tests are also inconsistent
  with each other.
- **Recommended minimal fix:** smallest correct change is in content, not code —
  make each of the nine tests equal-weight by wording (e.g. state in the quiz
  `title` or first explanation that the platform scores all 14 questions
  equally and the 40-mark scheme is indicative), or accept a fix-phase change to
  `js/quiz.js` to honour an optional per-question `marks` field. Do not do both.
- **Confidence:** high

---

### A6-PLAT-006

- **Severity:** medium
- **File:** `content/year-3/derivatives-and-structured-products/lesson-05-spreads-exotics-structured-products.html` (line 822)
- **Location:** "Project connection" paragraph
- **Evidence:** `<a href="../../../projects.html#option-pricer">option-pricing engine</a>`
- **Reproduction:** the project ids in `data/projects.js` are
  `boe-rate-analysis, bond-pricing-tool, climate-finance, consumer-demand,
  credit-risk, did-policy-evaluation, factor-investing, inequality-analysis,
  inflation-forecasting, news-sentiment, options-pricing-tool,
  portfolio-optimisation, rdd-study, strategy-backtest, uk-housing, var-engine,
  volatility-forecasting` — there is no `option-pricer`.
  `js/render.js:311` selects with
  `projects.filter(function (p) { return p.id === sel; })[0]`, so an unmatched
  hash renders "Select a project to see its full brief…" instead of the project.
  Auditing every fragment link on the platform, this is the only broken one
  (213 project/interview anchors resolve).
- **Expected:** `../../../projects.html#options-pricing-tool`
- **Actual:** the link lands on `projects.html` with nothing selected.
  `tools/check.py` cannot see it because it strips `#` before existence testing.
- **Recommended minimal fix:** change `#option-pricer` to `#options-pricing-tool`.
- **Confidence:** high

---

### A6-PLAT-007

- **Severity:** medium
- **File:** `docs/EFDS_2024_COHORT_CROSSWALK.md` (lines 63, 66–67, 159–161)
- **Location:** §1 topic table row `volatility-and-entropy-bounds`, the
  "Confirmed topics still missing" paragraph, and the Summary
- **Evidence:** "`| volatility-and-entropy-bounds | **not covered — see below** |`"
  and "Confirmed topics still missing: `volatility-and-entropy-bounds`
  (Hansen–Jagannathan bounds) … recorded here as genuine gaps for a later batch".
- **Reproduction:** grepping the two modules for `Hansen[–-]Jagannathan` returns
  substantive, developed coverage, not a mention:
  - `content/year-3/financial-engineering-and-stochastic-calculus.html:123` derives the bound from \(\operatorname{Cov}(m,R^e)=\rho\,\sigma(m)\,\sigma(R^e)\), `:222` states it in a definition box, `:240` puts it on the module formula sheet, and `:309` works the equity-premium-puzzle arithmetic on it;
  - `content/year-3/investment-and-portfolio-management/lesson-03-capm-factors-alpha-beta.html:207` derives it, `:226` verifies it numerically in a two-state complete market (σ(m)/E[m] = 0.074741/0.945459 = 0.079053, equal to the asset's own Sharpe ratio — I reproduced both figures), `:612` lists it on the formula sheet, and `:629` sets a practice question on it;
  - it is also a flashcard and a bank question in `module-y3-financial-engineering-and-stochastic-calculus.js` (lines 34, 69).
  Only the *entropy* half is genuinely absent: `grep -rniE entropy content/year-3/`
  returns two hits, both the same descriptive sentence on the FE hub.
- **Expected:** the gap should read "partial — the Hansen–Jagannathan
  *volatility* bound is derived, worked and on the formula sheet (FE hub, IPM
  L03); the *entropy* bounds are not covered".
- **Actual:** recorded as wholly "not covered", both in the table and in the
  Summary's list of four gaps. This misdirects a later batch into rebuilding
  material that exists, and understates the platform to the learner.
- **Recommended minimal fix:** change the table cell to
  "volatility bound covered (FE hub, IPM L03); entropy bounds not covered" and
  amend the two prose sentences accordingly.
- **Confidence:** high

---

### A6-PLAT-008

- **Severity:** low
- **File:** `docs/EFDS_2024_COHORT_CROSSWALK.md` (lines 137, 140–142, 159–161)
- **Location:** §3 topic table row `esg-and-sustainable-investing` and the gap paragraph
- **Evidence:** "`| esg-and-sustainable-investing | **not covered — see below** |`";
  "`esg-and-sustainable-investing` is not covered".
- **Reproduction:** ESG is assessed and answered on the platform:
  `data/parts/assessments-ps-year3-b.js`, set `ps-y3-investment-and-portfolio-management`
  Q2(d) — "Give one channel through which an ESG screen could lower a
  portfolio's expected return and one through which ESG information could raise
  it. *[1]*" — with a B1 mark-scheme entry and a full model answer (binding
  screens shrink the investable set; ESG information can flag litigation,
  regulation and stranded-asset risk before prices adjust). ESG also appears in
  the M&A set's venture-diligence part, and
  `content/year-3/investment-and-portfolio-management.html:219` defines ESG
  investing in the hub key terms, `:62` in "why it matters", `:102` as a topic
  checkbox. There is no ESG **lesson** — `grep -c ESG` over the five IPM lesson
  pages returns 0.
- **Expected:** "assessed at one mark in `ps-y3-investment-and-portfolio-management`
  and defined on the hub; no dedicated lesson".
- **Actual:** "not covered", which is the same wording used for a topic with
  genuinely zero material.
- **Recommended minimal fix:** reword the table cell and gap sentence to
  "no dedicated lesson (hub definition + one assessed part)".
- **Confidence:** high

*The other two recorded gaps are accurate.* `intertemporal-capm` appears only in
two orientation sentences on the FE hub (lines 54, 90) and nowhere else —
"partially … ICAPM not developed" is correct. `behavioural-finance`
(prospect theory: 2 hits, hub only) and `liquidity-and-intermediation`
(intermediation: 3 hits, hub only) are referenced but have no lesson —
"thin" is correct.

---

### A6-PLAT-009

- **Severity:** low
- **File:** `content/foundation-companion/integration.html` (lines 57–67); `content/year-2/econometrics-1.html` (line 66 and its list); `content/year-2/corporate-finance-and-capital-markets.html` (line 67 and its list)
- **Location:** the "Lessons in recommended order" list on each of the three v1 reference-module hubs
- **Evidence:** `content/foundation-companion/integration.html`:
  ```html
  <li><a href="integration/lesson-01-riemann-sums.html">Riemann sums and the area idea</a> — reinforcement · 40 min</li>
  …
  <li><a href="integration/lesson-10-improper-type-ii-and-failures.html">Unbounded integrands and failing expectations</a> — reinforcement · 60 min <span data-lesson-state="fc-integration-l10"></span></li>
  ```
- **Reproduction:** counting the roster markup on every hub with a registered
  lesson list: 18 of the 21 multi-lesson modules use a `table.lesson-roster`
  with one `data-lesson-state` span per row (content-guide §4b). These three
  have `lesson-roster` count 0 and `data-lesson-state` count **1** — the A3
  gap-fill lesson only. Only one row out of 10 / 9 / 9 can ever paint a ✓.
- **Expected:** every lesson row in a multi-lesson hub carries
  `<span data-lesson-state="{lessonId}"></span>` (§4b).
- **Actual:** on the three modules the guide calls the reference exemplars, the
  progress marker appears on exactly one row, so the list looks broken rather
  than partly complete. `tools/check_rosters.py` does not catch it because it
  only checks link presence and the per-lesson-page ids.
- **Recommended minimal fix:** append
  `<span data-lesson-state="{lessonId}"></span>` to the existing `<li>` of each
  earlier lesson. Purely additive; no ids, URLs or text change.
- **Confidence:** high

---

### A6-PLAT-010

- **Severity:** low
- **File:** `data/parts/assessments-fc-integration.js`
- **Location:** problem set `fc-integration-ps1`
- **Evidence:** its key set is
  `['id','title','required','estMinutes','marks','difficulty','brief','questionsHtml','markScheme','solutionsHtml','commonErrors']`
- **Reproduction:** auditing the §8b field list over all 79 problem sets, this is
  the only set missing `moduleId`, `subject` and `level` (78/79 complete).
  Consequence in `js/render.js:459-462`:
  `if (fs && ps.subject !== fs) return false; if (fl && (ps.level || '') !== fl) return false;`
  — so the set vanishes as soon as any subject or level filter is applied, and
  `psEntry` (line 419) prints no level badge and no "Belongs to …" module link.
- **Expected:** `moduleId: "fc-integration"`, `subject: "mathematics"`,
  `level: "exam"` (40 marks; the brief already states exam standard).
- **Actual:** the platform's only unfilterable, unbadged problem set.
- **Recommended minimal fix:** add the three fields; rebuild.
- **Confidence:** high

---

## Checked but correct

- **Code execution (a).** `tools/run_code_examples.py` over the whole project:
  **333 blocks executed, 333 passed, 0 failed.** The 91 skips break down as
  ~35 debugging exercises, ~22 no-effect snippets, ~11 indented fragments,
  ~9 broken/TODO-marked blocks and the remainder model answers inside
  `<details class="solution">` following a debugging task — i.e. the
  conventions established when D1 was withdrawn. No block was skipped for
  needing files or network. No `numpy/scipy/sympy/pandas/matplotlib` import
  failed; no missing dependency to report.
- **Static gates (b).** `check.py` clean over 186 HTML files / 160 quizzes;
  `check_rosters.py` clean over 21 modules / 104 lesson pages;
  `check_duplicates.py` zero within-module duplicates. `EFDS.validateData()`,
  run headless in a JS engine with the full data stack loaded, returned `[]`.
- **Cross-module duplicate advisories (b).** All 14 reviewed item-by-item.
  None is a verbatim repeat: every pair differs in `choices`, `explain` or
  `back`, and each pairs a foundation module with the degree module built on it
  (e.g. `fc-statistical-inference` ↔ `y1-probability-and-statistics`), which the
  tool's own docstring anticipates as legitimate spiral revision. **My judgement:
  none of the 14 is a defect.** Reported so the fix phase does not waste effort.
- **Assessment schema (c).** All 12 Stage A `*-timed-2` problem sets carry the
  complete §8b field set. Mark arithmetic computed, not eyeballed, for all 79
  sets: per-part `[n]` tags stripped of `<pre>`/`<code>` regions, plus
  `(N marks)` question headers, reconcile with the stated `marks` in **79/79**
  cases, and every `Mark scheme (N marks)` header agrees with its `marks` field.
  Three apparent mismatches were my own false positives on first pass and were
  discarded after re-reading: `ps-python-1` (`[0]`, `d[6]`, `d[4]` are Python,
  not mark tags), `ps-y3-advanced-machine-learning` (`X.shape[1]`), and
  `fc-integration-ps1` (Question 4 is single-part, its 6 marks carried by the
  header). Mark-scheme M/A audit: all computational sets use the M/A split;
  `ps-y3-final-project-questions-and-methods` is B-only, which §8b permits for
  discursive sets; `ps-integration-techniques` adds a T1 technique-selection
  mark, defined in its own preamble, and its 10 T + 15 M/A marks total 25.
  Every remaining ±1/±2 apparent gap traced to my regex counting node labels
  (`B1`, `B2`, `C1` in the dynamic-programming network) or the phrase
  "(B1 if one slip)", not to real mis-allocation.
- **Sizing conventions (c).** The Year 3 75-minute exam sets and the documented
  `ps-vectors-matrices-1` / `singles-a` deviations match the §8b notes and
  `RESUME_STATE`; not flagged, as instructed.
- **KaTeX delimiters (d).** **Zero** unsupported `\[ … \]` display delimiters
  anywhere (content HTML and data parts). **Zero** files with an odd number of
  `$$` markers. Three files with lone `$` are all legitimate: `$4.25`/`$5.05`
  currency in `econometrics-1/lesson-08`, `\text{$i$-th row}` in
  `mathematical-foundations/lesson-04`, `\tag{$\ast$}` in
  `statistical-inference/lesson-02` — none forms a `$$` pair or reaches the
  auto-render splitter.
- **Stage A lesson-page UX (e).** All **79** lessons registered through
  `data/parts/module-*.lessons.js` verified: file exists, `data-lesson-toc`
  present on `<body>`, `data-readiness-lesson="{lessonId}"` present with the
  registered id, `data-lesson-complete="{lessonId}"` present with the registered
  id, at least one `.checkpoint`, at least one `.full-only`. Every lesson has
  2–4 checkpoints (none outside that range). Zero cases of a quiz or a
  `box trap` nested inside `.full-only` (checked with a depth-aware `<div>`
  matcher, not a flat regex).
- **Links and ids (e).** No lesson file on disk is unregistered and no
  registered lesson URL is missing. Zero duplicate lesson ids. Every
  fragment link into a statically rendered page resolves; 213 of 214
  project/interview deep links resolve (the exception is PLAT-006).
- **Crosswalk facts (f).** Verified against `data/curriculum-research.json`:
  BUSI60050 / Autumn / 7.5 ECTS / elective; BUSI60048 / Spring / 7.5 ECTS /
  elective; BUSI60051 / Spring / 7.5 ECTS / elective — all three correct. The
  topic tables reproduce the stored slug lists **exactly and completely**: 12
  topics for FE, 9 for Derivatives, 14 for IPM, with no invented and no omitted
  slug. The quoted assessment splits (Derivatives 40% oral / 40% report / 20%
  participation; the other two 30% project / 70% written) match the stored
  strings verbatim. `academicYear` is `2025-26`, consistent with the crosswalk's
  statement that 2026–27 is unavailable; the "Structured Projects" spec-typo
  note is corroborated in the research file.
- **Imperial claims and grade bands (g).** Only three Stage A lesson pages
  mention Imperial at all; all three are supportable —
  `y2-cf/lesson-09` cites payout policy, capital structure, WACC and company
  valuation as named topics (all four are stored slugs);
  `y2-machine-learning/lesson-05` quotes the strand "applying machine learning
  to economic analysis", which is the stored title of slug
  `ml-for-economic-analysis` word for word. The two hub assessment paragraphs
  (`machine-learning.html:433` 30/70; `operations-research.html:398` 10/20/70)
  match the stored assessment strings exactly, and both add the
  "not Imperial boundaries" caveat. Programmatically: **every** `level: "exam"`
  problem set states the 70/60/50/40 practice bands (12/12 Stage A, all others
  too), and **every** set that mentions the bands carries an explicit "not
  Imperial grade boundaries" disclaimer — 0 exceptions in 79. `js/render.js:400`
  and `js/quiz.js:145` both print the same disclaimer at runtime. No page
  presents the bands as official.
- **Integrity.** `shasum -a 256 -c docs/a1-a5-hashes.txt` → all 305 files OK.
  Nothing in A1–A5 has been altered since the A5 checkpoint, so no fix has been
  silently applied by any verifier.
- **Numerical spot-checks (30+, all reproduced exactly with python3).**
  FE timed-2: \(d_1=0.593612\), \(d_2=0.313612\), \(\Phi\) values
  0.723614 / 0.623092, call 20.981064; \(\mathbb{E}[1/S_3]=0.025e^{0.06}=0.02654591\)
  by both routes; OU \(\mathbb{E}[X_2]=0.041494\), sd 0.011533, half-life
  0.462098, stationary sd 0.011547; Monte Carlo se 0.024666, half-width
  0.048344, \(N=9{,}348{,}575\) (ceiling of 9,348,574.33), control-variate factor
  6.510417 and 1,435,942 paths. Derivatives set: \(F=51.5227\), arbitrage profit
  0.7773, parity gap 3.9405, profit 1.2656; Black–Scholes with
  \(S_0=100,K=95,r=5\%,\sigma=20\%,T=0.5\) gives \(\ln(S/K)=0.0513\),
  \((r+\sigma^2/2)T=0.035\), \(d_1=0.6102\), \(d_2=0.4688\),
  \(Ke^{-rT}=92.6544\), call 9.8679 (tabulated) / 9.8727 (unrounded), put
  2.5223 / 2.5272 — the put's last digit follows from using the 4-dp discount
  factor the question supplies, and the scheme says "accept either"; structured
  note ZCB 88.6920, budget 9.8080, participation 0.800. Advanced-ML set: UCB1
  indices 1.6101 / 1.7147 / 2.0764 with \(2\ln 12=4.9698\), ε-greedy expected
  reward 0.69, incremental mean 0.7429, Bellman \(V_1=90/19=4.7368\),
  \(V_2=40/19=2.1053\), Q-update 3.02, transformer parameters 16,384 + 33,088 =
  49,472, softmax weights 0.5760 / 0.2840 / 0.1400, attention output
  (1.2920, 0.7080). IPM L03 Hansen–Jagannathan two-state check
  \(\sigma(m)/\mathbb{E}[m]=0.079053\). **No numerical error found.**

## Not checked / out of scope

- **The in-browser suite (`tests.html`, 19/19).** Not run — I used no browser
  automation. The other five gates were run directly.
- **Subject-matter mathematics at depth.** Belongs to A6 verifiers 1–5. My
  numerical work was a 30-item cross-cutting sample plus everything needed to
  substantiate a finding, not a re-derivation of the Stage A lessons.
- **External URLs** in `data/resources.js`, `sources.html` and the project
  datasets — no network access was used, so their liveness is unverified here.
- **Prose quality, British English, banned-word compliance** beyond what
  `check.py`'s advisory scan reports (it reported none).
- **The pre-Stage-A problem sets' internal arithmetic.** I verified their mark
  totals and schemes but did not re-derive their solutions, except where a
  computation was needed to substantiate PLAT-002.
- **CSS/visual QC, mobile layout, theme switching.** Not re-tested.
- **`docs/` narrative accuracy** other than the crosswalk (`RESUME_STATE.md`,
  `completion-report.md`, `assumptions.md` were read for context, not audited).
  One harmless note: `RESUME_STATE`'s "157 pages" counts `content/` only;
  the whole project has 186 HTML files (157 + 29 top-level). Not a defect.

## Appendix A — all 40 KaTeX raw-`<` sites

Rows 1–22 back PLAT-002 (plus rows 21–22 and 12 also carry PLAT-001);
rows 23–37 and 39 back PLAT-004; rows 38 and 40 back PLAT-003.
The generated aggregates `data/assessments.js` and `data/generated.js` contain
copies of every data-part row; fixing the part files and re-running
`python3 tools/build.py` corrects both.

| # | file | line | trigger | expression (truncated) |
|---|---|---|---|---|
| 1 | `data/parts/assessments-ps-year3-a.js` | 88 | `<R` | `\\(d=0.85<R=1.02<u=1.2\\)` |
| 2 | `data/parts/assessments-ps-year3-a.js` | 88 | `<u` | `\\(d=0.85<R=1.02<u=1.2\\)` |
| 3 | `data/parts/assessments-ps-year3-a.js` | 95 | `<R` | `\\(d<R<u\\)` |
| 4 | `data/parts/assessments-ps-year3-a.js` | 95 | `<u` | `\\(d<R<u\\)` |
| 5 | `data/parts/assessments-ps-year3-a.js` | 129 | `<z` | `\\(FGT_{\\alpha}=\\frac{1}{n}\\sum_{i:\\,y_i<z}\\lef` |
| 6 | `data/parts/assessments-ps-year3-a.js` | 197 | `<t` | `\\(s<t\\)` |
| 7 | `data/parts/assessments-ps-year3-c.js` | 147 | `<T` | `\\(t<T\\)` |
| 8 | `data/parts/assessments-y1-mathematical-foundations-extra.js` | 48 | `<e` | `\\(e^{\\xi}<e^{0.1}<1.1052\\)` |
| 9 | `data/parts/assessments-y1-mathematical-foundations-extra.js` | 57 | `<R` | `\\(d<R<u\\)` |
| 10 | `data/parts/assessments-y1-mathematical-foundations-extra.js` | 57 | `<u` | `\\(d<R<u\\)` |
| 11 | `data/parts/assessments-y1-probability-and-statistics-extra.js` | 46 | `<j` | `\\(\\operatorname{Var}(\\sum_i X_i)=\\sum_i\\operato` |
| 12 | `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js` | 95 | `<V` | `\\(V_L<V_U\\)` |
| 13 | `data/parts/assessments-y2-econometrics-2-extra.js` | 176 | `<t` | `\\(s<t\\)` |
| 14 | `data/parts/assessments-y2-operations-research-extra.js` | 73 | `<u` | `\\(d<1+r<u\\)` |
| 15 | `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` | 62 | `<R` | `\\(d<R<u\\)` |
| 16 | `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` | 62 | `<u` | `\\(d<R<u\\)` |
| 17 | `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` | 139 | `<R` | `\\(d<R<u\\)` |
| 18 | `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` | 139 | `<u` | `\\(d<R<u\\)` |
| 19 | `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` | 147 | `<R` | `\\(d<R<u\\)` |
| 20 | `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` | 147 | `<u` | `\\(d<R<u\\)` |
| 21 | `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` | 150 | `<R` | `\\(d<R<u\\)` |
| 22 | `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` | 150 | `<u` | `\\(d<R<u\\)` |
| 23 | `data/parts/module-fc-integration.qbank.js` | 240 | `<L` | `\\(0<L<\\infty\\)` |
| 24 | `data/parts/module-fc-limits-continuity.js` | 24 | `<a` | `\\(x<a\\)` |
| 25 | `data/parts/module-fc-probability.js` | 42 | `<X` | `\\(P(a<X\\leq b)=F(b)-F(a)\\)` |
| 26 | `data/parts/module-fc-probability.qbank.js` | 316 | `<j` | `\\(\\operatorname{Var}\\!\\left(\\sum_i w_iX_i\\righ` |
| 27 | `data/parts/module-y1-probability-and-statistics.qbank.js` | 142 | `<j` | `\\(\\operatorname{Var}(\\sum_i X_i)=\\sum_i\\operato` |
| 28 | `data/parts/module-y2-corporate-finance-and-capital-markets.qbank.js` | 30 | `<r` | `\\(g<r\\)` |
| 29 | `data/parts/module-y2-corporate-finance-and-capital-markets.qbank.js` | 32 | `<r` | `\\(g<r\\)` |
| 30 | `data/parts/module-y2-corporate-finance-and-capital-markets.qbank.js` | 144 | `<V` | `\\(V_L<V_U\\)` |
| 31 | `data/parts/module-y2-corporate-finance-and-capital-markets.qbank.js` | 159 | `<r` | `\\(g<r\\)` |
| 32 | `data/parts/module-y2-corporate-finance-and-capital-markets.qbank.js` | 224 | `<V` | `\\(V_L<V_U\\)` |
| 33 | `data/parts/module-y2-econometrics-2.qbank.js` | 48 | `<q` | `\\(k<q\\)` |
| 34 | `data/parts/module-y2-econometrics-2.qbank.js` | 130 | `<g` | `\\(P(y<g)-P(y>g)\\)` |
| 35 | `data/parts/module-y2-econometrics-2.qbank.js` | 252 | `<t` | `\\(s<t\\)` |
| 36 | `data/parts/module-y3-advanced-macroeconomics.js` | 31 | `<g` | `\\(r<g\\)` |
| 37 | `content/foundation-companion/python/lesson-01-numpy-vectorised-finance.html` | 681 | `<j` | `\(2\\sum_{i<j} w_i w_j \\sigma_{ij} = 2(0.5)(0.3)(0.` |
| 38 | `content/year-1/probability-and-statistics.html` | 119 | `<a` | `\(P(Z>-a)=P(Z<a)\)` |
| 39 | `content/year-1/probability-and-statistics/lesson-04-sampling-lln-clt.html` | 540 | `<j` | `\(\\operatorname{Var}(\\sum_i X_i)=\\sum_i\\operator` |
| 40 | `content/year-2/econometrics-2/lesson-05-forecasting-evaluation.html` | 758 | `<h` | `\(\sigma^{2}\sum_{i<h}\psi_i^{2}\)` |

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