# A6 independent verification — Optimisation and Operations Research

**Verifier scope (files read in full):**

- `content/year-2/operations-research/lesson-01-formulating-linear-programs.html` (608 lines)
- `content/year-2/operations-research/lesson-02-simplex-and-duality.html` (805 lines)
- `content/year-2/operations-research/lesson-03-integer-programming.html` (731 lines)
- `content/year-2/operations-research/lesson-04-lagrange-kkt.html` (544 lines)
- `content/year-2/operations-research/lesson-05-dynamic-programming-bellman.html` (705 lines)
- `data/parts/module-y2-operations-research.js` (base part, 87 lines — read but not editable/expected to change)
- `data/parts/module-y2-operations-research.lessons.js` (72 lines)
- `data/parts/module-y2-operations-research.qbank.js` (462 lines)
- `data/parts/assessments-y2-operations-research-extra.js` (185 lines)

Read-only throughout. No content, data, tool or test file was modified. The only
file written is this report.

**What was checked, with counts**

| Item | Count | Method |
|---|---|---|
| Linear programmes solved independently | 48 distinct LP solves | `scipy.optimize.linprog` (HiGHS), plus exact vertex enumeration where fractions were claimed |
| Simplex tableaux replayed by hand, pivot by pivot | 4 complete runs (lesson 2 central example, lesson 2 hub/desks example, practice Q1, the broken-pivot debugging tableau) | manual row operations + exact `Fraction` arithmetic |
| Dual constructions + complementary-slackness recoveries | 8 | solved dual as its own LP and compared with primal marginals |
| Shadow-price / sensitivity-range claims | 6 ranges (\(b_1,b_2,b_3,c_x,c_y\) in lesson 2; \(b_3\) in the hub problem) | re-solved at every stated endpoint and one point outside each range |
| Branch-and-bound trees verified by full enumeration | 5 (lesson 3 central, lesson 3 checkpoint, PS Q3 with and without the linking constraint, lesson 3 counterexample) | `itertools` exhaustive subset enumeration |
| KKT problems with multipliers verified numerically | 9 | active-set algebra by hand, then `scipy.optimize.minimize` (SLSQP) and constraint perturbation |
| Bellman / backward-induction tables recomputed | 7 (3-period consumption ×2, log-utility continuous, 2-period inventory ×2, revenue management, both binomial trees) | full recomputation cell by cell |
| Value-iteration convergence claims | 2 (β=0.95 inventory fixed point; β=0.9 and β=0.8 error bounds) | value iteration to 1e-12, exact policy evaluation \((I-\beta P_\pi)^{-1}r_\pi\), closed-form fixed point |
| Python code blocks executed in page order | 21 executed, 21 passed, 5 correctly skipped | `python3 tools/run_code_examples.py 'content/year-2/operations-research/*.html'` |
| Lesson confidence-check questions | 25 (5 per lesson) | every numeric answer recomputed; every `answer` index re-read against its choice list |
| Question-bank questions / flashcards | 55 questions + 8 flashcards | every `answer` index checked; all 10 calculation items and every numeric claim in the explanations recomputed |
| Timed problem set 2 | 5 questions / 40 marks, plus mark scheme and model solutions | every number recomputed |
| Cumulative module test | 14 questions / 40 marks | every number recomputed; mark allocation reconciled with the mark-scheme text |
| Platform validators run (read-only) | `tools/check.py`, `tools/check_rosters.py`, `tools/check_duplicates.py` | all clean for this scope |

**Headline:** no computational, algebraic, logical or proof defect was found. Every
numerical claim I could reach reproduced exactly. The six findings below are all
**low severity**: five are cross-reference / naming / accuracy-of-description
inconsistencies, and one is a stale file-header comment. Nothing in this scope
would cause a learner to compute a wrong answer or learn a wrong method.

---

### A6-OPTI-001

- **Severity:** low
- **File:** `content/year-2/operations-research/lesson-04-lagrange-kkt.html`
- **Location:** `<h2>KKT contains linear-programming duality</h2>`, first paragraph (line 156)
- **Evidence:** *"Apply the conditions to the workshop LP of [lesson 1](lesson-01-formulating-linear-programs.html), written as a minimisation in standard form: minimise \(-3x-5y\) subject to \(x-4\le0\), \(2y-12\le0\), \(3x+2y-18\le0\), \(-x\le0\), \(-y\le0\)."*
- **Reproduction:** The linear programme \(\max 3x+5y\) s.t. \(x\le4\), \(2y\le12\), \(3x+2y\le18\) does not appear anywhere in lesson 1. Lesson 1's running workshop problem is Northbank Instruments, \(\max 30x+20y\) s.t. \(2x+y\le100\), \(x+y\le70\), \(y\le50\), with optimum \((30,40)\) worth 1,700. The \(3x+5y\) programme is on the module hub (`content/year-2/operations-research.html`, lines 122–126) and is worked in lesson 2 under the heading *"A second tableau: the module hub's desks-and-chairs problem, priced"*, which correctly attributes it to the hub:

  ```
  $ grep -c "3x+2y\\\\leq18" content/year-2/operations-research/lesson-01-formulating-linear-programs.html
  0
  $ grep -n "3x+2y\\\\leq18" content/year-2/operations-research.html
  123:$$ \max_{x,y}\; 3x+5y \quad\text{s.t.}\quad x\leq4,\; 2y\leq12,\; 3x+2y\leq18,\; x,y\geq0. $$
  ```

  The mathematics of the section is entirely correct: I re-derived \(\mu_1=0\), \(\mu_3=1\), \(\mu_2=1.5\) from stationarity and confirmed against `linprog`, which reports `ineqlin.marginals = [-0., -1.5, -1.]` at \((2,6)\) with objective 36; the dual objective \(4(0)+12(1.5)+18(1)=36\) closes the gap exactly.
