# A6 reproduction audit — scope `corporate-finance-additions`

Independent reproduction of the 10 A6 findings A6-CORPOR-001 … 010.
Auditor posture: skeptical of the finding; every number recomputed from the
question's own premises with `python3`; every quoted string re-read from the
file **as it stands on disk now** (located by content, not by line number).
No file was edited except this report.

Files audited:

- `/Users/arvindthandi/efds-study-platform/data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js` (101 lines)
- `/Users/arvindthandi/efds-study-platform/data/parts/module-y2-corporate-finance-and-capital-markets.qbank.js` (247 lines)
- `/Users/arvindthandi/efds-study-platform/content/year-2/corporate-finance/lesson-09-payout-capital-structure.html` (626 lines)
- plus, for the duplication findings, all nine `content/year-2/corporate-finance/lesson-0*.html` confidence checks and the sibling assessments in
  `data/parts/assessments-y2-corporate-finance-and-capital-markets.js` and `data/parts/assessments-ps-sheets-b.js`

## Summary table

| id | severity | classification |
|----|----------|----------------|
| A6-CORPOR-001 | medium | confirmed-defect |
| A6-CORPOR-002 | medium | confirmed-defect |
| A6-CORPOR-003 | medium | confirmed-defect |
| A6-CORPOR-004 | medium | confirmed-defect |
| A6-CORPOR-005 | low | confirmed-defect |
| A6-CORPOR-006 | low (verifier said medium) | confirmed-defect — header comment only; do **not** rewrite the questions |
| A6-CORPOR-007 | low | curriculum-uncertainty |
| A6-CORPOR-008 | low | confirmed-defect |
| A6-CORPOR-009 | low | confirmed-defect (the `explain` clause; the choice wording is a separate, optional refinement) |
| A6-CORPOR-010 | low | false-positive |
| *(incidental, not in the assigned set)* A6-CORPOR-002b | low | confirmed-defect |

None of the ten is a FIX-01 (`<` → `&lt;`) case; none of the quoted strings had
been altered by that pass, and all ten anchors are present verbatim on disk.

---

## A6-CORPOR-001 — markScheme mark allocation off by one place

**Severity:** medium **Classification: confirmed-defect**

### On disk now

`data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js`, `markScheme` field:

> "40 marks over 14 questions, 90 minutes, sat in one sitting under exam conditions. Allocation: **Q1–Q9 and Q11–Q13** are 3 marks each (1 method mark for the correct formula and its stated convention, 1 method mark for the substitution, 1 accuracy mark for the value to the required precision, with the sign and the currency or percentage unit); **Q10 and Q14** are 2 marks each (1 for the verdict, 1 for the mechanism). Total 40. …"

The header also asserts: *"the per-question mark allocation is carried at the head of each explanation as well as in the markScheme field below — the two agree."*

### My independent extraction

I parsed the `[n marks: …]` tag at the head of every `explain` with a regex
(`explain: "\[(\d) marks?:([^\]]*)\]`) rather than reading by eye:

```
Q 1: 3 marks — 1 for the monthly rate, 1 for the compounding formula, 1 for the value.
Q 2: 3 marks — 1 for the discount factors, 1 for the sum, 1 for netting the outlay.
Q 3: 3 marks — 1 for the annuity formula, 1 for the annuity factor, 1 for the value.
Q 4: 3 marks — 1 for the cash-flow schedule, 1 for the discounting, 1 for the value.
Q 5: 3 marks — 1 for the Macaulay duration, 1 for the conversion, 1 for the value.
Q 6: 3 marks — 1 for the covariance, 1 for the variance formula, 1 for the square root.
Q 7: 3 marks — 1 for the formula, 1 for the substitution, 1 for the value.
Q 8: 3 marks — 1 for the required return, 1 for the subtraction, 1 for the interpretation.
Q 9: 2 marks — 1 for naming data snooping, 1 for the multiple-testing mechanism.      <-- 2
Q10: 3 marks — 1 for the monthly ratio, 1 for the correct annualisation factor, 1 for the value.  <-- 3
Q11: 3 marks — 1 for the tax-adjusted Proposition II formula, …
Q12: 3 marks — 1 for converting D/E into weights, …
Q13: 3 marks — 1 for the shares retired, …
Q14: 2 marks — 1 for identifying the arbitrage argument, …
total marks: 40   n questions: 14
```

