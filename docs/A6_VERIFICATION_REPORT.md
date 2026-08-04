# A6 verification report — merged
Merged 4 August 2026 from the individual scope reports in `docs/a6-verification/`.

## Coverage — 4 of 6 scopes completed
| Scope | Status | Report |
|---|---|---|
| Foundations & mathematical methods | complete | `a6-verification/foundations-maths.md` |
| Probability & statistics | complete | `a6-verification/probability-statistics.md` |
| Optimisation & Operations Research | complete | `a6-verification/optimisation-or.md` |
| Platform-wide audit | complete | `a6-verification/platform-audit.md` |
| Econometrics & machine learning | **NOT RUN** — agent stalled on all 6 attempts | none |
| Finance (Corporate Finance additions, FE, Derivatives, IPM) | **NOT RUN** — agent stalled on all 6 attempts | none |

The two incomplete scopes are the largest by content volume. **Their material istherefore unverified by A6 and is reserved for A7.** Nothing in those scopes shouldbe described as independently verified on the strength of this report.

## Verification effort actually performed (from the four completed scopes)
- ~310 numerical claims recomputed (foundations); ~480 recomputed (probability/statistics);48 LP solves, 4 simplex tableaux replayed, 5 branch-and-bound trees enumerated,9 KKT problems and 7 Bellman tables recomputed (optimisation/OR).
- 333 code blocks executed platform-wide (333 passed, 91 correctly skipped).
- 79 problem sets and 18 exams audited against the §8b schema, with per-part marktags summed programmatically; 1,067 questions and 576 flashcards duplicate-scanned;~2,300 KaTeX regions scanned; 305 files SHA-256 verified.
- **19 disagreements were re-checked and withdrawn by the verifiers themselves**as their own error rather than reported as defects.

## Triage
| Defect | Severity | Scope | File | Status |
|---|---|---|---|---|
| A6-PLAT-001 | critical | platform-audit | `data/parts/assessments-y3-financial-engineering-and-stochastic-calculu` | FIXED (FIX-01) |
| A6-PLAT-002 | high | platform-audit | `nine assessment part files (full list in Appendix A, rows 1–22)` | FIXED (FIX-01) |
| A6-PLAT-003 | high | platform-audit | `content/year-2/econometrics-2/lesson-05-forecasting-evaluation.html` | FIXED (FIX-01) |
| A6-PLAT-004 | medium | platform-audit | `eight module/qbank part files and two lesson pages (Appendix A rows 23` | OPEN — reserved for A7 |
| A6-PLAT-005 | medium | platform-audit | `js/quiz.js` | OPEN — reserved for A7 |
| A6-PLAT-006 | medium | platform-audit | `content/year-3/derivatives-and-structured-products/lesson-05-spreads-e` | OPEN — reserved for A7 |
| A6-PLAT-007 | medium | platform-audit | `docs/EFDS_2024_COHORT_CROSSWALK.md` | OPEN — reserved for A7 |
| A6-PROB-001 | medium | probability-statistics | `content/foundation-companion/probability/lesson-01-axioms-counting.htm` | OPEN — reserved for A7 |
| A6-FOUN-001 | low | foundations-maths | `content/year-1/mathematical-foundations/lesson-03-sequences-series-tay` | OPEN — reserved for A7 |
| A6-OPTI-001 | low | optimisation-or | `content/year-2/operations-research/lesson-04-lagrange-kkt.html` | OPEN — reserved for A7 |
| A6-OPTI-002 | low | optimisation-or | `content/year-2/operations-research/lesson-04-lagrange-kkt.html` | OPEN — reserved for A7 |
| A6-OPTI-003 | low | optimisation-or | `content/year-2/operations-research/lesson-04-lagrange-kkt.html` | OPEN — reserved for A7 |
| A6-OPTI-004 | low | optimisation-or | `data/parts/module-y2-operations-research.lessons.js` | OPEN — reserved for A7 |
| A6-OPTI-005 | low | optimisation-or | `data/parts/module-y2-operations-research.qbank.js` | OPEN — reserved for A7 |
| A6-OPTI-006 | low | optimisation-or | `data/parts/module-y2-operations-research.qbank.js` | OPEN — reserved for A7 |
| A6-PLAT-008 | low | platform-audit | `docs/EFDS_2024_COHORT_CROSSWALK.md` | OPEN — reserved for A7 |
| A6-PLAT-009 | low | platform-audit | `content/foundation-companion/integration.html` | OPEN — reserved for A7 |
| A6-PLAT-010 | low | platform-audit | `data/parts/assessments-fc-integration.js` | OPEN — reserved for A7 |
| A6-PROB-002 | low | probability-statistics | `content/foundation-companion/probability/lesson-05-expectation-varianc` | OPEN — reserved for A7 |
| A6-PROB-003 | low | probability-statistics | `content/foundation-companion/statistical-inference/lesson-04-confidenc` | OPEN — reserved for A7 |
| A6-PROB-004 | low | probability-statistics | `content/foundation-companion/statistical-inference/lesson-05-hypothesi` | OPEN — reserved for A7 |

### Categories
- **Confirmed genuine defects, fixed:** A6-PLAT-001 (critical), A6-PLAT-002 (high), A6-PLAT-003 (high) — all one root cause, fixed as FIX-01 and logged in `docs/A6_FIX_LOG.md`. Independently reproduced before editing; the enumeration found 40 occurrences where the reports had sampled a subset.
- **Open, not yet independently reproduced:** the 5 medium and 13 low findings below. Per the A6 instruction that high/medium findings must be reproduced before any content edit, and with context exhausted, these are documented and left unmodified rather than fixed on trust.
- **Checker/tool defects:** none newly identified in this round.
- **False positives:** 19 self-withdrawn by verifiers during their own re-checks (counted above), plus the historical D1 case already recorded in `docs/open-defects.md`.
- **Curriculum uncertainties:** A6-PLAT-007 and A6-PLAT-008 concern `docs/EFDS_2024_COHORT_CROSSWALK.md`; unresolved and carried to A7.

---

# Full findings (verbatim from the scope reports)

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

### A6-PLAT-001

- **Severity:** critical
- **File:** `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` (line 147); `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js` (line 95)
- **Location:** exam `y3-financial-engineering-and-stochastic-calculus-module-test`, quiz Q3, `choices[0]` (the correct answer, `answer: 0`); exam `y2-corporate-finance-and-capital-markets-module-test`, quiz Q14, `choices[0]` (the correct answer, `answer: 0`)
- **Evidence:** FE, line 147:
  `choices: ["\\(d<R<u\\)", "\\(u>1\\) and \\(d<1\\)", "\\(R=1\\)", "the physical probability \\(p\\) lies strictly between 0 and 1"]`
  CF, line 95, choice 0 (extract): `... with \\(\\alpha(V_L-V_U)\\) left over; if \\(V_L<V_U\\), buy BOTH claims on the levered firm and sell the unlevered one`
- **Reproduction:** `js/quiz.js:76` builds each option as
  `'<label class="choice"><input type="radio" …><span>' + c + '</span></label>'`
  and assigns the result with `container.innerHTML = html` (line 89). A raw `<`
  immediately followed by an ASCII letter enters the HTML5 *tag open* state, so
  everything up to the next `>` is consumed as a bogus start tag. Reproduced:

  ```python
  from html.parser import HTMLParser
  def plain(s):
      class P(HTMLParser):
          def __init__(self): super().__init__(); self.t=[]
          def handle_data(self,d): self.t.append(d)
      p=P(); p.feed(s); p.close(); return ''.join(p.t)
  print(repr(plain('<span>\\(d<R<u\\)</span></label>')))
  # -> '\\(d'
  ```
  For the CF choice the same procedure returns the text truncated at
  `"… left over; if \(V_L"` — 70 visible characters destroyed.
- **Expected:** FE Q3 option A should read \(d<R<u\); CF Q14 option A should
  present the full two-directional arbitrage argument.
- **Actual:** FE Q3 option A renders as the literal three characters `\(d`.
  CF Q14 option A stops mid-clause at `if \(V_L`. In both cases the **correct**
  answer is the mutilated one, and it is the only option that looks broken —
  which actively steers the learner to a wrong answer on a timed cumulative test.
