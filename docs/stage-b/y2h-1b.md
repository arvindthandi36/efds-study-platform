# Stage B verification — `content/year-2/operations-research.html`

Batch: **y2h-1b** · Page type: module hub · Reviewer: independent subject-matter check
Status before this pass: never independently verified.

READ-ONLY pass. No file was edited; `tools/build.py` was not run.

---

## 1. Method

Every quantity on the page was recomputed from first principles in `python3`, never by
reading the page's own arithmetic:

- **LP worked example and both LP practice problems** — solved by exhaustive vertex
  enumeration built independently from the constraint list (all pairwise constraint
  intersections, each tested for feasibility against every constraint), using exact
  `fractions.Fraction` arithmetic. Cross-checked against `scipy.optimize.linprog`.
- **Minimum-variance portfolio** — solved symbolically with `sympy` (Lagrangian
  differentiated by the CAS, not by hand-copying the page's first-order conditions), then
  cross-checked with a 100,001-point grid search and with the closed-form two-asset
  minimum-variance weight.
- **Lagrange practice problems** — solved symbolically, including the general-`c` value
  function `V(c)` so that `dV/dc` could be verified rather than assumed.
- **Dynamic programming** — backward induction re-implemented from the arc list, for both
  the worked example and the `C1→D = 4` variant, with argmin sets recorded so that claimed
  ties could be confirmed; independently cross-checked by brute-force enumeration of all
  four paths.
- **Embedded quiz** — each of the five questions solved from the stem alone *before* the
  stored `answer`/`explain` fields were read.
- **Executable blocks** — the `pyrunner` block and the newsvendor NumPy block were executed
  verbatim and diffed line-by-line against their `expected-output` blocks. The newsvendor
  simulation was re-run from the stated seed (`default_rng(3)`, 200,000 draws).
- **Definitions and formula sheet** — checked entry by entry against the standard statement
  and against the platform's own lesson pages (`content/year-2/operations-research/lesson-0*.html`).
- **Pattern tags** — every `pattern`/`patterns` id resolved against `data/mistake-patterns.js`
  programmatically, then each distractor judged for whether the tag describes the actual
  misconception.
- **Metadata** — badges, prerequisites, topic slugs, assessment weights and every internal
  link cross-checked against `data/curriculum-years.js` and the filesystem.

---

## 2. Arithmetic: fully clean

**No arithmetic error was found anywhere on this page.** Every number reproduces exactly.
Recorded here so the owner does not have to re-derive them:

### Lesson 1 — LP worked example
Independent vertex enumeration of `max 3x+5y s.t. x≤4, 2y≤12, 3x+2y≤18, x,y≥0` returns
exactly the five vertices the page lists and no others:

| vertex | objective | page |
|---|---|---|
| (0,0) | 0 | 0 ✓ |
| (4,0) | 12 | 12 ✓ |
| (4,3) | 27 | 27 ✓ |
| (2,6) | **36** | **36** ✓ |
| (0,6) | 30 | 30 ✓ |

Optimum 36 at (2,6) ✓. Money check independent of the "hundreds of pounds" scaling:
`2×£300 + 6×£500 = £3,600` ✓. Binding set at (2,6): `2y=12` and `3x+2y=18`; `x=2<4` slack,
so the desk-line shadow price is zero ✓.

The `pyrunner` block was executed verbatim — all six output lines match the
`expected-output` block character for character.

### Lesson 1 practice
1. `max 4x+3y s.t. 2x+y≤10, x+3y≤15`: vertices (0,0)→0, (5,0)→20, (0,5)→15, (3,4)→24.
   Optimum **24** at (3,4) with both constraints binding ✓ (page: 24 at (3,4)) ✓.
2. Formulation `max 7z_A+8z_B s.t. 4z_A+5z_B≤6, z∈{0,1}` ✓. `4+5=9>6` ✓.

### Lesson 2 — minimum-variance portfolio
`sympy` differentiation of `L = 0.04w_A² + 0.10w_B² + 0.04w_Aw_B − λ(w_A+w_B−1)` gives
`∂L/∂w_A = 0.08w_A + 0.04w_B − λ` and `∂L/∂w_B = 0.04w_A + 0.20w_B − λ` — matching the page
exactly, including the cross-term contribution to both derivatives.

Exact solution: `w_A = 4/5`, `w_B = 1/5`, `λ = 9/125 = 0.072`.
Variance `= 9/250 = 0.036` ✓ (page's decomposition `0.0256 + 0.004 + 0.0064` ✓).
`√0.036 = 0.18973665…` → `0.1897` to 4 d.p. ✓, "about 19.0%" ✓.
Asset standard deviations `√0.04 = 0.200` and `√0.10 = 0.31623` → "20% and 31.6%" ✓.
`λ = 2σ_p² = 0.072` ✓ — independently confirmed by differentiating the general-`c` value
function. Positive-definiteness check `0.04×0.10 = 0.004 > 0.02² = 0.0004` ✓.
Grid search over `w_A∈[0,1]` returns argmin `0.8`, min variance `0.036` ✓.

### Lesson 2 practice
1. `x=2, y=1, λ=4`, value `6` ✓.
2. `V(c) = 2c²/3`, `dV/dc = 4c/3 = 4` at `c=3` ✓. Exact `V(3.1) = 961/150 = 6.40666…`
   → `6.4067` to 4 d.p. ✓. Error against the first-order estimate 6.4 is `0.006667`
   → "errs by only 0.0067" ✓. The page's `(3844+1922)/900 = 5766/900` is arithmetically
   correct and equals `961/150` ✓.

### Lesson 3 — dynamic programming
Backward induction re-implemented from the arc list:

- Original (`C1→D = 1`): `V(C1)=1, V(C2)=5`; `V(B1)=min{8,9}=8` via C1; `V(B2)=min{4,7}=4`
  via C1; `V(A)=min{10,8}=8` via B2. Path enumeration `{10, 11, 8, 11}`, min 8 ✓ — every
  figure matches the page, including the four brute-force path costs.
- Greedy trap claim: greedy picks A→B1 (2), then B1→C2 (4), then C2→D (5) = **11 > 8** ✓,
  so the page's claim that greedy takes the trap and loses is correct.
- Practice 1 (`C1→D = 4`): `V(B1)=min{11,9}=9` via C2; `V(B2)=min{7,7}=7` — argmin set
  `{C1, C2}`, a genuine tie ✓; `V(A)=min{11,11}=11` — argmin set `{B1, B2}`, a genuine tie ✓.
  Path costs `{13, 11, 11, 11}` ✓. All three claimed optimal paths verified, and the
  claimed non-optimal path `A→B1→C1→D = 13` verified ✓.

### Quiz — solved independently, then compared
| Q | my answer from the stem | stored | agree |
|---|---|---|---|
| 1 | 22 at (2,6) | 22 | ✓ |
| 2 | upper bound (index 1) | 1 | ✓ |
| 3 | 8 at (x,y)=(2,4) | 8 | ✓ |
| 4 | tail-optimality (index 1) | 1 | ✓ |
| 5 | 2/√400 = 0.1 | 0.1 | ✓ |

**Zero disagreements with the stored answer key.** Every `explain` field was then read and
found internally consistent with its stem, its stored answer and its displayed working —
including Q1's full vertex list (0, 10, 19, 22, 18, all recomputed ✓), Q3's first-order
conditions (`y=2λ`, `x=λ` ⟹ `y=2x`, `4x=8`, `x=2`, `y=4`, `xy=8`, all confirmed by CAS ✓)
and Q5's "n=1600 to halve the SE" (`(2/0.05)² = 1600` ✓).

### Newsvendor case study — seeded simulation reproduced exactly
Re-run from `np.random.default_rng(3)` with 200,000 draws (NumPy 2.5.0). Output matched the
`expected-output` block **line for line, including the f-string padding**:

```
best order quantity : 95
profit at q=95      : 322.82
profit at q=100     : 320.29
critical fractile   : 0.40 -> 40th percentile of demand
40th pct of demand  : 94.9
```

Supporting checks: theoretical `q* = 100 + 20·Φ⁻¹(0.4) = 94.933` — so 95 is the correct
integer optimum ✓; the profit curve around the optimum is `{93: 322.46, 94: 322.735,
95: 322.816, 96: 322.705, 97: 322.397}`, confirming 95 as the argmax rather than a
tie ✓; the gap to `q=100` is `2.5264` → "about £2.53" ✓. Critical fractile
`c_u/(c_u+c_o) = 4/(4+6) = 0.4` ✓ with `c_u = p−c = 4` and `c_o = c − salvage = 6` ✓.
The normal demand model can in principle produce negative draws (a modelling wart), but at
this seed the minimum draw is `8.51` and there are **zero** negative draws, so nothing is
distorted; truncating demand at zero leaves the answer at 95 ✓.

---

## 3. Metadata, links and structure — clean

All verified against `data/curriculum-years.js` (`"id": "y2-operations-research"`) and the
filesystem:

- Badges `BUSI50005` / Compulsory / Spring / 7.5 ECTS / Intermediate / reviewed — all match ✓.
- Learning outcomes — all four match the data file verbatim ✓.
- Prerequisites: linear algebra level 3, optimisation level 3 — match `required[]` ✓.
- Assessment split 10% / 20% / 70% — matches `"assessment"` and sums to 100 ✓.
- All 9 `data-topic` slugs match the 9 curriculum topic slugs exactly; set difference in
  both directions is empty ✓.
- All five lesson files referenced in the roster exist on disk with the exact hrefs given ✓.
- All ten internal page links resolve; `#problem-sets` is emitted by `js/render.js:438` and
  `portfolio-optimisation` exists in `data/projects.js` ✓.
- Quiz JSON parses; every `pattern`/`patterns` id resolves in `data/mistake-patterns.js` ✓.
- The `<textarea>` code block is intact after HTML unescaping and contains no `</` sequence,
  so it is safe as RCDATA ✓. Escaped `&lt;`/`&gt;` in prose and in the `<pre><code>` block
  render correctly (the `-&gt;` in the print statements renders as `->`, matching output) ✓.

Not checked: the five external links under "Verified free resources" were not fetched (all
are long-stable, well-known URLs, but liveness is unverified by this pass). The five
recommended textbooks are real and correctly attributed, but no edition or page reference is
claimed, so there is nothing further to check.

---

## 4. Findings

### B-y2h-1b-001 — "standard form" is the platform's *canonical* form (medium)

**Classification:** confirmed-defect · **fixIsObvious:** false
**Location:** line 105 (key definition box, Lesson 1) and line 280 (formula summary table)

The definition box states:

> **Linear programme (standard form).** Choose \(\mathbf{x}\in\mathbb{R}^n\) to maximise
> \(\mathbf{c}^{\top}\mathbf{x}\) subject to \(A\mathbf{x}\leq\mathbf{b}\) and \(\mathbf{x}\geq\mathbf{0}\).

and the formula table repeats the label: `LP standard form | max cᵀx s.t. Ax≤b, x≥0`.

But this platform's own Lesson 1 — the lesson this hub links to at the top of the page —
defines the two terms explicitly and in the opposite sense
(`content/year-2/operations-research/lesson-01-formulating-linear-programs.html`, lines 63 and 66):

> the *canonical maximisation form* is $$\max_x c^\top x \text{ s.t. } Ax\leq b,\ x\geq 0$$
> …
> **Standard (equality) form.** Adding one non-negative *slack variable* per inequality
> converts the same problem into $$\max_{x,s} c^\top x \text{ s.t. } Ax+s=b,\ x\geq0,\ s\geq0.$$

Both lessons' own formula sheets agree with each other and disagree with the hub:

- `lesson-01-formulating-linear-programs.html:433` — `Standard (equality) form | max cᵀx s.t. Ax+s=b, x,s≥0 | what the simplex algorithm needs`
- `lesson-02-simplex-and-duality.html:617` — `Standard form | [A|I](x,s)ᵀ=b, x,s≥0 | one slack per ≤ row`

Lesson 1 also sets exercises on the terminology (lines 132 and 453: *"Convert to canonical
maximisation form…"*), so a learner carrying the hub's label into those exercises will
convert to the wrong target form.

So the hub applies the label "standard form" to the object its lesson sequence calls the
canonical form, and the object the lessons call standard form never appears on the hub.
This matters because the hub is the revision surface: a learner who memorises the hub's
definition box will arrive at Lesson 2's tableau work with the wrong referent for the term
the tableau derivation is built on. There is corroborating internal evidence that the label
is the error rather than the formula: the hub's own "Conditions / notes" cell for that row
reads "…convert by sign flips **and slack variables**", but the form displayed in the row
contains no slack variables at all.

(The wider literature is genuinely split — Hillier & Lieberman, listed first in this page's
textbook section, calls `max cᵀx, Ax≤b, x≥0` "standard form", while Bertsimas & Tsitsiklis,
also listed, reserves "standard form" for the equality form. That ambiguity is exactly why
the *internal* inconsistency is worth fixing rather than tolerating.)

**Proposed fix:** relabel both occurrences on the hub to "canonical (maximisation) form" to
match Lessons 1 and 2, and adjust the formula-table note so slack variables are mentioned
only in connection with the equality form. Marked not-obvious because the alternative
repair — changing Lessons 1 and 2 instead — is a legitimate editorial choice that a fixer
should not make unilaterally.

---

### B-y2h-1b-002 — stale routing note sends the learner off-site for material Lesson 3 now covers (medium)

**Classification:** confirmed-defect · **fixIsObvious:** false
**Location:** line 95 (the `<p class="muted">` under the topic checklist)

> The three lessons below cover the most load-bearing topics… **Integer programming,
> branch-and-bound and the application areas** are summarised in the definitions and formula
> sections; **study them in the Imperial course or the textbooks listed below before ticking
> them.**

This contradicts the lesson roster 50 lines above it on the same page, which lists and links

> `3. Integer programming and branch-and-bound` — *"Binary decision variables and big-M
> logical constraints, why rounding an LP relaxation fails, the relaxation bound that makes
> pruning valid, and a knapsack solved with the search tree drawn."*

`content/year-2/operations-research/lesson-03-integer-programming.html` exists on disk and is
linked from this page. The note is a leftover from before the five lessons were written: it
tells the learner that two ticked-checklist topics have no coverage here and must be studied
elsewhere, when a full lesson on exactly those topics is one click away. The concrete harm is
that a learner following the note skips Lesson 3 and leaves two checklist items untickable.

The same sentence is also now inaccurate about Lagrange multipliers and dynamic programming
being covered only by "the three lessons below" — Lessons 4 and 5 cover them at far greater
depth (KKT, constraint qualification, contraction/value iteration).

**Proposed fix:** rewrite the note to say the three hub mini-lessons are the quick-revision
summaries and to point integer programming / branch-and-bound at Lesson 3 (and the
application areas at wherever they are in fact treated). Not obvious: it is a prose rewrite
with several defensible wordings, and the reviewer should confirm where "the application
areas" are actually covered before promising them.

---

### B-y2h-1b-003 — hub's simplex pivot description contradicts its own Lesson 2 (low)

**Classification:** confirmed-defect · **fixIsObvious:** false
**Location:** line 119

> …checks whether introducing any non-basic variable would improve the objective (the reduced
> costs), and if so **pivots to the adjacent vertex that improves fastest**…

Two things are wrong with "the adjacent vertex that improves fastest", and Lesson 2 says so
explicitly (`lesson-02-simplex-and-duality.html:209`):

> **The entering rule.** *Any* column with a negative objective-row entry may enter; the
> algorithm remains correct whichever is chosen. Dantzig's rule (most negative entry)
> maximises the improvement *per unit* of the entering variable, **which is not the same as
> maximising the total improvement**, because the minimum-ratio test may allow only a small
> step.

So (i) the definite article overstates the algorithm — simplex does not require choosing a
best neighbour, any improving pivot is valid; and (ii) the natural reading of "improves
fastest" is *largest improvement to the next vertex*, which is precisely the reading Lesson 2
warns against. Low severity because nothing computed on the hub depends on it, but it is a
mis-statement about an algorithm in the hub's summary of that algorithm.

**Proposed fix:** "…and if so pivots to an adjacent vertex that improves the objective
(Dantzig's rule picks the steepest improvement per unit of the entering variable)."
Not obvious: the parenthetical is a content addition, and how much of Lesson 2 to pull
forward into the hub is an editorial call.

---

### B-y2h-1b-004 — three quiz distractors carry pattern tags that do not describe their misconception (low)

**Classification:** optional-improvement · **fixIsObvious:** false
**Location:** lines 324, 338 (quiz `patterns` arrays)

All eight tags resolve in `data/mistake-patterns.js` (verified programmatically), and most
fit well — Q2's `["inequality-direction", null, "conditions-ignored", "conditions-ignored"]`
is a good match for choice 0 ("a lower bound", literally the bound's inequality reversed) and
choice 2 ("equal … whenever the LP optimum is unique", literally a condition asserted without
checking it). Three do not fit:

| Q | choice | tag | what the learner is shown | actual misconception |
|---|---|---|---|---|
| 4 | 0 — "optimal first action is the one with the largest immediate payoff" | `conditions-ignored` | *"Before using a theorem or formula, state its conditions in one line"* | myopic/greedy optimisation — ignoring continuation values |
| 4 | 2 — "the value function is always linear in the state" | `notation-misread` | *"Translate each symbol into words before manipulating"* | wrong functional form for `V`, nothing to do with notation |
| 4 | 3 — "backward induction and greedy give the same answer" | `conditions-ignored` | same calculus-flavoured advice | again the greedy misconception |

`js/quiz.js:132-135` surfaces the pattern's `name` and `advice` verbatim to the learner and
logs it; `js/engine.js:370-383` then routes repeat offenders to `revisionTopics`, which for
`conditions-ignored` are `['mean-value-theorem', 'improper-integrals']` and for
`notation-misread` are `['functions-graphs']`. A learner who twice picks the greedy answer on
a dynamic-programming question is therefore told to revise the mean value theorem.

The root cause is that `data/mistake-patterns.js` has no pattern for myopic/greedy
optimisation — the taxonomy is 14 entries, mostly calculus- and statistics-flavoured. Q5's
`units-scaling` tag has a milder version of the same problem: the *name* ("units and
**scaling** errors") fits the `√n`-vs-`n` slip, but the *advice* text is entirely about unit
conversion and says nothing about rates of convergence.

Related and cosmetic: the "Common mistakes" box tags five of its six bullets with a mistake
pattern; the greedy bullet (line 300) is the one with no tag — consistent with there being no
suitable id.

**Proposed fix:** add a `greedy-myopia` (or similarly named) pattern to
`data/mistake-patterns.js` with DP-appropriate advice and `revisionTopics`, retag Q4 choices 0
and 3 to it, and retag Q4 choice 2 to something about functional form rather than notation.
Flagged as optional-improvement rather than defect because it requires a new taxonomy entry,
which is a platform-level decision beyond this page.

---

### B-y2h-1b-005 — newsvendor code computes the critical fractile by a formula that only coincides at zero salvage (low)

**Classification:** optional-improvement · **fixIsObvious:** false
**Location:** lines 351 (prose) vs 369 (code)

The prose states the general newsvendor rule correctly:

> the *critical fractile* of demand, \(\frac{c_u}{c_u+c_o}=\frac{4}{4+6}=0.4\)

The code prints a different expression under the same label:

```python
print(f"critical fractile   : {(price-cost)/price:.2f} -> 40th percentile of demand")
```

`(p−c)/p = c_u/(c_u+c_o)` holds only when the salvage value is zero, since then
`c_u + c_o = (p−c) + c = p`. That is the case here, so **the printed 0.40 is correct and this
is not an arithmetic error** — I verified both expressions give exactly 0.40 for these
parameters. But the hub is the revision surface, and a learner who lifts `(price-cost)/price`
into a problem with a non-zero salvage value `v` will get the wrong fractile: the correct
general form is `(p−c)/(p−v)`.

**Proposed fix:** either compute the printed value as `cu/(cu+co)` with `cu` and `co` named
as variables in the snippet, or add a one-line comment noting the simplification is valid
because unsold units are worthless. Not obvious because either repair is reasonable and one
changes the code's variable set.

---

### B-y2h-1b-006 — "slices of both projects" overstates what the LP relaxation does (low)

**Classification:** optional-improvement · **fixIsObvious:** false
**Location:** line 164 (Solution 2 to Lesson 1 practice)

> the LP relaxation (allowing fractional \(z\)) would happily **take slices of both projects**

I solved the relaxation `max 7z_A+8z_B s.t. 4z_A+5z_B≤6, 0≤z≤1`: the optimum is unique at
`(z_A, z_B) = (1, 0.4)` with value 10.2. The relaxation takes project A **whole** and only a
0.4 slice of B. The pedagogical point being made — that the relaxation ignores all-or-nothing
and so is only a bound — is correct and the surrounding sentences (`4+5=9>6`, so at most one
project fits) are correct. Only the phrase "slices of both" is inaccurate.

**Proposed fix:** "…would take project A whole and a 0.4 slice of B, for a value of 10.2 —
above the true integer optimum of 8, which is the upper-bound property in action." Not
obvious because this rewrites a sentence and optionally introduces numbers into a
"do not solve" answer.

---

### B-y2h-1b-007 — quiz explanations reference choice letters the renderer never prints (low, platform-wide)

**Classification:** tooling-defect · **fixIsObvious:** false
**Location:** line 339 (Q4 `explain`); root cause in `js/quiz.js:77`

Q4's explanation reads *"Choice (a) is the greedy rule…; (c) is false in general; (d) fails
precisely when…"*. But the renderer emits multiple-choice options with no letter label at all:

```js
html += '<label class="choice"><input type="radio" name="q' + i + '" value="' + j + '"><span>' + c + '</span></label>';
```

and `css/main.css` styles `.qq label.choice` (lines 433, 437) without any `counter-reset` /
`counter-increment` / `::before`. So nothing on screen is labelled (a), (c) or (d) — the
learner has to count radio buttons and hope the intended numbering starts at (a).

This is not specific to this page: at least 12 content files use the same letter-referencing
convention in `explain` text (e.g. `content/year-3/health-economics.html:291`). The fix
belongs in the renderer, not in this page's JSON, which is why it is classified as a tooling
defect and reported for the orchestrator's attention rather than as a page defect.

**Proposed fix:** have `js/quiz.js` prefix each choice with its letter (or add a CSS counter),
so `explain` text that references (a)/(b)/(c)/(d) resolves visually. Alternatively, sweep the
content to stop referencing letters — but that is 12+ files versus one renderer change.

---

## 5. Items checked and found correct (not defects)

Recorded so a later pass does not re-litigate them:

- **Fundamental theorem of LP** (line 106) — "finite optimal value ⟹ optimum at a vertex" is
  stated immediately after a form with `x≥0`, so the feasible region is pointed and the
  theorem holds as stated; the tie clause ("every point on the edge between them is also
  optimal") is correct.
- **Shadow price definition** (line 265) — "zero for any constraint that is slack at the
  optimum" states complementary slackness in the correct direction and does *not* claim the
  converse (which would be false under degeneracy). Correct.
- **Relaxation bound** (lines 149, 266, 282, quiz Q2) — `Z_IP ≤ Z_LP` for maximisation, stated
  consistently in all four places, with the correct reason (enlarging the feasible set cannot
  decrease a maximum).
- **Lagrangian conditions** (line 174) — the constraint qualification `∇g ≠ 0` is present, and
  `∂L/∂λ = 0 ⟺ g(x)=c` is correct for the `L = f − λ(g−c)` convention.
- **Multiplier sign convention** (lines 175, 285, 298) — `λ = dV/dc` is the correct signed
  statement for `L = f − λ(g−c)`; I verified `dV/dc = +λ` symbolically on the practice
  problem. The common-mistakes bullet about `+λ` vs `−λ` is correct and appropriately hedged.
- **Minimisation framing** (line 209) — "relaxing the constraint from 3 to 3.1 should *raise*
  the minimum" is correct for this problem: `V(c) = 2c²/3` is increasing at `c=3`. The word
  "relaxed" is used loosely (moving the RHS is not relaxation in the feasibility sense), but
  the sign and the number are right.
- **Bellman equation** (lines 220, 270, 286) — stated identically in all three places, with the
  `min`-for-costs note and the policy-vs-value distinction. Correct for the finite-horizon
  deterministic case it is labelled with.
- **Monte Carlo entries** (lines 271, 287, 288) — unbiasedness under i.i.d. sampling is
  conditioned correctly; `SE = s/√n`; "halving SE costs 4× the draws" is correct.
- **British spelling, "hundreds of pounds" scaling, consistent 4-d.p. rounding** — stylistic,
  applied consistently, not defects.
- **`&lt;` / `&gt;` in KaTeX and prose** — correct per FIX-01; the raw `<=` inside the
  `<textarea>` is safe because textarea content is RCDATA and contains no `</`.

---

## 6. Summary

| | |
|---|---|
| Pages verified | 1 |
| Quiz questions solved independently | 5 |
| Disagreements with the stored answer key | **0** |
| Numeric/arithmetic defects found | **0** |
| Seeded simulations reproduced | 1 of 1, exact |
| Executable blocks diffed against `expected-output` | 2 of 2, exact |
| Findings | 7 (0 critical, 0 high, 2 medium, 5 low) |

The computational content of this page is in excellent shape — the arithmetic, the seeded
simulation, the quiz key and the DP tie analysis are all exactly right, which is unusual for
a first independent pass. The two medium findings are both *labelling/routing* problems where
the hub has drifted out of step with the five lesson pages that were added beneath it, and
both would mislead a learner who revises from the hub. Neither affects a computation.
