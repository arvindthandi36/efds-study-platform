# A6 verification — Foundations and mathematical methods

**Verifier:** A6 agent 1 (read-only). **Date:** 4 August 2026.
**Report is the only file written.** No content, data, tool or test file was modified.

## Scope

| Area | Files |
|---|---|
| `fc-optimisation` lessons | `content/foundation-companion/optimisation/lesson-01…06` (6) |
| `fc-multivariable` lessons | `content/foundation-companion/multivariable/lesson-01…06` (6) |
| `fc-algebra` lessons | `algebra/lesson-01-completing-the-square`, `lesson-02-polynomials-factor-theorem` (2) |
| `fc-exponents-logs` | `exponents-logs/lesson-01-log-linearisation-elasticities` (1) |
| `fc-functions-graphs` | `functions-graphs/lesson-01-rational-functions-asymptotes` (1) |
| `fc-limits-continuity` | `limits-continuity/lesson-01-continuity-theorems` (1) |
| `fc-integration` gap-fill | `integration/lesson-10-improper-type-ii-and-failures` (1) |
| Linear algebra hub | `content/foundation-companion/linear-algebra.html` (1) |
| `y1-mathematical-foundations` lessons | `content/year-1/mathematical-foundations/lesson-01…06` (6) |
| Data parts | `module-fc-{optimisation,multivariable,algebra,exponents-logs,functions-graphs,limits-continuity}.*`, `module-y1-mathematical-foundations.*`, `assessments-fc-{optimisation,multivariable}-extra.js`, `assessments-y1-mathematical-foundations-extra.js` |

25 HTML pages, 13 data-part files.

## What I checked, with counts

- **Code execution.** `python3 tools/run_code_examples.py` over the full scope:
  **43 blocks executed, 43 passed, 0 failed**, 5 skipped as non-runnable (indented
  fragments / debugging-task model answers). This includes the
  `multivariable/lesson-06` block that was the WITHDRAWN D1 false alarm; I
  re-derived the pedagogical checkpoint independently (see "Checked but correct")
  and confirm the withdrawal was right.
- **Numerical claims recomputed with python3/sympy/numpy/scipy: ~310.** Every
  worked example, checkpoint, practice solution and quiz/qbank number I read was
  recomputed from scratch, not merely sanity-checked. Highlights:
  Hessian discriminants and full definiteness classifications (≈45);
  Lagrange systems, multipliers and envelope checks (≈35);
  gradient/directional-derivative/chain-rule results (≈40);
  eigenvalues, diagonalisation, `A^k` formulas, rank and null spaces (≈35);
  Taylor polynomials, Lagrange remainder bounds, duration/convexity (≈25);
  asymptote taxonomy, holes, ranges by discriminant (≈30);
  ε–δ / ε–N constructions, IVT/EVT applications, bisection tables (≈20);
  completing-the-square, factor/remainder/rational-root theorem algebra (≈25);
  improper-integral convergence verdicts and values (≈15);
  log-return arithmetic and elasticities (≈15).
- **Quiz JSON schema validation, programmatic:** 25 quizzes, **124 questions**.
  All parse; all `answer` indices in range; all `patterns` arrays match
  `choices` length; **no** correct choice carries a mistake-pattern id; all
  numeric questions carry a `tolerance`; **zero duplicate quiz ids** in scope.
- **Quiz mathematical content read and recomputed:** all 30 questions in the six
  `fc-optimisation` lesson quizzes, all questions in `fc-multivariable`
  lessons 1–3, plus spot checks elsewhere.
- **Question banks:** all 165 questions across the three `.qbank.js` files were
  extracted and parsed; **all 55 `fc-optimisation` questions read and verified**;
  **all 55 `fc-multivariable`** and **30 of 55 `y1-mathematical-foundations`**
  read and verified.
- **Extra assessments:** all three `-extra.js` files parsed (2 records each:
  a timed set + a cumulative module test; correct push targets
  `problemSets` / `exams`; `mode: "exam"`, `timeLimitMin: 90`, 40 marks).
  Every numeric answer in `fc-optimisation-module-test` verified.
