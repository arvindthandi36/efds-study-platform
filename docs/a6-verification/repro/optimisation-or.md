# A6 reproduction audit — scope `optimisation-or`

Independent reproduction of 6 findings (A6-OPTI-001 … 006). Read-only audit: no
content, data, js or tool file was modified; the only file written is this report.
Every number below was recomputed by me with `python3`/`sympy` from the lesson's
own stated premises, not copied from the verifier's arithmetic. Every quoted line
was located by content (`grep`), never by the finding's line number.

Repo: `/Users/arvindthandi/efds-study-platform`
Date of audit: 2026-08-04

| id | severity | classification | confidence |
|---|---|---|---|
| A6-OPTI-001 | low | confirmed-defect | high |
| A6-OPTI-002 | low | confirmed-defect | high |
| A6-OPTI-003 | low | confirmed-defect | high |
| A6-OPTI-004 | low | confirmed-defect | high |
| A6-OPTI-005 | low | confirmed-defect | medium-high |
| A6-OPTI-006 | trivial | confirmed-defect | high (impact: comment-only) |

None of the six is a FIX-01 (raw `<` in KaTeX) matter, so FIX-01 has no bearing on
this scope. I did separately confirm that the one remaining raw `<` inside a KaTeX
span in `lesson-04-lagrange-kkt.html` — `\\(g_i<0\\)` in the l04-check quiz JSON —
is `<` followed by an ASCII **digit**, which HTML5 does not treat as tag-open, and
is therefore exactly the class FIX-01 deliberately left alone. Not a defect.

---

## A6-OPTI-001 — cross-reference points at the wrong lesson

**Severity:** low
**File:** `content/year-2/operations-research/lesson-04-lagrange-kkt.html`
**Classification: confirmed-defect**

### What is actually on disk now

`content/year-2/operations-research/lesson-04-lagrange-kkt.html:156`, verbatim:

```html
<p>Apply the conditions to the workshop LP of <a href="lesson-01-formulating-linear-programs.html">lesson 1</a>, written as a minimisation in standard form: minimise \(-3x-5y\) subject to \(x-4\le0\), \(2y-12\le0\), \(3x+2y-18\le0\), \(-x\le0\), \(-y\le0\). Stationarity in \((x,y)\) reads</p>
```

Where that LP actually lives:

```
$ grep -rn "3x+5y" content/year-2/operations-research/ content/year-2/operations-research.html
content/year-2/operations-research.html:123:      <p>$$ \max_{x,y}\; 3x+5y \quad\text{s.t.}\quad x\leq4,\qquad 2y\leq12,\qquad 3x+2y\leq18,\qquad x,y\geq0. $$</p>
content/year-2/operations-research/lesson-02-simplex-and-duality.html:258:$$\max\ 3x+5y\quad\text{s.t.}\quad x\leq4,\qquad 2y\leq12,\qquad 3x+2y\leq18,\qquad x,y\geq0 .$$
content/year-2/operations-research/lesson-04-lagrange-kkt.html:404:<li>For the workshop LP — maximise \(3x+5y\) subject to \(x\le4\), ...
```

Lesson 1 is not in that list. I also checked the hyphen/space variants and the
individual constraint rows:

```
$ grep -n "x\\leq4\|x\\le4\|2y\\leq12" content/year-2/operations-research/lesson-01-formulating-linear-programs.html
(no output)
$ grep -in "desk\|chair" content/year-2/operations-research/lesson-01-formulating-linear-programs.html
57: ... a fixed amount per desk plus a fixed amount per chair ...   (generic motivating prose only)
83: ... "\(x=\) desks produced per week" ...                        (a units-naming example only)
208: ... "That is the version desks solve dozens of times a day."   (trading desks)
```

Lesson 1's running workshop problem is Northbank Instruments
(`lesson-01-...html:143`): bench meters at £30 and clamp meters at £20, machining
100 h (2 h / 1 h), labour 70 h (1 h / 1 h), calibration ≤ 50 clamp meters.

