# A6 reproduction audit — scope `platform-audit`

Independent reproduction of findings A6-PLAT-004 … A6-PLAT-010.
Auditor posture: skeptical by default; every claim re-derived from the file on
disk and every number recomputed with `python3`. No file outside this report
was modified. `tools/build.py` was not run. The only tool executed was
`tools/fix_katex_lt.py` **without** `--apply` (report-only mode, exit 0).

Date of audit: current session. Working tree: `/Users/arvindthandi/efds-study-platform`.

| id | severity (as filed) | my severity | classification |
|---|---|---|---|
| A6-PLAT-004 | medium | — | **already-fixed** |
| A6-PLAT-005 | medium | medium | **tooling-defect** |
| A6-PLAT-006 | medium | medium | **confirmed-defect** |
| A6-PLAT-007 | medium | low (docs-only) | **confirmed-defect** |
| A6-PLAT-008 | low | low | **curriculum-uncertainty** |
| A6-PLAT-009 | low | low | **confirmed-defect** (cosmetic, purely additive) |
| A6-PLAT-010 | low | low | **confirmed-defect** — *but the finding's recommended `level` value is wrong* |

---

## A6-PLAT-004 — raw `<` inside KaTeX (12 sites) → **already-fixed**

### What is actually on disk now

Both named evidence sites are escaped:

`data/parts/module-y2-econometrics-2.qbank.js:252`
```
explain: "For \\(s&lt;t\\), \\(\\operatorname{Cov}(y_t,y_s\\mid y_0)=s\\sigma^2\\) because the two share exactly the first \\(s\\) shocks, …
```

`data/parts/module-fc-probability.js:42`
```
back: "\\(F(x)=P(X\\leq x)\\), rising from 0 to 1. For a continuous random variable \\(F'(x)=f(x)\\), and interval probabilities are differences: \\(P(a&lt;X\\leq b)=F(b)-F(a)\\).",
```

`content/year-1/probability-and-statistics/lesson-04-sampling-lln-clt.html:540`
```
"explain": "The expansion \\(\\operatorname{Var}(\\sum_i X_i)=\\sum_i\\operatorname{Var}(X_i)+2\\sum_{i&lt;j}\\operatorname{Cov}(X_i,X_j)\\) holds for any variables; …
```

### My independent computation

