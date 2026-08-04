# A6 reproduction audit — scope: machine-learning

Independent reproduction of the 8 A6 verification findings `A6-MACHIN-001` … `A6-MACHIN-008`.
Read-only audit. No content, data, js or tool file was modified.

Method for every finding: (1) locate the passage by **content** (grep), not by line number; (2) quote the
text as it stands on disk today; (3) recompute every number from the question's own premises with
`python3`, never reusing the verifier's arithmetic; (4) classify.

FIX-01 (raw `<` → `&lt;` inside KaTeX) is irrelevant to all eight of these findings — none of them
concerns a `<` character. The `<=` occurrences in the lesson-04 code blocks are already `&lt;=` on disk.

Repo scan for duplicated copies of every quoted string returned exactly one file per string
(no `modules/` build output mirrors this content), so each fix below is single-site unless stated.

---

## Summary table

| id | severity | classification | one-line verdict |
|----|----------|----------------|------------------|
| A6-MACHIN-001 | medium | confirmed-defect | The (300,100)/(100,300) split *does* halve misclassification (0.5 → 0.25); the node arithmetic is also internally impossible. Two sites. |
| A6-MACHIN-002 | medium | confirmed-defect | SSE(F₁) at ν=1 is 2.5; 14.5 arises from nothing. |
| A6-MACHIN-003 | medium | confirmed-defect | Optimism is 2pσ²/n, not pσ²/n — contradicts the platform's own lesson 1. Four sites. |
| A6-MACHIN-004 | low | confirmed-defect | PPV at 0.5% prevalence is 0.0829, not 0.087. |
| A6-MACHIN-005 | low | confirmed-defect | 6.7671/0.3641 = 18.586, so "more than nineteen times" is false. |
| A6-MACHIN-006 | low | confirmed-defect | Mark scheme Q3 carries 9 one-mark tags against a stated 8; part (d) has 3 tags for `[2]`. |
| A6-MACHIN-007 | low | confirmed-defect | 0.875·log₂(1/0.875) = 0.168564, not 0.168709; the printed addends do not sum to the printed total. |
| A6-MACHIN-008 | low | confirmed-defect | Table column is (far−near)/near, so far/near = 452.18, not 451. |

All eight reproduce. None was already fixed, none is a tooling defect, none is a false positive.
Two supplementary observations that are **outside** the eight findings are recorded at the end.

---

## A6-MACHIN-001 — "Why misclassification is not used to grow"

- **Severity:** medium
- **Classification:** confirmed-defect
- **Files:** `content/year-2/machine-learning/lesson-04-trees-forests-boosting.html` (two sites)

### What is on disk now

Site 1 — body paragraph (currently line 118):

> **Why misclassification is not used to grow.** \(E\) is piecewise linear in \(\hat p\), not strictly
> concave, so a split that changes the composition of a node without changing which class is in the
> majority in either child scores a decrease of exactly zero. Consider a node of 400 observations, 200 in
> each class, and a split producing children of \((300,100)\) and \((100,300)\). Misclassification: the
> parent errs on \(200/400=0.5\); each child errs on \(100/400\) of the whole, total \(0.5\) — no
> improvement recorded, yet the split is plainly informative. Gini: the parent is \(2(0.5)(0.5)=0.5\),
> each child is \(2(0.75)(0.25)=0.375\), weighted \(0.375\), a decrease of \(0.125\).