- **KaTeX rendering integrity, programmatic:** every `$$…$$` and `\(…\)`
  expression in all 25 pages scanned for raw `<` / `>`. **Zero prose-level
  occurrences.** The 80 hits found all sit inside `<script type="application/json">`,
  `<textarea>` or `<pre>`, where raw angle brackets are legal HTML and do not
  break rendering. (This is the A5-defect class; it does not recur here.)
- **Proofs and derivations read for logical validity** (not just arithmetic):
  completing-the-square derivation of the 2×2 Hessian test including the
  `A = 0` branch and the EVT-on-the-unit-circle rigour argument; both Lagrange
  derivations and the envelope theorem; the chord ⇒ tangent ⇒ global-optimum
  chain and its strictness/existence caveats; the multivariable chain-rule
  increment argument; Young's theorem usage; the division algorithm,
  remainder, factor and rational-root theorems; ε–δ and ε–N constructions;
  IVT by bisection and EVT by Bolzano–Weierstrass, with both hypothesis-removal
  counterexamples; the spectral-theorem propositions (real eigenvalues,
  orthogonality); the equivalence of the eigenvalue and Sylvester definiteness
  tests; and the positive-semi-definiteness of a covariance matrix.

**Result: one low-severity finding.** Everything else I checked was correct.

---

### A6-FOUN-001

- **Severity:** low
- **File:** `content/year-1/mathematical-foundations/lesson-03-sequences-series-taylor.html`
- **Location:** Section "Duration and convexity are the first two Taylor terms", the
  paragraph immediately after the duration/convexity code block, beginning
  "Read the error columns as a demonstration of the \((x-a)^{n+1}\) factor…"
- **Evidence:** the sentence as written —

  > "At a 1 basis point shock the first-order error is \(0.000037\) — **four
  > hundredths of a penny on a hundred pounds** — and at 100 basis points it is
  > \(0.36\), **roughly a hundred times larger** for a hundred-fold larger shock
  > squared, exactly as a quadratic remainder predicts."

  Two numerical statements in that sentence are wrong: the unit conversion, and
  the stated error ratio.

- **Reproduction:**

  ```python
  cf = [(t, 5.0 if t < 10 else 105.0) for t in range(1, 11)]
  def price(y): return sum(a/(1+y)**t for t, a in cf)
  P0 = price(0.05)                       # 100.000000  (per 100 nominal)
  mac = sum(t*a/(1+0.05)**t for t, a in cf)/P0          # 8.107822
  mod = mac/1.05                                        # 7.721735
  for dy in (0.0001, 0.0100):
      err1 = price(0.05+dy) - P0*(1 - mod*dy)
      print(dy*1e4, "bp  first-order error =", round(err1, 6))
  # 1.0   bp  first-order error = 0.000037
  # 100.0 bp  first-order error = 0.361648

  # (a) the unit conversion
  print(0.000037 / 0.01, "pence")        # 0.0037 pence
  # (b) the ratio
  print(0.361648 / 0.000037)             # 9774.3
  ```

  Both page figures (0.000037 and 0.36) are themselves **correct** — they
  reproduce the page's own printed table exactly. The defect is only in the two
  descriptive claims attached to them.

- **Expected:**
  (a) The price is quoted per £100 nominal, so an error of `0.000037` price units
  is £0.000037 = **0.0037 pence ≈ four *thousandths* of a penny**.
  (b) The first-order error scales as \((\Delta y)^2\), so a hundred-fold larger
  shock gives a **≈10,000-fold** larger error; the measured ratio is
  **≈9,770**, which is exactly the point the sentence is trying to make.
- **Actual:** "four **hundredths** of a penny" (ten times too large) and
  "roughly **a hundred times** larger" (about 100 times too small, and it
  contradicts the "shock squared" clause in the same breath).
- **Recommended minimal fix:** replace the sentence with, e.g.

  > "At a 1 basis point shock the first-order error is \(0.000037\) — under four
  > thousandths of a penny on a hundred pounds — and at 100 basis points it is
  > \(0.36\), some ten thousand times larger for a hundred-fold larger shock,
  > exactly as the squared factor in a quadratic remainder predicts."

  No other line changes; the table, the code block, the "factor of 27" claim in
  the next sentence (0.361648 / 0.013341 = 27.1 ✓) and the whole surrounding
  derivation are correct as they stand.
- **Confidence:** high