12 × 3 + 2 × 2 = **40**, which matches the stated total, and the two 2-mark
items are the two `type: "mc"` items (Q9 LESSON 7, Q14 PROOF) — consistent with
the markScheme's own gloss "1 for the verdict, 1 for the mechanism". Q10 is the
LESSON 8 annualised-Sharpe numeric and is tagged 3.

### Verdict

Reproduced exactly. The markScheme names Q9 as a 3-mark item and Q10 as a
2-mark item; the per-question tags say the reverse. The header's "the two
agree" is therefore also false. The total is unaffected, and `estMinutes: 90`
matches `timeLimitMin: 90`.

### Minimal fix (two replacements; both anchors occur exactly once; the dashes are U+2013 en dashes)

```
"Q1–Q9 and Q11–Q13 are 3 marks each"   ->  "Q1–Q8 and Q10–Q13 are 3 marks each"
"Q10 and Q14 are 2 marks each"          ->  "Q9 and Q14 are 2 marks each"
```

---

## A6-CORPOR-002 — Q4 distractor value 13.3502

**Severity:** medium **Classification: confirmed-defect**

### On disk now

Q4 `explain` (LESSON 3, 3-year 5% coupon bond at 4%):

> "\\(P=\\dfrac{5}{1.04}+\\dfrac{5}{1.04^{2}}+\\dfrac{105}{1.04^{3}}=4.807692+4.622781+93.342518=102.7751\\). … **Forgetting to add the face value to the final coupon gives 13.3502**, a magnitude error that the par check catches at once."

### My independent computation

```
5/1.04 + 5/1.04**2 + 5/1.04**3   = 13.875455166135641
5/1.04 + 5/1.04**2 + 105/1.04**3 = 102.77509103322713   (stated answer, correct)
100/1.04**3                      = 88.89963586709148
```

Dropping the face value from the final cash flow leaves a 3-year £5 annuity
worth **13.8755**, not 13.3502. I also searched for a near-miss: a 3-year £5
annuity is worth 13.3502 only at a yield of **6.0602%** (bisection), and
`15/1.04**3 = 13.3349` (all three coupons discounted three years) is the
closest structurally-plausible mistake — neither is the described error.

### Verdict

Reproduced. The keyed answer 102.7751 and the "premium because coupon > yield"
check are both correct; only the distractor value is wrong.

### Minimal fix

```
"gives 13.3502"  ->  "gives 13.8755"
```

---

## A6-CORPOR-002b — INCIDENTAL: third PV term in the same Q4 explanation

**Severity:** low **Classification: confirmed-defect** *(found while reproducing 002; not part of the assigned ten)*

The same `explain` writes the term-by-term sum as
`4.807692+4.622781+93.342518=102.7751`.

```
105/1.04**3 = 93.34461766044606      (file says 93.342518)
4.807692+4.622781+93.342518 = 102.772991   (does not equal the stated 102.7751)
```

The final answer 102.7751 is right; the third displayed PV is a digit-level
typo (93.3425 for 93.3446) and the three displayed terms do not add to the
displayed total. Anchor `93.342518` occurs once in the repo.

```
"93.342518"  ->  "93.344618"
```