Site 2 — quiz `y2-machine-learning-l04-check`, question index 1 (the MC "Why are decision trees grown
with the Gini index or entropy…"), field `explain` (currently line ~921):

> "Take a node of 400 with 200 in each class, split into children of (300,100) and (100,300).
> Misclassification: parent 0.5, children contribute \\(100/400+100/400=0.5\\) — no recorded
> improvement, although the split is plainly informative. Gini: parent \\(2(0.5)(0.5)=0.5\\), each child
> \\(2(0.75)(0.25)=0.375\\), weighted 0.375, a decrease of 0.125. …"

### My own computation

Two independent failures.

**(a) The node sizes are impossible as written.** The stated parent holds 400 observations. Under the
class-count reading (the ESL convention, which the Gini line then uses: each child has \(\hat p=0.75\),
i.e. 300 of 400), each child holds 400 observations, so the children hold 800 between them — twice the
parent. Under this file's *other* notation for children — question 1 writes "children of
\((6,\,0\text{ defaults})\) and \((10,\,6)\)", i.e. (size, positives) — the pair (300,100), (100,300)
would need a child of size 100 containing 300 defaults. Neither reading is consistent.

**(b) With the sizes repaired, the misclassification rate falls by 0.25.** Taking the intended ESL
example (parent (400,400) = 800 observations):

```
parent misclassification 400/800            = 0.5
weighted child misclassification (100+100)/800 = 0.25
gini parent 2(0.5)(0.5)                     = 0.5
gini each child 2(0.75)(0.25)               = 0.375   weighted 0.375   decrease 0.125
```

So misclassification records a decrease of **0.25**, which is *larger* than Gini's 0.125 — the exact
opposite of the point the paragraph is making. The majority class flips in both children (300 vs 100 the
other way round), so this split is precisely the case the preceding, and correct, sentence excludes.

The arithmetic printed on disk ("each child errs on \(100/400\) of the whole, total \(0.5\)") reaches
0.5 only by dividing each child's 100 errors by 400 instead of by the 800 in the node — a double count.

The platform's own question bank already states the correct fact.
`data/parts/module-y2-machine-learning.qbank.js` line 250:

> "Consider a node with 400 positives and 400 negatives split into (300,100) and (100,300). The majority
> class changes in each child, so the misclassification rate does fall here …"

### Verdict

Confirmed defect. The example does not illustrate the (correct) claim it is attached to, its node
arithmetic is internally impossible, and it is contradicted by the platform's own qbank. The MC answer
index (2) and the strict-concavity claim are correct and must not be touched.

### Minimal fix

Replace the illustrative split with one whose majority class is unchanged in both children, keeping the
same two-clause structure, the same equal-sized children, and exact decimals. Verified numbers
(parent 800 = 600 class-1 + 200 class-0; children (350,50) and (250,150), 400 observations each):

```
parent misclassification 200/800                   = 0.25
weighted child misclassification (50+150)/800      = 0.25      <- unchanged, gain exactly zero
gini parent   2(0.75)(0.25)                        = 0.375
gini child 1  2(0.875)(0.125)                      = 0.21875
gini child 2  2(0.625)(0.375)                      = 0.46875
weighted      0.5(0.21875)+0.5(0.46875)            = 0.34375
gini decrease 0.375 - 0.34375                      = 0.03125
```

**Edit 1** — `content/year-2/machine-learning/lesson-04-trees-forests-boosting.html`

old:
```
Consider a node of 400 observations, 200 in each class, and a split producing children of \((300,100)\) and \((100,300)\). Misclassification: the parent errs on \(200/400=0.5\); each child errs on \(100/400\) of the whole, total \(0.5\) — no improvement recorded, yet the split is plainly informative. Gini: the parent is \(2(0.5)(0.5)=0.5\), each child is \(2(0.75)(0.25)=0.375\), weighted \(0.375\), a decrease of \(0.125\).
```
new:
```
Consider a node of 800 observations, 600 in class 1 and 200 in class 0, and a split producing children of \((350,50)\) and \((250,150)\). Misclassification: the parent errs on \(200/800=0.25\); the children err on \(50\) and \(150\) of the 800, total \(0.25\) — no improvement recorded, yet the split is plainly informative. Gini: the parent is \(2(0.75)(0.25)=0.375\), the children are \(2(0.875)(0.125)=0.21875\) and \(2(0.625)(0.375)=0.46875\), weighted \(0.34375\), a decrease of \(0.03125\).
```

**Edit 2** — same file, quiz `explain` (note the doubled backslashes inside the JSON block)

old:
```
Take a node of 400 with 200 in each class, split into children of (300,100) and (100,300). Misclassification: parent 0.5, children contribute \\(100/400+100/400=0.5\\) — no recorded improvement, although the split is plainly informative. Gini: parent \\(2(0.5)(0.5)=0.5\\), each child \\(2(0.75)(0.25)=0.375\\), weighted 0.375, a decrease of 0.125.
```
new:
```
Take a node of 800 with 600 in class 1 and 200 in class 0, split into children of (350,50) and (250,150). Misclassification: parent 0.25, children contribute \\(50/800+150/800=0.25\\) — no recorded improvement, although the split is plainly informative. Gini: parent \\(2(0.75)(0.25)=0.375\\), children \\(2(0.875)(0.125)=0.21875\\) and \\(2(0.625)(0.375)=0.46875\\), weighted 0.34375, a decrease of 0.03125.
```

Both old strings occur exactly once in the repo (checked with `grep -rl` across `*.html`/`*.js`).

---

## A6-MACHIN-002 — practice question 5(d), SSE(F₁) at ν = 1

- **Severity:** medium
- **Classification:** confirmed-defect
- **File:** `content/year-2/machine-learning/lesson-04-trees-forests-boosting.html` (line ~824)

### What is on disk now

Question 5:

> Five observations: \(x=(1,2,3,4,5)\), \(y=(3,5,4,12,11)\). Run gradient boosting with squared-error
> loss, stumps and \(\nu=0.5\). … (d) Explain why the same computation with \(\nu=1\) would give
> \(\text{SSE}(F_1)=14.5\), and say which of the two you would prefer and why.

Solution 5(d) (line ~884):

> With \(\nu=1\) the update takes the fitted values to the block means themselves, \(7-3=4\) and
> \(7+4.5=11.5\), so \(\text{SSE}(F_1)=(3-4)^{2}+(5-4)^{2}+(4-4)^{2}+(12-11.5)^{2}+(11-11.5)^{2}=1+1+0+0.25+0.25=2.5\)

### My own computation

Full search over all four candidate stumps, from the question's premises only:

```
F0 = mean(y) = 7.0 ,  SSE(F0) = 70.0 ,  residuals r = (-4,-2,-3, 5, 4)

split      within-block SSE    SSE(F1) at nu=0.5    SSE(F1) at nu=1
x<=1.5           50.0               55.0                 50.0
x<=2.5           40.0               47.5                 40.0
x<=3.5            2.5               19.375                2.5   <- winner
x<=4.5           50.0               55.0                 50.0
```

At the winning split, ν=1 sends the fitted values to 4 and 11.5, giving
SSE(F₁) = 1 + 1 + 0 + 0.25 + 0.25 = **2.5**, identical to the winning within-block SSE from part (b),
exactly as the solution says. **14.5 is not produced by any candidate split at either ν**; the four
ν=1 values are 50, 40, 2.5, 50.

### Verdict

Confirmed defect. The question asks the student to justify a number that is not the answer, and its own
solution states the correct one. Single-character-class edit; the id, the ν=0.5 parts (a)–(c) and the
solution are all correct.

### Minimal fix

`"14.5"` occurs exactly once in the file.

old: `\(\text{SSE}(F_1)=14.5\)`
new: `\(\text{SSE}(F_1)=2.5\)`

---

## A6-MACHIN-003 — pσ²/n labelled as the training-error optimism

- **Severity:** medium
- **Classification:** confirmed-defect
- **File:** `data/parts/assessments-y2-machine-learning-extra.js` (four sites)

### What is on disk now

`ps-y2-machine-learning-timed-2`, `questionsHtml` Q1(c):

> (c) A least-squares model with \\(p\\) fitted parameters carries an expected in-sample optimism of
> \\(p\\sigma^{2}/n\\). Compute it for \\(p=8\\), \\(n=40\\), \\(\\sigma^{2}=0.25\\), and state in one
> sentence what the figure means operationally. *[2]*

`markScheme` Q1(c):

> (c) M1 \\(p\\sigma^{2}/n=8(0.25)/40=0.05\\); A1 training error understates test error by about 0.05 in
> these units purely because 8 parameters were fitted …

`solutionsHtml` Q1(c):

> **(c)** \\(p\\sigma^{2}/n=8\\times0.25/40=2/40=0.05\\). Operationally: even if the model is correctly
> specified, its training mean squared error is expected to sit about 0.05 below its test error …

Exam `y2-machine-learning-module-test`, numeric question 3:

> "LESSON 1. A correctly specified least-squares model fits \\(p=25\\) parameters to \\(n=250\\)
> observations with noise variance \\(\\sigma^{2}=4\\). Using the optimism \\(p\\sigma^{2}/n\\), compute
> how far training mean squared error is expected to sit below test error."
> `answer: 0.4`, explain: "\\(p\\sigma^{2}/n=25\\times4/250=100/250=0.4\\) …"

### My own computation

The optimism is defined as E[in-sample test error] − E[training error]. Computing both sides from the
standard least-squares results (which is what the item's cited lesson uses):

```
p=8,  n=40,  s2=0.25 :  E[train]=s2(n-p)/n=0.20   E[test]=s2(n+p)/n=0.30   gap = 0.10
                        p*s2/n = 0.05             2*p*s2/n = 0.10
p=25, n=250, s2=4.0  :  E[train]=3.6              E[test]=4.4              gap = 0.80
                        p*s2/n = 0.40             2*p*s2/n = 0.80
```

The platform's own lesson 1, which both items explicitly cite, states this without ambiguity.
`content/year-2/machine-learning/lesson-01-learning-problem-bias-variance.html`:

- formula-summary row, line 427: "Cost of parameters — \(\frac1n\sum_i\operatorname{Var}(\hat f(x_i))=p\sigma^{2}/n\)"
- formula-summary row, line 428: "Training-error optimism — \(E[\text{test}]-E[\text{train}]=2p\sigma^{2}/n\)"
- checkpoint answer (b), line 356: "The gap is … \(=2p\sigma^{2}/n\): **twice** the variance cost of the parameters."
- quiz explain, line 522: "… which is why the expected in-sample optimism of training error is \(2p\sigma^{2}/n=0.106167\)."

So pσ²/n is the average variance of the fitted values; the optimism is twice that. The assessment items
apply the wrong one and are out by a factor of 2.

### Verdict

Confirmed defect, factor-of-two, and a direct self-contradiction against the lesson the questions name.
Both remedies offered by the verifier work; the one below is preferred because it keeps the questions'
operational reading ("how far training error sits below test error"), which is the pedagogically useful
statement, and aligns them with the lesson's formula sheet.

### Minimal fix (4 edits, plus 1 consequential)

1. `questionsHtml` Q1(c)
   old: `carries an expected in-sample optimism of \\(p\\sigma^{2}/n\\)`
   new: `carries an expected in-sample optimism of \\(2p\\sigma^{2}/n\\)`

2. `markScheme` Q1(c)
   old: `(c) M1 \\(p\\sigma^{2}/n=8(0.25)/40=0.05\\); A1 training error understates test error by about 0.05 in these units`
   new: `(c) M1 \\(2p\\sigma^{2}/n=2(8)(0.25)/40=0.10\\); A1 training error understates test error by about 0.10 in these units`

3. `solutionsHtml` Q1(c)
   old: `\\(p\\sigma^{2}/n=8\\times0.25/40=2/40=0.05\\). Operationally: even if the model is correctly specified, its training mean squared error is expected to sit about 0.05 below its test error`
   new: `\\(2p\\sigma^{2}/n=2\\times8\\times0.25/40=4/40=0.10\\). Operationally: even if the model is correctly specified, its training mean squared error is expected to sit about 0.10 below its test error`

4. Exam question 3 — question text, `answer`, and the explain's arithmetic
   old: `Using the optimism \\(p\\sigma^{2}/n\\), compute how far training mean squared error is expected to sit below test error.",\n        answer: 0.4,`
   new: `Using the optimism \\(2p\\sigma^{2}/n\\), compute how far training mean squared error is expected to sit below test error.",\n        answer: 0.8,`

   old: `\\(p\\sigma^{2}/n=25\\times4/250=100/250=0.4\\). The reading is that fitting 25 parameters buys an expected 0.4 of apparent accuracy`
   new: `\\(2p\\sigma^{2}/n=2\\times25\\times4/250=200/250=0.8\\). The reading is that fitting 25 parameters buys an expected 0.8 of apparent accuracy`

5. Consequential, in the same explain: the distractor value must follow the new formula.
   `σ²/(pn) = 4/6250 = 0.00064` becomes `2σ²/(pn) = 8/6250 = 0.00128` (my computation).
   old: `Dividing \\(\\sigma^{2}\\) by \\(p\\) rather than multiplying gives 0.00064`
   new: `Dividing \\(\\sigma^{2}\\) by \\(p\\) rather than multiplying gives 0.00128`

The `[2]` mark tag on Q1(c), the mark totals, ids and tolerances are unaffected.

---

## A6-MACHIN-004 — precision at 0.5% prevalence

- **Severity:** low
- **Classification:** confirmed-defect
- **File:** `content/year-2/machine-learning/lesson-03-classification-metrics.html` (line ~296)

### What is on disk now

> **Precision depends on prevalence; recall and specificity do not.** … A screening rule with 90%
> sensitivity and 95% specificity has a precision of 0.5 at a 5% prevalence but 0.087 at a 0.5%
> prevalence.

### My own computation

PPV = sens·prev / (sens·prev + (1−spec)(1−prev)):

```
sens 0.90, spec 0.95, prev 0.050 -> 0.045/0.0925   = 0.4864865
sens 0.90, spec 0.95, prev 0.005 -> 0.0045/0.05425 = 0.0829493   (rounds to 0.083)
sens 0.95, spec 0.95, prev 0.005 -> 0.00475/0.0545 = 0.0871560   (this is where 0.087 comes from)
```

0.087 is the answer for a 95%-sensitive rule, not the 90%-sensitive rule the sentence specifies. The
error is 5% relative, well outside any rounding of 0.0829 quoted to three decimals.

### Verdict

Confirmed defect. The first figure, 0.5 for 0.4865, is a loose but defensible one-significant-figure
rounding and is left alone under the minimal-change rule (tightening it to 0.49 would be an
optional-improvement, not a fix).

### Minimal fix

`"0.087"` occurs exactly once in the file.

old: `but 0.087 at a 0.5% prevalence`
new: `but 0.083 at a 0.5% prevalence`

---

## A6-MACHIN-005 — "more than nineteen times better"

- **Severity:** low
- **Classification:** confirmed-defect
- **File:** `content/year-2/machine-learning/lesson-01-learning-problem-bias-variance.html` (line ~308)

### What is on disk now

> **The test column is U-shaped**: 0.7958, 0.5910, 0.6123, then a minimum of **0.3641 at degree 3**, then
> a slow rise through 0.3710, 0.3726, 0.3750, 0.3999, and finally a collapse to 0.8179, 1.5034 and 6.7671
> at degrees 10, 11 and 12. The best model is more than nineteen times better than the most flexible one.

The two figures are confirmed against the lesson's own expected-output table: degree 3 test RMSE 0.3641
(line 295), degree 12 test RMSE 6.7671 (line 304).

### My own computation

```
6.7671 / 0.3641 = 18.585828
19 x 0.3641 = 6.9179   (a 19x claim needs test RMSE >= 6.918, and 6.7671 < 6.918)
ratio in MSE units = 18.5858^2 = 345.43   (so the claim is not rescued by reading MSE)
```

### Verdict

Confirmed defect: 18.586 is not "more than nineteen". Low severity, one-word fix.

The related sentence in the introduction (line 38, "a test error nineteen times worse than the best")
lacks the "more than" and is a defensible rounding of 18.59; I agree with the verifier that it needs no
change, and leaving it alone is the minimal action.

### Minimal fix

`"more than nineteen times"` occurs exactly once in the file.

old: `The best model is more than nineteen times better than the most flexible one.`
new: `The best model is more than eighteen times better than the most flexible one.`

---

## A6-MACHIN-006 — mark tags in `ps-y2-machine-learning-timed-2` question 3

- **Severity:** low
- **Classification:** confirmed-defect
- **File:** `data/parts/assessments-y2-machine-learning-extra.js`

### What is on disk now

`questionsHtml` Q3 ("A logistic scorecard, ranked and priced (8 marks)") tags each of parts (a)–(d)
with `<em>[2]</em>`, total 8.

`markScheme` Q3, headed `<strong>(8)</strong>`:

> (a) M1 …; A1 …. (b) M1 …; A1 …. (c) M1 …; A1 …. (d) M1 \\(p^{\\star}=C_{FP}/(C_{FP}+C_{FN})=500/5000=0.1\\);
> M1 at \\(t=0.5\\): TP 3, FP 2, FN 1, cost \\(4500+1000=\\pounds5{,}500\\); at \\(t=0.4\\): TP 4, FP 2,
> FN 0, cost \\(\\pounds1{,}000\\); A1 applying \\(p^{\\star}=0.1\\) flags all eight accounts …

### My own computation

Counting one-mark tags (`M1`/`A1`/`B1`, the standard one-mark-each convention this file uses throughout)
per mark-scheme list item, and comparing with the `[n]` tags printed in `questionsHtml`:

```
             questionsHtml parts   sum   markScheme tags   sum
Q1           [2,3,2,1]              8    M1 A1|M1 M1 A1|M1 A1|B1     8
Q2           [2,2,2,2]              8    2|2|2|2                     8
Q3           [2,2,2,2]              8    2|2|2|3                     9   <-- mismatch
Q4           [2,3,2,1]              8    2|3|2|1                     8
Q5           [3,2,1,2]              8    3|2|1|2                     8
paper marks field: 40  = 5 x 8      (consistent)
```

Q3(d) carries M1 + M1 + A1 = 3 marks against a printed `[2]`. Every other question in the paper balances
part-by-part, which confirms the one-tag-one-mark convention and isolates this as the single outlier.
The paper's total is unaffected, so this is an internal inconsistency in the mark scheme only.

I also re-derived the substance of Q3 while I was in it, and it is all correct — so the defect is purely
the tag count, and nothing numeric should be touched:

```
(a) z = -2.0 + 0.8(2) - 0.5(1) = -0.9 ;  p = 1/(1+e^0.9) = 0.289050          matches
(b) e^0.8 = 2.225541 , e^-0.5 = 0.606531                                     matches
(c) positives 0.92,0.74,0.66,0.43 beat 4,3,3,2 of the negatives -> 12/16 = 0.75   matches
(d) p* = 500/5000 = 0.1 ; t=0.5 -> FN 1, FP 2 -> 4500 + 1000 = 5500
    t=0.4 -> FN 0, FP 2 -> 1000 ; t=0.1 -> FP 4 -> 2000                      matches
```

### Verdict

Confirmed defect (low). It is a genuine internal inconsistency — the mark scheme pays 9 for an 8-mark
question — not a matter of taste. The alternative repair (re-tagging (d) as `[3]`) is *not* available
without breaking the question's stated 8 and the paper's 40, so the merge is the only minimal route.

### Minimal fix

Delete the second `M1 ` in part (d), so the first M1 covers the threshold and the two realised costs and
the A1 covers the explanation.

old: `=500/5000=0.1\\); M1 at \\(t=0.5\\)`
new: `=500/5000=0.1\\); at \\(t=0.5\\)`

(That substring occurs once in the file.)

---

## A6-MACHIN-007 — Solution 1(b), split B left-child entropy

- **Severity:** low
- **Classification:** confirmed-defect
- **File:** `content/year-2/machine-learning/lesson-04-trees-forests-boosting.html` (line ~833)

### What is on disk now

> **Split B.** Left \(\hat p=1/8=0.125\): \(G_L=1-0.015625-0.765625=0.218750\),
> \(H_L=-0.125\log_2 0.125-0.875\log_2 0.875=0.375000+0.168709=0.543564\).

### My own computation

```
-0.125 * log2(0.125) = 0.3750000000
-0.875 * log2(0.875) = 0.1685644432   -> 0.168564 to 6 dp
sum                  = 0.5435644432   -> 0.543564  (the printed total is right)
0.375 + 0.168709     = 0.543709       != the printed total 0.543564
```

The printed total 0.543564 is also independently corroborated inside the same lesson by its lab output
(line 441: "RIGHT CHILD (years > 3.5): n=8, defaults=1, Gini=0.218750, entropy=0.543564") and by the
downstream weighted entropy 0.5(0.543564)+0.5(0.954434)=0.748999 and information gain 0.205435, both of
which I re-derived and both of which are correct.

So the single wrong element is the middle addend.

### Verdict

Confirmed defect: a transposed digit pair in one addend; total and all downstream figures are correct.

### Minimal fix

`"0.168709"` occurs exactly once in the file.

old: `=0.375000+0.168709=0.543564`
new: `=0.375000+0.168564=0.543564`

---

## A6-MACHIN-008 — "451 times as far"

- **Severity:** low
- **Classification:** confirmed-defect
- **File:** `content/year-2/machine-learning/lesson-01-learning-problem-bias-variance.html` (line ~347)

### What is on disk now

The code block above the table computes the last column as
`(d.max()-d.min())/d.min()` under the header `(far - near)/near`, and the expected-output block reads:

```
   p   nearest distance   farthest distance   (far - near)/near
   1             0.0011              0.4998           451.1786
   ...
 100             2.4404              3.2872             0.3470
```

The sentence following it:

> In one dimension the farthest of the 500 points is 451 times as far as the nearest; in one hundred
> dimensions it is 1.35 times as far.

### My own computation

I re-ran the lesson's own block verbatim with its stated seed (`np.random.default_rng(3)`, 500 points,
p in (1,2,5,10,20,50,100), query at the cube centre), and added the far/near ratio column:

```
   p   nearest   farthest   (far-near)/near   far/near
   1    0.0011     0.4998          451.1786    452.1786
   2    0.0112     0.6838           60.2263     61.2263
   5    0.2702     0.9403            2.4806      3.4806
  10    0.4617     1.2673            1.7446      2.7446
  20    0.9544     1.6082            0.6850      1.6850
  50    1.6468     2.4189            0.4688      1.4688
 100    2.4404     3.2872            0.3470      1.3470
```

The table on disk reproduces exactly, so the table is right. "X times as far as" means far = X × near, so
X = 452.1786 at p = 1 and 1.3470 at p = 100. The sentence reads the column directly at p = 1 (451) but
adds the 1 at p = 100 (1.35) — the two halves of the same sentence use different conventions, and the
first is the wrong one.

### Verdict

Confirmed defect (low). The p = 100 half is correct and must not be changed.

### Minimal fix

`"451 times as far"` occurs exactly once in the file.

old: `the farthest of the 500 points is 451 times as far as the nearest`
new: `the farthest of the 500 points is 452 times as far as the nearest`

---

## Supplementary observations (outside the eight findings — recorded, not classified)

These surfaced while reproducing the findings above. Neither is one of the eight items, and neither is
proposed for fixing here.

1. **`data/parts/module-y2-machine-learning.qbank.js`, line 250.** The explain that correctly contradicts
   the lesson-04 paragraph (see A6-MACHIN-001) contains a loose claim of its own: "for a split into
   (400,200) and (0,200) the misclassification rate can be unchanged while Gini falls markedly". From a
   parent of (400,400) = 800 that split gives 200 errors out of 800 = 0.25 against the parent's 0.5, so
   the rate *falls*, by the same 0.25 as the (300,100)/(100,300) split. The pedagogically correct
   statement about that ESL pair is that misclassification **cannot rank the two splits** (both score
   0.25) while Gini can (0.375 against 0.333333) — which is exactly the argument the lesson's own
   Solution 1(d) makes correctly. Whoever fixes A6-MACHIN-001 may wish to look at this line too.

2. **`content/year-2/machine-learning/lesson-03-classification-metrics.html`, line 296.** The two
   precisions in the same sentence are quoted to inconsistent precision (0.5 at one significant figure
   for 0.4865, versus three decimals for the second). Not wrong; optional-improvement only.
