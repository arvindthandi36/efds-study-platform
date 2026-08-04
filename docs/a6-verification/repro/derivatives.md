# A6 verification — independent reproduction, scope `derivatives`

Auditor: independent reproduction pass. Read-only over all content/data/js/tools.
Every number below was recomputed from the question's own stated premises with `python3`;
none of the verifiers' arithmetic was copied.

Build note: `data/generated.js` and `data/assessments.js` both begin
`/* AUTO-GENERATED: concatenation of data/parts/... (tools/build.py). */`,
so every data-side edit below is specified against the **source** file in `data/parts/`.
The generated copies carry the same defect and will pick the fix up on the next build.
No lesson HTML is duplicated anywhere (`find . -name lesson-04-greeks-delta-hedging.html`
returns exactly one path), so content edits are single-site.

FIX-01 relevance: none of these nine findings concerns a raw `<` inside KaTeX, so FIX-01
neither fixes nor interacts with any of them. Nothing here is `already-fixed`.

Summary: **8 confirmed defects, 1 confirmed defect with a documented charitable reading
(009), 0 false positives.** Seven of the nine are exactly as the verifier described.
Two (004, 007) are real but the verifier's recommended fix is incomplete or has a
side-effect that must be understood before applying — details below.

---

## A6-DERIVA-001 — mark scheme states an intermediate that does not give its own answer

- **Severity:** medium
- **Classification:** confirmed-defect
- **File:** `data/parts/assessments-y3-derivatives-and-structured-products-extra.js`
  (problem set `id: "ps-y3-derivatives-and-structured-products-timed-2"`, question 8,
  part (d) — the finding calls it "Q5(d)"; the item is labelled `<strong>(8)</strong>` in
  the mark scheme and is the eighth `<li>` of `solutionsHtml`. The location is otherwise
  exactly as described.)

### What is on disk now

`markScheme`:

> `(d) B1 redemptions 100.00, 100.00, 117.00 and 134.00; deposit \\(100e^{0.15} = 116.183424\\) so the note matches it at \\(g = 15.027380/85 = 19.0393\\%\\); …`

`solutionsHtml`:

> `A five-year deposit turns 100 into \\(100e^{0.15} = 116.183424\\), so the note matches it when \\(0.85g\\times100 = 15.027380\\), that is \\(g = 19.0393\\%\\);`

Question premises (verified by reading the stem in the same file): five-year note, notional
100, participation applied to the first 40 points of gain, **five-year continuously
compounded rate 3.0%**, offered participation 85%.

### Independent computation

```
100*exp(0.03*5)          = 116.1834242728283
excess over par          =  16.183424272828304
16.183424/85             =   0.19039322352941174   -> 19.0393 %   (the stated answer)
15.027380/85             =   0.17679270588235296   -> 17.6793 %   (what the stated step gives)
100*exp(0.14) - 100      =  15.027379885722738     (four-year, r = 3.5%)
100 + 0.85*19.0393       = 116.183405              (note redemption at the stated g)
```

### Verdict

Confirmed. The note redeems `100 + 0.85·g·100`; matching the deposit requires
`0.85g·100 = 116.183424 − 100 = 16.183424`, and `16.183424/85 = 19.0393%`, which is the
answer both passages assert. The intermediate `15.027380` is the *four-year, r = 3.5%*
forgone-interest figure from lesson 5 (`content/year-3/derivatives-and-structured-products/lesson-05-spreads-exotics-structured-products.html`
lines 186/203/204/569, where it is correct in its own context) carried across into a
five-year, r = 3.0% question. A candidate following the mark scheme's own division gets
17.6793%, not the 19.0393% the same sentence awards the mark for. `15.027380` occurs
exactly twice in this file, once per passage.

### Minimal edit (two string replacements, each unique in the file)

```
OLD: \\(g = 15.027380/85 = 19.0393\\%\\)
NEW: \\(g = 16.183424/85 = 19.0393\\%\\)
```

