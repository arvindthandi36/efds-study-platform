# A6 reproduction audit — scope: probability-statistics

Independent reproduction of 4 findings (A6-PROB-001 … 004). Read-only audit: no content, data,
js or tool file was modified. Every number below was recomputed from the question's own premises
with `python3`, not copied from the finding.

Preliminary check: none of these four findings concerns a raw `<` inside KaTeX, so FIX-01 is not
in play for any of them. All four quoted strings were located by content (`grep`), each occurs
exactly once, and in exactly one file — there are no duplicated build copies to keep in sync.

| id | severity | classification |
|---|---|---|
| A6-PROB-001 | medium | confirmed-defect |
| A6-PROB-002 | low | confirmed-defect |
| A6-PROB-003 | low | confirmed-defect |
| A6-PROB-004 | low | confirmed-defect |

---

## A6-PROB-001 — birthday problem, "factor of roughly 11"

- **Severity:** medium
- **Classification:** confirmed-defect
- **File:** `content/foundation-companion/probability/lesson-01-axioms-counting.html`

### What is actually on disk now

Site 1 — line 219, Step 8 of the birthday worked example (verbatim, current disk state):

> *Step 8 — the contrast that settles it.* Ask a different question: what is the probability that
> someone in the room shares *your* birthday? Now only \(n\) comparisons happen, not
> \(\binom{n}{2}\), and the complement gives \(1 - \left(\tfrac{364}{365}\right)^{n}\), which at
> \(n = 23\) is \(0.0612\) — the small number intuition was reaching for. Reaching one half
> requires \(n = 253\) (at \(n = 252\) the value is \(0.499105\), at \(n = 253\) it is
> \(0.500477\)). **The two questions differ by a factor of roughly 11 at \(n = 23\)**, and the
> entire difference is *which set of comparisons the event is about*. Whenever a question concerns
> a coincidence *somewhere* in a group, count the pairs.

Site 2 — line 379, `fc-probability-l01-check` question 5 `explain` (verbatim):

> "… The intuition that repairs it counts pairs: \\(\\binom{23}{2}=253\\) comparisons, each
> matching with probability about \\(1/365\\), giving the approximation \\(1-e^{-253/365} =
> 0.500\\). Matching YOUR birthday specifically involves only 23 comparisons and has probability
> \\(1-(364/365)^{23} = 0.061\\) — **about eleven times smaller**; reaching one half there needs
> 253 people. …"

Both sites are present and unmodified; the finding's line numbers are accurate.

### My independent computation

```
shared birthday, n=23   1 - prod_{k=0}^{22}(1-k/365) = 0.5072972343239857
your birthday,   n=23   1 - (364/365)^23             = 0.06115058190745448
ratio of probabilities  0.5072972.../0.0611505...    = 8.2958692869306
ratio of comparisons    C(23,2)/23 = 253/23          = 11.0   (exact)
```

Supporting numbers on the same page, all verified correct and untouched by any fix:
`1-(364/365)^252 = 0.4991048385` ✓ (page: 0.499105), `1-(364/365)^253 = 0.5004771540` ✓
(page: 0.500477), `1-e^{-253/365} = 0.5000018` ✓ (page: 0.500), `P(shared,23) = 0.507297` ✓.

### Verdict and reasoning

The number 11 is the ratio of *comparison counts* (253 pairs against 23 comparisons — exactly 11),
not the ratio of the two probabilities, which is 8.30. I considered seriously the defence that the
author meant the comparison ratio, since 253/23 is exactly 11 and both sentences do mention
comparisons. Two pieces of evidence defeat that defence:

1. **The author's own idiom, established elsewhere in the same file.** Line 332, the months
   variant: "The birthday version gives \(0.0405\) — roughly 19 times smaller." I recomputed:
   P(shared month, n=6, 12 categories) = 0.7771990740740741, P(shared birthday, n=6) =
   0.0404624836, ratio = **19.2079**. So "N times smaller" in this file means *ratio of
   probabilities*, and the author computes it correctly there. Line 379's "about eleven times
   smaller" sits in exactly the same construction, attached to the probability 0.061.
2. **Step 8's own sentence structure.** "The two questions differ by a factor of roughly 11 …,
   *and the entire difference is which set of comparisons the event is about*." The second clause
   explains the factor by appealing to the comparison sets; if the factor itself were the
   comparison-count ratio the sentence would be circular. The referent is the answers to the two
   questions, i.e. the probabilities.

Also, "roughly"/"about" would be strange hedges in front of a ratio (253/23) that is exactly 11.

Both sites therefore assert a probability ratio of ~11 where the true value is 8.30. Genuine
defect, reproduced independently. Severity medium is right: it is a stated numeric relationship a
learner can and will check.

### Exact minimal edit (two single-token changes, no other number on the page moves)

Site 1, line 219:

- old: `The two questions differ by a factor of roughly 11 at \(n = 23\)`
- new: `The two questions differ by a factor of roughly 8 at \(n = 23\)`

Site 2, line 379:

- old: `\\(1-(364/365)^{23} = 0.061\\) \u2014 about eleven times smaller`
  (literal file bytes: `\\(1-(364/365)^{23} = 0.061\\) — about eleven times smaller`, with a real
  em dash in the source)
- new: `\\(1-(364/365)^{23} = 0.061\\) — about eight times smaller`

Match string for the replace, unique in the file: `about eleven times smaller` →
`about eight times smaller`. Do not touch the answer index (`"answer": 0`), the pattern array, or
any surrounding number.

---

## A6-PROB-002 — Var(3X−2Y) explanation misdiagnoses the value 96

- **Severity:** low
- **Classification:** confirmed-defect
- **File:** `content/foundation-companion/probability/lesson-05-expectation-variance-proofs.html`

### What is actually on disk now

Line 396–400, `fc-probability-l05-check` question 2 (verbatim):

```
{ "type": "numeric",
  "q": "\\(\\operatorname{Var}(X)=4\\), \\(\\operatorname{Var}(Y)=9\\) and \\(\\operatorname{Cov}(X,Y)=2\\). Compute \\(\\operatorname{Var}(3X-2Y)\\).",
  "answer": 48, "tolerance": 0.01,
  "pattern": "sign-error",
  "explain": "Use \\(\\operatorname{Var}(aX+bY)=a^{2}\\operatorname{Var}(X)+b^{2}\\operatorname{Var}(Y)+2ab\\operatorname{Cov}(X,Y)\\) with \\(a=3\\), \\(b=-2\\): \\(9(4)+4(9)+2(3)(-2)(2)=36+36-24=48\\). Two frequent slips: squaring only one coefficient, and taking \\(2ab=+12\\) — the product \\(ab=-6\\) is negative, so the positive covariance REDUCES the variance of a long–short combination. Answering 96 forgets the covariance term entirely." },
```

### My independent computation

From the premises Var(X)=4, Var(Y)=9, Cov(X,Y)=2, a=3, b=−2:

```
correct                a²VX + b²VY + 2ab·C = 9(4) + 4(9) + 2(3)(-2)(2) = 36 + 36 - 24 = 48
covariance omitted     a²VX + b²VY         = 36 + 36                   = 72
sign slip (2ab = +12)  a²VX + b²VY + 2·12  = 36 + 36 + 24              = 96
```

So the stated answer 48 is correct (index/tolerance/pattern all fine), the value produced by
*dropping* the covariance term is **72**, and 96 is produced by exactly the `2ab = +12` sign slip
that the preceding sentence already names.

### Verdict and reasoning

Confirmed. The final sentence is internally inconsistent with the sentence immediately before it:
the same error (`2ab = +12`) is first named as a sign slip and then, three words later, relabelled
as "forgetting the covariance term". A learner who answers 96 is handed the wrong diagnosis, and a
learner who answers 72 — the actual omit-the-covariance answer — gets no feedback at all. Low
severity because the graded answer and tolerance are unaffected; only the explanation misleads.

### Exact minimal edit

Smallest possible change (one number):

- old: `Answering 96 forgets the covariance term entirely.`
- new: `Answering 72 forgets the covariance term entirely.`

This is sufficient and correct: the 96 case is already diagnosed by the preceding clause
("taking \(2ab=+12\)"). If the fixer prefers to keep 96 explicitly labelled, the slightly longer
one-sentence replacement `Answering 72 forgets the covariance term entirely; answering 96 is the
sign slip above.` is equally correct — but it changes more text than necessary. Do not touch
`"answer": 48`, `"tolerance": 0.01` or `"pattern": "sign-error"`.

---

## A6-PROB-003 — "within 0.13 standard errors" in the coverage simulation

- **Severity:** low
- **Classification:** confirmed-defect
- **File:** `content/foundation-companion/statistical-inference/lesson-04-confidence-intervals.html`

### What is actually on disk now

Line 245, "Reading the result" (verbatim):

> *Reading the result.* The \(t\) interval covers 94.81% of the time against a nominal 95% —
> agreement to within the simulation's own noise, whose standard error is
> \(\sqrt{0.95 \times 0.05/20000} = 0.00154\), **so 94.81% is within 0.13 standard errors of
> target**. The naive \(z\) interval, built from the same samples with the same estimated \(s\),
> covers only 91.51%: the missing 3.5 percentage points are the price of pretending an estimated
> standard deviation is a known one. The average \(t\)-width of 2.4995 also matches theory:
> \(\mathbb{E}[s] = c_4\sigma\) with \(c_4 = \sqrt{2/9}\,\Gamma(5)/\Gamma(4.5) = 0.97266\) for
> \(n=10\), giving an expected width of
> \(2 \times 2.262157 \times 1.8 \times 0.97266/\sqrt{10} = 2.5049\).

### My independent computation

I extracted the first `<textarea>` on the page verbatim, unescaped the HTML entities, and ran it
(seed `random.Random(20260803)`, 20000 trials). Output, byte-identical to the page's stated
expected output:

```
t-interval coverage : 0.94805
z-interval coverage : 0.9151
mean t-width        : 2.4995
```

Then, from the page's own premises:

```
se        = sqrt(0.95*0.05/20000) = 0.0015411035007422442   -> page's 0.00154 is correct
gap       = 0.95 - 0.94805        = 0.00195
gap/se                            = 1.2653270848199525
gap/se using observed p in the SE = 1.2426282193731943
c4        = sqrt(2/9)*G(5)/G(4.5) = 0.9726592741215879      -> page's 0.97266 correct
width     = 2*2.262157*1.8*0.97266/sqrt(10) = 2.5048763931  -> page's 2.5049 correct
95 - 91.51 = 3.49                                            -> page's "3.5 points" correct
```

### Verdict and reasoning

Everything on this line is right except the one clause. The observed 94.81% is **1.27 standard
errors** below nominal, not 0.13 — the stated figure is out by a factor of ten (0.00195/0.0154
would give 0.1266, which looks like a misplaced decimal in the divisor). The surrounding
conclusion is unharmed: 1.27 SE is entirely ordinary sampling noise, so "agreement to within the
simulation's own noise" remains true. Low severity, but it is a checkable number sitting next to a
correct SE, so a careful learner will trip over it.

### Exact minimal edit (one token)

- old: `so 94.81% is within 0.13 standard errors of target`
- new: `so 94.81% is within 1.3 standard errors of target`

1.2653 < 1.3, so "within 1.3 standard errors" is literally true. (The finding's "about 1.3
standard errors" is equally fine; the token swap above changes less.) Nothing else on the page
moves.

---

## A6-PROB-004 — Φ(−0.95996) given as 0.17008 in the power checkpoint

- **Severity:** low
- **Classification:** confirmed-defect
- **File:** `content/foundation-companion/statistical-inference/lesson-05-hypothesis-testing-power.html`

### What is actually on disk now

Line 166, final paragraph of the "Stop and practise" `<details>` answer (verbatim):

> *Power.* \(0.85084\) to 5 d.p. So a strategy truly earning 1.5 points a month would be detected
> about 85% of the time by this 64-month test; it would be missed about 15% of the time. Compare
> the same calculation at \(\mu = 0.5\): **\(\Phi(1.0 - 1.95996) = \Phi(-0.95996) = 0.17008\)** —
> a genuinely profitable strategy earning 6 points a year would be missed five times in six.

The checkpoint states the formula three lines above as
\(\pi(\mu) = \Phi(\delta/\mathrm{se} - z_{1-\alpha/2}) + \Phi(-\delta/\mathrm{se} -
z_{1-\alpha/2})\), and for \(\mu = 1.5\) it correctly shows both terms separately ("Main term",
"Wrong-tail term").

### My independent computation

Using Φ(x) = ½·erfc(−x/√2) (no scipy dependency):

```
Phi(-0.95996)                 = 0.16853767343374443
Phi(-2.95996)                 = 0.001538394939530203
sum (= two-sided power)       = 0.17007606837327463   -> rounds to 0.17008 and to table's 0.1701
1 - 0.170076                  = 0.829924               -> "missed five times in six" (0.8333) ok
Phi(1.04004)                  = 0.8508393413559374     -> page's 0.85084 correct
Phi(-4.95996)                 = 3.5253848e-07          -> page's 0.00000035 correct
power table check, mu=0.25    = 0.0790981...           -> table 0.0791 correct
power table check, mu=1.00    = 0.5160068...           -> table 0.5160 correct
```

### Verdict and reasoning

Confirmed, and the finding's diagnosis is precisely right. The **final number 0.17008 is correct**
as the power at μ = 0.5 (it matches the page's own power table row `0.50 → 0.1701`, which I
verified), and the downstream sentence "missed five times in six" (1 − 0.17008 = 0.8299) is also
fine. What is wrong is the *equation*: as written the page asserts Φ(−0.95996) = 0.17008, whereas
Φ(−0.95996) = 0.16854. The 0.00154 difference is the wrong-tail term Φ(−1.0 − 1.95996) =
Φ(−2.95996), which the checkpoint's own formula includes and which the page writes out explicitly
for the μ = 1.5 case. A reader who looks up Φ(−0.96) ≈ 0.1685 in a table cannot reproduce the line.

So the fix must *add the missing term*, not change 0.17008 — changing the value to 0.16854 would
break agreement with the power table and with "the same calculation".

### Exact minimal edit

- old: `\(\Phi(1.0 - 1.95996) = \Phi(-0.95996) = 0.17008\)`
- new: `\(\Phi(1.0 - 1.95996) + \Phi(-1.0 - 1.95996) = \Phi(-0.95996) + \Phi(-2.95996) = 0.16854 + 0.00154 = 0.17008\)`

Unique in the file. No id, URL, table entry or downstream sentence changes; "missed five times in
six" stays correct because the final value 0.17008 is unchanged.

---

## Aggregate note

All four findings reproduce. Three are single-token numeric corrections; A6-PROB-004 requires
inserting the omitted second term rather than altering the final value. None is caused by a tool
under `tools/` or `js/` — the KaTeX/quiz machinery renders these strings faithfully; the arithmetic
in the authored text is what is wrong. No file was modified by this audit.
