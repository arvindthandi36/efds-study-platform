# A6 reproduction audit — scope: foundations-maths

Auditor: independent reproduction pass (read-only over content/data/js/tools).
Date: 2026-08-04.
Findings audited: 1 (A6-FOUN-001).

All arithmetic below was recomputed from the question's own stated premises with
`python3`; none of the verifier's numbers were taken on trust.

---

## A6-FOUN-001 — "four hundredths of a penny" / "roughly a hundred times larger"

- **Severity:** low (prose/units, no effect on any answer key or computation)
- **File:** `content/year-1/mathematical-foundations/lesson-03-sequences-series-taylor.html`
- **Classification:** **confirmed-defect**
- **Confidence:** high

### 1. What is actually on disk now

Located by content (`grep -n "four hundredths of a penny"`), not by line number.
Current line 411, section *"Duration and convexity are the first two Taylor terms"*,
the paragraph immediately after the `expected-output` block:

> `<p>Read the error columns as a demonstration of the \((x-a)^{n+1}\) factor in the
> remainder. At a 1 basis point shock the first-order error is \(0.000037\) — four
> hundredths of a penny on a hundred pounds — and at 100 basis points it is \(0.36\),
> roughly a hundred times larger for a hundred-fold larger shock squared, exactly as a
> quadratic remainder predicts. Adding the convexity term reduces the 100 bp error from
> \(+0.36\) to \(-0.013\), a factor of 27, and the residual is now cubic in \(\Delta y\).
> The practical rule that duration alone suffices for small parallel shifts and that
> convexity must be carried for large ones is therefore not a market convention: it is
> the Lagrange remainder, read off a table.</p>`

The defect is **not** fixed on disk. It is unrelated to FIX-01 (the one raw `<` in this
section, inside the code block at line 385, is already `t &lt; 10`).

The premises the sentence rests on, also on disk (lines 377–410): ten-year annual-coupon
bond, 5% coupon, priced at par at a 5% yield, `face=100.0`; printed table:

```
 yield shift   actual price   first-order    error      second-order   error
      1 bp      99.922820    99.922783  +0.000037    99.922820  -0.000000
     10 bp      99.231563    99.227827  +0.003736    99.231576  -0.000014
    100 bp      92.639913    92.278265  +0.361648    92.653253  -0.013341
```

### 2. Independent computation

Recomputed from the page's stated premises (not from the verifier's snippet):

```
P0 = 100.0000000000   Macaulay = 8.107822   modified = 7.721735   convexity = 74.997682
     1 bp  actual=99.922820  first=99.922783  err1=+0.000037485  second=99.922820  err2=-0.000000014
    10 bp  actual=99.231563  first=99.227827  err1=+0.003736180  second=99.231576  err2=-0.000013704
   100 bp  actual=92.639913  first=92.278265  err1=+0.361647878  second=92.653253  err2=-0.013340530
```

Every printed figure in the page's table reproduces exactly. **The page's numbers are
correct; only the two descriptive claims attached to them are wrong.**

**(a) Unit conversion.** The price is quoted per £100 nominal (`face=100.0`, and the
sentence itself says "on a hundred pounds"), so one price unit = £1.

- exact first-order error at 1 bp = `3.748509935519451e-05` price units = £0.0000375
- in pence: `0.000037485 × 100 = 0.0037485 pence` → **under four *thousandths* of a penny**
- "four hundredths of a penny" = 0.04 p = £0.0004 → **10.7× too large** (an order of magnitude)

**(b) Error ratio.** The sentence compares the 100 bp first-order error with the 1 bp one:

- exact: `0.361647878 / 0.000037485 = 9647.78`
- using the table's rounded figures: `0.361648 / 0.000037 = 9774.27`
- using the two figures literally printed in the sentence: `0.36 / 0.000037 = 9729.73`

All three are **≈ 10⁴**, i.e. roughly **ten thousand** times larger — exactly what a
quadratic remainder predicts for a hundred-fold larger shock (100² = 10 000). "Roughly a
hundred times larger" is wrong by two orders of magnitude, and it directly contradicts the
"shock squared" clause in the same breath — the sentence undercuts the very point it is
making.

For completeness I checked the only charitable alternative reading: 100 bp vs **10 bp** is
`0.361647878 / 0.003736180 = 96.80` ≈ a hundred. But the sentence's stated comparand is
unambiguously the 1 bp error `\(0.000037\)`, so this reading does not rescue it.

**Rest of the paragraph is sound** (checked, not assumed):
`0.361648 / 0.013341 = 27.108` and exact `0.361647878 / 0.013340530 = 27.109` — the
"a factor of 27" claim is correct. The par-bond annuity-factor remark in the next
paragraph is also correct: `(1 − 1.05⁻¹⁰)/0.05 = 7.721735`.

### 3. Cross-check: is the author's usage wrong elsewhere too?

`grep -rn "four hundredths of a penny" .` finds two further occurrences, both in
`content/year-3/derivatives-and-structured-products/lesson-03-black-scholes-implied-vol-surface.html`
(lines 194 and 698), describing an error of `+0.000417` on a price of £5.20.
There `0.000417 × 100 = 0.0417 pence`, so "about four hundredths of a penny" is **correct**.
Those two are out of scope and require no change; they confirm the conversion convention
(one price unit = £1) and show the foundations-maths instance is an isolated slip.

### 4. Verdict

**confirmed-defect.** Two independent numerical mis-statements in one sentence:
a 10× unit-conversion error and a 100× (two orders of magnitude) ratio error. The verifier's
reasoning holds; their exact ratio (9774.3) used the rounded table figure rather than the
unrounded error, so my figure differs slightly (9647.8) but the conclusion — ≈10⁴, not ≈10² —
is identical either way.

### 5. Exact minimal edit

One contiguous replacement inside the sentence; verified `count == 1` in the file. Nothing
else changes — no ids, no table, no code block, no surrounding sentences.

**old string**

```
— four hundredths of a penny on a hundred pounds — and at 100 basis points it is \(0.36\), roughly a hundred times larger
```

**new string**

```
— under four thousandths of a penny on a hundred pounds — and at 100 basis points it is \(0.36\), roughly ten thousand times larger
```

(The em dashes are U+2014, as on disk. After the edit the trailing clause
"for a hundred-fold larger shock squared, exactly as a quadratic remainder predicts"
becomes true and self-consistent: 100² = 10 000, measured 9 648.)

I did **not** adopt the verifier's fuller rewrite ("some ten thousand times larger for a
hundred-fold larger shock, exactly as the squared factor in a quadratic remainder
predicts"), because it rewords a clause that is already correct once the number is fixed.