```
OLD: \\(0.85g\\times100 = 15.027380\\)
NEW: \\(0.85g\\times100 = 16.183424\\)
```

The final answer 19.0393% is already right and must not be touched.

---

## A6-DERIVA-002 — factor-of-ten error in the distance below the no-arbitrage floor

- **Severity:** low
- **Classification:** confirmed-defect
- **File:** `content/year-3/derivatives-and-structured-products/lesson-03-black-scholes-implied-vol-surface.html`, lines 204 and 691

### What is on disk now

Line 204:

> `The no-arbitrage floor is \(S_0-Ke^{-rT}=152.40-105e^{-0.0315}=152.40-101.744050=50.655950\), so the quote is 0.005950 <em>below</em> the floor`

Line 691:

> `so the floor is \(152.40-101.744050=50.655950\). The quote 50.60 is below it by 0.005950`

### Independent computation

```
105*exp(-0.042*0.75)         = 101.74405042764266   -> 101.744050  (as printed)
152.40 - 101.74405042764266  =  50.65594957235734   ->  50.655950  (as printed)
50.65594957235734 - 50.60    =   0.05594957235734199
152.40 - 101.744050 - 50.60  =   0.05595000000000283  (using the printed rounded value)
```

### Verdict

Confirmed, both sites. The gap is `0.055950`, not `0.005950`; the printed floor and the
printed `101.744050` are both correct, so only the difference is wrong, and it is wrong by
exactly a factor of ten in two places. `0.005950` occurs exactly twice in the file, both on
the lines above; the other five mentions of the floor (lines 212, 470, 479, 602, 756, 759)
quote `50.655950` and are correct.

### Minimal edit (two replacements, each unique)

```
OLD: so the quote is 0.005950 <em>below</em> the floor
NEW: so the quote is 0.055950 <em>below</em> the floor
```

```
OLD: The quote 50.60 is below it by 0.005950
NEW: The quote 50.60 is below it by 0.055950
```

---

## A6-DERIVA-003 — rho stated as "under one per cent of the premium" when it is 3.1%

- **Severity:** low
- **Classification:** confirmed-defect
- **File:** `content/year-3/derivatives-and-structured-products/lesson-04-greeks-delta-hedging.html`, line 190

### What is on disk now

> `<tr><td>Rho</td><td>&minus;24.99 per basis point</td><td>Small — 100 basis points of rate rise costs about 2,499, under one per cent of the premium.</td></tr>`

Position (line 162): short **10,000** six-month calls; price (line 166) `c = 8.007997`;
per-option rho (line 176) `24.988808`, i.e. `0.002499` per basis point.

### Independent computation

```
Black-Scholes rho = K*T*exp(-r*T)*N(d2) = 24.988808086162912   (matches line 176)
position rho per bp = 10_000 * 24.988808086 * 1e-4 = 24.988808
100 bp of rate rise = 2498.8808                      (the "about 2,499" is right)
premium received    = 10_000 * 8.007997 = 80_079.97
2498.8808 / 80_079.97 = 0.031205  -> 3.12 %
```

### Verdict

Confirmed. 100 bp of rate move costs 3.12% of the premium received, not "under one per
cent". The only other candidate denominator on the page is the notional
(10,000 × 100 = 1,000,000), against which 2,499 *is* 0.25% — but the sentence says
"premium", and premium is unambiguous here (`8.007997` per option is stated three lines
above and again on lines 284, 363, 484). The qualitative claim "Small" survives: rho is
still the smallest of the five position Greeks (vega alone is 2,764 per *single* volatility
point). Only the "under one per cent" quantifier is false. Single occurrence in the repo.

### Minimal edit

```
OLD: under one per cent of the premium.
NEW: about 3% of the premium.
```

---

## A6-DERIVA-004 — the displayed theta decomposition does not reproduce its own division