- **Recommended minimal fix:** escape the offending `<` as `&lt;` inside those
  two strings only (`"\\(d&lt;R&lt;u\\)"`, `"… if \\(V_L&lt;V_U\\), buy BOTH …"`),
  then re-run `python3 tools/build.py`. KaTeX renders `&lt;` correctly.
- **Confidence:** high

---

### A6-PLAT-002

- **Severity:** high
- **File:** nine assessment part files (full list in Appendix A, rows 1–22)
- **Location:** `markScheme` / `solutionsHtml` / `questionsHtml` of
  `ps-y3-derivatives-and-structured-products`, `ps-y3-development-economics`,
  `ps-y3-financial-engineering-and-stochastic-calculus`,
  `ps-y3-advanced-macroeconomics`, `ps-y1-mathematical-foundations-timed-2`,
  `ps-y1-probability-and-statistics-timed-2`, `ps-y2-operations-research-timed-2`,
  `ps-y3-financial-engineering-and-stochastic-calculus-timed-2`, and the
  explanations of `y2-econometrics-2-module-test` and
  `y3-financial-engineering-and-stochastic-calculus-module-test`
- **Evidence:** e.g. `assessments-y3-financial-engineering-and-stochastic-calculus-extra.js:62`
  `"<li><p><strong>(a)</strong> No arbitrage requires \\(d<R<u\\), and \\(0.80<1.04<1.25\\) holds, …"`
- **Reproduction:** `js/render.js:428` injects `ps.markScheme` and
  `ps.solutionsHtml` with `innerHTML`. Measuring visible text before/after
  escaping the hazards (same `plain()` helper as above):

  | id / field | visible characters destroyed |
  |---|---|
  | `ps-y1-mathematical-foundations-timed-2.solutionsHtml` | 1255 |
  | `ps-y3-financial-engineering-…-timed-2.solutionsHtml` | 960 |
  | `ps-y3-financial-engineering-….solutionsHtml` | 927 |
  | `ps-y1-probability-and-statistics-timed-2.solutionsHtml` | 904 |
  | `ps-y3-advanced-macroeconomics.solutionsHtml` | 884 |
  | `ps-y2-operations-research-timed-2.solutionsHtml` | 702 |
  | `ps-y3-derivatives-and-structured-products.markScheme` | 673 |
  | `ps-y3-derivatives-and-structured-products.solutionsHtml` | 656 |
  | `ps-y3-development-economics.questionsHtml` | 583 |
  | `y2-econometrics-2-module-test` Q2 `.explain` | 528 |
  | `y3-financial-engineering-…-module-test` Q1 `.explain` | 376 |
  | `y3-financial-engineering-…-module-test` Q3 `.explain` | 228 |

  Independent corroboration: my mark-scheme M/A audit initially scored
  `ps-y3-derivatives-and-structured-products` at 32 of 40 marks. Reading the
  rendered text shows why — Question 2's entire nine-mark scheme is swallowed
  after `(9) (a) B1 \(d=0.85`. The eight "missing" marks are the deleted text.
