# Stage B verification — `content/year-2/microeconomics-2.html`

Batch: **y2h-1a** · Page: Microeconomics 2 (module hub, 358 lines) · Read-only audit.

Method: whole page read; every number recomputed from first principles with `python3`
(exact `fractions.Fraction` / `sympy` where possible, never reusing the page's own
intermediate values); all five quiz questions solved from the stem alone before the
stored `answer`/`explain` was read; formula-sheet and definition-box entries compared
against standard statements; `patterns` arrays resolved against `data/mistake-patterns.js`
and judged against the misconception each distractor actually represents; cross-file
references (`data/curriculum-years.js`, `data/generated.js`, `data/assessments.js`,
`data/projects.js`, `js/quiz.js`, `js/render.js`) and every internal/external link checked.

---

## 1. Mini-lesson 1 — Cournot oligopoly

### Formal treatment
| Claim on page | Independent check | Verdict |
|---|---|---|
| \(\partial\pi_1/\partial q_1 = a - 2bq_1 - bq_2 - c\) | differentiating \((a-b(q_1+q_2))q_1-cq_1\) w.r.t. \(q_1\) | ✅ |
| BR \(q_1=(a-c-bq_2)/(2b)\) | ✅ | ✅ |
| second derivative \(-2b<0\) ⇒ max | ✅ | ✅ |
| \(q^*=(a-c)/(3b)\) | ✅ | ✅ |
| \(n\) firms: \(q^*=\frac{a-c}{(n+1)b}\), \(Q^*=\frac{n}{n+1}\frac{a-c}{b}\) | ✅ standard | ✅ |
| \(n\to\infty\) ⇒ \(Q\to(a-c)/b\) (competitive) | ✅ | ✅ |
| downward-sloping BR = strategic substitutes | ✅ | ✅ |

### Worked example (\(P=120-Q\), \(c=30\))
Recomputed exactly (`Fraction`):

- \(q^*=30\), \(Q^*=60\), \(P^*=60\), \(\pi_i=900\), combined \(1800\) — **matches page**.
- Monopoly: \(Q_m=45\), \(P_m=75\), \(\pi=2025\) — **matches**.
- Bertrand: \(P=c=30\), \(Q=90\), \(\pi=0\) — **matches**.
- Cournot DWL: \(\int_{60}^{90}(90-Q)\,dQ\); antiderivative values \(90\cdot90-8100/2=4050\)
  and \(90\cdot60-3600/2=3600\); DWL \(=450\). Triangle cross-check \(\tfrac12(30)(30)=450\)
  — **matches, including both bracketed intermediate numbers printed on the page**.
- Monopoly DWL \(=\tfrac12(45)(45)=1012.5\); ratio \(1012.5/450=2.25\), so
  "more than double" is **correct**.

### Practice solutions
- **Sol 1** (\(P=100-Q\), \(c=10\)): \(q^*=30\), \(Q=60\), \(P=40\), \(\pi=900\) — **matches**.
  The remark that this equals the worked example because \(a-c=90\) in both is correct.
- **Sol 2** (asymmetric, \(c_1=30\), \(c_2=60\)): solved independently with `sympy`
  → \(q_1=40\), \(q_2=10\), \(Q=50\), \(P=70\), \(\pi_1=1600\), \(\pi_2=100\), share \(=1/5=20\%\).
  **All match.** The closed form \(q_i=\frac{a-2c_i+c_j}{3b}\) reproduces both
  (\(120-60+60)/3=40\), \((120-120+30)/3=10\)) — **correct**.
  Every intermediate algebra line ("multiply by 2 again: \(4q_1=180-60+q_1\)") checks out.

**No defects in mini-lesson 1.**

---

## 2. Mini-lesson 2 — Externalities and the Pigouvian remedy

### Formal treatment
\(MSC=MPC+d\); market at \(D=MPC\); optimum at \(D=MSC\); \(Q^*<Q_m\); DWL = area between
\(MSC\) and \(D\) on \([Q^*,Q_m]\); \(t=d\) at the optimum. All standard and correctly stated,
including the correct location of the tax (marginal damage **at the optimum**).