I wrote my own scanner (not the project's) that extracts every KaTeX region —
`\(…\)`, `\[…\]`, `$$…$$` in HTML *and* the JS-source form `\\(…\\)`,
`\\[…\\]` — from **every** `.html` and `.js` file in the tree (including the
build aggregates `data/generated.js` and `data/assessments.js`), and flags
`<` followed by `[A-Za-z/!?]` (the HTML5 tag-open condition; `<` followed by a
digit, space or backslash is inert).

```
TOTAL 0
```

Cross-check with the project's own tool in report-only mode:

```
$ python3 tools/fix_katex_lt.py
0 rendering-breaking "<" in 0 files (run with --apply to fix)
```

A deliberately over-broad first pass (every `<` inside KaTeX regardless of the
next character) returned ~350 hits, all of them benign forms such as
`0.90 < 1.04 < 1.25`, `\rho<0`, `\xi_u<1`, `…]<\infty`. None of these enter the
tag-open state, so none are hazards. This is exactly where a naive rule would
produce false positives; the verifier's rule shape (`<` + `[A-Za-z/!?]`) is the
correct one.

### Escaping is safe on every render path

I checked that `&lt;` is not double-handled anywhere:

- `js/flashcards.js:102` interpolates `item.back` straight into `innerHTML`
  (no `EFDS.esc`), so the HTML parser decodes `&lt;` → `<` before KaTeX sees it.
- `js/quiz.js` builds feedback with `q.explain` concatenated into `innerHTML`
  (no `esc`), same path.
- The retry path `js/quiz.js:170` / `:193` writes `JSON.stringify(cfg)` into a
  `<script type="application/json">` via `textContent`. `script` is a raw-text
  element, so `&lt;` survives the round trip unchanged and decodes again on the
  next `innerHTML`. No double-decode, no double-escape.
- `grep -n "esc(.*\(back\|front\|explain\))" js/*.js` → no matches.

### Verdict

**already-fixed.** The defect was real; FIX-01 has removed all of it. Zero
hazards remain platform-wide by two independent scans.

### Note on the tooling observation attached to the finding

`tools/fix_katex_lt.py` now exists and encodes precisely the rule the finding
asked for (`HAZARD = re.compile(r'<(?=[A-Za-z/!?])')`, KaTeX regions only).
However `tools/check.py` still does **not** call it and has no equivalent rule
(`grep -n "katex\|fix_katex" tools/check.py` → no matches). So the *gate* gap
persists even though the *tool* now exists. This is an observation only; not
part of the classification above and not something I fixed.

---

## A6-PLAT-005 — cumulative tests publish unequal marks, engine scores equal-weight → **tooling-defect**

### What is actually on disk now

`js/quiz.js:34-40`:
```js
function classify(pct) {
  if (pct >= 70) return { label: 'First-class level', cls: 'first' };
  if (pct >= 60) return { label: 'Upper-second level', cls: 'two-one' };
  if (pct >= 50) return { label: 'Lower-second level', cls: 'two-two' };
  if (pct >= 40) return { label: 'Third-class level', cls: 'third' };
  return { label: 'Further study recommended', cls: 'fail' };
}
```

`js/quiz.js:141`:
```js
var pct = Math.round(100 * correct / cfg.questions.length);
```

There is no per-question `marks` field anywhere in the scoring path.

`data/parts/assessments-fc-integration-extra.js:20` (markScheme, exam object):
```
"40 marks over 14 questions, 90 minutes… Allocation: Q1–Q9 and Q11–Q13 are 3 marks each … Q10 and Q14 are 2 marks each … Total 40."
```

### My independent computation

I parsed the `[N marks: …]` prefix out of every `explain` in every
`*-module-test` exam object myself:

```
fc-integration-module-test                       nq=14 tags=14 sum=40 [3,3,3,3,3,3,3,3,3,2,3,3,3,2]
y2-corporate-finance-and-capital-markets-…       nq=14 tags=14 sum=40 [3,3,3,3,3,3,3,3,2,3,3,3,3,2]
y2-econometrics-1-module-test                    nq=14 tags=14 sum=40 [3,3,3,3,3,3,3,3,3,2,3,3,3,2]
y2-econometrics-2-module-test                    nq=14 tags=14 sum=40 [3,2,3,3,3,3,3,3,3,3,3,3,3,2]
y2-machine-learning-module-test                  nq=14 tags=14 sum=40 [3,2,3,3,3,2,3,3,3,3,3,3,3,3]
y2-operations-research-module-test               nq=14 tags=14 sum=40 [3,3,3,3,3,3,3,3,3,2,3,3,3,2]
y3-derivatives-and-structured-products-…         nq=14 tags=14 sum=40 [3,3,3,3,3,3,3,3,3,2,3,3,3,2]
y3-financial-engineering-and-stochastic-…        nq=14 tags=14 sum=40 [3,3,3,3,3,3,3,2,3,3,3,3,3,2]
y3-investment-and-portfolio-management-…         nq=14 tags=14 sum=40 [3,3,3,3,3,3,3,3,3,2,3,3,3,2]
fc-multivariable / fc-optimisation / fc-probability / fc-statistical-inference /
y1-mathematical-foundations / y1-probability-and-statistics                tags=0
```

Nine tests carry marks, six do not — exactly as filed. Every one of the nine
sums to 40 and its per-question tags agree with its own `markScheme` prose, so
**the content is internally consistent**.

Band crossings, recomputed from scratch (not copied from the finding):

```
8 of 14, all eight 3-mark:  round(100*8/14)  = 57 → Lower-second
                            round(100*24/40) = 60 → Upper-second
7 of 14, the seven cheapest (2+2+3·5 = 19):
                            round(100*7/14)  = 50 → Lower-second
                            round(100*19/40) = 48 → Third-class
```

Both reproduce exactly. I then enumerated **all 2^14 = 16,384** correct/incorrect
patterns for the fc-integration mark vector:

```
subsets whose equal-weight band ≠ mark-weighted band: 1,287 of 16,384 = 7.86 %
```

Crossings occur only at k = 7 and k = 8 correct. Maximum divergence in
percentage points is 3 (57 % vs 60 %).

The second sub-claim also reproduces: `grep -rn markScheme js/` returns only
`render.js:428` and `render.js:486`, both inside problem-set renderers
(`psEntry` and the sheet list). `quizBlock` (`js/render.js:403-411`) reads only
`d.title`, `d.estMinutes` and injects the quiz slot — it never touches
`d.markScheme`. I counted the exam objects:

```
exam objects: 36    of which carry a markScheme: 19
```

So 19 authored mark schemes are dead data.

### Verdict

**tooling-defect.** Nothing in `data/parts/` is wrong: the nine tests are
self-consistent, sum correctly, and their own prose already says the
70/60/50/40 bands are "self-calibration only … not Imperial grade boundaries".
The mismatch is entirely on the code side:

1. `js/quiz.js:141` has no optional per-question `marks` support.
2. `js/render.js` `quizBlock()` never renders an exam's `markScheme`, so 19 of
   36 exam objects carry a field the learner can never see.

I recommend **no content edit**. Rewording nine files to disclaim their own
mark schemes would degrade genuinely good content to work around a renderer
limitation. If this is fixed at all it should be a fix-phase change to
`js/quiz.js` (honour an optional `q.marks`, defaulting to 1) plus one line in
`quizBlock` to surface `d.markScheme` — but that is a code change outside my
read-only remit and outside "minimal edit".

---

## A6-PLAT-006 — broken project anchor `#option-pricer` → **confirmed-defect**

### What is actually on disk now

`content/year-3/derivatives-and-structured-products/lesson-05-spreads-exotics-structured-products.html:822`
```html
<p>The <a href="../../../projects.html#option-pricer">option-pricing engine</a> project is the natural home for this page's code: …
```

### My independent computation

I extracted every project id from `data/projects.js` myself (17 of them) and
every `interview-prep.html#…` id, then walked **every** `.html` file in the
tree and resolved each `projects.html#…` / `interview-prep.html#…` fragment
against those pools:

```
total project/interview fragment links: 214
unresolved: [('./content/year-3/derivatives-and-structured-products/lesson-05-spreads-exotics-structured-products.html',
              'option-pricer', '../../../projects.html')]
```

One broken link out of 214 — the verifier said 213 resolve, i.e. 214 total.
Confirmed.

The intended target exists (`data/projects.js:662`):
```js
  id: 'options-pricing-tool',
  title: 'Options-pricing tool',
```

and `js/render.js:311` selects strictly by equality:
```js
var chosen = projects.filter(function (p) { return p.id === sel; })[0];
```
so `#option-pricer` yields `undefined` and the detail pane is never appended.
There is no element with `id="option-pricer"` anywhere in the tree
(`grep -rn "option-pricer"` returns this one line only).

`data/projects.js` is a build aggregate of `data/parts/projects-*.js`, but the
broken link is in a hand-written lesson page, so no rebuild is implicated.

### Minimal fix

File: `content/year-3/derivatives-and-structured-products/lesson-05-spreads-exotics-structured-products.html`

old:
```
<a href="../../../projects.html#option-pricer">option-pricing engine</a>
```
new:
```
<a href="../../../projects.html#options-pricing-tool">option-pricing engine</a>
```

Unique in the file and in the repository. Link text unchanged.

---

## A6-PLAT-007 — crosswalk records `volatility-and-entropy-bounds` as wholly uncovered → **confirmed-defect** (docs only)

### What is actually on disk now

`docs/EFDS_2024_COHORT_CROSSWALK.md`

line 63:
```
| volatility-and-entropy-bounds | **not covered — see below** |
```

lines 66–69:
```
**Confirmed topics still missing:** `volatility-and-entropy-bounds`
(Hansen–Jagannathan bounds) and a full treatment of the **intertemporal CAPM**.
Both are asset-pricing-theory strands rather than stochastic-calculus ones;
they are recorded here as genuine gaps for a later batch, not silently dropped.
```

line 160:
```
honest gaps recorded (volatility/entropy bounds, intertemporal CAPM, ESG
```

The table's own column header (line ~52 / ~127) is `| Official topic | Covered by |`
under the heading **"Major confirmed topics → platform lessons"**, and sibling
rows legitimately use cross-module attribution, e.g.
`| capm; apt-and-factor-models; cross-section-of-returns | cross-linked to IPM L03 and y2-corporate-finance |`.

### What the platform actually contains

Hansen–Jagannathan **volatility** bound, verbatim sites:

- `content/year-3/financial-engineering-and-stochastic-calculus.html:123` —
  derivation from `Cov(m,R^e) = ρ σ(m) σ(R^e)` with `|ρ| ≤ 1`.
- `…:222` — stated in the "Key definitions" box.
- `…:240` — on the module formula sheet.
- `…:309` — an "Applied case study: the equity premium puzzle in four verified
  steps" built entirely on the bound.
- `content/year-3/investment-and-portfolio-management/lesson-03-capm-factors-alpha-beta.html:80`
  (objectives), `:207` (derivation), `:226` (Step 6 of the worked example, bound
  shown tight), `:612` (formula sheet), `:629` (practice question).
- `data/parts/module-y3-financial-engineering-and-stochastic-calculus.js:34`
  (flashcard front "Hansen–Jagannathan bound") and `:69` (bank question).
- `data/parts/assessments-ps-year3-a.js:182` — an 8-mark exam question with
  mark scheme, model answer, and a listed common error
  ("Stating the Hansen–Jagannathan bound as σ(m) alone, dropping the division
  by E[m].").

**Entropy** bounds: genuinely absent. `grep -rniE entropy content/year-3/`
returns only the FE hub overview sentence (line 54, which names the topic in
passing) and the topic checkbox (line 97). Everything else matching "entropy"
platform-wide is decision-tree impurity in `y2-machine-learning L04` and the
`-x ln x` integral in `fc-integration L10` — unrelated.

### My independent computation

IPM L03 Step 6, recomputed from the stated premises
(`m = βg^{-γ}`, β = 0.98, γ = 4, g ∈ {1.03, 0.99} equally likely,
payoff {1.20, 0.85}):

```
m_good  = 0.98·1.03^-4 = 0.870717
m_bad   = 0.98·0.99^-4 = 1.020200
E[m]    = 0.945459        σ(m) = ½|1.0202-0.870717| = 0.074741
σ(m)/E[m]                       = 0.079053
p       = 0.956015        R_f  = 1/0.945459 = 1.057688
E[R]    = 1.072159        premium = 0.014471
σ(R)    = 0.183051        Sharpe  = 0.014471/0.183051 = 0.079053
```

The page's `0.074741 / 0.945459 = 0.079053` and its claim that the asset's own
Sharpe ratio equals the bound exactly both reproduce to 6 d.p.

FE hub case study, recomputed:

```
market Sharpe   = 0.06/0.16      = 0.375
E[m]            = 1/1.01         = 0.9901
σ(m) bound      = 0.375·0.9901   = 0.3713
γ ≥ 0.3713/0.02                  = 18.56   (page says "γ ≥ 18.6")
equity-premium arithmetic: Cov ≈ 0.2·0.01·0.20 = 0.000400; 0.06/0.000400 = 150 ✓
```

All of it holds. This is not a passing mention — it is derived twice, worked
numerically twice, on two formula sheets, flashcarded, banked, and examined.

### Verdict

**confirmed-defect.** Under the table's own convention (`Covered by` = platform
lessons, cross-links permitted and used two rows above), IPM L03 covers the
volatility half of this compound topic. Recording the whole slug as
"not covered", and repeating that in the Summary's list of four gaps, is false
and would misdirect a later batch into rebuilding existing material.

Severity: I would file this **low**, not medium — `docs/` is internal project
documentation, not learner-facing content, so no learner is misinformed.

### Minimal fix (three string replaces in `docs/EFDS_2024_COHORT_CROSSWALK.md`)

(1) table row, line 63

old:
```
| volatility-and-entropy-bounds | **not covered — see below** |
```
new:
```
| volatility-and-entropy-bounds | volatility bound: FE hub (derivation, definitions, formula sheet, equity-premium case study) and cross-linked to IPM L03; entropy bounds **not covered — see below** |
```

(2) gap paragraph, lines 66–67

old:
```
**Confirmed topics still missing:** `volatility-and-entropy-bounds`
(Hansen–Jagannathan bounds) and a full treatment of the **intertemporal CAPM**.
```
new:
```
**Confirmed topics still missing:** the entropy half of
`volatility-and-entropy-bounds` (the Hansen–Jagannathan *volatility* bound is
derived and worked; entropy bounds are not) and a full treatment of the
**intertemporal CAPM**.
```

(3) Summary, line 160

old:
```
honest gaps recorded (volatility/entropy bounds, intertemporal CAPM, ESG
```
new:
```
honest gaps recorded (entropy bounds, intertemporal CAPM, ESG
```

No ids, URLs, table structure or unrelated rows are touched.

---

## A6-PLAT-008 — crosswalk records `esg-and-sustainable-investing` as not covered → **curriculum-uncertainty**

### What is actually on disk now

`docs/EFDS_2024_COHORT_CROSSWALK.md`

line 137:
```
| esg-and-sustainable-investing | **not covered — see below** |
```

lines 140–142:
```
**Confirmed topics still missing or thin:** `esg-and-sustainable-investing`
is not covered; `behavioural-finance` and `liquidity-and-intermediation` are
referenced but not developed into their own lessons. Recorded as genuine gaps.
```

### What the platform actually contains

I verified every site the finding names.

- `data/parts/assessments-ps-year3-b.js:30`, set
  `ps-y3-investment-and-portfolio-management`, Q2(d) verbatim:
  > "(d) Give one channel through which an ESG screen could lower a portfolio's
  > expected return and one through which ESG information could raise it. *[1]*"

  with a B1 entry in the mark scheme (line 37) and a full model answer (line 44
  onward). Q2's own title is "Alpha versus beta, value versus momentum, ESG
  (8 marks)".
- `content/year-3/investment-and-portfolio-management.html:219` — hub key-terms
  definition of ESG investing; `:62` a "why it matters" bullet; `:85` a stated
  learning outcome; `:102` a topic checkbox.
- ESG also appears on `content/year-3/economics-and-finance-of-climate-change.html:47`
  and `content/year-3/final-project-questions-and-methods.html:208`.

But there is **no ESG lesson**. I counted directly:

```
IPM lesson-01 … lesson-05:  grep -c ESG  →  0, 0, 0, 0, 0
```

### Why I did not classify this as a defect

The column being filled in is `Covered by` under the heading
**"Major confirmed topics → platform lessons"**. Every other cell in that column
names lessons (`IPM L03`, `IPM L05`, `cross-linked to y2-machine-learning L05`).
On that reading, "not covered" is *true*: no lesson covers ESG.

Contrast with PLAT-007, where the entry is false under any reading, because a
lesson (IPM L03) does cover the volatility bound in full.

The residual issue is one of labelling consistency, not fact: the same
paragraph calls `behavioural-finance` and `liquidity-and-intermediation` "thin —
referenced but not developed into their own lessons", and ESG's platform
footprint (hub definition + learning outcome + checkbox + one assessed mark) is
arguably a touch larger than theirs. I checked those two for fairness:
`behavioural-finance` inside IPM is hub-only (lines 54, 89, 99) plus an assessed
prospect-theory part in `ps-year3-b` Q3; `intermediation` inside IPM is hub-only
(lines 54, 101). So the three are broadly comparable and the label boundary
between "thin" and "not covered" is a drafting judgement.

Whether one assessed mark and a hub definition promote a topic from
"not covered" to "thin" has no single right answer. Documented, not fixed.

### Verdict

**curriculum-uncertainty.** No edit recommended. If the project owner prefers
maximal consistency, the smallest possible change would be
`**not covered — see below**` → `**thin — see below**` on line 137 plus
`is not covered;` → `is defined on the hub and assessed at one mark but has no
lesson;` on line 141 — but this is a labelling preference, not a correction.

---

## A6-PLAT-009 — three v1 hubs carry only one `data-lesson-state` span → **confirmed-defect** (cosmetic, purely additive)

### What is actually on disk now

`content/foundation-companion/integration.html:58-67` — a plain `<ol>`; nine
rows with no status marker and one with:
```html
<li><a href="integration/lesson-01-riemann-sums.html">Riemann sums and the area idea</a> — reinforcement · 40 min</li>
…
<li><a href="integration/lesson-10-improper-type-ii-and-failures.html">Unbounded integrands and failing expectations</a> — reinforcement · 60 min <span data-lesson-state="fc-integration-l10"></span></li>
```

`content/year-2/econometrics-1.html:58-66` and
`content/year-2/corporate-finance-and-capital-markets.html:59-67` have the same
shape (eight bare rows + one with `y2-econometrics-1-l09` / `y2-cf-l09`).

The documented convention, `docs/content-guide.md:170-175`:
> **Hub lesson rosters**: the hub page lists lessons in a `table` with class
> `lesson-roster`; each row carries `<span data-lesson-state="{lessonId}"></span>`
> (the shell paints ✓/not started), the estimated minutes, and the lesson type.

The shell handler, `js/core.js:668-674`:
```js
/* hub lesson rosters: <span data-lesson-state="lessonId"></span> gets a tick */
function paintLessonStates() {
  document.querySelectorAll('[data-lesson-state]').forEach(function (elm) {
    var done = EFDS.progress.isLessonDone(elm.dataset.lessonState);
    elm.innerHTML = done ? '<span class="done-tick">✓ done</span>' : '<span class="muted small">not started</span>';
  });
}
```

So on these three hubs exactly one row of 10 / 9 / 9 paints "not started" and
the rest paint nothing — a visibly ragged list.

### My independent computation

I enumerated every hub page (any non-lesson `content/**/*.html` linking to two
or more `lesson-NN-*.html` files) and counted `lesson-roster` occurrences
against `data-lesson-state` occurrences:

```
content/year-2/econometrics-1.html                        lessons= 9 roster=0 states=1  MISMATCH
content/year-2/corporate-finance-and-capital-markets.html lessons= 9 roster=0 states=1  MISMATCH
content/foundation-companion/integration.html             lessons=10 roster=0 states=1  MISMATCH
content/foundation-companion/algebra.html                 lessons= 2 roster=1 states=2
content/foundation-companion/python.html                  lessons= 4 roster=1 states=4
content/year-3/financial-engineering-and-stochastic-…     lessons= 5 roster=1 states=5
content/year-3/derivatives-and-structured-products.html   lessons= 5 roster=1 states=5
content/year-3/investment-and-portfolio-management.html   lessons= 5 roster=1 states=5
content/year-2/machine-learning.html                      lessons= 5 roster=1 states=5
content/year-2/operations-research.html                   lessons= 5 roster=1 states=5
content/year-2/econometrics-2.html                        lessons= 5 roster=1 states=5
content/year-1/probability-and-statistics.html            lessons= 6 roster=1 states=6
content/year-1/mathematical-foundations.html              lessons= 6 roster=1 states=6
content/foundation-companion/probability.html             lessons= 6 roster=1 states=6
content/foundation-companion/statistical-inference.html   lessons= 6 roster=1 states=6
content/foundation-companion/optimisation.html            lessons= 6 roster=1 states=6
content/foundation-companion/multivariable.html           lessons= 6 roster=1 states=6
```

17 real multi-lesson hubs: 14 compliant, 3 mismatched. (My first pass also
flagged `content/foundation-companion/descriptive-statistics.html`, but that is
a false positive — it is a single-page module,
`data-lesson-complete="fc-descriptive-statistics-main"`, and its only
`lesson-NN` links point into *other* modules from prose. The verifier's "three"
is right; their denominator of "21 modules" is a little loose but immaterial.)

The fix is safe because every id already exists as a progress key:
`isLessonDone` is a plain localStorage lookup (`js/core.js:167`,
`return !!EFDS.progress.lessons()[id];`) — no registry entry is required — and
each lesson page already declares its own id:

```
fc-integration-l01 … l10        (10 pages, all present)
y2-econometrics-1-l01 … l09     ( 9 pages, all present)
y2-cf-l01 … l09                 ( 9 pages, all present)
```

### Verdict

**confirmed-defect**, low severity, cosmetic. The list is not broken, but the
lone marker on the last row implies the absence of markers above it means
something, and per-lesson progress is invisible on three of the platform's
seventeen multi-lesson hubs. The counter-argument — these are pre-Stage-A v1
hubs and §4b is a Stage-A-onward convention — is real, so a reviewer could
legitimately downgrade this to optional-improvement. I keep it as a defect
because the single span was added by A3, which is what created the ragged state.

### Minimal fix — 25 purely additive edits

Pattern: append ` <span data-lesson-state="{lessonId}"></span>` immediately
before the closing `</li>` of each earlier lesson row. No id, URL, list type or
text changes.

`content/foundation-companion/integration.html` (9 edits, lines 58–66) —
append to each `</li>`:

| line | id to insert |
|---|---|
| 58 `lesson-01-riemann-sums` | `fc-integration-l01` |
| 59 `lesson-02-antiderivatives-ftc` | `fc-integration-l02` |
| 60 `lesson-03-properties-consumer-surplus` | `fc-integration-l03` |
| 61 `lesson-04-substitution` | `fc-integration-l04` |
| 62 `lesson-05-integration-by-parts` | `fc-integration-l05` |
| 63 `lesson-06-partial-fractions` | `fc-integration-l06` |
| 64 `lesson-07-improper-integrals` | `fc-integration-l07` |
| 65 `lesson-08-densities-expected-values` | `fc-integration-l08` |
| 66 `lesson-09-monte-carlo-finance` | `fc-integration-l09` |

Representative pair (line 58):

old
```
<li><a href="integration/lesson-01-riemann-sums.html">Riemann sums and the area idea</a> — reinforcement · 40 min</li>
```
new
```
<li><a href="integration/lesson-01-riemann-sums.html">Riemann sums and the area idea</a> — reinforcement · 40 min <span data-lesson-state="fc-integration-l01"></span></li>
```

`content/year-2/econometrics-1.html` (8 edits, lines 58–65) — ids
`y2-econometrics-1-l01` … `-l08`, matched to
`lesson-01-regression-question`, `lesson-02-simple-ols`,
`lesson-03-multiple-regression-ovb`, `lesson-04-inference`,
`lesson-05-functional-form`, `lesson-06-heteroskedasticity`,
`lesson-07-python-implementation`, `lesson-08-causality-preview`.

`content/year-2/corporate-finance-and-capital-markets.html` (8 edits,
lines 59–66) — ids `y2-cf-l01` … `-l08`, matched to
`lesson-01-time-value-of-money`, `lesson-02-annuities-npv-irr`,
`lesson-03-bonds-duration`, `lesson-04-risk-and-return`,
`lesson-05-portfolio-theory`, `lesson-06-capm-beta`,
`lesson-07-market-efficiency-factors`, `lesson-08-python-portfolio-analytics`.

Each `<li>` line is unique within its file, so each edit applies as a plain
string replace.

---

## A6-PLAT-010 — `fc-integration-ps1` missing `moduleId` / `subject` / `level` → **confirmed-defect**, *with a corrected fix value*

### What is actually on disk now

`data/parts/assessments-fc-integration.js:7-19`:
```js
EFDS.assessments.problemSets.push({
  id: "fc-integration-ps1",
  title: "Integration and its applications — problem set 1",
  required: [
    { topic: "ftc", level: 2 },
    …
  ],
  estMinutes: 90,
  marks: 40,
  difficulty: "intermediate",
  brief: "<p>Six questions, 40 marks, 90 minutes. …",
```

### My independent computation

I parsed every `EFDS.assessments.problemSets.push({…})` block across
`data/parts/assessments-*.js` and tested for the three keys:

```
total problem sets: 79
MISSING ('data/parts/assessments-fc-integration.js', 'fc-integration-ps1', ['level', 'moduleId', 'subject'])
```

Exactly one deficient set out of 79. Confirmed.

Consequence confirmed in `js/render.js:456-458`:
```js
if (fs && ps.subject !== fs) return false;
if (fl && (ps.level || '') !== fl) return false;
```
Any non-empty subject or level filter drops it. And `psEntry`
(`js/render.js:420`, `:425`) prints no level badge and no
"Belongs to …" module link because both are gated on `ps.level` / `ps.moduleId`.

### Where the finding is wrong

The finding proposes `level: "exam"`. That is **incorrect** on the platform's
own invariant. I tabulated `level` against `difficulty` over all 78 complete
sets:

```
(level, difficulty) counts:
  ('intermediate', 'intermediate') : 33
  ('exam',         'advanced')     : 31
  ('foundation',   'foundation')   : 14
  (None,           'intermediate') :  1   <- fc-integration-ps1
```

The mapping is 1:1 with zero exceptions: `exam` always pairs with
`difficulty: "advanced"`. `fc-integration-ps1` has `difficulty: "intermediate"`,
so the consistent value is `level: "intermediate"`. Setting `level: "exam"`
would either break the invariant or force a second, unrequested change to
`difficulty`.

The finding's supporting reason is also wrong on two counts:

- "40 marks" does not imply exam level — I found two sets with
  `level: "intermediate"` and `marks: 40`, plus foundation sets at 25, 27 and
  28 marks.
- "the brief already states exam standard" is false. The brief on disk reads:
  > "Six questions, 40 marks, 90 minutes. The set walks the full arc of the
  > module: Riemann sums, the Fundamental Theorem, the three core techniques,
  > improper integrals, and the probability and Monte Carlo applications."

  The phrase "exam-standard" appears in *other* sets' briefs (e.g.
  "Five exam-standard questions, 40 marks, 75 minutes under timed conditions"),
  not this one.

