# A6 reproduction audit — scope `econ1-additions`

Independent reproduction of 8 findings. Read-only pass: **no content, data, js or tool file was
modified.** Every number below was recomputed from the question's own premises with `python3`;
none of the verifier's arithmetic was copied. Line numbers were re-derived from the current disk
state by content search, not trusted from the findings.

Files in scope (current disk state, line counts):

| File | Lines |
|---|---|
| `content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-out.html` | 584 |
| `data/parts/module-y2-econometrics-1.qbank.js` | 249 |
| `data/parts/assessments-y2-econometrics-1-extra.js` | 103 |

**FIX-01 pre-check.** All three files scan clean for raw `<` inside KaTeX; the lesson file carries
3 `&lt;` escapes (Python `< 1e-10` comparisons inside `<pre><code>` at lines 322, 327 and the
positive-definiteness inequality at line 113). None of the 8 findings is a FIX-01 finding, so
FIX-01 did not pre-empt any of them.

## Summary

| id | severity | classification | one line |
|---|---|---|---|
| A6-ECON1A-001 | medium | **confirmed-defect** | lesson quiz Q3 distractor is true under this document's own sense of "included" |
| A6-ECON1A-002 | medium | **confirmed-defect** | qbank Q25 distractor is unambiguously true, and the item's own `explain` says so |
| A6-ECON1A-003 | medium | **tooling-defect** | 47/47 keyed to index 0 reproduced; no renderer shuffles; impact overstated 47→7 |
| A6-ECON1A-004 | low | **confirmed-defect** | reciprocal factors confirmed — but the fix belongs at line 201, not 431 |
| A6-ECON1A-005 | low | **confirmed-defect** | `z1` is drawn once; its sample variance is constant across all five rows |
| A6-ECON1A-006 | low | optional-improvement | overlap is real but no header claim is falsified and no minimal edit exists |
| A6-ECON1A-007 | low | optional-improvement | both statements verified true and mutually consistent |
| A6-ECON1A-008 | low | optional-improvement | line 123 is internally consistent and self-disambiguating |

---

## A6-ECON1A-001 — lesson quiz Q3, choice 2

**Severity:** medium · **Classification: confirmed-defect** · confidence medium-high

### What is on disk now

`content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-out.html`, quiz
`y2-econometrics-1-l09-check`, question 3, **line 528–532** (finding said 529 — close):

```
"q": "Frisch-Waugh-Lovell says the multiple-regression coefficient on \\(x_1\\) equals the coefficient from regressing:",
"choices": ["the residuals of \\(y\\) on the other regressors, against the residuals of \\(x_1\\) on the other regressors",
            "\\(y\\) on \\(x_1\\) alone",
            "the residuals of \\(y\\) on the other regressors, against \\(x_1\\) itself, with the other regressors still included",
            "\\(x_1\\) on \\(y\\), inverted"],
"answer": 0,
"patterns": [null, "notation-misread", "notation-misread", "notation-misread"],
```

### My independent computation

The choice is grammatically ambiguous, so I tested **both** parses on the same design
(`default_rng(1234)`, n = 300, intercept + `x1` + two controls each carrying `0.6*x1`):

```
beta1 (full regression)                                   1.9458325490121764

READING A — "the other regressors still included [in the regression]":
    regress  M_W y   on  [1, x1, C] ; coefficient on x1   1.9458325490121777   <- agrees to 15 s.f.

READING B — "the other regressors still included [in x1]", i.e. x1 not residualised:
    regress  M_W y   on  [1, x1]    ; coefficient on x1   1.0347689906211970   <- FALSE
    check: beta1 x (1 - R2_aux), R2_aux = 0.468213     =  1.0347689906211970
```

Other choices, same design, for completeness: choice 0 = 1.9458325490121755 (correct, as keyed);
choice 1 (short regression) = 1.6611483725187355; choice 3 = 3.556414634339984.

Reading A is exact because `M_W` is idempotent: the FWL coefficient inside that regression is
`x̃₁'M_W ỹ / (x̃₁'x̃₁) = x̃₁'M_W M_W y / (x̃₁'x̃₁) = x̃₁'y / (x̃₁'x̃₁) = β̂₁`.

### Verdict and reasoning

