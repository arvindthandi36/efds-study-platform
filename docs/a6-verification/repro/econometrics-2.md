# A6 reproduction audit — scope `econometrics-2`

Independent reproduction of 4 findings (A6-ECONOM-001 … 004). Read-only audit: no
content, data, js or tool file was modified. Every number below was recomputed by
me with `python3` from the questions' own stated premises, not copied from the
verifier's arithmetic.

Repo: `/Users/arvindthandi/efds-study-platform`
Date of audit: 2026-08-04

| id | severity | classification | confidence |
|---|---|---|---|
| A6-ECONOM-001 | medium | tooling-defect | medium (facts high, bucket arguable) |
| A6-ECONOM-002 | low | confirmed-defect | high |
| A6-ECONOM-003 | low | confirmed-defect | high |
| A6-ECONOM-004 | low | confirmed-defect | high |

---

## A6-ECONOM-001 — every qbank answer sits at index 0

**Severity:** medium
**File:** `data/parts/module-y2-econometrics-2.qbank.js`
**Classification: tooling-defect** (do not apply a content edit in this scope)

### What is actually on disk now

The verifier's factual claims all reproduce exactly.

```
$ grep -o 'answer: [0-9]*' data/parts/module-y2-econometrics-2.qbank.js | sort | uniq -c
  55 answer: 0
$ grep -c 'answer:' data/parts/module-y2-econometrics-2.qbank.js
55
```

55 of 55 pushed question objects use `answer: 0`. First retrieval item, verbatim
from disk:

```js
  { q: "A correlogram is drawn for a series of \\(T=225\\) observations. What is the half-width of the Bartlett band at each lag?",
    choices: ["\\(0.1307\\)", "\\(0.0087\\)", "\\(1.9600\\)", "\\(0.0653\\)"],
    answer: 0,
```

First calculation item, verbatim from disk:

```js
  { q: "An ARMA(1,1) has \\(\\varphi=0.6\\) and \\(\\theta=0.4\\). Compute \\(\\rho_1\\), to four decimal places.",
    choices: ["0.7561", "0.6098", "0.6000", "0.3448"],
    answer: 0,
```

### My independent computation

Two things had to be checked separately: (i) are the index-0 answers actually
*correct*, and (ii) does the renderer really expose the position.

**(i) The keyed answers are correct.** I recomputed four spot-checks:

```python
1.96/15                                   # = 0.13066666666666665  -> "0.1307"   choices[0] OK
(1+0.6*0.4)*(0.6+0.4)/(1+2*0.6*0.4+0.4**2) # = 0.7560975609756097  -> "0.7561"   choices[0] OK
1.0/1.64                                   # = 0.6097560975609756  -> distractor "0.6098" OK
0.4/1.16                                   # = 0.3448275862068966  -> distractor "0.3448" OK
```

Plus the two conceptual items I read in full (ACF need not decay monotonically;
`I(1)` = level non-stationary, first difference stationary) — `choices[0]` is the
right answer in each. **No question in this file has a wrong answer key.** The
file also satisfies the only documented requirement in `docs/content-guide.md`
(l. 211): "Double-check every `answer` index points at the correct choice." The
content guide imposes no requirement at all on positional distribution.

**(ii) The renderer does expose the position — verified.**

```
$ grep -c 'Math.random' js/quiz.js
0
```

`js/quiz.js:76` paints options in stored order and never permutes:

```js
(q.choices || []).forEach(function (c, j) {
  html += '<label class="choice"><input type="radio" name="q' + i + '" value="' + j + '">…
```

`js/flashcards.js` **does** define a Fisher–Yates `shuffle` at line 31, but applies
it only to the deck (`line 118: deck = shuffle(currentPool())`); line 91 paints
`item.choices` in stored order and line 93 reveals `item.choices[item.answer]`. So
the learner-facing harm the finding describes is real: in both surfaces the correct
option is always the first radio / first `<li>`.

**(iii) It is systemic, not local to this module.** I surveyed every question bank
part myself (`answer: 0` count / total):

```
41/41  module-fc-integration            55/55  module-y1-mathematical-foundations
47/54  module-fc-multivariable          55/55  module-y1-probability-and-statistics
49/54  module-fc-optimisation           40/40  module-y2-corporate-finance-and-capital-markets
55/55  module-fc-probability            40/40  module-y2-econometrics-1
56/56  module-fc-statistical-inference  55/55  module-y2-econometrics-2
                                         3/55  module-y2-machine-learning
                                        15/55  module-y2-operations-research
61/61  module-y3-financial-engineering  14/55  module-y3-derivatives-and-structured-products
                                        10/55  module-y3-investment-and-portfolio-management
```