- **Expected:** complete mark schemes and solutions.
- **Actual:** on the live page a learner loses whole question parts of the model
  solutions and mark schemes — in the worst case 1255 characters (roughly a
  full question's worked answer).
- **Recommended minimal fix:** replace each hazardous raw `<` (Appendix A rows
  1–22) with `&lt;`, then `python3 tools/build.py`. No maths changes.
- **Confidence:** high

---

### A6-PLAT-003

- **Severity:** high
- **File:** `content/year-2/econometrics-2/lesson-05-forecasting-evaluation.html` (line 758); `content/year-1/probability-and-statistics.html` (line 119)
- **Location:** econometrics-2 L05 "Interview explanation" paragraph;
  probability-and-statistics hub, "Step 3 — read off the normal"
- **Evidence:** L05: `… so the error variance is \(\sigma^{2}\sum_{i<h}\psi_i^{2}\) &mdash; increasing in \(h\) …`
  Hub: `… (using the symmetry \(P(Z>-a)=P(Z<a)\)).</p>`
- **Reproduction:** parsing every page in `content/` and `*.html` with
  `html.parser` and collecting start tags whose name is not a legal element name
  yields exactly two files:
  ```
  content/year-1/probability-and-statistics.html      bogus tag: 'a)\\)).<'
  content/year-2/econometrics-2/lesson-05-…html       bogus tag: 'h}\\psi_i^{2}\\)'
  ```
  Escaping only the hazards inside `\( \)` and re-measuring visible text:
  L05 line 758 loses **1241 characters**; the hub line 119 loses 7 characters
  *and* its `</p>`.
- **Expected:** the interview paragraph should end "…which is why long-horizon
  forecasts of a stationary series are just the mean…" and continue through the
  evaluation discussion; the hub should show the rendered identity
  \(P(Z>-a)=P(Z<a)\).
- **Actual:** L05's interview paragraph stops dead at "the error variance is
  \(\sigma^{2}\sum_{i" and the remaining ~1240 characters (the whole
  in-sample-vs-out-of-sample and Diebold–Mariano discussion) never appear on the
  page. The hub shows the unrendered literal `\(P(Z>-a)=P(Z` and its paragraph's
  closing tag is consumed. Unlike PLAT-001/002 this breaks at page load, with no
  JS involved.
- **Recommended minimal fix:** `<h` → `&lt;h` on L05 line 758; `<a` → `&lt;a`
  on the hub line 119.
- **Confidence:** high

---

### A6-PLAT-004

- **Severity:** medium
- **File:** eight module/qbank part files and two lesson pages (Appendix A rows 23–40, minus rows 38 and 40 which are PLAT-003)
- **Location:** flashcard `back` fields, question-bank `choices`/`explain`
  fields, and two embedded lesson quiz explanations
- **Evidence:** e.g. `module-y2-econometrics-2.qbank.js:252` `\\(s<t\\)`;
  `module-fc-probability.js:42` `\\(P(a<X\\leq b)=F(b)-F(a)\\)`;
  `content/year-1/probability-and-statistics/lesson-04-sampling-lln-clt.html:540`
  (quiz JSON `explain`).
- **Reproduction:** the flashcard deck, random-practice bank and quiz feedback
  are all injected with `innerHTML` (`js/quiz.js:89`, `:138`; `js/render.js`).
  Measured destruction per item:

  | item | visible characters destroyed |
  |---|---|
  | `y2-econometrics-2` question `.explain` | 615 |
  | `y1-probability-and-statistics` question `.explain` | 444 |
  | `fc-probability` flashcard `.back` | 332 |
  | `y2-corporate-finance…` question `.explain` (×3) | 262 / 221 / 213 |
  | `fc-integration` flashcard `.back` | 135 |
  | `y3-advanced-macroeconomics` flashcard `.back` | 126 |
  | `y2-corporate-finance…` question `.choices` | 85 |
  | `y2-corporate-finance…` flashcard `.back` | 71 |
  | `fc-limits-continuity` flashcard `.back` | 44 |
  | `fc-probability` flashcard `.back` | 22 |
  | lesson-04-sampling-lln-clt quiz Q1 `.explain` | 502 |
  | lesson-01-numpy-vectorised-finance quiz Q2 `.explain` | 311 |

- **Expected:** complete flashcard backs and quiz explanations.
- **Actual:** truncated mid-sentence at the `<`; e.g. the `fc-probability`
  flashcard "Portfolio variance — formula" loses its whole 332-character
  explanation after `2\sum_{i`.
- **Recommended minimal fix:** same one-character escape per site, then rebuild.
- **Confidence:** high

**Tooling gap behind PLAT-001…004:** `tools/check.py` has no KaTeX-hazard rule,
which is why 40 sites survived five batch sign-offs and an A5 pass that fixed
11 of them. A rule of the shape "raw `<` followed by `[A-Za-z/!?]` inside
`\( … \)` or `$$ … $$`" would have caught all 40. (Reported as an observation;
I did not edit any tool.)

---

### A6-PLAT-005

- **Severity:** medium
- **File:** `js/quiz.js` (lines 108–147) against nine `assessments-*-extra.js` files
- **Location:** the nine cumulative module tests that state per-question marks —
  `fc-integration-`, `y2-corporate-finance-and-capital-markets-`,
  `y2-econometrics-1-`, `y2-econometrics-2-`, `y2-machine-learning-`,
  `y2-operations-research-`, `y3-derivatives-and-structured-products-`,
  `y3-financial-engineering-and-stochastic-calculus-`,
  `y3-investment-and-portfolio-management-module-test`
- **Evidence:** each of the nine opens every explanation with a tag such as
  `"[3 marks: 1 for \(\Delta x\), 1 for the correct sample points, 1 for the value.]"`
  and the per-question marks are unequal, e.g. `fc-integration-module-test`:
  `[3,3,3,3,3,3,3,3,3,2,3,3,3,2]`, summing to 40. `js/quiz.js` scores
  `var pct = Math.round(100 * correct / cfg.questions.length);` and then feeds
  that percentage to `classify(pct)` with the 70/60/50/40 practice bands.
- **Reproduction:**
  ```python
  marks=[3,3,3,3,3,3,3,3,3,2,3,3,3,2]           # sums to 40
  cls=lambda p:'First' if p>=70 else '2:1' if p>=60 else '2:2' if p>=50 else 'Third' if p>=40 else 'Fail'
  # 8 of 14 correct, all of them 3-mark questions
  print(round(100*8/14), cls(round(100*8/14)))   # 57 2:2   <- what the page shows
  print(round(100*24/40), cls(round(100*24/40))) # 60 2:1   <- what the stated scheme gives
  # 7 of 14 correct, the seven cheapest
  print(round(100*7/14), cls(round(100*7/14)))   # 50 2:2
  print(round(100*19/40), cls(round(100*19/40))) # 48 Third
  ```
- **Expected:** the score and band shown should match the mark scheme the test
  itself publishes, or the test should not publish unequal marks.
- **Actual:** two demonstrable band crossings. Separately, the `markScheme`
  field carried by those exam objects is **never rendered anywhere** —
  `grep -rn markScheme js/` returns only `render.js:428` and `:486`, both on
  `problemSets`; `quizBlock()` reads only `d.title`, `d.estMinutes` and
  `d.quiz`. Six further module tests (`fc-multivariable-`, `fc-optimisation-`,
  `fc-probability-`, `fc-statistical-inference-`,
  `y1-mathematical-foundations-`, `y1-probability-and-statistics-module-test`)
  state no marks at all, so the Stage A cumulative tests are also inconsistent
  with each other.
- **Recommended minimal fix:** smallest correct change is in content, not code —
  make each of the nine tests equal-weight by wording (e.g. state in the quiz
  `title` or first explanation that the platform scores all 14 questions
  equally and the 40-mark scheme is indicative), or accept a fix-phase change to
  `js/quiz.js` to honour an optional per-question `marks` field. Do not do both.
- **Confidence:** high

---

### A6-PLAT-006

- **Severity:** medium
- **File:** `content/year-3/derivatives-and-structured-products/lesson-05-spreads-exotics-structured-products.html` (line 822)
- **Location:** "Project connection" paragraph
- **Evidence:** `<a href="../../../projects.html#option-pricer">option-pricing engine</a>`
- **Reproduction:** the project ids in `data/projects.js` are
  `boe-rate-analysis, bond-pricing-tool, climate-finance, consumer-demand,
  credit-risk, did-policy-evaluation, factor-investing, inequality-analysis,
  inflation-forecasting, news-sentiment, options-pricing-tool,
  portfolio-optimisation, rdd-study, strategy-backtest, uk-housing, var-engine,
  volatility-forecasting` — there is no `option-pricer`.
  `js/render.js:311` selects with
  `projects.filter(function (p) { return p.id === sel; })[0]`, so an unmatched
  hash renders "Select a project to see its full brief…" instead of the project.
  Auditing every fragment link on the platform, this is the only broken one
  (213 project/interview anchors resolve).
- **Expected:** `../../../projects.html#options-pricing-tool`
- **Actual:** the link lands on `projects.html` with nothing selected.
  `tools/check.py` cannot see it because it strips `#` before existence testing.
- **Recommended minimal fix:** change `#option-pricer` to `#options-pricing-tool`.
- **Confidence:** high

---

### A6-PLAT-007

- **Severity:** medium
- **File:** `docs/EFDS_2024_COHORT_CROSSWALK.md` (lines 63, 66–67, 159–161)
- **Location:** §1 topic table row `volatility-and-entropy-bounds`, the
  "Confirmed topics still missing" paragraph, and the Summary
- **Evidence:** "`| volatility-and-entropy-bounds | **not covered — see below** |`"
  and "Confirmed topics still missing: `volatility-and-entropy-bounds`
  (Hansen–Jagannathan bounds) … recorded here as genuine gaps for a later batch".
- **Reproduction:** grepping the two modules for `Hansen[–-]Jagannathan` returns
  substantive, developed coverage, not a mention:
  - `content/year-3/financial-engineering-and-stochastic-calculus.html:123` derives the bound from \(\operatorname{Cov}(m,R^e)=\rho\,\sigma(m)\,\sigma(R^e)\), `:222` states it in a definition box, `:240` puts it on the module formula sheet, and `:309` works the equity-premium-puzzle arithmetic on it;
  - `content/year-3/investment-and-portfolio-management/lesson-03-capm-factors-alpha-beta.html:207` derives it, `:226` verifies it numerically in a two-state complete market (σ(m)/E[m] = 0.074741/0.945459 = 0.079053, equal to the asset's own Sharpe ratio — I reproduced both figures), `:612` lists it on the formula sheet, and `:629` sets a practice question on it;
  - it is also a flashcard and a bank question in `module-y3-financial-engineering-and-stochastic-calculus.js` (lines 34, 69).
  Only the *entropy* half is genuinely absent: `grep -rniE entropy content/year-3/`
  returns two hits, both the same descriptive sentence on the FE hub.
- **Expected:** the gap should read "partial — the Hansen–Jagannathan
  *volatility* bound is derived, worked and on the formula sheet (FE hub, IPM
  L03); the *entropy* bounds are not covered".
- **Actual:** recorded as wholly "not covered", both in the table and in the
  Summary's list of four gaps. This misdirects a later batch into rebuilding
  material that exists, and understates the platform to the learner.
- **Recommended minimal fix:** change the table cell to
  "volatility bound covered (FE hub, IPM L03); entropy bounds not covered" and
  amend the two prose sentences accordingly.
- **Confidence:** high

---

### A6-PLAT-008

- **Severity:** low
- **File:** `docs/EFDS_2024_COHORT_CROSSWALK.md` (lines 137, 140–142, 159–161)
- **Location:** §3 topic table row `esg-and-sustainable-investing` and the gap paragraph
- **Evidence:** "`| esg-and-sustainable-investing | **not covered — see below** |`";
  "`esg-and-sustainable-investing` is not covered".
- **Reproduction:** ESG is assessed and answered on the platform:
  `data/parts/assessments-ps-year3-b.js`, set `ps-y3-investment-and-portfolio-management`
  Q2(d) — "Give one channel through which an ESG screen could lower a
  portfolio's expected return and one through which ESG information could raise
  it. *[1]*" — with a B1 mark-scheme entry and a full model answer (binding
  screens shrink the investable set; ESG information can flag litigation,
  regulation and stranded-asset risk before prices adjust). ESG also appears in
  the M&A set's venture-diligence part, and
  `content/year-3/investment-and-portfolio-management.html:219` defines ESG
  investing in the hub key terms, `:62` in "why it matters", `:102` as a topic
  checkbox. There is no ESG **lesson** — `grep -c ESG` over the five IPM lesson
  pages returns 0.
- **Expected:** "assessed at one mark in `ps-y3-investment-and-portfolio-management`
  and defined on the hub; no dedicated lesson".
- **Actual:** "not covered", which is the same wording used for a topic with
  genuinely zero material.
- **Recommended minimal fix:** reword the table cell and gap sentence to
  "no dedicated lesson (hub definition + one assessed part)".
- **Confidence:** high

*The other two recorded gaps are accurate.* `intertemporal-capm` appears only in
two orientation sentences on the FE hub (lines 54, 90) and nowhere else —
"partially … ICAPM not developed" is correct. `behavioural-finance`
(prospect theory: 2 hits, hub only) and `liquidity-and-intermediation`
(intermediation: 3 hits, hub only) are referenced but have no lesson —
"thin" is correct.

---

### A6-PLAT-009

- **Severity:** low
- **File:** `content/foundation-companion/integration.html` (lines 57–67); `content/year-2/econometrics-1.html` (line 66 and its list); `content/year-2/corporate-finance-and-capital-markets.html` (line 67 and its list)
- **Location:** the "Lessons in recommended order" list on each of the three v1 reference-module hubs
- **Evidence:** `content/foundation-companion/integration.html`:
  ```html
  <li><a href="integration/lesson-01-riemann-sums.html">Riemann sums and the area idea</a> — reinforcement · 40 min</li>
  …
  <li><a href="integration/lesson-10-improper-type-ii-and-failures.html">Unbounded integrands and failing expectations</a> — reinforcement · 60 min <span data-lesson-state="fc-integration-l10"></span></li>
  ```
- **Reproduction:** counting the roster markup on every hub with a registered
  lesson list: 18 of the 21 multi-lesson modules use a `table.lesson-roster`
  with one `data-lesson-state` span per row (content-guide §4b). These three
  have `lesson-roster` count 0 and `data-lesson-state` count **1** — the A3
  gap-fill lesson only. Only one row out of 10 / 9 / 9 can ever paint a ✓.
- **Expected:** every lesson row in a multi-lesson hub carries
  `<span data-lesson-state="{lessonId}"></span>` (§4b).
- **Actual:** on the three modules the guide calls the reference exemplars, the
  progress marker appears on exactly one row, so the list looks broken rather
  than partly complete. `tools/check_rosters.py` does not catch it because it
  only checks link presence and the per-lesson-page ids.
- **Recommended minimal fix:** append
  `<span data-lesson-state="{lessonId}"></span>` to the existing `<li>` of each
  earlier lesson. Purely additive; no ids, URLs or text change.
- **Confidence:** high

---

### A6-PLAT-010

- **Severity:** low
- **File:** `data/parts/assessments-fc-integration.js`
- **Location:** problem set `fc-integration-ps1`
- **Evidence:** its key set is
  `['id','title','required','estMinutes','marks','difficulty','brief','questionsHtml','markScheme','solutionsHtml','commonErrors']`
- **Reproduction:** auditing the §8b field list over all 79 problem sets, this is
  the only set missing `moduleId`, `subject` and `level` (78/79 complete).
  Consequence in `js/render.js:459-462`:
  `if (fs && ps.subject !== fs) return false; if (fl && (ps.level || '') !== fl) return false;`
  — so the set vanishes as soon as any subject or level filter is applied, and
  `psEntry` (line 419) prints no level badge and no "Belongs to …" module link.
- **Expected:** `moduleId: "fc-integration"`, `subject: "mathematics"`,
  `level: "exam"` (40 marks; the brief already states exam standard).
- **Actual:** the platform's only unfilterable, unbadged problem set.
- **Recommended minimal fix:** add the three fields; rebuild.
- **Confidence:** high

---

## Checked but correct

- **Code execution (a).** `tools/run_code_examples.py` over the whole project:
  **333 blocks executed, 333 passed, 0 failed.** The 91 skips break down as
  ~35 debugging exercises, ~22 no-effect snippets, ~11 indented fragments,
  ~9 broken/TODO-marked blocks and the remainder model answers inside
  `<details class="solution">` following a debugging task — i.e. the
  conventions established when D1 was withdrawn. No block was skipped for
  needing files or network. No `numpy/scipy/sympy/pandas/matplotlib` import
  failed; no missing dependency to report.
- **Static gates (b).** `check.py` clean over 186 HTML files / 160 quizzes;
  `check_rosters.py` clean over 21 modules / 104 lesson pages;
  `check_duplicates.py` zero within-module duplicates. `EFDS.validateData()`,
  run headless in a JS engine with the full data stack loaded, returned `[]`.
- **Cross-module duplicate advisories (b).** All 14 reviewed item-by-item.
  None is a verbatim repeat: every pair differs in `choices`, `explain` or
  `back`, and each pairs a foundation module with the degree module built on it
  (e.g. `fc-statistical-inference` ↔ `y1-probability-and-statistics`), which the
  tool's own docstring anticipates as legitimate spiral revision. **My judgement:
  none of the 14 is a defect.** Reported so the fix phase does not waste effort.
- **Assessment schema (c).** All 12 Stage A `*-timed-2` problem sets carry the
  complete §8b field set. Mark arithmetic computed, not eyeballed, for all 79
  sets: per-part `[n]` tags stripped of `<pre>`/`<code>` regions, plus
  `(N marks)` question headers, reconcile with the stated `marks` in **79/79**
  cases, and every `Mark scheme (N marks)` header agrees with its `marks` field.
  Three apparent mismatches were my own false positives on first pass and were
  discarded after re-reading: `ps-python-1` (`[0]`, `d[6]`, `d[4]` are Python,
  not mark tags), `ps-y3-advanced-machine-learning` (`X.shape[1]`), and
  `fc-integration-ps1` (Question 4 is single-part, its 6 marks carried by the
  header). Mark-scheme M/A audit: all computational sets use the M/A split;
  `ps-y3-final-project-questions-and-methods` is B-only, which §8b permits for
  discursive sets; `ps-integration-techniques` adds a T1 technique-selection
  mark, defined in its own preamble, and its 10 T + 15 M/A marks total 25.
  Every remaining ±1/±2 apparent gap traced to my regex counting node labels
  (`B1`, `B2`, `C1` in the dynamic-programming network) or the phrase
  "(B1 if one slip)", not to real mis-allocation.
- **Sizing conventions (c).** The Year 3 75-minute exam sets and the documented
  `ps-vectors-matrices-1` / `singles-a` deviations match the §8b notes and
  `RESUME_STATE`; not flagged, as instructed.
- **KaTeX delimiters (d).** **Zero** unsupported `\[ … \]` display delimiters
  anywhere (content HTML and data parts). **Zero** files with an odd number of
  `$$` markers. Three files with lone `$` are all legitimate: `$4.25`/`$5.05`
  currency in `econometrics-1/lesson-08`, `\text{$i$-th row}` in
  `mathematical-foundations/lesson-04`, `\tag{$\ast$}` in
  `statistical-inference/lesson-02` — none forms a `$$` pair or reaches the
  auto-render splitter.
- **Stage A lesson-page UX (e).** All **79** lessons registered through
  `data/parts/module-*.lessons.js` verified: file exists, `data-lesson-toc`
  present on `<body>`, `data-readiness-lesson="{lessonId}"` present with the
  registered id, `data-lesson-complete="{lessonId}"` present with the registered
  id, at least one `.checkpoint`, at least one `.full-only`. Every lesson has
  2–4 checkpoints (none outside that range). Zero cases of a quiz or a
  `box trap` nested inside `.full-only` (checked with a depth-aware `<div>`
  matcher, not a flat regex).
- **Links and ids (e).** No lesson file on disk is unregistered and no
  registered lesson URL is missing. Zero duplicate lesson ids. Every
  fragment link into a statically rendered page resolves; 213 of 214
  project/interview deep links resolve (the exception is PLAT-006).
- **Crosswalk facts (f).** Verified against `data/curriculum-research.json`:
  BUSI60050 / Autumn / 7.5 ECTS / elective; BUSI60048 / Spring / 7.5 ECTS /
  elective; BUSI60051 / Spring / 7.5 ECTS / elective — all three correct. The
  topic tables reproduce the stored slug lists **exactly and completely**: 12
  topics for FE, 9 for Derivatives, 14 for IPM, with no invented and no omitted
  slug. The quoted assessment splits (Derivatives 40% oral / 40% report / 20%
  participation; the other two 30% project / 70% written) match the stored
  strings verbatim. `academicYear` is `2025-26`, consistent with the crosswalk's
  statement that 2026–27 is unavailable; the "Structured Projects" spec-typo
  note is corroborated in the research file.
- **Imperial claims and grade bands (g).** Only three Stage A lesson pages
  mention Imperial at all; all three are supportable —
  `y2-cf/lesson-09` cites payout policy, capital structure, WACC and company
  valuation as named topics (all four are stored slugs);
  `y2-machine-learning/lesson-05` quotes the strand "applying machine learning
  to economic analysis", which is the stored title of slug
  `ml-for-economic-analysis` word for word. The two hub assessment paragraphs
  (`machine-learning.html:433` 30/70; `operations-research.html:398` 10/20/70)
  match the stored assessment strings exactly, and both add the
  "not Imperial boundaries" caveat. Programmatically: **every** `level: "exam"`
  problem set states the 70/60/50/40 practice bands (12/12 Stage A, all others
  too), and **every** set that mentions the bands carries an explicit "not
  Imperial grade boundaries" disclaimer — 0 exceptions in 79. `js/render.js:400`
  and `js/quiz.js:145` both print the same disclaimer at runtime. No page
  presents the bands as official.
- **Integrity.** `shasum -a 256 -c docs/a1-a5-hashes.txt` → all 305 files OK.
  Nothing in A1–A5 has been altered since the A5 checkpoint, so no fix has been
  silently applied by any verifier.
- **Numerical spot-checks (30+, all reproduced exactly with python3).**
  FE timed-2: \(d_1=0.593612\), \(d_2=0.313612\), \(\Phi\) values
  0.723614 / 0.623092, call 20.981064; \(\mathbb{E}[1/S_3]=0.025e^{0.06}=0.02654591\)
  by both routes; OU \(\mathbb{E}[X_2]=0.041494\), sd 0.011533, half-life
  0.462098, stationary sd 0.011547; Monte Carlo se 0.024666, half-width
  0.048344, \(N=9{,}348{,}575\) (ceiling of 9,348,574.33), control-variate factor
  6.510417 and 1,435,942 paths. Derivatives set: \(F=51.5227\), arbitrage profit
  0.7773, parity gap 3.9405, profit 1.2656; Black–Scholes with
  \(S_0=100,K=95,r=5\%,\sigma=20\%,T=0.5\) gives \(\ln(S/K)=0.0513\),
  \((r+\sigma^2/2)T=0.035\), \(d_1=0.6102\), \(d_2=0.4688\),
  \(Ke^{-rT}=92.6544\), call 9.8679 (tabulated) / 9.8727 (unrounded), put
  2.5223 / 2.5272 — the put's last digit follows from using the 4-dp discount
  factor the question supplies, and the scheme says "accept either"; structured
  note ZCB 88.6920, budget 9.8080, participation 0.800. Advanced-ML set: UCB1
  indices 1.6101 / 1.7147 / 2.0764 with \(2\ln 12=4.9698\), ε-greedy expected
  reward 0.69, incremental mean 0.7429, Bellman \(V_1=90/19=4.7368\),
  \(V_2=40/19=2.1053\), Q-update 3.02, transformer parameters 16,384 + 33,088 =
  49,472, softmax weights 0.5760 / 0.2840 / 0.1400, attention output
  (1.2920, 0.7080). IPM L03 Hansen–Jagannathan two-state check
  \(\sigma(m)/\mathbb{E}[m]=0.079053\). **No numerical error found.**

## Not checked / out of scope

- **The in-browser suite (`tests.html`, 19/19).** Not run — I used no browser
  automation. The other five gates were run directly.
- **Subject-matter mathematics at depth.** Belongs to A6 verifiers 1–5. My
  numerical work was a 30-item cross-cutting sample plus everything needed to
  substantiate a finding, not a re-derivation of the Stage A lessons.
- **External URLs** in `data/resources.js`, `sources.html` and the project
  datasets — no network access was used, so their liveness is unverified here.
- **Prose quality, British English, banned-word compliance** beyond what
  `check.py`'s advisory scan reports (it reported none).
- **The pre-Stage-A problem sets' internal arithmetic.** I verified their mark
  totals and schemes but did not re-derive their solutions, except where a
  computation was needed to substantiate PLAT-002.
- **CSS/visual QC, mobile layout, theme switching.** Not re-tested.
- **`docs/` narrative accuracy** other than the crosswalk (`RESUME_STATE.md`,
  `completion-report.md`, `assumptions.md` were read for context, not audited).
  One harmless note: `RESUME_STATE`'s "157 pages" counts `content/` only;
  the whole project has 186 HTML files (157 + 29 top-level). Not a defect.

## Appendix A — all 40 KaTeX raw-`<` sites

Rows 1–22 back PLAT-002 (plus rows 21–22 and 12 also carry PLAT-001);
rows 23–37 and 39 back PLAT-004; rows 38 and 40 back PLAT-003.
The generated aggregates `data/assessments.js` and `data/generated.js` contain
copies of every data-part row; fixing the part files and re-running
`python3 tools/build.py` corrects both.

| # | file | line | trigger | expression (truncated) |
|---|---|---|---|---|
| 1 | `data/parts/assessments-ps-year3-a.js` | 88 | `<R` | `\\(d=0.85<R=1.02<u=1.2\\)` |
| 2 | `data/parts/assessments-ps-year3-a.js` | 88 | `<u` | `\\(d=0.85<R=1.02<u=1.2\\)` |
| 3 | `data/parts/assessments-ps-year3-a.js` | 95 | `<R` | `\\(d<R<u\\)` |
| 4 | `data/parts/assessments-ps-year3-a.js` | 95 | `<u` | `\\(d<R<u\\)` |
| 5 | `data/parts/assessments-ps-year3-a.js` | 129 | `<z` | `\\(FGT_{\\alpha}=\\frac{1}{n}\\sum_{i:\\,y_i<z}\\lef` |
| 6 | `data/parts/assessments-ps-year3-a.js` | 197 | `<t` | `\\(s<t\\)` |
| 7 | `data/parts/assessments-ps-year3-c.js` | 147 | `<T` | `\\(t<T\\)` |
| 8 | `data/parts/assessments-y1-mathematical-foundations-extra.js` | 48 | `<e` | `\\(e^{\\xi}<e^{0.1}<1.1052\\)` |
| 9 | `data/parts/assessments-y1-mathematical-foundations-extra.js` | 57 | `<R` | `\\(d<R<u\\)` |
| 10 | `data/parts/assessments-y1-mathematical-foundations-extra.js` | 57 | `<u` | `\\(d<R<u\\)` |
| 11 | `data/parts/assessments-y1-probability-and-statistics-extra.js` | 46 | `<j` | `\\(\\operatorname{Var}(\\sum_i X_i)=\\sum_i\\operato` |
| 12 | `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js` | 95 | `<V` | `\\(V_L<V_U\\)` |
| 13 | `data/parts/assessments-y2-econometrics-2-extra.js` | 176 | `<t` | `\\(s<t\\)` |
| 14 | `data/parts/assessments-y2-operations-research-extra.js` | 73 | `<u` | `\\(d<1+r<u\\)` |
| 15 | `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` | 62 | `<R` | `\\(d<R<u\\)` |
| 16 | `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` | 62 | `<u` | `\\(d<R<u\\)` |
| 17 | `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` | 139 | `<R` | `\\(d<R<u\\)` |
| 18 | `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` | 139 | `<u` | `\\(d<R<u\\)` |
| 19 | `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` | 147 | `<R` | `\\(d<R<u\\)` |
| 20 | `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` | 147 | `<u` | `\\(d<R<u\\)` |
| 21 | `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` | 150 | `<R` | `\\(d<R<u\\)` |
| 22 | `data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` | 150 | `<u` | `\\(d<R<u\\)` |
| 23 | `data/parts/module-fc-integration.qbank.js` | 240 | `<L` | `\\(0<L<\\infty\\)` |
| 24 | `data/parts/module-fc-limits-continuity.js` | 24 | `<a` | `\\(x<a\\)` |
| 25 | `data/parts/module-fc-probability.js` | 42 | `<X` | `\\(P(a<X\\leq b)=F(b)-F(a)\\)` |
| 26 | `data/parts/module-fc-probability.qbank.js` | 316 | `<j` | `\\(\\operatorname{Var}\\!\\left(\\sum_i w_iX_i\\righ` |
| 27 | `data/parts/module-y1-probability-and-statistics.qbank.js` | 142 | `<j` | `\\(\\operatorname{Var}(\\sum_i X_i)=\\sum_i\\operato` |
| 28 | `data/parts/module-y2-corporate-finance-and-capital-markets.qbank.js` | 30 | `<r` | `\\(g<r\\)` |
| 29 | `data/parts/module-y2-corporate-finance-and-capital-markets.qbank.js` | 32 | `<r` | `\\(g<r\\)` |
| 30 | `data/parts/module-y2-corporate-finance-and-capital-markets.qbank.js` | 144 | `<V` | `\\(V_L<V_U\\)` |
| 31 | `data/parts/module-y2-corporate-finance-and-capital-markets.qbank.js` | 159 | `<r` | `\\(g<r\\)` |
| 32 | `data/parts/module-y2-corporate-finance-and-capital-markets.qbank.js` | 224 | `<V` | `\\(V_L<V_U\\)` |
| 33 | `data/parts/module-y2-econometrics-2.qbank.js` | 48 | `<q` | `\\(k<q\\)` |
| 34 | `data/parts/module-y2-econometrics-2.qbank.js` | 130 | `<g` | `\\(P(y<g)-P(y>g)\\)` |
| 35 | `data/parts/module-y2-econometrics-2.qbank.js` | 252 | `<t` | `\\(s<t\\)` |
| 36 | `data/parts/module-y3-advanced-macroeconomics.js` | 31 | `<g` | `\\(r<g\\)` |
| 37 | `content/foundation-companion/python/lesson-01-numpy-vectorised-finance.html` | 681 | `<j` | `\(2\\sum_{i<j} w_i w_j \\sigma_{ij} = 2(0.5)(0.3)(0.` |
| 38 | `content/year-1/probability-and-statistics.html` | 119 | `<a` | `\(P(Z>-a)=P(Z<a)\)` |
| 39 | `content/year-1/probability-and-statistics/lesson-04-sampling-lln-clt.html` | 540 | `<j` | `\(\\operatorname{Var}(\\sum_i X_i)=\\sum_i\\operator` |
| 40 | `content/year-2/econometrics-2/lesson-05-forecasting-evaluation.html` | 758 | `<h` | `\(\sigma^{2}\sum_{i<h}\psi_i^{2}\)` |

### A6-PROB-001

- **Severity:** medium
- **File:** `content/foundation-companion/probability/lesson-01-axioms-counting.html`
- **Location:** "Difficult example — the birthday problem, computed exactly", Step 8 (line 219); and the same claim repeated in the confidence-check quiz `fc-probability-l01-check`, question 5 (`explain`).
- **Evidence:** Step 8, immediately after computing \(1-(364/365)^{23}=0.0612\):
  > "The two questions differ by a factor of roughly **11** at \(n = 23\), and the entire difference is *which set of comparisons the event is about*."

  and, in the quiz explanation for question 5:
  > "Matching YOUR birthday specifically involves only 23 comparisons and has probability \(1-(364/365)^{23} = 0.061\) — **about eleven times smaller**"
- **Reproduction:**
  ```python
  from math import exp
  def bd(n):
      p = 1.0
      for k in range(n): p *= (365 - k) / 365
      return 1 - p
  shared  = bd(23)                       # 0.5072972343239857
  yours   = 1 - (364/365) ** 23          # 0.06115058190745448
  print(shared / yours)                  # 8.2958692869306
  print(253 / 23)                        # 11.0   <- the ratio of COMPARISONS
  ```
- **Expected:** the two probabilities differ by a factor of **8.3** (0.5073 against 0.0612). The factor of 11 is the ratio of the *number of comparisons* (\(\binom{23}{2}=253\) pairs against 23 comparisons), not the ratio of the probabilities — and the quiz sentence attaches "eleven times smaller" explicitly to the probability 0.061.
- **Actual:** both places state 11 as the ratio between the two probabilities.
- **Recommended minimal fix:** in Step 8 change "a factor of roughly 11" to "a factor of roughly 8"; in the quiz `explain` change "about eleven times smaller" to "about eight times smaller". (If the author wants to keep the number 11, it must be re-attributed: "…and the *number of comparisons* differs by a factor of 11".) No other number on the page changes.
- **Confidence:** high

---

### A6-PROB-002

- **Severity:** low
- **File:** `content/foundation-companion/probability/lesson-05-expectation-variance-proofs.html`
- **Location:** confidence-check quiz `fc-probability-l05-check`, question 2 (`"\\(\\operatorname{Var}(X)=4\\), \\(\\operatorname{Var}(Y)=9\\) and \\(\\operatorname{Cov}(X,Y)=2\\). Compute \\(\\operatorname{Var}(3X-2Y)\\)."`), final sentence of `explain`.
- **Evidence:**
  > "Two frequent slips: squaring only one coefficient, and taking \(2ab=+12\) — the product \(ab=-6\) is negative, so the positive covariance REDUCES the variance of a long–short combination. **Answering 96 forgets the covariance term entirely.**"
- **Reproduction:**
  ```python
  a, b, VX, VY, C = 3, -2, 4, 9, 2
  print(a*a*VX + b*b*VY + 2*a*b*C)   # 48  (correct answer)
  print(a*a*VX + b*b*VY)             # 72  <- what "forgetting the covariance" gives
  print(a*a*VX + b*b*VY + 24)        # 96  <- what the +2ab sign slip gives
  ```
- **Expected:** dropping the covariance term gives **72**, not 96. The value 96 is produced by the sign slip \(2ab=+12\) that the *previous* sentence already names, so the two sentences are internally inconsistent, and a learner who answers 96 is handed the wrong diagnosis.
- **Actual:** the explanation attributes 96 to omitting the covariance term.
- **Recommended minimal fix:** replace the last sentence with "Answering 72 forgets the covariance term entirely; answering 96 is the sign slip above." (Answer index, tolerance and pattern id are all correct and need no change.)
- **Confidence:** high

---

### A6-PROB-003

- **Severity:** low
- **File:** `content/foundation-companion/statistical-inference/lesson-04-confidence-intervals.html`
- **Location:** section "Coverage put to the test — a simulation", paragraph "Reading the result", immediately after the first simulation's expected output (`t-interval coverage : 0.94805`).
- **Evidence:**
  > "The \(t\) interval covers 94.81% of the time against a nominal 95% — agreement to within the simulation's own noise, whose standard error is \(\sqrt{0.95 \times 0.05/20000} = 0.00154\), so 94.81% is **within 0.13 standard errors** of target."
- **Reproduction:** the simulation itself was extracted from the page's `<textarea>` and executed; it reproduces `0.94805 / 0.9151 / 2.4995` exactly. Then:
  ```python
  import math
  se = math.sqrt(0.95 * 0.05 / 20000)   # 0.0015411035007422442  (the page's 0.00154 is right)
  print((0.95 - 0.94805) / se)          # 1.2653270848199525
  # using the observed proportion in the SE instead:
  se2 = math.sqrt(0.94805 * 0.05195 / 20000)
  print((0.95 - 0.94805) / se2)         # 1.2419...
  ```
- **Expected:** 94.81% is about **1.27 standard errors** below the nominal 95% (a gap of 0.00195 against a standard error of 0.00154). The stated 0.13 is out by a factor of ten.
- **Actual:** "within 0.13 standard errors of target".
- **Recommended minimal fix:** change "within 0.13 standard errors" to "about 1.3 standard errors". The surrounding conclusion ("agreement to within the simulation's own noise") survives unchanged — 1.3 standard errors is ordinary — so nothing else on the page moves.
- **Confidence:** high

---

### A6-PROB-004

- **Severity:** low
- **File:** `content/foundation-companion/statistical-inference/lesson-05-hypothesis-testing-power.html`
- **Location:** the "Stop and practise" checkpoint that follows the central worked example (power of the 64-month test), final paragraph of the `<details>` answer.
- **Evidence:**
  > "Compare the same calculation at \(\mu = 0.5\): \(\Phi(1.0 - 1.95996) = \Phi(-0.95996) = 0.17008\) — a genuinely profitable strategy earning 6 points a year would be missed five times in six."
- **Reproduction:**
  ```python
  from scipy.stats import norm
  print(norm.cdf(-0.95996))                          # 0.16853767343374443
  print(norm.cdf(-0.95996) + norm.cdf(-2.95996))     # 0.17007606837327463
  ```
- **Expected:** \(\Phi(-0.95996)=0.16854\). The quoted 0.17008 is the *full two-sided power*, i.e. the main term **plus** the wrong-tail term \(\Phi(-3.0-1.95996)=\Phi(-2.95996)=0.00154\) — the same second term the checkpoint's own formula (quoted three lines above, and used correctly for \(\mu=1.5\)) includes. So the displayed equation asserts a false value for \(\Phi(-0.95996)\), while the final number 0.17008 is correct as a power and matches the power table's row \(\mu=0.50 \to 0.1701\).
- **Actual:** the two-term power is written as if it were the one-term main effect, so a reader who looks up \(\Phi(-0.96)\approx0.1685\) cannot reproduce the line.
- **Recommended minimal fix:** write the second term in, matching the style used earlier in the same answer: "\(\Phi(1.0-1.95996)+\Phi(-1.0-1.95996)=\Phi(-0.95996)+\Phi(-2.95996)=0.16854+0.00154=0.17008\)". No downstream number changes ("missed five times in six" is \(1-0.17008=0.830\) ✓).
- **Confidence:** high

---

## Checked but correct

Counts below are of *distinct numerical or logical claims independently
recomputed and confirmed*, not of characters read.

**Code and simulations (36 blocks).** `tools/run_code_examples.py` over all
three directories: 31 executed, 31 passed, 3 skipped as non-runnable. In
addition, all 5 in-page pyrunner `<textarea>` simulations (which that tool does
not reach) were extracted and run: the CLT/coverage simulations in
statistical-inference lesson 4 (`0.94805 / 0.9151 / 2.4995` and
`0.8933 / 0.9304 / 0.9423`), and both p-value simulations in lesson 6
(`0.64285 / 0.1373`, and the 200-strategy factor-zoo block giving
`t = 2.921`, in-sample Sharpe `0.924`, `9` of 200 significant, out-of-sample
`t = -0.857`). All reproduced the stated output exactly.

**fc-probability (≈150 claims).**
- L01: birthday problem to 6 d.p. at \(n=10,20,22,23,30,40,50,57\); the
  \(1-e^{-n(n-1)/730}\) approximation (0.500002, gap 0.007295); three-event
  inclusion–exclusion on the 200-firm screen (150/85/55/10/50); Boole
  bracketing; \(0.97^5\), \(0.97^{40}\), \(\ln0.75/\ln0.97=9.4448\);
  \(\binom{12}{5}=792\), \(\binom{11}{4}=330\), \(120/792=5/33\);
  \(12^6\)-month problem (\(385/1728\), ratio 19.2); \(0.98^n\) threshold
  \(n=15\). All correct.
- L02: every tree/total-probability figure (2/15, 7/15, 8/15, 3/10, 2/9,
  7/24, 21/40, 17/24, 36/85); the dice independence tests (\(1/12=1/12\)
  against \(6/72\neq5/72\)); the conditional-independence bond example
  (0.002325, ratio 1.6533, 0.062, ten-name tail ratio **1585.09**, joint
  survival 0.710159 against naive 0.317650); all five solutions.
- L03: the full false-positive paradox (0.00495 / 0.04975 / 0.0547 /
  0.090494 = 99/1094, NPV 0.99995); the odds form (LR = 19.8, posterior odds
  0.0994975); the sequential table (0.663305, 0.975004) and the mixed case
  (0.0010473); both sensitivity tables (base-rate row 0.0194→0.9519,
  specificity row 0.0905/0.3322/0.8326); break-even prior \(5/104\);
  prosecutor's fallacy (prior odds \(5\times10^{-7}\), posterior 1/3, 2.0
  expected coincidental matches); the credit screen end to end (17/89,
  1/137, \(p^*=1/6\), EV −116.854 / 764.964 / 608.00 / 628.80, £20.80 per
  applicant, £1.04m); all five solutions including the fraud screen
  (27/124, 1/292, EV 40.05 against 12.50).