I spot-checked every other displayed intermediate in this file
(Q1 EAR 0.09380690; Q2 370.370370 / 428.669410 / 476.299344 and the 1,275.339124 sum;
Q3 0.558395, 7.360087, £1,950.4231; Q5 3.809524 and −0.95%; Q6 16+144+28.8=188.8, 13.740451;
Q7 80/85 = 0.941176 and 5/85 = 0.0588; Q10 0.234375, 3.464102, 0.811899, 2.8125;
Q11 12.45 and 13.5; Q12 7.323529 + 1.441176 = 8.764706 and the 0.876471 identity;
Q13 160,000 / 640,000 / £12.50 / £2.50 / £10.00;
Q14 £70,000 + £40,000 vs £100,000 with £9,600 of income both ways) — all reproduce.

---

## A6-CORPOR-003 — Q6 distractor value 12.9%

**Severity:** medium **Classification: confirmed-defect**

### On disk now

Q6 `explain` (two-asset σ, weights 0.4/0.6, σ = 10%/20%, ρ = 0.3):

> "… \\(\\sigma_p^{2}=0.4^{2}(100)+0.6^{2}(400)+2(0.4)(0.6)(60)=16+144+28.8=188.8\\ \\%^{2}\\), so \\(\\sigma_p=\\sqrt{188.8}=13.740451\\%\\). … **Substituting the correlation 0.3 in place of the covariance 60 in the cross term is the classic slip and gives 12.9%.**"

### My independent computation

```
sqrt(0.4^2*100 + 0.6^2*400 + 2*0.4*0.6*60)   = 13.740451229854134   (stated answer, correct)
sqrt(0.4^2*100 + 0.6^2*400 + 2*0.4*0.6*0.3)  = 12.654801460315369   (the described slip)
sqrt(0.4^2*100 + 0.6^2*400)                  = 12.649110640673518   (cross term dropped)
sqrt(16 + 144 + 0.4*0.6*60)  [factor-2 omitted] = 13.206059
weights swapped                                 = 11.349009
decimal/percent mix in the cross term           = 12.649224
```

For 12.9% the portfolio variance would have to be 12.9² = 166.41 %², i.e. a
cross term of 6.41 %², which needs a "covariance" of 13.354 — no reading of the
described slip produces it.

### Verdict