Lesson 2 (line 258, under the heading *"A second tableau: the module hub's
desks-and-chairs problem, priced"*) attributes the `3x+5y` programme correctly:
*"The `<a href="../../year-2/operations-research.html">module hub</a>` solves a
workshop problem graphically and reports a maximum of 36…"*.

### My independent computation

Exact vertex enumeration in `Fraction` arithmetic, both LPs, from their stated
premises only:

```python
# Northbank (lesson 1): max 30x+20y s.t. 2x+y<=100, x+y<=70, y<=50, x,y>=0
#   -> optimum (30, 40), value 1700
# Hub / lesson 2:       max 3x+5y  s.t. x<=4, 2y<=12, 3x+2y<=18, x,y>=0
#   -> optimum (2, 6),  value 36
```

Both reproduced exactly (`(30,40)` → **1700**; `(2,6)` → **36**). The KKT algebra of
the section is also correct and I reproduced it independently: `-3+3μ₃=0` gives
**μ₃ = 1**; `-5+2μ₂+2μ₃=0` gives **μ₂ = 3/2 = 1.5**; `μ₁ = 0` by complementary
slackness at `x=2<4`; dual objective `4(0)+12(1.5)+18(1)` = **36**, equal to the
primal — zero gap, as the text claims.

### Verdict and reasoning

The mathematics is right; the pointer is wrong. A reader who follows the link
lands on a page whose LP is `max 30x+20y` with a completely different constraint
set and a different optimum (1,700 vs 36). The two problems share nothing but the
word "workshop". This is a genuine navigation defect, and it is the same root
cause as A6-OPTI-002 (the LP was imported into lesson 4 without pinning its
provenance).

`../operations-research.html` is the hub path lesson 4 itself already uses
(line 507: `The <a href="../operations-research.html">module hub</a> holds the
topic checklist…`), so the fix introduces no new URL convention.

### Exact minimal edit

File: `content/year-2/operations-research/lesson-04-lagrange-kkt.html`
(old string occurs exactly once)

old:
```
the workshop LP of <a href="lesson-01-formulating-linear-programs.html">lesson 1</a>
```
new:
```
the workshop LP of the <a href="../operations-research.html">module hub</a>, priced by tableau in <a href="lesson-02-simplex-and-duality.html">lesson 2</a>
```

(The strictly smallest variant — dropping the lesson-2 clause — also fixes the
defect; I include the clause because lesson 4's later prose relies on lesson 2's
shadow-price reading. No numbers, ids or other URLs change either way.)

---

## A6-OPTI-002 — two incompatible product framings named in one sentence

**Severity:** low
**File:** `content/year-2/operations-research/lesson-04-lagrange-kkt.html`
**Classification: confirmed-defect**

### What is actually on disk now

Site 1 — `lesson-04-lagrange-kkt.html:158`, verbatim fragment:

> These are exactly the shadow prices: one further assembly hour is worth 1 (that
> is, £100), one further unit of **varnishing** capacity is worth 1.5 (£150), and
> further capacity on the **desk line** — the slack constraint — is worth nothing.

Site 2 — `lesson-04-lagrange-kkt.html:450` (Solution 5(d)), verbatim:

> *(d)* \(\mu_3=1\) in units of £100 (the objective was written in hundreds of
> pounds), so one extra assembly hour is worth £100 at the margin. One extra unit
> of **varnishing** capacity is worth \(\mu_2=1.5\), that is £150. Extra
> **desk-line** capacity is worth nothing, since \(\mu_1=0\): the constraint has
> slack \(4-2=2\).

The three competing namings of the identical constraint set, all read off disk:

| row | hub `operations-research.html:122` | lesson 2 `:259` | problem set `assessments-ps-year2-a.js:181` |
|---|---|---|---|
| \(x\le4\) | desk line (\(x\) = **desks**) | \(s_1\) = unused **desk-line** capacity | carpentry (\(x\) = **bookcases**) |
| \(2y\le12\) | chair line, packing (\(y\) = **chairs**) | \(s_2\) = unused **chair-line** capacity | varnishing (\(y\) = **desks**) |
| \(3x+2y\le18\) | assembly bay | \(s_3\) = idle **assembly** hours | assembly |

Hub, verbatim: *"A workshop makes desks (\(x\) per week) and chairs (\(y\) per
week)… the desk line can finish at most 4 desks; the chair line at most 6 chairs
(packing uses \(2y\leq12\))…"*
Problem set, verbatim: *"A workshop makes bookcases (\(x\) per day) and desks
(\(y\) per day)… Carpentry can process at most 4 bookcases a day; varnishing at
most 6 desks a day…"*