Ten of fifteen banks are 100% index-0 — a wider set than the four the verifier
listed (they missed the four `module-fc-*` banks and `module-y3-financial-engineering`).

### Verdict and reasoning

The finding is factually accurate and the impact is real, but it is **not a content
defect in this module** and must not be fixed here:

1. **Nothing in the file is wrong.** Every question, every distractor and every
   answer index is correct. There is no incorrect statement to repair.
2. **No minimal edit exists.** A content fix means 55 coordinated permutations of
   `choices` plus 55 matching `answer` rewrites — a bulk rewrite of a data file,
   the opposite of the minimal-edit discipline this audit imposes, and high-risk
   (each permutation can silently decouple `answer` from the correct string).
3. **A content fix here would not fix the stated impact.** Nine other banks would
   remain 100% index-0, so "always pick A" still scores near-100% platform-wide.
   Fixing one module of ten makes the platform *less* consistent, not more.
4. **The cheap, complete, genuinely minimal remedy is in `js/`.** A choice-level
   permutation at render time in `js/quiz.js` and `js/flashcards.js` (which already
   owns a `shuffle` helper) removes the harm across all ten banks in one change and
   requires zero content edits. Under this audit's taxonomy that is where the
   operative fault sits: `tooling-defect — the real fault is in a tool under tools/
   or js/, not in content`.

Honest caveat on the bucket: this is the one classification in the batch that is
arguable. One can defend calling it an authoring defect instead (the renderer is
not itself *broken* — it faithfully renders what it is given, and a well-distributed
bank would render fine). What is not arguable is the disposition: **no edit to
`data/parts/module-y2-econometrics-2.qbank.js` should be made in this fix pass**,
and any remedy must be a platform-level decision. If a shuffle is added in `js/`,
note that it must permute `choices`, `answer` and `patterns[]` together, since
`docs/content-guide.md` ties `patterns[i]` to choice index `i`.

**Minimal edit:** none in content.

---

## A6-ECONOM-002 — Harvey–Leybourne–Newbold factor at h = 4

**Severity:** low
**File:** `content/year-2/econometrics-2/lesson-05-forecasting-evaluation.html`, line 691
**Classification: confirmed-defect**

### What is actually on disk now

Solution 4, part (d) (single occurrence in the file; the exercise at line 646 fixes
`H = 144` and part (d) sets `h = 4`):

> The Harvey&ndash;Leybourne&ndash;Newbold factor also changes, to
> `\(\sqrt{(144+1-8+12/144)/144}=\sqrt{137.083333/144}=0.975767\)`.

The formula is stated twice elsewhere on the same page (l. 443, l. 629) as
`\(\sqrt{(H+1-2h+h(h-1)/H)/H}\)`, so the intended computation is unambiguous.

### My independent computation

From the page's own premises `H = 144`, `h = 4`:

```python
H, h = 144, 4
inner = H + 1 - 2*h + h*(h-1)/H     # 137.08333333333334   (page prints 137.083333 — correct)
inner/H                             # 0.9519675925925927
math.sqrt(inner/H)                  # 0.9756882660935268
```

Decimal cross-check at 40 digits: `0.9756882660935267149066…`.
Rounded to six decimal places: **0.975688**.

Using the page's own displayed rounded numerator instead:
`math.sqrt(137.083333/144) = 0.9756882649072797` → still **0.975688**.

Reverse check on the printed value: `0.975767**2 * 144 = 137.105458…`, which
corresponds to no quantity in the problem. It is a transcription error, not an
alternative convention.

### Verdict

**Confirmed.** The printed `0.975767` is wrong from the fourth decimal (0.97577 vs
0.97569). The intermediate `137.083333/144` immediately preceding it is correct, so
only the square root is mistyped. Every route I tried gives 0.975688. No verdict on
the page depends on it — part (d) is descriptive and the factor is not used further
— hence low severity.

### Exact minimal edit

File: `content/year-2/econometrics-2/lesson-05-forecasting-evaluation.html`
(old string occurs exactly once; verified with `grep -c`)

```
old: =\sqrt{137.083333/144}=0.975767
new: =\sqrt{137.083333/144}=0.975688
```

### Adjacent observation (NOT part of this finding — do not fix under this id)