- L04: the four families' pmfs, means and variances derived; Bin(20,0.05)
  masses and tails; Bin(12,0.6) table and exact fraction
  \(21{,}395{,}421/48{,}828{,}125\); Geom(0.35) and Geom(0.2) results;
  Bin(500,0.004) against Pois(2) including the £720,000 buffer at
  \(F(6)=0.995466\); all five solutions including the granularity result
  (£86,311 → £61,031 = \(86{,}311.07/\sqrt2\)).
- L05: LOTUS, variance identity, covariance and variance-of-a-sum proofs
  line by line; the 60/40 portfolio (σ_AB = 36, Var 108.52, sd 10.4173, the
  ρ-table 12.2/10.4173/9.5520/5.8); the joint pmf table (Cov 0.14,
  ρ 0.3761, Var(X+Y) 1.0875 by two routes); the equicorrelated
  diversification table (400→120, \(20\sqrt{0.3}=10.9545\)); minimum-variance
  weight \(4/31\) with \(V=60.3871\); hedge ratio 0.64 with residual 144;
  all five solutions.
- L06: standard-error arithmetic (0.004386, N = 739,124), the two
  bias-vs-noise checkpoints, the birthday-with-364-days value 0.508275, the
  ES cross-check \(E[D\mid D\ge4]=4.184903\Rightarrow\pounds1{,}046{,}226\),
  \(\binom{48}{5}/\binom{52}{5}=0.658842\), \(\sqrt{1/12}=0.288675\), the
  rare-event sample sizes (22,809 and \(3.84\times10^{8}\)), and solution 5's
  4.5-vs-0.80 standard-error diagnosis.