- **Expected:** the cross-reference should point at the module hub (and/or lesson 2's second-tableau section), where that programme actually lives.
- **Actual:** it points at lesson 1, where a reader following the link will find a different problem with different data.
- **Recommended minimal fix:** change *"the workshop LP of `<a href="lesson-01-formulating-linear-programs.html">lesson 1</a>`"* to *"the desks-and-chairs LP of the `<a href="../operations-research.html">module hub</a>`, priced by tableau in `<a href="lesson-02-simplex-and-duality.html">lesson 2</a>`"*. No numbers change.
- **Confidence:** high

---

### A6-OPTI-002

- **Severity:** low
- **File:** `content/year-2/operations-research/lesson-04-lagrange-kkt.html`
- **Location:** `<h2>KKT contains linear-programming duality</h2>` (line 158) and Solution 5(d) (line 450)
- **Evidence:** line 158: *"one further assembly hour is worth 1 (that is, £100), **one further unit of varnishing capacity** is worth 1.5 (£150), and further capacity on the **desk line** — the slack constraint — is worth nothing."* Line 450 repeats *"One extra unit of varnishing capacity is worth \(\mu_2=1.5\), that is £150."*
- **Reproduction:** The same three constraints are named differently in three places on the platform:
  - module hub (`content/year-2/operations-research.html:122`): \(x\)=desks, \(y\)=chairs; \(x\le4\) is the **desk line**, \(2y\le12\) is the **chair line (packing)**, \(3x+2y\le18\) is the **assembly bay**.
  - lesson 2 (line 259): \(s_1\) = unused **desk-line** capacity, \(s_2\) = unused **chair-line** capacity, \(s_3\) = idle **assembly** hours.
  - problem-set version (`data/parts/assessments-ps-year2-a.js:181`): \(x\)=bookcases, \(y\)=desks; **carpentry** \(x\le4\), **varnishing** \(2y\le12\), **assembly** \(3x+2y\le18\).

  Lesson 4 mixes the hub framing for constraint 1 ("desk line", where \(x\) is desks) with the problem-set framing for constraint 2 ("varnishing", where \(y\) is desks). Under the problem-set framing, "desk line" would have to be the \(y\) row, not the \(x\) row, so the two names in the same sentence describe mutually incompatible product labellings.
- **Expected:** one consistent naming per problem instance. Since lesson 4 links to lesson 2 and the hub, the hub/lesson-2 naming ("chair-line capacity") is the consistent choice.
- **Actual:** "varnishing capacity" for \(2y\le12\) alongside "desk line" for \(x\le4\).
- **Recommended minimal fix:** replace both occurrences of "varnishing capacity" with "chair-line capacity" in lesson 4. The multiplier values (£100 and £150) are correct and unchanged.
- **Confidence:** high

---

### A6-OPTI-003

- **Severity:** low
- **File:** `content/year-2/operations-research/lesson-04-lagrange-kkt.html`
- **Location:** `<h2>Why this matters in EFDS</h2>`, second paragraph (line 39); repeated in `<h2>Interview explanation</h2>` (line 501)
- **Evidence:** line 39: *"…raises minimum monthly variance from \(3.011111\) to \(3.181818\) in percent-squared units, and **the multiplier on the excluded asset predicts the improvement from a partial relaxation to four decimal places**."* Line 501: *"the multiplier on the excluded asset predicted the gain from a small partial relaxation **to about four decimal places**."*
- **Reproduction:** the lesson's own Block 3 table (lines 314–320) and its step 7 (line 215) give the exact half-variance function \(V(\delta)=\tfrac{35}{22}-\tfrac{13}{11}\delta+\tfrac{45}{11}\delta^{2}\), which I verified by direct constrained minimisation:

  ```python
  import numpy as np
  from scipy.optimize import minimize
  S = np.array([[4.,1,3],[1,9,8],[3,8,16]])
  def V(d):
      f = lambda t: 0.5*np.array([t[0], 1+d-t[0], -d]) @ S @ np.array([t[0], 1+d-t[0], -d])
      return minimize(f, [0.7], method='Nelder-Mead',
                      options={'xatol':1e-12,'fatol':1e-14}).fun
  for d in (0.005, 0.01, 0.05):
      print(d, V(0)-V(d), (13/11)*d, (13/11)*d - (V(0)-V(d)))
  # 0.005  0.00580682  0.00590909  0.00010227
  # 0.010  0.01140909  0.01181818  0.00040909
  # 0.050  0.04886364  0.05909091  0.01022727
  ```

  The gap is \(\tfrac{45}{11}\delta^{2}\). At the smallest \(\delta\) the lesson tests, 0.005, the gap is \(1.02\times10^{-4}\); at \(\delta=0.01\) it is \(4.09\times10^{-4}\). Agreement "to four decimal places" would require a gap below \(5\times10^{-5}\), i.e. \(\delta<0.0035\). At \(\delta=0.01\) the predicted 0.011818 and the actual 0.011409 do not even agree to three decimal places once rounded (0.012 against 0.011).
- **Expected:** a claim consistent with the lesson's own table — e.g. "predicts the improvement from a small relaxation to within \(4\times10^{-4}\) at \(\delta=0.01\)", or "to two decimal places".
- **Actual:** "to four decimal places", overstating the first-order accuracy by roughly an order of magnitude — and mildly undercutting the lesson's own (correct and well-made) point that a multiplier's prediction degrades quadratically.
- **Recommended minimal fix:** in both places replace "to four decimal places" / "to about four decimal places" with "to within \(4\times10^{-4}\) at a relaxation of 0.01". Everything else in the sentence is correct: \(271/90=3.011111\), \(35/11=3.181818\) and \(\mu_3=13/11=1.181818\) all reproduce exactly.
- **Confidence:** high

---

### A6-OPTI-004

- **Severity:** low
- **File:** `data/parts/module-y2-operations-research.lessons.js`
- **Location:** lesson entry `y2-operations-research-l01`, `summary` field (line 19)
- **Evidence:** *"…writing the objective and every resource, requirement and definitional constraint, **the standard modelling patterns for blending, scheduling and network flow**, and the convex-polyhedron geometry…"*
- **Reproduction:** lesson 1's three formulations are (i) a product mix, (ii) a feed blend, (iii) a portfolio with linear risk constraints. Scheduling appears only as a one-clause counter-example telling the reader that *"Make A on Mondays and B on Tuesdays" is a scheduling answer that needs binary variables* (line 78) — i.e. explicitly out of scope. Network flow does not appear at all in lesson 1; the phrase surfaces only in lesson 3, in the total-unimodularity aside.

  ```
  $ grep -ci "network flow" content/year-2/operations-research/lesson-01-formulating-linear-programs.html
  0
  ```
- **Expected:** a summary describing what the page contains — product mix, blending and a linear-risk-constraint portfolio.
- **Actual:** the summary advertises two modelling patterns the page does not teach. The `summary` field is the search string for the lesson, so a learner searching "network flow" is sent to a page that does not cover it.
- **Recommended minimal fix:** change "blending, scheduling and network flow" to "product mix, blending and portfolio allocation". No other field changes; the registry entry is otherwise correct (id, url, type, gates, `appliesTopics`, `domains` all validate, and `check_rosters.py` passes).
- **Confidence:** high

---

### A6-OPTI-005

- **Severity:** low
- **File:** `data/parts/module-y2-operations-research.qbank.js`
- **Location:** flashcard *"Binary modelling patterns — big-M and fixed charge"* (line 454)
- **Evidence:** *"Either–or: with binary \(z\), write constraint A \(\leq Mz\) and constraint B \(\leq M(1-z)\) **so exactly one binds**."*
- **Reproduction:** lesson 1 defines the term precisely (`lesson-01`, Formal definition box): *"Constraint \(i\) is **binding** (equivalently active, equivalently tight) at \(\mathbf{x}\) if \(\mathbf{a}_i^{\top}\mathbf{x}=b_i\)."* The big-M either/or device makes exactly one of the two constraints **enforced** and relaxes the other; an enforced constraint need not hold with equality. Concretely, on lesson 3's own example (\(3x+2y\le60\) or \(2x+5y\le80\)), the plan \((0,0)\) satisfies whichever constraint is enforced with strict slack, so neither binds. The corresponding multiple-choice question earlier in the same file (line 123) states the same device correctly — *"so exactly one is relaxed"* — so the file is internally inconsistent with itself as well as with the lesson's definition.
- **Expected:** "so exactly one is enforced" (as the MC item in the same file already says).
- **Actual:** "so exactly one binds", conflating *enforced* with *binding* in a memorisation card, where the wording is what the learner will retain.
- **Recommended minimal fix:** change "so exactly one binds" to "so exactly one is enforced and the other is relaxed". The formulation itself (\(Mz\) / \(M(1-z)\)) and the fixed-charge pattern beside it are correct.
- **Confidence:** high

---

### A6-OPTI-006

- **Severity:** low
- **File:** `data/parts/module-y2-operations-research.qbank.js` and `data/parts/assessments-y2-operations-research-extra.js`
- **Location:** file-header comments (qbank lines 4–6; assessments-extra lines 5–6)
- **Evidence:** qbank: *"that base part, the hub confidence check (y2-operations-research-quiz), **the two lesson quizzes (y2-operations-research-l04-check, -l05-check)** and ps-y2-operations-research are untouched, and no item of theirs is repeated here."* The assessments-extra header makes the identical claim.
- **Reproduction:** the batch created five lesson pages, each with its own confidence check:

  ```
  $ grep -h '"id": "y2-operations-research-l0' content/year-2/operations-research/*.html
    "id": "y2-operations-research-l01-check",
    "id": "y2-operations-research-l02-check",
    "id": "y2-operations-research-l03-check",
    "id": "y2-operations-research-l04-check",
    "id": "y2-operations-research-l05-check",
  ```

  **No actual duplication resulted** — I compared every question-bank and assessment item against all 25 lesson-quiz questions and found no repeat (the closest coincidence is that the qbank's shadow-price item and lesson 2's quiz Q3 both have the answer 42, but they are different programmes: \(\max 5x+3y\) s.t. \(x+y\le10,\ 2x+y\le16\) against \(\max 5x+4y\) s.t. \(x+y\le9,\ 3x+2y\le24\)). The defect is confined to the provenance comment.
- **Expected:** the header should name all five lesson quizzes as the set that must not be duplicated.
- **Actual:** it names two, so a future maintainer extending the bank could believe the l01–l03 quizzes do not exist and duplicate one of their items.
- **Recommended minimal fix:** in both headers, replace "the two lesson quizzes (y2-operations-research-l04-check, -l05-check)" with "the five lesson quizzes (y2-operations-research-l01-check … -l05-check)". Comment-only change; no rendered content is affected.
- **Confidence:** high

---

## Checked but correct

Everything below was independently recomputed and **agreed exactly** with the page.

**Lesson 1 — formulating linear programs (all correct)**

- Product-mix LP: five feasible vertices \((0,0),(50,0),(30,40),(20,50),(0,50)\) with values \(0, 1500, 1700, 1600, 1000\); optimum £1,700 at \((30,40)\); slacks \((0,0,10)\). Reproduced both by independent \(2\times2\)-system vertex enumeration and by `linprog`. The two intersections correctly discarded as infeasible — \((70,0)\) and \((25,50)\) — verified infeasible.
- Calibration cut to 30 slots: new optimum £1,650 at \((35,30)\), labour slack 5. ✓
- Blending problem: optimum \((240/17,\ 140/17)=(14.117647,\ 8.235294)\), cost exactly £10.00; both nutrient rows tight (540 g, 280 units) as exact fractions \(9180/17\) and \(4760/17\). Rounding claim \(12(14)+45(8.235294)=538.588<540\) ✓.
- Portfolio: \((0.30,0.50,0.20)\), 5.85%, beta exactly 1.00; the "beta binds" case analysis (both blocked cases give beta 1.3 and 1.1) ✓; return-per-beta ranking \(5.8\overline{3},\ 6.000,\ 5.625\) ✓; the one-parameter family \((1.5t,\ 1-2.5t,\ t)\), \(t\in[0.2,1/3]\), objective \(6.0-0.75t\) ✓.
- \(\binom{40}{20}=137{,}846{,}528{,}820>1.3\times10^{11}\) ✓.
- Multiple-optima claim at \(c_x=40\): \((30,40)\) and \((50,0)\) both worth 2,000 ✓.
- Bank checkpoint: optimum £7.20m at \((60,60)\); funds and capital bind, retail cap slack ✓.
- Practice 1 \((30/7,39/7)\), \(405/7=57.857143\); practice 3 refinery \((136,144)\), £12,544, both contracts exactly met; practice 5(a)–(d) verdicts; practice 6 \((2/15,\ 0.6,\ 4/15)\) worth 7.4% with the range \(t\in[4/15,7/15]\) — all ✓.
- Quiz: 42 at \((6,4)\); 34 at \((4,6)\); three MC answer indices correct ✓.
- Convexity proof and the "average cannot exceed both" vertex argument: logically sound; the place where \(\lambda\ge0\) is used is correctly identified.
- Machining shadow price of £10/hr previewed here: verified against lesson 2 (\(b_1=106\to1{,}760\)).

**Lesson 2 — simplex and duality (all correct)**

- Every tableau entry of the two-pivot run reproduced with exact `Fraction` arithmetic, including the intermediate \(1/2,\ -1/2\), the ratio lists \(\{50,70\}\) and \(\{100,40,50\}\), the final basis \(\{x,y,s_3\}\) and the \(z\)-row \(z+10s_1+10s_2=1700\).
- The reduced-cost reading \(-5 = 20-15\) ✓; \(\mathbf{b}^\top\mathbf{u}=100(10)+70(10)+50(0)=1700\) ✓.
- Second tableau (desks/chairs): both pivots, the final basis \(\{s_1,y,x\}\) with \(s_1=2\), the dual \((0,\tfrac32,1)\) and \(4(0)+12(1.5)+18(1)=36\) ✓; the \(b_3\in[12,24]\) range with \(z^\star=b_3+18\) ✓; \(b_3=19\to37\) and \(b_2^{\text{chair}}=13\to37.5\) ✓.
- **Weak-duality proof**: each of the three steps is valid and the sign condition invoked at each is correctly identified (\(\mathbf{x}\ge\mathbf{0}\) at step 1, transpose identity at step 2, \(\mathbf{u}\ge\mathbf{0}\) at step 3). Corollary (i) certificate \(\mathbf{u}=(15,5,0)\) checked dual-feasible with bound 1,850, and \((20,30)\) checked primal-feasible with value 1,200 ✓.
- **Strong duality via the terminal tableau** and the **derivation of complementary slackness** from the collapsed chain: both arguments are correct as written.
- **Right-hand-side ranging.** \(b_1\in[90,140]\) with \(z^\star=10b_1+700\): confirmed at \(b_1=90,95,100,120,140\) and confirmed to fail at 80, 85 (overstates by 25) and 150 (overstates by 100). \(b_2\in[50,75]\) with \(z^\star=10b_2+1000\): confirmed, including the value sticking at 1,750 for \(b_2=80\) and \(b_2=100\), and the range failing at \(b_2=45\). \(b_3\): price 0 above 40, \(z^\star=1500+5b_3\) below, giving 1,650 at \(b_3=30\) ✓.
- **Objective-coefficient ranging.** \(c_x\in[20,40]\), \(c_y\in[15,30]\), value \(30c_x+800\) and \(900+40c_y\), the ties at each endpoint (1,400 / 2,000 / 1,500 / 2,100) and the slope reading \(1\le c_x/c_y\le2\) — all verified by re-solving.
- **Degeneracy block.** \(\max 3x+2y\) s.t. \(x+y\le4\), \(x+3y\le6\), \(x\le3\): optimum \((3,1)\), \(z=11\), all three slacks zero; dual optimal set \(\mathbf{u}=(2-3t,\ t,\ 1+2t)\), \(t\in[0,2/3]\), dual objective identically 11; HiGHS's primal marginals land at \(t=2/3\) and the separate dual solve at \(t=0\), exactly as described. The non-uniqueness moral is correct.
- The broken-pivot debugging tableau (largest ratio) produces RHS \(-40\) and reported objective 2,100 — reproduced exactly; the model answer's diagnosis is correct.
- Practice 1 (tableau to \(x=6,y=3,z=42\), prices \((2,1)\)), practice 2 (\(45.6\) at \((2.8,3.6)\) with dual \((0.8,3.6)\)), practice 4 (\(b_2\in[50,75]\), overtime: buy 5 hours, net gain £10), practice 6 (degeneracy) — all ✓.
- Quiz: 1,760; 42; minimum ratio 40; both MC indices ✓.

**Lesson 3 — integer programming (all correct)**

- Rounding counterexample: \(Z_{LP}=39\) at \((13/7,0)\); round-up infeasible (14 > 13); round-down-and-fill 32 at \((1,1)\); true \(Z_{IP}=33\) at \((0,3)\) — verified by exhaustive enumeration. Integrality gap 6; the 3% loss figure \(1/33\) ✓.
- Checkpoint counterexample \(\max 15x_1+8x_2\) s.t. \(5x_1+3x_2\le11\): \(Z_{LP}=33\), \(Z_{IP}=31\) at \((1,2)\), gap 2 ✓.
- **Branch-and-bound tree (capital budgeting).** Every node bound recomputed as a fractional knapsack and cross-checked as an LP: root 22.0 fractional on \(y_3\); \(y_3{=}0\) integral at 20; \(y_3{=}1\) bound 21.5 fractional on \(y_1\); \(y_1{=}0\) integral at 21; \(y_1{=}1\) bound \(64/3=21.3\overline{3}\); \(y_2{=}0\) bound 21 pruned on tie; \(y_2{=}1\) infeasible at cost 12. Seven nodes; optimum £21m at \(\{P2,P3,P4\}\) costing exactly £10m — confirmed against all 16 subsets (13 affordable). The profitability-index critique (20 against 21) ✓.
- Checkpoint tree (budget 7, Q1/Q2/Q3): root 17.6, children 17 (integral) and \(17.3\overline{3}\), then 16.5 pruned and infeasible — verified against all 8 subsets ✓.
- **Big-M sizing.** Relaxation values \(2800-700000/M\): 800 at \(M=350\) (integral, tight), 1,050 at \(M=400\), 2,799.30 at \(M=10^6\), and 0 at \(M=200\) with the optimum cut off — all four reproduced with `linprog`; true integer optimum 800 ✓.
- **Cardinality portfolio.** Unconstrained LP 6.1750% with four names \((0,0.2417,0.0583,0.35,0.35)\), beta exactly 1.0; best \(\le3\)-name subset \(\{B,D,E\}\) at \((0.35,0.30,0.35)\) worth 6.0750% with beta 0.98 — confirmed by solving all 25 admissible subsets independently; cost of the mandate 0.1000 pp ✓. The root-relaxation argument \(\sum y_i = 1/U = 2.857 < 3\) ✓. The infeasible node \(y_B{=}y_D{=}y_C{=}1\): minimum achievable beta \(0.7(0.35)+1.0(0.35)+1.6(0.30)=1.075>1\) ✓.
- Relaxation-bound proof (\(P_{IP}\subseteq P_{LP}\)) and the pruning-validity argument: correct as written, including the bound-rounding refinement for integer objective coefficients.
- Logical-implication table, semi-continuous pattern, cardinality pattern: all standard and correctly stated. Practice 2(d) big-M sizing \(M_1=15\), \(M_2=0\) is right and unusually careful.
- Practice 5 relaxation formula \(8(350)-2000(350/M)\); practice 6 feasibility, cost and root-relaxation argument; all ✓.
- Counting claims: \(2^{50}\approx1.1\times10^{15}\); \(\binom{100}{1}+\binom{100}{2}+\binom{100}{3}=166{,}750\); budget sweep 9→20, 10→21, 12→26 — all ✓.
- Quiz: 33; 22; both MC indices; the NP-hardness statement (0-1 IP feasibility is NP-complete, one of Karp's 21; knapsack \(O(nW)\) pseudo-polynomial; totally unimodular matrices give integral relaxations) — all accurate and correctly hedged.

**Lesson 4 — Lagrange, KKT and convex duality (all correct)**

- Checkpoint 1: \((3,2)\), \(\mu_1=2\), \(f=2=(2/\sqrt2)^2\) ✓.
- Corner worked example: interior guess yields \((13/6,-1/6)\) and is correctly rejected; corner \((2,0)\) with \(\lambda=4\), \(\mu_y=2\), \(U=16\); Hessian of \(-U\) is \(\operatorname{diag}(4,8)\), positive definite ✓. Both perturbation checks reproduce: budget 2→2.01 gives \(U=16.0398\) (prediction 0.04); \(y\ge-0.01\) gives \(U=16.0194\) at \((2.01,-0.01)\) (prediction 0.02) ✓.
- Checkpoint 2 (\(\max 10x-x^2+y-2y^2\), \(x+2y\le4\)): interior guess \(y=-0.25\) rejected; corner \((4,0)\), \(\lambda=2\), \(\mu_y=3\), \(U=24\) ✓.
- **Constraint-qualification counterexample.** \(\max x\) s.t. \(y\le(1-x)^3,\ y\ge0\): feasible set \(x\le1\), optimum \((1,0)\); \(\nabla f=(-1,0)\), active gradients \((0,1)\) and \((0,-1)\), LICQ fails, stationarity requires \(-1=0\). Reproduced exactly. (See "Not checked" for the one solver-run figure I could not reproduce bit-for-bit.)
- **Sufficiency proof.** All four steps check out, and the claim that dual feasibility is used exactly once (step 3) and affineness exactly once (step 4) is accurate; the \(x^2+y^2=1\) non-convexity remark is right.
- **Lagrangian dual and weak duality**: derivation and concavity argument correct; the "any \(\boldsymbol\mu\ge\mathbf0\) certifies a lower bound" reading is right.
- **Minimum-variance portfolio.** \(\Sigma\) reproduces the stated correlations (\(1/6,\ 3/8,\ 2/3\)); eigenvalues \(2.813226,\ 4.427009,\ 21.759764\) ✓ (positive definite). Unconstrained \(\Sigma^{-1}\mathbf1/(\mathbf1^\top\Sigma^{-1}\mathbf1)=(23/30,\ 17/45,\ -13/90)\) with variance \(271/90\) ✓. Long-only optimum \((8/11,\ 3/11,\ 0)\), \((\Sigma\mathbf w)=(35/11,\ 35/11,\ 48/11)\), \(\lambda=35/11=3.181818=\mathbf w^\top\Sigma\mathbf w\), \(\mu_3=13/11=1.181818\) ✓. Cost of the ban \(169/990=0.170707\) %², \(0.048510\) pp of volatility ✓. Exact \(V(\delta)=\tfrac{35}{22}-\tfrac{13}{11}\delta+\tfrac{45}{11}\delta^2\) confirmed at \(\delta=0,\ 0.005,\ 0.01,\ 0.02,\ 0.05\), with the \(25{:}1\) gap ratio and the minimiser \(\delta=13/90\) matching the unconstrained weight ✓.
- Two-asset checkpoint: \((4/3,-1/3)\) with variance \(11/3\); constrained \((1,0)\) with variance 4, \(\lambda=4\), \(\mu_2=1\), cost \(1/3\), correlation \(5/6\) ✓. Practice 4(d) volatility cost \(2-\sqrt{11/3}=0.085146\) ✓.
- Practice 1: \((2.4,0.8)\), \(\mu_1=1.2\), \(f=1.8=9/5\) ✓. Practice 5 multipliers and dual objective 36 ✓.
- Quiz: \(\mu_y=1\) (corner \((3,0)\), \(\lambda=2\), \(U=15\)); \(\mu_3=0.6\); three MC indices ✓.

**Lesson 5 — dynamic programming (all correct)**

- Full \(V_1/V_2/V_3\) table and policy recomputed cell by cell for \(\beta=0.9\), \(W=4\); optimal plan \((2,1,1)\) worth \(3.124214\) matched against brute force over all 35 plans; the "30 action evaluations" count \((1{+}2{+}3{+}4{+}5)\times2\) ✓; \(V_1=V_2\) for \(w\le2\) ✓.
- Checkpoint \(\beta=0.8\), \(w_1=3\): \(V_2=(0,1,1.8,2.214214)\), \(V_1(3)=2.44\) at \(c=1\), plan \((1,1,1)\) ✓.
- **Continuous log-utility version.** \(c=w/(1+\beta)\) then \(w/(1+\beta+\beta^2)\); \(K_2=-1.270436\) and \(K_1=-2.844288\) recomputed from scratch; path \(36.900369\to66.254613\to34.870849\to32.952952\); total utility \(9.635723\); \(2.71\ln100+K_1=9.635723\) ✓; Nelder–Mead returns \((36.900370,\ 34.870847)\) and the same value ✓. The "rule contains no \(R\)" claim is correct.
- **Stochastic inventory.** \(\mathbb E[\min(D,x)]=(0,0.7,0.9)\); transition rows \((1,0,0),(0.7,0.3,0),(0.2,0.5,0.3)\); \(V_2=(1.10,2.10,2.70)\); \(\mathbb E[V_2\mid x]=(1.10,1.40,2.08)\); \(V_1=(2.78,3.78,4.78)\) with policy \((2,1,0)\); myopia cost \(0.28\) (10.07% of 2.78); the \(-0.40/+0.68\) decomposition ✓.
- Checkpoint variant (0.25, 0.5, 0.25): \(0.75/1.0\), \(V_2=(1.25,2.25,3.00)\), continuations \((1.25,1.50,2.1875)\), \(V_1(0)=3.1875\), myopia cost \(0.4375\) ✓.
- **Contraction argument.** The \(|\max\phi-\max\psi|\le\max|\phi-\psi|\) lemma and the contraction theorem are both correctly proved; the step using \(\sum_{s'}P=1\) is correctly identified.
- **Infinite-horizon inventory.** Value iteration from \(\mathbf0\) at \(\beta=0.95\) converges to \(V^\star=(34.9,\ 35.9,\ 36.9)\) with greedy policy \(a=(2,1,0)\) — i.e. base-stock at 2; the closed form \(0.05V(0)=0.7+0.95(1.1)=1.745\Rightarrow V(0)=34.9\) reproduces exactly; exact policy evaluation \((I-\beta P_\pi)^{-1}r_\pi\) agrees. The unit-spacing economic reading is right.
- **Error bound.** \(\beta=0.9\), \(\|V_1-V_0\|=2\): \(k\ge72.142\Rightarrow73\); \(20(0.9)^{73}=0.009136\) and \(20(0.9)^{72}=0.010151\) ✓. The \(\beta=0.999\) vs \(0.99\) "roughly ten times" claim checks out (986 vs ~12,200 sweeps, a factor of 12.4). The Block-3 truncation bound \(0.95^{400}\times2.7/0.05\approx6.6\times10^{-8}\) correctly dominates the observed \(4.39\times10^{-8}\).
- **Curse-of-dimensionality table.** \(50^d\) for \(d=1,2,3,4,6\) and \(100\times50^d\times20\) for \(d=1,2,3\) all correct; 125 GB at 8 bytes ✓; timings correctly flagged machine-dependent.
- **American put.** \(q=12.2/21=0.580952\); terminal \(121/100/82.644628\) with payoffs \(0/5/22.355372\); up node hold at \(2.054155\); down node exercise at \(14.090909\) against continuation \(12.032086\); root hold at \(6.958949\); European \(6.113121\); premium \(0.845829\) = 12.15% of the American and 13.84% of the European (quoted as 12.2% and 13.8%) ✓.
- Debugging task: the broken table (discount on the immediate payoff) reproduces node for node, including the tie at \(w=2\) resolved to \(c=1\) by tuple ordering, the recommended plan \((1,1,2)\) and its honest value \(3.045513\); the three stated symptoms are all genuine ✓.
- Practice 1–6 and all five quiz items (10; 50; 73; two MC indices) verified.

**Registry, question bank and assessments**

- `module-y2-operations-research.lessons.js`: five entries, ids match the five files and the readiness/completion divs; `type`, `estMinutes`, `difficulty`, gates, `appliesTopics`, `domains` (`quant-finance` is a valid subject id) all schema-valid; `check_rosters.py` passes.
- `module-y2-operations-research.qbank.js`: exactly 55 questions in the declared 25/12/10/5/3 split and 8 flashcards, as the header claims. **Every `answer` index re-read against its choice list — all 55 correct.** All 10 calculation items recomputed independently (40; shadow price 1 with \(10u_1+16u_2=42\); \(77/3=25.667\); integer 25 at \((3,1)\); \(\mu=4\); \(\mu_4=1.2\); shortest path 10 via A–B1–C2–D; \(6/0.15=40\); \(90/2.44=36.885246\); critical fractile \(5/8=0.625\)), together with every number appearing inside an explanation (\(5/9=0.556\); \(6/0.06=100\); \(6/0.85=7.06\); the \(V=(34.9,35.9,36.9)\) reading; the 0.011818/0.011409 pair; the greedy-13-against-10 network).
- `assessments-y2-operations-research-extra.js`, **timed problem set 2**: 40 marks / 60 min / 5 questions, matching the §8b exam convention; field set exactly as §8b requires. Q1 optimum \(z=28\) at \((4,4)\) with duals \((5/3,\ 2/3,\ 0)\) and \(w=28\) (£16.67 and £6.67 per hour) ✓. Q2 KKT at \((0,2)\) with \(\mu_1=4,\ \mu_3=2,\ \mu_2=\mu_4=0\), \(f=5\), and the relaxed \(y\le2.1\) giving exactly 4.61 against a predicted 4.60 ✓. Q3 knapsack: root 21.25 → \(\lfloor\cdot\rfloor=21\), tie-pruning justified, optimum 21 at \((1,1,0,0)\), and with \(z_1\le z_3\) the optimum falls to 20 at \((0,1,1,1)\) — all confirmed by exhaustive enumeration, including the "best under \(z_2=0\) is 19" aside. Q4 revenue management: \(V_2=(0,320,440,440)\), totals \((440,510,504,504)\), \(b^\star=1\), limit worth £6 ✓. Q5 binomial: \(q=0.563636\), terminal \(72/50/34.722222\), up hold \(0.839161\), down exercise \(10.333333\) against \(8.333333\), American \(4.790454\), European \(3.951293\), premium \(0.839161=0.436364\times2/1.04\) ✓. Mark scheme and model solutions agree with each other line for line.
- **Cumulative module test**: 14 questions, 40 marks, allocation \(12\times3+2\times2=40\) consistent with the mark-scheme text; the per-question `[n marks]` tags in the explanations match the mark scheme exactly (Q10 and Q14 carry `[2 marks]`, the rest `[3 marks]`); lesson labels Q1–Q2 / Q3–Q5 / Q6–Q8 / Q9–Q11 / Q12–Q14 match the stated sampling plan. All 14 answers recomputed: 23; the \(0.7A-0.3B\ge0\) blend algebra (and the \(3/13\) distractor); minimum ratio 4; \(u_1=7/3=2.333333\) with \(7u_1+20u_2=23\); \(u_2=0\); 16.25 with integer optimum 16 at \(\{1,3\}\); tie-pruning; big-M; \(\mu_y=2\) at \((3,0)\) with \(U=18\); LICQ/Slater statement; \(\mu_3=1.4\); route cost 10 (greedy 12); 46 sweeps with \(25(0.8)^{46}=0.000871\) and \(25(0.8)^{45}=0.001089\), and the "39 without the \(1/(1-\beta)\) factor" aside; terminal-condition reasoning.
- Base part `module-y2-operations-research.js` (not editable, read for consistency): all six bank questions and both numeric flashcards recomputed — 22 at \((2,3)\); Lagrangian minimum 20 at \((2,4)\); shortest path 7; \(SE=0.1\); the LP-relaxation-is-an-upper-bound item; newsvendor fractile 0.4. All correct.

**Structural / contract compliance (all pass)**

- `tools/check.py`: 186 HTML files, 160 quizzes, **QC clean**.
- `tools/check_rosters.py`: 21 multi-lesson modules, 104 lesson pages, **clean**.
- `tools/check_duplicates.py`: **no within-module duplicates** (the only flags are pre-existing cross-module flashcard overlaps originating in base parts, outside this batch).
- `tools/run_code_examples.py` on this scope: **21 executed, 21 passed, 5 correctly skipped** (fragments and debugging-task blocks).
- §4b compliance verified programmatically for all five pages: `data-lesson-toc` present on `<body>`; 3 `checkpoint` blocks each; the confidence-check quiz, both `box trap` blocks and the formula summary all **outside** `.full-only`; each lesson's central worked example outside `.full-only`, so the Essentials view remains a coherent mini-lesson.
- All 22 required §4 sections present in order on every page (lessons 4 and 5 place "Reliable resources" after "Next action", which the guide does not constrain).
- Cross-references verified by inspection: lesson 1's Bertsimas–Tsitsiklis reference is indeed on the hub; lesson 5's claim that the hub carries a two-stage shortest-path illustration is correct; the hub's desks-and-chairs answer (36 at \((2,6)\)) that lesson 2 relies on is correct. The one cross-reference that fails is A6-OPTI-001.

## Not checked / out of scope

- **The module hub page** `content/year-2/operations-research.html` was not verified as a whole — it is outside my file scope. I read and recomputed only the three items the lessons in scope depend on (the desks-and-chairs LP and its answer, the Bertsimas reference, and the two-stage shortest-path example). Its Monte Carlo / newsvendor case study, its confidence-check quiz `y2-operations-research-quiz`, its topic checklist and its resource list were **not** verified.
- **`ps-y2-operations-research`** (the module's pre-existing 30-mark intermediate problem set, in another parts file) was not verified; I used it only to confirm that the new timed set shares no question with it, as its brief claims.
- **The single figure I could not reproduce bit-for-bit** is in lesson 4, `<h2>Constraint qualification…</h2>` and Solution 6(d): the claim that SLSQP on the cubic counterexample returns \(x=1.000085\), \(y=-7.7\times10^{-16}\), infeasible by about \(6\times10^{-13}\). The three numbers are internally consistent — \((1-1.000085)^3=-6.14\times10^{-13}\), so \(y-(1-x)^3=+6.1\times10^{-13}\) — but the exact values depend on the starting point and the SciPy build, and no code block is supplied. Across seven starting points on scipy 1.18.0 I obtained \(x\) between \(0.99966\) and \(1.00093\) with infeasibilities from \(5\times10^{-15}\) to \(8\times10^{-10}\). The qualitative claim the lesson makes — that the solver returns a marginally infeasible point slightly past \(x=1\) because it is chasing first-order conditions with no solution — is fully supported. I am **not** raising this as a defect: it is a non-deterministic solver aside, not a mathematical claim, and it is self-consistent.
- **Machine-dependent timings** in lesson 5 Block 5 (0.17 / 0.45 / 12.39 / 734.15 ms) were not compared, as the page itself and the code-example runner both exclude timing lines from comparison by design.
- **Rendered appearance** (KaTeX output, study-mode toggle behaviour, readiness painting) was not inspected in a browser; only the source markup and the static validators.
- Prose quality, British-English conformance and banned-word usage were **not** systematically audited — `tools/check.py` covers those and reports clean.