The verifier's numeric claim reproduces exactly, but they did not surface the ambiguity, which is
the whole substance of the item. The deciding evidence is **this document's own vocabulary**:

- lesson line 202: "…the coefficient matrix from regressing the omitted \\(X_2\\) on the **included** \\(X_1\\)"
- qbank line 215: "…(auxiliary slope of the omitted on the **included**)"

In both places "included" is the standard term of art for *in the regression*. Under that — the
reading a careful learner will take — choice 2 is a true statement of a less familiar FWL variant
and agrees with the keyed answer to 15 significant figures. The item then has two correct answers
and penalises the strongest students.

The author almost certainly intended reading B (the `explain` teaches the mirror fact, "residualising
\\(y\\) is not strictly necessary — regressing raw \\(y\\) on \\(\\tilde x_1\\) gives the same slope",
so the intended lesson is that residualising *x₁* is the non-optional half). The defect is therefore
one word, not the pedagogy. I keep the verifier's proposed wording because it is the minimal change
that forces reading B, and it leaves `answer: 0` and the `patterns` array untouched.

### Minimal edit

File: `content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-out.html` (anchor occurs once)

```
old: against \\(x_1\\) itself, with the other regressors still included
new: against \\(x_1\\) itself, with the other regressors dropped
```

---

## A6-ECON1A-002 — qbank retrieval Q25, choice 2

**Severity:** medium · **Classification: confirmed-defect** · confidence high

### What is on disk now

`data/parts/module-y2-econometrics-1.qbank.js`, **lines 129–133** (finding said 129–133 — exact):

```js
{ q: "The Frisch–Waugh–Lovell theorem states that the multiple-regression coefficient on \\(x_2\\) equals the slope from:",
  choices: ["Regressing the residuals of \\(y\\) on the other regressors against the residuals of \\(x_2\\) on the other regressors",
            "Regressing \\(y\\) on \\(x_2\\) alone",
            "Regressing \\(y\\) on the residuals of \\(x_2\\), without residualising \\(y\\)",
            "Regressing the residuals of \\(x_2\\) on \\(y\\)"],
  answer: 0,
  explain: "... (Residualising only \\(x_2\\) also reproduces the coefficient, because the residual
            maker is idempotent and symmetric, but the symmetric statement is the one to remember
            and the one that makes the standard errors work out.) ..."
```

### My independent computation

`default_rng(99)`, n = 250, `X1` = intercept + three controls each carrying `0.5*x2`:

```
full beta on x2                              1.7394520717114128
choice 0: ytilde ~ 1 + x2tilde               1.7394520717114141   (keyed correct)
choice 1: y ~ 1 + x2 alone (short)           1.4974325760862532   (false, as intended)
choice 2: RAW y ~ 1 + x2tilde                1.7394520717114135   <- TRUE, agrees to 15 s.f.
choice 3: x2tilde ~ 1 + y                    0.1627720153171443   (false, as intended)
```

The intercept does not rescue the distractor: `x̃₂` has mean zero (X₁ contains the constant), so
with or without an intercept the slope is `x̃₂'y/(x̃₂'x̃₂) = x̃₂'M₁y/(x̃₂'x̃₂) = β̂₂`. Both variants
printed above (1.739452071711414 without intercept, …135 with) equal β̂₂.

Proposed replacement distractor, same design — the mirror, residualising `y` only:

```
ytilde ~ 1 + RAW x2                          1.1299479562227897   <- FALSE
   = beta2 x (1 - R2_aux), R2_aux = 0.3504 =  1.1299479562227888
   35.04% away from beta2
```

### Verdict and reasoning

Fully confirmed and the sharper of the two FWL cases: unlike 001 there is no ambiguity to argue
about, and the item's own `explain` states in parentheses that the distractor is true while the
grader still marks it wrong. Two of four choices are correct.

I depart from the verifier's suggested replacement ("…after also residualising the other regressors
on each other", which is opaque) in favour of the mirror statement, which is a shorter edit, is a
genuine `notation-misread` trap, and is the exact error the surrounding lesson warns about. The
`explain`'s parenthetical remains a true and useful refinement after the edit; no other field changes.

### Minimal edit

File: `data/parts/module-y2-econometrics-1.qbank.js` (anchor occurs once)