Reproduced. The keyed answer 13.7405 and the "below the 16% weighted average"
sanity check are both correct; only the distractor is wrong. The described slip
gives 12.6548% (and the drop-the-cross-term variant 12.6491% — the two are
indistinguishable at 2 dp, so quoting 4 dp is worth doing, and 4 dp is this
file's house style for distractors: 13.3502, 9.3824, 2.8125).

### Minimal fix

```
"gives 12.9%"  ->  "gives 12.6548%"
```

(`gives 12.65%` would also be acceptable and is what the finding proposed.)

---

## A6-CORPOR-004 — Q12 distractor value 8.35%

**Severity:** medium **Classification: confirmed-defect**

### On disk now

Q12 `explain` (WACC with r_U = 10%, r_D = 5%, τ = 30%, D/E = 0.7, r_E = 12.45%):

> "With \\(D/E=0.7\\), \\(E/V=1/1.7=0.588235\\) and \\(D/V=0.7/1.7=0.411765\\). Then \\(\\text{WACC}=0.588235(12.45)+0.411765(5)(0.70)=7.323529+1.441176=8.764706\\%\\). Independent check … \\(10(1-0.30\\times0.411765)=10\\times0.876471=8.7647\\%\\) ✓. **Using \\(D/E\\) directly as \\(D/V\\) is the most common slip and would give 8.35%**; omitting \\((1-\\tau)\\) discards the tax shield and gives 9.3824%."

### My independent computation

```
correct WACC:                      (1/1.7)*12.45 + (0.7/1.7)*5*0.7  = 8.764706   OK
identity check:                    10*(1-0.3*0.7/1.7)               = 8.764706   OK
omitting (1-tau):                  (1/1.7)*12.45 + (0.7/1.7)*5      = 9.382353   OK (9.3824 as stated)
described slip, D/V=0.7 => E/V=0.3: 0.3*12.45 + 0.7*5*0.7           = 6.185000
   ... same slip, also dropping (1-tau):                            = 7.235000
   ... D/V=0.7 with E/V left at 1/1.7:                              = 9.773529
   ... slip inside the identity: 10*(1-0.3*0.7)                     = 7.900000
```

I then brute-forced every combination of the plausible weights
{1/1.7, 0.7/1.7, 0.7, 0.3, 1} against {r_E(tax) = 12.45, r_E(no tax) = 13.5, r_U = 10}
and {r_D(1−τ), r_D, τr_D}. Only six combinations land within 0.03 of 8.35, and
every one of them is incoherent (e.g. E/V = 0.588 paired with D/V = 0.3, or
r_D × τ as the debt cost) — 8.3735 and 8.3324 are the nearest, and neither is
"using D/E directly as D/V". Via the identity, 8.35% would require D/V = 0.55.

### Verdict

Reproduced: 8.35% is not the value of the described slip, and I could not
manufacture it from any coherent misreading. The keyed answer 8.7647 and the
second distractor 9.3824 are both correct. The value the described slip
actually produces is **6.185%**.

### Minimal fix

```
"would give 8.35%"  ->  "would give 6.185%"
```

(Confidence is high that 8.35% is wrong; medium on which number the author
meant. If a future editor prefers to keep 8.35%, the *slip description* would
have to change instead — but no natural slip yields it, so changing the number
is the safer minimal edit.)

---

## A6-CORPOR-005 — Q2 simple-discounting expression

**Severity:** low **Classification: confirmed-defect**

### On disk now

Q2 `explain` (NPV of −1000, 400, 500, 600 at 8%):

> "A common slip is to discount the year-3 flow by **\\(1.08\\times3\\)** rather than \\(1.08^{3}\\), which is simple rather than compound discounting and gives **483.87** for that term."

### My independent computation

```
600/(1.08*3)     = 185.18518518518516   <- what the printed expression says
600/(1 + 0.08*3) = 483.8709677419355    <- simple discounting; matches the quoted 483.87
600/1.08**3      = 476.2993446121018    <- the correct term
NPV = 400/1.08 + 500/1.08**2 + 600/1.08**3 - 1000 = 275.3391251333637   (keyed answer, correct)
```

### Verdict

Reproduced. The words ("simple rather than compound discounting") and the value
(483.87) agree with each other and pin the intended divisor at
1 + 0.08 × 3 = 1.24; the printed LaTeX says 1.08 × 3 = 3.24, which gives 185.19.
The formula is the error, not the value.

### Minimal fix (anchor occurs once)

```
"\\(1.08\\times3\\)"  ->  "\\(1+0.08\\times3\\)"
```

(in the file's raw bytes: `\\(1.08\\times3\\)` → `\\(1+0.08\\times3\\)`)

---

## A6-CORPOR-006 — module-test header claims distinctness from every lesson quiz

**Severity:** low (the verifier said medium) **Classification: confirmed-defect** — *fix the header comment only*

### On disk now

Header of `assessments-y2-corporate-finance-and-capital-markets-extra.js`, lines 3–7:

> "Distinct in every question from
>  y2-corporate-finance-and-capital-markets-exam, ...-ps1, ps-tvm-bonds,
>  ps-portfolio-capm **and every lesson quiz**: this test samples all NINE
>  lessons in order, …"

### What I checked

**Q9 vs `y2-cf-l07-check` Q5.** Module test Q9: *"A researcher tests 200
candidate trading rules on the same price history, reports the best one
(in-sample \(t=3.1\)) and concludes that markets are inefficient. The strongest
objection is:"*. Lesson 7 confidence check Q5 (read from
`content/year-2/corporate-finance/lesson-07-market-efficiency-factors.html`):
*"A researcher scans 200 candidate trading signals, finds one with an in-sample
t-statistic of 3.1, and reports a new anomaly. The most serious problem is:"*.
Same scenario, **same two numbers (200 and 3.1)**, same keyed concept
(data-snooping / multiple testing), and both explanations carry the same "about
10 false positives among 200 tests at 5%" line. Only the distractors differ.

**Q14 vs `y2-cf-l09-check` Q3.** Module test Q14: *"Modigliani–Miller
Proposition I holds that \(V_L=V_U\) in perfect markets. The argument
establishing it is:"* with options {arbitrage/homemade leverage; investor
indifference; accounting identity; empirical evidence}. Lesson 9 Q3:
*"Modigliani–Miller Proposition I is established by which argument?"* with the
same four propositions in a different order. Substantively the same item. The
same item also appears a third time as the first proof/derivation item in the
new qbank (*"Modigliani–Miller Proposition I is proved by:"*) and a fourth time
as a flashcard front.