**fc-statistical-inference (≈190 claims).**
- L01: the two derivations; the variance-inflation factor 15.7 (and
  \(n_{\text{eff}}=3.185\)); Chebyshev-vs-CLT gap (0.04 against
  \(5.73\times10^{-7}\)); the 36-dice example **including the exact
  convolution** \(P(\text{total}\ge137)=0.153357\) against 0.145948 plain and
  0.152754 continuity-corrected; the poll example against exact
  Bin(400,0.6) (0.022654); the hand-built sampling distributions for
  \(\{1,2,3,4\}\) and \(\{1,1,1,5\}\) including the \(\gamma/\sqrt n\)
  identity; the fund applied example (SE 0.580948, 2,025 months,
  \(1/\sqrt{2n}\), Sharpe 0.6158 = \(1.377/\sqrt5\)); the uniform-maximum
  counterexample; and all five solutions including exact
  Bin(500,0.02) \(P(X\ge15)=0.081357\).
- L02: MSE decomposition; the \(n-1\) proof and the nine-sample enumeration
  from \(\{1,2,3\}\); \(c_4\) at \(n=5,12,30\); the four-estimator comparison
  and its break-even \(|\mu|=3.8987\); the Uniform\((0,\theta)\) MSE table
  (\(1/15\), \(2/42\), \(1/35\)) and the \(n=10\) figures; median efficiency
  \(2/\pi\); the shrinkage example (\(c^*=0.654731\), 34.5% MSE cut) and its
  checkpoint (0.869565, 13.0%); all five solutions.