`moduleId: "fc-integration"` and `subject: "mathematics"` are both correct —
the four sibling sets `ps-integration-1/2/3` and `ps-integration-techniques`
all use exactly those, and `EFDS.moduleData["fc-integration"]` exists at
`data/parts/module-fc-integration.js:6`.

### Minimal fix

Field order follows the sibling convention (`id, title, moduleId, subject,
level, required, …` — see `ps-integration-1`).

File: `data/parts/assessments-fc-integration.js`

old:
```
  id: "fc-integration-ps1",
  title: "Integration and its applications — problem set 1",
  required: [
```
new:
```
  id: "fc-integration-ps1",
  title: "Integration and its applications — problem set 1",
  moduleId: "fc-integration",
  subject: "mathematics",
  level: "intermediate",
  required: [
```

**Propagation note.** `assessments.html:38` loads `data/assessments.js`, which
is an auto-generated concatenation (`tools/build.py`, header
`/* AUTO-GENERATED: concatenation of data/parts/assessments-*.js */`). I
verified the aggregate carries the identical byte sequence at
`data/assessments.js:119`, so the same replace must be applied there too, or
`tools/build.py` rerun. Editing only the part file would leave the live page
unchanged. I did not run the build.

---

## Summary of divergences from the A6 verifiers

1. **PLAT-004** is already fixed; the finding is stale, not wrong.
2. **PLAT-005** is a code-side limitation, not a content defect. Its arithmetic
   is correct (I reproduced both crossings and measured 7.86 % of answer
   patterns crossing a band), but the recommended content reword would damage
   correct material to accommodate the renderer.
3. **PLAT-008** does not meet the bar for a defect: unlike PLAT-007, "not
   covered" is true under the table's stated "covered by lessons" semantics,
   since no ESG lesson exists anywhere.
4. **PLAT-010**'s recommended `level: "exam"` is wrong — the platform's
   level↔difficulty pairing is 1:1 over 78/78 sets and `fc-integration-ps1`
   is `difficulty: "intermediate"`. The correct value is
   `level: "intermediate"`. The finding's justification ("the brief already
   states exam standard") does not match the text on disk.
5. **PLAT-009**'s "three hubs" is right; its "18 of 21 multi-lesson modules"
   denominator is not (I count 17 multi-lesson hubs, 14 compliant).