**The other four named sources.** I listed the stems of
`y2-corporate-finance-and-capital-markets-ps1` and `…-exam`
(`data/parts/assessments-y2-corporate-finance-and-capital-markets.js`) and of
`ps-tvm-bonds` / `ps-portfolio-capm` (`data/parts/assessments-ps-sheets-b.js`):
no overlap with the 14 module-test items. So the header's claim fails **only**
on the "every lesson quiz" clause, and only for Q9 and Q14 (2 of 14).

### Verdict

The verifier's facts reproduce exactly. What is objectively wrong on disk is
the **header assertion**, which the file's own contents falsify. Whether an
exam-mode cumulative test *should* re-use two lesson-quiz items is a design
judgement (spaced repetition is a defensible reason), so I recommend **not**
re-scenarioing Q9/Q14 — that would be a rewrite, would change keyed content,
and is not minimal.

### Minimal fix (anchor occurs once)

```
"and every lesson quiz: this test samples"
  ->  "and (apart from Q9 and Q14) every lesson quiz: this test samples"
```

---

## A6-CORPOR-007 — qbank header claims no repeats of lesson-quiz items

**Severity:** low **Classification: curriculum-uncertainty** — document, do not fix

### On disk now

Header of `module-y2-corporate-finance-and-capital-markets.qbank.js`, lines 4–6:

> "Appends to the questions and flashcards arrays initialised by
> module-y2-corporate-finance-and-capital-markets.js; that base part and every
> existing lesson quiz are untouched and **none of their items is repeated here**."

### Site-by-site check (I checked every site named, and two the finding did not)

1. **Modified duration — a genuine conceptual repeat.** qbank: *"Modified
   duration relates to Macaulay duration by:"* with options
   {D/(1+y) ✓, D(1+y), D, (1+y)/D}. `y2-cf-l03-check` Q2: *"For an annual-pay
   bond at yield \(y\), the modified duration equals"* with options
   {D_mac(1+y), D_mac/(1+y) ✓, D_mac — identical, maturity/(1+y)}. Same keyed
   fact, three of four options shared. Repeat: **yes** (reworded stem,
   permuted options, one distractor different).
2. **Portfolio variance — a genuine conceptual repeat.** qbank: *"For two
   assets with weights \(w\) and \(1-w\), the portfolio variance is:"*;
   `y2-cf-l04-check` Q5: *"A portfolio puts weights \(w_1, w_2\) …"*. The four
   candidate expressions are the same four, relabelled. Repeat: **yes**.
3. **The \(n-1\) divisor — weaker than claimed.** qbank asks about the sample
   *variance* divisor; `y2-cf-l08-check` Q3 asks *"In the lesson's `sample_cov`
   function the sum of products of deviations is divided by \(n-1\). Why?"* —
   sample *covariance*, framed on the lesson's own code, and **all three
   distractors are different** (autocorrelation / n prices give n−1 returns /
   arbitrary convention, versus conservative / observations-minus-intercept /
   needed for positivity). Shared correct *reason*, different item. Repeat:
   **partial at most**.