- L03: Bernoulli/Poisson/normal/exponential MLEs with second-order checks and
  Fisher information; the 12-month Poisson example (\(\hat\lambda=2\),
  SE 0.408248, \(P(X\ge5)=0.052653\)); the Cauchy numerical example —
  **including the claimed second local maximum at \(\theta=26.75\) with
  \(\ell=-38.9467\)**, which I located by fine grid search and confirmed,
  along with the log-likelihood gap 27.51; the applied normal fit
  (\(\Phi(-0.177778)=0.429449\), VaR −6.6018%, Sharpe 0.6158,
  \(\Phi(-3.178)=0.00074\)); all five solutions.
- L04: the pivot derivation and inversion; \(t\) quantiles and the
  15.4 / 8.8 / 4.3 / 1.2 per-cent width penalties; the ten-return example
  (\(s^2=3.24\), margin 1.28764) plus the 90%/99% checkpoint; the Wald
  failure and the **Wilson interval recomputed from scratch**
  \((0.013821,0.165039)\) and the exact **Clopper–Pearson**
  \((0.006114,0.169197)\); the 9/250 backtest intervals (Wald
  \((0.012908,0.059092)\), Wilson \((0.019053,0.066990)\)); sample-size
  planning (50 and 200 months, \(n=139\), the polling 1067.1); the
  Sharpe-ratio delta-method interval and the 187-month requirement; the
  ~83% future-mean figure (exactly \(2\Phi(1.96/\sqrt2)-1=0.8342\)); the
  χ² variance interval \((1.5329,10.7984)\); all five solutions including
  \(P(\ge3\text{ misses of }40)=0.323264\).