- **Severity:** low
- **Classification:** confirmed-defect (verifier's numbers are right; note the rounding
  side-effect described below before applying)
- **File:** `content/year-3/derivatives-and-structured-products/lesson-04-greeks-delta-hedging.html`, lines 180 and 642

### What is on disk now

Line 180:

> `The theta arithmetic in full: the first term is \(-100\times0.390923\times0.25/(2\times0.707107)=-9.773074/1.414214=-6.910449\); the second is \(-0.04\times98.019867\times0.509872=-1.999262\); the sum is \(-8.909711\) per year.`

Line 642:

> `First term: \(-\dfrac{100\times0.390923\times0.25}{2\times0.707107}=-\dfrac{9.773074}{1.414214}=-6.910449\). Second term: \(N(-d_2)=1-0.509872=0.490128\), so \(+0.04\times98.019867\times0.490128=+1.921532\). Sum: \(\Theta_p=-6.910449+1.921532=-4.988917\) per year.`

`-6.910449` occurs **three** times (once on 180, twice on 642), `-1.999262` once,
`+1.921532` twice.

### Independent computation

Full precision, S=K=100, r=0.04, σ=0.25, T=0.5:

```
d1 = 0.20152543263816605, d2 = 0.02474873734152916
first term  -S φ(d1) σ /(2√T) = -6.910606818646557   -> -6.910607
call 2nd    -r K e^{-rT} N(d2) = -1.9991046468930331 -> -1.999105
sum                            = -8.90971146553959   -> -8.909711   (page's total, correct)
put 2nd     +r K e^{-rT} N(-d2)= +1.9216900463339877 -> +1.921690
put theta                      = -4.988916772312569  -> -4.988917   (page's total, correct)
```

And with the page's own rounded inputs:

```
9.773074/1.414214       = 6.9106047599585345   (not 6.910449)
0.04*98.019867*0.509872 = 1.99910342508096     (not 1.999262)
0.04*98.019867*0.490128 = 1.9216912549190401   (not 1.921532)
```

### Verdict

Confirmed. Each displayed component is out by ≈1.6 × 10⁻⁴; the *totals* are exactly right.
The two components were evidently adjusted to sum to the correct totals (−6.910449 −
1.999262 = −8.909711 and −6.910449 + 1.921532 = −4.988917 both hold to the digit), which is
why the error survived. A learner who performs the stated division `9.773074/1.414214`
obtains 6.91060, not 6.910449, so the page fails its own check.

**Side-effect to note before applying.** With correctly-rounded components the call line
becomes −6.910607 − 1.999105, whose naive six-decimal sum is −8.909712, while the true sum
−8.9097115 correctly rounds to the printed −8.909711. This one-ulp display artefact is
unavoidable: no single six-decimal value of the first term makes *both* the call sum and
the put sum add exactly (−6.910606 fixes the call and breaks the put by 10⁻⁶). −6.910607 is
the correctly rounded value and makes the put line add exactly, so it is the right choice;
the call line will be off by 10⁻⁶ in naive addition, which is ordinary rounding and not an
error.

### Minimal edit (four replacements, each unique as written)

```
OLD: =-9.773074/1.414214=-6.910449\); the second is \(-0.04\times98.019867\times0.509872=-1.999262\)
NEW: =-9.773074/1.414214=-6.910607\); the second is \(-0.04\times98.019867\times0.509872=-1.999105\)
```

```
OLD: =-\dfrac{9.773074}{1.414214}=-6.910449\)
NEW: =-\dfrac{9.773074}{1.414214}=-6.910607\)
```

```
OLD: \(+0.04\times98.019867\times0.490128=+1.921532\)
NEW: \(+0.04\times98.019867\times0.490128=+1.921690\)
```

```
OLD: \(\Theta_p=-6.910449+1.921532=-4.988917\)
NEW: \(\Theta_p=-6.910607+1.921690=-4.988917\)
```

(Apply the two long-context edits before the short ones; after all four, no `6.910449`,
`1.999262` or `1.921532` remains.)