### Worked example (\(D=100-Q\), \(MPC=20+Q\), \(d=20\))
- \(Q_m=40\), \(P_m=60\) ✅; \(Q^*=30\), marginal value \(70\) ✅ (\(MSC(30)=70\) too, so the
  page's "both 70" is right).
- Wedge at \(Q_m\): \(MSC(40)=80\), \(D(40)=60\) ⇒ 20 ✅. DWL \(=\tfrac12(10)(20)=100\) ✅.
  Integral cross-check \(\int_{30}^{40}(2Q-60)\,dQ=100\) ✅.
- Tax revenue \(20\times30=600\) ✅.
- The closing note ("the optimum is not zero pollution") is economically correct.

### Practice solutions
- **Sol 1** (\(D=90-Q\), \(MPC=30+Q/2\), \(d=15\)): \(Q_m=40\), \(P_m=50\), \(Q^*=30\),
  \(MSC(40)=65\), wedge 15, DWL \(=75\), revenue \(=450\). Integral cross-check
  \(\int_{30}^{40}(1.5Q-45)\,dQ=75\). **All match.**
- **Sol 2** (positive externality, \(D=60-Q\), ext. benefit 10, \(MC=20+Q\)):
  \(Q_m=20\), \(P_m=40\), \(MSB=70-Q\), \(Q^*=25\), wedge at \(Q_m\) = 10, DWL \(=25\),
  subsidy \(s=10\), budget cost \(250\). Integral cross-check \(\int_{20}^{25}(50-2Q)\,dQ=25\).
  **All match.** The "underproduces" sign and the transfer-vs-welfare-loss remark are correct.

**No defects in mini-lesson 2.**

---

## 3. Mini-lesson 3 — Adverse selection / lemons

### Uniform-quality model
\(\theta\sim U[0,3000]\), seller value \(\theta\), buyer value \(\tfrac32\theta\).
\(E[\theta\mid\theta\le p]=p/2\) ✅ (for \(p\le3000\), the relevant range).
Buyers offer \(\tfrac32\cdot\tfrac{p}{2}=\tfrac{3p}{4}\) ✅. Sustainability needs
\(p\le\tfrac{3p}{4}\) ⇒ \(p\le0\) ⇒ \(p=0\) ✅ — full unravelling, correctly derived, and the
sign of the inequality is on the right side.
General version: buyers offer \(k\,p/2\), market survives iff \(k/2\ge1\) ⇔ \(k\ge2\) ✅
(consistent with \(k=3/2<2\) collapsing).

### Two-type worked example
- \(p=\lambda\cdot1200+(1-\lambda)\cdot2400=2400-1200\lambda\) ✅.
- Peach participation \(p\ge2000\) ⇔ \(\lambda\le1/3\) ✅.
- \(\lambda=1/4\): \(p=2100\ge2000\) ✅ (300 + 1800 arithmetic correct).
- \(\lambda=1/2\): \(p=1800<2000\) ✅, peaches exit, lemon-only price 1200 ✅.

### Practice solution
Buyers value peaches at 2600: \(p=2600-1400\lambda\), \(p\ge2000\) ⇔ \(\lambda\le3/7\approx0.4286\)
— **verified exactly**; the comparative-static claim (threshold rises \(1/3\to3/7\) when
gains from trade on the good type rise) is correct.

*(One prose imprecision — see finding B-y2h-1a-004.)*

---

## 4. Key definitions box

| Entry | Check | Verdict |
|---|---|---|
| Nash equilibrium | "no player can raise their payoff by deviating **unilaterally**" — the unilateral qualifier is present | ✅ |
| Best-response function | correct; "Nash equilibria sit where best responses intersect" ✅ | ✅ |
| Pareto efficiency | correct, and correctly separates efficiency from fairness | ✅ |
| Externality | correct (falls on parties **outside** the transaction, not in the price) | ✅ |
| Public good | non-rival **and** non-excludable ✅ (correct pair, not the converse) | ✅ |
| Adverse selection | hidden **type**, **before** contracting ✅ | ✅ |
| Moral hazard | hidden **action**, **after** contracting ✅ | ✅ |
| Signalling / screening | signalling = informed side acts; screening = uninformed side offers a menu — **directions are the right way round** (this is the classic place a converse creeps in) | ✅ |
| Deadweight loss | correct | ✅ |

No definition is the converse of what is meant; no hypothesis dropped.

---

## 5. Formula summary table

| Row | Independent derivation | Verdict |
|---|---|---|
| Monopoly \(Q_m=\frac{a-c}{2b}\), \(P_m=\frac{a+c}{2}\) | \(P_m=a-b\frac{a-c}{2b}=\frac{a+c}{2}\) ✅; note \(MR=a-2bQ=c\) ✅ | ✅ |
| Cournot \(n\) firms | ✅ | ✅ |
| Asymmetric duopoly \(q_i=\frac{a-2c_i+c_j}{3b}\) | ✅, and the interiority hypothesis **is** stated ("valid while both quantities are positive") | ✅ |
| Bertrand \(P^*=c\) | ✅ | ✅ |
| Lerner \(\frac{P-MC}{P}=\frac{s_i}{|\varepsilon|}\) | correct Cournot form; monopoly \(s_i=1\) ✅ | ✅ |
| Grim trigger \(\delta\ge\frac{\pi_D-\pi_C}{\pi_D-\pi_N}\) | derived: \(\frac{\pi_C}{1-\delta}\ge\pi_D+\frac{\delta\pi_N}{1-\delta}\Rightarrow\delta(\pi_D-\pi_N)\ge\pi_D-\pi_C\) ✅ — **inequality direction and both differences correct** | ✅ |
| Bertrand special case \(\delta\ge\tfrac12\) | \(\frac{\pi_m-\pi_m/2}{\pi_m-0}=\tfrac12\) ✅ | ✅ |
| Pigouvian tax | evaluated at \(Q^*\) ✅ | ✅ |
| Exchange efficiency \(MRS^A=MRS^B=p_x/p_y\) | ✅ | ✅ |
| Samuelson \(\sum_i MRS_i=MRT\) | **sum**, not equality of individual MRS ✅ — the classic trap avoided | ✅ |
| Lemons survives iff \(k\ge2\) | ✅ consistent with the derivation above | ✅ |
| Second-price: bid = own value | correct conclusion, but **hypotheses missing** | ⚠ B-y2h-1a-002 |

---

## 6. Quiz — independent solutions before reading the key

All five solved from the stem alone first; then compared.

| # | Type | My answer | Stored | Agree? |
|---|---|---|---|---|
| 1 | numeric | \(q_i=30\), industry \(Q=60\) | 60 | ✅ |
| 2 | mc | "Both firms price at marginal cost and earn zero profit" (index 1) | 1 | ✅ |
| 3 | numeric | \(Q_m=60\), \(Q^*=48\), DWL \(=\tfrac12(12)(12)=72\) | 72 | ✅ |
| 4 | mc | "Smokers … buy life insurance at any given premium" (index 1) | 1 | ✅ |
| 5 | numeric | \(\frac{\pi_m/2}{1-\delta}\ge\pi_m\Rightarrow\delta\ge0.5\) | 0.5 | ✅ |

**Zero disagreements on the answer keys.**

Internal agreement (stem ↔ answer ↔ explanation ↔ working):

- **Q1** — explanation's benchmarks (monopoly 45, competition 90) recomputed and correct;
  algebra chain \(2q=90-q\Rightarrow q=30\) correct. ✅
- **Q2** — explanation correctly rules out every distractor including the "undercut for ever"
  one, and correctly notes two firms suffice. ✅
- **Q3** — explanation's \(MSC=32\), \(Q^*=48\), triangle base 12, height 12 all recomputed
  and correct; integral cross-check \(\int_{48}^{60}(Q-48)\,dQ=72\). ✅
- **Q4** — the three distractors are all genuinely moral hazard (post-contract hidden
  action), so the key is unique. ✅ (formatting issue: B-y2h-1a-003)
- **Q5** — every algebra line of the explanation verified, including the division by
  \(\pi_m>0\) and the final \(2\delta\ge1\). ✅

Structural checks: 4 choices ↔ 4 patterns on both mc questions; `patterns[answer]` is
`null` on both; numeric items use `pattern` (singular) as `js/quiz.js` expects;
tolerances sensible (0.01, 0.01, 0.001).

---

## 7. `patterns` / `pattern` tag audit

Every id used on the page resolves in `data/mistake-patterns.js`
(`algebra-slip`, `conditions-ignored`, `notation-misread`, `wrong-limits`,
`inequality-direction`), and the three ids referenced in the "Common mistakes"
prose box (`conditions-ignored`, `algebra-slip`, `sign-error`) also resolve.

Fit to the actual misconception:

| Location | Tag | Fit |
|---|---|---|
| Q1 (numeric) | `algebra-slip` | ✅ apt |
| Q2 choice 0 "monopoly price, share the market" | `conditions-ignored` | ✅ apt (applies the collusive outcome without checking the one-shot condition) |
| Q2 choice 2 "halfway between MC and monopoly" | `algebra-slip` | ❌ see B-y2h-1a-001 |
| Q2 choice 3 "no equilibrium, undercut for ever" | `notation-misread` | ❌ see B-y2h-1a-001 |
| Q3 (numeric) | `wrong-limits` | ✅ acceptable — the explanation's named error *is* using the wrong interval as the triangle base, and the platform already uses `wrong-limits` for wrong-range errors outside pure substitution (`content/foundation-companion/integration/lesson-08-…`, `content/year-3/advanced-machine-learning.html`) |
| Q4 (all `null`) | — | ✅ acceptable; `null` arrays are used elsewhere (`content/year-2/essential-skills-2.html`) and no id in the taxonomy names the selection/hazard confusion |
| Q5 (numeric) | `inequality-direction` | ✅ apt — the failure mode is flipping \(\delta\ge\tfrac12\) |

---

## 8. Applied case study — ride-hailing demand

The `pyrunner` block was executed verbatim under `python3`:

```
Estimated price elasticity: -0.499
```

**Identical to the `<pre class="expected-output">` on line 297.** (Raw slope
\(-0.499220\ldots\); the block is deterministic, no seed involved.)

Data self-consistency: \(1000\cdot1.2^{-0.5}=912.87\to913\), \(1000\cdot1.4^{-0.5}=845.15\to845\),
\(1000\cdot1.6^{-0.5}=790.57\to791\) — the table is a rounded exact \(\varepsilon=-0.5\) curve,
so the "\(\varepsilon\approx-0.5\)" reading is honest.

Prose numbers: \(1.2\times913=1095.6\) vs base 1000 ⇒ \(+9.56\%\), page says "about 9.6%" ✅.
Lerner claim: \(1/|\varepsilon|=1/0.499=2.004>1\) ✅, and the inference drawn (a Lerner index
above 1 is impossible with \(MC\ge0\), so an unconstrained monopolist would raise price
further — hence something must be disciplining the price) is economically correct.
Extension exercise: dropping \(m=1.6\) gives \(-0.5005\) (moves by 0.0013) — no claim is made
about the magnitude, so nothing to contradict. The exercise's own warning about
"otherwise comparable half-hours" pre-empts the causal-identification objection.
The log-log setup \(Q=Am^{\varepsilon}\) is a valid price elasticity because the surge
multiplier scales the price, so \(\ln(p_0m)\) differs from \(\ln m\) by a constant absorbed
into the intercept ✅.

---

## 9. Cross-file and link integrity

- Badges `BUSI50001` / Compulsory / Autumn / 7.5 ECTS match `data/curriculum-years.js`
  (`y2-microeconomics-2`) exactly.
- All 11 topic-checklist slugs match the module's `topics` array **in the same order**.
- Prerequisite text (partial derivatives level 3, constrained optimisation level 2)
  matches the module's `required` array.
- Assessment text (30% group presentation, 70% two-hour written exam) matches the
  module's `assessment` string; the "our own working conventions" disclaimer is present.
- Learning outcomes match the module's `learningOutcomes` verbatim.
- `data-readiness-module`, `data-progress-module`, `data-module` on the quiz and
  `data-lesson-complete="y2-microeconomics-2-overview"` all resolve
  (`data/generated.js` lesson id confirmed).
- Every internal link target exists: `econometrics-1.html`, `macroeconomics-2.html`,
  `../year-1/microeconomics-1.html`, `../year-1/mathematical-foundations.html`,
  `sources.html`, `plan.html`, `year1.html`, `year2.html`, `subject-economics.html`.
  `assessments.html#problem-sets` is emitted by `js/render.js:438`;
  `projects.html#consumer-demand` is consumed as a hash selector by `renderProjects`
  and `consumer-demand` exists in `data/projects.js:372`.
- All five external resource URLs are byte-identical to the ones used on other
  reviewed pages (`microeconomics-1.html`, `industrial-organisation.html`, `resources.js`).
- Textbook attributions (Varian, Perloff, Osborne, Cabral) are correct author/title pairs.

---

## Findings

### B-y2h-1a-001 — Two distractors in quiz Q2 are tagged with mistake patterns that do not describe their misconception
**Severity:** medium · **Classification:** confirmed-defect · **Line 249**

```json
"patterns": ["conditions-ignored", null, "algebra-slip", "notation-misread"],
```

Q2 is a purely conceptual Bertrand question containing no algebra and no notation.

- **Index 2** — "Prices are halfway between marginal cost and the monopoly price" — is
  tagged `algebra-slip`. The misconception is importing the *Cournot* intuition (outcome
  strictly between monopoly and competition) into a Bertrand game; no algebra is
  performed by the learner at all. `js/quiz.js:132–135` then prints *"Pattern to watch:
  algebra mistakes — Expand and factorise on separate lines…"* and logs the mistake, and
  `js/engine.js:382` routes the learner to `revisionTopics: ['algebra']`.
- **Index 3** — "No equilibrium exists because firms undercut for ever" — is tagged
  `notation-misread`, whose advice is *"Translate each symbol into words before
  manipulating"*. The misconception is about **equilibrium existence** (not seeing that
  the undercutting chain terminates at \(MC\)); it routes to `functions-graphs`.