While reading the surrounding solution I noticed two last-digit issues in part (b)
of the same solution, line 689, which the verifier did not report and which are
outside the scope of A6-ECONOM-002:

- the page prints `\(\sqrt{143/144}=0.996523\)`; I get
  `math.sqrt(143/144) = 0.9965217285917832`, which rounds to **0.996522** at six
  decimal places, so the printed digit is one too high;
- the page then prints `\(\mathrm{DM}^{*}=-1.660872\)`; full precision is
  `-1.6608695476529719` → **-1.660870**. The printed `-1.660872` is exactly
  `-1.666667 × 0.996523`, i.e. it is internally consistent with the page's own
  (slightly rounded-up) factor and with the platform's "carry the displayed value
  forward" habit.

Neither changes the verdict (`|DM*| < 1.9769` either way). Flagged for the record
only; I make no classification and recommend no edit for them here.

---

## A6-ECONOM-003 — Ljung–Box Q(4) in the lesson-02 checkpoint

**Severity:** low
**File:** `content/year-2/econometrics-2/lesson-02-ar-ma-arma-box-jenkins.html`, lines 517–518
**Classification: confirmed-defect**

### What is actually on disk now

Line 517:

> (a) The terms `\(\hat r_k^{2}/(n-k)\)` are `\(0.0025/149=0.000016779\)`,
> `\(0.0009/148=0.000006081\)`, `\(0.0004/147=0.000002721\)` and
> `\(0.0016/146=0.000010959\)`; the sum is `\(0.000036540\)`. With
> `\(n(n+2)=150\times152=22{,}800\)`, `\(Q(4)=22{,}800\times0.000036540=0.833118\)`.

Line 518:

> (b) Degrees of freedom `\(m-p-q=4-1-0=3\)`. Since `\(0.833118&lt;7.814728\)`, the
> null of no remaining autocorrelation is not rejected; the p-value is 0.8415.

(The `&lt;` on line 518 is already correctly escaped — FIX-01 state is clean here.)

### My independent computation

Premises from the lab: `r = [0.05, -0.03, 0.02, 0.04]`, `n = 150`, `m = 4`.

```python
terms = [r[k-1]**2/(n-k) for k in range(1,5)]
# 1.6778523489932888e-05, 6.081081081081081e-06, 2.72108843537415e-06, 1.0958904109589042e-05
#   -> 0.000016779, 0.000006081, 0.000002721, 0.000010959   (all four printed terms correct)
sum(terms)          # 3.653959711597716e-05  -> 0.000036540 as printed, correct
150*152             # 22800, correct
150*152*sum(terms)  # 0.8331028142442792   -> 0.833103 at 6 dp
22800*0.000036540   # 0.833112             (carrying the displayed rounded sum forward)
```

The printed `0.833118` matches neither route. I also swept the plausible alternative
denominator conventions to make sure no reading of the formula produces it:

```
n-k   = 149,148,147,146  ->  Q = 0.833103   (the standard Ljung–Box, and what the page states)
n-k+1 = 150,149,148,147  ->  Q = 0.827503
n-k-1 = 148,147,146,145  ->  Q = 0.838779
all n = 150,150,150,150  ->  Q = 0.820800
Box–Pierce  n*sum(r^2)   ->  Q = 0.810000
```

None gives 0.833118. Working backwards, `0.833118 / 22800 = 3.654026e-05`, which is
not the sum of the four printed terms.

Verdict-independence check (my own, with `scipy.stats.chi2`):
`chi2.ppf(0.95, 3) = 7.8147279032511765` — matches the page's `7.814728`; and
`1 - chi2.cdf(0.833103, 3) = 0.84153398` vs `1 - chi2.cdf(0.833118, 3) = 0.84153034`,
so the quoted p-value `0.8415` is right either way.

### Verdict

**Confirmed.** Every input on the line is correct and only the final product is
wrong. `0.833103` is the mathematically correct Ljung–Box statistic and matches the
module's stated convention (lesson 03, l. 204: "Every figure on this page is
displayed to six decimal places but computed in full precision"). Both occurrences
must change together, otherwise line 518's inequality would quote a value the
derivation on line 517 no longer produces.

Note for whoever applies it: after the fix, line 517 will read
`22,800 × 0.000036540 = 0.833103` while multiplying the two *displayed* values gives
0.833112. That is the platform's documented display convention (full-precision
computation, six-decimal display), not a new error — the same trade-off is spelled
out explicitly in lesson 03. The alternative (`0.833112`) would be display-consistent
but is not the correct statistic; I recommend `0.833103`.