4. **The buyback template — not a repeat.** qbank item 23 (500,000 at £24, £3m),
   `y2-cf-l09-check` Q1 (400,000 at £15, £900k) and module-test Q13 (800,000 at
   £12.50, £2m) are the same template with different numbers, and the
   explanations share phrasing ("assets and share count fell in the same
   proportion"; "A DIVIDEND of the same £X would instead pay…"). I verified all
   three arithmetically: 3,000,000/24 = 125,000 → 375,000 at £24;
   900,000/15 = 60,000 → 340,000 at £15; 2,000,000/12.50 = 160,000 → 640,000 at
   £12.50. All correct. Three parameterisations of a formula is standard drill
   design, not a repeated item.

Aggregate: **2 clear conceptual repeats, 1 partial, 1 template family** — the
finding's "three near-verbatim repeats" overstates site 3.

### Verdict

For a *retrieval* bank whose declared purpose is spaced recall, re-testing
D* = D/(1+y) and the two-asset variance expression is defensible pedagogy, and
"none of their items is repeated" plausibly means "no item was copied", which is
literally true (every stem and at least one option differ). There is no single
right answer here: either amend the header to acknowledge deliberate
reinforcement, or swap two of the 25 retrieval items — both are judgement calls
about curriculum design, and neither is a minimal edit that a repro auditor
should assert. Documented, not fixed.

---

## A6-CORPOR-008 — "10.59% at that gearing"

**Severity:** low **Classification: confirmed-defect**

### On disk now

`module-y2-corporate-finance-and-capital-markets.qbank.js`, interview-format
item 1, `explain`:

> "In the worked benchmark, moving from no debt to a debt-equity ratio of 2/3
> raised \\(r_E\\) from 12% to 16% and left the WACC at 12%. With a 25% tax rate
> the WACC does fall — **to 10.59% at that gearing** — but the model that
> produces the fall also implies unlimited borrowing …"

### The worked benchmark it refers to (read from lesson 9)

Lesson 9 (`lesson-09-payout-capital-structure.html`) works r_U = 12%, r_D = 6%,
X = £1.2m, V_U = £10m, D = £4m, E = £6m (so D/E = 2/3), r_E = 16%, WACC = 12%.
Its tax table (τ = 25%) is built on the after-tax unlevered value
V_U = 900,000/0.12 = £7.5m and reads, at D = £4,000,000:
V_L = £8,500,000, E_L = £4,500,000, r_E = 16.00%, **WACC = 10.5882%** — and
`y2-cf-l09-check` Q4 is exactly that case (answer 10.59).

### My independent computation

```
no tax, D/E = 2/3 :   rE = 0.12 + 0.06*(2/3)             = 16.00%
                      WACC = 0.6*0.16 + 0.4*0.06         = 12.00%     (as the sentence says)
tau = 25%, D/E = 2/3: rE = 0.12 + 0.06*0.75*(2/3)        = 15.00%
                      WACC = 0.6*0.15 + 0.4*0.06*0.75    = 10.80%
                      identity 0.12*(1 - 0.25*0.4)       = 10.80%     <-- the value "at that gearing"
tau = 25%, D = 4m:    V_L = 7.5m + 0.25*4m = 8.5m, E = 4.5m, D/E = 0.888889
                      rE = 0.12 + 0.06*0.75*(8/9)        = 16.00%
                      WACC = (4.5/8.5)*0.16 + (4/8.5)*0.045 = 10.5882%
```

### Verdict

Reproduced. At D/E = 2/3 under a 25% tax rate the WACC is **10.80%**, not
10.59%. 10.5882% is the WACC at the same **debt level** (£4,000,000), where the
taxed D/E is 8/9 because the equity is smaller (£4.5m, not £6m). A learner who
recomputes "at that gearing" will not reproduce 10.59%. (Note the lesson's own
Common-mistakes paragraph is careful here: it says "going from no debt to
£4,000,000 of debt", i.e. it indexes by debt level, not gearing.)

### Minimal fix (anchor occurs once)

```
"to 10.59% at that gearing"  ->  "to 10.59% at the same £4,000,000 of debt"
```

This keeps 10.59% consistent with the lesson's table and with `y2-cf-l09-check`
Q4's keyed answer. The equally valid alternative is
`"to 10.59% at that gearing"` → `"to 10.80% at that gearing"`, but 10.80%
appears nowhere else in the module.

---

## A6-CORPOR-009 — lesson 9 confidence check Q5

**Severity:** low **Classification: confirmed-defect** (on the `explain` clause)

### On disk now

`content/year-2/corporate-finance/lesson-09-payout-capital-structure.html`,
quiz `y2-cf-l09-check`, question 5 (debt-funded buyback, EPS +20%), keyed
`answer: 0`:

> choice 0: "It is unchanged — the repurchase cut the share count, and the
> price–earnings ratio **falls by the same proportion that EPS rose**"
>
> explain: "… EPS rises because the denominator shrank **and because interest is
> subtracted from a smaller equity base**; the equity is riskier, so the market
> applies a lower multiple, and the two effects cancel exactly. In the worked
> payout example EPS rose from £3.00 to £3.75 while the P/E stayed at 6.6667 and
> wealth stayed at £2,500. …"

### My independent computation

I built the benchmark case that produces exactly +20% EPS (all-equity firm,
V = £10m, 1,000,000 shares at £10, EBIT £1.2m, r_D = 6%, no taxes), solving
(1.2e6 − 0.06D)/(1e6 − D/10) = 1.2 × 1.20:

```
D            = 2,857,142.86
shares after = 714,285.71
equity after = 7,142,857.14  ->  price 10.000000 (unchanged, as MM requires)
EPS 1.20 -> 1.44                (x1.2 exactly, +20%)
P/E 8.3333 -> 6.9444            = x 1/1.2  ->  -16.6667%
if the P/E really fell 20%, the implied price would be 1.44 * 8.3333 * 0.8 = £9.60 (not £10)
```

And the lesson's *own* worked example, checked the same way: pre-payout
P = £25, EPS = £3.00, P/E = 8.3333; post-buyback P = £25, EPS = £3.75,
P/E = 6.6667 — EPS **+25%**, P/E **−20%**. Again reciprocal factors, not equal
percentages. (The "P/E stayed at 6.6667" in the explanation is the
dividend-versus-buyback comparison at 6.6667 either way, which is correct.)

### Verdict — two separate points, only one of which I call a defect

1. **The `explain` clause is wrong and I am confident about it.** "EPS rises …
   because interest is subtracted from a smaller equity base" gives the interest
   deduction as a *reason EPS rises*. Subtracting interest reduces the numerator
   and pushes EPS **down**; the share-count reduction is the only reason EPS
   rises, and it rises on net only because the denominator falls
   proportionally more (the lesson body states this correctly elsewhere: "a
   repurchase raises EPS whenever the earnings yield on the cash used exceeds
   the return the cash was earning inside the firm"). This is a false causal
   claim in learner-facing text. **confirmed-defect.**
2. **The choice-0 wording is imprecise, and I class it as optional.** "falls by
   the same proportion that EPS rose" is exactly right if "proportion" means the
   reciprocal multiplicative factor (×1.2 against ÷1.2), and wrong if it means
   the same percentage (16.67% against 20%). The lesson body elsewhere uses "in
   exactly the same proportion" in the same-percentage sense, which is what
   makes it ambiguous. The keyed index 0 remains unambiguously the best answer —
   this is not a mis-keying. I would **not** edit a keyed choice string for an
   ambiguity of this size; if it is ever tightened, "…falls by exactly the
   offsetting factor, leaving the price unchanged" is the accurate phrasing.

### Minimal fix (anchor occurs once)

```
"and because interest is subtracted from a smaller equity base"
  ->  "even though interest is now subtracted from the earnings"
```

Resulting sentence: "EPS rises because the denominator shrank even though
interest is now subtracted from the earnings; the equity is riskier, so the
market applies a lower multiple, and the two effects cancel exactly."

---

## A6-CORPOR-010 — mark descriptors naming quantities the stem does not ask for

**Severity:** low **Classification: false-positive**

### On disk now

- Q13 stem: *"A firm has 800,000 shares trading at £12.50 and repurchases
  £2,000,000 of shares at the market price. How many shares remain
  outstanding?"* — `type: "numeric"`, `answer: 640000`; tag: *"[3 marks: 1 for
  the shares retired, 1 for the shares remaining, **1 for the price
  afterwards**.]"*
- Q8 stem: *"…Compute its CAPM alpha in percentage points."* — `answer: 1`; tag:
  *"[3 marks: 1 for the required return, 1 for the subtraction, **1 for the
  interpretation**.]"*

The arithmetic is right in both (2,000,000/12.50 = 160,000 retired → 640,000
remaining, price £8,000,000/640,000 = £12.50; 2 + 1.2 × 5 = 8, α = 9 − 8 = 1),
and both explanations do produce the extra quantity.

### Where the finding's reasoning breaks

The finding's premise is "each mark descriptor should map onto something the
question asks the candidate to produce". That is **not this platform's
convention**, and the finding says as much ("I did not check the other modules'
mark tags"). I checked. Awarding a mark for material beyond the single returned
number is the uniform house style across the `*-extra.js` exam parts:

- `assessments-y2-econometrics-1-extra.js`: *"1 for the relationship, 1 for the
  arithmetic, **1 for the interpretation**"*, *"1 for the multiplier, 1 for the
  arithmetic, **1 for the interpretation**"*, *"…1 for stating its likely sign
  here"*, *"…1 for the R² symptom"*
- `assessments-ps-optimisation.js`: *"…1 for the interpretation"*
- `assessments-y2-machine-learning-extra.js`: *"…1 for the remedy"*, *"…1 for
  why the others fail"* (×2), *"…1 for the direction of the bias"*
- `assessments-fc-integration-extra.js`: *"1 for the verdict, 1 for identifying
  the interior singularity as the reason"*, *"…1 for the explanation of the
  numerical output"*
- `assessments-y3-investment-and-portfolio-management-extra.js`: *"…1 for the
  value and conclusion"*, *"1 for the value, 1 for the reason"*

The tags describe the full written answer expected under exam conditions
(the file is explicit that "the exam renderer displays the quiz" and the marks
are carried "at the head of each explanation" for self-marking); the numeric
field auto-checks only the final value, exactly as in Q1's "1 for the monthly
rate" — an intermediate the stem also never asks for. Nothing about Q13/Q8 is
specific to this file.

### Verdict

No defect. If the platform ever wanted mark descriptors restricted to
explicitly-requested outputs, that would be a platform-wide style decision
touching ~15 files, not a fix here. **No edit.**

---

## Incidental observations (outside the ten findings; no action taken)

1. **A6-CORPOR-002b** above — `93.342518` should be `93.344618` in the Q4
   explanation of `assessments-y2-corporate-finance-and-capital-markets-extra.js`.
2. Two raw `<` characters survive inside KaTeX in
   `module-y2-corporate-finance-and-capital-markets.qbank.js`: the option
   `"\\(g<0\\)"` (growing-perpetuity condition item) and
   `Convergence needs \\(|a|<1\\)` (perpetuity-derivation item), while their
   siblings in the same strings use `&lt;`. Both are followed by a digit, so no
   browser will start a tag there and rendering is unaffected — which is
   presumably why FIX-01 left them. Noted only for completeness; not a finding
   in this scope and not something I would change.