```
old: "Regressing \\(y\\) on the residuals of \\(x_2\\), without residualising \\(y\\)"
new: "Regressing the residuals of \\(y\\) on \\(x_2\\), without residualising \\(x_2\\)"
```

---

## A6-ECON1A-003 — every new MC answer keyed to index 0

**Severity:** medium · **Classification: tooling-defect** · confidence high on facts, impact restated

### What is on disk now — all counts recomputed by me

```
data/parts/module-y2-econometrics-1.qbank.js         40 MC items, 40 x "answer: 0"   (0 others)
data/parts/assessments-y2-econometrics-1-extra.js     4 MC items,  4 x "answer: 0"
content/.../lesson-09-matrix-ols-partialling-out.html  3 MC items,  3 x '"answer": 0'
                                                     -----------------------------
                                                     47 MC items, 47 keyed to index 0
```

Platform-wide baseline, recomputed from `data/generated.js`:

```
answer index:  0 -> 750    1 -> 201    2 -> 86    3 -> 29     (total 1066)
                  70.4%
```

The finding's 750/1066 is exact. This batch runs at 100% against a 70.4% platform baseline.

Renderer check — I grepped the whole of `js/`:

```
grep -rn "shuffle|Math.random" js/
  js/flashcards.js:31,34,58,118,121   <- shuffles DECK ORDER only, never a choices array
  (nothing in js/quiz.js, js/tests.js, js/onboarding.js, js/render.js)
```

`js/quiz.js:76` renders `q.choices` with a bare `forEach` in source order:

```js
(q.choices || []).forEach(function (c, j) {
  html += '<label class="choice"><input type="radio" name="q' + i + '" value="' + j + '"><span>' + c + '</span></label>';
});
```

### Where I disagree with the verifier — the impact is 7 items, not 47

I traced how each of the three item sets actually reaches a learner:

- **3 lesson-quiz items** → `js/quiz.js` `renderQuiz` → radio buttons, scored, `EFDS.progress.saveQuiz`. **Exploitable.**
- **4 module-test items** → `js/render.js:508` `EFDS.quiz.inject(slot, d.quiz, …)` → same `js/quiz.js` path, `mode: "exam"`. **Exploitable.**
- **40 qbank items** → consumed only by `js/flashcards.js:25` (`md[mid].questions`). Rendered at
  `js/flashcards.js:91` as a review card: the stem, choices as a plain `<ul>` (no radios, no
  `value=` indices), then a `<details>` "Show answer" disclosure. **There is nothing to click and
  no score.** The finding's sentence "a learner who always clicks the first option scores 100% on
  every new MC item in this module without reading" is not true of these 40.

So the scored exposure is 7/7 at index 0 — still a real signal (probability 4⁻⁷ ≈ 1/16384 under
random keying), but an order of magnitude smaller than stated. For the 40 qbank items the residual
harm is cueing: the correct option is always the first bullet in the review list.

### One correction to the finding's own evidence

The finding names three position-referential `explain` strings (qbank lines 112, 149, 176). There
are **four** — it missed **line 72**: *"Option 4 would require the regressor in logs as well."*
Any shuffling remedy must handle all four.

### Verdict and reasoning

The facts reproduce completely; the classification does not follow the verifier's recommendation.

- No individual content file is *wrong* — every item's keyed answer is the correct one.
- No minimal edit exists. The proposed remedy (permute ~35 of 47 choice arrays, re-index `answer`,
  move the `null` entry in each `patterns` array, re-word four `explain` strings) is a large
  restructuring, and it is not durable: the next authored batch reintroduces the bias.
- The reproducible failure mode exists **because `js/quiz.js` renders authored order with no
  randomisation**. A shuffle at render time fixes all 1066 platform items at once at zero content cost.

Hence tooling-defect. **Blocker to note before anyone acts on it:** a naive shuffle in `js/quiz.js`
would corrupt the four position-referential `explain` strings above (and any others platform-wide);
those must be de-positioned first, or the shuffle must be seeded per-item and applied to the
`explain` text too. Out of scope for this audit and out of my read-only remit — documented, not fixed.

### Minimal edit

None. Not a content defect.

---

## A6-ECON1A-004 — reciprocal degrees-of-freedom factors