"varnishing" appears nowhere in the hub or in lessons 1–5 other than these two
lesson-4 sentences:

```
$ grep -rn "varnish" content/year-2/operations-research/ content/year-2/operations-research.html
lesson-04-lagrange-kkt.html:158
lesson-04-lagrange-kkt.html:450
```

### My independent computation

The multipliers are unaffected and correct: I re-derived \(\mu_1=0\),
\(\mu_2=1.5\), \(\mu_3=1\) from stationarity in exact fractions and confirmed the
dual objective \(4\mu_1+12\mu_2+18\mu_3=36\) matches the primal 36. The £100 /
£150 conversions follow from the objective being in hundreds of pounds. **No
number in either sentence is wrong.**

### Verdict and reasoning

Confirmed. The two sentences take the \(x\le4\) row's name from the framing in
which \(x\)=desks (hub / lesson 2) and the \(2y\le12\) row's name from the framing
in which \(y\)=desks (problem set). Under the problem-set framing "desk line" would
have to be the \(y\) row; under the hub framing "varnishing" does not exist. The
two labels in the same sentence therefore presuppose mutually exclusive product
labellings. Since lesson 4's other cross-references in this section go to lesson 2
and (after A6-OPTI-001) the hub, the hub/lesson-2 naming is the consistent target.

Note the fix keeps the existing unit phrasing ("one further unit of … capacity"),
which is right: lesson 2 states explicitly that one unit of \(s_2\) is half a
chair, so \(\mu_2=1.5\) is per unit of the row's right-hand side, not per chair.

### Exact minimal edit

File: `content/year-2/operations-research/lesson-04-lagrange-kkt.html`
Two replacements, each old string occurring exactly once (verified with `grep -c`).

old: `one further unit of varnishing capacity`
new: `one further unit of chair-line capacity`

old: `One extra unit of varnishing capacity`
new: `One extra unit of chair-line capacity`

---

## A6-OPTI-003 — "to four decimal places" overstates the first-order accuracy

**Severity:** low
**File:** `content/year-2/operations-research/lesson-04-lagrange-kkt.html`
**Classification: confirmed-defect**

### What is actually on disk now

Site 1 — `lesson-04-lagrange-kkt.html:39`, end of the second paragraph of
`<h2>Why this matters in EFDS</h2>`, verbatim:

> The portfolio example below computes exactly that last number: banning short
> sales in a small three-asset problem raises minimum monthly variance from
> \(3.011111\) to \(3.181818\) in percent-squared units, and the multiplier on the
> excluded asset predicts the improvement from a partial relaxation **to four
> decimal places**.

Site 2 — `lesson-04-lagrange-kkt.html:501`, `<h2>Interview explanation</h2>`,
verbatim:

> …the ban on short selling raised minimum variance from 3.011 to 3.182
> percent-squared, and the multiplier on the excluded asset predicted the gain
> from a small partial relaxation **to about four decimal places**.

The lesson's own evidence, `lesson-04-lagrange-kkt.html:325–330` (Block 3 expected
output), verbatim:

```
BLOCK 3 — the multiplier as a price, checked by perturbation
   delta   half-variance   actual fall   first-order mu_3*delta   gap
   0.000     1.59090909   -0.00000000             0.00000000   0.00000000
   0.005     1.58510227    0.00580682             0.00590909   0.00010227
   0.010     1.57950000    0.01140909             0.01181818   0.00040909
   0.020     1.56890909    0.02200000             0.02363636   0.00163636
   0.050     1.54204545    0.04886364             0.05909091   0.01022727
```

and the exact half-variance function, quoted at line 331 and again at step 7:
\(V(\delta)=\tfrac{35}{22}-\tfrac{13}{11}\delta+\tfrac{45}{11}\delta^{2}\).

### My independent computation

I did **not** reuse the lesson's table. I re-derived \(V(\delta)\) symbolically
from the stated covariance matrix by minimising \(\tfrac12\mathbf{w}^\top\Sigma
\mathbf{w}\) over \(\mathbf{w}=(t,\,1+\delta-t,\,-\delta)\):