---

## A6-DERIVA-005 — 87.26% contradicts the 87.19% computed in the same sentence

- **Severity:** low
- **Classification:** confirmed-defect
- **File:** `content/year-3/derivatives-and-structured-products/lesson-05-spreads-exotics-structured-products.html`, line 749

### What is on disk now

> `Discounting the redemption at the issuer's own rate of \(3.0\%+0.9\%=3.9\%\) gives \(100\,e^{-0.195}=82.283466\), so the budget after costs would be \(100-82.283466-1.50=16.216534\) and the fair participation \(16.216534/18.60=0.871857=87.19\%\). The comparison shows that an investor already willing to hold this issuer's credit could obtain 87.26% participation … against the 65% the note offers … a gap of 22.19 percentage points of participation, worth \(0.2219\times18.60=4.13\) per 100 of notional`

### Independent computation

```
100*exp(-(0.03+0.009)*5)      = 82.28346580560184   -> 82.283466   (as printed)
(100 - 82.283466 - 1.50)/18.60 = 0.8718566666666664 -> 87.19 %
87.19 - 65 = 22.19            (the gap quoted two clauses later)
87.26 - 65 = 22.26            (what 87.26 would imply)
0.2219*18.60 = 4.12734        -> 4.13   (as printed, consistent with 22.19)
```

### Verdict

Confirmed. `87.26%` is inconsistent with the calculation displayed in the preceding
sentence (87.19%), with the 22.19-point gap asserted immediately afterwards, and with the
4.13 present value derived from that gap. Every other number in the passage is right; only
this one restatement is wrong. `87.26` occurs once in the file (and the only other repo hit
is an unrelated numeric table in the foundation integration lesson).

### Minimal edit

```
OLD: could obtain 87.26% participation
NEW: could obtain 87.19% participation
```

---

## A6-DERIVA-006 — "29% of the theta figure" uses the wrong denominator

- **Severity:** low
- **Classification:** confirmed-defect
- **File:** `content/year-3/derivatives-and-structured-products/lesson-04-greeks-delta-hedging.html`, lines 235 and 576

### What is on disk now

Line 235:

> `When nothing moves at all, the long position loses \(0.027480\), which the identity predicts as \(-\tfrac12\Gamma S^{2}\sigma_i^{2}\Delta t=-0.027423\); note that this is <em>not</em> \(\Theta\Delta t=-0.035356\), because the financing benefit of \(+0.007933\) on the short share leg offsets part of the decay. Confusing the two is the commonest error in reporting the carry of a hedged book, and the difference is 29% of the theta figure.`

Line 576:

> `At the working parameters those are \(-0.035356\) and \(-0.027423\), a difference of 29% of the theta figure.`

The page's own listing (line 309) prints `theta*dt = -0.035356   carry -r(V - delta*S)dt = 0.007933`.

### Independent computation

```
0.035356 - 0.027423 = 0.007933          (matches the page's own 0.007933)
0.007933 / 0.035356 = 0.22437492929064373  -> 22.4 % of the THETA figure
0.007933 / 0.027423 = 0.28928271888560697  -> 28.9 % of the CARRY figure
cross-check: -8.909711/252 = -0.03535599603174603   (theta per trading day, as printed)
```

### Verdict

Confirmed, both sites. 29% is the ratio of the difference to the *carry* number, not to
theta. The sentence at line 235 explicitly names −0.035356 as "the theta figure" (`this is
not \(\Theta\Delta t=-0.035356\)`), so the referent is unambiguous and the stated
percentage is false. All three underlying numbers (−0.035356, −0.027423, +0.007933) are
correct. The identical string `29% of the theta figure` appears exactly twice.

### Minimal edit (two replacements, each made unique by its context)

```
OLD: reporting the carry of a hedged book, and the difference is 29% of the theta figure.
NEW: reporting the carry of a hedged book, and the difference is 22% of the theta figure.
```