**Severity:** low · **Classification: confirmed-defect** · confidence high — **but the verifier fixed the wrong line**

### What is on disk now

Three statements of the same claim, all located by content search:

- **line 201** (FWL corollary 2): "A two-step regression run naively in software reports standard
  errors that are **too small, by the factor \\(\sqrt{(n-k)/(n-k_1)}\\)** — negligible with three
  controls, serious with three hundred fixed effects."
- **line 346** (Block 2 commentary): "…the degrees-of-freedom correction, worth 1.01% here with
  three controls…, since **the ratio is \\(\sqrt{(n-1)/(n-k)}\\)**."
- **line 431** (second trap box): "…packages that forget this report standard errors that are
  **too small by \\(\sqrt{(n-k_1)/(n-k)}\\)**."

### My independent computation

I re-ran Block 2 verbatim from the page (`np.random.default_rng(20260804)`, n = 200, k = 5,
second stage k₁ = 1) and reproduced every printed digit:

```
full coefficient on xa : 2.047035949995     [page: 2.047035949995]  OK
FWL two-step           : 2.047035949995     [page: 2.047035949995]  OK
se_correct             = 0.187071           [page: 0.187071]        OK
se_naive               = 0.185181           [page: 0.185181]        OK
understated by 1.01%                        [page: 1.01%]           OK

REALISED  se_naive / se_correct = 0.9898987309252584
REALISED  se_correct / se_naive = 1.0102043459185972

sqrt((n-k)/(n-k1)) = sqrt(195/199) = 0.9898987309252585    <- line 201's factor
sqrt((n-k1)/(n-k)) = sqrt(199/195) = 1.0102043459185970    <- line 431's factor
sqrt((n-1)/(n-k))  = sqrt(199/195) = 1.0102043459185970    <- line 346's factor
```

### Verdict and reasoning

The inconsistency is real: lines 201 and 431 attach reciprocal factors to the identical phrase
"standard errors that are too small by …". A learner cannot hold both. Confirmed defect.

But the verifier's recommended fix — rewrite line 431 to match line 201 — is backwards, on two
independent grounds:

1. **The page's own convention.** Line 346 states the factor as `√((n-1)/(n-k))`, which with k₁ = 1
   *is* `√((n-k₁)/(n-k))` — numerically 1.0102, identical to line 431. So lines 346 and 431 already
   agree with each other, and line 201 is the lone outlier. Changing 431 would leave the page 1-for-2.
2. **Standard English.** "Too small by a factor of N" means the true value is N times the reported
   one. Under that reading line 431 (N = 1.0102 > 1) is correct and line 201 (N = 0.9899 < 1) says
   the correct SE is *smaller* than the naive one — the wrong direction. Line 201 is only defensible
   under a "the ratio naive:correct is 0.99" reading that its own phrase "too small **by**" does not
   support.

So the single minimal edit is at line 201, and it brings all three statements into agreement.

### Minimal edit

File: `content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-out.html` (anchor occurs once)

```
old: too small, by the factor \(\sqrt{(n-k)/(n-k_1)}\)
new: too small, by the factor \(\sqrt{(n-k_1)/(n-k)}\)
```

Line 431 must be left alone.

---

## A6-ECON1A-005 — "the sample variance of z₁ also fluctuates"

**Severity:** low · **Classification: confirmed-defect** · confidence high

### What is on disk now

`content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-out.html` **line 408**, the paragraph
after the Block 4 collinearity table:

> "The predicted factor is \\(\sqrt{\mathrm{VIF}}\\), and \\(\sqrt{7133.74} = 84.5\\) against the
> realised \\(77.5\\): the two differ because \\(s^2\\) **and the sample variance of \\(z_1\\)** also
> fluctuate from design to design, but the mechanism is unmistakable."

The generating code is directly above, **line 382**: `z1 = rng4.normal(size=n4)` sits **outside**
the `for rho in […]` loop that begins at line 386.

### My independent computation

I re-ran Block 4 verbatim (`np.random.default_rng(2026)`, n = 200) and reproduced the printed table
exactly:

```
  corr(x1,x2)      VIF    SE(b1)   ratio       s^2         SST1
      0.0416     1.00    0.0696    1.00    1.15246    238.25561
      0.5292     1.39    0.0797    1.15    1.09056    238.25561
      0.9292     7.32    0.1791    2.57    1.04357    238.25561
      0.9917    60.43    0.5343    7.68    1.12574    238.25561
      0.9999  7133.74    5.3950   77.50    0.97211    238.25561
```

(Page prints 0.0416 / 1.00 / 0.0696 / 1.00 / 1.272e+00 … 0.9999 / 7133.74 / 5.3950 / 77.50 /
2.875e+04 — every value matches.)

```
SST1 = 238.2556137128721 in EVERY row  ->  set of distinct SST1 values has size 1
sample variance of z1 = 1.1972643905169453, constant

realised SE ratio          = 77.50432730483112
sqrt(VIF_last) alone       = 84.46148772321827   <- the page's "84.5"
VIF_base                   = 1.001734888413061   (baseline row is not exactly orthogonal)
sqrt(VIF_last / VIF_base)  = 84.38831728817026
sqrt(s2_last / s2_base)    = 0.9184248459426202
product                    = 77.50432730474472   <- reproduces the realised 77.5043
```

### Verdict and reasoning

Confirmed. `z₁` is drawn once, before the loop; only `z₂` and the noise are redrawn each iteration.
`SST₁` is bit-identical in all five rows, so the named cause "the sample variance of \\(z_1\\)"
contributes **exactly nothing**, and a learner who checks it will find the quantity invariant. Half
the sentence is right (`s²` genuinely fluctuates, contributing the 0.9184 factor); half is false.

I take a smaller edit than the verifier. Their replacement swaps in the baseline-VIF explanation
(84.46 → 84.39), which is true but accounts for only 0.09% of a 8.2% gap; the dominant term is the
`s²` fluctuation they would drop from the prose. Simply deleting the false clause leaves a sentence
that is accurate and quantitatively sufficient: 84.46 × 0.9184 = 77.57 against the realised 77.50.
Deleting is also the smaller diff and touches no numbers.

### Minimal edit

File: `content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-out.html` (anchor occurs once)

```
old: because \(s^2\) and the sample variance of \(z_1\) also fluctuate from design to design
new: because \(s^2\) also fluctuates from design to design
```

---

## A6-ECON1A-006 — statsmodels `add_constant` item appears twice

**Severity:** low · **Classification: optional-improvement** · confidence high

### What is on disk now

`data/parts/module-y2-econometrics-1.qbank.js` **lines 178–182**:

> "In statsmodels, sm.OLS(y, X).fit() is run with X taken straight from a DataFrame of regressors.
> What has been forgotten?" — answer "sm.add_constant(X) — statsmodels does not add an intercept
> automatically, so the model is forced through the origin"; distractors include "Setting
> cov_type='HC1'…" and "Converting the DataFrame to a NumPy array…".

`data/parts/assessments-y2-econometrics-1-extra.js` **lines 69–74** (module test Q9):

> "LESSON 7. A script runs sm.OLS(y, X).fit() with X taken straight from a DataFrame of three
> regressors, and the reported \\(R^{2}\\) is suspiciously high while the residuals do not sum to
> zero. The most likely cause is:" — answer "sm.add_constant(X) was omitted, so the model was fitted
> through the origin…"; distractors include "The standard errors were left at their classical
> setting" and "The DataFrame should have been converted to a NumPy array first".

The overlap the finding describes is real: same tested fact, same keyed answer, 2 of 4 distractors
substantively shared, and the `explain` fields share the "Unlike R's formula interface…" sentence.

### My independent checks

**1. Neither header claim is falsified.** I read both headers literally.

- qbank header (lines 1–9): "*that base part and every existing lesson quiz are untouched and none
  of **their** items is repeated here*". "Their" = the base part and existing lesson quizzes. The
  module test is new in the same batch and is not referenced.
- assessments header (lines 1–11): "*Distinct in every question from y2-econometrics-1-exam,
  y2-econometrics-1-ps1, ps-ols-inference, ps-causal-thinking and every lesson quiz*". The qbank is
  `EFDS.moduleData[…].questions` — a drill bank, not a lesson quiz, and not on the list.

So the finding's "the file header claims…" premise does not hold against the actual text.