```python
import sympy as sp
t, d = sp.symbols('t d')
w  = sp.Matrix([t, 1 + d - t, -d])
Sm = sp.Matrix([[4,1,3],[1,9,8],[3,8,16]])
f  = sp.Rational(1,2) * (w.T*Sm*w)[0,0]
V  = sp.simplify(f.subs(t, sp.solve(sp.diff(f,t), t)[0]))
# V(delta) = 45*d**2/11 - 13*d/11 + 35/22        <-- my result, matches the lesson
```

My \(V(\delta)\) reproduces the lesson's exactly, and evaluating it gives the
whole Block-3 table to the last digit. Decimal-place agreement between the
first-order prediction \(\tfrac{13}{11}\delta\) and the true fall:

| \(\delta\) | actual fall | prediction | gap | gap/\(\delta^2\) | dp of agreement |
|---|---|---|---|---|---|
| 0.005 | 0.00580682 | 0.00590909 | 0.00010227 | 4.090909 | **3** (0.0058 vs 0.0059 at 4 dp) |
| 0.010 | 0.01140909 | 0.01181818 | 0.00040909 | 4.090909 | **2** (0.011 vs 0.012 at 3 dp) |
| 0.020 | 0.02200000 | 0.02363636 | 0.00163636 | 4.090909 | **2** (0.022 vs 0.024 at 3 dp) |
| 0.050 | 0.04886364 | 0.05909091 | 0.01022727 | 4.090909 | **0** (0.0 vs 0.1 at 1 dp) |

Agreement to four decimal places requires the gap below \(5\times10^{-5}\), i.e.
\(\tfrac{45}{11}\delta^{2}<5\times10^{-5}\), i.e. \(\delta<0.003496\). The lesson
never evaluates a \(\delta\) that small: its smallest is 0.005.

The other numbers in the same sentence all reproduce exactly on my own run:
\(\mathbf{w}^{\text{uncon}}=(0.766667,0.377778,-0.144444)\) with variance
\(271/90=3.0111111\); long-only \(\lambda=35/11=3.1818182\);
\(\mu_3=13/11=1.1818182\); eigenvalues \((2.813226,4.427009,21.759764)\);
\(35/11-271/90=169/990=0.1707071\); volatility gap
\(1.7837652-1.7352553=0.0485098\).

### Verdict and reasoning