Contrast index 0, which is correctly tagged `conditions-ignored`.

**Proposed fix:** retag both as `conditions-ignored` (the platform's established
catch-all for conceptual "applied the model outside its conditions" errors — cf.
`content/year-2/econometrics-2.html:353`, `content/year-2/machine-learning.html:369`),
or set them to `null` as `content/year-2/essential-skills-2.html` does for purely
conceptual distractors. **Not** `fixIsObvious`: two defensible replacements exist, so
the author should choose.

---

### B-y2h-1a-002 — Second-price auction formula-sheet row omits the private-values hypothesis and the "weakly" qualifier
**Severity:** low · **Classification:** confirmed-defect · **Line 213**

```html
<tr><td>Second-price auction</td><td>bid \(=\) own value</td>
<td>dominant strategy: your bid sets only whether you win, not what you pay</td></tr>
```

Truthful bidding is **weakly** dominant in a second-price sealed-bid auction **with
independent private values**. Both qualifiers are load-bearing:

- *Private values* — under common or interdependent values, bidding your own value
  estimate is not optimal (the winner's curse); this is exactly the distinction the
  module's auction topic teaches, and the page's own overview frames auctions as
  "strategic behaviour under **incomplete information**" (line 37).
- *Weakly* — a bidder who ties or never wins is indifferent, so the dominance is weak,
  not strict.

The platform states both correctly elsewhere: `data/generated.js` (the question bank for
this very module) reads *"In a second-price sealed-bid auction with private values, your
(weakly) dominant strategy…"*. The hub's formula sheet — the thing the learner revises
from — is the weaker statement.

**Proposed fix:** change the Notes cell to read "weakly dominant **with independent
private values**: your bid sets only whether you win, not what you pay". Wording choice
required, so not `fixIsObvious`.

---

### B-y2h-1a-003 — Quiz Q4's explanation typesets the English words "type" and "action" as KaTeX maths
**Severity:** low · **Classification:** confirmed-defect · **Line 264**

```json
"explain": "Adverse selection is about hidden \\(type\\) determining who enters the
contract: … The other three are hidden \\(action\\) after contracting — …"
```

`\(…\)` is the page's configured inline-maths delimiter (line 14), so KaTeX renders these
as the italic maths expressions \(t\cdot y\cdot p\cdot e\) and \(a\cdot c\cdot t\cdot i\cdot o\cdot n\) — visually
a product of variables, with maths letter-spacing, in the middle of prose. The intent is
clearly emphasis: the key-definitions box two screens up marks the same contrast with
`<em>type</em>` / `<em>action</em>` (lines 190–191), and this is the only place in
`content/` where an English word is wrapped in maths delimiters inside an `explain`.
`js/quiz.js:130` inserts `explain` via `innerHTML`, so HTML tags are supported there —
other pages already use `<em>` inside `explain` (e.g.
`content/foundation-companion/statistical-inference.html:168`).

**Proposed fix:** replace `\\(type\\)` → `<em>type</em>` and `\\(action\\)` →
`<em>action</em>`. Single correct replacement, no change of meaning.

---

### B-y2h-1a-004 — "one third too many lemons" does not describe the numbers it summarises
**Severity:** low · **Classification:** optional-improvement · **Line 172**

The worked example moves from the sustainability threshold \(\lambda\le\tfrac13\) to
\(\lambda=\tfrac12\), then concludes: *"The peach market has been destroyed by one third
too many lemons."* The excess lemon share is \(\tfrac12-\tfrac13=\tfrac16\), i.e. 50%
above the threshold — not one third. The only reading under which "one third" is exact is
"the excess is one third **of the realised** lemon share" (\(\tfrac16\div\tfrac12=\tfrac13\)),
which is not how the sentence parses.

This is prose, not a computed result, and nothing downstream depends on it, so it is an
optional-improvement rather than a defect. **Proposed fix:** e.g. "destroyed by a lemon
share half again above the one-third threshold", or simply "destroyed by too many lemons —
\(\tfrac12\) against a threshold of \(\tfrac13\)".

---

## Items considered and rejected (not reported as defects)

- **Q3's `wrong-limits` tag** — the named error in the explanation ("using … the full
  quantity range 0–60 as the base") genuinely is a limits error, and the platform already
  applies `wrong-limits` to non-substitution range errors. Acceptable.
- **Q4's all-`null` `patterns`** — no taxonomy id names the selection/hazard confusion;
  `null` is an established value.
- **"private provision free-rides towards zero"** (line 189) — hyperbolic but hedged by
  "towards"; standard pedagogical shorthand.
- **"undercutting by a penny"** (line 106) — discrete-price shorthand for a
  continuous-price argument; universal textbook usage, and the equilibrium stated is the
  correct continuous one.
- **Best-response functions written without the \(\max\{0,\cdot\}\) truncation** — the
  formula sheet explicitly flags "valid while both quantities are positive" for the
  asymmetric case, which is where the truncation bites.
- **British spellings, consistent rounding, the \(&lt;\) escaping inside KaTeX** — all correct
  per FIX-01.

---

## Summary

- Pages verified: **1**
- Quiz questions solved independently: **5**
- Disagreements with the stored answer key: **0**
- Numeric results recomputed: **~55** (worked examples, practice solutions, formula
  applications, quiz explanations, case-study regression) — **all matched**
- `expected-output` blocks executed: **1** — matched line for line
- Findings: **3 confirmed-defects (1 medium, 2 low), 1 optional-improvement**

The mathematics and the economics on this page are sound. Every equilibrium, comparative
static, welfare triangle and sign I could check is correct, the Cournot/Bertrand/Pigou/
Akerlof derivations are complete and correctly conditioned, the definition box avoids the
usual converses, and the quiz key is right on all five questions. The defects are one
learner-routing mis-tag, one missing hypothesis on a formula-sheet row, one markup slip
and one loose sentence.