- L05: the rejection-region and power derivations; the **entire power table**
  (all nine rows, both terms); sample sizes 126 (two-sided) and 99
  (one-sided) with their verified achieved powers 0.80130 / 0.80028 and the
  \(n-1\) checks 0.79818; the Neyman–Pearson reduction; the **exact binomial
  VaR backtest** (\(P(X\ge c)\) for \(c=4\ldots8\); powers 0.17574 / 0.38403
  / 0.59603 / 0.93671; \(n=500\) region \(X\ge10\) size 0.03110 power
  0.80195; \(n=1000\) region \(X\ge16\) size 0.04787 power 0.97893); the
  duality proof; all five solutions.
- L06: uniformity proof; FWER table (0.0500→0.9941); Bonferroni bound and
  its realised 0.048830; the Holm and Benjamini–Hochberg worked tables (BH
  rejects 7, Holm/Bonferroni reject 2 — recomputed cutoff by cutoff); the
  PPV table (0.9412 / 0.6400 / 0.4375 / 0.2462) and the \(\alpha=0.010526\)
  solve; the momentum example (\(t=1.99758\), \(p=0.048043\), CI
  \((0.00542,1.23458)\), annualised Sharpe 0.6317); the Bonferroni critical
  values 3.023341 (m = 20) and 3.764824 (m = 300) with the implied
  \(SR^*=1.331066\); the minimum-Bayes-factor bounds \(-ep\ln p\) at
  \(p=0.05\) (0.40716 → \(P(H_0)\ge0.28935\)) and \(p=0.03\) (0.28595 →
  0.22237); all five solutions.

