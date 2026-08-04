# A6 independent verification — Corporate Finance additions

**Verifier scope (narrow, phase A6).** Four files:

- `content/year-2/corporate-finance/lesson-09-payout-capital-structure.html` (626 lines)
- `data/parts/module-y2-corporate-finance-and-capital-markets.qbank.js` (+40 questions, +8 flashcards)
- `data/parts/module-y2-corporate-finance-and-capital-markets.lessons.js` (lesson registry entry)
- `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js` (cumulative module test, 14 questions)

## What was checked, with counts

| Item | Count | Method |
|---|---|---|
| Numeric claims recomputed with `python3` | ~200 | every displayed figure in the lesson, every module-test answer, every number embedded in an explanation |
| Lesson worked examples fully recomputed line by line | 7 | payout dividend-vs-buyback; dividend irrelevance with a funding share issue (Policies A/B/C); central MM I & II example; MM I arbitrage priced; Prop II derivation + 7-row table; interest tax shield + 4-row table; trade-off + recapitalisation |
| Lesson checkpoints ("Stop and practise") | 4 (12 sub-parts) | all recomputed |
| Lesson practice-question solutions | 5 (~35 numbers) | all recomputed |
| Lesson code blocks | 3 static + 1 `pyrunner` | executed in page order preserving state via `tools/run_code_examples.py` (3 executed, 3 passed, 0 failed); pyrunner textarea executed separately; every line of the three `expected-output` blocks matched byte-for-byte |
| Lesson confidence-check quiz `y2-cf-l09-check` | 5 questions | 2 numeric recomputed, 3 MC correct-answer indices verified against choice text |
| Module-test questions | 14 | 12 numeric answers recomputed independently, 2 MC indices verified, all 14 explanations' side-numbers recomputed, mark totals summed |
| Question-bank items | 40 MC + 8 flashcards | every `answer` index checked against choice text; every embedded number recomputed |
| KaTeX hazards (raw `<` + letter inside `\( \)` / `$$ $$`) | 0 found | scripted scan of all four files, inline and display math |
| Structural checks | div/details/table/pre balance; table column counts | all balanced; 5 tables, header/row cell counts all consistent |
| Duplication comparison | 40 qbank + 14 test items vs 7 base-part questions, 9 lesson quizzes (45 questions), 14 base flashcards, existing module assessments file | `tools/check_duplicates.py` (exact-match) reports no within-module duplicates; near-duplicates found manually — see -006 and -007 |

The whole of the lesson's mathematics is internally consistent and, where an analytical identity exists, I checked the numerical route against it (cash-flow `r_E` against Proposition II at every debt level; `V_U + τD` against unlevered-flow/WACC; `WACC = r_U(1 − τD/V)` against the weighted formula). All of those agree to machine precision.

---

## Findings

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