### Exact minimal edit

File: `content/year-2/econometrics-2/lesson-02-ar-ma-arma-box-jenkins.html`
Two replacements, each old string occurring exactly once (verified with `grep -c`):

```
old: 0.000036540=0.833118
new: 0.000036540=0.833103
```

```
old: Since \(0.833118&lt;7.814728\)
new: Since \(0.833103&lt;7.814728\)
```

---

## A6-ECONOM-004 — spliced sentence in Solution 3(c)

**Severity:** low
**File:** `content/year-2/econometrics-2/lesson-04-unit-roots-spurious-cointegration.html`, line 654
**Classification: confirmed-defect**

### What is actually on disk now

Line 654, verbatim (single occurrence):

> *(c)* The disequilibrium decays as `\(u_t\approx(1+\alpha_y)u_{t-1}=0.7u_{t-1}\)`,
> so the half-life is `\(\dfrac{\ln0.5}{\ln0.7}=\dfrac{-0.693147}{-0.356675}=1.9434\)`
> periods. **Note the short-run coefficient `\(b_0=0.9\)` exceeds the long-run
> multiplier is not the case here (`\(0.9&lt;1.3333\)`)**, so the adjustment to a
> permanent shift in `\(x\)` is gradual and monotone rather than overshooting.

The `&lt;` is already escaped — FIX-01 is clean in this file (my regex sweep found
zero raw `<` inside `\(…\)` in body text across all three files audited; the only two
hits in lesson-02 are inside a `<script>` block at lines 684/689, where raw `<` is
correct and must not be touched).

### My independent computation

The arithmetic in and around the sentence is correct — I re-derived all of it from
the ARDL given in part (a), `y_t = 0.4 + 0.7 y_{t-1} + 0.9 x_t - 0.5 x_{t-1} + ε_t`:

```python
b0 = 0.9                       # short-run coefficient, matches the stated model
beta = (0.9-0.5)/(1-0.7)       # = 1.3333333333333335   long-run multiplier, matches "1.333333"
0.9 < beta                     # True   -> the parenthetical (0.9 < 1.3333) is correct
math.log(0.5)/math.log(0.7)    # = 1.9433582098747315 -> "1.9434" correct
math.log(0.5), math.log(0.7)   # = -0.6931471805599453, -0.35667494393873245
                               #   -> "-0.693147", "-0.356675" both correct
```

So this is not an arithmetic defect. The defect is that the sentence splices two
mutually exclusive constructions:

- "Note the short-run coefficient `b_0 = 0.9` **exceeds the long-run multiplier**" — an assertion, and
- "…**is not the case here**" — a negation of some unnamed proposition,

with no `that`, no comma and no subject for the second clause. As written the
sentence has no grammatical parse, and the two candidate readings ("overshooting
occurs" / "overshooting does not occur") are **opposites**. The trailing clause
("gradual and monotone rather than overshooting") and the parenthetical
(`0.9 < 1.3333`) both establish the intended meaning: `b_0` does *not* exceed `β`,
so there is no overshooting. This is the single sentence carrying the economic
reading of the part, inside a model solution.

### Verdict

**Confirmed.** Not a wording preference: the sentence is unparseable and admits two
opposite readings in a model answer. The substantive conclusion is correct, so the
fix touches only the broken clause and leaves the maths, the parenthetical and the
trailing clause untouched.

### Exact minimal edit

File: `content/year-2/econometrics-2/lesson-04-unit-roots-spurious-cointegration.html`
(old string occurs exactly once; verified with `grep -c`)

```
old: Note the short-run coefficient \(b_0=0.9\) exceeds the long-run multiplier is not the case here
new: Note that the short-run coefficient \(b_0=0.9\) does not exceed the long-run multiplier here
```

Deliberately preserved: the escaped `(\(0.9&lt;1.3333\))` parenthetical immediately
after, and the "so the adjustment … rather than overshooting" clause. No ids, KaTeX
delimiters or structure are touched.

---

## Audit hygiene notes

- No file in the repository was modified by this audit except this report.
- `tools/build.py` was not run. No write-capable tool was invoked.
- FIX-01 (raw `<` → `&lt;` inside KaTeX) verified clean in all three lesson files
  in scope; the two apparent hits in `lesson-02` are inside a `<script>` block and
  are correct as-is.
- Line numbers quoted above were located by content (`grep`), then confirmed
  against the current file on disk.
