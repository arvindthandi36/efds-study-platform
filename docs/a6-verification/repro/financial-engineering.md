# A6 independent reproduction — scope `financial-engineering`

Auditor: independent reproduction pass. Read-only over all content, data, js and tools.
Working directory: `/Users/arvindthandi/efds-study-platform`.
Date of pass: 2026-08-04.

Method for every finding: (1) locate the text by content-grep, never by the finding's line
number; (2) quote the *current* bytes on disk; (3) recompute every number from the question's
own stated premises with my own `python3` script (Decimal where exactness matters, NumPy where a
simulation is claimed); (4) judge the current disk state; (5) for confirmed defects only, give a
literal minimal old→new string pair.

## Pre-flight: FIX-01 interaction

None of the five findings concerns raw `<` inside KaTeX, so FIX-01 cannot have pre-empted any of
them. I nevertheless checked the platform state so that I could rule out interference:

```python
# scan every content/**/*.html, skip <script ...>...</script> regions,
# flag \(...\) or \[...\] containing '<' followed by [A-Za-z/!?]  (i.e. tag-forming)
TOTAL tag-forming raw < inside KaTeX across content/: 0
```

Residual raw `<` characters do survive inside KaTeX on `lesson-04` (5) and `lesson-05` (12), plus
inside `<script type="application/json">` quiz blocks. Every one of them is `<` followed by a
digit, a backslash, a `-` or a space, which HTML5 parses as literal text, and script content is a
raw-text element anyway. These are not rendering faults and are out of scope here.

---

## A6-FINANC-001 — Solution 6(c) squared deviations and products

- **Severity (as filed):** medium. **Severity (my assessment):** medium.
- **Classification: `confirmed-defect`.**
- **File:** `content/year-3/financial-engineering-and-stochastic-calculus/lesson-02-conditional-expectation-martingales.html`
- **Located at:** lines 535–537 (current). Found by grepping `1375.4832`, `1030.5306`, `640.0490`.

### What is actually on disk now

```
535 <p>\(c=115\): \(0.36(152.0875-115)^2+0.48(119.025-115)^2+0.16(93.15-115)^2=0.36\times1375.4832+0.48\times16.2006+0.16\times477.4225=495.173953+7.776300+76.387600=579.337656\).</p>
536 <p>\(c=120\): \(0.36\times1030.5306+0.48\times0.9506+0.16\times718.2225=370.991025+0.456300+114.915600=486.462656\).</p>
537 <p>\(c=\hat X=126.787500\): \(0.36\times640.0490+0.48\times60.2129+0.16\times1128.1626=230.417640+28.902180+180.506025=440.392500\).</p>
538 <p>The conditional mean gives the smallest of the three, and its value \(440.392500\) is precisely the conditional variance ... Trying \(c=125\) gives \(443.587656\) and \(c=110\) gives \(722.212656\), both larger ...</p>
```

Premises are fixed earlier on the same page: line 531/532 give the up-node terminal prices
`152.0875, 119.025, 93.15` with two-step physical probabilities `0.36, 0.48, 0.16` and
\(\hat X = 126.787500\).

### My independent computation (exact, `decimal.Decimal`, prec 40)

```
mean = 126.787500          var = 440.39250000000000

c=115      sq   1375.48265625      16.200625       477.4225
           prod  495.1737562500     7.77630000      76.387600      total 579.3376562500
c=120      sq   1029.60765625       0.950625       720.9225
           prod  370.6587562500     0.45630000     115.347600      total 486.4626562500
c=126.7875 sq    640.09000000      60.25640625    1131.48140625
           prod  230.4324000000    28.9230750000   181.0370250000  total 440.3925000000
c=125      total 443.5876562500
c=110      total 722.2126562500
```

Every total was cross-checked against the identity \(\mathrm{Var}+(\mu-c)^2\) and agrees to all
40 digits.

### Verdict

The three **totals** on the page (`579.337656`, `486.462656`, `440.392500`) and the follow-up
values (`443.587656`, `722.212656`) are all correct. Six of the nine printed squared deviations
and four of the nine printed products are wrong:

| line | printed square | correct (4 dp, page's own convention) | printed product | correct (6 dp, exact) |
|---|---|---|---|---|
| c=115 | `1375.4832` | **1375.4827** | `495.173953` | **495.173756** |
| c=115 | `16.2006` ✓ | 16.2006 | `7.776300` ✓ | 7.776300 |
| c=115 | `477.4225` ✓ | 477.4225 | `76.387600` ✓ | 76.387600 |
| c=120 | `1030.5306` | **1029.6077** | `370.991025` | **370.658756** |
| c=120 | `0.9506` ✓ | 0.9506 | `0.456300` ✓ | 0.456300 |
| c=120 | `718.2225` | **720.9225** | `114.915600` | **115.347600** |
| c=126.7875 | `640.0490` | **640.0900** | `230.417640` | **230.432400** |
| c=126.7875 | `60.2129` | **60.2564** | `28.902180` | **28.923075** |
| c=126.7875 | `1128.1626` | **1131.4814** | `180.506025` | **181.037025** |

The printed products are internally consistent with the *wrong* squares (e.g.
`0.36 × 1030.5306 = 370.99102`, `0.16 × 718.2225 = 114.91560`), so the corruption is in the
squares and propagates. Consequently the page's own displayed terms do not sum to the totals it
states:

- c=115: `495.173953 + 7.776300 + 76.387600 = 579.337853` vs stated `579.337656` (gap 1.97e-4)
- c=120: `370.991025 + 0.456300 + 114.915600 = 486.362925` vs stated `486.462656` (gap 9.97e-2)
- c=126.7875: `230.417640 + 28.902180 + 180.506025 = 439.825845` vs stated `440.392500` (gap 5.67e-1)

The last one is the damaging case: line 538 asserts that `440.392500` *is* the conditional
variance, which it is — but a learner adding the three printed products gets `439.825845` and
concludes the theorem numerically fails. Confirmed defect. The verifier's arithmetic matches mine
in every digit.

Note on rounding convention: the page displays squares at 4 dp and products at 6 dp taken from
the *unrounded* squares (already true of the correct entry `16.2006 → 7.776300`, since
`0.48 × 16.2006 = 7.776288` but `0.48 × 16.200625 = 7.776300`). My fix preserves that convention
exactly; the verifier's suggested 6-dp squares would also be correct but touches two entries
(`16.2006`, `477.4225`) that are not defective.

### Exact minimal edit (three independent, unique string replacements)

1. old →
`0.36\times1375.4832+0.48\times16.2006+0.16\times477.4225=495.173953+7.776300+76.387600`
   new →
`0.36\times1375.4827+0.48\times16.2006+0.16\times477.4225=495.173756+7.776300+76.387600`

2. old →
`0.36\times1030.5306+0.48\times0.9506+0.16\times718.2225=370.991025+0.456300+114.915600`
   new →
`0.36\times1029.6077+0.48\times0.9506+0.16\times720.9225=370.658756+0.456300+115.347600`

3. old →
`0.36\times640.0490+0.48\times60.2129+0.16\times1128.1626=230.417640+28.902180+180.506025`
   new →
`0.36\times640.0900+0.48\times60.2564+0.16\times1131.4814=230.432400+28.923075+181.037025`

Nothing else changes: totals, the ordering claim, `c=125`, `c=110`, ids and structure untouched.

---

## A6-FINANC-002 — `0.2704 × 0.931949` stated as `0.252039`

- **Severity (as filed):** low. **Severity (my assessment):** low.
- **Classification: `confirmed-defect`.**
- **File:** `content/year-3/financial-engineering-and-stochastic-calculus/lesson-02-conditional-expectation-martingales.html`
- **Located at:** line 413 (current). Found by grepping `0.252039`.

### What is actually on disk now

```
413 <p><strong>What the bug does, mechanically.</strong> At the node \(t=2,\ j=2\) the code credits
\(24.000000\) of date-0 money for a payoff actually received at date 2, which is worth
\(24/1.02^2=23.068051\) today. It has invented \(0.931949\) at that node, and \(\mathbb{Q}\)-weighting
it back two steps — the node is reached with probability \((1-q)^2=0.2704\) — contributes
\(0.2704\times0.931949=0.252039\), which is the whole of the reported overpricing of
\(9.388250-9.136251=0.251999\) up to the rounding of the printed figures. ...</p>
```

### My independent computation

Direct arithmetic (Decimal):

```
24 - 24/1.02^2      = 0.93194925028835063437...   (6 dp: 0.931949)  -> page's 0.931949 is correct
0.2704 * 0.931949   = 0.2519990096                (6 dp: 0.251999)
0.2704 * exact      = 0.25199907727797001153...   (6 dp: 0.251999)
9.388250 - 9.136251 = 0.251999
```

I also re-ran the page's own broken and fixed pricers end-to-end from the stated market
(`S0=100, u=1.15, d=0.90, R=1.02, KP=105, n=3`, so `q=0.48`, `(1-q)^2=0.2704`, node (2,2) is
`S=81`, payoff `24`):

```
broken W[0,0] = 9.388249840559057
fixed  V[0,0] = 9.136250763281087
difference    = 0.25199907727797033
0.2704*(24 - 24/1.02**2) = 0.2519990772779702
```

The reproduced broken-block trace matches the page's `expected-output` line for line
(`t=2 j=2 ... continue 21.089174 'exercise' 24.000000`, `t=0 j=0 ... 9.388250`).

### Verdict

Confirmed defect. The mechanism the page describes is exactly right — the overpricing is
*identically* \((1-q)^2\bigl(24-24/1.02^2\bigr) = 0.251999077\ldots\) to the last bit — but the
product is misprinted as `0.252039`, an error of 4.0e-5. That misprint is self-defeating: it is
the only reason the sentence has to hedge with "up to the rounding of the printed figures", and a
learner who multiplies `0.2704 × 0.931949` and gets `0.251999` will think the page's own
explanation does not close.

I checked the alternative readings and none rescues `0.252039`: it is not `0.2704 × 0.93194925`
(0.2519991), not `(1-q)^2` times any other printed quantity on the page, and not the exact
overpricing (0.2519991).

### Exact minimal edit (unique)

old → `\(0.2704\times0.931949=0.252039\)`
new → `\(0.2704\times0.931949=0.251999\)`

I deliberately do **not** touch "up to the rounding of the printed figures": the compared
quantities `9.388250` and `9.136251` genuinely are rounded printed figures, so the clause stays
true after the fix. The verifier flagged softening it as optional; I agree it is optional and
therefore out of scope.

---

## A6-FINANC-003 — quiz explain misidentifies the distractor `30` as \(V_0 - F/R\)

- **Severity (as filed):** low. **Severity (my assessment):** low.
- **Classification: `confirmed-defect`.**
- **File:** `content/year-3/financial-engineering-and-stochastic-calculus/lesson-01-no-arbitrage-replication-binomial.html`
- **Located at:** line 543 (current), inside the `y3-...-l01-check` quiz JSON, question 5.

### What is actually on disk now

```
537     {
538       "type": "numeric",
539       "q": "A firm's assets are worth 120 today and will be worth 150 or 96 in a year; the gross
              risk-free return is 1.03. It has zero-coupon debt with face value 110. Price the
              equity, to two decimal places.",
540       "answer": 19.85,
541       "tolerance": 0.02,
542       "pattern": "conditions-ignored",
543       "explain": "Limited liability makes the equity a call on the assets: \\(E_1 = \\max(V_1 - 110, 0)\\),
              which is 40 in the good state and 0 in the bad one. With \\(u = 1.25\\), \\(d = 0.80\\) and
              \\(R = 1.03\\), \\(q = (1.03-0.80)/(1.25-0.80) = 0.511111\\), so \\(E_0 = 0.511111 \\times 40/1.03
              = 20.444444/1.03 = 19.848975\\). Answering 10 forgets to discount and ignores the
              risk-neutral weighting; answering 30 prices \\(V_0 - F/R\\), which is a forward rather
              than an option and ignores limited liability. The debt then prices at 100.151025,
              and the two sum to 120 exactly."
544     }
```

The lesson body (line 202) fixes the physical probability at \(\pi = 0.75\) for this same tree.

### My independent computation

```
V0 - F/R  = 120 - 110/1.03 = 13.203883495145632     <-- the expression the page attributes to 30
V0 - F    = 120 - 110      = 10.0                   <-- the "answering 10" distractor: correct
q         = (1.03-0.80)/(1.25-0.80) = 0.5111111111
E0        = q*40/1.03      = 19.84897518878101      <-- stated 19.848975: correct
D0        = (q*110 + (1-q)*96)/1.03 = 100.15102481  <-- stated 100.151025: correct
E0 + D0   = 119.99999999999999                      <-- "sum to 120 exactly": correct
pi*40     = 0.75*40        = 30.0                   <-- what 30 actually is
pi*40/R   = 29.126213592                            <-- not 30
q*40      = 20.444444444                            <-- not 30
```

### Verdict

Confirmed defect, narrowly. Everything in the `explain` field is correct except the one clause
"answering 30 prices \(V_0 - F/R\)". \(V_0 - F/R = 13.203883\), not 30. The number 30 is the
*undiscounted physical* expected equity payoff \(\pi(V_1^u - F) = 0.75 \times 40 = 30\) — a
different error class (physical measure + no discounting), not a forward valuation.

I stress-tested every reading before accepting: no combination of the question's own premises
produces 30 from \(V_0 - F/R\); 30 arises uniquely as `0.75 × 40`. The correct answer `19.85`,
the tolerance, the `pattern` tag and the answer index are all unaffected, which is why this is
low severity: it is a wrong label on a distractor, not a wrong key.

### Exact minimal edit (unique)

old → `answering 30 prices \\(V_0 - F/R\\)`
new → `answering 13.20 prices \\(V_0 - F/R\\)`

(Note the double backslashes: this string lives inside a JSON string literal, so the on-disk bytes
are `\\(V_0 - F/R\\)`.)

After the swap the remainder of the clause — "which is a forward rather than an option and
ignores limited liability" — is exactly right: \(120 - 110/1.03\) is the value of a claim paying
\(V_1 - F\) unconditionally (long the assets, short a zero-coupon bond of face 110), which pays
\(-14\) in the down state and therefore ignores limited liability.

**Alternative considered and rejected as non-minimal:** relabel 30 in place, e.g.
"answering 30 uses the physical probability and forgets to discount, giving \(\pi(V_1^u-F)=0.75\times40\)".
That is arguably better pedagogy — 30 is the more likely learner slip — but it rewrites the clause
rather than correcting a number, so it exceeds the minimal-edit mandate. Recorded here so the
fixer can choose knowingly.

---

## A6-FINANC-004 — antithetic explain claims \(\rho=-1\) for a payoff linear in \(S_T\)

- **Severity (as filed):** low. **Severity (my assessment):** low.
- **Classification: `confirmed-defect`.**
- **File:** `data/parts/module-y3-financial-engineering-and-stochastic-calculus.qbank.js`
- **Located at:** lines 313–320 (current). Found by grepping `antithetic`.

### What is actually on disk now

```
313   { q: "For which payoff would antithetic variates be expected to FAIL to reduce variance?",
314     choices: ["A straddle struck at the forward, whose payoff is nearly symmetric in the driving shock",
315               "A deep out-of-the-money call",
316               "A forward contract, whose payoff is linear in \\(S_T\\)",
317               "Any payoff, since antithetic variates always help"],
318     answer: 0,
319     explain: "Antithetic efficiency is \\(1/(1+\\rho)\\) where \\(\\rho\\) is the correlation between the
          two halves of a pair. A monotone payoff gives \\(\\rho<0\\) and a gain; a symmetric payoff gives
          \\(\\rho>0\\) and a loss. A measured straddle at the forward had \\(\\rho = +0.836661\\) and
          efficiency 0.545, so it needed nearly twice the draws of plain sampling. A linear payoff has
          \\(\\rho = -1\\) and the technique removes the variance entirely.",
320     subject: "quant-finance", difficulty: "advanced" },
```

The sibling question in the *same file* states the correct version:

```
447     explain: "... Perfect anticorrelation \\(\\rho=-1\\) removes the variance entirely, which is what
          happens for a payoff linear in the shock; a monotone payoff gives \\(\\rho<0\\) but rarely \\(-1\\)."
```

The module's own Monte-Carlo parameters (lesson-05, line 146) are \(S_0=100\), \(K=95\),
\(r=0.04\), \(\sigma=0.30\), \(T=0.75\); the quoted straddle figure \(\rho=+0.836661\) is from
lesson-05's BLOCK 6 output (line 408).

### My independent computation

Analytically, for a payoff affine in \(S_T\) under GBM, with \(b=\sigma\sqrt T\):
\(\operatorname{Cov}(e^{bZ},e^{-bZ}) = 1-e^{b^2}\), \(\operatorname{Var}(e^{bZ}) = e^{b^2}(e^{b^2}-1)\),
hence \(\rho = -e^{-b^2} = -e^{-\sigma^2 T}\), and efficiency \(1/(1+\rho) = 1/(1-e^{-\sigma^2 T})\).

With the module's own \(\sigma=0.30\), \(T=0.75\) (\(\sigma^2T = 0.0675\)):

```
analytic rho          = -0.9347277206160276
analytic efficiency   = 15.320439387712725

Monte Carlo, 4,000,000 draws, numpy default_rng(1), forward payoff S_T - 100:
MC rho                = -0.934587522000354
MC efficiency         = 15.28941359296546

Control: a payoff genuinely linear in the shock, 3 + 2Z vs 3 - 2Z:
linear-in-Z rho       = -1.0
pair variance         = 1.2e-33  (i.e. zero)
```

### Verdict

Confirmed defect. The final sentence of `explain` is the only place a reader can look to see why
choice 2 (the forward) is not the answer, and it asserts of that choice that \(\rho=-1\) and
"the technique removes the variance entirely". Under GBM a forward is linear in \(S_T\) but
*log*-linear in \(Z\): \(\rho = -e^{-\sigma^2 T}\), which is \(-0.9347\) at the module's own
parameters, and the gain is large but finite (\(\approx 15.3\times\)), not infinite. Exact removal
requires linearity in the *driving shock*, which is precisely what line 447 of the same file says.
So the file contradicts itself, and the wrong half sits next to the choice it mislabels.

I checked the charitable reading — that "A linear payoff" is a generic statement about linearity
in \(Z\), independent of the choices. It does not hold up: the sentence is the explain's only
treatment of the forward choice, it follows immediately after the straddle discussion (the correct
answer) in the same "here is what each choice does" rhythm, and the choice text itself says
"linear in \(S_T\)". A learner will attach \(\rho=-1\) to the forward. The answer index (0, the
straddle) is correct and unaffected — hence low severity.

### Exact minimal edit (unique)

old → `A linear payoff has \\(\\rho = -1\\) and the technique removes the variance entirely.`
new → `A payoff linear in the driving shock has \\(\\rho = -1\\) and the technique removes the variance entirely.`

(Double backslashes: this is a JS string literal, so the on-disk bytes are `\\(\\rho = -1\\)`.)

This is the smallest change that makes the sentence true and aligns it word-for-word with the
sibling explain at line 447. It also leaves the forward correctly disposed of by the preceding
sentence — a forward is monotone in \(Z\), so "A monotone payoff gives \(\rho<0\) and a gain"
already rules it out as the FAIL answer.

**Fuller variant considered (optional, not required):** the verifier proposed additionally
appending "; a forward, being linear in \(S_T\) rather than in \(Z\), has \(\rho = -e^{-\sigma^2 T}\)
and a large but finite gain." That is accurate and pedagogically stronger, but it adds a clause
rather than correcting one, so I do not classify it as part of the required fix.

---

## A6-FINANC-005 — BLOCK 5 expected-output missing its final printed line

- **Severity (as filed):** low. **Severity (my assessment):** low.
- **Classification: `confirmed-defect`.**
- **File:** `content/year-3/financial-engineering-and-stochastic-calculus/lesson-01-no-arbitrage-replication-binomial.html`
- **Located at:** code block ends line 349; `expected-output` block is lines 350–354 (current).

### What is actually on disk now

Code (line 349, the last statement of BLOCK 5):

```
print(f"  physical expected stock return = {(0.6*Su + 0.4*Sd)/S0 - 1:+.4%}, risk-free = {R - 1:+.4%}")
```

Expected output (exact bytes, lines 350–354):

```
'<pre class="expected-output">BLOCK 5 - a pricer that uses the physical probability (deliberately broken)'
"  P(up) = 0.30: 'price' = 4.615385   replication cost = 8.205128   arbitrage profit = 3.589744"
"  P(up) = 0.50: 'price' = 7.692308   replication cost = 8.205128   arbitrage profit = 0.512821"
"  P(up) = 0.60: 'price' = 9.230769   replication cost = 8.205128   arbitrage profit = 1.025641"
"  P(up) = 0.80: 'price' = 12.307692   replication cost = 8.205128   arbitrage profit = 4.102564</pre>"
```

The page's contract, line 226: "Every output shown is the actual printed output of the block
above it."

### My independent computation

I re-ran BLOCK 5 verbatim against BLOCK 1's shared state (line 230–233:
`S0, u, d, R = 80.0, 1.25, 0.80, 1.04`; `K, pi_up = 84.0, 0.60`; so `Su=100, Sd=64, Cu=16, Cd=0`,
`price_rep = 8.205128` from `np.linalg.solve`):