Confirmed. The claim is quantitative, checkable, and falsified by the lesson's own
printed table at every \(\delta\) it tests. It is also self-undercutting: the
paragraph two screens further down makes the correct and well-made point that the
error is *exactly* quadratic, so a blanket "four decimal places" contradicts the
lesson's own thesis. Note the verifier's own recommended replacement ("to within
\(4\times10^{-4}\) at a relaxation of 0.01") is itself marginally false —
0.00040909 > 0.0004 — so I have adjusted the numbers so the replacement text is
true as written.

### Exact minimal edit

File: `content/year-2/operations-research/lesson-04-lagrange-kkt.html`
Two replacements; `grep -c` confirms each old string occurs exactly once and that
they do not overlap ("to four decimal places" ≠ substring of "to about four
decimal places").

old: `predicts the improvement from a partial relaxation to four decimal places`
new: `predicts the improvement from a partial relaxation of 0.01 to within \(4.1\times10^{-4}\)`

old: `predicted the gain from a small partial relaxation to about four decimal places`
new: `predicted the gain from a small partial relaxation to about \(4\times10^{-4}\) at a relaxation of 0.01`

---

## A6-OPTI-004 — lesson-1 registry summary advertises two patterns the page never teaches

**Severity:** low
**File:** `data/parts/module-y2-operations-research.lessons.js`
**Classification: confirmed-defect**

### What is actually on disk now

`data/parts/module-y2-operations-research.lessons.js:19`, verbatim:

```js
  summary: "Turning a decision problem into a linear programme: naming decision variables and their units, writing the objective and every resource, requirement and definitional constraint, the standard modelling patterns for blending, scheduling and network flow, and the convex-polyhedron geometry that puts an optimum at a vertex."
```

What lesson 1 actually contains, from its own `<meta name="description">` (line 7)
and its learning-outcomes paragraph (line 26), verbatim:

> …formulate and solve three problems of different shapes — **a product mix, a
> feed blend and a portfolio with linear risk constraints** — recognise the three
> ways a linear programme can fail…

Its section headings: `Central worked example — a product mix solved at the
corners` (line 142); `Second formulation — a blending problem with requirements
rather than limits` (line 190); a third formulation with an equality row and
per-variable bounds (portfolio, line 302).

### My independent computation / greps

```
$ grep -cEi "network[ -]flow" content/year-2/operations-research/lesson-01-formulating-linear-programs.html
0
$ grep -rnEic "network[ -]flow" content/year-2/operations-research/*.html content/year-2/operations-research.html
lesson-01-formulating-linear-programs.html:0
lesson-02-simplex-and-duality.html:0
lesson-03-integer-programming.html:2     <- the total-unimodularity aside only
lesson-04-lagrange-kkt.html:0
lesson-05-dynamic-programming-bellman.html:0
operations-research.html:0
$ grep -rn "blending, scheduling and network flow" data/parts/ | wc -l
1
```

(The verifier's `grep -ci "network flow"` missed lesson 3's hyphenated
"network-flow"; my regex catches it, and their attribution of that phrase to
lesson 3's total-unimodularity aside is correct.)

"Scheduling" in lesson 1 appears only as an explicit out-of-scope counter-example
(line 78), verbatim:

> "Make A on Mondays and B on Tuesdays" is a scheduling answer that needs binary
> variables.

The field is genuinely the lesson's search text — `js/core.js:469`:

```js
        difficulty: L.difficulty || '', text: (L.summary || '')
```

so a learner searching "network flow" is routed to a page containing zero
occurrences of the phrase.

### Verdict and reasoning

Confirmed. Of the three modelling patterns advertised, one (blending) is taught,
one (scheduling) is named only to be excluded, and one (network flow) is absent
from the entire module except a single sentence in a different lesson. This is not
a curriculum-coverage judgement call — the summary is a factual description of a
specific page, and it is wrong about that page.

### Exact minimal edit

File: `data/parts/module-y2-operations-research.lessons.js` (old string occurs once)

old: `blending, scheduling and network flow`
new: `product mix, blending and portfolio allocation`

Note: `data/generated.js` carries a built copy of this string (`grep -c` → 1). The
part file is the source of truth; `tools/build.py` must be re-run after the edit so
the two agree. I did not run it.

---

## A6-OPTI-005 — flashcard says "binds" where it means "is enforced"

**Severity:** low
**File:** `data/parts/module-y2-operations-research.qbank.js`
**Classification: confirmed-defect** (confidence medium-high; see the caveat)

### What is actually on disk now

`data/parts/module-y2-operations-research.qbank.js:453–455`, verbatim:

```js
  { front: "Binary modelling patterns — big-M and fixed charge",
    back: "Either–or: with binary \\(z\\), write constraint A \\(\\leq Mz\\) and constraint B \\(\\leq M(1-z)\\) so exactly one binds. Fixed charge \\(K\\) incurred only if \\(x>0\\): add \\(Kz\\) to the objective and the linking constraint \\(x\\leq Mz\\). Choose \\(M\\) as small as validly possible: too small cuts off feasible points, too large weakens the LP relaxation and multiplies branch-and-bound nodes.",
    type: "formula", subject: "mathematics" },
```

The multiple-choice item in the **same file**, line 123 (`answer: 1`, i.e. this is
the keyed-correct option), verbatim:

```js
              "A binary variable \\(z\\) and a large constant \\(M\\): write \\(A\\)-constraint \\(\\leq M z\\) and \\(B\\)-constraint \\(\\leq M(1-z)\\), so exactly one is relaxed",
```

The module's formal definition, `lesson-01-formulating-linear-programs.html:70`,
verbatim:

> **Binding, slack, active.** Constraint \(i\) is *binding* (equivalently *active*,
> equivalently *tight*) at \(\mathbf{x}\) if \(\mathbf{a}_i^{\top}\mathbf{x}=b_i\),
> and *slack* if \(\mathbf{a}_i^{\top}\mathbf{x}&lt;b_i\).

Lesson 3's prose statement of the same device, line 123, verbatim:

> When \(\delta=1\) the first constraint is **enforced** and the second is
> **relaxed** into irrelevance by \(M_2\); when \(\delta=0\) the roles swap.

### My independent computation

Concrete counter-example on lesson 3's own either/or instance (mode A
\(3x+2y\le60\) or mode B \(2x+5y\le80\)), adding harmless box bounds so the LP is
bounded, and maximising \(x+y\):

```python
from scipy.optimize import linprog
# delta = 1, A enforced:  opt = (5.0000, 5.0000), LHS 3x+2y = 25.0000 vs RHS 60 -> binding? False
# delta = 0, B enforced:  opt = (5.0000, 5.0000), LHS 2x+5y = 35.0000 vs RHS 80 -> binding? False
```

Under either setting of the binary, the *enforced* constraint has strict slack at
the optimum, so **neither** constraint binds in the module's own sense. "Exactly
one binds" is therefore false, not merely loose.

### Verdict and reasoning

Confirmed, with a caveat I want on the record. The card's claim is false against
the definition of "binding" that this very module states formally in lesson 1 and
then leans on heavily in lessons 2 and 4 (a slack constraint's shadow price is
exactly zero). The MC item in the same file states the device correctly. In a
flashcard the wording *is* the payload, so the conflation is worth correcting.

Caveat: the module is not uniformly careful about this. Lesson 3's quick-reference
table (`lesson-03-integer-programming.html:559`) also writes
*"\(\delta\in\{0,1\}\) selects which binds"*. That site is outside this finding's
stated scope and I have not proposed an edit to it, but a maintainer applying the
flashcard fix should know it exists; leaving it makes the platform inconsistent in
a second place rather than the first. I flag this rather than expanding the fix,
because the instruction is to change the minimum possible.

### Exact minimal edit

File: `data/parts/module-y2-operations-research.qbank.js` (old string occurs once)

old: `so exactly one binds`
new: `so exactly one is enforced`

(The verifier proposed "so exactly one is enforced and the other is relaxed"; the
shorter form fixes the error with a smaller change and matches the register of the
MC item beside it. Either is defensible.)

Note: `data/generated.js` carries a built copy of this flashcard (`grep -c
"so exactly one binds" data/generated.js` → 1). Re-run `tools/build.py` after the
edit. I did not run it.

---

## A6-OPTI-006 — provenance headers name two lesson quizzes where five exist

**Severity:** trivial (comment-only; nothing rendered)
**Files:** `data/parts/module-y2-operations-research.qbank.js`,
`data/parts/assessments-y2-operations-research-extra.js`
**Classification: confirmed-defect**

### What is actually on disk now

`data/parts/module-y2-operations-research.qbank.js:1–12`, verbatim:

```js
/* module-y2-operations-research.qbank.js — Stage A (batch A4) question-bank and
   flashcard growth for "Operations Research". Appends to the questions and
   flashcards arrays initialised by module-y2-operations-research.js; that base
   part, the hub confidence check (y2-operations-research-quiz), the two lesson
   quizzes (y2-operations-research-l04-check, -l05-check) and
   ps-y2-operations-research are untouched, and no item of theirs is repeated
   here.
```

`data/parts/assessments-y2-operations-research-extra.js:1–7`, verbatim (the wording
is **not** identical to the qbank's, contrary to the finding's phrasing — the fix
therefore needs two different old-strings):

```js
/* assessments-y2-operations-research-extra.js — Stage A (batch A4) assessment
   growth for "Operations Research": a SECOND timed problem set at exam standard
   and the module's cumulative test. Both are distinct in every question from
   ps-y2-operations-research (the module's existing 30-mark intermediate set),
   from the hub confidence check y2-operations-research-quiz, from the two
   lesson quizzes y2-operations-research-l04-check and -l05-check, and from
   module-y2-operations-research.qbank.js.
```

The lesson quizzes that actually exist:

```
$ grep -h '"id": "y2-operations-research-l0' content/year-2/operations-research/*.html
  "id": "y2-operations-research-l01-check",
  "id": "y2-operations-research-l02-check",
  "id": "y2-operations-research-l03-check",
  "id": "y2-operations-research-l04-check",
  "id": "y2-operations-research-l05-check",
```

Five, in five separate lesson files. `module-y2-operations-research.lessons.js:1–6`
confirms all five lesson pages belong to the same batch A4: *"Appends the five new
lesson pages…"*.

### My independent computation

I did not take the "no actual duplication resulted" claim on trust. I extracted all
25 lesson-quiz question stems from the five lesson HTML files and all 55 qbank
stems (the extra-assessments file carries its questions in `questionsHtml`, so it
has no `"q"` stems), normalised away LaTeX escaping and whitespace, and scored
every cross pair with `difflib.SequenceMatcher`:

```
lesson quiz stems: 25 ; qbank stems: 55 ; extra assessment "q" stems: 0
near-matches with ratio > 0.72 : 4, all structural templates with different data:
  0.857  qbank vs l05: "licence ... beta=0.85"      vs "machine ... payoff 4"
  0.845  qbank vs l01: "max 6x+4y, 2x+y<=12,..."    vs "max 5x+3y, 2x+y<=16,..."
  0.797  qbank vs l05: "arc costs A-B1: 4, A-B2: 6" vs "arc costs A-B1: 5, A-B2: 3"
  0.727  qbank vs l04: "STATIONARITY condition..."  vs "complete KKT system..."
no exact or near-exact duplicate of any lesson-quiz item
```

So the substantive claim in the headers — that nothing is repeated — holds. Only
the enumeration is wrong.

### Verdict and reasoning

Confirmed as a factual inaccuracy, but its severity is trivial and I want that
stated plainly rather than inflated. The phrase "**the two** lesson quizzes"
asserts that the module has two; it has five. Nothing renders from a `/* … */`
header, no learner sees it, and no integrity check reads it, so the only cost is
the hypothetical one the verifier names: a maintainer trusting the enumeration and
duplicating an l01–l03 item. That is a real but small risk, and the fix is free.

I considered and rejected "already-fixed" (both headers still say two) and
"optional-improvement" (the statement is not merely improvable, it is false).

### Exact minimal edit

Two files, two different old-strings (each verified unique, and each spanning a
line break exactly as shown — the leading three spaces are the files' comment
indent).

File `data/parts/module-y2-operations-research.qbank.js`:

old:
```
the two lesson
   quizzes (y2-operations-research-l04-check, -l05-check) and
```
new:
```
the five lesson
   quizzes (y2-operations-research-l01-check … -l05-check) and
```

File `data/parts/assessments-y2-operations-research-extra.js`:

old:
```
from the two
   lesson quizzes y2-operations-research-l04-check and -l05-check, and from
```
new:
```
from the five
   lesson quizzes y2-operations-research-l01-check … -l05-check, and from
```

Note: `data/generated.js` (line ~7693) and `data/assessments.js` (line ~5873) carry
built copies of these comments. Re-run `tools/build.py` after the edit. I did not
run it.

---

## Aggregate

Six findings, six confirmed defects, none already fixed and none a false positive.
That is an unusually high hit rate for this audit, and it is worth saying why I
believe it rather than suspecting verifier bias: five of the six are *pointer*
defects rather than mathematical ones — a wrong link, a wrong resource name, an
overstated accuracy claim, a wrong lesson summary, a wrong quiz enumeration — and
pointer defects are cheap to check exhaustively with `grep` and hard to be wrong
about. The one mathematical claim I had to adjudicate (A6-OPTI-003) I re-derived
symbolically from the covariance matrix rather than trusting either the lesson's
table or the verifier's Nelder-Mead run; my \(V(\delta)\) matched the lesson's
exactly, which is what makes the "four decimal places" sentence provably
inconsistent with the page it sits on.

Every mathematical result on these pages that I recomputed was correct: both LP
optima, all five KKT multipliers, strong duality, the unconstrained and long-only
portfolio weights, \(\lambda\), \(\mu_3\), the eigenvalues, the exact half-variance
function and every row of the Block-3 perturbation table. The defects are all in
the prose around correct mathematics.

Three of the six edits (OPTI-004, OPTI-005, OPTI-006) touch `data/parts/*.js` and
require `tools/build.py` to be re-run so `data/generated.js` and
`data/assessments.js` stay in step. I did not run it, per the read-only remit.