**Year-1 probability-and-statistics (≈140 claims, lessons 4–6 in full).**
- L04 (sampling, LLN, CLT): the mean/variance proofs and the equicorrelated
  variant (0.208, factor 4.56); the market-maker example (SE 0.90, total
  £3,000 ± £2,250, \(\Phi(-4/3)=0.09121\), Chebyshev bound 0.5625,
  \(n=7{,}611\) with the 0.00999 verification); Markov and Chebyshev proofs
  and the \(k=2,3,4\) comparison table; the WLLN proof; the MGF proof sketch
  and the Bernoulli special case; the hand-built \(\{2,4,4,10\}\) sampling
  distribution including its third moment and the \(1/\sqrt2\) skewness
  ratio; the polling sample sizes 5,556 (Chebyshev) and 1,068 (CLT); the
  Sharpe-horizon results (15.37 / 3.84 / 42.68 years); the **AR(1) variance
  ratios recomputed for \(\phi=0.1,0.2,-0.1\) at \(T=252\)**
  (1.2212 / 1.4975 / 0.8188, volatility factors 1.1051 / 1.2237 / 0.9049);
  the autocorrelation checkpoint (\(t\): 2.3238 → 1.7050); all six solutions.
- L05 (estimation and MLE): the MSE decomposition; the three-divisor
  efficiency table at \(n=5\) (0.5000 / 0.3600 / 0.3333 with
  \(c^*=n+1\)); the 2,400-loan example (\(\hat p=0.035\), SE 0.0037514,
  interval 276–424 bp, expected loss £9.45m and its £7.46m–£11.44m band);
  the zero-default segment (rule of three, exact \(1-0.05^{1/300}=0.009936\),
  Laplace \(1/302\)); method-of-moments vs MLE on Uniform\((0,\theta)\)
  including the logically-impossible-estimate example; the gamma moment
  match (\(k=2\), \(\vartheta=2.5\)); all four MLE derivations with their
  numeric instances (Poisson 32/8, exponential 40/8 with the 7/8 correction,
  normal 48/8 vs 48/7 and the 6.9% gap); invariance examples (odds 0.036269,
  \(0.965^{10}=0.700282\), \(0.25^3\)); the volatility-precision results
  (\(1/\sqrt{2n}\), \(n=193\), the ±19.6/8.7/4.4 per-cent benchmarks, the
  kurtosis inflation \(\sqrt{(\kappa-1)/2}=2\), annualisation 19.0%).
- L06 (correlation to regression): the OLS derivation, both normal equations,
  the Hessian test, TSS = ESS + RSS and \(R^2=r^2\); the checkpoint
  (\(S_{xx}=40\), \(\hat\beta_1=0.9\), \(r=0.839255\)); the **fund-beta
  central example verified end to end from the raw data**
  (\(\sum x=14\), \(\sum y=21\), \(\sum x^2=117\), \(\sum y^2=190.28\),
  \(\sum xy=146.2\); \(\hat\beta_1=1.199179\), \(\hat\beta_0=0.421150\),
  \(R^2=0.958162\), \(s=0.874352\), se 0.088595 / 0.303040, \(t=13.5356\)
  with \(p=8.52\times10^{-7}\), \(t=2.2482\) against 1 with \(p=0.054721\),
  intercept \(p=0.20204\), CIs \((0.994879,1.403478)\) and
  \((-0.277661,1.119961)\)); the prediction/residual checkpoint; the
  sampling-distribution derivation for \(\hat\beta_1\); the omitted-variable
  arithmetic (\(\delta=0.8\), bias 1.20); all six solutions including
  solution 1 (\(p=0.04850\)) and solution 6's \(S_{xx}\ge102.4725\).

**Structural.** `tools/check.py` clean over the whole platform; no duplicate
quiz ids among the 18 lesson pages in scope; the two places in
`module-fc-statistical-inference.qbank.js` and
`assessments-fc-statistical-inference-extra.js` where the phrase "95%
probability that \(\mu\) …" appears are both **distractors**, with the correct
frequentist wording as the keyed answer — the classic confidence-interval trap
is handled correctly wherever I found it.

---

## Not checked / out of scope

I did not reach the following, and nothing below should be read as having been
cleared:

1. **Year-1 lessons 01, 02 and 03 were not verified in detail.** I converted
   and structurally surveyed
   `lesson-01-random-variables-discrete.html`,
   `lesson-02-continuous-distributions-normal.html` and
   `lesson-03-joint-conditional-total-expectation.html`, and their code blocks
   are covered by the `run_code_examples.py` pass (all passed), but I did not
   recompute their worked examples, checkpoints, practice solutions or quiz
   answers. Lesson 03 in particular contains the **law of total expectation /
   total variance** material that the brief singles out, and it deserves a
   dedicated pass. Lesson 05's simulation lab and its practice solutions
   (filtered lines 164–345) were likewise not reached.
2. **The data-part files were only spot-checked.** For
   `module-fc-probability.qbank.js` (50 KB),
   `module-fc-statistical-inference.qbank.js` (59 KB),
   `module-y1-probability-and-statistics.qbank.js` (53 KB) and the three
   `assessments-*-extra.js` files (35–39 KB each) I ran targeted greps for the
   confidence-interval interpretation trap and for `P(H_0 | data)`-style
   inversions (clean), but I did **not** recompute the numeric answers in the
   bank questions, flashcards, or the extra timed assessments' mark schemes and
   solutions. That is several hundred unverified numbers.
   `module-*.lessons.js` registry entries (ids, `required`/`appliesTopics`
   gates, estMinutes) were not checked against the lesson files.
3. **`assessments-ps-probability.js`** (the problem-set ladder) was not in my
   file list and was not examined.
4. **Module hub pages** (`content/foundation-companion/probability.html`,
   `statistical-inference.html`, `content/year-1/probability-and-statistics.html`)
   were not in scope and were not read, so hub formula sheets and hub quizzes
   are unverified by this pass.
5. **Prose, pedagogy, British-English and banned-word compliance** were not
   audited; per the brief I reported only things that are wrong, broken,
   internally inconsistent or materially misleading.
6. **Curriculum-crosswalk claims** were not checked; my scope touched no
   Imperial-syllabus assertions that required
   `docs/EFDS_2024_COHORT_CROSSWALK.md`.
7. **Deliberate non-findings.** Three items I examined and decided *not* to
   report, recorded here so a later wave does not re-litigate them:
   (a) statistical-inference L06 solution 5 describes run A as "thirty times
   better sampled" than run B when the ratio is 25 — colloquial rounding of an
   order-of-magnitude comparison, not misleading;
   (b) statistical-inference L04 quiz 4 says \(n=49\) "would leave the
   half-width at 0.5041" where the exact value is 0.50399 — a last-digit slip
   that does not affect the argument;
   (c) Y1 L04's "a first-order autocorrelation of 0.3 or more means the naive
   standard error is at least 36% too small" uses the common idiom for
   "the true standard error is 36% larger" (\(\sqrt{1.3/0.7}=1.3628\)); the
   number is right and the phrasing is standard.
   Each is a style/rounding judgement, not a defect.