```
BLOCK 5 - a pricer that uses the physical probability (deliberately broken)
  P(up) = 0.30: 'price' = 4.615385   replication cost = 8.205128   arbitrage profit = 3.589744
  P(up) = 0.50: 'price' = 7.692308   replication cost = 8.205128   arbitrage profit = 0.512821
  P(up) = 0.60: 'price' = 9.230769   replication cost = 8.205128   arbitrage profit = 1.025641
  P(up) = 0.80: 'price' = 12.307692   replication cost = 8.205128   arbitrage profit = 4.102564
  physical expected stock return = +7.0000%, risk-free = +4.0000%
```

All four displayed rows reproduce to the last digit; the fifth line is genuinely absent from the
page.

### Cross-check of the verifier's "every other block is complete" claim

I did not take this on trust. I wrote a scanner over all five financial-engineering pages that
pairs each `<pre><code>...</code></pre>` with the `<pre class="expected-output">` that follows it,
extracts every `print(` whose first argument begins with a literal string of ≥6 characters, and
checks that literal appears in the expected-output block:

```
content/.../lesson-01-no-arbitrage-replication-binomial.html block#4:
  literals not found in expected-output -> ['physical expected stock return =']
```

Exactly one hit across the whole scope, and it is this one. (Caveat on the method: prints whose
format string starts with an interpolation carry no literal anchor and are not covered, so the
scan is a lower bound. It is nonetheless strong corroboration.)