```
OLD: and \(-0.027423\), a difference of 29% of the theta figure.
NEW: and \(-0.027423\), a difference of 22% of the theta figure.
```

(The alternative — keeping 29% and changing the denominator to "the carry figure" — is
equally correct arithmetically but changes more words; either is acceptable so long as the
same choice is made at both sites.)

---

## A6-DERIVA-007 — dividend double-counted on both sides of the early-exercise inequality

- **Severity:** low
- **Classification:** confirmed-defect (real, but it occurs at **two** passages, not the one
  the finding names, and the finding's recommended fix leaves the prose of the first
  passage inconsistent)
- **File:** `content/year-3/derivatives-and-structured-products/lesson-01-forwards-futures-payoffs-parity.html`, lines 262–263 **and** lines 624–625

### What is on disk now

Line 262 (main text):

> `Exercising immediately before \(t_1\) obtains the share and the dividend: value \(S_{t_1}-K+D\) where \(S_{t_1}\) is the cum-dividend price. Holding instead leaves a call on the ex-dividend share, worth at least \((S_{t_1}-D)-Ke^{-r(T-t_1)}\).`

Line 263 (display):

> `$$S_{t_1}-K+D\ &gt;\ S_{t_1}-D-Ke^{-r(T-t_1)}+D\quad\Longleftrightarrow\quad D\ &gt;\ K\bigl(1-e^{-r(T-t_1)}\bigr).$$`

Line 624 (exercise solution (b)) — **a second site the finding does not mention**:

> `Exercising immediately before \(t_1\) gives \(S_{t_1}-K\), and the holder then owns the share and collects \(D\), so the total is \(S_{t_1}-K+D\) valued at \(t_1\).`

Line 625:

> `\(S_{t_1}-K+D&gt;(S_{t_1}-D)-Ke^{-r(T-t_1)}+D\), that is \(-K+D&gt;-Ke^{-r(T-t_1)}\), that is \(D&gt;K\bigl(1-e^{-r(T-t_1)}\bigr)\).`

### Independent reproduction

The premise is fixed by the page itself: `S_{t_1}` is declared the **cum-dividend** price
(lines 262 and 624 both say so). A share bought cum-dividend already embodies the
entitlement: exercising just before the ex-date gives a share worth `S_{t_1}` for a payment
of `K`, so the proceeds are `S_{t_1} − K`. The holder does then receive `D`, but the share
simultaneously falls to `S_{t_1} − D`, so total wealth is `(S_{t_1} − D) + D − K = S_{t_1} − K`.
The `+D` on the left-hand side is therefore a double count. Symmetrically, a holder who
does **not** exercise never receives `D`, so the `+D` on the right-hand side of both
displays is unjustifiable under any convention. This is the standard textbook form
(exercise value `S(t₁) − K` versus continuation lower bound `S(t₁) − D − Ke^{−r(T−t₁)}`).

Because the spurious `+D` appears on both sides it cancels exactly, so the conclusion and
every number downstream are untouched. Verified:

```
75*(1-exp(-0.012)) = 0.8946215353552112   -> 0.894622   (page's threshold, correct)
75*(1-exp(-0.24))  = 16.00291042000849    -> 16.0029    (correct)
95 - 75*exp(-0.024)= 21.77857176815681    -> 21.7786    (correct)
```