**2. The tool-coverage claim is true but not the operative fault.** I confirmed `tools/build.py`
routes `module-*.js → data/generated.js` (line 20) and `assessments-*.js → data/assessments.js`
(line 29), and that `grep -c "EFDS.assessments" data/generated.js` returns **0**. So
`tools/check_duplicates.py`, which reads only `generated.js`, genuinely cannot see the module test.

But extending its coverage would not catch this pair. The tool requires **exact equality** of
normalised strings. I ran its own `norm()` on both stems:

```
norm A: in statsmodels sm ols y x fit is run with x taken straight from a dataframe of regressors what has been forgotten
norm B: lesson 7 a script runs sm ols y x fit with x taken straight from a dataframe of three regressors and the reported r 2 is suspiciously high while the residuals do not sum to zero the most likely cause is
EQUAL under check_duplicates.norm()?  -> False
Jaccard token overlap                 -> 0.326
```

So this is not a tooling-defect either: no reachable configuration of the existing tool flags it.

**3. The items are not actually the same task.** The qbank item is recall ("what has been
forgotten?"); the test item is diagnosis from two named symptoms (inflated R², residuals not summing
to zero) and its `explain` is marked for 3 marks across those two symptoms. Different cognitive
demand, even though recognition is easy for anyone who drilled the bank.

### Verdict and reasoning

Nothing on disk is wrong. Both items are correct, both are correctly keyed, no documented invariant
is violated, and no tool is failing at a job it claims. Whether a cumulative test may re-test a fact
the drill bank covers is a legitimate assessment-design preference — arguably it *should*.

The improvement the finding wants (re-key Q9 to a different lesson-7 failure, e.g. an index
misalignment between `y` and `X` after `dropna`) is worth doing, but it is a full rewrite of a
question, its four choices, its `patterns` array and its mark-scheme `explain` — the opposite of a
minimal edit. Per the audit rules, optional-improvement items are not to be fixed.

### Minimal edit

None. Do not fix.

---

## A6-ECON1A-007 — 499 vs 500 firm dummies

**Severity:** low · **Classification: optional-improvement** · confidence high

### What is on disk now

Lesson confidence check Q5, **line 540**, choice 0:

> "The slope equals that from including **499** firm dummies, but the residual variance must be
> computed with the degrees of freedom the dummies would have consumed"

its `explain` (line 543): "…the two-step route does not know it has spent **500 parameters**…"

qbank calculation Q2, **lines 207–210**, choice 0:

> "The slope equals the coefficient from including **500** firm dummies, by Frisch–Waugh–Lovell —
> but the degrees of freedom must be adjusted by hand, or the standard errors will be too small"

its `explain`: "…the de-meaned regression thinks it estimated one coefficient when **500 group
means** were also fitted…"

### My independent computation

Small stand-in (G = 6 firms, T = 4, `default_rng(7)`, regressor deliberately correlated with the
firm effects):

```
(a) G-1 = 5 dummies + intercept   -> slope 1.347589349498505   (FE parameters: 6)
(b) G   = 6 dummies, no intercept -> slope 1.347589349498506   (FE parameters: 6)
(c) within / de-meaned            -> slope 1.347589349498505
all three identical to 1e-12: True

(d) G dummies AND an intercept: rank(X) = 7 of 8 columns -> rank-deficient (the trap)
```

### Verdict and reasoning

The verifier's own text already concedes the decisive point — "both are correct under their implicit
conventions" — and my computation confirms it: the within estimator, LSDV with (G−1) dummies plus an
intercept, and LSDV with G dummies and no intercept all return the **same** slope to machine
precision. Neither statement is false.

Both items are also internally consistent on the parameter count, which is the part that actually
matters for the taught point (the degrees-of-freedom correction): the lesson choice says 499 dummies
and its `explain` says 500 parameters (499 + intercept ✓); the qbank choice says 500 dummies and its
`explain` says 500 group means (500 + no intercept ✓). Neither can mislead a learner into the
dummy-variable trap, because neither mentions an intercept alongside 500 dummies — case (d), which
the lesson correctly flags at line 423 and the qbank tests at line 74.

What remains is a cross-item cosmetic mismatch that a learner meeting both might pause over. Adding
"(alongside the intercept)" / "(with no separate intercept)" would be a genuine readability gain.
That is an improvement, not a correction.

### Minimal edit