---

## Checked but correct

Listed because the brief asks for honest positives, not only defects. Each item
below was recomputed independently and **agreed to every digit printed**.

**`fc-optimisation` (6 lessons — no defects found)**
- L1: EOQ (\(Q^*=200\), \(T=600\), \(T(150)=625\), \(T(250)=615\)); monopolist
  \(Q^*=12,P^*=36,\pi=268\) with \(\pi(11)=\pi(13)=266\); closed-interval sweeps;
  \(AC'=(MC-AC)/Q\) derivation and both numerical instances (19.75, 9.75); the
  \(f''=0\) terrace analysis of \(x^4-4x^3\); all 5 practice solutions; quiz (5).
- L2: all 4 stationary points of \(2x^3+6xy^2-3y^3-150x\) with signs, \(D\) values
  and function values (−500, +500, ±300); the 3-variable Hessian minors
  (2, 4, 16); OLS normal equations for (0,1),(1,3),(2,4) → \(\beta_0=7/6,\beta_1=3/2\),
  residuals \((-1/6,1/3,-1/6)\), SSR \(=1/6\); \(x^4+y^4-4xy\) has exactly 3 real
  stationary points; all 5 solutions; quiz (5).
- L3: the completing-the-square proof of all branches including \(A=0\); the
  \(D=0\) gallery; \(D=4n\sum(x_i-\bar x)^2\) identity and its check (24);
  all 5 solutions (incl. \(\pi=378/5=75.6\)); quiz (5).
- L4: chord/tangent/uniqueness proofs; \(e^{2x}-x\) minimum 0.846574;
  \(\ln\) chord check (1.4338 vs 1); the 3-variable minors (−2, +3, −4) and
  optimum (5,4,3) with \(\pi=82\); two-product monopolist (4,5;27,36;188);
  risk premium 82 → CE 81, \(\sqrt{82}=9.0554\); all 5 solutions incl.
  \(2x+e^x=0\) root −0.351734 with \(f=0.827184\); quiz (5).
- L5: **both** derivations of \(\nabla f=\lambda\nabla g\); the envelope proof; the
  cusp \(y^2=x^3\) constraint-qualification failure (system genuinely empty);
  cost-minimisation \(L=40,K=10,C=80,\lambda=4,C^*(q)=4q\); the **bordered
  Hessian** \(\det\bar H=-0.05\) matching \(C''(40)=0.05\); ellipse extremes ±8;
  quasi-linear corner solution and threshold \(m=1\); **two-constraint Markowitz**
  \(w=(\tfrac12,\tfrac34,-\tfrac14)\), \(V=3\), \(\mu=1\), \(\lambda=-6\) — I
  re-derived \(V^*(s)=9s^2-24s+18\) and confirmed \(\partial V^*/\partial s|_{s=1}=-6\),
  so the *negative* shadow price is genuinely correct; \(V^*(12.1)=3.10125\);
  Q5 exact re-solve 27.060043 (predicted 27.06); quiz (5).
- L6: convergence factors \(0.82\), \(-0.8\), \(-1.2\); \(x_{10}=0.687240\),
  \(y_{10}=0.214748\); gradient norm 41.23; the η-sweep readings (2.74, 0.595);
  KKT no-shorting run; and the **challenge task** end-to-end — Σ eigenvalues
  all positive, 9% portfolio σ = 16.2977%, 11% weights
  \([0.5759, 0.5871, -0.1629]\) with \(V=0.050927\), no-shorting
  \((\tfrac14,\tfrac34,0)\) with \(V=0.056875\), ban price \(0.005948\).

**`fc-multivariable` (6 lessons — no defects found)**
- L1: contour radii/gaps (0.586, 0.449, 0.379); the full Cobb–Douglas isoquant
  table (all 12 entries); ray spacing \(20\sqrt2,40\sqrt2,60\sqrt2\); MRS −1.5;
  parallel-line spacing \(6/\sqrt{13}=1.6641\); all 5 solutions; quiz (5).
- L2: both first-principles limits; all four second-order partials of
  \(\ln(x^2+y^2)\) and the harmonic identity; the tangent-plane estimate
  801.675 vs exact 801.635828 (error 0.039172 ≈ 0.005%); MRS \(-\tfrac23 y/x\)
  by two routes; elasticities \(-1/7\) and \(2/7\); Euler's identity
  \(16(33.75)+81(20)=2160\); all 5 solutions; quiz (5).
- L3: the whole directional-derivative compass; \(\theta=67.2°\) from
  \(\cos\theta=1.6/\sqrt{17}\); the exact-2.5 pair
  \(u_1=(0.9928,0.1196)\), \(u_2=(-0.3928,-0.9196)\); the 4-row descent table;
  \(\nabla Q\cdot(-0.390625,1)=0\); all 5 solutions; quiz (5).
- L4: all chain-rule results and their substitution cross-checks (48, 18, 3, 21,
  66, −2, 2, 12); implicit slopes (−1, −6.75, −4/5); growth accounting
  (3.3%, 0.8%, 3.4%, 4.75%, 0.5%).
- L5: the Taylor derivation of the \(D\)-test; the "numerical taste" pair
  (0.032 vs 0.030; 0.090 exact — I confirmed \(h^3+k^3=0\) along that direction);
  \(x^4+y^4-4xy\) full classification; the 3-variable minors (2, 3, 6) and
  \(f=-4/3\); budget tangency \(\lambda=3\); all 5 solutions.
- L6: the 0.64-per-step loss table; \(x=2(0.8)^{20}=0.023058\),
  loss \(5(0.64)^{20}=0.00066461\); the pathology table (0.1/0.45/0.5/0.75/1.0/1.05);
  \(2/\lambda_{\max}=0.13962\) for \(H=\begin{psmallmatrix}6&6\\6&10\end{psmallmatrix}\)
  and the \(|1-0.14\lambda_{\max}|\approx1.005\) slow-divergence claim;
  central-vs-forward difference (12, 12.03, error \(\tfrac h2 f_{xx}=0.03\));
  all 5 solutions; challenge task \(\pi(5.2,4)=264.48\).
  **D1 re-check:** the debugging task's Bug-1-fixed / Bug-2-present state is
  \((0.75,2.5)\) with \(f=-6.8125\) and true \(f_y=0.75+5-5=0.75\) — reproduced
  exactly. D1 was correctly withdrawn; the block is a pedagogical checkpoint,
  not an error.

**`fc-algebra`** — the monic and general completions; the quadratic-formula
derivation; the numeric parallel run on \(2x^2-12x+7\) (\(3\pm\sqrt{22}/2 =
3\pm2.345208\)); all three discriminant cases with vertex forms; the long
division of \(2x^3-3x^2-3x+2\) and its complete factorisation; remainder-theorem
values (3 and 3); the division-algorithm, remainder, factor and rational-root
proofs; the honest \(x^3-x-1\approx1.3247\) irrational-root caveat.

**`fc-functions-graphs`** — the full asymptote taxonomy including the *correct*
"differ by exactly one" caveat (with the \(x^4+1\) over \(x+1\) cubic-asymptote
counterexample, which I verified factorises as \((x+1)(x^3-x^2+x-1)+2\)); the
hole/vertical/horizontal analysis of \((2x^2-8)/(x^2-x-6)\) with all 5 sample
values; range-by-discriminant \(( -\infty,-1-2\sqrt3]\cup[-1+2\sqrt3,\infty)\)
and its calculus cross-check \(x=1\pm\sqrt3\); the four-branch analysis of
\((x^2-5x+6)/(x^3-4x)\); AC minimum £100 at \(q=20\) with the whole 8-column
table; the \(Y(L)\) saturation values; the P/E table.

**`fc-limits-continuity`** — ε–δ definition, one-sided limits, existence
criterion, the three (+1) discontinuity classes, and the IVT/EVT statements are
all stated with correct hypotheses (IVT gives \(c\in(a,b)\) with \(N\) *strictly*
between; EVT requires closed **and** bounded). Both IVT hypothesis-removal
counterexamples are genuine, including the rationals one. Market-clearing
bisection table reproduced to 5 d.p. at every row; \(p^*=3.910833\),
\(D=S=30.935987\); IRR \(=9.701\%\); \(x^3-4x+1\) roots −2.1149, 0.2541, 1.8608.

**`fc-integration` L10** — endpoint \(p\)-test statement and value formula;
\(\int_0^1\ln x=-1\) with the L'Hôpital step; \(\int_0^1 x^{-3/4}=4\);
\(3^{4/3}=4.3267\) and its divergent \(4/3\) sibling; the interior-singularity
split giving \(9/2\) and the honest "same answer, but by luck" note.

**Linear algebra hub** — the 2×2 Sylvester statement is correct as strict-PD
only; rank of the (1,2,3)/(2,1,0)/(4,5,6) matrix is 2 with \(\det=0\);
eigen-pair of \(\begin{psmallmatrix}4&1\\2&3\end{psmallmatrix}\); Σ positive
definite **three ways** (minors 4 & 8; squares \(4(x+y/2)^2+2y^2\); eigenvalues
5.5616 & 1.4384); equal-weight variance 2.75; the least-squares projection
\(a=2/3,b=1\) with residuals \((1/3,-2/3,1/3)\) orthogonal to both regressors.

**`y1-mathematical-foundations`**
- L3 (Taylor/series): the Lagrange-remainder statement and the "ξ is unknown but
  confined" discipline; \(\ln(1+r)\) at ±10% with bounds \(r^3/3=0.000333\) and
  \(0.001/2.187=0.000457\); \(e^{0.1}\) bound 0.00018420 vs error 0.00017092;
  \(\sqrt{1+x}\) bound \(4.43\times10^{-6}\) vs errors \(3.90/-4.10\times10^{-6}\);
  **both ε–N examples including the strict-inequality boundary
  (N = 499, not 498) and the float-vs-exact trap**; the monotone-bounded
  \(a_{n+1}=\sqrt{2+a_n}\to2\) argument in the correct order; variance drag
  \(\mu-\sigma^2/2=6\%\); and the bond figures — Macaulay 8.107822, modified
  7.721735, convexity 74.997682, and the par-bond annuity-factor coincidence —
  all reproduced exactly. (The one finding above is in this lesson.)
- L4 (matrices/rank): the three-fund system, its elimination, its solution
  (2,3,5) and its integer inverse (I confirmed \(AA^{-1}=I\), \(\det A=-1\));
  both redundancy cases with correct rank/augmented-rank trichotomy and a
  verified null vector; the dependence \(2v_1+v_2-v_3=0\); the pivot reading of
  \(B\).
- L5 (eigen/quadratic forms): the reflection \(M^2=25I\); \(A^k\) closed form
  with \(k=1,2,4\) checks (\(A^4=\begin{psmallmatrix}1037&518\\518&260\end{psmallmatrix}\));
  the 3×3 spectrum \(\{1,2,4\}\) with mutually orthogonal eigenvectors;
  **both symmetric-matrix proofs**; the credit-migration chain
  (\(\lambda=1,0.7\); \(\pi=(\tfrac23,\tfrac13)\); \(x_k=\tfrac23+\tfrac13(0.7)^k\)
  giving 0.9, 0.83, 0.72269, 0.676083; time constant 2.80 y); the defective
  \(\begin{psmallmatrix}3&1\\0&3\end{psmallmatrix}\); all four definiteness
  examples; the ridge shift rule with the \(X^\top X\) condition numbers
  (\(1.6\times10^9 \to 41\)); the PSD-covariance proof; the degenerate Σ with a
  genuine zero eigenvalue; the **impossible correlation matrix** — I confirmed
  \(w^\top Cw=-2.4\) for \(w=(-1,1,1)\) and that \(-0.8\) is an exact eigenvalue
  with that eigenvector; PC1 share 71.02%; equal-weight variance 0.0425 /
  volatility 20.62%.

**Data parts**
- All 165 qbank questions parse cleanly; `EFDS.moduleData[...].questions.push`
  / `.flashcards.push` targets correct; 55 per module as documented.
- Verified in full: `fc-optimisation` qbank (incl. Q38 −16, Q39 0, Q40 D = 20,
  Q41 100, Q42 y = 30, Q43 50, Q44 w₁ = 0.8 with V = 0.008, Q45 x₂ = 1,
  Q46 π = 64, Q47 b = 1.5 with the 10/5 distractor correctly diagnosed) and
  `fc-multivariable` qbank (incl. Q13 12, Q15 10, Q20 30, Q38 12, Q39 (5,7),
  Q40 5.6 with the \(\sqrt{32}\) range check).
- `assessments-fc-optimisation-extra.js` module test: all numeric answers
  recomputed (16, 78, −3, −32, λ = 3 with envelope check \(c^2/24\), x₁ = 1.2)
  and the three-branch stationary-point MC verified (the \((1,0)\) distractor
  really does fail \(f_y=0\)).
- All three `-extra` files carry the documented shape: one 60-min/40-mark timed
  problem set + one 90-min exam-mode cumulative test.

---

## Not checked / out of scope

Stated honestly. Nothing below is an implied criticism — it is simply where I
ran out of room after prioritising numerical claims and learner-misleading risk.

1. **`y1-mathematical-foundations` lessons 01, 02 and 06 were not read in full.**
   I read only fragments (definitions grepped during the KaTeX and quiz-schema
   sweeps, which they passed). Logic/sets/proof (L1), number systems and the
   reals (L2), and probability modelling (L6) therefore have **no line-by-line
   arithmetic verification from me**. L6 in particular contains a Kelly-style
   optimisation (\(\mathcal{R}''(\tfrac12)=-2\), \(\mathcal{R}''(0)=2\)) and
   conditional-probability worked examples that a later pass should recompute.
   *This is the largest gap in my coverage and I recommend it be re-scoped.*
2. **`y1-mathematical-foundations` L4** — I verified the central worked example,
   the redundancy cases, the checkpoint and the span/basis matrix, but did not
   read its practice solutions, its applied section, or its quiz answers
   individually (the quiz passed schema validation only).
3. **`y1-mathematical-foundations` L5** — practice questions and solutions, and
   the quiz, were not read individually (schema-validated only). The lesson body,
   which is where the hard claims live, was verified completely.
4. **Question banks** — 25 of the 55 `y1-mathematical-foundations` qbank
   questions were not individually verified, and no flashcards in any module were
   checked for correctness (only counted).
5. **Extra assessments** — I verified the `fc-optimisation` cumulative test's
   numeric answers. The two timed **problem sets** (`ps-fc-optimisation-timed-2`,
   `ps-fc-multivariable-timed-2`, `ps-y1-mathematical-foundations-timed-2`) had
   their metadata and structure checked but their `questionsHtml` /
   `markScheme` / `solutionsHtml` arithmetic was **not** recomputed. The
   `fc-multivariable` and `y1-mathematical-foundations` cumulative tests were
   likewise not verified question by question. This is a real gap: ~40 marks ×
   6 records of unverified solution arithmetic.
6. **Lesson-registry files** (`module-*.lessons.js`) — I did not cross-check
   `required` / `appliesTopics` / `estMinutes` metadata against the task briefs
   or the readiness engine; that is agent 6's platform-audit scope.
7. **Cross-module consistency** was not systematically audited. One benign
   observation I chose *not* to raise as a defect: `optimisation/lesson-06`
   parameterises a 1-D quadratic as \(f=\tfrac a2x^2\) (stability \(\eta<2/a\))
   while `multivariable/lesson-06` uses \(f=ax^2\) (stability \(\eta<1/a\)).
   Both are internally consistent and both reconcile to the stated general rule
   \(\eta<2/\lambda_{\max}\); `multivariable/lesson-06` never defines its \(a\)
   explicitly, which is a clarity matter rather than an error.
8. **Prose, pedagogy, British English, banned-word compliance and §4/§4b
   structural conformance** were not audited — out of scope for this agent.
9. **Browser rendering** was not exercised; my KaTeX check was static.

## Overall assessment

The mathematical content in this scope is, on the evidence of ~310 independent
recomputations, **unusually reliable**: every worked example, checkpoint,
practice solution, quiz answer and code output I checked reproduced exactly,
including several places where a lesson deliberately quotes a number to six
decimal places. The derivations are honest about their hypotheses — the
constraint qualification, the Weierstrass licence, the silent \(D=0\) branch, the
strict inequality in the ε–N definition, the difference between semi-definite and
definite — and the traps chosen for the mistake boxes are real traps with correct
counterexamples. The single finding is a two-clause misstatement in one
descriptive sentence, with the underlying figures and table correct.