Under the alternative (ex-dividend) labelling the *displays* are algebraically defensible —
`S−D−Ke^{−rΔ}+D` collapses to `S−Ke^{−rΔ}` — but then both prose sentences ("cum-dividend
price"; "worth at least `(S−D)−Ke^{−rΔ}`") are the wrong halves. Either way the passage
mixes the two conventions inside one derivation.

### Verdict

Confirmed as a derivation-step defect (no wrong answer anywhere). The finding's own
recommended fix — delete both `+D` from the display only — would leave line 262's prose
still asserting `value \(S_{t_1}-K+D\)`, i.e. it fixes the display and breaks its agreement
with the sentence above it. The complete cum-dividend-consistent fix is four replacements
across the two passages.

### Minimal edit (four replacements, each unique)

```
OLD: value \(S_{t_1}-K+D\) where \(S_{t_1}\) is the cum-dividend price
NEW: value \(S_{t_1}-K\) where \(S_{t_1}\) is the cum-dividend price
```

```
OLD: $$S_{t_1}-K+D\ &gt;\ S_{t_1}-D-Ke^{-r(T-t_1)}+D\quad
NEW: $$S_{t_1}-K\ &gt;\ S_{t_1}-D-Ke^{-r(T-t_1)}\quad
```

```
OLD: and the holder then owns the share and collects \(D\), so the total is \(S_{t_1}-K+D\) valued at \(t_1\)
NEW: and the share so obtained is still cum-dividend, so the total is \(S_{t_1}-K\) valued at \(t_1\)
```

```
OLD: \(S_{t_1}-K+D&gt;(S_{t_1}-D)-Ke^{-r(T-t_1)}+D\), that is
NEW: \(S_{t_1}-K&gt;(S_{t_1}-D)-Ke^{-r(T-t_1)}\), that is
```

If the parent prefers to touch only the site the finding names, apply the first two edits;
lines 624–625 then remain defective and should be logged as outstanding.

---

## A6-DERIVA-008 — explanation names a distractor value that is not among the choices

- **Severity:** low
- **Classification:** confirmed-defect
- **File:** `data/parts/module-y3-derivatives-and-structured-products.qbank.js`, lines 386–393
  (`/* ---- calculation (10) ---- */`)

### What is on disk now

```js
{ q: "A commodity trades at 60 with continuous storage costs of 2% a year and a continuously compounded interest rate of 5%. The fair one-year forward price is (2 d.p.):",
  choices: ["61.23",
            "64.35",
            "63.08",
            "58.85"],
  answer: 1,
  explain: "Storage is a NEGATIVE income: it adds to the cost of carry. \\(F_0 = S_0e^{(r+u)T} = 60e^{0.07} = 60 \\times 1.072508 = 64.3505\\). Using \\(e^{0.05}\\) alone gives 63.08 and ignores the storage; subtracting the storage rate gives \\(60e^{0.03} = 61.83\\), which treats a cost as a dividend. Cross-check by cash and carry: borrow 60, buy and store, repay \\(60e^{0.05} = 63.0770\\) plus storage \\(1.2735\\) accumulated, total 64.3505.",
```

### Independent computation

```
60*exp(0.07)  = 64.35049087525299   -> 64.35   (keyed answer, choice[1]) — correct
60*exp(0.05)  = 63.07626578256145   -> 63.08   (choice[2], named in explain) — correct
60*exp(0.03)  = 61.82727203721102   -> 61.83   (named in explain, NOT among the choices)
60*exp(0.02)  = 61.21208040160535   -> 61.21   (nearest plausible reading of 61.23) — no
64.3505 - 63.0770 = 1.2735          (the stated accumulated storage) — correct
```

### Verdict

Confirmed. The answer key is right (`answer: 1` → 64.35) and must not change. The
explanation says the "treats a cost as a dividend" error produces 61.83, but the offered
distractor is 61.23, which no natural mis-step produces (60e^{0.02} = 61.21, not 61.23);
`61.23` reads as a digit transposition of `61.83`. `"61.23"` occurs once in the parts file
(and once in the generated `data/generated.js`, which rebuilds).

Aside, not part of this finding and not proposed for fixing: the fourth choice `58.85` is
not accounted for by the explanation either (60e^{−0.03} = 58.23, 60e^{−0.02} = 58.81), so
the explanation covers three of the four choices even after the fix.

### Minimal edit

```
OLD: ["61.23",
NEW: ["61.83",
```

`answer: 1` is unchanged and remains correct.

---

## A6-DERIVA-009 — quiz stem calls a T = 0.75 option "one-year"

- **Severity:** low
- **Classification:** confirmed-defect (low confidence relative to the others; a charitable
  reading exists and is documented below)
- **File:** `content/year-3/derivatives-and-structured-products/lesson-01-forwards-futures-payoffs-parity.html`, line 655
  (quiz `y3-derivatives-and-structured-products-l01-check`, question 2)

### What is on disk now

> `"q": "A one-year European call struck at \\(K=110\\) on a non-dividend share trading at \\(S_0=112\\) is quoted at \\(c=8.40\\); the continuously compounded rate is \\(r=3.6\\%\\) and the options have \\(T=0.75\\) years to run. Use put-call parity to price the matching put, to 2 d.p.",`
> `"answer": 3.47, "tolerance": 0.03,`

### Independent computation

```
110*exp(-0.036*0.75)              = 107.06973656767704   -> 107.0697 (as printed)
8.40 - 112 + 110*exp(-0.036*0.75) =   3.469736567677046  -> 3.47  (matches the key)
8.40 - 112 + 110*exp(-0.036*1.00) =   2.510432283143544
|3.47 - 2.5104| = 0.9596, i.e. 32x the ±0.03 tolerance -> graded wrong
```

### Verdict

The key and the worked explanation are correct and use T = 0.75 throughout; nothing
numeric is wrong. The defect is the stale descriptor. The decisive evidence is the
platform's own convention in the *same quiz block*: question 1 says "the fair three-month
forward price" and computes with T = 0.25; question 4 says "Three-month European options"
and computes rT = 0.01 at r = 4%, i.e. T = 0.25. Under that convention a tenor adjective
denotes time to maturity, so "one-year … T = 0.75" is self-contradictory, and the phrase
`years to run` occurs nowhere else in the repository, so there is no established
"original tenor, now with X to run" idiom to appeal to.

Charitable reading, recorded honestly: "a one-year call that has 0.75 years to run" is
coherent English for a seasoned option, and since T is stated explicitly in the same
sentence a careful reader cannot actually be misled into using T = 1. On that reading the
item is merely loose rather than wrong, and the classification would drop to
optional-improvement. I have graded it a defect because the descriptor is redundant to the
question, disagrees with the house convention two questions either side of it, and the
consequence for a reader who does take it at face value is a graded-wrong answer.

### Minimal edit

```
OLD: A one-year European call struck at \\(K=110\\)
NEW: A European call struck at \\(K=110\\)
```

(Deleting the adjective adds no new claim; `"one-year European call"` -> `"nine-month
European call"` would also be correct but asserts something the item does not need.)

---

## Aggregate

| id | severity | classification | file |
|---|---|---|---|
| A6-DERIVA-001 | medium | confirmed-defect | `data/parts/assessments-y3-derivatives-and-structured-products-extra.js` |
| A6-DERIVA-002 | low | confirmed-defect | lesson-03 (2 sites) |
| A6-DERIVA-003 | low | confirmed-defect | lesson-04 |
| A6-DERIVA-004 | low | confirmed-defect | lesson-04 (2 passages, 4 strings) |
| A6-DERIVA-005 | low | confirmed-defect | lesson-05 |
| A6-DERIVA-006 | low | confirmed-defect | lesson-04 (2 sites) |
| A6-DERIVA-007 | low | confirmed-defect | lesson-01 (2 passages, 4 strings — finding named only 1 passage) |
| A6-DERIVA-008 | low | confirmed-defect | `data/parts/module-y3-derivatives-and-structured-products.qbank.js` |
| A6-DERIVA-009 | low | confirmed-defect (charitable reading documented) | lesson-01 |

No false positives, no already-fixed, no tooling defects. After any data/parts edit,
`tools/build.py` must be re-run to refresh `data/generated.js` and `data/assessments.js`
(not run by this audit — read-only pass).