None. Do not fix.

---

## A6-ECON1A-008 — SST/SSE/SSR versus TSS/ESS/RSS

**Severity:** low · **Classification: optional-improvement** · confidence high

### What is on disk now

Lesson **line 123**:

> "…taking \\(b\\) to be the coefficient vector of the intercept-only model gives
> \\(\mathrm{SST} = \mathrm{SSE} + \mathrm{SSR}\\), which is where \\(R^2 = \mathrm{SSE}/\mathrm{SST}\\)
> comes from."

qbank **line 35**: `choices: ["TSS = ESS + RSS", …]`. Module test Q6, **line 55**: "the restricted
model has RSS = 200".

### My independent checks

**Convention audit across the whole module** (`grep -o` counts per file):

```
content/year-2/econometrics-1/lesson-03-multiple-regression-ovb.html   SSR x12  SST x3
content/year-2/econometrics-1/lesson-04-inference.html                 SSR x8
content/year-2/econometrics-1/lesson-06-heteroskedasticity.html        SSR x3
content/year-2/econometrics-1/lesson-07-python-implementation.html     SSR x20
content/year-2/econometrics-1/lesson-09-...html                        SSR x6  SST x16  SSE x2
```

So the *prose* convention SSR = residual, SST = total is established across five lessons and
43 prior uses, and lesson 9 conforms: line 201 "The two-step regression's SSR is right (it equals
\\(e'e\\))" and line 421 "a residual sum of squares printed as 87.0000…". `SSE` appears **only** in
line 123, twice.

**The data-layer convention is pre-existing, not introduced by this batch:**

```
data/parts/module-y2-econometrics-1.js:100     "R^2 = ESS/TSS = 1 - RSS/TSS"     (base part)
data/parts/assessments-y2-econometrics-1.js:98 "ESS = 90-36 = 54 and R^2 = 54/90" (existing exam)
data/parts/module-y1-probability-and-statistics.qbank.js:290,317  "TSS = ESS + RSS"
data/parts/assessments-ps-sheets-a.js:131,138  "RSS, TSS and R^2"
```

The new qbank line 35 and the new module-test Q6 therefore match the platform's existing data-layer
vocabulary exactly. Nothing new was introduced there.

**Arithmetic spot-check** of the lesson's own unambiguous numbers: line 172 gives SST = 9+9+1+9+16 = 44
and R² = 1 − 4/44 = 10/11 = 0.9091 ✓ (recomputed: 0.9090909090909091).

### Verdict and reasoning

Line 123 is correct. Under the module's own SSR = residual convention — established 43 times before
lesson 9 and used 6 more times inside it — `SST = SSE + SSR` forces SSE = explained, and
`R² = SSE/SST` is then right. This is the Wooldridge convention throughout.

The verifier's failure mode ("a reader who imports the commoner reading of SSE inverts the R² formula")
does not survive contact with the sentence: the formula `R² = SSE/SST` is given *on the same line*.
Anyone who read SSE as "error" would immediately derive R² = residual/total, which contradicts line 172's
worked R² = 0.9091 and every other R² statement in the module. The text is self-disambiguating.

The remaining observation — that `SSE` is the one acronym never expanded, and that the prose layer
says SSR/SST while the data layer says RSS/TSS/ESS — is a real readability wrinkle, but it is a
**pre-existing platform split** that this batch conformed to on both sides rather than a defect it
created. The verifier's own confidence is medium and they concede "this is a naming hazard, not an
arithmetic error". Spelling the acronyms out once at line 123 would be a genuine improvement.

### Minimal edit

None. Do not fix.

---

## Audit notes

- Every arithmetic and simulation claim above was recomputed in this session with `python3`/numpy
  from the questions' own premises and the lessons' own seeds. Block 2 (`default_rng(20260804)`)
  and Block 4 (`default_rng(2026)`) were re-executed verbatim and reproduce every printed digit of
  the lesson's `expected-output` panes.
- Findings 001 and 002 were tested on independently chosen designs (`default_rng(1234)`,
  `default_rng(99)`), not on the verifier's `default_rng(7)` script.
- All four proposed edit anchors were confirmed to occur **exactly once** in their target file.
- No file was modified. `tools/build.py` and every other writing tool were left unrun.