### Verdict

Confirmed defect. The omission is small but it breaks an explicit promise the page makes, and the
missing line is load-bearing for the lesson: it is the numeric contrast (physical +7.0000% against
risk-free +4.0000%) that the solution text at line 359 leans on when it says "because
\(\pi=0.6>q=0.533333\), the broken pricer is too high".

### Exact minimal edit (unique)

old →
```
  P(up) = 0.80: 'price' = 12.307692   replication cost = 8.205128   arbitrage profit = 4.102564</pre>
```
new →
```
  P(up) = 0.80: 'price' = 12.307692   replication cost = 8.205128   arbitrage profit = 4.102564
  physical expected stock return = +7.0000%, risk-free = +4.0000%</pre>
```

Whitespace matters: two leading spaces on the new line, three spaces between the two reported
fields is *not* applicable here (the f-string uses a literal `", risk-free = "`), and the `</pre>`
must move to the end of the appended line to match the block's existing no-trailing-newline style.

---

## Aggregate

| id | filed severity | classification | file |
|---|---|---|---|
| A6-FINANC-001 | medium | confirmed-defect | lesson-02-conditional-expectation-martingales.html |
| A6-FINANC-002 | low | confirmed-defect | lesson-02-conditional-expectation-martingales.html |
| A6-FINANC-003 | low | confirmed-defect | lesson-01-no-arbitrage-replication-binomial.html |
| A6-FINANC-004 | low | confirmed-defect | module-y3-financial-engineering-and-stochastic-calculus.qbank.js |
| A6-FINANC-005 | low | confirmed-defect | lesson-01-no-arbitrage-replication-binomial.html |

5 of 5 reproduced. 0 false positives, 0 already-fixed, 0 tooling defects. All five are content
defects reachable by a small, surgical string replacement; none touches an id, URL, structure, or
quiz answer index. Two of the five (001, 002) are pure arithmetic misprints whose stated
*conclusions* are correct, so the fix is confined to the intermediate figures.
