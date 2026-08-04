# Depth audit — every registered module
Produced 4 August 2026 as Phase 1 of the depth upgrade. Mechanical counts computed from disk (`tools/depth_inventory.py`); qualitative findings from six read-only audit agents who read every page, registry and problem set. No content was edited during this audit.

## Registry notes
- **Topics in Emerging Technologies** is not in the registry by documented design: it appears only on the 2027-entry course page with no code or public syllabus (see `docs/assumptions.md`). Recorded here; excluded from the upgrade until a public syllabus exists.
- **Statistical Inference** does not yet exist as its own foundation module; inference currently lives inside `fc-descriptive-statistics` and `y1-probability-and-statistics`. The expansion plan proposes a new Tier 1 module `fc-statistical-inference`.
- Content statuses at audit time: 3 modules `complete` (the reference modules), 49 `reviewed`. Under the upgrade's stricter ladder, every module will be re-judged against its tier standard before any status changes.

## Summary table
| Module | Tier | Status | Pages | Words | Quizzes (Qs) | Worked ex. | Solutions | Code | PS | Flash | Bank | Proposed lessons | Est. hours |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| fc-algebra | 1 | reviewed | 1 | 3,543 | 1 (5) | 4 | 6 | 0 | 1 | 8 | 6 | 8 | 34 |
| fc-derivative-applications | 1 | reviewed | 1 | 4,753 | 1 (5) | 4 | 6 | 0 | 1 | 8 | 5 | 8 | 34 |
| fc-descriptive-statistics | 1 | reviewed | 1 | 5,537 | 1 (5) | 4 | 6 | 0 | 3 | 9 | 6 | 7 | 28 |
| fc-differentiation | 1 | reviewed | 1 | 3,549 | 1 (5) | 4 | 6 | 0 | 3 | 9 | 6 | 8 | 28 |
| fc-exponents-logs | 1 | reviewed | 1 | 2,967 | 1 (5) | 4 | 7 | 0 | 1 | 8 | 6 | 7 | 30 |
| fc-functions-graphs | 1 | reviewed | 1 | 4,617 | 1 (5) | 4 | 6 | 0 | 1 | 8 | 5 | 8 | 34 |
| fc-integration | 1 | complete | 10 | 31,348 | 11 (54) | 36 | 49 | 11 | 5 | 13 | 8 | 4 | 14 |
| fc-limits-continuity | 1 | reviewed | 1 | 2,721 | 1 (5) | 4 | 6 | 0 | 1 | 8 | 5 | 7 | 30 |
| fc-linear-algebra | 1 | reviewed | 1 | 3,297 | 1 (5) | 4 | 6 | 0 | 3 | 9 | 6 | 8 | 33 |
| fc-multivariable | 1 | reviewed | 1 | 5,707 | 1 (5) | 4 | 6 | 0 | 1 | 8 | 5 | 8 | 30 |
| fc-optimisation | 1 | reviewed | 1 | 5,418 | 1 (5) | 4 | 6 | 0 | 3 | 7 | 5 | 9 | 32 |
| fc-probability | 1 | reviewed | 1 | 4,336 | 1 (5) | 4 | 6 | 0 | 3 | 10 | 6 | 9 | 40 |
| fc-python | 1 | reviewed | 1 | 6,516 | 1 (5) | 4 | 10 | 18 | 1 | 9 | 6 | 9 | 30 |
| fc-sequences-series | 1 | reviewed | 1 | 4,476 | 1 (5) | 4 | 6 | 0 | 1 | 10 | 5 | 8 | 32 |
| fc-trigonometry | 1 | reviewed | 1 | 2,514 | 1 (5) | 4 | 6 | 0 | 1 | 8 | 6 | 5 | 17 |
| fc-vectors-matrices | 1 | reviewed | 1 | 3,154 | 1 (5) | 4 | 6 | 0 | 1 | 8 | 5 | 7 | 27 |
| y1-data-structures-and-algorithms | 1 | reviewed | 1 | 4,127 | 1 (5) | 3 | 6 | 3 | 1 | 8 | 5 | 8 | 34 |
| y1-introduction-to-data-science | 1 | reviewed | 1 | 3,773 | 1 (5) | 2 | 6 | 3 | 1 | 8 | 5 | 8 | 28 |
| y1-macroeconomics-1 | 1 | reviewed | 1 | 3,930 | 1 (5) | 3 | 6 | 0 | 1 | 9 | 5 | 8 | 34 |
| y1-mathematical-foundations | 1 | reviewed | 1 | 3,237 | 1 (5) | 3 | 6 | 2 | 1 | 10 | 5 | 9 | 36 |
| y1-microeconomics-1 | 1 | reviewed | 1 | 3,944 | 1 (5) | 3 | 4 | 0 | 1 | 8 | 5 | 7 | 32 |
| y1-probability-and-statistics | 1 | reviewed | 1 | 3,321 | 1 (5) | 3 | 6 | 1 | 1 | 9 | 5 | 8 | 36 |
| y2-corporate-finance-and-capital-markets | 1 | complete | 9 | 37,361 | 10 (52) | 32 | 44 | 9 | 3 | 14 | 7 | 3 | 12 |
| y2-databases-and-cloud-computing | 1 | reviewed | 1 | 4,195 | 1 (5) | 3 | 6 | 2 | 1 | 10 | 5 | 7 | 20 |
| y2-econometrics-1 | 1 | complete | 9 | 36,259 | 10 (52) | 32 | 44 | 9 | 3 | 14 | 7 | 3 | 12 |
| y2-econometrics-2 | 1 | reviewed | 1 | 4,673 | 1 (5) | 3 | 6 | 3 | 1 | 10 | 6 | 9 | 28 |
| y2-machine-learning | 1 | reviewed | 1 | 4,071 | 1 (5) | 3 | 6 | 0 | 1 | 10 | 5 | 10 | 30 |
| y2-macroeconomics-2 | 1 | reviewed | 1 | 3,984 | 1 (5) | 3 | 5 | 0 | 1 | 8 | 5 | 8 | 24 |
| y2-microeconomics-2 | 1 | reviewed | 1 | 4,479 | 1 (5) | 3 | 5 | 0 | 1 | 8 | 5 | 10 | 26 |
| y2-operations-research | 1 | reviewed | 1 | 4,097 | 1 (5) | 3 | 6 | 1 | 1 | 11 | 6 | 8 | 24 |
| y3-advanced-machine-learning | 1 | reviewed | 1 | 5,937 | 1 (5) | 3 | 6 | 5 | 1 | 9 | 6 | 9 | 34 |
| y3-advanced-macroeconomics | 1 | reviewed | 1 | 4,073 | 1 (5) | 3 | 6 | 0 | 1 | 8 | 5 | 9 | 36 |
| y3-big-data-for-economic-growth-and-development | 1 | reviewed | 1 | 3,862 | 1 (5) | 3 | 6 | 0 | 1 | 9 | 5 | 8 | 55 |
| y3-derivatives-and-structured-products | 1 | reviewed | 1 | 4,265 | 1 (5) | 3 | 6 | 0 | 1 | 9 | 5 | 8 | 55 |
| y3-economics-and-finance-of-climate-change | 1 | reviewed | 1 | 3,948 | 1 (5) | 3 | 6 | 0 | 1 | 8 | 5 | 8 | 30 |
| y3-financial-engineering-and-stochastic-calculus | 1 | reviewed | 1 | 4,910 | 1 (5) | 3 | 6 | 0 | 1 | 9 | 5 | 10 | 40 |
| y3-health-economics | 1 | reviewed | 1 | 4,842 | 1 (5) | 3 | 6 | 0 | 1 | 8 | 6 | 8 | 32 |
| y3-industrial-organisation | 1 | reviewed | 1 | 5,100 | 1 (5) | 3 | 6 | 1 | 1 | 8 | 6 | 8 | 32 |
| y3-investment-and-portfolio-management | 1 | reviewed | 1 | 4,328 | 1 (5) | 3 | 6 | 0 | 1 | 9 | 5 | 10 | 38 |
| fc-inequalities | 2 | reviewed | 1 | 3,235 | 1 (5) | 4 | 6 | 0 | 1 | 8 | 6 | 5 | 16 |
| y1-accounting | 2 | reviewed | 1 | 3,796 | 1 (5) | 3 | 6 | 0 | 1 | 9 | 6 | 6 | 18 |
| y1-big-issues-in-economics-and-finance | 2 | reviewed | 1 | 3,939 | 1 (5) | 3 | 6 | 0 | 1 | 9 | 6 | 6 | 16 |
| y3-behavioural-and-experimental-insights | 2 | reviewed | 1 | 4,662 | 1 (5) | 3 | 6 | 0 | 1 | 9 | 6 | 6 | 28 |
| y3-development-economics | 2 | reviewed | 1 | 3,820 | 1 (5) | 3 | 6 | 0 | 1 | 9 | 5 | 6 | 30 |
| y3-final-project-questions-and-methods | 2 | reviewed | 1 | 4,611 | 1 (5) | 3 | 5 | 0 | 1 | 8 | 5 | 6 | 30 |
| y3-mergers-acquisitions-and-private-equity | 2 | reviewed | 1 | 4,615 | 1 (5) | 3 | 6 | 0 | 1 | 9 | 5 | 6 | 18 |
| y3-text-mining-in-economics-and-finance | 2 | reviewed | 1 | 4,525 | 1 (5) | 3 | 6 | 3 | 1 | 8 | 5 | 8 | 28 |
| y1-essential-skills-1 | 3 | reviewed | 1 | 3,665 | 1 (5) | 1 | 6 | 0 | 0 | 8 | 5 | 5 | 8 |
| y2-essential-skills-2 | 3 | reviewed | 1 | 3,384 | 1 (5) | 0 | 3 | 0 | 0 | 9 | 5 | 5 | 8 |
| y3-essential-skills-3 | 3 | reviewed | 1 | 4,367 | 1 (5) | 2 | 6 | 0 | 0 | 10 | 5 | 5 | 20 |
| y3-final-project-report | 3 | reviewed | 1 | 4,323 | 1 (5) | 3 | 6 | 1 | 0 | 8 | 5 | 5 | 18 |
| y3-i-explore | 3 | reviewed | 1 | 4,164 | 1 (5) | 3 | 6 | 0 | 0 | 8 | 5 | 4 | 12 |


# Tier 1 — deep quant reference standard

## fc-algebra — Algebra essentials
**Page:** `content/foundation-companion/algebra.html` · **status** reviewed · **tier** 1 (Tier 1 confirmed — the page itself argues every quantitative module leaks marks here; it is the substrate module.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 3,543 words, 1 quizzes with 5 questions, 4 worked-example headings, 6 collapsible solutions, 0 code blocks (0 runners), 1 problem set(s) (ps-algebra-1), 8 flashcards, 6 bank questions, 2 external resource links.

**Strengths.**
- Full 22-section lesson discipline already in place on the single page: recognition rule, universal method, diagnosis section naming algebra-slip/sign-error, and the 'one-number test' self-audit habit taught explicitly and reused in every solution.
- Applied example is genuinely good economics: tax incidence computed to the 2:3 buyer/seller split with the slope explanation, plus portfolio-weight and regression-inversion bridges each verified numerically.
- ps-algebra-1 (25 marks, 6 multi-part questions) follows the §8b schema exactly with an M/A mark scheme, complete step-named solutions and six specific commonErrors.
- All six practice solutions show every algebraic step and end with a substitution check; no arithmetic errors found on spot-recomputation (e.g. discriminant 57 in PS Q3b, surd check 9.2915 in Solution 6).

**Missing prerequisite explanations.**
- Arithmetic with negative numbers and fractions is declared the entry-point prerequisite but taught nowhere on the platform — a short refresher section or lesson zero (fraction arithmetic, order of operations, integer powers) is needed since this is the first page of the whole sequence.

**Missing theory.**
- Completing the square is entirely absent (yet vertex form and -b/2a are used downstream in functions-graphs).
- Polynomial division and the factor/remainder theorems — nothing between quadratics and the partial fractions the integration module later assumes.
- Radical (surd) equations with spurious-solution checking: the def box warns that squaring creates spurious solutions but no section or example ever works one.
- Binomial expansion of (a+b)^n for small n.
- Three-equation linear systems (elimination beyond 2x2).

**Missing derivations / proofs.**
- The quadratic formula is stated, never derived — completing the square would supply the proof and the missing technique in one stroke.
- Discriminant classification (two/one/none) asserted without the geometric or algebraic argument.
- Zero-product principle asserted; a two-line justification is appropriate at Tier 1.

**Missing worked examples.**
- Completing the square (both to solve and to reach vertex form)
- A radical equation producing a spurious root that the check rejects
- Polynomial division / factor-theorem factorisation of a cubic
- A 3x3 simultaneous system
- Expanding the squared bracket of a sum-of-squares expression as OLS preparation (named in the bridge, never worked)

**Missing applications.**
- The OLS-derivation-as-expansion claim in the EFDS bridge is never demonstrated even in miniature (one-observation least squares would do).
- Break-even / cost-revenue word problems.
- No coding whatsoever: a sympy solve/expand/factor lesson with numeric verification of hand algebra is clearly warranted for a Tier 1 module feeding a data-science degree.

**Missing coding.**
- sympy expand/factor/solve as an audit tool for hand algebra
- numpy.roots and numeric substitution checks
- A small coding assignment: equilibrium solver for linear demand/supply with tax parameter

**Question gaps vs tier quota.** Current: 5 quiz + 6 bank + 1 problem set (6 multi-part, 25 marks) ≈ 17 assessed questions, 8 flashcards, 0 timed sets, 0 module test. Tier 1 quota needs ≥25 retrieval + ≥15 conceptual + ≥15 calculation + ≥8 interpretation + ≥5 proof + ≥5 coding + ≥3 applied case + ≥2 interview ≈ 73+ bank questions, plus 2 timed problem sets and 1 cumulative module test. Shortfall ≈ 56+ questions, both timed sets, and the module test.

**Solutions.** No weak solutions found — existing page and problem-set solutions are complete and verified. The gap is volume, not quality.

**Proposed final lesson structure.**
1. **Numbers, fractions and the legal moves** — Arithmetic refresher (negatives, fractions, powers) plus the balance-scale model and legal-move axioms — the missing lesson zero.
2. **Rearranging and linear equations** — Absorbs the existing rearranging content: clearing fractions, targets in two places, condition-stating, the one-number test.
3. **Expanding, factorising and identities** — Binomial squares, difference of squares, factorising quadratics, binomial expansion for small n; the (x+y)^2 trap clinic.
4. **Quadratics in full: completing the square and the formula** — Completing the square, derivation of the quadratic formula, discriminant proof, vertex form.
5. **Simultaneous equations** — Substitution and elimination for 2x2, linear-quadratic intersections (absorbs the parabola example), 3x3 elimination.
6. **Algebraic fractions, surds and radical equations** — Factor-then-cancel, restrictions, conjugates, and radical equations with spurious-root checking.
7. **Polynomials: division, factor and remainder theorems** — New material bridging to partial fractions and cubic roots used later in calculus.
8. **Applied algebra and algebra in Python** — Absorbs the EFDS bridge (equilibrium with tax, portfolio weights, regression inversion, mini-OLS expansion) plus sympy/numpy verification coding tasks.

**Notes.** Module hub already exists in near-lesson form at /Users/arvindthandi/efds-study-platform/content/foundation-companion/algebra.html; registry part /Users/arvindthandi/efds-study-platform/data/parts/module-fc-algebra.js has a single lesson entry to be replaced by the 8-lesson roster. Page lacks the §4 data-readiness-lesson div (only the module-level one). Flashcards at 8 need topping up to ≥10 with formula cards for completing the square and the factor theorem.

## fc-derivative-applications — Applications of derivatives
**Page:** `content/foundation-companion/derivative-applications.html` · **status** reviewed · **tier** 1 (Tier 1 confirmed — the page correctly calls itself the most economically loaded of the calculus arc.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 4,753 words, 1 quizzes with 5 questions, 4 worked-example headings, 6 collapsible solutions, 0 code blocks (0 runners), 1 problem set(s) (ps-derivative-applications-1), 8 flashcards, 5 bank questions, 1 external resource links.

**Strengths.**
- The x²e⁻ˣ curve-sketch is a complete eight-step workflow with correctly computed inflections at 2±√2 and the explicit link to gamma-density/impulse-response shapes.
- Newton–Raphson treated honestly: run to six decimals with the accuracy trajectory narrated (quadratic convergence shown, not asserted), plus a real failure-modes step and the Babylonian square-root connection in Solution 5.
- Profit maximisation closes the loop between calculus and economics: MR=MC verified numerically at Q*=16, endpoint values computed, and the FOC identified as the same statement as π'=0.
- Solution 4(c)'s concavity-direction error analysis (ln overshoots, x¹⁰ undershoots) explicitly prefigures duration-vs-convexity — the strongest single solution in the nine modules.

**Missing prerequisite explanations.**
- None identified.

**Missing theory.**
- The Extreme Value Theorem is used implicitly ('compare all candidates') but never stated — it belongs here or in limits, and currently exists nowhere.
- L'Hôpital's rule absent from the entire foundation arc; this page (or limits) is its natural home.
- Convexity/concavity as formal definitions (chord-above-graph) rather than only f'' signs — needed for the Jensen-type arguments in probability later.
- The quadratic (second-order Taylor) approximation appears only as an error term in a quiz explanation; one section making L(x) + ½f''(a)(x−a)² explicit would formalise the convexity-correction story.
- Elasticity–MR relationship (MR = P(1 + 1/ε)) — the natural capstone connecting this page to the differentiation page's elasticity work; absent.

**Missing derivations / proofs.**
- MVT unproven, though the page itself says Rolle is 'the MVT after tilting the picture' — the standard auxiliary-function proof is one paragraph and would supply proof-quota questions.
- Second-derivative test not justified (one-line argument from the sign of f' near c).
- Newton–Raphson quadratic convergence asserted ('roughly doubles the digits') without even a heuristic error argument.

**Missing worked examples.**
- A closed-interval optimisation where the boundary beats the interior critical point (the trap warns about this; no example shows it)
- An applied minimisation (e.g. average-cost or EOQ-style inventory problem)
- A Newton–Raphson failure case actually run (divergence or cycling from a bad start)
- A second-order/quadratic approximation computed and compared against the linear one

**Missing applications.**
- No coding: the NR yield solver is computed by hand in the bridge and described as a project — a pyrunner NR loop with tolerance stopping is the obvious missing lesson.
- MLE-as-optimisation is prose; a one-parameter worked maximisation (e.g. exponential-distribution lambda-hat) would make the score/information bridge real.

**Missing coding.**
- Newton–Raphson loop with tolerance and iteration cap; bond-yield solver
- scipy.optimize comparison (minimise a profit-negative)
- Coding assignment: sketch-verifier that plots f, f', f'' and marks critical/inflection points

**Question gaps vs tier quota.** Current: 5 quiz + 5 bank + 1 problem set (ps-derivative-applications-1, intermediate, 30 marks) ≈ 16 assessed questions, 8 flashcards, 0 timed sets, 0 module test. Tier 1 quota ≈ 73+ questions, 2 timed sets, 1 cumulative test; also needs the foundation and exam rungs of a problem-set ladder — only the intermediate rung exists.

**Solutions.** All present solutions complete and verified (including the exact 721/228 arithmetic in Solution 5). No weaknesses found; gap is volume.

**Proposed final lesson structure.**
1. **Monotonicity and classifying critical points** — Sign tables, first/second-derivative tests with justification, x³ and x⁴ degenerate cases — absorbs the simple example.
2. **Curvature, inflection and curve sketching** — Formal convexity, the full workflow on x²e⁻ˣ and a rational function, shape-reading of densities.
3. **Optimisation: global extrema and word problems** — EVT stated, closed-interval boundary-winner example, applied minimisation, the conditions-ignored clinic.
4. **Rolle's Theorem and the Mean Value Theorem** — Proof of Rolle→MVT, worked applications, consequences (f'≡0 ⟹ constant); supplies proof questions.
5. **Linear and quadratic approximation** — Linearisation, concavity-direction error analysis, the ½f''(Δx)² correction, duration-and-convexity framing.
6. **Newton–Raphson** — Derivation from linearisation, quadratic-convergence heuristic, worked failure case, bracket-first discipline.
7. **Coding: root-finding and optimisation in Python** — NR loop, yield solver, scipy comparison, MLE mini-example maximised numerically.
8. **Applied: profit maximisation and yield solving** — Absorbs the monopolist example and bridge; MR-elasticity relation; comparative-statics taste.

**Notes.** Hub: /Users/arvindthandi/efds-study-platform/content/foundation-companion/derivative-applications.html; registry /Users/arvindthandi/efds-study-platform/data/parts/module-fc-derivative-applications.js; problem set in /Users/arvindthandi/efds-study-platform/data/parts/assessments-ps-singles-c.js. Minor markup note: this page's main content is not wrapped in the <div class="prose"> container the sibling pages use — worth normalising during the rebuild.

## fc-descriptive-statistics — Descriptive statistics
**Page:** `content/foundation-companion/descriptive-statistics.html` · **status** reviewed · **tier** 1 (Tier 1 confirmed — feeds econometrics and every data module; the honest-summaries material justifies the deep treatment on its own.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 5,537 words, 1 quizzes with 5 questions, 4 worked-example headings, 6 collapsible solutions, 0 code blocks (1 runners), 3 problem set(s) (ps-statistics-1, ps-statistics-2, ps-statistics-3), 9 flashcards, 6 bank questions, 6 external resource links.

**Strengths.**
- ‘How summaries mislead’ is the most distinctive section in the whole foundation companion: five named failure modes each with verified numbers — salary mean 46.7 vs median 31, r = 0 on y = x² with the cross-products computed, a full Simpson's-paradox trade table (90%/40% vs 86.7%/30% flipping to 52.5% vs 72.5%), +50/−50 volatility drag, and the 50.6%-of-sum-of-squares crash month.
- The twelve-month two-fund applied example is a genuine mini-dataset worked through every statistic, with the flight-to-quality month spotted in sort-and-stare and later quantified as r ≈ −0.81, plus the 6.6% vs 6.40% compounding honesty check — and it ships with a pyrunner that reproduces every number.
- Convention honesty is rare and present: the median-halves quartile rule is defined, used consistently, and explicitly contrasted with NumPy's interpolating default (IQR 15 vs 13 on the same marks).
- Zero-sum deviation check taught as a compulsory audit step in every variance computation.
- The trap box is drawn from real submissions (n vs n−1 AND variance-reported-as-sd) and the diagnosis names the ddof=0 software disagreement — practical detection advice.

**Missing prerequisite explanations.**
- Σ notation manipulation (splitting sums, pulling constants) is assumed throughout; no pointer to sequences-series.
- The bridge annualises volatility by √12 with no explanation of why sd scales with the square root of time (needs the independent-sums variance rule from probability — which that page also lacks).
- ‘Histogram’ and ‘boxplot’ are invoked in the recognition rule but the page contains no plot, no plot-reading instruction, and no visualisation vocabulary at all.

**Missing theory.**
- Frequency tables, histograms and grouped data — the page summarises raw lists only; no binning, no grouped mean/median, no histogram-shape reading despite ‘the data's shape chooses the summary’ being the recognition rule.
- Percentiles/quantiles in general (only quartiles); z-scores and standardisation — absent, yet essential for outlier talk and the normal-distribution bridge.
- Weighted mean (portfolio-relevant) and geometric mean as a defined object (it is computed in Solution 6 but never formally defined alongside the arithmetic mean).
- Chebyshev / empirical (68-95-99.7) rules — nothing connects sd to ‘how much data lies within k sd’.
- Kurtosis is defined in one line and computed only by software; no worked account of what ‘heavier tails’ means numerically.
- Time-series-specific conventions: annualisation of mean and sd, simple vs log returns — used in the bridge, never taught.

**Missing derivations / proofs.**
- Bessel's correction: the n−1 divisor gets a one-sentence story (‘deviations systematically a little too small’); a small worked demonstration (all size-2 samples from {1,2,3}, comparing E[s²] under both divisors) is feasible and would convert assertion into understanding.
- The computational shortcut s² = (Σxᵢ² − nx̄²)/(n−1) — absent, though it is the standard exam-hall formula.
- Proof that deviations sum to zero (used as an audit everywhere; the two-line derivation Σ(xᵢ−x̄) = Σxᵢ − nx̄ = 0 never shown).
- Why r ∈ [−1,1] (at least the perfect-line boundary cases verified; Cauchy–Schwarz can be name-checked).
- Effect-of-linear-transformation rules are stated in the definition box and used in Solution 5 — derive at least the mean and sd rules from the definitions.

**Missing worked examples.**
- A grouped-frequency-table example (compute mean/median from binned data — the form real published data arrives in).
- A z-score example (‘which was more unusual: the equity fund's −5.6% month or the bond fund's −0.5%?’ — the page's own data begs this question).
- A weighted-mean portfolio example (bridges to fc-vectors-matrices' dot product).
- A histogram/boxplot reading exercise (even ASCII/table-based given no plotting infrastructure).
- An annualisation example done both ways (mean ×12 vs compounding; sd ×√12) with the caveats.
- A kurtosis-by-hand miniature (contrast two 5-point datasets with equal sd, different tails).

**Missing applications.**
- A real factsheet dissection (take a plausible fund factsheet's five numbers and identify how each was computed and which failure modes to probe) — the Why-this-matters bullet promises exactly this skill.
- OLS slope β̂ = s_xy/s_x² computed once on the difficult example's data (one extra division, explicitly promised by the bridge, never done).
- Simpson's paradox in a time-series/regime setting is claimed for backtests in the project connection — a small worked version would complete it.

**Missing coding.**
- One good pyrunner exists (the describe() function). Warranted additions: a NumPy/statistics-module comparison runner making the ddof trap concrete; a pandas taster (describe(), corr()) since the page claims EDA is ‘the first hour with any new dataset’; a simulation of Bessel's correction (mean of s² over many samples with n vs n−1).
- ≥5 coding bank questions (predict describe()/ddof outputs).

**Question gaps vs tier quota.** Current: 5 quiz + 6 bank + 6 practice = 17 questions, 3 problem sets (20/30/40, untimed), 9 flashcards, 1 pyrunner. Tier 1 shortfalls: retrieval ~15 short, conceptual ~9 short, calculation ~7 short, interpretation ~3 short (strong existing interpretation questions), proof 5 short (0), coding ~4 short (1 exists), applied case ~1 short, interview 1 short. No timed set, no cumulative module test; 1 trap box vs ≥2 per lesson.

**Solutions.** Existing solutions include their own audits (units checks, range checks) — model quality. New z-score/grouped-data/annualisation questions need solutions to the same standard; verify the Σ(eᵢ−ē)² = 74.69 chain with python3 when porting the applied example into a lesson.

**Proposed final lesson structure.**
1. **First look at data: sorting, tables and shape vocabulary** — Sort-and-stare, frequency tables, histograms and boxplots (reading and vocabulary), data types; absorbs the café example.
2. **Location: means, medians and which middle to trust** — Mean/median/mode, weighted and geometric means defined, grouped-data location, mean-follows-the-tail; absorbs failure mode 1.
3. **Spread: variance, standard deviation and robust alternatives** — Deviation-table method, Bessel demonstration, shortcut formula, quartiles/IQR/fences with convention honesty, z-scores; absorbs the exam-marks example.
4. **Shape: skewness, kurtosis and outliers** — Moment coefficients, mean-median gap diagnostic, tail weight numerically, outlier investigation discipline; the crash-month case study.
5. **Covariance and correlation** — Deviation products, r derived and bounded, linear-transformation rules proved, r = 0 vs dependence, β̂ = s_xy/s_x² computed; absorbs the risk-pays example.
6. **How summaries mislead** — The five failure modes as a full lesson with new practice (Simpson, Anscombe-style, drag, outlier manufacture), factsheet dissection exercise.
7. **Descriptive statistics in Python** — statistics module vs NumPy ddof, pandas describe()/corr(), Bessel simulation, annualisation both ways; coding ladder and debugging task.

**Notes.** The applied two-fund dataset should become the module's running dataset across all seven lessons — it is already good enough. Cross-link lesson 3's z-scores forward to the normal distribution once fc-probability lesson 7 exists.

## fc-differentiation — Differentiation
**Page:** `content/foundation-companion/differentiation.html` · **status** reviewed · **tier** 1 (Tier 1 confirmed — the highest-leverage module of the nine given its six plan-topic coverage and existing assessment base.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 3,549 words, 1 quizzes with 5 questions, 4 worked-example headings, 6 collapsible solutions, 0 code blocks (0 runners), 3 problem set(s) (ps-differentiation-1, ps-differentiation-2, ps-differentiation-3), 9 flashcards, 6 bank questions, 1 external resource links.

**Strengths.**
- The error-clinic organisation is the page's genuine innovation: five classic slips each with cause, signature, mistake-pattern id and a detection method (the ten-second difference quotient), reinforced by quiz distractors engineered per slip.
- Worked example 3 covers chain, implicit and logarithmic in one ladder with on-curve point verification (2,4) on the folium and the honest 'why the standard rules fail' preamble to x^x.
- Already owns the only complete problem-set ladder in the nine: ps-differentiation-1/2/3 at 20/30/40 marks, foundation/intermediate/exam, with correct gates (chain-rule 2, implicit 2–3).
- The bridge computes real numbers: five-year zero at y=0.03 with P'≈−418.74 and the 4.2p-per-bp reading — duration taught as a derivative, not a formula.

**Missing prerequisite explanations.**
- None identified.

**Missing theory.**
- Tangent and normal line equations — standard exam fare, completely absent.
- Higher-order derivatives get one definitional line; no section, no notation practice, no f'' usage (deferred entirely to applications, leaving this module unable to ask about acceleration/convexity).
- Differentiability vs continuity: the |x| corner is mentioned in the def box but never worked as an example with one-sided difference quotients.
- Derivative of an inverse function (dy/dx = 1/(dx/dy)) — absent, though inverses were a major theme of functions-graphs.
- d/dx a^x derived only in passing inside the error clinic; deserves its own treatment.

**Missing derivations / proofs.**
- Power rule never proven (first-principles pattern for n = 2, 3 plus statement of the general case would do).
- Product rule not derived (the add-and-subtract proof is two lines beyond first principles already taught).
- Chain rule not even heuristically justified (rate-times-rate argument absent).
- sin' = cos never assembled from the sinx/x limit despite both pages pointing at each other.

**Missing worked examples.**
- Tangent and normal line at a point
- Second and third derivatives of a named function
- |x| non-differentiability via left/right difference quotients
- A mixed 'gauntlet' example (e.g. quotient containing a composite containing a product) forcing rule-selection at every layer
- Derivative of an inverse function used numerically

**Missing applications.**
- Gradient-checking in code: the page says ML frameworks verify gradients with difference quotients — a pyrunner doing exactly that (analytic vs numeric gradient of a two-parameter loss) is the missing coding lesson.
- A worked score-function example (differentiate a one-parameter log-likelihood) to make the MLE bridge concrete.

**Missing coding.**
- Numerical differentiation (central differences) and step-size behaviour
- Gradient checker: analytic vs numeric on a small loss function
- Coding assignment: duration/convexity calculator using analytic derivatives verified numerically

**Question gaps vs tier quota.** Current: 5 quiz + 6 bank + 3 problem sets (~17 multi-part questions, 90 marks total) ≈ 28 assessed questions, 9 flashcards — the healthiest of the nine, but still: 0 timed exams, 0 cumulative module test, 0 proof questions, 0 coding questions vs the Tier 1 quota of ≈ 73+ questions including ≥5 proof and ≥5 coding, 2 timed sets and a module test. The existing PS ladder can be credited as the graded sets; timed variants and the test are wholly missing.

**Solutions.** All solutions complete with numerical audits; no weaknesses found.

**Proposed final lesson structure.**
1. **The derivative from first principles** — Difference quotients, secant-to-tangent, |x| corner worked, power-rule proof for small n — absorbs worked example 1.
2. **The rule set I: power, sums, exponentials and logs** — Base facts with derivations (a^x via e^(x ln a)), rewrite-first discipline — absorbs Solution 2.
3. **The rule set II: product and quotient** — Derived rules, order discipline, error clinic slips 1 and 3 — absorbs worked example 2.
4. **The chain rule** — Layer counting, heuristic justification, backprop preview, slip 2 — absorbs worked example 3(a).
5. **Tangents, normals and higher derivatives** — New: line equations at a point, f'' notation and meaning, trig derivatives assembled from sinx/x.
6. **Implicit differentiation** — y as y(x), collection strategy, slip 4 — absorbs worked example 3(b) and the folium solution.
7. **Logarithmic differentiation and inverse functions** — x^x, multi-factor quotients, derivative of an inverse — absorbs 3(c) and Solution 6.
8. **Coding: numerical derivatives and gradient checking** — Central differences, gradient checker, duration calculator assignment.

**Notes.** Hub: /Users/arvindthandi/efds-study-platform/content/foundation-companion/differentiation.html; registry /Users/arvindthandi/efds-study-platform/data/parts/module-fc-differentiation.js; problem sets in /Users/arvindthandi/efds-study-platform/data/parts/assessments-ps-differentiation.js. The upgrade should convert ps-differentiation-3 into (or pair it with) a timed exam-mode assessment, which the schema supports via mode:'exam'.

## fc-exponents-logs — Exponents and logarithms
**Page:** `content/foundation-companion/exponents-logs.html` · **status** reviewed · **tier** 1 (Tier 1 confirmed — the page's own claim that this is 'the single most used piece of algebra in finance' is right; at 2,967 words it is currently the thinnest Tier 1 page in this batch.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 2,967 words, 1 quizzes with 5 questions, 4 worked-example headings, 7 collapsible solutions, 0 code blocks (0 runners), 1 problem set(s) (ps-exponents-logs-1), 8 flashcards, 6 bank questions, 1 external resource links.

**Strengths.**
- Worked example 4 (log returns) is the best applied example in the nine: +10%/−10% asymmetry, exact additivity demonstrated numerically and then proven via the product law.
- e introduced honestly as the limit of compounding slices with a numeric table (2.7169 at n=1000), not as a decree.
- Solution 5's parenthetical about discrete-vs-continuous doubling time (28.01 vs end of year 29) shows real convention care; the quiz's compounding-convention distractor (35.00 vs 34.66) does the same.
- Hidden-quadratic example (4^x − 5·2^x + 4 = 0) with the y>0 admissibility check is exactly the right difficulty step.

**Missing prerequisite explanations.**
- None identified.

**Missing theory.**
- Graphs of exponential and log functions — shapes, asymptotes, and the reflection-in-y=x relationship are never drawn or discussed despite the functions module setting up the machinery.
- What a^x means for irrational x (even one honest paragraph).
- Base conventions across software (ln vs log vs log10 in Python/numpy/Excel) — a units-scaling trap in practice.
- Semi-log vs log-log distinction as a systematic table (level-log, log-level, log-log interpretations), currently only half-present.
- Effective annual rate and compounding-frequency conversion.

**Missing derivations / proofs.**
- Index laws asserted with no proof even for positive-integer exponents (a two-line counting argument).
- Log rules never derived from the index laws, although the page explicitly claims 'learn the index laws once and the log rules come free' — the derivation would make the claim good.
- Change of base formula stated without derivation.

**Missing worked examples.**
- Equation with logs on both sides needing collection (e.g. log(x+6) − log x = 1)
- Exponential decay: depreciation or half-life
- Effective-rate conversion between compounding frequencies
- Reading a semi-log chart (given a straight line on log paper, recover the growth rate)
- A miniature log-likelihood: product of two densities turned into a sum and maximised

**Missing applications.**
- Volatility scaling by √t is name-checked in the bridge but never computed.
- Log-likelihood is asserted to be 'the only reason maximum likelihood is computable' with no worked instance.
- No coding: computing log returns on a small price series and cumulating them is the canonical first quant-Python exercise and is absent.

**Missing coding.**
- numpy log-return computation and cumulation on a toy price series
- Semi-log plotting of a growth series (straight-line check)
- Coding assignment: doubling-time and rule-of-72 error table across rates

**Question gaps vs tier quota.** Current: 5 quiz + 6 bank + 1 problem set (ps-exponents-logs-1, 25 marks) ≈ 17 assessed questions, 8 flashcards, 0 timed sets, 0 module test. Tier 1 quota ≈ 73+ questions, 2 timed sets, 1 cumulative test. Shortfall ≈ 56+ questions plus all timed assessment.

**Solutions.** Solutions present are complete and verified; Solution 7 stops short of a numeric check of 10^0.3 against the claimed 1.99526 direction of use — minor.

**Proposed final lesson structure.**
1. **Index laws and rational exponents** — Laws with counting-argument proofs, negative and fractional exponents, consolidation drills.
2. **Exponential functions, growth and decay, and e** — Graphs and asymptotes, growth/decay modelling, e as the compounding limit (absorbs the table).
3. **Logarithms: definition and derived rules** — Log as solved exponent, rules derived from index laws, change of base derived, software base conventions.
4. **Solving exponential and log equations** — Common base, hidden quadratics, logs both sides, domain rejection — absorbs worked examples 2 and 3.
5. **Log scales, log-linear models and elasticities** — Semi-log vs log-log interpretation table, straight-line growth reading, elasticity preview made rigorous.
6. **Compounding conventions and log returns** — Finance deep-dive: effective rates, continuous compounding, log-return additivity and √t volatility scaling computed.
7. **Coding: returns and growth curves in Python** — numpy log returns, cumulation, semi-log plots, mini log-likelihood maximised numerically.

**Notes.** Hub: /Users/arvindthandi/efds-study-platform/content/foundation-companion/exponents-logs.html; registry /Users/arvindthandi/efds-study-platform/data/parts/module-fc-exponents-logs.js. Only 1 external link; verified-resources section on the hub needs building out.

## fc-functions-graphs — Functions and graphs
**Page:** `content/foundation-companion/functions-graphs.html` · **status** reviewed · **tier** 1 (Tier 1 confirmed — every calculus and ML module operates on this vocabulary.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 4,617 words, 1 quizzes with 5 questions, 4 worked-example headings, 6 collapsible solutions, 0 code blocks (0 runners), 1 problem set(s) (ps-functions-graphs-1), 8 flashcards, 5 bank questions, 3 external resource links.

**Strengths.**
- Transformation doctrine ('inside = horizontal and reversed; outside = vertical and as written') is stated, exercised and audited across three worked examples, with the vertex-anchor test taught as the self-check.
- Solution 3 (inverse of a Möbius-type rational function) is honest textbook work: target in two places, excluded value identified as the horizontal asymptote, double round-trip check.
- The applied example composes inverse demand into a revenue quadratic and closes with a symmetry audit — a genuinely well-built economics derivation.
- Payoff-diagram solution (long call, break-even £54) correctly builds the piecewise/max form and reads off the bounded-loss property; shift-versus-movement-along-the-curve is called out as the classic first-year economics error.

**Missing prerequisite explanations.**
- None identified.

**Missing theory.**
- Rational functions and a systematic asymptote taxonomy (vertical/horizontal/oblique) — the reciprocal family is named in the recognition rule but never taught.
- Even/odd functions and symmetry.
- Domain of a composition (currently only domains of single formulas).
- Formal monotonicity and the horizontal-line test (one-to-one is defined but never connected to graphs).
- The absolute-value function as a family, and piecewise functions as first-class objects (they only appear inside the option example).

**Missing derivations / proofs.**
- Why inside-the-bracket changes reverse direction gets one intuitive sentence; a proper derivation (substitution u = x - c) is absent.
- The vertex formula Q* = -b/2a is used in the applied example without derivation — depends on completing the square, missing from fc-algebra too.

**Missing worked examples.**
- Sketching a rational function with both asymptote types
- Determining the domain of a composition f∘g
- An even/odd symmetry classification
- A multi-piece piecewise function (e.g. tax schedule) evaluated and sketched
- Building a portfolio payoff by adding two option payoffs graphically (the bridge claims this is done 'picture-first' but never shows it)

**Missing applications.**
- Progressive tax schedules as piecewise functions (marginal vs average rate) — the natural EFDS-flavoured piecewise example.
- Cost functions with fixed/variable decomposition.
- No coding: this is the single most plot-friendly module in the foundation tier and has zero matplotlib content.

**Missing coding.**
- matplotlib lesson: plotting families, transformations and payoff diagrams
- Function objects and composition in Python (def, lambdas), with numeric inverse checking
- Coding assignment: option-strategy payoff plotter (sum of piecewise payoffs)

**Question gaps vs tier quota.** Current: 5 quiz + 5 bank + 1 problem set (ps-functions-graphs-1, 25 marks) ≈ 16 assessed questions, 8 flashcards, 0 timed sets, 0 module test. Tier 1 quota ≈ 73+ questions, 2 timed sets, 1 cumulative test. Shortfall ≈ 57+ questions plus all timed assessment.

**Solutions.** Existing solutions are complete; Solution 3's 'Möbius-type' one-to-one claim is hand-waved ('the round-trip check below confirms invertibility in practice') and should get a real argument in the upgrade.

**Proposed final lesson structure.**
1. **Functions, domain and range** — Machine model, notation discipline, domain hunting, range reasoning — absorbs the simple example.
2. **Composition and inverse functions** — Inside-out evaluation, non-commutativity, one-to-one and the horizontal-line test, swap-and-rearrange with domain bookkeeping.
3. **Transformations of graphs** — Shifts, stretches, reflections with the substitution derivation of direction reversal; order of operations when unwinding.
4. **Linear and quadratic families** — Slope-intercept from two points, vertex form via completing the square (deriving -b/2a), symmetry audits.
5. **Reciprocal, exponential and log families; asymptotes** — Asymptote taxonomy, sketching rational functions, links forward to exponents-logs.
6. **Piecewise functions and payoff diagrams** — Absolute value, tax schedules, option payoffs and their sums — absorbs practice question 6.
7. **Plotting and composing functions in Python** — Coding lesson: matplotlib families/transformations, payoff plotter tasks with expected output.
8. **Applied: demand, revenue and loss functions** — Absorbs the applied example and EFDS bridge; shift-vs-movement, loss-surface families, revenue maximisation.

**Notes.** Hub: /Users/arvindthandi/efds-study-platform/content/foundation-companion/functions-graphs.html; registry /Users/arvindthandi/efds-study-platform/data/parts/module-fc-functions-graphs.js. Lacks data-readiness-lesson div. EconGraphs external link is a good resource to keep on the hub.

## fc-integration — Integration and its applications
**Page:** `content/foundation-companion/integration.html` · **status** complete · **tier** 1 (Tier 1 confirmed — this is a reference module (contentStatus complete, 9 lesson pages, 31,348 words) and the audit is against the DEEP standard's remaining gaps, not a rebuild.)

**Current inventory.** 10 page(s) (9 dedicated lesson pages, 9 registry lesson entries), 31,348 words, 11 quizzes with 54 questions, 36 worked-example headings, 49 collapsible solutions, 11 code blocks (2 runners), 5 problem set(s) (ps-densities-expected-values, ps-integration-1, ps-integration-2, ps-integration-3, ps-integration-techniques), 13 flashcards, 8 bank questions, 17 external resource links.

**Strengths.**
- Structurally the model for every other upgrade: 9 lessons in a deliberate arc (chop-weight-add-refine reappearing as area, surplus, probability and Monte Carlo), each lesson carrying the full 22-section skeleton, 36 worked-example headings, 49 solution blocks, 54 quiz questions across 11 quizzes.
- The hub is a real hub: lesson list with types/minutes, 18-row formula sheet with a conditions/notes column (p-test with its value 1/(p−1); Monte Carlo estimator with its standard error), mid-module and end-of-module quizzes whose explains are step-numbered mini-solutions with diagnosed distractors.
- Assessment provision is the best on the platform: a 3-set graded ladder (ps-integration-1/2/3) PLUS two targeted practice sheets (ps-integration-techniques with technique-selection T1 marks — a genuinely clever mark-scheme device; ps-densities-expected-values), plus fc-integration-ps1 (90 min/40 marks) and a timed exam — timedExamCount 2.
- Lesson 09 meets the coding-lesson standard: 3 pyrunners, coding tasks AND a debugging task, inverse-transform sampling, and an option-pricing applied example.
- Registry hygiene: per-lesson required/appliesTopics gates form a real dependency chain (riemann-sums → ftc → substitution → … → python), and the 13 flashcards are precise, condition-carrying statements.

**Missing prerequisite explanations.**
- Lesson 08 gates on probability at nothing — its required list is substitution + improper-integrals, yet it uses pmf/pdf/expectation language that fc-probability teaches; a cross-gate or a two-paragraph probability primer in lesson 08 would close the loop (the two modules currently each defer to the other).
- Sigma notation fluency for Riemann sums (lesson 01) has no explicit sequences-series pointer.

**Missing theory.**
- No treatment of integrals of unbounded functions beyond one definitional clause in a flashcard (Type II improper integrals — e.g. ∫₀¹ x^(−1/2) dx — appear nowhere as taught content, yet normalising constants for densities with singular endpoints need them).
- Trigonometric integrals get only the two basic antiderivatives; no sin²/cos² reduction even in passing — acceptable editorial choice, but should be stated as an explicit limitation rather than silent.
- Numerical integration beyond Monte Carlo (trapezium/Simpson) — absent; one section would connect Riemann sums to what scipy.integrate actually does and is exam-relevant.
- No 'limitations' layer anywhere: when the FTC fails (discontinuous integrands), when substitution limits flip, when E[X] fails to exist (the Cauchy-style caveat is one clause in the formula sheet — 'must converge absolutely' — never illustrated, though a power-law density with infinite mean is a one-example fix directly relevant to fat-tailed finance).

**Missing derivations / proofs.**
- The word 'proof' appears zero times across all nine lessons (grep-verified). The deep standard's proof layer is absent: no proof sketch of FTC part 1 (the area-accumulation argument is at foundation level), no derivation of parts from the product rule as a displayed derivation (it is described in prose summaries), no p-test derivation as taught content (it lives inside a quiz explain), no unbiasedness argument for the Monte Carlo estimator (asserted in a flashcard).
- ≥5 proof-type bank/practice questions required (e.g. 'derive the parts formula', 'show ∫₁^∞ x^(−p)dx = 1/(p−1) for p>1', 'prove linearity from the Riemann-sum definition') — currently zero exist.

**Missing worked examples.**
- A Type II (unbounded-integrand) improper integral worked end-to-end.
- An infinite-expectation density (e.g. f(x) = 2x⁻³ on [1,∞): E[X] finite, E[X²] divergent) — the fat-tail moral the module's finance framing begs for.
- A trapezium-rule computation compared against the exact value and against Monte Carlo on the same integral.
- A present-value-of-continuous-cash-flow example (∫ e^(−rt)c(t)dt) — promised in Why-this-matters ('present values of continuous cash flows'), and producer surplus / Gini coefficient likewise named on the hub but not obviously worked in lesson 03's four examples.

**Missing applications.**
- Gini coefficient as an area between curves (named on the hub, absent from lessons — a natural lesson 03 extension).
- Continuous discounting/present value (named, not worked).
- Normalising-constant work for a truncated normal or logistic (bridges to the missing normal distribution in fc-probability).

**Missing coding.**
- Coding exists (11 code blocks, 2 hub-counted pyRunners plus lesson 09's three) but is confined to lesson 09; the deepest-module standard asks for a formal CODING ASSIGNMENT and a MINI-PROJECT: e.g. an assignment implementing trapezium + Monte Carlo with error tables, and a mini-project pricing a call and computing a parametric VaR (the VaR-engine project link exists but no scoped, gradeable mini-project spec lives in the module).
- ≥5 coding bank questions — the 8 existing bank questions contain none.

**Question gaps vs tier quota.** Against the deepest-module quota: quiz questions 54 (strong on calculation and conceptual), but the BANK has only 8 questions and 13 flashcards — far short of ≥75 bank questions and the ≥25-retrieval quota (retrieval currently ≈21 counting flashcards). Proof questions: 0 of ≥5. Coding questions in bank: 0 of ≥5. Interview questions: each lesson has an interview explanation but there are no interview-format QUESTIONS in the bank (≥2 needed). Interpretation questions exist inside quizzes (≈8) — roughly at quota. Timed provision (2) and graded sets (3 + 2 sheets) meet the standard; a labelled CUMULATIVE MODULE TEST distinct from the timed assessment is arguably covered by fc-integration-exam — confirm it samples all nine lessons, else extend it.

**Solutions.** 49 solution blocks and the quiz explains are to standard; no repair. New content (proof questions, Type II examples, coding assignment) needs solutions/model proofs at the same every-line level; run python3 verification on any new improper-integral numerics.

**Proposed final lesson structure.**
1. **(Keep lessons 01–09 as they stand)** — No restructuring — the nine-lesson arc is the platform's reference architecture.
10. **Proof layer inserts (within existing lessons)** — Add a 'Why the theorem is true' block to lessons 02 (FTC sketch), 05 (parts from product rule, displayed), 07 (p-test derived) and 09 (MC unbiasedness + SE), each with 1–2 proof-type practice questions.
11. **Lesson 07 extension: unbounded integrands and failing expectations** — Type II improper integrals and an infinite-mean fat-tail density — one new section plus questions, not a new page.
12. **New lesson 10 (optional): Numerical integration** — Trapezium and Simpson vs Monte Carlo on the same integrals, error behaviour, scipy.integrate; carries the formal coding assignment and the mini-project spec (call price + parametric VaR).

**Notes.** Effort is dominated by the bank build-out (≈70 new questions: ≥25 retrieval, ≥5 proof, ≥5 coding, 2 interview-format, remainder conceptual/calculation) and the proof inserts; the optional lesson 10 adds ~4h of the 14. Everything else is confirm-and-extend, not rebuild.

## fc-limits-continuity — Limits and continuity
**Page:** `content/foundation-companion/limits-continuity.html` · **status** reviewed · **tier** 1 (Tier 1 confirmed — gateway to the entire differential arc.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 2,721 words, 1 quizzes with 5 questions, 4 worked-example headings, 6 collapsible solutions, 0 code blocks (0 runners), 1 problem set(s) (ps-limits-continuity-1), 8 flashcards, 5 bank questions, 1 external resource links.

**Strengths.**
- The applied example is outstanding: the IVT existence argument for a bond yield fully computed (f(0.05)=10.9410, f(0.15)=−12.4291) and correctly separated from the numerical location step — exactly the conceptual point students miss.
- 'Indeterminate means undecided pending more work' is drilled as doctrine, with the trap section covering both faces of the 0/0 error.
- The compounding table (1,050.0000 → 1,051.2711) makes convergence and the shrinking-gains moral tangible.
- Solution 4 (|x−3|/(x−3)) is the cleanest one-sided-limits treatment in the batch, and the quiz's k=3 continuity-matching question exercises the definition rather than the recipe.

**Missing prerequisite explanations.**
- None identified.

**Missing theory.**
- Types of discontinuity (removable/jump/infinite) never systematised despite each appearing in an example.
- The Extreme Value Theorem — the optimisation module later needs it and no page states it.
- The squeeze theorem exists only inside a quiz explanation; it deserves a section (it also justifies sinx/x, currently asserted).
- Epsilon-delta definition: at 'textbook-chapter depth' Tier 1, at least one optional formal section presenting and using it once.
- Vertical/horizontal asymptotes as a classification tied to the c/0 and x→∞ cases (method step 5 has no supporting section or worked example).
- Sequence limits vs function limits stated as 'the same idea' but the connection is never made precise.

**Missing derivations / proofs.**
- No limit law is proven or even sketch-proven; Tier 1 wants at least the sum law sketch.
- sinx/x = 1 asserted with a numeric hint; the squeeze/geometric proof is standard and absent.
- (1 + r/n)^n → e^r presented numerically only; a log-based derivation (using ln(1+x) ≈ x) is achievable with tools from exponents-logs.
- IVT unproven (acceptable) but no intuition-of-proof (bisection) section either, despite bisection being described in the project connection.

**Missing worked examples.**
- An infinite limit with sign analysis on both sides (c/0 case) — the only method step with no worked example
- A squeeze-theorem application
- A discontinuity-classification example over a multi-piece function
- A sequence-limit example (n → ∞) to make the sequences link concrete

**Missing applications.**
- No coding: a numeric limit-table generator and a bisection root-bracketer in Python would convert the IVT section into runnable understanding; the bond-yield bisection is already described in prose.
- LLN/consistency bridge is prose only; a coin-flip running-mean table would ground it.

**Missing coding.**
- Numeric limit tables (f near a, f at large x) in Python
- Bisection implementation bracketing the bond yield from the applied example
- Monte-Carlo running-mean convergence demo

**Question gaps vs tier quota.** Current: 5 quiz + 5 bank + 1 problem set (ps-limits-continuity-1, 27 marks) ≈ 16 assessed questions, 8 flashcards, 0 timed sets, 0 module test. Tier 1 quota ≈ 73+ questions including ≥5 proof questions (currently zero — no proof-style work anywhere except IVT hypothesis-checking), 2 timed sets, 1 cumulative test.

**Solutions.** Existing solutions complete and correct; Solution 6 is a model IVT write-up naming both hypotheses.

**Proposed final lesson structure.**
1. **The limit idea and one-sided limits** — Two-walkers intuition, notation, jump examples — absorbs the intuitive section and worked example on |x−3|/(x−3).
2. **Limit laws and indeterminate forms** — Factor/conjugate/standard limits with a sum-law sketch proof and the squeeze theorem proper, including sinx/x.
3. **Limits at infinity and asymptotes** — Degree comparison, conjugate-at-infinity (absorbs worked example 3), vertical/horizontal asymptote classification with the missing c/0 worked example.
4. **Continuity and types of discontinuity** — Three-part definition, removable/jump/infinite taxonomy, parameter-matching problems.
5. **IVT, EVT and root-bracketing in Python** — IVT with bisection-as-proof-idea coded live, EVT stated for the optimisation modules, bond-yield existence absorbed.
6. **The formal definition (extension)** — Epsilon-delta presented and used on two examples; supplies the proof-question quota.
7. **Convergence in finance and statistics** — e-limit derived, perpetuity limit, LLN and algorithmic convergence with a running-mean coding demo — absorbs the bridge.

**Notes.** Hub: /Users/arvindthandi/efds-study-platform/content/foundation-companion/limits-continuity.html; registry /Users/arvindthandi/efds-study-platform/data/parts/module-fc-limits-continuity.js. This page already has the data-readiness-lesson div — use it as the pattern for the others.

## fc-linear-algebra — Linear algebra: the ideas that matter
**Page:** `content/foundation-companion/linear-algebra.html` · **status** reviewed · **tier** 1 (Tier 1 confirmed — direct feeder for econometrics (OLS), finance (covariance/Markowitz) and ML (PCA); already carries a full 3-set ladder.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 3,297 words, 1 quizzes with 5 questions, 4 worked-example headings, 6 collapsible solutions, 0 code blocks (0 runners), 3 problem set(s) (ps-linear-algebra-1, ps-linear-algebra-2, ps-linear-algebra-3), 9 flashcards, 6 bank questions, 5 external resource links.

**Strengths.**
- The five-ideas framing (independence/rank, eigen, definiteness, projection, plus the covariance/OLS/PCA bridge) is an excellent editorial decision — ‘chosen because regression, covariance matrices, factor models and PCA depend on exactly these five’ is honest and correct.
- The covariance-matrix difficult example proves positive definiteness three independent ways (Sylvester, completing the square, eigenvalues) — the completing-the-square route 4x²+4xy+3y² = 4(x+y/2)²+2y² is a real derivation, fully shown.
- The least-squares applied example is the best single example in the foundation companion: design matrix, normal equations, rank check via det(XᵀX) = 6, solve, fitted values, residuals, and BOTH orthogonality checks computed — with the closing remark that the normal equations SAY residual-perpendicular-to-regressors.
- Built-in error detectors taught as method (eigenvalue sum = trace, product = det; rows of A−λI must be proportional; residual·a = 0) — these are the habits an examiner wants.
- Solution 6 does real PCA on a 2×2 covariance matrix including variance-explained share (4/6) and the market-factor interpretation; the entry-positivity trap box (matrix with eigenvalues 3, −1 ‘assigning a portfolio negative variance’) is memorable and financially motivated.

**Missing prerequisite explanations.**
- Transpose and orthogonality are assumed but not taught anywhere upstream (see fc-vectors-matrices audit) — the projection section leans on ‘perpendicular’ with no cosine/dot-product geometry behind it.
- 3×3 determinant expansion is used in the simple example's cross-check with no reference to where cofactor expansion is taught (nowhere).
- ‘Row-reduce’ is offered as a method in the routine box but row reduction is never demonstrated in this module or its prerequisite.

**Missing theory.**
- Span, basis and dimension — rank is defined as ‘maximum number of independent columns’ without the span/basis language that makes the row-rank = column-rank claim and the invertibility link comprehensible.
- Diagonalisation A = PDP⁻¹ and why eigen-decomposition ‘collapses the matrix to stretch factors’ — the intuition paragraph promises it, the formalism never appears.
- Spectral theorem for symmetric matrices (orthogonal eigenvectors observed in Solution 6 as ‘always true’, never stated as a theorem or shown even for 2×2).
- Positive SEMI-definiteness gets one definitional clause but no treatment: when Σ is singular (perfectly correlated assets), what fails and what survives — directly relevant to the multicollinearity story.
- Projection onto a subspace of dimension > 1: the formula jumps from project-onto-a-line to ‘Xβ̂ where β̂ solves the normal equations’ with nothing about why that is the projection (the hat matrix idea, even informally).
- Eigenvalues of larger matrices: everything is 2×2; no statement of what changes at n×n (characteristic polynomial degree, numerical reality).
- Powers of a matrix via eigenvalues (Aᵏv = λᵏv) — the recognition rule mentions Markov chains/dynamics but no supporting theory exists.

**Missing derivations / proofs.**
- Derivation of the normal equations — either from calculus (∂SSR/∂β = 0) or from the orthogonality principle; currently they are quoted.
- Proof that the residual-orthogonality point is the CLOSEST point (the minimising property is asserted; a two-line Pythagoras argument completes it).
- Proof that λ₁+λ₂ = tr and λ₁λ₂ = det for 2×2 (used constantly as a check, never derived from the characteristic polynomial's coefficients).
- Sylvester's criterion justified (the completing-the-square route in the difficult example IS the proof for 2×2 — one paragraph generalising it would convert a recipe into a theorem).
- Proof that eigenvectors for distinct eigenvalues of a symmetric matrix are orthogonal (2×2 computation is accessible).
- Why rank(X) full ⇔ XᵀX invertible — the multicollinearity story rests on it; currently asserted.

**Missing worked examples.**
- Rank of a 3×3 by systematic row reduction (the only rank examples are spot-the-combination).
- A repeated-eigenvalue and a defective/complex-eigenvalue case, at least flagged (rotation matrix), so students know the clean-two-real-roots picture is not universal.
- Diagonalisation worked once: A = PDP⁻¹ and A⁵ computed cheaply.
- A Markov/transition matrix example: steady state as the λ = 1 eigenvector.
- Projection onto a plane (two regressors without intercept) to bridge line-projection and the OLS example.
- A near-singular Σ (correlation 0.99) showing tiny eigenvalue → unstable weights — the practical Markowitz pathology the project will hit.

**Missing applications.**
- Ridge regression ‘inflating eigenvalues’ is one clause in the bridge — a two-line numeric example ((XᵀX + λI) eigenvalues) would ground it.
- Beta/CAPM as covariance-over-variance is in the descriptive-statistics bridge but not connected here where the matrix machinery lives.
- Factor models: the bridge names them; one 2-asset-1-factor decomposition would suffice.

**Missing coding.**
- Zero code. Warranted: np.linalg.eig on the page's Σ confirming hand results; np.linalg.lstsq / solve for the 3-point regression; a pyrunner estimating a covariance matrix from the descriptive-statistics module's 12-month dataset and eigendecomposing it (ties three modules together).
- ≥5 coding bank questions (predict eig/solve outputs, spot a shape bug).

**Question gaps vs tier quota.** Current: 5 quiz + 6 bank + 6 practice = 17 questions, 3 problem sets (20/30/40), 9 flashcards. Tier 1 shortfalls: retrieval ~16 short, conceptual ~9 short, calculation ~7 short, interpretation ≥6 short, proof 5 short (0 formal), coding 5 short (0), applied case ~1 short, interview 1 short. All three problem sets untimed; no cumulative module test; 1 common-mistake box vs ≥2 per lesson.

**Solutions.** Solutions are complete with checks throughout — no repair. New proof-type questions (e.g. ‘show trace = eigenvalue sum for 2×2’) need model proofs written to the same every-line standard.

**Proposed final lesson structure.**
1. **Linear combinations, span and independence** — Span/basis/dimension language, spotting dependence, the c₁v₁+… = 0 definition worked properly; absorbs the simple example.
2. **Rank, invertibility and multicollinearity** — Row reduction on 3×3, rank ⇔ det ⇔ invertibility, why rank(X) full ⇔ XᵀX invertible, the econometrics failure mode.
3. **Eigenvalues and eigenvectors** — Characteristic polynomial with trace/det coefficients derived, eigenvector solving with proportional-rows check; repeated/complex cases flagged; absorbs the intermediate example.
4. **Diagonalisation and matrix dynamics** — A = PDP⁻¹, powers, a Markov steady state as the λ = 1 direction.
5. **Quadratic forms and definiteness** — wᵀAw two-stage computation, Sylvester derived by completing the square, semi-definiteness and singular Σ; absorbs the difficult example's three routes.
6. **Projection and least squares** — Project-onto-a-line derived, closest-point proof, normal equations derived from orthogonality, the full regression example; absorbs the applied example.
7. **Covariance matrices and PCA** — Estimating Σ, spectral view, variance explained, near-singular pathology, market factor; absorbs Solution 6 and the bridge.
8. **Linear algebra in NumPy** — eig/solve/lstsq reproducing every hand result; the three-module tie-in runner; coding ladder and debugging task.

**Notes.** Depends on fc-vectors-matrices lesson 3 (transpose) landing first. The existing 3-set ladder survives; add timed variants and a cumulative test mixing all five ideas.

## fc-multivariable — Multivariable calculus and partial derivatives
**Page:** `content/foundation-companion/multivariable.html` · **status** reviewed · **tier** 1 (Tier 1 confirmed — it is the load-bearing prerequisite for fc-optimisation, econometrics and ML; currently the thinnest assessment provision of the calculus modules (one problem set).)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 5,707 words, 1 quizzes with 5 questions, 4 worked-example headings, 6 collapsible solutions, 0 code blocks (0 runners), 1 problem set(s) (ps-multivariable-1), 8 flashcards, 5 bank questions, 1 external resource links.

**Strengths.**
- The intuitive section is the best in the foundation companion: hillside/compass slopes, Ordnance Survey contour maps, the walker's-altitude motivation for the chain rule, and ‘ceteris paribus is a partial derivative spoken in Latin’.
- Verification culture is exemplary: the chain rule is checked by direct substitution in both the intermediate example and Solution 3; cross-partials are computed by both routes everywhere (Young's theorem as a free error detector).
- The Cobb–Douglas applied example is complete economics: output, both marginal products, diminishing returns via QKK < 0, complements via QKL > 0, Euler's identity verified (25×16 + 64×6.25 = 800), and the isoquant slope as MRTS.
- Solution 6 (two-product monopolist) is a full profit-maximisation with cross-partial π12 = −1 making the determinant check genuinely non-optional — a well-engineered exercise.
- The gradient-descent bridge does one honest concrete step ((2,1) → (1.6,0.8), loss 5 → 3.2) rather than hand-waving.

**Missing prerequisite explanations.**
- Vectors are used (gradient as an arrow, unit vectors, dot product in the directional derivative) before fc-vectors-matrices in the reading order; the directional-derivative definition assumes dot products and norms with no link or recap.
- No bridging explanation of the limit definition's relationship to the one-variable derivative page (the h → 0 definition appears once and is never used or exercised).

**Missing theory.**
- Tangent planes and differentiability — the linear approximation f(a+h,b+k) ≈ f + fx h + fy k is never stated, though it is the conceptual basis of everything else on the page.
- Total differential dz = fx dx + fy dy as an object (used silently in the isoquant step of the applied example, never defined).
- General chain rule with two intermediate variables (z = f(x,y), x(s,t), y(s,t)) — only the single-parameter path version is taught; econometrics needs the general tree.
- Implicit differentiation in two variables / implicit function idea (dy/dx = −fx/fy) — needed for indifference-curve slopes, currently done only via the total-differential shortcut once.
- Partial elasticities (own- and cross-price) — the natural econ payoff of partials, absent.
- Second-order Taylor expansion — required to make the Hessian test a derived fact rather than a recipe (shared gap with fc-optimisation; derive it once here or there and cross-link).
- n-variable notation (∇f ∈ ℝⁿ, Hessian as a matrix) — the bridge promises ‘millions of variables’ but the page never leaves two.

**Missing derivations / proofs.**
- Proof that the gradient is the steepest-ascent direction and perpendicular to level curves (one Cauchy–Schwarz/cosθ line from D_u f = ∇f·u — the machinery is already on the page but the argument is never made).
- Derivation of the chain rule (at least the intuitive increment argument Δz ≈ fxΔx + fyΔy).
- Statement-with-sketch of Young's theorem (currently ‘if the second partials are continuous’ with no indication of why symmetry holds).
- Euler's theorem for homogeneous functions in general (verified numerically twice, never stated or derived for degree-r homogeneity).

**Missing worked examples.**
- A limit-definition computation of one partial derivative (definition given, never exercised).
- A tangent-plane / linear-approximation example with error assessment (e.g. approximating 20√(25.3)√(63.5)).
- A general chain-rule example with two intermediate variables each depending on two inputs.
- An implicit-differentiation example (slope of an indifference curve at a bundle, done properly rather than via the one-off total differential).
- A partial-elasticity computation on a demand function of price and income.
- A three-variable function example (partials and Hessian-lite discussion).
- A gradient-descent multi-step trace (two-three iterations with a table) — currently one step in prose.

**Missing applications.**
- OLS normal equations derived by partial differentiation of SSR for the 3-point dataset (the bridge asserts it; one worked derivation would lock the whole page to econometrics).
- Option Greeks as partials — one sentence in the bridge, worth a small numeric illustration or explicit deferral.
- Utility MRS example is in the bridge only; move to a worked example with a budget-line tie-in to fc-optimisation.

**Missing coding.**
- Zero code on the page (codeBlocks 0, pyRunners 0) despite gradient descent being a named topic in the checklist. Warranted: a pyrunner implementing 20 gradient-descent steps on f(x,y) = x²+y² and on the monopolist's −π, printing the loss trajectory; numerical partial derivatives by finite differences checked against analytic ones.
- ≥5 coding bank questions on the descent loop / finite-difference code.

**Question gaps vs tier quota.** Current: 5 quiz + 5 bank + 6 practice = 16 questions, 1 problem set (ps-multivariable-1, intermediate, 30 marks), 8 flashcards. Tier 1 quota shortfalls: retrieval ~17 short, conceptual ~10 short, calculation ~7 short, interpretation ≥5 short, proof 5 short (0 exist), coding 5 short (0 exist), applied case 2 short, interview 1 short. Needs 2 more graded sets (foundation and exam) to match sibling modules, 2 timed sets and a cumulative module test — currently zero timed assessment.

**Solutions.** Existing six solutions are complete with named rules and route-checks; no rework needed. New lessons need their own 4+ question/solution blocks; the single problem set needs a foundation set below it and an exam set above it.

**Proposed final lesson structure.**
1. **Surfaces, contours and level curves** — Functions of two variables, contour maps, indifference curves and isoquants as level curves; reading steepness from contour spacing.
2. **Partial derivatives from first principles** — Limit definition exercised once, then the freeze-and-differentiate mechanics; second-order and cross partials; Young's theorem with sketch; absorbs the simple example.
3. **Linear approximation and the total differential** — Tangent plane, dz = fx dx + fy dy, approximation with error check, implicit slopes dy/dx = −fx/fy.
4. **The gradient and directional derivatives** — ∇f, D_u f = ∇f·u, proof of steepest ascent and contour-perpendicularity; absorbs part of the intermediate example.
5. **The multivariable chain rule** — Path version and general two-intermediate-variable version, dependency trees, verify-by-substitution discipline.
6. **Stationary points and the second-order test** — FOC systems, Taylor-derived Hessian test, saddle anatomy, D = 0 by inspection; absorbs the difficult example.
7. **Marginal products, elasticities and Euler's theorem** — Cobb–Douglas end-to-end (absorbing the applied example), partial elasticities, homogeneity and Euler proved and verified, MRTS/MRS.
8. **Gradient descent and least squares in code** — Descent loop in Python with loss trajectory; finite-difference gradient checks; deriving OLS normal equations as ∂SSR/∂β = 0; coding-task ladder.

**Notes.** Reading-order conflict to resolve during the upgrade: the page's Next action calls fc-optimisation next, while fc-vectors-matrices supplies the vector language lesson 4 needs — either gate lesson 4 on fc-vectors-matrices or include a 10-line dot-product recap.

## fc-optimisation — Optimisation, unconstrained and constrained
**Page:** `content/foundation-companion/optimisation.html` · **status** reviewed · **tier** 1 (Tier 1 confirmed. Optimisation underpins micro, metrics, ML and portfolio theory across all three years; the module already carries a 3-set graded ladder, which signals its intended weight.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 5,418 words, 1 quizzes with 5 questions, 4 worked-example headings, 6 collapsible solutions, 0 code blocks (0 runners), 3 problem set(s) (ps-optimisation-1, ps-optimisation-2, ps-optimisation-3), 7 flashcards, 5 bank questions, 4 external resource links.

**Strengths.**
- The single page (5,418 words) is a genuinely strong survey: the contour-tangency intuition for Lagrange (“the highest point on the path is where the path touches a contour without crossing it”) is textbook-quality prose.
- Shadow-price treatment is unusually deep for a foundation page: the envelope identity df*/dc = λ is stated, then verified numerically in BOTH the circle example (λ = 1/2 vs f*(2.1) − f*(2)) and the consumer-choice example (λ = 5 vs U*(101) − U*(100)), with the ordinal-utility caveat on units.
- Six practice questions with complete solutions that include real mathematical content beyond the answer — e.g. Solution 1 derives AC' = (MC − AC)/Q to explain why MC cuts AC at its minimum, and Solution 6 handles the four-candidate symmetry on the circle properly.
- Full graded problem-set ladder already exists (ps-optimisation-1/2/3 at 20/30/40 marks, foundation/intermediate/exam) — rare among the single-page modules.
- The common-mistake box (classifying per-variable, f = x²+3xy+y² counterexample) and the conditions-ignored diagnosis are concrete and well-chosen.

**Missing prerequisite explanations.**
- Partial derivatives are “introduced from scratch” in one definition-box paragraph; a student arriving without fc-multivariable gets no practice computing them before being asked to solve FOC systems. The lesson split must either gate properly on fc-multivariable or open with a partials warm-up lesson.
- No explanation of what a ‘closed and bounded’ constraint set is or why extrema are attained on one (Weierstrass is used implicitly in the circle example, never named or explained).
- Concavity/convexity as a global-optimality guarantee is used ad hoc (“the function is concave on the whole interval”) but never taught — needed before the OLS and portfolio claims in the bridge.

**Missing theory.**
- Bordered Hessian / constrained second-order conditions — entirely absent; the page classifies Lagrange candidates only by value comparison, which fails on unbounded constraint sets and is never flagged as a limitation.
- Inequality constraints and corner solutions: corners are mentioned in the boundary-sweep step but there is no theory of binding vs slack constraints, no Kuhn–Tucker-lite treatment, no worked corner solution (e.g. quasi-linear utility).
- Envelope theorem in general form (unconstrained and constrained), currently only the special case df*/dc = λ asserted.
- Multiple constraints / more than two choice variables — the n-variable Lagrangian never appears, yet the bridge promises Markowitz with a target-return constraint (two constraints).
- Convexity and uniqueness: definitions of concave/convex functions, why FOCs are sufficient under concavity, and the link to the Hessian sign conditions.
- Existence failures: when ∇g = 0 breaks Lagrange (the constraint-qualification caveat is one clause in the definition box, never illustrated).

**Missing derivations / proofs.**
- Derivation of the Lagrange condition itself (currently justified only by the tangency picture; a short proof via the constrained path z(t) = f(x(t),y(t)) and the chain rule is at foundation level and belongs here).
- Proof/derivation of the envelope result df*/dc = λ (differentiate f(x*(c),y*(c)) using the FOCs — two lines, currently asserted).
- Derivation of the Hessian test from the second-order Taylor expansion / completing the square on the quadratic form — currently the test is handed down as a recipe (the linear-algebra page gestures at it but neither derives it).
- Derivation of MC = AC at min AC exists in Solution 1 — promote it to the taught text; the same derive-then-verify pattern is missing for the tangency condition MRS = px/py in general (only shown for U = xy and xy²).

**Missing worked examples.**
- Cost minimisation subject to an output target (the firm's dual problem) — named repeatedly in the bridge and in a quiz question, never worked.
- A corner solution (e.g. U = x + ln y or low income forcing zero of one good) — the page explicitly warns that U = xy corner candidates are dominated but never works a problem where the corner wins.
- A three-variable unconstrained problem (e.g. multi-input profit maximisation) to show the FOC-system method scales.
- A two-constraint Lagrangian (Markowitz with weights-sum-to-one AND target return).
- A case where substitution is impossible/messy and the Lagrangian is genuinely required (all current constraints substitute cleanly).
- A D = 0 case worked by direct inspection (the test's silent branch is stated but never exercised).
- Numerical optimisation: one gradient-descent or scipy.optimize.minimize walk-through — codeBlocks = 0 on this page despite the project connection promising scipy's constraints argument.

**Missing applications.**
- OLS-as-optimisation is described in the bridge but never worked: deriving the two normal equations from ∂SSR/∂β = 0 on a 3-point dataset would tie directly to fc-linear-algebra's projection example.
- Regularisation as a Lagrangian twin (ridge/LASSO) — one paragraph of prose, no numbers.
- Linear-programming shadow prices (dual values) mentioned in one bullet; a tiny 2-variable LP with a binding constraint would make it concrete.

**Missing coding.**
- No code at all (codeBlocks 0, pyRunners 0). Warranted: a coding lesson implementing gradient descent on f(x,y), verifying the analytic minimum; scipy.optimize.minimize with an equality constraint recovering the consumer-choice bundle and reporting λ; a pyrunner sweeping the budget m to trace U*(m) and confirm dU*/dm = λ numerically.
- ≥5 coding bank questions (predict-output / spot-the-bug on an optimiser loop) required by the Tier 1 quota; currently zero.

**Question gaps vs tier quota.** Current: 5 quiz + 5 bank + 6 practice = 16 questions, plus 3 untimed problem sets (20/30/40 marks) and 7 flashcards. Tier 1 quota needs ≈98+: ≥25 retrieval (have ~7 flashcards + 0 retrieval bank Qs), ≥15 conceptual (have ~6), ≥15 calculation (have ~8), ≥8 interpretation (have ~3, mostly shadow-price readings), ≥5 proof (have 0), ≥5 coding (have 0), ≥3 applied case (have ~2), ≥2 interview (have 1). No timed problem set (all three sets lack exam mode), no cumulative module test. Common mistakes: 1 on the whole page vs ≥2 per lesson.

**Solutions.** Existing solutions are complete and rule-naming — no repair needed. Gap is volume, not quality: new lessons each need ≥4 practice questions with solutions, and the three problem sets need to be re-anchored to specific lessons plus a timed variant added.

**Proposed final lesson structure.**
1. **One-variable optimisation: the complete routine** — FOC, SOC, endpoints, concavity and global claims — absorbing the fencing example and adding cost/revenue single-variable cases.
2. **Stationary points in several variables** — Solving FOC systems simultaneously; every-solution discipline; three-variable example.
3. **The Hessian test, derived** — Second-order Taylor/quadratic-form derivation of D = fxx fyy − fxy²; saddle anatomy; the D = 0 branch worked; absorbs the existing intermediate example.
4. **Convexity, concavity and global optima** — Definitions, sufficiency of FOCs under concavity, boundary and limit arguments; multi-product monopolist as running example.
5. **Constrained optimisation by substitution, and where it breaks** — Substitution route, corner solutions and binding vs slack constraints; a worked corner-solution consumer problem.
6. **Lagrange multipliers: derivation and practice** — Chain-rule proof of ∇f = λ∇g, constraint qualification, the circle example, two-constraint extension.
7. **The multiplier as shadow price: the envelope theorem** — Proof of df*/dc = λ, marginal utility of income, marginal cost, LP dual values; absorbs both existing envelope verifications.
8. **Optimisation in EFDS: consumer, firm, portfolio, OLS** — Cost-minimisation dual worked, minimum-variance weights, OLS normal equations derived as an optimisation.
9. **Numerical optimisation in Python** — Gradient descent by hand and in code; scipy.optimize.minimize with constraints; reading multipliers from the solver; coding-task ladder and debugging task.

**Notes.** The existing page becomes the hub; its four worked examples map cleanly onto lessons 1, 3, 6 and 8. The 3-set ladder survives; add exam mode to set 3, a timed mock and a cumulative module test.

## fc-probability — Probability foundations
**Page:** `content/foundation-companion/probability.html` · **status** reviewed · **tier** 1 (Tier 1 confirmed — arguably the most consequential foundation module for the degree; its gaps (no named distributions, no joint behaviour) are the largest single content holes in the eight audited.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 4,336 words, 1 quizzes with 5 questions, 4 worked-example headings, 6 collapsible solutions, 0 code blocks (0 runners), 3 problem set(s) (ps-probability-1, ps-probability-2, ps-probability-3), 10 flashcards, 6 bank questions, 5 external resource links.

**Strengths.**
- Bayes teaching is outstanding: the stock-screen example computes P(G|F) = 4/13 ≈ 0.308 and then explains WHY 80% accuracy collapses (‘0.18 of the 0.26 flagged mass is noise’); Solution 3's spam filter deliberately contrasts a high-base-rate case (posterior 0.953), and the diagnosis section teaches the 1,000-stock natural-frequency table as a self-check.
- The continuous-RV difficult example is end-to-end and self-verifying: k = 3/4 from normalisation, cdf checked at both endpoints AND by differentiating back to the density, P(X > 1/2) computed twice (integral and 1 − F), odd-function shortcut for E[X] confirmed by explicit evaluation.
- The applied return-model example carries the right finance morals: expectation is ‘a probability-weighted centre of gravity, not a prediction’, risk 5.21% dwarfing reward 0.25%, and the £10,000 position priced purely by linearity and scaling rules.
- Recognition rule is a genuine decision procedure (bars flipped → Bayes; ‘at least one’ → complement; interval + density → continuous).
- Integration prerequisites are honestly gated, with the discrete sections explicitly readable first.

**Missing prerequisite explanations.**
- Counting is underprepared: permutations and combinations appear in the method box and Solution 1 uses C(10,4) fluently, but n!, P(n,k) and C(n,k) are never defined or derived on the page — a student without prior combinatorics cannot do question 1 from the taught material.
- Set notation (∪, ∩, complement) is used from the definition box onward with no gentle introduction or Venn diagram.
- The ‘conditional expectation is what regression estimates’ claim (bridge) has no supporting definition of conditional expectation anywhere.

**Missing theory.**
- Named distributions — the page has NONE: no Bernoulli, no binomial (despite counting being taught), no geometric, no Poisson, no uniform-as-named-family, no exponential (it appears only inside fc-integration), and the NORMAL DISTRIBUTION is never defined despite ‘a bell curve’ references here and in descriptive statistics. This is the single biggest theory hole in the audited set.
- Joint distributions, independence of random variables, covariance and correlation of RVs — without them the two-asset portfolio story (and the linear-algebra Σ) has no probability-side foundation; the bridge explicitly defers to Markowitz but nothing here supports E[aX+bY] or Var(aX+bY).
- Law of large numbers and Central Limit Theorem — not even named; yet the descriptive-statistics page's whole premise (x̄ estimates E[X]) and fc-integration's Monte Carlo standard error rest on them.
- Cumulative distribution function for discrete variables (cdf defined ‘both cases share’ but only exercised for continuous).
- Conditional expectation (see above).
- Quantiles/percentiles of a distribution (needed for the VaR bridge claim P(R < −v) = 0.01).

**Missing derivations / proofs.**
- Proof of the variance identity Var(X) = E[X²] − (E[X])² (used in every example, never derived — three lines of expectation algebra).
- Proof of linearity of expectation for the discrete case and of Var(aX+b) = a²Var(X) (both stated as ‘scaling rules’, both provable at this level).
- Derivation of Bayes' rule from the two multiplication-rule readings of P(A∩B) (currently rule-then-use).
- Binomial pmf derived from counting (the natural payoff of teaching C(n,k)).
- E[X] = np for the binomial via linearity — the canonical linearity showcase.
- Complement and inclusion–exclusion derived from the axioms (stated as ‘consequences’, never shown — each is two lines).

**Missing worked examples.**
- A binomial computation (e.g. probability of at least 8 winning months in 12 at p = 0.6).
- A normal-distribution probability via standardisation (z = (x−μ)/σ), even software-assisted.
- A joint pmf table worked example: marginals, conditional, independence check, covariance.
- Two-asset portfolio: E and Var of w₁R₁ + w₂R₂ with correlation — the missing link to fc-linear-algebra's quadratic form.
- A permutations vs combinations contrast pair (order matters vs not) — currently only one combinations solution.
- An exponential/waiting-time example on this page (rather than only inside fc-integration lesson 08).
- A tree-diagram sequential problem without replacement (multiplication rule chained twice) — all current conditioning examples are one-step.

**Missing applications.**
- Value-at-Risk quantile computed once concretely (the bridge describes the integral; no number is ever produced).
- A credit-scoring Bayes example with a cost/decision layer (expected-value comparison of thresholds) — the project connection promises exactly this.
- LLN demonstrated on simulated coin flips (pairs with the missing coding).

**Missing coding.**
- Zero code (pyRunners 0). Warranted and cheap: simulate 10,000 draws from the three-outcome return model and compare sample mean/sd to E[R], sd(R); simulate the stock-screen universe and recover 4/13 empirically; LLN convergence plot-in-text. These simulations are the single best antidote to probability-misinterpretation and the natural bridge to descriptive statistics.
- ≥5 coding bank questions on simulation snippets.

**Question gaps vs tier quota.** Current: 5 quiz + 6 bank + 6 practice = 17 questions, 3 problem sets (20/30/40, untimed), 10 flashcards. Tier 1 shortfalls: retrieval ~15 short, conceptual ~9 short, calculation ~7 short, interpretation ~4 short (the strongest current category), proof 5 short (0), coding 5 short (0), applied case ~1 short, interview 1 short. No timed set, no cumulative module test. Given 9 proposed lessons this module should target the deepest-module quota (≥75 bank questions).

**Solutions.** Existing solutions are exemplary (Solution 3's deliberate contrast with the stock screen is teaching, not just answering). New distribution/joint lessons need the same standard; the problem-set ladder needs a fourth, distributions-centred set or the existing three rebalanced.

**Proposed final lesson structure.**
1. **Sample spaces, events and the axioms** — Set language, Venn pictures, axioms, complement and inclusion–exclusion derived; absorbs the two-dice example part (a).
2. **Counting: permutations and combinations** — Multiplication principle, n!, P(n,k), C(n,k) derived, committee and card examples; supports the binomial ahead.
3. **Conditional probability and independence** — Shrink-the-sample-space, multiplication rule, trees without replacement, independence as a numerical check; absorbs dice part (b) and Solution 2.
4. **Bayes' rule and base rates** — Total probability, Bayes derived, stock screen and spam filter side by side, natural-frequency tables, prosecutor's fallacy.
5. **Discrete random variables and the binomial family** — pmf/cdf, unknown-constant normalisation, Bernoulli/binomial/geometric with E and Var derived.
6. **Expectation and variance: properties and proofs** — Linearity proved, variance identity proved, scaling rules, the £10,000 position; absorbs the applied example.
7. **Continuous random variables: uniform, exponential and normal** — pdf/cdf discipline, the k(1−x²) example, uniform and exponential families, the normal defined with standardisation worked.
8. **Joint behaviour: two random variables together** — Joint pmf tables, independence, covariance/correlation of RVs, E and Var of a two-asset portfolio — the Markowitz foundation.
9. **Simulation: probability in Python** — Simulating the return model and the Bayes screen, LLN empirically, a first Monte Carlo VaR quantile; coding ladder and debugging task.

**Notes.** Largest genuine content build of the eight (two whole lesson-topics — distributions and joint behaviour — are absent, not thin). Coordinate with fc-integration lesson 08 (exponential density lives there) and with fc-descriptive-statistics (population↔sample dictionary).

## fc-python — Python foundations
**Page:** `content/foundation-companion/python.html` · **status** reviewed · **tier** 1 (Tier 1 confirmed — load-bearing for every project and the Year 2 labs; the upgrade should follow the coding-lesson standard (task ladders + debugging per lesson) rather than the maths template.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 6,516 words, 1 quizzes with 5 questions, 4 worked-example headings, 10 collapsible solutions, 18 code blocks (3 runners), 1 problem set(s) (ps-python-1), 9 flashcards, 6 bank questions, 6 external resource links.

**Strengths.**
- Already the closest single page to the coding-lesson standard: three pyrunners, a small/medium/challenge task ladder with collapsible solutions, and a two-stage debugging task whose traceback is genuine and whose second bug (operator precedence adding 0.05 POUNDS — the 15p discrepancy) teaches ‘tracebacks catch illegal code, hand-checks catch wrong code’.
- Every expected output is plausibly executed (the page claims it, and spot-checks pass: 2500×1.04¹⁰ = 3700.61; drawdown (108−96)/108 = 11.1%; portfolio value 4868.25 hand-verified in the solution).
- Financial spine throughout: compound growth, losing-month counter, drawdown, portfolio weights — each example doubles as a finance lesson (the −0.51% overall return despite 5/8 positive months; ‘mean, variance and drawdown are three lenses on the same eight numbers’).
- The aliasing trap (y = x, len(x) = 4) plus Solution 6's line-by-line binding walk-through is interview-grade; the confidence check is all predict-the-output, the right format.
- Recognition rule maps English to constructs (‘for each’ → for; ‘until’ → while; ‘a new list where…’ → comprehension) — a genuinely transferable heuristic.

**Missing prerequisite explanations.**
- Percentages-as-decimals gets a pointer to exponents-logs — adequate. The real gap is environmental: ‘installing Python locally is worthwhile’ with no guidance at all (no mention of python.org, VS Code, notebooks) for a module that feeds labs requiring a local environment.
- Floating-point behaviour gets one clause (‘0.1 + 0.2 stored with a tiny rounding error’) but the page never shows the classic surprise or teaches round()/comparison tolerance — students will hit it in week one of real data work.

**Missing theory.**
- Exception HANDLING: try/except is entirely absent — the page teaches reading tracebacks superbly but never how to catch one; the pct_change zero-division discussion even describes a policy decision (‘return None, or raise deliberately’) that cannot be implemented with the page's toolkit.
- Tuples (used in Solution 4's list of tuples without ever being introduced) and sets (absent).
- String methods (.split, .upper, .strip, .join) — nothing beyond f-strings; any real data-cleaning task needs them.
- Modules and imports — ‘no imports allowed’ is a fine constraint for one task, but import math / import statistics never appears anywhere, so the bridge to NumPy/pandas starts from zero.
- File reading (even a CSV line-split) — every project starts by loading data; the module ends without ever touching a file.
- assert / lightweight testing — the page preaches hand-checking one output; assert is the natural formalisation and is an interview staple.
- Scope beyond ‘locals vanish’ (parameters aliasing mutable arguments is shown in the trap but the parameter-passing rule is never stated as such).

**Missing derivations / proofs.**
- (Interpreting ‘derivations’ for a coding module as taught mechanism rather than proofs:) the iteration protocol behind for (what makes something loopable) is never explained, leaving .items() and range as magic; a short ‘what for actually does’ block is warranted.
- Mutability model: the trap box teaches the symptom; a compact names-point-at-objects diagram section (ids, is vs ==) would give the mechanism — is appears once in the diagnosis with no teaching.
- Order of operations for ** vs unary minus and / vs // — the precedence bug is central to the debugging task, but precedence itself is never tabulated.

**Missing worked examples.**
- A while-loop with a guard against infinite loops (the doubling example is good; nothing shows the failure mode every beginner writes).
- A try/except worked example (safe float(input)-style parsing or the pct_change zero-base policy implemented three ways).
- A string-processing example (parse 'AAPL,210.50' lines into a dict — doubles as proto-CSV).
- A nested-data example (list of dicts — the shape real JSON/API data takes; the page never nests structures).
- A price-series-to-returns conversion (the page computes returns→growth but never prices→returns with zip/slicing, which the descriptive-statistics and project work assumes).
- A second, harder debugging task (off-by-one in a range, or an aliasing bug in a function — the two classic loop bugs are named in the method box but only precedence is drilled).

**Missing applications.**
- A capstone mini-project is missing for the deepest-module standard: e.g. a 30-line ‘fund factsheet generator’ combining every construct (read price list, compute returns, mean/sd, drawdown, losing months, formatted report) — all ingredients already exist on the page separately.
- A NumPy/pandas taster (five lines each) to make the promised bridge concrete rather than named.

**Missing coding.**
- Not applicable in the usual sense — the module IS coding. The gap is per-lesson infrastructure at scale: after the split, EVERY lesson needs its own runnable examples, expected outputs, small/medium/challenge ladder and a debugging task per the §4 coding-lesson standard; currently there is one ladder and one debugging task for the whole module.

**Question gaps vs tier quota.** Current: 5 quiz + 6 bank + 6 practice + 3 ladder tasks + 1 debugging = ~21 assessed items, 1 problem set (ps-python-1, intermediate, 29 marks), 9 flashcards. Tier 1 shortfalls: retrieval ~16 short, conceptual ~9 short, ‘calculation’ (predict-output) ~9 short, interpretation ~6 short, proof quota not apt (substitute: ≥5 explain-why-this-works questions), coding ≥ quota effectively needs ~30+ predict/spot-the-bug/write items across lessons, applied case ~2 short, interview 1 short. No foundation-level problem set below the intermediate one, no timed set, no cumulative test.

**Solutions.** All existing solutions include hand-verification of outputs — keep the pattern. New tasks must ship executed expected-output blocks (the content guide requires every number recomputed; for code, every output actually run).

**Proposed final lesson structure.**
1. **Values, names and types** — Assignment, int/float/str/bool, operators and precedence (tabulated), f-strings, floating-point surprises; absorbs the compound-growth example.
2. **Branching: conditionals and boolean logic** — if/elif/else, comparisons, truthiness, combining conditions; a fee/tax-band worked example.
3. **Loops: for, while and the two classic bugs** — range semantics, accumulators, while with guards, off-by-one drilling; absorbs the eight-months example.
4. **Functions and scope** — def/return, locals, parameter passing (including mutable arguments), None, docstrings, assert as a testing habit.
5. **Lists, tuples and slicing** — Indexing/slicing, mutability and aliasing with the names→objects model, prices-to-returns with zip; absorbs the trap box and Solution 1/6.
6. **Dictionaries, sets and nested data** — .get counting pattern, .items(), list-of-dicts shapes, the trade-log and portfolio-value tasks; absorbs the medium/challenge tasks.
7. **Comprehensions and string processing** — List/dict comprehensions, filtering, .split/.join parsing of CSV-ish lines; absorbs Solution 4.
8. **Errors: tracebacks, try/except and defensive code** — Exception taxonomy, bottom-up reading, try/except policies for bad data, the two-stage debugging discipline; absorbs the debugging task plus a new aliasing-bug task.
9. **Capstone: the fund factsheet generator** — 30-line mini-project combining everything, plus five-line NumPy and pandas tasters pointing to the data-analysis road; graded against a checklist.

**Notes.** Highest per-lesson authoring overhead of the eight (every example must be executed and expected outputs captured), offset by the strongest existing base. The coding-lesson §4 variant applies to all nine lessons.

## fc-sequences-series — Sequences and series
**Page:** `content/foundation-companion/sequences-series.html` · **status** reviewed · **tier** 1 (Tier 1 confirmed — the direct feeder for time-value-of-money across all three years and for AR(1)/EWMA econometrics.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 4,476 words, 1 quizzes with 5 questions, 4 worked-example headings, 6 collapsible solutions, 0 code blocks (0 runners), 1 problem set(s) (ps-sequences-series-1), 10 flashcards, 5 bank questions, 3 external resource links.

**Strengths.**
- Unusually strong derivation coverage already: Gauss pairing for the arithmetic sum, the multiply-shift-subtract derivation of the geometric sum, and the annuity factor derived from first principles rather than quoted.
- Worked example 3's tail bound (36(1/3)^n < 0.01, n = 8) is solved with logarithms and verified on both sides of the boundary — exactly the numerical-methods habit the degree needs.
- Worked example 4 prices a real coupon bond (£956.71) with the discount-bond economics said aloud, and Solution 6(c)'s deferred-perpetuity consistency check (£5,704.84 both ways) is a model of cross-validation.
- The EFDS bridge is the richest in the nine: annuity, perpetuity, Gordon growth with its g<r convergence reading, the Keynesian multiplier, and AR(1) stationarity as |φ|<1 — each with numbers.

**Missing prerequisite explanations.**
- None identified.

**Missing theory.**
- Sigma manipulation rules (linearity is used in Solution 3 but never taught; index shifting absent entirely).
- Recurrence relations: AR(1) back-substitution is asserted in the bridge but the technique of unrolling a first-order recurrence is never taught.
- Future/accumulated value: the page is present-value only — sinking funds, savings accumulation and loan amortisation are absent, yet they are the year-1 finance workhorses.
- Growing annuity/perpetuity: Gordon growth is quoted with a convergence check but the sum is not derived.
- A divergence caution beyond |r|≥1 geometric (e.g. the harmonic series) so 'terms shrink' is not mistaken for 'series converges'.
- Binomial theorem — if it is not to live in fc-algebra, this is its other natural home; currently nowhere.

**Missing derivations / proofs.**
- Gordon growth sum ∑D((1+g)/(1+r))^k = D/(r−g) not derived despite being one substitution away from machinery already on the page.
- The multiplier series is asserted; the derivation via the geometric identity is one line and should be shown.
- AR(1) unrolling to a geometric series of shocks described but never performed.

**Missing worked examples.**
- An index-shift/sigma-manipulation exercise
- A first-order recurrence unrolled to closed form (savings account with regular deposits — doubles as the missing future-value example)
- A loan amortisation schedule (payment solving via the annuity factor)
- A growing-annuity valuation
- An EWMA weight computation showing geometric decay of weights summing to (almost) one

**Missing applications.**
- The project connection describes validating an annuity-factor function against a direct loop — that comparison is the ready-made coding lesson and does not exist.
- EWMA is name-checked in why-this-matters and never touched again — directly relevant to the user's own quant work and to Year 2 econometrics.

**Missing coding.**
- Annuity-factor function validated against a direct discounted-cash-flow loop
- Amortisation-schedule builder
- EWMA weight/decay demonstration on a toy return series
- Partial-sum convergence plotter (geometric vs harmonic)

**Question gaps vs tier quota.** Current: 5 quiz + 5 bank + 1 problem set (ps-sequences-series-1, 25 marks) ≈ 16 assessed questions, 10 flashcards, 0 timed sets, 0 module test. Tier 1 quota ≈ 73+ questions (proof questions are unusually easy to source here given the derivation-rich material), 2 timed sets, 1 cumulative module test. Shortfall ≈ 57+ questions plus all timed assessment.

**Solutions.** All present solutions complete, exact-fraction arithmetic verified (e.g. 364/3 with the tail-formula coherence check). No weaknesses found.

**Proposed final lesson structure.**
1. **Sequences: arithmetic, geometric and recurrences** — Type identification, nth-term formulas, first-order recurrences and their unrolling — absorbs worked example 1's sequence half.
2. **Sigma notation and summation rules** — Index reading and counting, linearity, index shifts, Gauss's formula derived — absorbs Solution 3.
3. **Finite series and their derivations** — Arithmetic and geometric sum formulas both derived, mixed exam-style problems — absorbs worked example 2.
4. **Infinite series, convergence and tails** — |r|<1 with the conditions-ignored clinic, tail bounds solved by logs, harmonic-series divergence caution — absorbs worked example 3.
5. **Discounted cash flows: annuities, perpetuities and bonds** — Annuity factor derived, coupon-bond pricing, deferred streams — absorbs worked example 4 and Solution 6.
6. **Accumulation and amortisation** — New: future values, sinking funds, loan schedules, payment solving.
7. **Growing streams and dynamic series** — Gordon growth derived, the multiplier derived, AR(1) unrolled, EWMA weights — absorbs the bridge.
8. **Coding: cash-flow engines in Python** — Annuity function vs direct loop, amortisation builder, partial-sum convergence plots.

**Notes.** Hub: /Users/arvindthandi/efds-study-platform/content/foundation-companion/sequences-series.html; registry /Users/arvindthandi/efds-study-platform/data/parts/module-fc-sequences-series.js (already at 10 flashcards, the only one of the nine meeting the flashcard floor); problem set in /Users/arvindthandi/efds-study-platform/data/parts/assessments-ps-singles-b.js. Page already has a verified-resources section — reuse the pattern on the other hubs.

## fc-trigonometry — Trigonometry
**Page:** `content/foundation-companion/trigonometry.html` · **status** reviewed · **tier** 2 (ADJUSTMENT: inventory says Tier 1, but the module's own scope note calls it an optional extension and 'a minor character in EFDS'. Recommend Tier 2 (4–8 lessons, ≥35 questions, 1 applied case). Spending Tier 1 effort (75+ questions, mock exams) on trigonometry would be worse curriculum economics than spending it on exponents-logs or limits.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 2,514 words, 1 quizzes with 5 questions, 4 worked-example headings, 6 collapsible solutions, 0 code blocks (0 runners), 1 problem set(s) (ps-trigonometry-1), 8 flashcards, 6 bank questions, 1 external resource links.

**Strengths.**
- Unit-circle-first exposition (cosine = horizontal coordinate, sine = vertical, angle = arc walked) with radians motivated as arc length, plus the math.sin(30) = −0.988 software trap made concrete.
- The exact-value table plus reference-angle method is exercised consistently across worked example 1 and solutions 1–2.
- The EFDS bridge is unusually substantive: harmonic regression with the two-parameters-vs-eleven-dummies degrees-of-freedom argument, and the sin/cos cyclical feature-encoding trick for ML.
- Honest scope note ('trigonometry is a minor character in EFDS') — rare and valuable curriculum honesty.

**Missing prerequisite explanations.**
- None identified.

**Missing theory.**
- Inverse trig functions (arcsin/arccos/arctan) are entirely absent — needed for solving equations properly, for reading software output, and for later integration.
- Compound-angle formulas sin(A±B), cos(A±B) — absent, yet the bridge's claim that a·sinθ + b·cosθ is a single shifted sine of amplitude √(a²+b²) rests on them.
- The tangent function's graph and period-π behaviour (tan appears only in the table).
- Small-angle approximations sin x ≈ x, cos x ≈ 1 − x²/2 (the limits module leans on sinx/x with no support from here).

**Missing derivations / proofs.**
- Double-angle formulas asserted, not derived (a compound-angle lesson would produce them in two lines).
- The R·sin(θ+φ), R = √(a²+b²) representation asserted in the bridge without derivation.
- General solution structure of sinx = c / cosx = c stated as symmetry recipes without the unit-circle derivation being made explicit once in full.

**Missing worked examples.**
- A tan equation (e.g. tan 2x = 1 on an interval)
- Inverse trig evaluation and principal-value discussion
- Rewriting a·sinθ + b·cosθ in R-form and reading amplitude/phase
- A harmonic regression computed on toy monthly data (bridge names it, never computes one)

**Missing applications.**
- No coding despite the module being the natural place for a numpy seasonal-fit demo (generate a seasonal series, regress on sin/cos pair, recover amplitude and phase).
- The damped-cosine second-order dynamics claim is never illustrated with even one plotted/tabulated path.

**Missing coding.**
- numpy seasonal series + sin/cos regression demo
- Cyclical feature encoding exercise for a month variable

**Question gaps vs tier quota.** Current: 5 quiz + 6 bank + 1 problem set (ps-trigonometry-1, 25 marks) ≈ 17 assessed questions, 8 flashcards. Against the Tier 2 quota (≥35 total questions, ≥1 full problem set, ≥1 applied case with mark scheme): needs ≈ 18+ more questions and a marked applied case (harmonic-regression interpretation is the obvious candidate). Against Tier 1 it would need ≈ 73+ — disproportionate to the module's own honest scope.

**Solutions.** All present solutions complete and correct; the no-divide-by-sinx discipline in Solution 4 is exemplary.

**Proposed final lesson structure.**
1. **Radians, the unit circle and exact values** — Absorbs the existing definitions, table and reference-angle method; degree/radian conversion drills.
2. **Identities: Pythagorean, compound and double angle** — Derive compound-angle formulas, obtain double-angle and power-reduction as corollaries, derive the R-form.
3. **Trig equations and inverse trig functions** — General solutions from the circle, principal values, factorising equations — absorbs worked example 2.
4. **Waves and trig in calculus** — Amplitude/period/phase, derivatives and integrals with chain factors, small-angle approximations — absorbs worked example 3 and the seasonal model.
5. **Applied: seasonality and cycles in Python** — Harmonic regression computed on toy data, cyclical feature encoding, damped-cosine dynamics illustrated; doubles as the Tier 2 applied case with mark scheme.

**Notes.** Hub: /Users/arvindthandi/efds-study-platform/content/foundation-companion/trigonometry.html; registry /Users/arvindthandi/efds-study-platform/data/parts/module-fc-trigonometry.js. Note the badge row already says 'Optional extension' — the inventory tier and the page's self-description currently disagree; whichever is chosen, make them consistent.

## fc-vectors-matrices — Vectors and matrices
**Page:** `content/foundation-companion/vectors-matrices.html` · **status** reviewed · **tier** 1 (Tier 1 confirmed, but it is the shortest maths module (3,154 words) and pairs tightly with fc-linear-algebra; the two upgrades should be planned together so mechanics and ideas split cleanly (this module owns computation, the other owns concepts).)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 3,154 words, 1 quizzes with 5 questions, 4 worked-example headings, 6 collapsible solutions, 0 code blocks (0 runners), 1 problem set(s) (ps-vectors-matrices-1), 8 flashcards, 5 bank questions, 4 external resource links.

**Strengths.**
- The two running objects — portfolio weight vector and data matrix — are a genuinely good pedagogical spine; X w read as ‘the portfolio's whole daily history in one operation’ is exactly the right NumPy foreshadowing.
- Verification discipline is strong: the inverse is always checked by multiplying back to (det)I, and the applied example solves the same system by elimination AND by inverse, then substitutes into both original equations, then sanity-checks financially (heavier weight on the lower-return asset).
- Solution 6 (permutation matrix acting on rows from the left, columns from the right) teaches a real structural fact about non-commutativity rather than just exhibiting AB ≠ BA.
- The entrywise-product trap box is well-chosen and its dimension-check antidote (‘say the shapes aloud’) is actionable.
- Recognition rule maps triggers to tools cleanly (weighted sum → dot product; existence → determinant; repeated solves → inverse).

**Missing prerequisite explanations.**
- The transpose appears in the bridge (XᵀX, wᵀΣw, ‘that would need wᵀX-style shapes’ in a quiz explanation) but is NEVER defined on the page — a hard gap, since the follow-on page uses ᵀ constantly.
- No geometric account of the dot product (a·b = |a||b|cosθ, orthogonality) even though fc-linear-algebra's projection section depends on perpendicularity; a student meets ‘orthogonal’ there with no preparation.
- Summation notation Σ is used in the definition box without a link to where it is taught (sequences-series).

**Missing theory.**
- Transpose and its rules ((AB)ᵀ = BᵀAᵀ, symmetric matrices) — the single most consequential omission.
- 3×3 determinants and inverses; cofactor expansion is used once inside a rank check on the NEXT page without ever being taught.
- Gaussian elimination / row operations as a systematic method — systems are solved only by ad-hoc substitution on 2×2; nothing scales to 3×3.
- The singular case worked out: det = 0 leading to no solution vs infinitely many (stated in the definition box, never distinguished or exemplified).
- Matrices as linear transformations (rotation, scaling, shear pictures) — implicit in Solution 6, never made a concept.
- Linear combinations of vectors — the language the rank page needs, absent here.
- Special matrices: diagonal, triangular, permutation (used, unnamed) and their multiplication shortcuts.

**Missing derivations / proofs.**
- Why the 2×2 swap-negate-divide inverse formula works (one general multiplication, already present inside a quiz explanation — promote it to taught text).
- Determinant as area-scaling factor (gives det = 0 collapse its geometric meaning; currently ‘collapses information’ is asserted).
- Associativity/distributivity claimed in the definition box with no illustration; one 2×2 associativity check would do.
- Derivation of the inverse-solves-systems fact x = A⁻¹b from AA⁻¹ = I (currently just used).

**Missing worked examples.**
- A 3×3 system solved by elimination end-to-end (e.g. three assets, three constraints: full investment, target return, target beta).
- A singular system pair: same coefficient matrix, one b giving no solution, another giving a line of solutions.
- A transpose workout: compute XᵀX for the 3×2 data matrix already on the page — this single example would connect directly to the OLS bridge.
- A matrix-as-transformation example (rotate/scale a point, compose two transformations to see order matter geometrically).
- A transition-matrix / repeated-multiplication example (two-state Markov chain, foreshadowing eigenvalues on the next page).
- Angle between two return vectors via the cosine formula (foreshadows correlation).

**Missing applications.**
- The OLS formula is displayed twice but never even partially exercised — computing XᵀX and Xᵀy numerically here would make fc-linear-algebra's least-squares example land twice as hard.
- Input–output/economics linear systems named in Why-this-matters, never worked.
- Covariance matrix construction is deferred entirely to the next page — fine, but a forward pointer with shapes (why Σ is n×n symmetric) belongs here.

**Missing coding.**
- Zero code despite the page itself promising ‘X @ w and np.linalg.solve(A, b)’ in the bridge. Warranted: a NumPy coding lesson — arrays, @, .T, np.linalg.det/inv/solve, verifying every hand example on the page in six lines; a pyrunner reproducing the 3-day portfolio history.
- ≥5 coding bank questions (predict the shape/output of small NumPy snippets).

**Question gaps vs tier quota.** Current: 5 quiz + 5 bank + 6 practice = 16 questions, 1 problem set (ps-vectors-matrices-1, foundation, 28 marks), 8 flashcards. Tier 1 shortfalls: retrieval ~17 short, conceptual ~10 short (existing conceptual Qs are good but few), calculation ~7 short, interpretation ≥6 short, proof 5 short (0), coding 5 short (0), applied case ≥2 short, interview 1 short. No intermediate or exam problem set, no timed assessment, no cumulative test.

**Solutions.** Existing solutions are complete and self-checking; keep verbatim. The single foundation problem set needs an intermediate and an exam sibling; new 3×3/transpose material needs its own solution-backed questions.

**Proposed final lesson structure.**
1. **Vectors: arithmetic, dot products and geometry** — Dot product as weighted sum AND as |a||b|cosθ; norms, orthogonality, angle between return vectors; absorbs the simple example.
2. **Matrices and matrix multiplication** — Data-matrix picture, row-dot-column mechanics, dimension discipline, non-commutativity structurally (Solution 6 promoted); transformations view.
3. **The transpose and symmetric matrices** — Definition, (AB)ᵀ = BᵀAᵀ, XᵀX computed on the page's own data matrix, why covariance matrices are symmetric.
4. **Determinants and inverses** — 2×2 derived not decreed, det as area scaling, 3×3 by cofactors, verify-by-multiplication habit.
5. **Solving linear systems: elimination at scale** — Row operations, 3×3 systems, the singular trichotomy (unique / none / infinitely many) with worked examples of each.
6. **Vectors and matrices in NumPy** — Arrays, @, .T, np.linalg; recompute every hand result on the page; coding-task ladder and a shape-bug debugging task.
7. **Applied: portfolios, data matrices and repeated dynamics** — Target-return weights in three assets, XᵀX toward OLS, a two-state transition matrix iterated — the bridge into fc-linear-algebra.

**Notes.** Coordinate with the fc-linear-algebra upgrade: transpose and orthogonality must land here BEFORE that module's projection lesson; agree the boundary (mechanics here, rank/eigen/definiteness/projection there) to avoid duplication.

## y1-data-structures-and-algorithms — Data Structures and Algorithms
**Page:** `content/year-1/data-structures-and-algorithms.html` · **status** reviewed · **tier** 1 (Tier 1 correct, and the natural home for the deepest-module coding requirements (coding assignment + mini-project); question quotas should be rebalanced towards coding and correctness-proof types.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 4,127 words, 1 quizzes with 5 questions, 3 worked-example headings, 6 collapsible solutions, 3 code blocks (1 runners), 1 problem set(s) (ps-y1-data-structures-and-algorithms), 8 flashcards, 5 bank questions, 6 external resource links.

**Strengths.**
- Mini-lesson 1's million-element search example makes complexity visceral: predicted 1,000,000 vs at most 20 comparisons, with the ⌊log₂10⁶⌋+1 bound computed exactly (2¹⁹=524,288 ≤ 10⁶ < 2²⁰).
- Mini-lesson 2 traces merge sort on [7,2,9,4,3,8,6,1] with per-merge comparison counts — an honest hand-trace, not a hand-wave.
- Mini-lesson 3 runs Dijkstra by hand on a 5-vertex graph with the relaxation improvements shown (C improves B to 3, beating the direct 4), then verifies in code.
- The as-of price lookup case study (binary search over timestamps) is a genuinely quant-relevant application — exactly how tick databases answer 'price as of t'.
- All three worked examples are code-verified, and the page has 3 code blocks plus a runner.

**Missing prerequisite explanations.**
- The fc-python dependency must become an explicit bridging lesson or prerequisite lesson; currently a student weak in Python meets Dijkstra with defaultdicts and tuples unexplained
- Logarithms recap box for the complexity lesson

**Missing theory.**
- Python core (variables, conditionals, loops, functions) and collections/files/exceptions — three checklist topics with no on-page coverage (delegated to fc-python without an explicit bridge).
- Classes and object-oriented programming — checklist topic, zero coverage.
- The Python standard library — checklist topic, zero coverage (bisect, heapq, collections would fit the module's own examples).
- Hash tables/dictionaries — the most-used data structure in practice, absent despite 'arrays and lists' being covered; no average-O(1) lookup story.
- Stacks and queues (needed for BFS/DFS, which are also absent — only Dijkstra is taught).
- Recursion as a technique (merge sort is used without a recursion lesson).
- numpy/pandas/matplotlib — a full checklist topic ('data analytics libraries'), absent.
- Debugging and good programming practice — checklist topic, absent as content.

**Missing derivations / proofs.**
- Correctness argument for binary search (loop invariant) — the standard first algorithm proof, absent
- Merge sort recurrence T(n)=2T(n/2)+n solved to n log n (the count is asserted from the trace)
- Why comparison sorting cannot beat n log n (statement plus intuition, at minimum)
- Dijkstra's correctness invariant (why settling the nearest unsettled vertex is safe, and why negative edges break it)
- Average-case O(1) hash lookup argument once hash tables are added

**Missing worked examples.**
- A recursion trace (factorial/Fibonacci with call tree, then memoisation)
- A hash-collision example
- BFS on an unweighted graph contrasted with Dijkstra
- A quicksort trace with worst-case demonstration
- A class-design example (e.g. an OrderBook or Portfolio class)
- A numpy vectorisation example (loop vs vectorised timing)

**Missing applications.**
- An order-book/priority-queue application (heapq) — the natural finance application of the missing heap structure
- A pandas time-series application extending the as-of lookup case (merge_asof as the industrial version)

**Missing coding.**
- Ironically under-coded for a coding module: 3 code blocks, 1 runner. Every proposed lesson needs runners with small/medium/challenge/debugging tasks
- A coding assignment (implement and benchmark two sorts; implement Dijkstra with a heap) and a mini-project (as-of lookup engine over real price CSV) are required at the deep standard and fit existing material naturally

**Question gaps vs tier quota.** On hand: 5 quiz + 5 bank + ~6 practice = 16 plus one 30-mark problem set. Tier 1 quota ≈ ≥78 questions, 2 timed sets (have 0), 1 cumulative test (have 0). Shortfall ≈ 62. Coding quota should be raised well above the ≥5 floor (this is THE coding module: target ≥20 coding questions including debugging tasks); proof quota maps to correctness/invariant arguments (≥5 apt).

**Solutions.** Existing solutions are complete. New coding questions need the full ladder (task → expected output → solution → debugging variant) per §4's coding-lesson standard, which none of the current practice items follow.

**Proposed final lesson structure.**
1. **Python foundations for algorithms** — Bridging lesson from fc-python: functions, collections, files, exceptions — the working vocabulary the rest assumes.
2. **Objects, classes and program design** — New — OOP, the standard library tour (collections, bisect, heapq), debugging practice; closes three checklist topics.
3. **Complexity and computational thinking** — Absorbs Mini-lesson 1's analysis half; Big-O formally, growth-rate arithmetic, measuring vs reasoning.
4. **Searching and recursion** — Absorbs the rest of Mini-lesson 1; binary search with loop-invariant correctness proof, recursion traces, memoisation.
5. **Sorting** — Absorbs Mini-lesson 2; insertion/merge/quicksort, the recurrence solved, the n log n lower-bound intuition, stability.
6. **Core data structures: stacks, queues, hash tables and heaps** — New — the missing structures with an order-book heap application; average-case hash analysis.
7. **Graphs: representation, BFS and shortest paths** — Absorbs Mini-lesson 3; adjacency structures, BFS vs Dijkstra, correctness invariant, negative-edge failure.
8. **Numerical Python: numpy, pandas and matplotlib** — New — vectorisation, DataFrames, merge_asof extending the as-of case study; feeds the mini-project.

**Notes.** Registry part has 8 flashcards, 5 bank questions. The as-of lookup case study should survive verbatim as the seed of the mini-project.

## y1-introduction-to-data-science — Introduction to Data Science
**Page:** `content/year-1/introduction-to-data-science.html` · **status** reviewed · **tier** 1 (Tier 1 confirmed, with quota substitution: waive the proof quota, triple the coding quota, and make the mini-project (already drafted as the applied exercise) a first-class graded deliverable with a mark scheme.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 3,773 words, 1 quizzes with 5 questions, 2 worked-example headings, 6 collapsible solutions, 3 code blocks (1 runners), 1 problem set(s) (ps-y1-introduction-to-data-science), 8 flashcards, 5 bank questions, 6 external resource links.

**Strengths.**
- Honest platform-constraint handling: R/Tidyverse originals shown alongside runnable Python equivalents, framed explicitly as a professional skill ('same verbs, different accents'), with an R↔pandas reference table covering seven core tasks.
- The house-price EDA example (mean £287.9k vs median £180k, dropping the mansion moves the median 180→172.5 but the mean 287.9→177.5) is a memorable, fully verified robustness lesson; the r=0.997 revision-hours example computes all three sums by hand.
- Mini-lesson 3 teaches Git as a workflow with judgement (commit-message narration test, 'never commit what code can regenerate') rather than as command trivia, and the solution to the final_report_v3_REAL_final.docx scenario names three failures with fixes.
- The end-to-end applied exercise (Our World in Data life-expectancy vs GDP, repo-first, five commits, explicit missing-value rule) is a genuine miniature of the assessed coursework.
- Aggregation-error teaching (weighted vs unweighted group means, and why they coincide here) is exactly the kind of trap real data work hits.

**Missing prerequisite explanations.**
- The R-syntax leap: the page's only stated gate is Python level 1, but R pipelines appear with no R primer; the proposed lesson 1 must close this
- Descriptive statistics are re-derived where needed, which is adequate

**Missing theory.**
- Data visualisation has no lesson at all — 'Data visualisation with Tidyverse tools' is a checklist topic and a learning outcome, yet the page contains not a single chart or grammar-of-graphics concept. Largest single gap in the module.
- Joins/merges (relational data, keys, left vs inner) — required by the applied exercise ('join the two series on country and year') but never taught.
- Missing-data handling: mentioned once in the exercise, no typology (MCAR sketch, dropping vs imputing) or worked treatment.
- R programming fundamentals: vectors, data frames, functions in R — three checklist topics assumed rather than taught (the page teaches concepts through Python).
- Implementing basic statistical procedures in R (t.test, lm, cor.test) — checklist topic, absent.
- Data types, factors, dates and strings — the practical cleaning content that dominates real wrangling time.

**Missing derivations / proofs.**
- Not a proofs module; the honest equivalents are absent algorithmic explanations: how a join matches keys (and what rows silently disappear), why the median resists outliers (breakdown-point argument, one line), and Anscombe's quartet actually shown rather than name-checked.

**Missing worked examples.**
- A worked join with a deliberately mismatched key (country-name variants) showing dropped rows
- A wide→long pivot executed on real data (currently only described)
- A ggplot2/matplotlib chart built layer by layer with a critique pass
- A messy-CSV cleaning walkthrough (type coercion, sentinel values, duplicates — the January double-count from the commit-message exercise deserves to be worked, not just mentioned)
- A full Git session transcript including a merge conflict and its resolution

**Missing applications.**
- A finance-flavoured wrangling example (returns from prices, resampling) to match the platform's quant orientation
- Chart-critique exercise: same data, misleading vs honest axes

**Missing coding.**
- Only 3 code blocks and 1 runner; every lesson needs the full coding-lesson ladder (starter code → expected output → small/medium/challenge tasks → debugging task)
- A pandas track is essential since the runner executes Python; R code must always appear as read-and-explain with expected output
- A plotting lesson needs matplotlib runners (text-based table/summary fallbacks where the runner cannot render images — verify pyrunner plotting support before authoring)

**Question gaps vs tier quota.** On hand: 5 quiz + 5 bank + 6 practice = 16 questions plus one problem set. Tier 1 quota ≈ ≥78 questions, 2 timed sets (have 0), 1 cumulative test (have 0). Proof quota should be waived (not apt) and transferred to coding: the ≥5 coding quota should be raised to ≥15 for this module. Shortfall ≈ 60 questions.

**Solutions.** Existing solutions are strong, including the honest 'here they agree, but only because group sizes are equal' subtlety. The coursework-style tasks need model answers with mark schemes, which do not yet exist.

**Proposed final lesson structure.**
1. **Programming fundamentals: R and Python side by side** — Vectors/data frames, functions, style; reading R fluently while running Python; RStudio orientation.
2. **Version control with Git and GitHub** — Absorbs Mini-lesson 3's Git half; full workflow including branches, merge conflicts, and a repo-hygiene checklist.
3. **Reading and cleaning data** — Types, dates, strings, duplicates, sentinel values, missing-data rules; tidy-data principles absorbed from Mini-lesson 1.
4. **Wrangling: verbs, joins and reshaping** — Absorbs the rest of Mini-lesson 1; adds joins with key-mismatch traps, pivots on real data, grouped summaries with weights.
5. **Exploratory data analysis** — Absorbs Mini-lesson 2; robust summaries, Anscombe shown, outlier policy, correlation caveats.
6. **Data visualisation** — New — grammar of graphics, chart choice, building a chart in layers, honest-axes critique; the module's biggest current hole.
7. **Statistical procedures in R and Python** — t-tests, correlation tests and lm/ols on real data, connecting to Probability and Statistics.
8. **Reproducible reports and data storytelling** — Absorbs the rest of Mini-lesson 3; Markdown/Quarto discipline, the five-part story structure, and the assessed-style capstone absorbed from the applied exercise.

**Notes.** Registry part has 8 flashcards, 5 bank questions. The mini-project should reuse the existing OWID exercise rather than invent a new one.

## y1-macroeconomics-1 — Macroeconomics 1
**Page:** `content/year-1/macroeconomics-1.html` · **status** reviewed · **tier** 1 (Tier 1 correct — the checklist is the widest of the Year 1 economics modules (14 topics), which is why 8 lessons rather than 7.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 3,930 words, 1 quizzes with 5 questions, 3 worked-example headings, 6 collapsible solutions, 0 code blocks (1 runners), 1 problem set(s) (ps-y1-macroeconomics-1), 9 flashcards, 5 bank questions, 6 external resource links.

**Strengths.**
- Mini-lesson 1 solves the Solow steady state cleanly (s/(n+δ)=4 with α=1/3) and compares against the golden rule — the right two computations for a first pass.
- Mini-lesson 2 works a complete IS-LM-style equilibrium with a central-bank-set interest rate (the modern 'updated IS-LM' treatment), computing the multiplier and both a fiscal (ΔG=+3) and a monetary (r 0.05→0.08) experiment on the same model.
- Mini-lesson 3 runs the Phillips curve with adaptive expectations year by year, including the disinflation cost of undoing the boom — accelerationism taught by arithmetic rather than assertion.
- The cross-country income case study connects Solow directly to the 'why are some countries so much richer?' data question.
- ps-y1-macroeconomics-1 exists at the standard 30-mark level.

**Missing prerequisite explanations.**
- Cobb-Douglas exponent manipulation (k^{1/3}, solving k*=(s/(n+δ))^{1/(1−α)}) is used without a bridge to exponents-logs; one recap box needed
- Growth rates vs levels and log-approximation conventions never established despite being load-bearing for Solow arithmetic

**Missing theory.**
- National accounts and measurement — two checklist topics (aggregate variables; national accounts) with no lesson: GDP three ways, real vs nominal, deflators, unemployment definitions.
- Consumption and saving as behaviour (consumption function foundations, saving decisions) — checklist topic, only an embedded C function in IS-LM.
- Labour markets and unemployment — checklist topic, no lesson (wage/price setting, natural rate as an equilibrium object rather than a Phillips-curve parameter).
- The AS-AD model — checklist topic, entirely absent; the Phillips curve floats without its AS foundation.
- Nominal money growth and interest rates (Fisher relation) — checklist topic, absent.
- Expectations, risk and links to financial markets — checklist topic, absent (term structure/expectations hypothesis at first-year level).
- Recessions and crises: causes and prevention — checklist topic, only touched via the case study.

**Missing derivations / proofs.**
- Steady state existence/uniqueness argument for Solow (why sk^α and (n+δ)k must cross once)
- Golden-rule condition f'(k)=n+δ derived by maximising steady-state consumption (currently the comparison is asserted numerically)
- The Keynesian multiplier 1/(1−c₁) derived from the equilibrium condition rather than computed once
- Balanced-growth implications with technology growth g (the model is presented without g)
- Okun's-law and Phillips-curve links stated as an integrated AS-AD story

**Missing worked examples.**
- A GDP accounting example (compute GDP three ways from a small economy's flows; real vs nominal with a deflator)
- A convergence calculation (two countries, same parameters, different initial k — how fast do they close the gap?)
- A Solow experiment with a saving-rate change traced dynamically over several periods
- An AS-AD shock analysis (oil shock: output and inflation together)
- A Fisher-equation calculation linking money growth, inflation and nominal rates
- A term-structure/expectations example connecting policy rates to long rates

**Missing applications.**
- A reading-the-data task: pull UK GDP, inflation and unemployment series and identify the Phillips correlation (or its absence) by decade
- A crisis application: apply the leverage arithmetic from Big Issues to the recession-prevention topic

**Missing coding.**
- One pyrunner; add a Solow simulation runner (iterate k_{t+1}), a multiplier experiment runner, and a Phillips-dynamics runner — macro dynamics are the natural coding surface here, ≥5 coding questions apt

**Question gaps vs tier quota.** On hand: 5 quiz + 5 bank + ~6 practice = 16 plus one 30-mark problem set. Tier 1 quota ≈ ≥78 questions, 2 timed sets (have 0), 1 cumulative test (have 0). Shortfall ≈ 62 questions. The seven untaught checklist topics mean retrieval/conceptual stock cannot even be written until the theory lessons exist.

**Solutions.** Existing solutions are complete and verified; the year-by-year Phillips iteration is exemplary. Gap is coverage, not quality.

**Proposed final lesson structure.**
1. **Measuring the macroeconomy** — New — GDP three ways, real vs nominal, price indices, unemployment measurement; growth-rate and log conventions.
2. **Economic growth: the Solow model** — Absorbs Mini-lesson 1; adds dynamics, golden rule derived, technology growth, convergence, and the rich-vs-poor case study.
3. **Consumption, saving and investment** — New — the consumption function, saving behaviour, investment and interest rates; builds the parts IS-LM assembles.
4. **Short-run equilibrium: the updated IS-LM model** — Absorbs Mini-lesson 2; multiplier derived, fiscal and monetary experiments, the central-bank reaction framing.
5. **Labour markets and unemployment** — New — wage and price setting, the natural rate, why unemployment persists.
6. **AS-AD, the Phillips curve and inflation** — Absorbs Mini-lesson 3; AS derived from the labour market, adaptive vs anchored expectations, disinflation costs.
7. **Money, expectations and financial markets** — New — Fisher relation, money growth and interest rates, expectations and the term structure at first-year level.
8. **Policy, recessions and crises** — Monetary and fiscal policy in the assembled model; recession case studies and prevention; absorbs crisis threads.

**Notes.** Registry part has 9 flashcards, 5 bank questions. Current page teaches 3 of 14 checklist topics in depth — the largest topic-coverage gap of the nine modules audited.

## y1-mathematical-foundations — Mathematical Foundations
**Page:** `content/year-1/mathematical-foundations.html` · **status** reviewed · **tier** 1 (Tier 1 clearly correct — this is the load-bearing module of the whole degree and the interview-heaviest subject. A strong candidate for deepest-module treatment (≥75 bank questions, 3 graded sets, timed mock, coding assignment, mini-project); the portfolio-optimisation project link already exists as the mini-project anchor.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 3,237 words, 1 quizzes with 5 questions, 3 worked-example headings, 6 collapsible solutions, 2 code blocks (1 runners), 1 problem set(s) (ps-y1-mathematical-foundations), 10 flashcards, 5 bank questions, 6 external resource links.

**Strengths.**
- Three genuinely rigorous mini-lessons: linear independence/rank (the a=2,b=1 dependence check for v3=2v1+v2), eigenvalues (characteristic polynomial λ²−7λ+10 with trace/determinant sanity checks taught as a habit), and gradients/Hessians/convexity (stationary point (11/7, 6/7) with the minimum value −37/7 computed over a common denominator).
- Every worked example is Python-verified with expected-output blocks, and there is a live pyrunner computing 2×2 eigenvalues from trace and determinant.
- The covariance-matrix applied case study is excellent: 50/50 portfolio variance 0.0415, minimum-variance weight w*=0.766 derived by differentiation, eigenvalues of Σ certifying positive definiteness — it makes the module's point (finance is linear algebra) concretely.
- ps-y1-mathematical-foundations is a well-built 30-mark set walking all three strands, including logic/sets, a perpetuity as geometric series, Sylvester's criterion, and Taylor for ln(1.05).
- Common-mistakes box is diagnostic, not decorative — each trap names its mistake-pattern id and gives a concrete counterexample (det H>0 with a maximum).

**Missing prerequisite explanations.**
- Matrix arithmetic and inversion are assumed cold from fc-vectors-matrices; a bridging recap lesson is needed since the module jumps straight to independence
- Partial differentiation is used in Mini-lesson 3 with only one parenthetical explanation

**Missing theory.**
- Set theory, logic and proof technique (contrapositive, converse, counterexample) — a checklist topic examined in the problem set but never taught on the page.
- Number systems and the reals: fields, rationals vs irrationals, completeness/supremum — checklist topic with zero coverage.
- Sequences, series and convergence: the ε–N definition appears only as one line in the Key definitions box; no limit laws, no monotone convergence, no convergence tests.
- Span, subspaces, basis and dimension — rank is taught but the surrounding subspace language is absent.
- Diagonalisation and the spectral facts for symmetric matrices (orthogonal eigenvectors are remarked on in a solution but never developed).
- Taylor's Theorem as a theorem (remainder term, one-variable and multivariable statements) — currently one display equation inside the convexity definition box.
- Probability axioms and counting — 'Foundations of probability theory' is a checklist topic; the page contains no probability theory at all outside the case study.

**Missing derivations / proofs.**
- Proof that row rank equals column rank (asserted 'the two counts always agree').
- ε–N proofs of at least the sum and product limit laws, and a proof that convergent sequences are bounded (the problem set already quotes this statement).
- Derivation of the 2×2 eigenvalue formula from trace/determinant, and proof that eigenvalues of symmetric matrices are real with orthogonal eigenvectors (2×2 case suffices).
- Proof that a positive-definite Hessian implies a strict local minimum via the second-order Taylor expansion (currently asserted).
- Proof that convexity makes every stationary point a global minimum.
- General n-asset minimum-variance derivation via a Lagrangian — the case study does only the 2-asset calculus special case.

**Missing worked examples.**
- Gaussian elimination on a 3×3 system (rank found by elimination rather than inspection)
- A 3×3 eigenvalue problem (everything on the page is 2×2)
- An ε–N convergence proof worked in full
- A Taylor approximation with an explicit remainder bound
- A quadratic-form sign analysis that is indefinite (saddle) in an economics setting
- A counting/axioms probability example (currently none)

**Missing applications.**
- PCA on a real 3-asset covariance matrix (promised by the eigenvalue lesson's intuition but never executed)
- OLS as projection / invertibility of XᵀX — the page cites (XᵀX)⁻¹Xᵀy as motivation but never shows a rank-deficient regression failing
- Log-return vs simple-return Taylor argument (appears only in the problem set, not the teaching text)

**Missing coding.**
- Only 2 code blocks and 1 runner exist; needs a numpy linear-algebra strand (solve, matrix_rank, eigvalsh, definiteness checks) with tasks/debugging per the coding-lesson standard
- A gradient-descent-on-a-convex-quadratic runner would tie the calculus strand to ML

**Question gaps vs tier quota.** On hand: 5 quiz + 5 bank + 6 practice = 16 questions plus one 30-mark problem set. Tier 1 quota: ≥25 retrieval + ≥15 conceptual + ≥15 calculation + ≥8 interpretation + ≥5 proof + ≥5 coding + ≥3 applied case + ≥2 interview ≈ ≥78 questions, 2 timed problem sets (have 0), 1 cumulative module test (have 0). Shortfall ≈ 60+ questions, both timed sets and the test. Proof-type questions currently: 0 on-page (2 show-that parts in the PS).

**Solutions.** Existing solutions are exemplary (every algebraic step, rules named, arithmetic verified) — the gap is volume, not quality. New question stock must match this standard; nothing existing needs rewriting.

**Proposed final lesson structure.**
1. **Logic, sets and the language of proof** — Quantifiers, implication/converse/contrapositive, set operations, proof by counterexample and induction — the standard of rigour for the module.
2. **Number systems and the real line** — Rationals, irrationals, fields, completeness and suprema; why the reals are the right home for analysis.
3. **Sequences, series and convergence** — ε–N definition, limit laws with proofs, monotone convergence, geometric and harmonic series; present values as convergent series.
4. **Matrices, linear systems and Gaussian elimination** — Bridging lesson: matrix algebra, inverses, solving systems by elimination — the mechanics everything else assumes.
5. **Linear independence, span, subspaces and rank** — Absorbs Mini-lesson 1; adds basis, dimension, rank via elimination, and the rank theorem with proof; collinearity in regression.
6. **Eigenvalues, eigenvectors and diagonalisation** — Absorbs Mini-lesson 2; adds 3×3 examples, diagonalisation, symmetric-matrix spectral facts with 2×2 proofs, and PCA on a covariance matrix.
7. **Gradients, Hessians and Taylor's Theorem** — Absorbs the first half of Mini-lesson 3; partial derivatives from first principles, multivariable Taylor with remainder, error bounds.
8. **Quadratic forms, convexity and optimisation** — Absorbs the rest of Mini-lesson 3; definiteness tests with proofs, convexity ⇒ global minimum proved, n-asset minimum-variance via Lagrangian.
9. **Probability foundations and mathematical modelling** — Axioms, counting, conditional probability and independence; the translate-an-economics-question-into-mathematics discipline, absorbing the portfolio case study.

**Notes.** The existing page converts naturally into the module hub with almost no loss; all three mini-lessons expand cleanly into lessons 5, 6, 7–8. Registry part /Users/arvindthandi/efds-study-platform/data/parts/module-y1-mathematical-foundations.js has 10 flashcards, 5 bank questions, single overview lesson entry.

## y1-microeconomics-1 — Microeconomics 1
**Page:** `content/year-1/microeconomics-1.html` · **status** reviewed · **tier** 1 (Tier 1 correct — core economics with a full calculation/derivation surface feeding Micro 2 and Industrial Organisation.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 3,944 words, 1 quizzes with 5 questions, 3 worked-example headings, 4 collapsible solutions, 0 code blocks (1 runners), 1 problem set(s) (ps-y1-microeconomics-1), 8 flashcards, 5 bank questions, 6 external resource links.

**Strengths.**
- Mini-lesson 1 derives the Cobb-Douglas MRS from marginal utilities step by step (power rule shown, division worked) and solves the concrete problem u=x^½y^½, px=2, py=4, m=120.
- Mini-lesson 2 does the full monopoly chain — TR=100Q−2Q², MR=100−4Q by the power rule, competitive benchmark, deadweight loss — with the linear-demand double-slope fact flagged.
- Mini-lesson 3 finds Nash equilibrium by best-response enumeration on a clean 2×2 pricing game, the right method to teach first.
- The £5-unit-tax incidence case study is a proper applied policy calculation.
- ps-y1-microeconomics-1 exists at the standard 30-mark level.

**Missing prerequisite explanations.**
- Partial derivatives and the chain rule are used at speed; a bridge box to Mathematical Foundations lesson 7 is needed
- Elasticity needs defining before the incidence case uses it

**Missing theory.**
- The firm's cost side: production functions, marginal/average cost, supply curves — 'The firm and its customers' and 'Markets with many buyers and sellers' checklist topics have no lesson; MC=20 appears by fiat.
- Household labour supply — checklist topic, zero coverage (income vs substitution effects on work hours).
- Market failure taxonomy: externalities, public goods, information problems — 'Market success and market failure' topic untaught.
- Elasticity as a concept (own-price, income, cross) — used implicitly in tax incidence but never defined or taught.
- The Lagrangian method — the module is titled around constrained optimisation but the consumer problem is solved only by MRS=price-ratio substitution; the Lagrangian bridge to Mathematical Foundations is absent.
- Institutional design/'game rules' topic — untaught.
- Model critique: strengths and limitations — checklist topic with no dedicated treatment.

**Missing derivations / proofs.**
- General Cobb-Douglas demand x*=αm/px derived once, so the worked example becomes a special case
- The Lerner condition (P−MC)/P=1/|ε| derived from profit maximisation
- Deadweight-loss triangle area derived rather than computed numerically
- Tax-incidence split as a function of relative elasticities, derived
- Existence/uniqueness discussion for Nash equilibrium in 2×2 games (and what happens with no pure-strategy equilibrium — mixed strategies at least demonstrated on matching pennies)

**Missing worked examples.**
- A corner-solution consumer problem (perfect substitutes)
- A labour-supply choice worked with a wage change decomposed into income and substitution effects
- A perfectly competitive firm's shutdown/supply decision
- An externality with Pigouvian tax computation
- A mixed-strategy equilibrium computation
- Price discrimination (third-degree) worked numerically

**Missing applications.**
- Auction/market-design vignette to honour the 'game rules and institutional design' topic
- A platform/competition-policy application connecting market power to current policy

**Missing coding.**
- One pyrunner (case study); add runners for demand/equilibrium solving with sympy-free numerics, best-response computation on payoff matrices, and a tax-incidence slider-style parameter sweep — micro is well-suited to light computation, ≥5 coding questions apt

**Question gaps vs tier quota.** On hand: 5 quiz + 5 bank + only 4 practice questions (2+1+1 — the thinnest practice count of the nine modules) = 14 plus one problem set. Tier 1 quota ≈ ≥78 questions, 2 timed sets (have 0), 1 cumulative test (have 0). Shortfall ≈ 64 questions; proof/derivation-type currently 0.

**Solutions.** The 4 existing solutions are complete. Note inventory records solutionBlocks:4 vs siblings' 6 — practice volume, not solution quality, is the issue.

**Proposed final lesson structure.**
1. **Preferences, constraints and the consumer's problem** — Absorbs Mini-lesson 1; adds the Lagrangian, general Cobb-Douglas demand derivation, and corner solutions.
2. **Demand, elasticity and household labour supply** — New — elasticities defined and computed; labour supply with income/substitution decomposition.
3. **The firm: production, costs and supply** — New — cost curves from technology, profit maximisation, the competitive firm's supply and shutdown.
4. **Market power and pricing** — Absorbs Mini-lesson 2; Lerner rule derived, price discrimination, monopoly welfare cost.
5. **Competitive equilibrium and welfare** — New — supply meets demand, surplus, the welfare theorems informally, when markets succeed.
6. **Game theory and strategic interaction** — Absorbs Mini-lesson 3; dominance, Nash, social dilemmas, mixed strategies, institutional-design examples.
7. **Market failure and government intervention** — Absorbs the tax-incidence case; externalities, public goods, incidence derived via elasticities, policy evaluation and model critique.

**Notes.** Registry part has 8 flashcards, 5 bank questions. The missing firm-side lesson (3) is the biggest conceptual hole: pricing is currently taught before costs exist.

## y1-probability-and-statistics — Probability and Statistics
**Page:** `content/year-1/probability-and-statistics.html` · **status** reviewed · **tier** 1 (Tier 1 correct; alongside Mathematical Foundations this is the other deepest-module candidate — the VaR-engine project link already anchors the mini-project requirement.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 3,321 words, 1 quizzes with 5 questions, 3 worked-example headings, 6 collapsible solutions, 1 code blocks (1 runners), 1 problem set(s) (ps-y1-probability-and-statistics), 9 flashcards, 5 bank questions, 6 external resource links.

**Strengths.**
- Mini-lesson 2's fund example is outstanding teaching: the same data rejects H0 under z (p≈0.0455) and fails to reject under t35 (interval −0.012 to 1.612), with the honest conclusion '36 observations cannot settle the question'.
- The MLE mini-lesson derives p̂=k/n in full — log-likelihood, both differentiation rules named, concavity check via ℓ''(p) — and attaches a standard error and interval, exactly the deep-standard shape.
- The CLT dice simulation runner (20,000 samples, sd 0.3100 vs theory 0.3118) is a genuine computational verification, and the VaR backtest case study (P(X≥7)=0.0137 under Binomial(250, 0.01)) previews the Kupiec test with a live runner.
- Common-mistakes box directly targets the two classic misreadings (CI coverage, p-value) plus the missing-√n error, each tagged with a pattern id.
- ps-y1-probability-and-statistics is a strong 30-mark set: density f(t)=kt worked from normalisation, rival-estimator efficiency comparison, t-interval and test connected, regression from summary sums, Bernoulli MLE derivation.

**Missing prerequisite explanations.**
- Integration is a stated prerequisite but the page never demonstrates a probability integral before the problem set demands three of them
- Counting/combinatorics behind the binomial coefficient is assumed (used in the case study runner)

**Missing theory.**
- Probability distributions as a topic: no systematic treatment of Bernoulli, binomial, Poisson, uniform, exponential or normal on the page — the first checklist topic has no lesson.
- Continuous random variables, pdf/cdf and expectation as integrals (the problem set requires integrating a density; the page never teaches it).
- Joint distributions, covariance, independence of random variables — needed for the Var(X̄) proof and for correlation, entirely absent.
- Law of large numbers (never stated, though 'averaging washes out noise' gestures at it).
- Type I/II errors and power: named in Key definitions, but no theory, no power calculation anywhere.
- Correlation and simple linear regression: two checklist topics that exist only as formula-table rows and one EDA cross-reference — no lesson.
- Properties of estimators (bias/efficiency/consistency) — tested in the problem set (Q3) but taught nowhere.

**Missing derivations / proofs.**
- Proof of E[X̄]=μ and Var(X̄)=σ²/n (stated with a one-line parenthesis; the linearity and independence steps deserve display).
- Weak LLN via Chebyshev's inequality (Chebyshev itself absent).
- CLT proof sketch via moment-generating functions for the Bernoulli case, honest about what is asserted.
- OLS slope/intercept derivation by minimising the sum of squares (the formulas are tabled but never derived).
- Normal MLEs μ̂ and σ̂² derived (currently stated as fact in a practice question).
- Why (X̄−μ)/(s/√n) follows t with n−1 degrees of freedom — at least the degrees-of-freedom intuition and the s²-independence assertion.

**Missing worked examples.**
- A binomial and a Poisson probability computation (none on page)
- A continuous-density example: find k, P(T>1), E[T] by integration (this exact task appears in the problem set with no teaching antecedent)
- A two-sample or proportion test (all testing is one-sample mean)
- A power calculation (probability of detecting μ=0.5 at n=36)
- A full regression example from raw data with residual inspection
- A covariance/portfolio expectation example linking to Mathematical Foundations

**Missing applications.**
- Sharpe-ratio inference treated systematically (the fund example begs for the general n-needed-to-detect calculation)
- Correlation of asset returns and diversification (natural bridge to the portfolio case in maths foundations)
- A/B testing framing of two-sample tests for the data-science strand

**Missing coding.**
- Needs a simulation strand per lesson (LLN convergence plot, CI coverage experiment — 'watch 95% of intervals cover', permutation test), with tasks and debugging exercises; currently 1 code block + 1 runner
- scipy.stats vocabulary (pdf/cdf/ppf) for the tables the page currently hard-codes

**Question gaps vs tier quota.** On hand: 5 quiz + 5 bank + 6 practice = 16 questions plus one 30-mark problem set. Tier 1 quota ≈ ≥78 questions plus 2 timed sets (have 0) and 1 cumulative test (have 0). Shortfall ≈ 60+ questions; proof-type currently 0 on-page; coding questions 0 despite two runners.

**Solutions.** All 6 practice solutions and the PS solutions are complete and step-named. The Φ values used (0.84134, 0.97725) are correct. Gap is volume only.

**Proposed final lesson structure.**
1. **Random variables and discrete distributions** — pmf, cdf, expectation and variance; Bernoulli, binomial, Poisson with full E/Var derivations and finance examples.
2. **Continuous distributions and the normal** — Densities as integrals, uniform/exponential/normal, standardisation and the z-table, quantiles; the f(t)=kt style worked in full.
3. **Joint behaviour: covariance, correlation and independence** — Joint distributions, linearity of expectation, variance of sums, portfolio mean/variance as the running application.
4. **Sampling distributions and the law of large numbers** — Absorbs Mini-lesson 1's first half; Chebyshev, LLN proof, standard error, simulation lab.
5. **The Central Limit Theorem** — Absorbs the rest of Mini-lesson 1; statement, MGF proof sketch, accuracy and failure modes (dependence, heavy tails), dice and returns simulations.
6. **Point estimation and maximum likelihood** — Absorbs Mini-lesson 3; bias/efficiency/consistency with proofs, Bernoulli and normal MLEs derived, invariance remark.
7. **Confidence intervals and hypothesis tests** — Absorbs Mini-lesson 2; z and t procedures, p-values, Type I/II errors and power computed, proportion tests.
8. **Correlation and simple linear regression** — OLS derived by minimisation, interpretation, R², inference on the slope, regression-vs-causation; launch pad for Econometrics 1.

**Notes.** Existing page becomes the hub. The three mini-lessons map to lessons 4–5, 7 and 6 respectively and lose nothing. Registry part has 9 flashcards, 5 bank questions.

## y2-corporate-finance-and-capital-markets — Corporate Finance and Capital Markets
**Page:** `content/year-2/corporate-finance-and-capital-markets.html` · **status** complete · **tier** 1 (Reference module, contentStatus complete. Audit is against the deepest-module standard, not a rebuild.)

**Current inventory.** 9 page(s) (8 dedicated lesson pages, 8 registry lesson entries), 37,361 words, 10 quizzes with 52 questions, 32 worked-example headings, 44 collapsible solutions, 9 code blocks (8 runners), 3 problem set(s) (ps-portfolio-capm, ps-tvm-bonds, y2-corporate-finance-and-capital-markets-ps1), 14 flashcards, 7 bank questions, 22 external resource links.

**Strengths.**
- Eight lessons in the full 22-section shape (verified on lesson-06), 37,361 words, 52 quiz questions, 8 pyrunners — the most code-instrumented finance module on the platform.
- Assessment stack is exemplary: ps1 (40 marks/90 min) plus two 25-mark sheets (ps-tvm-bonds with a fully amortised loan computed to the penny — balance £9,263.72 after 12 payments — and ps-portfolio-capm), all with M/A mark schemes and four-decimal discount-factor discipline stated in the brief.
- Duration question compares the linear approximation against the exact reprice (101.3745) and names convexity — exactly the interpretive layer the standard asks for.
- The efficiency-test material teaches the joint-hypothesis problem and data-snooping honestly (ps1 Q5, mark scheme B marks) — rare at this level.
- Coherent finance pipeline: returns → moments → frontier → CAPM → efficiency → Python analytics with Sharpe and max drawdown.

**Missing prerequisite explanations.**
- A geometric-series refresher inline where annuity/perpetuity formulas are derived (currently assumed from the Foundation Companion).
- Covariance/correlation refresher at the start of the portfolio lessons for students arriving weak from Probability and Statistics.

**Missing theory.**
- Term structure of interest rates: spot vs forward rates, bootstrapping — a capital-markets module without a yield-curve lesson section is incomplete.
- Capital structure basics (Modigliani-Miller at least stated) if the syllabus's 'corporate finance' half is to be more than TVM — check against the official syllabus; if MM is out of scope, note it explicitly on the hub.
- Convexity as a formula (named in solutions but never defined and derived).

**Missing derivations / proofs.**
- CAPM derived from mean-variance equilibrium (two-fund separation → market portfolio → SML); lesson 6 states beta pricing without the equilibrium argument — the biggest proof-layer gap.
- Minimum-variance frontier with two assets derived by calculus is present in assessments but the general matrix-form frontier and the tangency portfolio are not derived anywhere.
- Macaulay/modified duration as the price-yield derivative, with the approximation error characterised (convexity term).
- Growing-perpetuity formula convergence condition (used in ps1 Q1c, derivation location unclear on hub — verify and add if absent).

**Missing worked examples.**
- A bootstrapped two-period spot curve and one forward rate computed by hand.
- A three-asset portfolio variance computed via the full covariance matrix (current examples stop at two assets).
- A worked event-study miniature for the efficiency lesson (abnormal returns around an announcement).

**Missing applications.**
- A real-market applied case using downloaded index data in the Python lesson framework (current pipelines run on constructed prices).
- A corporate decision application (project appraisal with the WACC intuition) linking NPV machinery to firm decisions.

**Missing coding.**
- Graded coding assignment: build the lesson-8 analytics pipeline into a function library (returns, Sharpe, drawdown, beta estimation by regression) with tests against the ps1 Q6 numbers.
- Mini-project: three-asset efficient frontier and SML scatter from real monthly data, with a written interpretation section and rubric.

**Question gaps vs tier quota.** Quiz 52 + lesson practice ≈44 + three graded sets + 2 timed exams meet most volume quotas, but: bank questions 7 vs ≥75 deepest-module target (retrieval quota ≥25 unmet; flashcards 14); proof-type questions ≈0 vs ≥5; interview items not present as bank entries vs ≥2; no cumulative module test distinct from the 60-min timed assessment; no graded coding assignment; no marked mini-project brief.

**Solutions.** No weak solutions found; the mark schemes are the platform's best. Maintain the four-decimal intermediate-value convention in all new material.

**Proposed final lesson structure.**
1. **Keep lessons 1-8 as they stand** — No rebuild.
2. **Proof appendices to lessons 3, 5 and 6** — Duration-as-derivative and convexity; matrix frontier and tangency; CAPM from mean-variance equilibrium.
3. **Optional lesson 9: The yield curve** — Spot/forward rates and bootstrapping — only if the official syllabus includes term structure; otherwise fold a section into lesson 3.

## y2-databases-and-cloud-computing — Databases and Cloud Computing
**Page:** `content/year-2/databases-and-cloud-computing.html` · **status** reviewed · **tier** 1 (Confirmed Tier 1, with the caveat that the proof-question quota should be read as schema-design/normalisation reasoning exercises (functional-dependency arguments) rather than mathematical proofs, and the coding quota read at double weight — this is the platform's most coding-native Year 2 module.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 4,195 words, 1 quizzes with 5 questions, 3 worked-example headings, 6 collapsible solutions, 2 code blocks (1 runners), 1 problem set(s) (ps-y2-databases-and-cloud-computing), 10 flashcards, 5 bank questions, 6 external resource links.

**Strengths.**
- Lesson 1 normalises a realistic flat trades spreadsheet — the right teaching vehicle, since students meet the pathology before the cure.
- Lesson 2 uses Python's stdlib sqlite3 so every query is genuinely runnable with zero setup, and the page states every number was run and verified.
- Lesson 3's cloud-cost worked example (VM £0.10/h × 6h × 20 days, 250GB at £0.023/GB-month, 40GB egress at £0.09/GB) turns cloud pricing into checkable arithmetic.
- The applied exercise — full CSV→SQLite→query→back-to-pandas round trip in one session using nothing beyond the standard library — is a complete, honest lab.
- 4 def boxes and a method box; ps-y2-databases-and-cloud-computing (30 marks/60 min) exists.

**Missing prerequisite explanations.**
- Set-theory vocabulary (tuples, relations, Cartesian product) that makes the relational model 'relational' — one short block would do.
- File-format basics (CSV pitfalls, encodings, types) before the round-trip exercise.
- Python-environment note for connecting to client-server databases (drivers, connection strings) as opposed to sqlite3.

**Missing theory.**
- Normal forms taught formally: functional dependencies, 1NF→3NF/BCNF with decomposition rules — the checklist names normal forms; the current lesson normalises by instinct rather than by definition.
- ER modelling / schema design as a discipline (entities, relationships, cardinality → tables).
- Join semantics in full: inner vs left/right/full outer, semi/anti joins, and NULL behaviour — 'Joins' is its own checklist topic.
- Indexing and query performance (why a query is slow; B-tree intuition; EXPLAIN).
- Transactions and ACID vs eventual consistency — the conceptual hinge between the SQL and NoSQL halves; currently absent.
- NoSQL taxonomy done properly: key-value, document, column-family, graph, and when each wins — 'when to use them' is on the checklist.
- R connectivity — the checklist says 'from R and Python'; R is absent.
- Cloud service models (IaaS/PaaS/SaaS), object vs block storage, and the outsourced-compute topic beyond the cost example.

**Missing derivations / proofs.**
- Not a proofs subject; the equivalent rigour layer is: formal FD-based normalisation arguments (show a decomposition is lossless), a worked demonstration that a bad schema produces update/insert/delete anomalies, and a query-plan reasoning exercise. All three are currently missing.

**Missing worked examples.**
- A BCNF decomposition worked from a stated FD set, with the lossless-join check.
- An outer-join example where row counts change and NULLs appear — with the counts explained.
- A window-function/aggregation example (running P&L per account) at the level the trades data invites.
- An index-vs-no-index timing comparison on a generated 100k-row table.
- A document-store modelling example (the same trades data as JSON documents) contrasted with the relational schema.
- A cloud sizing decision comparing on-demand vs reserved pricing over a year.

**Missing applications.**
- A finance-flavoured analytics application: tick/trade data warehouse mini-case (schema, load, aggregate to daily bars) — the natural EFDS application.
- An unstructured-data application (storing and querying filings or news text) tying to Year 3 text mining.

**Missing coding.**
- Expand from 2 pyrunners to per-lesson runnable SQL-in-Python blocks; add a graded coding assignment (design a schema from a messy CSV, load, index, and answer five analytical questions) and a mini-project (the tick-data warehouse case).

**Question gaps vs tier quota.** Current: 5 quiz + 5 bank + 6 on-page practice + 1 problem set (30 marks) ≈ 22 items; 0 timed. Tier 1 quota ≈78 bank questions with the coding quota heavily weighted (SQL-writing questions with expected result sets shown) plus 2 timed sets and a cumulative test. Net gap ≈ 56 bank questions (of which ≥15 should be write-this-query items), timed sets, module test, one further problem set on design/normalisation.

**Solutions.** Existing solutions are complete. SQL solutions must show the expected result table, not just the query — otherwise they are unverifiable by the reader.

**Proposed final lesson structure.**
1. **The relational model and schema design** — Absorbs lesson 1's model half; adds ER-to-tables design and keys done formally.
2. **Normalisation: functional dependencies and normal forms** — Anomalies demonstrated, 1NF→BCNF with lossless-join checks, the trades schema re-derived by rule.
3. **SQL I: querying and joins** — Absorbs lesson 2's core; full join semantics with NULL behaviour and row-count reasoning.
4. **SQL II: aggregation, windows and working from Python and R** — GROUP BY, window functions, parameterised queries, DBI/dbplyr for the R half of the checklist.
5. **Performance, indexing and transactions** — B-tree intuition, EXPLAIN, an indexing timing experiment, ACID and isolation in brief.
6. **NoSQL and unstructured data** — Absorbs lesson 3's NoSQL half; taxonomy, document modelling of the trades data, consistency trade-offs.
7. **Cloud computing: architecture and economics** — Absorbs the cost example; IaaS/PaaS/SaaS, storage classes, sizing decisions; hosts the graded assignment and tick-data mini-project.

## y2-econometrics-1 — Econometrics 1
**Page:** `content/year-2/econometrics-1.html` · **status** complete · **tier** 1 (Reference module, contentStatus complete. Audit is against the deepest-module standard, not a rebuild.)

**Current inventory.** 9 page(s) (8 dedicated lesson pages, 8 registry lesson entries), 36,259 words, 10 quizzes with 52 questions, 32 worked-example headings, 44 collapsible solutions, 9 code blocks (5 runners), 3 problem set(s) (ps-causal-thinking, ps-ols-inference, y2-econometrics-1-ps1), 14 flashcards, 7 bank questions, 20 external resource links.

**Strengths.**
- Eight lesson pages each carrying the full 22-section structure (verified against lesson-02 and spot checks) with 4 worked examples (simple/intermediate/difficult/applied) and 5 practice questions with complete solutions each; the Python lesson has 9.
- Lesson 2 genuinely derives OLS from first principles: normal equations, second-order conditions, algebraic properties, R² — a real proof layer, not a formula dump.
- 36,259 words, 52 quiz questions across 10 quizzes, 2 timed exams, and an assessment stack of y2-econometrics-1-ps1 (40 marks/90 min, six questions with a full M/A mark scheme and every number recomputable) plus two 25-mark practice sheets (ps-ols-inference, ps-causal-thinking) that split computation and causal reasoning deliberately.
- Causal-inference thread (potential outcomes, selection bias, OVB formula, DiD) is unusually strong for a first econometrics course and is drilled in ps-causal-thinking with sign-and-size questions.
- Robust-standard-error treatment in ps1 Q5 states exactly what heteroskedasticity does and does not destroy.

**Missing prerequisite explanations.**
- A short matrix-notation bridge: lessons work in scalar deviations throughout; students meeting X'X for the first time in Econometrics 2 or ML have no on-ramp here (an appendix to lesson 3 would do).

**Missing theory.**
- Frisch-Waugh-Lovell theorem (partialling-out) — the conceptual key to multiple regression, absent from lesson 3.
- Formal finite-sample vs asymptotic distinction: consistency of OLS via LLN/CLT is asserted, not developed.
- Clustered standard errors at least as a named concept (lesson 6 stops at White/HC).

**Missing derivations / proofs.**
- Gauss-Markov theorem — BLUE is referenced but never proved; a guided proof (even for the simple-regression case) is the single biggest proof-layer gap.
- Unbiasedness of s² and derivation of Var(β̂₁) under homoskedasticity (used in ps1 Q2d without derivation).
- Consistency of the White robust variance estimator (stated in ps-ols-inference, not derived).
- OVB formula derivation via the auxiliary regression (the formula is 'stated' in three assessments; the derivation should live in lesson 3).

**Missing worked examples.**
- A worked FWL example (residualise-then-regress reproducing the multiple-regression coefficient).
- A worked F-test of joint hypotheses with the restricted/unrestricted RSS computed by hand (lesson 4 focuses on t tests).
- A worked prediction interval distinguishing mean-response and single-observation intervals.

**Missing applications.**
- An applied case using a real public dataset end-to-end (current applied examples are constructed micro-datasets; one genuine dataset walk-through in lesson 7 would complete the coding-application layer).

**Missing coding.**
- A graded coding assignment: implement OLS + robust SEs from scratch in numpy, verify against statsmodels, then run the DiD design of ps1 Q6 on constructed data.
- Mini-project: the consumer-demand estimation project link exists — write a marked brief with deliverables and rubric so it counts as the module mini-project.

**Question gaps vs tier quota.** Quiz questions 52 and lesson practice ≈44 comfortably cover conceptual/calculation quotas, but the module bank has only 7 questions and 14 flashcards versus the deepest-module target of ≥75 bank questions (≥25 retrieval alone). Proof-type questions ≈0 (quota ≥5) and interview-type bank items 0 (quota ≥2; the in-lesson 'interview explanation' sections provide raw material). Assessments: 3 graded sets exist (ps1 + 2 sheets) meeting the 3-set requirement, and 2 timed exams exist, but there is no cumulative module test distinct from the 60-minute timed assessment, no standalone graded coding assignment (lesson 7 teaches but does not assess), and no mini-project brief.

**Solutions.** All existing solutions are complete with named rules; no weak-solution findings. New proof questions will need model proofs written to the same standard.

**Proposed final lesson structure.**
1. **Keep lessons 1-8 as they stand** — No rebuild; absorb nothing, discard nothing.
2. **Proof appendices to lessons 2-4** — Gauss-Markov proof, Var(β̂) and s² derivations, FWL with a worked example, OVB derivation.
3. **Optional lesson 9: Matrix OLS and partialling out** — Extension-type lesson giving the matrix bridge to Econometrics 2 and ML; only if capacity allows.

## y2-econometrics-2 — Econometrics 2
**Page:** `content/year-2/econometrics-2.html` · **status** reviewed · **tier** 1

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 4,673 words, 1 quizzes with 5 questions, 3 worked-example headings, 6 collapsible solutions, 3 code blocks (1 runners), 1 problem set(s) (ps-y2-econometrics-2), 10 flashcards, 6 bank questions, 6 external resource links.

**Strengths.**
- Three substantial lessons with every number verified in Python (stated per-lesson and borne out): AR(1) y_t=2+0.6y_{t-1}+ε_t used consistently for moments, conditional forecasts (gap-from-mean decay from y_T=8) and simulation.
- The spurious-regression lesson uses a drifting random walk (δ=0.2, 25 steps) to make non-stationarity concrete before the theory.
- The simulation-first pipeline discipline — 'prove the whole pipeline on data whose truth you control' with a 250/50 train-test split on 300 simulated AR(1) observations — is exactly the right habit to teach.
- Three def boxes (more formal scaffolding than sibling pages), forecast-competition case study, ps-y2-econometrics-2 (30 marks/60 min).
- Topic checklist honestly mirrors a demanding syllabus including SVARs, dynamic causal effects and panel data.

**Missing prerequisite explanations.**
- Lag-operator notation — indispensable for ARMA algebra, never introduced.
- Asymptotics refresher: what changes about LLN/CLT under dependence (mixing/ergodicity intuition) before asserting 'asymptotically valid inference'.
- Matrix OLS bridge (shared gap with Econometrics 1) for VARs.

**Missing theory.**
- MA and ARMA models — the checklist promises ARMA/ARIMA; only AR is taught (MA appears in no worked example).
- Ergodicity — its own checklist topic; currently at most a mention.
- Model specification and selection: ACF/PACF signatures, Box-Jenkins cycle, AIC/BIC — checklist topic, no lesson.
- HAC/Newey-West inference — 'asymptotically valid inference for time series' has no content.
- Unit-root testing formally (ADF regression, why the distribution is non-standard) — the trap is shown, the test is not taught.
- Cointegration and error correction — the natural completion of the spurious-regression lesson; absent.
- Multivariate time series and VARs — checklist topic, no content.
- Structural VARs and identification — checklist topic, no content.
- Dynamic causal effects (distributed lags, local projections) — checklist topic, no content.
- Panel data (fixed effects at minimum) — checklist topic, no content.

**Missing derivations / proofs.**
- AR(1) stationarity condition, unconditional mean/variance and autocovariance function derived via recursive substitution (partially present; complete it).
- MA(1) moments and invertibility.
- Wold decomposition (statement with sketch, not full proof).
- h-step forecast and forecast-error variance derivation for AR(1) (the numbers are computed; the general derivation deserves its own block).
- Why OLS on a lagged dependent variable is biased in finite samples but consistent (Hurwicz bias) — one of the most interview-examinable facts in the module.
- ADF test construction from the AR(1) reparameterisation.

**Missing worked examples.**
- An MA(1) example computing autocorrelations and distinguishing it from AR(1) by ACF cutoff vs decay.
- An ACF/PACF pattern-reading exercise on printed correlograms.
- A Newey-West standard-error computation on a small dataset.
- An ADF test carried through by hand (statistic vs the correct critical value).
- A two-variable VAR(1) estimated and iterated forward one step.
- A cointegration/ECM example (two random walks sharing a trend).
- A fixed-effects within-transformation computed by hand on a 3-unit, 2-period panel.

**Missing applications.**
- A macro application for the SVAR topic (e.g. a monetary-shock identification story, even stylised).
- A finance application: volatility clustering shown on real or simulated returns (why ARMA on returns fails but on squared returns bites) — bridges to the quant-finance framing the page opens with.
- A panel application connecting to DiD from Econometrics 1.

**Missing coding.**
- Only 2 pyrunners. The subject demands more: an ARMA simulate-estimate-identify loop, an ADF test implementation, a rolling-origin forecast evaluation harness, and a small VAR impulse-response computation. A graded coding assignment (full simulate→specify→estimate→forecast→evaluate pipeline) is the natural module capstone.

**Question gaps vs tier quota.** Current: 5 quiz + 6 bank + 6 on-page practice + 1 problem set (30 marks) ≈ 23 items; 0 timed. Tier 1 quota ≈78+ bank questions (proof and coding quotas both fully apt here — ≥5 each) plus 2 timed sets and a cumulative test. Net gap ≈ 55+ bank questions, timed sets, module test, and at least one more graded problem set covering the VAR/panel half.

**Solutions.** Existing solutions are complete and Python-verified. New time-series solutions must state which critical values (standard normal vs Dickey-Fuller) apply — a classic source of silent error.

**Proposed final lesson structure.**
1. **Time-series foundations: stationarity, ergodicity and dependence** — Absorbs lesson 1's first half; autocovariance/ACF formally, ergodicity given real content.
2. **AR, MA and ARMA models** — Absorbs lesson 1's AR material; adds MA/ARMA, lag operators, invertibility, Wold statement.
3. **Specifying and selecting models: Box-Jenkins in practice** — ACF/PACF signatures, AIC/BIC, residual diagnostics; correlogram-reading exercises.
4. **Inference under dependence** — What dependence does to standard errors; HAC/Newey-West computed and interpreted; lagged-dependent-variable bias.
5. **Non-stationarity: unit roots, spurious regression and cointegration** — Absorbs lesson 2; adds the ADF test properly and error-correction models.
6. **Forecasting and out-of-sample evaluation** — Absorbs lesson 3; adds forecast-error-variance derivations, rolling-origin evaluation, Diebold-Mariano intuition.
7. **VARs and structural identification** — VAR estimation, impulse responses, SVAR identification with a macro application.
8. **Dynamic causal effects and panel data** — Distributed lags/local projections; fixed effects with the within transformation; bridge back to DiD.
9. **Python time-series lab** — Coding lesson consolidating the simulate-first pipeline; hosts the graded coding assignment.

**Notes.** The three existing lessons are the strongest single-page teaching in this batch and map cleanly onto lessons 1-2, 5 and 6. The entire multivariate/panel half of the syllabus is currently untaught.

## y2-machine-learning — Machine Learning
**Page:** `content/year-2/machine-learning.html` · **status** reviewed · **tier** 1

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 4,071 words, 1 quizzes with 5 questions, 3 worked-example headings, 6 collapsible solutions, 0 code blocks (3 runners), 1 problem set(s) (ps-y2-machine-learning), 10 flashcards, 5 bank questions, 6 external resource links.

**Strengths.**
- Core lesson 1 does a genuine bias-variance decomposition on the shrinkage-estimator family ĉX̄ with exact MSE arithmetic (Var(X̄)=25/25=1) — a much better vehicle than the usual hand-waving.
- Core lesson 2 computes ridge coefficients by hand on centred data (Σxy=13, Σx²=10) so shrinkage is visible numerically before any library call.
- Core lesson 3 ties kNN to the curse of dimensionality with distance-concentration reasoning, and the credit-scorecard case study builds a small classifier on noisy labels (15% label error) — honest about data quality.
- Four pyrunners with three expected-output blocks; 13-topic checklist faithfully mirrors an ambitious syllabus.
- ps-y2-machine-learning (30 marks/60 min) exists with mark scheme.

**Missing prerequisite explanations.**
- Matrix/vector notation for the design matrix and gradients — the module leaps from scalar examples to concepts (SGD, PCA) that need it.
- Probability refresher for conditional expectation as the regression function E[Y|X], the object every learner estimates.
- Convexity basics needed for the optimisation topic.

**Missing theory.**
- Optimisation for ML: gradient descent, SGD and cyclic coordinate descent — a named checklist topic with zero content.
- Lasso as distinct from ridge (sparsity, soft-thresholding) — 'penalised regression' currently means ridge only.
- Decision trees, bagging, random forests (and boosting, which any honest treatment needs) — checklist topic, no content.
- Neural networks: perceptron, activation, backpropagation at least in outline — checklist topic, no content.
- Dimension reduction: PCA derivation, factor analysis — checklist topic, no content.
- Matrix completion — checklist topic, no content.
- Model selection and post-selection inference — checklist topic, no content (a distinctive, examinable topic for an economics ML course).
- Bandit problems and introductory reinforcement learning — checklist topic, no content.
- Classification framework: logistic regression, confusion matrices, ROC/AUC — implicit in the scorecard case but never taught.
- Applying ML to economic analysis (prediction-policy problems, ML for heterogeneous effects) — checklist topic, no content.

**Missing derivations / proofs.**
- Bias-variance decomposition for general estimators/predictors (currently only the shrinkage special case).
- Ridge closed form (X'X+λI)⁻¹X'y and its shrinkage-of-eigenvalues reading.
- Lasso soft-thresholding solution in the orthogonal case.
- Gradient-descent convergence intuition for convex quadratics (step-size condition).
- PCA as variance-maximising projection via the eigenvalue problem.
- kNN error behaviour as k varies (bias-variance in k).

**Missing worked examples.**
- A by-hand gradient-descent trace (3-4 iterations on a quadratic).
- A small decision-tree split chosen by hand via Gini/entropy arithmetic.
- A tiny 2x2 PCA with eigenvectors computed by hand.
- A cross-validation fold-by-fold computation (CV error assembled by hand once, before code does it).
- A logistic-regression likelihood evaluation and odds-ratio interpretation.
- An ε-greedy bandit regret computation over a short horizon.

**Missing applications.**
- Returns/volatility prediction application (the 'quant-finance-oriented' framing promises finance; the only case is credit scoring).
- An economics application of post-selection inference (e.g. lasso-selected controls, double selection).
- Ad-auction or pricing bandit application tying to the bandits topic.

**Missing coding.**
- The subject warrants the platform's fullest coding treatment: graded coding questions per lesson, a coding assignment (implement CV + ridge/lasso from scratch, compare to sklearn), and a mini-project scaling the credit scorecard to a full pipeline with a held-out test set and an honest leakage discussion (mistake-pattern data-leakage).

**Question gaps vs tier quota.** Current: 5 quiz + 5 bank + 6 on-page practice + 1 problem set (30 marks) ≈ 22 items; 0 timed. Tier 1 quota ≈78+ bank questions including ≥5 coding (currently 0 graded coding questions despite the subject demanding them) and ≥5 proof/derivation questions, plus 2 timed sets and a cumulative test. Net gap ≈ 56+ bank questions, 2 timed sets, module test, and 1-2 additional graded problem sets.

**Solutions.** Existing six on-page solutions are complete. The new tree/NN/PCA material must keep the compute-by-hand-first discipline before library calls, or solutions become unverifiable.

**Proposed final lesson structure.**
1. **The learning problem and the bias-variance trade-off** — Absorbs core lesson 1; adds the general decomposition proof and E[Y|X] framing.
2. **Penalised regression: ridge, lasso and cross-validation** — Absorbs core lesson 2; adds lasso, soft-thresholding, and a fold-by-fold CV computation.
3. **Optimisation: gradient descent, SGD and coordinate descent** — By-hand descent traces, step sizes, why SGD scales; coordinate descent as lasso's solver.
4. **Classification: logistic regression, kNN and evaluation metrics** — Absorbs core lesson 3 and the scorecard case; adds ROC/AUC, precision-recall, class imbalance.
5. **Trees, bagging, random forests and boosting** — Hand-computed splits, variance reduction by bagging, feature importance caveats.
6. **Neural networks** — Perceptron to MLP, backprop in outline, when deep learning is and is not the right tool in economics.
7. **Dimension reduction: PCA, factor models and matrix completion** — Eigen-derivation, scree plots, factor models as economics' native dimension reduction, Netflix-style completion.
8. **Model selection and post-selection inference** — AIC/BIC vs CV, why selection invalidates naive inference, double selection as the fix.
9. **Bandits and introductory reinforcement learning** — ε-greedy/UCB, regret, exploration-exploitation with a pricing application.
10. **Machine learning for economic analysis** — Prediction-policy problems, ML vs econometrics division of labour; hosts the graded coding assignment and mini-project.

**Notes.** Largest content gap in this batch: 13 checklist topics with 3 taught. The three existing core lessons are strong seeds for lessons 1, 2 and 4.

## y2-macroeconomics-2 — Macroeconomics 2
**Page:** `content/year-2/macroeconomics-2.html` · **status** reviewed · **tier** 1

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 3,984 words, 1 quizzes with 5 questions, 3 worked-example headings, 5 collapsible solutions, 0 code blocks (1 runners), 1 problem set(s) (ps-y2-macroeconomics-2), 8 flashcards, 5 bank questions, 6 external resource links.

**Strengths.**
- Solow mini-lesson with a fully verified parameterised steady state (α=1/3, s=0.24, n+g+δ=0.08) and the model derived rather than asserted.
- Two-period consumption mini-lesson reaches the Euler equation and Ricardian equivalence with concrete numbers (y=(100,110), r=0.10, β=0.9).
- Growth-accounting mini-lesson computes the Solow residual from g_Y=4%, g_K=6%, g_L=1.5% correctly.
- The convergence case study is excellent teaching: the 423-year catch-up calculation ((1.02/1.015)^t=8) punctures intuition with arithmetic.
- Standard hub apparatus present: formula summary, trap box, 5-question quiz, ps-y2-macroeconomics-2 (30 marks/60 min).

**Missing prerequisite explanations.**
- Log/growth-rate algebra (ln differences as growth rates, growth-rate rules for products and quotients) — used constantly in growth accounting, never taught here.
- Constrained-optimisation refresher for the Ramsey material (Lagrangian on an intertemporal budget constraint).
- Difference-equation basics (convergence of k_{t+1}=g(k_t)) for the Solow dynamics.

**Missing theory.**
- Time-series stylised facts of macro variables (trends, cycles, volatility, comovement) — first topic on the checklist, no content.
- Cross-country growth facts (Kaldor/Jones facts) — checklist topic, only touched by the case study.
- Ramsey model proper — 'Euler equations and optimal growth in the Ramsey model' is a checklist topic; only the two-period Euler exists.
- Monetary policy: stabilisation, rules versus discretion (time inconsistency, Barro-Gordon at minimum) — checklist topic, zero content.
- Fiscal policy: taxation, public debt dynamics and redistribution — checklist topic, zero content beyond Ricardian equivalence.
- Inequality and its macroeconomic policy implications — checklist topic, zero content.
- Golden-rule savings and dynamic inefficiency (natural extension of the Solow lesson; verify whether the formula table carries it — the page text does not teach it).

**Missing derivations / proofs.**
- Solow convergence speed (log-linearisation, λ=(1-α)(n+g+δ)) — the case study computes catch-up but never derives the speed parameter.
- Golden-rule derivation (maximise steady-state consumption over s).
- Infinite-horizon Euler equation from the sequence problem (Ramsey), and the steady-state modified golden rule.
- Government intertemporal budget constraint and the debt-dynamics equation Δb=(r-g)b-pb — the single most examinable derivation in the fiscal topic.
- Ricardian equivalence proved formally from the combined household-government constraint (currently argued with numbers only).
- Time-inconsistency result in a simple Barro-Gordon model.

**Missing worked examples.**
- Debt-sustainability arithmetic: primary balance needed to stabilise debt at given r, g, b (topical and quota-friendly).
- A worked golden-rule comparison: steady-state consumption at s=0.24 vs s_gold=α.
- A Barro-Gordon inflation-bias computation.
- An HP-filter-free trend/cycle decomposition by growth rates for the stylised-facts lesson.
- A Ramsey steady state computed with log utility and Cobb-Douglas technology.

**Missing applications.**
- A rules-vs-discretion application to an actual policy framework (inflation targeting; Taylor-rule arithmetic).
- A debt-dynamics application to a real country's ratios (UK or Japan style numbers).
- An inequality application (e.g. r>g arithmetic or a simple redistribution-growth trade-off calculation).

**Missing coding.**
- Only 3 pyrunners exist. Add: a Solow transition-path simulator (plot k_t convergence, verify the 423-year case), a debt-dynamics simulator under r-g scenarios, and a growth-accounting exercise on a small provided data table.

**Question gaps vs tier quota.** Current: 5 quiz + 5 bank + 5 on-page practice + 1 problem set (30 marks, 6 questions) ≈ 21 items; 0 timed. Tier 1 quota ≈78 bank questions (proof quota apt: Solow/Ramsey/debt derivations; coding quota modest ≈3-5 via simulation) plus 2 timed sets and a cumulative test. Net gap ≈ 57 bank questions, timed sets, module test, 1-2 further problem sets.

**Solutions.** Existing solutions are complete. The macro essay register (evaluate policy) will need B-mark schemes like the Year 3 discursive sets.

**Proposed final lesson structure.**
1. **Macro data: stylised facts of growth and cycles** — Growth-rate algebra, trends vs cycles, cross-country growth facts; sets up every later lesson's data sense.
2. **The Solow model** — Absorbs mini-lesson 1; adds golden rule, dynamic inefficiency and convergence speed derived.
3. **Growth accounting and the Solow residual** — Absorbs mini-lesson 3; adds measurement caveats (human capital, utilisation) and a real-data exercise.
4. **Intertemporal choice: the two-period model and the Euler equation** — Absorbs mini-lesson 2's consumption half; consumption smoothing, interest-rate effects decomposed.
5. **Optimal growth: the Ramsey model** — Infinite-horizon Euler derivation, modified golden rule, comparison with Solow.
6. **Fiscal policy: taxation, debt dynamics and Ricardian equivalence** — Government budget constraint derived, debt sustainability arithmetic, Ricardian equivalence proved and stress-tested.
7. **Monetary policy: stabilisation, rules versus discretion** — Barro-Gordon inflation bias, credibility, inflation targeting and Taylor-rule arithmetic.
8. **Inequality and macroeconomic policy** — Measurement (Gini, shares), r vs g, redistribution instruments; essay-with-mark-scheme exercise.

**Notes.** Existing page becomes the hub; all three mini-lessons survive as lesson cores. Fiscal/monetary/inequality are the wholly missing half of the syllabus.

## y2-microeconomics-2 — Microeconomics 2
**Page:** `content/year-2/microeconomics-2.html` · **status** reviewed · **tier** 1

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 4,479 words, 1 quizzes with 5 questions, 3 worked-example headings, 5 collapsible solutions, 0 code blocks (1 runners), 1 problem set(s) (ps-y2-microeconomics-2), 8 flashcards, 5 bank questions, 6 external resource links.

**Strengths.**
- Three genuinely rigorous mini-lessons: Cournot (with the asymmetric-cost general formula q_i=(a-2c_i+c_j)/3b verified against a full substitution solution), Pigouvian externalities (including a positive-externality practice question with subsidy arithmetic), and Akerlof lemons in both continuous-uniform and two-type versions with the λ≤1/3 participation threshold derived line by line.
- Every worked number is verifiable and correct (e.g. Cournot DWL computed by integration, 450 vs monopoly 1012.5).
- Strong formula summary table covering monopoly, Cournot-n, Bertrand, Lerner, grim-trigger, Samuelson condition and second-price auctions — a real revision asset to keep as the hub formula sheet.
- Common-mistakes box tags mistake-pattern ids (conditions-ignored, sign-error) per the platform's diagnosis system.
- The Uber surge-pricing case study is a working pyrunner (log-log elasticity ≈ -0.499, expected output stated) with an honest identification-caveat extension exercise, and links forward to Econometrics 1.
- ps-y2-microeconomics-2 (30 marks/60 min) walks the whole module arc with an M/A mark scheme.

**Missing prerequisite explanations.**
- Game-theory primer: Nash equilibrium is used from the first mini-lesson but never built up from normal-form games, dominance and mixed strategies — Micro 1 does not cover it, so the module needs an explicit game-theory on-ramp.
- Consumer-theory tooling for general equilibrium: indifference curves/MRS manipulation and the Edgeworth box construction are assumed by the formula sheet (MRS^A=MRS^B) but never taught.
- Expected-utility basics needed for auctions and insurance (risk aversion, certainty equivalents).

**Missing theory.**
- Monopoly and price discrimination (first/second/third degree, two-part tariffs) — topic on the checklist, only a formula row exists.
- Stackelberg sequential-move competition — named in the topic list, absent from the page.
- Repeated games and collusion — only the grim-trigger formula row and one quiz question; no folk-theorem treatment, no finite-horizon unravelling.
- Competition policy — checklist topic with zero content (no merger analysis, no HHI, no real cases despite the overview promising them).
- General equilibrium and the welfare theorems — Edgeworth box, offer curves, First/Second Welfare Theorems: nothing beyond one definition row.
- Public goods and the Samuelson condition — formula row only; no free-riding model, no Lindahl/voting discussion.
- Signalling (Spence) and screening models — described in prose as 'escape routes' but never modelled.
- Moral hazard and principal-agent — a definition bullet only; no effort-choice or incentive-contract model.
- Auctions — a single formula row on second-price; no first-price bidding, revenue equivalence, winner's curse or common values.

**Missing derivations / proofs.**
- Monopoly MR=MC derivation and the Lerner index from the FOC (Lerner is stated, never derived).
- Stackelberg backward-induction derivation.
- Grim-trigger sustainability condition derived in general (only the Bertrand special case appears, inside a quiz explanation).
- First Welfare Theorem sketch proof and the MRS-equalisation derivation from consumer optimisation.
- Samuelson condition derivation from the planner's problem.
- Second-price truthful-bidding dominance argument and first-price equilibrium bid derivation (uniform values case).
- Spence signalling separating-equilibrium conditions.

**Missing worked examples.**
- Third-degree price discrimination across two markets with elasticity-based pricing.
- Stackelberg leader-follower numbers on the same P=120-Q market used for Cournot (deliberate comparability).
- Collusion sustainability with Cournot punishment profits (δ threshold ≠ 1/2).
- A full 2x2 Edgeworth-box exchange equilibrium: find prices, allocations, verify Pareto efficiency.
- Public-good private-provision versus optimum with two agents.
- An insurance screening menu (full cover for low risk at high premium vs deductible contract).
- Principal-agent effort choice with and without observability.
- First-price vs second-price auction revenue calculation with two uniform bidders.

**Missing applications.**
- A real antitrust case walk-through (e.g. an EU/CMA merger with HHI arithmetic) for the competition-policy topic the overview promises.
- Carbon pricing/tradeable permits application extending the Pigou lesson (permits vs taxes under uncertainty).
- Market-microstructure adverse-selection application (bid-ask spread as a lemons premium) — promised in 'why this matters' but never delivered.
- Treasury-auction or ad-auction applied example for the auctions lesson.

**Missing coding.**
- Only the elasticity pyrunner exists. Add: a Cournot best-response/equilibrium solver and comparative statics in n; a simple simulation of repeated-game collusion under different δ; an auction-revenue Monte Carlo (first- vs second-price, uniform values).

**Question gaps vs tier quota.** Current: 5 quiz + 5 bank + 5 on-page practice + 1 problem set of 6 multi-part questions (30 marks) ≈ 21 assessed items; 0 timed assessments. Tier 1 quota needs ≈78 bank-style questions (25 retrieval + 15 conceptual + 15 calculation + 8 interpretation + 5 proof + 3 applied case + 2 interview; coding quota light for this subject — the demand-estimation lesson supports ~3 coding questions), plus 2 timed problem sets and 1 cumulative module test. Net gap: roughly 55-60 new bank questions, 1-2 further graded problem sets, both timed sets and the module test.

**Solutions.** Existing solutions are complete and step-named — the issue is coverage, not quality. New topics (GE, auctions, principal-agent) need the same full-solution discipline; competition-policy essay-style parts will need mark schemes with B marks.

**Proposed final lesson structure.**
1. **Games and equilibrium: the strategic toolkit** — Normal-form games, dominance, Nash equilibrium and best responses — the on-ramp everything else uses.
2. **Monopoly and pricing strategies** — MR=MC derived, Lerner index, first/second/third-degree price discrimination with worked two-market example.
3. **Estimating demand: elasticities from data** — Log-log regression, identification caveats and the Uber surge case expanded into a full lesson bridging to Econometrics 1.
4. **Oligopoly I: Cournot and Stackelberg** — Absorbs mini-lesson 1; adds n-firm derivation, Stackelberg backward induction on the same market.
5. **Oligopoly II: Bertrand, differentiation and collusion** — Bertrand paradox and its escapes, repeated games, grim trigger derived in general, Cournot-punishment thresholds.
6. **Competition policy in practice** — HHI, merger analysis, cartels and abuse cases; one real case worked with a mark-schemed essay exercise.
7. **General equilibrium and welfare** — Edgeworth box, competitive equilibrium computed, both welfare theorems with a sketch proof.
8. **Public goods and externalities** — Absorbs mini-lesson 2; adds Samuelson condition derivation, Coase, permits vs taxes, carbon application.
9. **Adverse selection, signalling and screening** — Absorbs mini-lesson 3; adds Spence signalling and an insurance screening menu, plus the bid-ask microstructure application.
10. **Moral hazard, agency and auctions** — Principal-agent effort model; four auction formats, truthful bidding proved, revenue equivalence stated, Treasury/ad-auction applications.

**Notes.** Existing page becomes the hub; its three mini-lessons are absorbed intact into lessons 4, 8 and 9 (they are already close to lesson-grade). The module is exam-assessed with algebra+diagrams+verbal registers, so problem sets should mix M/A computation with B-mark verbal parts.

## y2-operations-research — Operations Research
**Page:** `content/year-2/operations-research.html` · **status** reviewed · **tier** 1

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 4,097 words, 1 quizzes with 5 questions, 3 worked-example headings, 6 collapsible solutions, 1 code blocks (1 runners), 1 problem set(s) (ps-y2-operations-research), 11 flashcards, 6 bank questions, 6 external resource links.

**Strengths.**
- Lesson 1's desks-and-chairs LP (max 3x+5y s.t. x≤4, 2y≤12, 3x+2y≤18) is fully formulated, solved and verified in Python, with the vertex-geometry story told properly.
- Lesson 2 grounds Lagrange multipliers in the minimum-variance portfolio (σ²A=0.04, σ²B=0.10, σAB=0.02) — the finance tie-in the degree wants.
- Lesson 3 is an honest Bellman treatment: a two-stage shortest-path network solved backwards with all arc costs shown.
- The newsvendor Monte Carlo case (buy £6, sell £10, demand N(100,20)) sets up the critical-fractile logic and simulation together.
- Best box-discipline in this batch: 3 method boxes and 4 def boxes; ps-y2-operations-research (30 marks/60 min) exists.

**Missing prerequisite explanations.**
- Linear-algebra refresher for standard-form LPs (slack variables, basic solutions as vertex algebra).
- Probability refresher (expectation of piecewise payoffs, normal quantiles) for the newsvendor and simulation lessons.
- Convexity and why local KKT points are global for convex problems.

**Missing theory.**
- The simplex algorithm itself — checklist topic; the page teaches the geometry simplex exploits but never runs a tableau or pivot.
- LP duality and shadow prices as a formal pair (dual construction, weak/strong duality, complementary slackness) — currently only the Lagrange-multiplier-as-price intuition.
- Integer programming: binary decision variables, big-M/logical constraints — checklist topic, no content.
- Branch-and-bound — checklist topic, no content.
- KKT conditions for inequality constraints (Lagrange lesson stops at equality constraints).
- Modelling sequential decision-making beyond shortest path: finite-horizon MDPs with stochastic transitions.
- Monte Carlo method as a lesson (error scaling 1/√n, variance reduction at least named) — currently only a case study.
- The named applications topic — revenue management, portfolio optimisation at scale, ad auctions — has no dedicated content.

**Missing derivations / proofs.**
- Why an LP optimum sits at a vertex (fundamental theorem of LP, argued if not proved).
- Dual construction from the Lagrangian and the strong-duality statement, with complementary slackness derived on the desks-and-chairs example.
- Newsvendor critical-fractile formula q*=F⁻¹(cu/(cu+co)) derived from marginal analysis — the case study gestures at it but the derivation must be on the page.
- Bellman optimality principle stated and justified.
- LP relaxation bound argument that makes branch-and-bound correct.

**Missing worked examples.**
- A full simplex tableau solved pivot by pivot on the existing desks-and-chairs LP (continuity of example is a feature).
- A dual LP written and solved, with shadow prices matched to binding constraints.
- A small binary knapsack solved by branch-and-bound with the tree drawn.
- A KKT example with one active and one inactive inequality constraint.
- A two-period stochastic inventory MDP solved by backward induction.
- A Monte Carlo standard-error computation (how many draws for a given precision).

**Missing applications.**
- Revenue management (booking-limit/EMSR-style example) — named on the checklist, absent.
- Ad-auction application — named on the checklist, absent; links neatly to Microeconomics 2's auctions lesson.
- A portfolio-optimisation LP/QP at slightly larger scale via scipy.optimize, extending lesson 2.

**Missing coding.**
- Only 2 pyrunners. Add: scipy.optimize.linprog on the worked LPs with output matched to hand results; a branch-and-bound trace in code; a newsvendor simulator sweeping order quantities against the analytic optimum; a backward-induction MDP solver. Graded coding assignment: solve and interpret a small revenue-management problem end-to-end.

**Question gaps vs tier quota.** Current: 5 quiz + 6 bank + 6 on-page practice + 1 problem set (30 marks) ≈ 23 items; 0 timed. Tier 1 quota ≈78 bank questions (proof quota apt — duality/newsvendor derivations; coding quota apt — simplex-by-library, simulation) plus 2 timed sets and a cumulative test. Net gap ≈ 55 bank questions, timed sets, module test, one further problem set covering integer programming and MDPs.

**Solutions.** Existing solutions are complete. Tableau solutions will need every pivot shown (the no-skipped-steps rule applies with force to simplex).

**Proposed final lesson structure.**
1. **Formulating linear programs** — Absorbs lesson 1's formulation half; modelling patterns (blending, scheduling, flows).
2. **The simplex algorithm and duality** — Tableau pivots on the desks-and-chairs LP; dual LP, shadow prices, complementary slackness.
3. **Integer programming and branch-and-bound** — Binary variables, big-M logic, LP relaxation bounds, a knapsack solved with the tree drawn.
4. **Lagrange and KKT** — Absorbs lesson 2; extends to inequality constraints and the economic reading of multipliers.
5. **Dynamic programming and the Bellman equation** — Absorbs lesson 3; adds the optimality principle and a stochastic inventory example.
6. **Modelling sequential decisions: finite-horizon MDPs** — States/actions/transitions, backward induction, connection to bandits in Machine Learning.
7. **Monte Carlo simulation** — Absorbs the newsvendor case as the running example; error scaling, precision budgeting, critical fractile derived.
8. **Applications: revenue management, portfolios and ad auctions** — Three worked applications; hosts the graded coding assignment.

## y3-advanced-machine-learning — Advanced Machine Learning
**Page:** `content/year-3/advanced-machine-learning.html` · **status** reviewed · **tier** 1 (Tier 1 confirmed. The existing three lessons are near target quality already; the upgrade is dominated by building the modern-architectures block (topics 3-6) that currently has no lessons at all.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 5,937 words, 1 quizzes with 5 questions, 3 worked-example headings, 6 collapsible solutions, 5 code blocks (1 runners), 1 problem set(s) (ps-y3-advanced-machine-learning), 9 flashcards, 6 bank questions, 6 external resource links.

**Strengths.**
- The strongest coding module of the nine: five substantial code blocks with expected outputs (epsilon-greedy vs UCB1 with regret comparison, tabular Q-learning recovering Q* to 3 d.p., exact FWL equivalence, a bare-hands ISTA lasso inside a 10-seed DML simulation showing 29% naive bias, and the ridge-tuning case study), plus a stdlib pyrunner.
- The by-hand UCB1 computation ('the algorithm's entire personality in one line of arithmetic') and the solvable-by-hand MDP with the contradiction check are model teaching.
- Lesson 3 is the platform's best treatment of prediction-vs-causation: FWL stated, orthogonality and cross-fitting explained mechanistically, and the failure quantified rather than asserted.
- Honest scope management: the page explicitly declines to fake the neural/LLM block ('no invented mathematics is offered here in its place').
- Practice solutions carry real insight (the two roles of sample splitting; the grace-period DML design including the post-treatment-controls warning).
- Exam set exists (ps-y3-advanced-machine-learning, assessments-ps-year3-c.js).

**Missing prerequisite explanations.**
- Neural-network fundamentals (layers, gradients, backprop at word level) are assumed for the architectures/fine-tuning block but taught nowhere on the platform — the Year 2 ML module is itself a single hub; a bridging lesson or explicit prerequisite section is required before topics 3-6 can be more than vocabulary.
- Conditional expectation and the tower property, needed to follow the Q-learning convergence claim and the DML moment condition, are unexplained (shared gap with FESC).

**Missing theory.**
- Thompson sampling — the third canonical bandit algorithm and the one most used in industry — is entirely absent.
- Value iteration / policy iteration (planning with a known model) are skipped; Q-learning appears without its model-based cousins, so 'dynamic programming' exists only implicitly.
- Topics 3-6 (neural architectures, language models, self-supervision, fine-tuning) have one paragraph of learning-order prose and two quiz/definition entries — the entire modern-architectures block lacks a lesson.
- Contextual bandits — the natural bridge from Lesson 1 to personalisation/trading applications — unmentioned.
- Inference for DML theta (standard errors, confidence intervals) is missing; the estimator is produced without any uncertainty quantification.

**Missing derivations / proofs.**
- No sketch of why UCB1's bonus form gives logarithmic regret (a Hoeffding-based sketch is feasible at this level and is the module's one natural proof).
- Bellman operator contraction (why gamma < 1 gives a unique fixed point) asserted in the formula table, never argued.
- FWL is demonstrated numerically but not proved (the two-line projection argument is absent).
- Neyman orthogonality is described but the first-order-insensitivity property is never shown even in the partially linear case.

**Missing worked examples.**
- A Thompson-sampling worked example (Beta posteriors updated by hand for two arms).
- A value-iteration table on the corridor MDP (two sweeps by hand) to contrast with Q-learning.
- A fine-tuning-versus-from-scratch empirical comparison, even on a toy (e.g. features from a fixed pretrained-style transform vs raw pixels/text).
- A DML example with a binary treatment and a confidence interval.
- A random-search-vs-grid hyperparameter example extending the case study.

**Missing applications.**
- A finance-flavoured RL or bandit application worked through (order-routing bandit or inventory MDP) — the 'why it matters' bullets promise this and no lesson delivers it.
- A formal coding assignment (the deepest-tier item) is the natural fit here: the module is 100% coursework-assessed at Imperial.
- No interview-explanation sections.

**Missing coding.**
- Thompson sampling implementation alongside the existing epsilon-greedy/UCB1 comparison.
- Value-iteration implementation on the corridor MDP.
- DML with cross-fitted standard errors.
- A specified coding assignment: e.g. bandit-based strategy allocation or the credit-risk scorecard extension, with rubric.

**Question gaps vs tier quota.** Current: 5 quiz + 6 bank + 6 hub practice = 17 items plus one 40-mark exam set and 9 flashcards. Tier 1 quota ~75+ plus 2 timed sets and cumulative test: ~55-60 new questions; coding questions have the best raw material on the platform but are not yet itemised as questions; proof quota (~5) achievable via UCB sketch, contraction, FWL; timedExamCount 0. Note Imperial assesses this module by coursework only, so the second 'timed set' should be framed as a timed practical rather than a written mock.

**Solutions.** Existing solutions complete; several are exemplary. Volume only.

**Proposed final lesson structure.**
1. **Bandits I: regret and epsilon-greedy** — Expansion of existing Lesson 1 first half; regret decomposition drilled.
2. **Bandits II: UCB, Thompson sampling and non-stationarity** — UCB1 with regret-bound sketch, Thompson with Beta posteriors by hand, sliding-window variants; contextual-bandit bridge.
3. **MDPs, Bellman equations and planning** — Expansion of existing Lesson 2 first half plus value/policy iteration and the contraction argument.
4. **Q-learning and the road to deep RL** — Expansion of existing Lesson 2 second half: off-policy logic, replay/target-network stabilisers, a finance MDP example.
5. **Neural networks and self-supervised learning** — The missing block, honestly scoped: forward pass, gradient descent, what self-supervised objectives are, at derivation-light but concrete level.
6. **Language models and fine-tuning** — Pre-training vs fine-tuning vs prompting, adapters, evaluation discipline for fine-tuned models; financial-text applications bridging to Text Mining.
7. **Algorithm selection and hyperparameter tuning** — Expansion of the ridge case study: search strategies, nested CV, the tuning/test contract; absorbs the applied case study.
8. **Prediction is not causation: FWL and double ML** — Expansion of existing Lesson 3 with the FWL proof, orthogonality shown, and inference for theta.
9. **Causal ML in practice** — Binary treatments, heterogeneous effects (causal-forest idea), the grace-period design pattern as a full worked case; coding assignment launch point.

**Notes.** This page and Industrial Organisation should serve as the house style reference for the other Year 3 rebuilds — expected-output code blocks and quantified failure demonstrations are the pattern to copy.

## y3-advanced-macroeconomics — Advanced Macroeconomics
**Page:** `content/year-3/advanced-macroeconomics.html` · **status** reviewed · **tier** 1 (Tier 1 confirmed. Largest breadth gap of the nine relative to its own topic checklist (five of thirteen topics have zero content), hence the higher estimate despite three strong existing lessons.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 4,073 words, 1 quizzes with 5 questions, 3 worked-example headings, 6 collapsible solutions, 0 code blocks (1 runners), 1 problem set(s) (ps-y3-advanced-macroeconomics), 8 flashcards, 5 bank questions, 6 external resource links.

**Strengths.**
- Lesson A derives the Euler equation via the Lagrangian with both first-order conditions shown, states honestly what it does not pin down (levels), closes the model to c1 = W/(1+beta), and verifies the worked example by two budget routes (52.4571 both ways).
- Lesson B's Taylor-rule treatment includes the real-rate differentiation for the Taylor principle, a restrictive-policy worked example with each term's contribution isolated, and the deflationary-slump case deriving the ZLB and 'the 2009-2015 policy landscape in one line'; practice solution 2's magnitude-vs-sign discussion of phi_pi is graduate-level honest.
- Lesson C is the best of the nine pages' third lessons: the debt difference equation solved in general (steady state, geometric path), both regimes computed (52% convergence vs 132.4% explosion), the negative-steady-state reading explained, and Ricardian equivalence framed as a diagnostic whose failing assumptions name the transmission channels.
- The three-crises case study assigns each episode to the model component it stress-tests and ends in a runnable debt-dynamics pyrunner with a find-the-stabilising-surplus exercise.
- Quiz explanations are unusually substantive (the reaction-function reading of cuts-precede-recessions).
- Exam set exists (ps-y3-advanced-macroeconomics, assessments-ps-year3-c.js).

**Missing prerequisite explanations.**
- Systems of difference/differential equations are a named topic and a stated toolkit ('a step above Year 2') but no platform module teaches eigenvalues/stability of systems — the scalar debt equation is the only case handled; a methods prerequisite section (or lesson) is unavoidable.
- Lagrangian mechanics link to fc-optimisation exists implicitly; an explicit 'if this Lagrangian is unfamiliar' pointer is missing.
- Expectations notation (E_t) will appear the moment the NK model is added and is currently nowhere defined for macro contexts.

**Missing theory.**
- General equilibrium (topic 2): no content — no RBC-style or endowment-economy equilibrium is ever assembled from the household problem.
- Fluctuations from supply and monetary shocks (topic 3): no model of fluctuations exists on the page; the three-equation New Keynesian sketch (IS, Phillips curve, policy rule) that the Taylor lesson begs for is absent.
- Open-economy extensions (topic 4): zero content — no UIP, no Mundell–Fleming, no exchange-rate discussion.
- Time-series identification (topic 11): the identification problem is described in prose and quizzed, but no method is taught (no VAR idea, no narrative-shock approach, no local projections even in words).
- Dynamic programming (topic 10): Bellman equation appears in the definitions/table only; never used to solve anything.
- Growth theory: 'models of long-run growth' is in the learning outcomes and neither Solow nor Ramsey appears.

**Missing derivations / proofs.**
- Infinite-horizon Euler equation (the two-period version is derived; the general one with the transversality caveat is not).
- No derivation of the debt equation itself from nominal accounting (b_{t+1} = ((1+r)/(1+g)) b_t + d is asserted; the one-line derivation from B_{t+1} = (1+r)B_t + D and GDP growth is missing).
- Stability analysis of a 2x2 system (saddle path) — needed for any open-economy or NK extension, absent.
- Ricardian equivalence itself is stated, never derived from the two-period government-plus-household budget consolidation, which is within easy reach of Lesson A's machinery.

**Missing worked examples.**
- A worked general-equilibrium example (two-period endowment economy clearing the bond market, interest rate determined).
- A three-equation NK comparative-statics example (a supply shock traced through to i, pi, y-hat).
- A UIP/exchange-rate arithmetic example.
- A Bellman-equation example solved by guess-and-verify (log utility cake-eating) to make dynamic programming real.
- A worked identification example: the same series read via a naive regression vs a narrative/natural-experiment design.

**Missing applications.**
- A Taylor-rule estimation exercise on FRED data (the boe-rate-analysis project is linked but the page has no scaffolded exercise).
- Simulation of an AR(1)/system impulse response in a pyrunner to make the difference-equations toolkit tangible.
- No interview-explanation sections (rates-desk framing is in the 'why it matters' bullets).

**Missing coding.**
- Taylor-rule computation/estimation on real (or supplied) inflation and gap data.
- Impulse-response simulation for a difference-equation system (extend the existing debt pyrunner).
- Euler-equation consumption-path simulator (vary beta, r, income profiles).
- A guess-and-verify value-function check by iteration (cake-eating).

**Question gaps vs tier quota.** Current: 5 quiz + 5 bank + 6 hub practice = 16 items plus one 40-mark exam set and 8 flashcards. Tier 1 quota ~75+ plus 2 timed sets and cumulative test: ~60 new questions; proof quota well served (Euler derivations, Ricardian consolidation, stability conditions); coding (~5) via debt/IRF/Taylor simulations; timedExamCount 0.

**Solutions.** Existing solutions complete, with derivations before numbers; volume only.

**Proposed final lesson structure.**
1. **Dynamic optimisation and the Euler equation** — Expansion of existing Lesson A: infinite horizon, transversality in words, CRRA generalisation.
2. **Dynamic methods: difference and differential equations** — The missing toolkit lesson: scalar and 2x2 systems, eigenvalue stability, saddle paths, coded impulse responses.
3. **Dynamic programming** — Bellman equation used, not just displayed: cake-eating solved by guess-and-verify; link to FESC and AML Bellman material.
4. **General equilibrium and growth** — Two-period endowment GE worked example; Solow mechanics and the Ramsey connection — covering the learning outcome the page currently skips.
5. **Fluctuations: the three-equation model** — IS, Phillips curve and policy rule assembled; supply vs monetary shocks traced through with a worked comparative-static.
6. **Monetary policy and Taylor rules** — Expansion of existing Lesson B: rule estimation exercise on data, ZLB and unconventional tools, expectations anchoring.
7. **Fiscal policy, debt dynamics and Ricardian equivalence** — Expansion of existing Lesson C: debt equation derived from accounting, equivalence derived then broken assumption by assumption.
8. **Open-economy macroeconomics** — The absent topic: UIP, exchange-rate regimes, Mundell–Fleming logic with worked arithmetic.
9. **Identification in empirical macro and the three crises** — Simultaneity formalised, narrative shocks and natural experiments as methods, absorbing the crises case study as the applied close.

**Notes.** The methods lesson (proposed Lesson 2) unblocks everything else and should be authored first; without systems stability nothing open-economy or NK can be done honestly.

## y3-big-data-for-economic-growth-and-development — Big Data for Economic Growth and Development
**Page:** `content/year-3/big-data-for-economic-growth-and-development.html` · **status** reviewed · **tier** 1 (Tier 1 confirmed as assigned: the module carries real theory (Solow, O-Ring), real econometrics (measurement error, identification) and coding — but note nine of its twelve checklist topics currently have little or no content, so this is one of the largest builds in the batch.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 3,862 words, 1 quizzes with 5 questions, 3 worked-example headings, 6 collapsible solutions, 0 code blocks (1 runners), 1 problem set(s) (ps-y3-big-data-for-economic-growth-and-development), 9 flashcards, 5 bank questions, 6 external resource links.

**Strengths.**
- The Solow treatment is properly derived (steady state isolated step by step with rules named, convergence rate λ=(1−α)(n+g+δ), half-life 13.0 years) and the practice solutions carry the two killer results: s↑ raises levels not growth, and the 900-fold saving ratio reductio for thirty-fold gaps.
- The O-Ring lesson derives the sorting gain identity (q_H−q_L)² and scales it honestly (0.95^10/0.90^10 = 1.72), with the place-premium migration answer connecting theory to a module topic.
- The night-lights lesson is the best of the three: a from-first-principles OLS simulation with verified output (0.2853 vs true 0.30), the attenuation formula, and the professional habit ('which direction does the measurement process push my estimate') stated explicitly.
- The applied data exercise (audit a growth claim with lights/electricity/partner-import proxies) is a genuine dress rehearsal for the real module's 70% final paper.
- ps-y3-big-data-for-economic-growth-and-development exists at exam level (40 marks, 75 min).

**Missing prerequisite explanations.**
- Growth accounting is assumed from Macroeconomics 2 ('the macro vocabulary the theory half builds on') but never restated, though the module's own topics need it.
- Cobb–Douglas properties (capital share = α, constant returns) used without a refresher paragraph or link.

**Missing theory.**
- Structural transformation holds a checklist row and appears in the overview, but there is no content at all — no sector-share facts, no Lewis/dual-economy model, no reallocation arithmetic.
- Human-capital-augmented Solow (Mankiw–Romer–Weil) and any endogenous-growth sketch (Romer) — absent; the page's own conclusion ('the door through which... the misallocation literature enters') opens a door with nothing behind it.
- Convergence empirics: β- vs σ-convergence never defined despite 'conditional convergence' being a key definition.
- Partial vs general equilibrium is a checklist topic taught only via one mistakes-box bullet and one quiz question — no displacement model or worked GE adjustment.
- Text data as evidence holds half a checklist row ('text and satellite data') with zero text content — no newspaper/procurement examples, no method sketch.
- Spatial econometrics: nothing on clustered/Conley standard errors or spatial autocorrelation despite 'geospatial data and econometrics' being a named topic.
- The seven applied themes (urbanisation, infrastructure, migration, firm productivity, natural resources, corruption, culture) have at most one passing example each; none has a treated seminal paper (question, design, finding, limitation), which is the module's own tick-the-box standard.

**Missing derivations / proofs.**
- The convergence-speed linearisation is asserted ('linearising gives λ'); the Taylor-expansion derivation should be shown at Tier 1.
- The attenuation-bias formula is asserted; the plim derivation is four lines and belongs in the lesson.
- Golden-rule saving rate: absent entirely (natural proof-layer content).
- O-Ring equilibrium wages (marginal product B·∏q_m stated in a solution but never derived as the wage schedule).

**Missing worked examples.**
- A growth-accounting decomposition on real-style numbers (ΔY/Y = αΔK/K + (1−α)ΔL/L + TFP residual).
- A structural-transformation example (sector shares over time, reallocation contribution to aggregate productivity).
- A GE displacement calculation (the road example quantified: village gain vs neighbour loss vs net).
- A corruption-measurement example (e.g. procurement prices or the lights-vs-reported-GDP audit done with actual numbers rather than as an exercise sketch).
- A misallocation example (MPK dispersion across two firms, output gain from reallocation).
- A text-data mini example (tone/count index from a toy corpus).

**Missing applications.**
- Per-theme seminal-paper capsules (the checklist tells students to summarise 'question, design, finding, limitation' for one paper per topic but the page never models this).
- No mini-project or coding assignment despite Tier 1 deepest-module aspirations; the audit exercise is the obvious candidate to formalise.

**Missing coding.**
- Two runners exist (lights simulation). Missing: a geospatial-flavoured exercise (even a gridded toy: merge 'region' coordinates with lights and compute clustered SEs), and the audit exercise as a structured coding assignment with expected outputs.

**Question gaps vs tier quota.** Current: 5 quiz + 5 bank + 6 on-page practice + 1 exam PS (~5 multi-part questions ≈ 20 parts) ≈ 31–36 items vs Tier 1 quota ≥25 retrieval + ≥15 conceptual + ≥15 calculation + ≥8 interpretation + ≥5 proof + ≥5 coding + ≥3 applied case + ≥2 interview ≈ 78+, plus 2 timed problem sets (has 1, needs a second timed mock) and 1 cumulative module test (absent). Retrieval is the biggest hole (5 bank questions vs ≥25).

**Solutions.** All on-page arithmetic verified. Solutions are complete for what exists; the gap is coverage, not correctness.

**Proposed final lesson structure.**
1. **The facts of growth** — Income gaps, PPP measurement, β- and σ-convergence, growth accounting refresher — new.
2. **The Solow model** — Existing lesson 1 absorbed; add golden rule, linearisation derivation, MRW extension.
3. **Beyond capital: human capital, technology and misallocation** — New: MRW empirics, Romer sketch, MPK-dispersion worked example.
4. **The O-Ring economy and the place premium** — Existing lesson 2 absorbed; wage schedule derived; migration and urbanisation connections made concrete.
5. **Structural transformation and urbanisation** — New: sector shares, dual-economy model, reallocation arithmetic, one seminal-paper capsule.
6. **Reading the economy from space** — Existing lesson 3 absorbed; attenuation derived; sensor regimes; clustered/spatial standard errors.
7. **Text and administrative data: corruption, culture, state capacity** — New: text-index mini example, procurement/audit designs, seminal-paper capsules.
8. **Policy at scale: partial vs general equilibrium** — New: displacement worked example, infrastructure and migration evidence, the final-paper playbook.

**Notes.** Roughly five of eight lessons are substantially new content; the question-bank build (≈50 new questions), second timed set and cumulative test are a further large block. The registry part will need per-lesson entries replacing the single overview entry.

## y3-derivatives-and-structured-products — Derivatives and Structured Products
**Page:** `content/year-3/derivatives-and-structured-products.html` · **status** reviewed · **tier** 1 (Tier 1 confirmed — the most canonical Tier 1 candidate in the batch (core quant-interview material, oral-exam assessed, dense formula content). Existing page is high quality but covers perhaps a third of a proper syllabus.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 4,265 words, 1 quizzes with 5 questions, 3 worked-example headings, 6 collapsible solutions, 0 code blocks (1 runners), 1 problem set(s) (ps-y3-derivatives-and-structured-products), 9 flashcards, 5 bank questions, 5 external resource links.

**Strengths.**
- All three embedded lessons carry verified arithmetic at full precision: forward arbitrage harvest (103.8212, profit 1.1788), binomial price by both risk-neutral and explicit replication routes (10.7843, replica checked in both states), and Black–Scholes with every intermediate to 6 d.p. plus a runnable checker whose output matches (5.5760; parity put 9.0127).
- The risk-neutral probability is taught correctly and repeatedly as 'a pricing device, not a forecast', with the colleague-fallacy practice question directly targeting the probability-misinterpretation pattern.
- The Greeks P&L question (delta zero, gamma positive, vega negative on a gap plus vol fall) is genuine desk-level teaching.
- The capital-protected-note case study reverse-engineers the fee (fair participation 82.4% vs offered 75%) and names issuer credit risk — honest and practical.
- Registry flashcards are formula-complete and well-written; the module's oral-exam assessment note correctly reorients preparation towards saying arguments aloud.

**Missing prerequisite explanations.**
- Continuous compounding vs annual compounding is flagged as a trap but never taught as a conversion (e^r ↔ (1+r_annual)); a short prerequisite block is needed given the compounding-convention mistake pattern.
- The lognormal distribution is invoked ('terminal distribution converges to lognormal') with no statement of what that means or a link back to Probability and Statistics.

**Missing theory.**
- Option strategy anatomy: payoff diagrams, spreads, straddles, collars, covered calls — the 'introduction to derivatives' topic implies them and the oral exam will ask them; entirely absent.
- Futures mechanics: margining, marking-to-market, futures-vs-forward distinction is one parenthesis.
- American options and early exercise: named only as a Black–Scholes caveat; no tree treatment, no 'never exercise an American call on a non-dividend stock' result.
- Dividends: the forward with yield q exists, but no dividend-adjusted Black–Scholes or tree.
- Implied volatility and the smile/skew: vega is taught but implied vol — the quantity desks actually quote — is never defined.
- Multi-step trees beyond two periods and the CRR parameterisation (u=e^{σ√Δt}) — the binomial→BS bridge is asserted, never exhibited.
- Structured products breadth: autocallables and reverse convertibles are name-checked in the overview but only the capital-protected note is decomposed.
- Theta and rho barely appear; no discussion of the gamma–theta trade-off that completes the hedging story.

**Missing derivations / proofs.**
- Risk-neutral derivation of Black–Scholes from the lognormal expectation (the natural Tier 1 proof layer; the full PDE route can stay in Financial Engineering).
- Proof that no-arbitrage ⟺ d < R < u ⟺ q ∈ (0,1) in the binomial model.
- Derivation (or at least verification by differentiation) of Δ = N(d₁) — students routinely believe it is 'obvious' from the formula, which it is not.
- The binomial→Black–Scholes limit argument sketched with the CRR parameterisation.

**Missing worked examples.**
- An American put priced on a two-step tree with the early-exercise comparison at each node.
- An implied-volatility backout (given a market price, solve for σ by bisection — pairs naturally with a runner).
- A two-period delta-hedging P&L simulation showing gamma bleed (the 'hedge set once drifts unhedged' claim, computed).
- A reverse convertible decomposed and priced (bond minus put) to complement the capital-protected note.
- A futures daily-settlement cash-flow table.

**Missing applications.**
- Market-data application is a checklist topic but the page's only real-data instruction is 'pull a five-year rate and an index option quote' — a structured exercise with a worked instance is needed.
- Oral-exam rehearsal: given 40% oral assessment, a say-it-aloud drill bank (2–4 sentence replication arguments) is the module-specific interview layer and is missing beyond flashcards.

**Missing coding.**
- One BS runner exists. Missing: a binomial-tree pricer task (small/medium/challenge ladder per §4 coding pattern), an implied-vol solver, and a delta-hedging simulation — this module is the batch's most natural home for a graded coding assignment.

**Question gaps vs tier quota.** Current: 5 quiz + 5 bank + 6 on-page practice + 1 exam PS (~5 multi-part) ≈ 30 items vs Tier 1 quota ≈ 78+ (≥25 retrieval alone vs 5 bank questions now), plus 2 timed sets (has 1 exam set; needs a second timed mock), 1 cumulative module test (absent), ≥5 proof questions (currently 0 explicitly), ≥5 coding questions (currently 0 assessed), ≥2 interview questions (flashcards exist but no assessed interview items).

**Solutions.** All checked numbers verified (including the 9.0127 vs 9.0128 rounding note, which is exactly the right teaching). Coverage, not correctness, is the gap.

**Proposed final lesson structure.**
1. **Contracts and payoffs** — New: forwards/futures/options mechanics, margining, payoff diagrams and strategy anatomy.
2. **No arbitrage, cash-and-carry and put–call parity** — Existing lesson 1 absorbed; parity with dividends, compounding conversions, proofs.
3. **Binomial pricing I: replication and risk-neutral valuation** — Existing lesson 2 absorbed; d<R<u ⟺ q∈(0,1) proved.
4. **Binomial pricing II: multi-step trees, American exercise, dividends** — New: CRR parameterisation, backward induction at scale, early-exercise worked example.
5. **Black–Scholes and implied volatility** — Existing lesson 3 first half; risk-neutral derivation, implied-vol backout, smile as model diagnosis.
6. **The Greeks and dynamic hedging** — Full Greek set with derivations, gamma–theta trade-off, hedging P&L simulation.
7. **Structured products** — Capital-protected note, reverse convertible and autocallable decomposed; fee-finding as a method.
8. **Market data and the oral exam** — Real-quote exercises, say-it-aloud drill bank, coding assignment (tree pricer + implied-vol solver).

## y3-economics-and-finance-of-climate-change — Economics and Finance of Climate Change
**Page:** `content/year-3/economics-and-finance-of-climate-change.html` · **status** reviewed · **tier** 1 (Tier 1 confirmed — the finance half and the mitigation core are strong; the gap is that four checklist topics (growth-emissions, capture, physical risk, green finance) plus the SCC construction itself have no worked content.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 3,948 words, 1 quizzes with 5 questions, 3 worked-example headings, 6 collapsible solutions, 0 code blocks (1 runners), 1 problem set(s) (ps-y3-economics-and-finance-of-climate-change), 8 flashcards, 5 bank questions, 6 external resource links.

**Strengths.**
- Lesson A proves the point it teaches: the least-cost allocation is solved (60/30 at £60/t), total costs are integrated under both MAC curves, and the uniform standard's £337.50 excess cost is computed — 'that saving is the entire case for pricing carbon' is earned, not asserted; practice solution 2's tax-vs-cap discussion is a fair Weitzman-in-words treatment.
- Lesson B stages the Stern–Nordhaus disagreement as arithmetic (3.1% vs 1.4% Ramsey rates producing a 2.30x PV ratio on the same £1trn damage) and practice solution 2's observation that the quadratic form, not the calibration, dictates damage ratios is exactly the right critical point.
- Lesson C's transition-risk shortcut (proportional value loss = p_C E / F, discount spread cancelling) is derived, verified, and extended through pass-through and the stranding boundary; practice solution 1 reaches the F - p_C E = 0 survival threshold.
- The stranding-thresholds pyrunner with its three extensions (solve for the zero-value price, add theta, declining emissions path) is a well-designed applied exercise.
- Scope 1/2/3 treatment includes the double-counting-by-design point most sources fumble.
- Exam set exists (ps-y3-economics-and-finance-of-climate-change, assessments-ps-year3-c.js).

**Missing prerequisite explanations.**
- The MAC total-cost integrals assume definite-integration fluency with no link to fc-integration.
- The Ramsey rule is used without connecting eta to the utility-curvature material the student met in Health Economics/Micro — one bridging box would unify the three modules' uses of concavity.
- Growing-perpetuity conditions (r > g) are used via corporate finance; a one-line back-reference exists for valuation but not for the SCC context.

**Missing theory.**
- Growth-emissions economics (topic 1): no Kaya identity, no decoupling arithmetic, despite being the checklist's first topic.
- Prices vs quantities under uncertainty is handled only verbally; the Weitzman slopes logic (relative slopes of MAC and marginal damage) deserves its diagrammatic/algebraic statement — it is flagged as 'a core exam discussion'.
- Carbon capture (topic 3): no content at all — no cost-per-tonne comparison against the MAC framework it naturally slots into.
- Physical risk (topic 10): one contrast paragraph; no expected-annual-loss framework, no return-period arithmetic, no adaptation cost-benefit example despite 'estimate the need for, potential of, and effect of adaptation' being a learning outcome.
- Green finance instruments (topic 11): definitions only; no greenium computation, no sustainability-linked coupon-step example.
- ETS design detail (allocation, banking, price floors/ceilings, MSR-style stability): absent beyond the tax/cap comparison.

**Missing derivations / proofs.**
- The least-cost theorem is stated and used; the one-paragraph proof (reallocate a tonne between unequal-MAC firms) is given as intuition but never formalised with the Lagrangian it comes from.
- No derivation of the Ramsey rule itself (it drops from the sky; the Euler-equation derivation lives one module away in Advanced Macro and should be cross-built).
- SCC as a discounted sum over a damage path is described but never once computed as an actual summation — the module's central object is never constructed.

**Missing worked examples.**
- A Kaya-identity decomposition worked example (emissions = population x GDP/capita x energy intensity x carbon intensity, with real-ish numbers).
- A mini-SCC computation: a damage path from one tonne, discounted at two rates, summed in a table or loop.
- A physical-risk expected-loss example (flood return periods, expected annual loss, value of an adaptation investment).
- A greenium example (two otherwise-identical bonds, yield spread, what it implies).
- A carbon-capture cost example placed on the MAC curve (when does DAC at £x/t beat abatement?).
- A border-carbon-adjustment / leakage arithmetic example for the trade topic.

**Missing applications.**
- The linked climate-finance project is the only real-data pathway; the page itself should scaffold one Our World in Data exercise (emissions/GDP decoupling check, consumption vs production accounting).
- A Monte Carlo SCC exercise (uncertain gamma and r) would deliver the 'uncertainty analysis' half of the IAM topic, currently prose-only.
- No interview-explanation sections (climate stress-testing roles are cited as motivation).

**Missing coding.**
- SCC summation loop over a damage path at two discount rates (make Lesson B's point computationally).
- Monte Carlo over gamma and r for an SCC distribution (IAM uncertainty analysis).
- Kaya-identity decomposition on Our World in Data country series.
- Extend the stranding pyrunner with pass-through and declining-emissions parameters as guided tasks.

**Question gaps vs tier quota.** Current: 5 quiz + 5 bank + 6 hub practice = 16 items plus one 40-mark exam set and 8 flashcards. Tier 1 quota ~75+ plus 2 timed sets and cumulative test: ~60 new questions; proof quota modest but available (least-cost theorem, Ramsey derivation, damage-ratio structure); coding (~5) via SCC loop, stranding scenarios, Kaya decomposition; timedExamCount 0.

**Solutions.** Existing solutions complete and verified; volume only.

**Proposed final lesson structure.**
1. **Growth, technology and emissions** — Kaya identity worked and coded, decoupling vs offshoring (consumption-based accounting), the module's currently absent opening topic.
2. **Least-cost mitigation and carbon pricing** — Expansion of existing Lesson A: theorem proved via Lagrangian, MAC-curve construction, carbon capture priced onto the curve.
3. **Instrument choice: taxes, caps and trade** — Weitzman prices-vs-quantities formalised, ETS design features, leakage and border adjustments with worked arithmetic.
4. **Carbon accounting** — Scopes with a firm-level worked inventory, CO2e horizons, why Scope 3 double-counts by design; a small applied audit exercise.
5. **IAMs, damages and discounting** — Expansion of existing Lesson B: Ramsey rule derived (Euler bridge to Advanced Macro), an actual SCC computed in a loop, Monte Carlo uncertainty.
6. **Transition risk and climate-sensitive valuation** — Expansion of existing Lesson C: pass-through, abatement option value, stranding thresholds; absorbs the scenario pyrunner.
7. **Physical risk and adaptation** — Expected annual loss, return periods, adaptation cost-benefit with discounting — the learning outcome currently unserved.
8. **Green finance** — Instruments, the greenium as an empirical question with a worked bond comparison, climate stress tests and portfolio-level exposure.

**Notes.** The module never actually computes a social cost of carbon despite defining it as the theoretically correct tax — building that computation (proposed Lesson 5) is the highest-value single addition.

## y3-financial-engineering-and-stochastic-calculus — Financial Engineering and Stochastic Calculus
**Page:** `content/year-3/financial-engineering-and-stochastic-calculus.html` · **status** reviewed · **tier** 1 (Tier 1 confirmed, and this module should be treated at the deepest end of Tier 1 (>=75 bank questions, 3 graded sets, timed mock, coding assignment, mini-project): it is the platform's flagship quant module, the user's stated career direction, and the current page already writes cheques (ICAPM, entropy bounds, dynamic programming) that only a deep build can cash.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 4,910 words, 1 quizzes with 5 questions, 3 worked-example headings, 6 collapsible solutions, 0 code blocks (0 runners), 1 problem set(s) (ps-y3-financial-engineering-and-stochastic-calculus), 9 flashcards, 5 bank questions, 6 external resource links.

**Strengths.**
- The three embedded core lessons are genuinely good miniatures: the SDF lesson derives all three corollaries (R_f = 1/E[m], the price decomposition, the beta form) with algebra shown, and the two-state worked example verifies the HJ bound holding with equality and explains why (|rho| = 1 with two states).
- The Ito lesson's GBM example carries the mean/median distinction and volatility drag through to numbers (median 112.75 vs mean 117.35), and the binomial lesson prices the same call three ways (replication, risk-neutral q, martingale check) — exactly the right pedagogy.
- The equity-premium-puzzle case study is a real applied case: four verified steps from Sharpe ratio to gamma >= 18.6, with a Ken French data exercise attached.
- The exam problem set (ps-y3-financial-engineering-and-stochastic-calculus in assessments-ps-year3-a.js) is excellent: five 8-mark multi-part questions spanning mean-variance, an explicit APT arbitrage construction, Arrow-price SDF extraction, martingale proofs for W_t^2 - t and the exponential martingale, and a binary-option pricing chain, all with complete mark schemes and solutions.
- Common-mistakes box maps every trap to a mistake-pattern id, and the formula summary is complete for the material actually covered.

**Missing prerequisite explanations.**
- Filtrations and conditional expectation E[X | F_s] are used in the martingale definition and the exam set's proofs but are never explained anywhere on the platform — a short prerequisite section (information sets, tower property) is needed before Lesson 8 can be honest.
- The Taylor-expansion origin of Ito's lemma is asserted ('the second-order term promoted to first order') but the second-order Taylor expansion itself is not walked through; link back to fc-differentiation/fc-sequences-series and show the expansion once in full.
- Lognormal distribution mechanics (E[e^X] for normal X) are used repeatedly (GBM mean, exponential martingale) without a stated derivation; one boxed derivation of the lognormal mean is a prerequisite for three separate lessons.

**Missing theory.**
- Mean-variance portfolio theory and the CAPM are on the topic checklist but have no teaching content at all on the page — the module's entire first arc (frontier, two-fund separation, CAPM, APT, cross-section) exists only inside the problem set.
- Dynamic programming and intertemporal risk (topic 7) and the ICAPM (topic 11): zero content beyond one sentence in the exam set's solution 5(d). No Bellman equation, no hedging-demand discussion.
- Complete vs incomplete markets is asserted in one line; no treatment of state prices, spanning, or why incompleteness leaves an SDF set rather than a point.
- Entropy bounds are name-checked twice (topic list, exam set) but never defined or computed.
- Brownian motion as the scaling limit of the random walk (topic 8) is described in two sentences of intuition; no quadratic-variation treatment, which the module's own exam question 4(a) relies on.

**Missing derivations / proofs.**
- No derivation of the minimum-variance frontier or of the CAPM from the SDF (the page claims 'the CAPM is the special case where m is affine in the market return' without ever showing it).
- HJ bound: the Cauchy–Schwarz step is gestured at but a clean two-line proof from 1 = E[mR] is never laid out as a proof.
- Girsanov is only 'working statement'; a proof sketch for the discrete/binomial case (the q_i = pi_i m_i / E[m] tilt generalising) would be within reach and is absent.
- No Black–Scholes derivation despite the exam set pricing a binary option with d_2 — the formula appears from nowhere.
- Martingale property proofs (W_t^2 - t, exponential martingale) exist only inside the problem-set solutions, not as taught material.

**Missing worked examples.**
- Mean-variance optimisation with two risky assets and the tangency portfolio (only in the PS, not taught).
- An APT replication/arbitrage example on the page (only in the PS).
- A dynamic-programming example (two-period consumption-portfolio choice solved by backward induction).
- An Ornstein–Uhlenbeck or Vasicek example — Ito applied to anything other than ln S and S^2.
- A Monte Carlo simulation of GBM paths verifying E[S_T], the median and P(S_T > K) against the closed forms.
- A two-period binomial tree (all current tree examples are one-period).

**Missing applications.**
- No coding application at all: codeBlocks 0, pyRunners 0 — indefensible for this module. GBM path simulation, binomial-tree convergence to Black–Scholes, and an HJ-bound computation on real Ken French data are the obvious three.
- The Ken French data exercise is described but not scaffolded with code.
- No explicit interview-explanation sections, despite the page itself noting 'write down Ito's lemma and apply it to ln S_t' is a standard quant-interview opener.

**Missing coding.**
- GBM path simulation with verification of closed-form moments (pyrunner).
- Binomial-tree pricer converging to Black–Scholes as steps increase.
- HJ-bound computation on downloaded market data (the case study's data exercise, made runnable).
- A coding assignment (options-pricing tool tie-in) if the module is treated at the deepest tier, which it should be for this platform's quant-finance orientation.

**Question gaps vs tier quota.** Current: 5 quiz + 5 bank + 6 hub practice questions = 16 standalone items, plus one 40-mark exam set (5 multi-part questions) and 9 flashcards. Tier 1 quota: >=25 retrieval + >=15 conceptual + >=15 calculation + >=8 interpretation + >=5 proof + >=5 coding + >=3 applied case + >=2 interview (~75+ items), 2 timed problem sets and 1 cumulative module test. Roughly 60 new bank/practice questions needed; proof and coding categories currently at zero; timedExamCount is 0 (the existing set is exam-level but not timed-mode) and there is no module test.

**Solutions.** No quality gap: every existing practice question, quiz item and the exam set carry complete, python3-verified solutions with rules named. The deficiency is entirely volume — new questions must match this standard.

**Proposed final lesson structure.**
1. **Mean-variance portfolio choice** — Frontier derivation with two risky assets, tangency portfolio, two-fund separation, fully worked matrix-form example.
2. **The CAPM and its discontents** — Equilibrium derivation, SML, empirical failures of beta; alpha as a testable restriction.
3. **APT, factor models and the cross-section** — Factor replication and arbitrage construction (absorbing exam-set Q2 as taught material), value/size/momentum evidence.
4. **The stochastic discount factor** — Expansion of existing core lesson 1: existence/uniqueness, state prices, complete vs incomplete markets, the three corollaries derived and drilled.
5. **Volatility and entropy bounds and the equity premium puzzle** — HJ bound proved from 1 = E[mR]; entropy bounds defined; absorbs the existing case study with the data exercise made runnable.
6. **Dynamic programming and intertemporal choice** — Bellman equation, two-period backward-induction portfolio problem, hedging demands and the ICAPM idea.
7. **Random walks, Brownian motion and quadratic variation** — Scaling limit, (dW)^2 = dt made precise, filtrations and conditional expectation as prerequisites for martingales.
8. **Ito calculus** — Expansion of existing core lesson 2: Taylor origin shown in full, product rule, OU process, S^2 and ln S examples plus Monte Carlo verification code.
9. **Martingales, Girsanov and the risk-neutral measure** — Expansion of existing core lesson 3: martingale proofs taught (not only in PS solutions), discrete Girsanov derivation, fundamental theorems.
10. **Risk-neutral pricing: binomial trees to Black–Scholes** — Multi-period trees, replication, convergence to Black–Scholes with the d_1/d_2 formula derived via the martingale method; binary options; coded pricer.

**Notes.** The single largest structural fault: the module's first arc (portfolio choice, CAPM, APT, cross-section) is examined in the problem set but never taught on the page — students meet mean-variance algebra for the first time inside a timed exam question. Registry file /Users/arvindthandi/efds-study-platform/data/parts/module-y3-financial-engineering-and-stochastic-calculus.js needs the lesson array expanded from 1 overview entry to the full lesson list with per-lesson gates.

## y3-health-economics — Health Economics
**Page:** `content/year-3/health-economics.html` · **status** reviewed · **tier** 1 (Tier 1 confirmed — the insurance-economics core is already strong; the upgrade fills the industry half (agency, pharma, regulation) which currently exists only as definitions.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 4,842 words, 1 quizzes with 5 questions, 3 worked-example headings, 6 collapsible solutions, 0 code blocks (1 runners), 1 problem set(s) (ps-y3-health-economics), 8 flashcards, 6 bank questions, 6 external resource links.

**Strengths.**
- Lesson 1 integrates the risk-premium calculation with the moral-hazard deadweight-loss integral in one design story ('full insurance maximises risk protection and moral hazard'), with the DWL computed by explicit antiderivatives and the quadratic-growth-of-the-triangle point drawn out.
- Lesson 2 is unusually good: a two-type death spiral computed to the pound (WTP 396 vs pooled premium 1080), a continuum unravelling model solved algebraically (pi* = T/(2 - 1/k)) and then verified by a fixed-point iteration in a live pyrunner with a comparative-static (k = 1.5) extension.
- Lesson 3's HTA treatment computes ICER, NMB at two thresholds, verifies the break-even threshold equals the ICER, and shows discounting shaving 12% off late-arriving QALYs; practice solution 2 (screening vs treatment) is a genuinely sophisticated opportunity-cost argument.
- The DiD case study computes the estimate, names the three referee questions (parallel trends, composition, value-not-volume) and links the RAND welfare question back to Lesson 1.
- Exam set exists (ps-y3-health-economics, assessments-ps-year3-b.js).

**Missing prerequisite explanations.**
- Jensen's inequality is cited in the formula table ('positive under concavity') but never explained — one small box would anchor the whole risk-premium apparatus.
- The DWL integral assumes comfort with definite integration of linear functions; a one-line link to fc-integration's relevant lesson exists nowhere on the page.

**Missing theory.**
- Doctor–patient agency and supplier-induced demand (topic 5): a definitions-box entry only; no agency model (payment systems — fee-for-service vs capitation — and their incentive algebra are absent).
- Pharmaceutical innovation and pricing (topic 7): one definitions-box paragraph on the static/dynamic trade-off; no patent-race or pricing model, no patent-cliff arithmetic.
- Grossman-style demand for health (topic 6 'determinants of healthcare demand and supply'): nothing.
- Rothschild–Stiglitz separating equilibrium: the natural next step after the unravelling model, absent (selection remedies are listed but the screening-contract logic is not modelled).
- Competition and regulation of healthcare markets (topic 11): no content.
- Equity weighting formalism (equity vs efficiency, topic 10): discussed in prose in one solution; no explicit treatment.

**Missing derivations / proofs.**
- Risk premium via the Arrow–Pratt approximation (RP ≈ 0.5 * A(w) * variance) — would connect the numeric examples to a general formula and is absent.
- The conditional-expectation step in the unravelling model (E[mu | mu >= pi/k] = (pi/k + T)/2) is used without derivation (one line for a uniform distribution).
- No formal statement/derivation of the DiD estimator from the potential-outcomes two-by-two, despite it being the case-study workhorse.

**Missing worked examples.**
- A payment-incentives example (same patient under fee-for-service vs capitation, induced quantity compared).
- A pharmaceutical pricing example (monopoly pricing under patent, then generic entry, revenue path / patent cliff).
- A Rothschild–Stiglitz contract-menu example with two types.
- A cost-effectiveness plane / dominance example with more than three options and extended dominance.
- A probabilistic sensitivity example for NMB (the page notes NMB 'averages correctly over uncertain parameters' but never shows it).

**Missing applications.**
- The DiD case study should become a coded exercise (the platform's did-policy-evaluation project is linked but the page itself has only one pyrunner, in Lesson 2).
- No use of real data (Our World in Data is listed as a resource but no exercise touches it).
- No interview-explanation sections.

**Missing coding.**
- DiD in code: simulate two regions with and without parallel trends, show the estimator succeed and fail.
- Extend the unravelling pyrunner to plot insured share against k (comparative statics loop).
- An ICER/NMB probabilistic-sensitivity Monte Carlo (uncertain costs and QALYs).

**Question gaps vs tier quota.** Current: 5 quiz + 6 bank + 6 hub practice = 17 items plus one 40-mark exam set and 8 flashcards. Tier 1 quota ~75+ plus 2 timed sets and cumulative test: ~55-60 new questions needed; proof questions natural (Jensen, Arrow–Pratt, unravelling fixed point, DiD identification); coding questions (~5) via the DiD and unravelling simulations; timedExamCount 0.

**Solutions.** Existing solutions complete and verified; volume only.

**Proposed final lesson structure.**
1. **Why healthcare markets fail** — The full taxonomy (information, agency, insurance-induced distortions, equity constraints) as a proper framework lesson with the Arrow 1963 lineage.
2. **Risk, expected utility and insurance demand** — Expansion of existing Lesson 1 Part A: Jensen, Arrow–Pratt approximation derived, CARA/CRRA examples.
3. **Moral hazard and insurance design** — Expansion of existing Lesson 1 Part B: deductibles vs coinsurance vs stop-loss, RAND experiment evidence, ex ante vs ex post.
4. **Adverse selection: unravelling and screening** — Expansion of existing Lesson 2 plus Rothschild–Stiglitz contract menus and the three policy levers modelled.
5. **Doctor–patient agency and provider payment** — The missing agency model: fee-for-service vs capitation vs DRG incentive algebra, supplier-induced-demand evidence.
6. **Pharmaceutical innovation and pricing** — Patents as a static-vs-dynamic trade-off with a worked monopoly-then-generic pricing example; value-based pricing bridge to HTA.
7. **Valuing health: QALYs, ICERs and HTA** — Expansion of existing Lesson 3: cost-effectiveness plane, extended dominance, PSA with NMB, equity weights.
8. **Empirical evaluation of health policy** — DiD derived from potential outcomes, coded simulation, parallel-trends diagnostics; absorbs the copayment case study.

**Notes.** Three of the twelve checklist topics have real content today; the definitions box is carrying six topics on its own.

## y3-industrial-organisation — Industrial Organisation
**Page:** `content/year-3/industrial-organisation.html` · **status** reviewed · **tier** 1 (Tier 1 confirmed — the existing lessons are the closest of the nine to the target lesson standard; the upgrade is mostly breadth (Bertrand, vertical, collusion, networks) rather than repair.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 5,100 words, 1 quizzes with 5 questions, 3 worked-example headings, 6 collapsible solutions, 1 code blocks (0 runners), 1 problem set(s) (ps-y3-industrial-organisation), 8 flashcards, 6 bank questions, 6 external resource links.

**Strengths.**
- Lesson 1 is close to the target standard already: the Cournot FOC is differentiated term by term with rules named, the second-order condition is checked, the n-firm generalisation nests monopoly and competition, and the L = s/epsilon Lerner rule is verified by two routes in the worked example.
- Lesson 2 contains the platform's best econometrics teaching outside the reference modules: the simultaneity bias is derived algebraically (equilibrium price contains u_d), then demonstrated with a seeded simulation whose OLS slope (-0.831) matches the theoretical biased limit (-0.833) — with expected output shown.
- Lesson 3's deterrence analysis is a real cost-benefit model (limit output derived by rearrangement, deterrence vs accommodation compared, and the practice question flips the conclusion at F = 25 to prove deterrence is 'a strategy, not a reflex').
- The merger case study computes pre/post HHI, price and consumer surplus for a 3-to-2 merger and states the honest caveats (efficiencies, entry, homogeneity) plus a fully specified exercise with expected findings.
- Exam set exists (ps-y3-industrial-organisation, assessments-ps-year3-b.js).

**Missing prerequisite explanations.**
- Nash equilibrium and game-theory basics are assumed from Microeconomics 2 (itself a single hub page) — a compact refresher box (normal form, best response, backward induction) is needed at the top of the theory arc.
- Consumer-surplus integration (the 1/2 b Q^2 triangle) is used without linking back to the definite-integration material in fc-integration.

**Missing theory.**
- Bertrand competition gets one definitions-box line despite being half of the 'strategic interaction' topic — no homogeneous-goods Bertrand paradox derivation, no differentiated-products Bertrand model, which is standard exam material.
- Collusion and repeated games (critical discount factor for sustaining a cartel) are absent entirely, though 'dynamic incentives' is a named topic and cartel logic is mentioned in a quiz explanation.
- Vertical contracting (topic 5): double marginalisation is named in the definitions box but the classic two-stage model — the cleanest solvable model in IO — is never set up or solved.
- Network-market pricing (topic 3) and switching/search costs (topic 6): definitions only, no model of tipping or of switching-cost lock-in pricing.
- Data-acquisition methods (topic 9): no content beyond the overview paragraph.

**Missing derivations / proofs.**
- The L_i = s_i/epsilon rule is asserted 'rearranging firm i's FOC shows' — the rearrangement itself is never shown (it is three lines and belongs in the lesson).
- The HHI–markup aggregation ('share-weighted average markups proportional to HHI') is claimed without derivation.
- Bertrand: no derivation that price = MC with two firms under homogeneous goods.
- The biased OLS limit (-0.833) is stated 'theory predicts'; the plim computation for the simulated design would complete the lesson's rigour.

**Missing worked examples.**
- A differentiated-products Bertrand worked example (linear demands, reaction functions in prices).
- A double-marginalisation example (integrated vs chain-of-monopolies prices and welfare, plus a two-part tariff fix).
- A cartel-sustainability example (grim trigger, critical delta).
- A diversion-ratio/UPP-style merger screen example to complement HHI (named in 'why it matters' via merger arbitrage, never taught).
- An asymmetric-cost Cournot example (all current examples are symmetric).

**Missing applications.**
- Merger-simulation code: Lesson 2's IV simulation is excellent but the case study's screen should end with a small coded demand-estimation-to-merger-simulation pipeline, mirroring what the page says professionals do.
- The data-acquisition topic (scraping, surveys, experiments) needs at least one concrete applied exercise, e.g. a price-scraping design brief with legal/ethical notes.
- No interview-explanation sections.

**Missing coding.**
- Extend the existing IV simulation into a pyrunner students can modify (vary instrument strength, shock variances).
- A merger-simulation script: estimate demand from simulated data, recompute Cournot equilibrium post-merger.
- Best-response/equilibrium plotting or iteration exercise (tatonnement to Nash).

**Question gaps vs tier quota.** Current: 5 quiz + 6 bank + 6 hub practice = 17 items plus one 40-mark exam set and 8 flashcards. Tier 1 quota ~75+ plus 2 timed sets and a module test: needs ~55-60 new questions (proof category natural here: FOC/SOC arguments, Lerner rule, Bertrand paradox, critical discount factor), a second timed set and a cumulative test (timedExamCount 0).

**Solutions.** Existing solutions are complete, with rules named and cross-checks; volume is the gap.

**Proposed final lesson structure.**
1. **Market power and welfare: monopoly, Lerner and HHI** — Monopoly pricing rule derived, Lerner and HHI relationships proved, welfare triangles with integration link.
2. **Cournot competition** — Expansion of existing Lesson 1: asymmetric costs, n-firm comparative statics, conjectural context.
3. **Bertrand competition and product differentiation** — The Bertrand paradox proved; differentiated-products price competition with worked reaction functions — the largest current theory hole.
4. **Commitment, entry deterrence and collusion** — Expansion of existing Lesson 3 plus repeated games and the critical discount factor.
5. **Vertical relations** — Double marginalisation solved in full, two-part tariffs, RPM and exclusivity as remedies/harms.
6. **Network markets, switching and search costs** — Tipping model, penetration pricing, a simple switching-cost pricing model with numbers.
7. **Demand estimation and identification** — Expansion of existing Lesson 2: plim derivation, instrument validity discussion, coded IV exercise as pyrunner.
8. **Competition policy in practice** — Merger screens (HHI, diversion ratios), merger simulation with code, sector cases and data-acquisition methods; absorbs the case study.

**Notes.** One code block already exists and runs to stated expected output; this module and Advanced ML are the templates the other Year 3 pages should be raised to.

## y3-investment-and-portfolio-management — Investment and Portfolio Management
**Page:** `content/year-3/investment-and-portfolio-management.html` · **status** reviewed · **tier** 1 (Tier 1 confirmed. Strong second candidate for deepest-tier treatment given the user's quant-asset-management orientation; at minimum it needs the full Tier 1 quota with a heavy coding component.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 4,328 words, 1 quizzes with 5 questions, 3 worked-example headings, 6 collapsible solutions, 0 code blocks (0 runners), 1 problem set(s) (ps-y3-investment-and-portfolio-management), 9 flashcards, 5 bank questions, 6 external resource links.

**Strengths.**
- Core lesson 1 (alpha vs beta) is the best short treatment of performance evaluation on the platform: the worked example runs decomposition, t-test and the fee logic to the conclusion that a genuinely skilled manager can still be a bad purchase, and solution 1 even computes the years-to-significance (T = 11.6) from the sqrt(T) scaling.
- Core lesson 2 does bootstrap, forward rate and immunisation as one coherent worked chain with a re-pricing check, and names the 2022 LDI gilt episode as motivation.
- Core lesson 3's walk-forward table computed by hand, and the deliberately unstable toy result (the constant forecast beating the expanding mean), teach evaluation honesty better than most textbooks.
- The applied exercise (build and audit a value-and-momentum screen on Ken French data, ending in a one-page pension memo) matches the module's case-based assessment format.
- The exam set (ps-y3-investment-and-portfolio-management, assessments-ps-year3-b.js) exists at 40 marks/75 min with mark scheme.

**Missing prerequisite explanations.**
- Matrix-form portfolio algebra (weights vector, covariance matrix, w'Σw) is named as a prerequisite ('linear algebra at level 3') but the page never actually uses or bridges it — the upgrade must show the two-asset case in matrix form once before using it.
- Regression standard errors and the t-test are leaned on (alpha significance) with no link back to the inference material in y2-econometrics-1 lesson pages.
- No explanation of continuous vs annual compounding conventions before the fixed-income arm, despite the compounding-convention mistake pattern being invoked.

**Missing theory.**
- Consumption-CAPM (explicitly on the topic checklist) has no content anywhere on the page.
- Market efficiency (topic 3) is referenced but never treated — no taxonomy of weak/semi-strong/strong forms, no joint-hypothesis statement as taught content.
- Behavioural finance and prospect theory (topic 9): nothing beyond the topic checkbox — no value function, no probability weighting, no loss-aversion arithmetic.
- Event studies (topic 8): the t = CAR/(s*sqrt(m)) formula sits in the formula table but the method (estimation window, abnormal returns, CARs) is never taught.
- Liquidity and intermediation frictions (topic 11) and limits to arbitrage: one definition-box entry, no model.
- Convexity is named in Lesson 2's caveats but never defined or computed.

**Missing derivations / proofs.**
- No derivation of the minimum-variance weights formula the exam set uses (w_A = (sigma_B^2 - sigma_AB)/(...)) — it appears fully formed in the PS.
- No derivation of duration as the elasticity of price to yield (the -D* Δy approximation is asserted, not derived from differentiating the PV sum).
- No derivation of the Campbell–Thompson R^2_oos properties or of why shuffled CV fails formally (stated only as a rule).
- No GRS-style logic for testing alphas jointly, though the module's empirical arc points straight at it.

**Missing worked examples.**
- A full event-study worked example (estimation window, abnormal return, CAR, t-statistic) — currently formula-only.
- A prospect-theory calculation (valuing a gamble under the value function vs expected utility).
- A convexity-corrected price change compared against exact repricing.
- A three-bond bootstrap (current example stops at two maturities).
- A momentum/value portfolio-formation example with actual sorting arithmetic.
- A Sharpe-ratio annualisation and a full performance table for a strategy.

**Missing applications.**
- No code anywhere (codeBlocks 0, pyRunners 0) despite the module being half about empirical evaluation — the walk-forward table, the factor regression, and the Ken French screen all beg for pyrunners.
- ESG (topic 12) gets one definition; no tracking-error or screened-portfolio arithmetic showing what an exclusion costs.
- No interview-explanation sections despite the page claiming 'is this alpha or beta?' appears in nearly every buy-side interview.

**Missing coding.**
- Factor-regression pyrunner (fit alpha/betas on synthetic or downloaded factor data).
- Walk-forward evaluation loop as runnable code (the Lesson 3 table automated).
- Yield-curve bootstrap in code with a three-plus-maturity curve.
- Value/momentum screen starter script for the Ken French exercise.

**Question gaps vs tier quota.** Current: 5 quiz + 5 bank + 6 hub practice = 16 items, one 40-mark exam set, 9 flashcards. Tier 1 quota ~75+ items across categories plus 2 timed sets and a module test: needs ~60 new questions, with proof (~5, e.g. duration derivation, FWL for factor regressions), coding (>=5) and interview (>=2) categories all starting from zero; second timed set and cumulative test absent (timedExamCount 0).

**Solutions.** All existing solutions are complete and verified; volume is the only gap.

**Proposed final lesson structure.**
1. **Portfolio choice foundations** — Diversification arithmetic, minimum-variance and tangency portfolios derived (the formula the exam set assumes), matrix form introduced.
2. **CAPM, Consumption-CAPM and their empirical record** — SML, the flat-SML evidence, CCAPM Euler-equation link to FESC; empirical test design.
3. **Market efficiency and the joint-hypothesis problem** — Efficiency forms, predictability evidence, why every efficiency test is a model test.
4. **Alpha versus beta: performance evaluation** — Expansion of existing core lesson 1 with fee structures, survivorship, and a coded factor regression.
5. **Value, momentum and multi-factor models** — Portfolio-formation mechanics, factor construction, the value-momentum correlation and combination arithmetic (absorbing the applied exercise).
6. **Event studies and behavioural finance** — Full event-study method with worked CAR example; prospect-theory value function with a computed example.
7. **Bond pricing, duration, convexity and immunisation** — Expansion of existing core lesson 2's second half: duration derived, convexity computed, rebalancing logic; LDI case.
8. **Yield curves: bootstrapping and forward rates** — Expansion of existing core lesson 2's first half: multi-maturity bootstrap in code, forward curves, expectations vs term premia.
9. **Machine learning for return prediction** — Expansion of existing core lesson 3: R^2_oos, Diebold–Mariano idea, leakage taxonomy, coded walk-forward.
10. **Liquidity, limits to arbitrage and ESG investing** — Funding/liquidity frictions model, arbitrage strategies (merger arb bridge to M&A module), ESG screening cost arithmetic.

**Notes.** Five of the fourteen checklist topics (CCAPM, efficiency, event studies, behavioural, liquidity) currently have zero teaching content — the topic checklist promises roughly twice what the page delivers, which is the honest measure of the gap.


# Tier 2 — full academic standard

## fc-inequalities — Inequalities
**Page:** `content/foundation-companion/inequalities.html` · **status** reviewed · **tier** 2 (Tier 2 confirmed. The material feeds Tier 1 modules (convergence conditions, KKT) but the module itself is correctly scoped as support.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 3,235 words, 1 quizzes with 5 questions, 4 worked-example headings, 6 collapsible solutions, 0 code blocks (0 runners), 1 problem set(s) (ps-inequalities-1), 8 flashcards, 6 bank questions, 1 external resource links.

**Strengths.**
- The sign-table workflow is taught as a single universal method covering quadratic and rational cases, with the boundary rules (include numerator zeros under ≤/≥, always exclude denominator zeros) stated crisply and applied in every solution.
- Worked example 4 unfolds a real 95% confidence interval (margin 0.294, interval 2.106–2.694) from the absolute-value sandwich — the best inequality-to-statistics bridge on the platform.
- The quiz's sample-size question (n = 865) verifies both sides of the boundary (margin 0.09996 vs 0.10002) — model rigour.
- The x² < 5x cancellation trap is worked as both a practice question and an explained failure, with the case-split explanation in Solution 5.

**Missing prerequisite explanations.**
- None identified.

**Missing theory.**
- Two-variable inequalities and feasible regions: the budget-set bridge (12x + 8y ≤ 96) is stated but no region is ever sketched or worked — this is the module's biggest conceptual hole given its own economics framing.
- Triangle inequality |a+b| ≤ |a| + |b| — used silently throughout later statistics, absent here.
- The always-positive/always-negative quadratic case (negative discriminant), e.g. proving x² + x + 1 > 0 for all x.
- Chained/double inequalities beyond the absolute-value sandwich; basic inequality-proving technique (e.g. showing x² + 1 ≥ 2x via (x−1)² ≥ 0).

**Missing derivations / proofs.**
- The absolute-value equivalences (|x−a| < r ⟺ sandwich) are asserted; a short case-split derivation belongs in a Tier 2 lesson.
- Order axioms are stated as axioms — acceptable — but the reflection-reverses-order picture deserves one formal line (a < b ⟹ −b < −a from the addition axiom).

**Missing worked examples.**
- Sketching a two-variable feasible region (budget set) and identifying corner points
- A negative-discriminant quadratic inequality (solution set all of ℝ or empty)
- A simple inequality proof via a squared-term argument
- A no-arbitrage bound argument worked end-to-end (the bridge names the technique, never demonstrates it)

**Missing applications.**
- The no-arbitrage option-bound case (S ≥ C ≥ max(S−K,0)-style) is the natural Tier 2 'applied case with mark scheme' and is currently only a bullet point.
- VaR breach-counting inequality named in the project connection but never exercised.

**Missing coding.**
- Optional only at Tier 2: a short numpy/matplotlib feasible-region shading exercise would strengthen lesson 4 but is not quota-mandatory.

**Question gaps vs tier quota.** Current: 5 quiz + 6 bank + 1 problem set (ps-inequalities-1, 25 marks) ≈ 17 assessed questions, 8 flashcards. Tier 2 quota: ≥35 total questions, ≥1 full problem set (met), ≥1 applied case/essay with mark scheme (NOT met). Needs ≈ 18+ additional questions and the marked applied case.

**Solutions.** Existing solutions complete; Solution 6's dual quadratic-formula computation (both the divided and original forms) is a model of self-audit.

**Proposed final lesson structure.**
1. **Linear inequalities and the sign flip** — Order axioms with the reflection derivation, interval notation, boundary handling — absorbs worked example 1.
2. **Quadratic and rational inequalities** — The sign-table workflow in full, negative-discriminant cases, never-multiply-by-unknown-sign discipline — absorbs worked examples 2–3.
3. **Absolute values and interval estimates** — Distance reading, derived equivalences, triangle inequality, confidence intervals and sample-size solving — absorbs worked example 4.
4. **Regions and systems: budget sets and feasible regions** — New: two-variable inequalities, sketching regions, corner points, link to constrained optimisation.
5. **Applied case: bounds in finance and statistics** — No-arbitrage option bounds proved by inequality manipulation, VaR statements, with a B/M-marked case-study mark scheme — supplies the missing Tier 2 applied case.

**Notes.** Hub: /Users/arvindthandi/efds-study-platform/content/foundation-companion/inequalities.html; registry /Users/arvindthandi/efds-study-platform/data/parts/module-fc-inequalities.js. Lacks data-readiness-lesson div.

## y1-accounting — Accounting
**Page:** `content/year-1/accounting.html` · **status** reviewed · **tier** 2 (Tier 2 correct. It is computational enough that Tier 1 was arguable, but its role in the EFDS degree (one service module, no downstream proof chain) supports Tier 2 with a strong calculation bank.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 3,796 words, 1 quizzes with 5 questions, 3 worked-example headings, 6 collapsible solutions, 0 code blocks (1 runners), 1 problem set(s) (ps-y1-accounting), 9 flashcards, 6 bank questions, 4 external resource links.

**Strengths.**
- Core lesson A tracks the accounting equation through five NovaTutor transactions with the equation re-stated after each — the right pedagogy for double-entry intuition.
- Core lesson B works straight-line vs 30% reducing-balance depreciation on the same £24,000 machine, making the pattern difference concrete (£4,000/yr vs £7,200 year 1).
- The DuPont/ROE case study decomposes 16% ROE into margin 8% × turnover 1.25 × leverage 1.6 and reconciles with the direct computation — and the two-retailers comparison makes the decomposition diagnostic.
- ps-y1-accounting exists at the standard 30-mark intermediate level.
- The 'profit is not cash' framing of accruals is the correct conceptual spine for Year 1.

**Missing prerequisite explanations.**
- None serious — the module is self-contained and the discounting bridge correctly leans on foundation-companion exponents/logs

**Missing theory.**
- The statement of cash flows — a full checklist topic with no construction taught (operating/investing/financing, indirect method).
- Double-entry recording as a system: debits/credits, T-accounts, trial balance — the checklist topic says 'double-entry recording of common transactions' but the page works only equation effects, never journal entries.
- The income statement built end-to-end (revenue → gross profit → operating profit → net income); currently assembled implicitly.
- Bad debts, asset disposals and inventory write-downs — checklist topic, zero coverage.
- Budgets and financial planning — checklist topic, zero coverage.
- Annual report analysis as an artefact: reading actual statements, notes, and audit language.

**Missing derivations / proofs.**
- Why the accounting equation always balances under double entry (every transaction has two equal effects — provable in a paragraph, currently implicit)
- Break-even formula derived from the profit function rather than stated
- NPV/IRR relationship and why IRR can mislead (the DCF bridge lesson states techniques without derivation)

**Missing worked examples.**
- A full set of journal entries and T-accounts for one month of transactions, closed to a trial balance
- An indirect-method cash flow statement reconciling net income to operating cash
- A bad-debt provision and a disposal with profit/loss on sale
- An inventory write-down (lower of cost and NRV)
- A cash budget for a quarter
- An NPV vs IRR conflict example

**Missing applications.**
- A real-annual-report walkthrough task (choose a listed retailer; find the three statements; recompute two ratios)
- Accrual red-flags for the quant path: earnings quality, accruals vs cash flow divergence as a signal

**Missing coding.**
- One pyrunner exists; a ratio-calculator/DuPont runner and an NPV runner are natural, but keep coding light at Tier 2

**Question gaps vs tier quota.** On hand: 5 quiz + 6 bank + ~6 practice = 17 questions plus one 30-mark problem set. Tier 2 quota: ≥35 questions (shortfall ≈ 18), ≥1 problem set (met), ≥1 applied case with mark scheme (not met formally — the two-retailers ROE case has no marks; convert it into a marked case with an M/A + B mark scheme).

**Solutions.** Existing solutions are complete and arithmetic-verified. New transaction-cycle questions must show full journal → ledger → statement traceability in solutions, which is more layout work than usual.

**Proposed final lesson structure.**
1. **The accounting equation and the balance sheet** — Absorbs Core lesson A; adds why double entry always balances.
2. **Double entry, the income statement and the trial balance** — New — journal entries, T-accounts, closing to a trial balance and building the income statement.
3. **Adjustments: depreciation, accruals, bad debts and write-downs** — Absorbs Core lesson B; adds prepayments, provisions, disposals and inventory write-downs.
4. **The statement of cash flows** — New — indirect method construction and the profit-vs-cash reconciliation the module's spine promises.
5. **Ratio analysis and reading annual reports** — Absorbs Core lesson C part 1 and the DuPont case (now marked); liquidity/gearing/performance ratios on a real report.
6. **Decisions: CVP, budgets and discounted cash flow** — Absorbs Core lesson C part 2; break-even derived, cash budgets, NPV/IRR with a conflict example.

**Notes.** Registry part has 9 flashcards, 6 bank questions.

## y1-big-issues-in-economics-and-finance — Big Issues in Economics and Finance
**Page:** `content/year-1/big-issues-in-economics-and-finance.html` · **status** reviewed · **tier** 2 (Tier 2 correct: the module is deliberately discursive with quantitative anchors; Tier 1 question quotas (proof, heavy calculation) would distort it.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 3,939 words, 1 quizzes with 5 questions, 3 worked-example headings, 6 collapsible solutions, 0 code blocks (1 runners), 1 problem set(s) (ps-y1-big-issues-in-economics-and-finance), 9 flashcards, 6 bank questions, 6 external resource links.

**Strengths.**
- Three quantitative cores that make a discursive module computable: Lorenz/Gini worked on a five-person economy (cumulative shares 0.05→1.00), bank-leverage arithmetic (λ=20, a 3% asset fall wiping 60% of equity — the 2008 mechanism in four lines), and climate discounting (£100 in 100 years = £36.97, £1.98 or £0.12 at 1%/4%/7%, which IS the Stern–Nordhaus dispute).
- The COVID applied exercise grounds 'V-shaped vs scarring' debates in recovery arithmetic students can check.
- ps-y1-big-issues exists (30 marks) — many discursive modules on other platforms have nothing.
- The framing strand (formulating competing hypotheses, empirical validation) matches the actual Imperial module's methodological ambition.

**Missing prerequisite explanations.**
- Present-value/compounding arithmetic is used at full speed in the climate lesson with only a foundation-companion link; a short recap box is needed
- Percentage-change vs percentage-point conventions (recurrent in inequality and COVID data) never pinned down

**Missing theory.**
- Migration economics — checklist topic, zero coverage.
- Brexit and its economic effects — checklist topic, zero coverage (gravity-equation evidence, trade-cost arithmetic).
- The methodology strand (hypothesis formulation, empirical validation/refutation, evidence weighing) is claimed in four checklist topics but never taught as content — no framework for reading an empirical claim, no identification-vs-correlation discussion beyond passing remarks.
- Inequality beyond the Gini: top income shares, wealth vs income inequality, within- vs between-country decomposition.
- Financial crises beyond leverage: bank runs (Diamond–Dybvig intuition), contagion, and the regulatory response (capital ratios connect directly to the leverage lesson).

**Missing derivations / proofs.**
- Gini from the Lorenz curve in the continuous case (area formula) — the discrete trapezium computation is done but the general formula is not derived.
- Ramsey discounting decomposition r = ρ + ηg — the single most load-bearing equation in the climate lesson's debate, currently absent; without it the 1%-vs-7% choice looks arbitrary rather than parameterised.

**Missing worked examples.**
- A gravity-style trade calculation for the Brexit topic
- A wage-effect decomposition or simple supply-demand shift for migration
- A carbon-price/social-cost-of-carbon calculation
- A bank-run payoff table
- An evidence-weighing exercise: two contradictory abstracts on the same question, adjudicated with a stated framework

**Missing applications.**
- Each big issue needs at least one 'read this real chart/statistic and appraise it' task using the module's own evidence-weighing framework

**Missing coding.**
- One pyrunner exists; a Gini-from-data runner and a leverage-stress-test runner would fit naturally, but coding quota should stay minimal (Tier 2, discursive module)

**Question gaps vs tier quota.** On hand: 5 quiz + 6 bank + ~6 practice = 17 questions plus one 30-mark problem set. Tier 2 quota: ≥35 total questions (shortfall ≈ 18), ≥1 full problem set (met), ≥1 applied case/essay WITH mark scheme (not met — the COVID exercise has no marks; the PS mark scheme is computational, and Tier 2 here needs a marked discursive essay, e.g. 'Does rising inequality threaten financial stability?' with a B-mark scheme per §8b).

**Solutions.** Existing quantitative solutions are complete. The gap: no model answers for discursive prompts anywhere in the module — essay-style questions need model responses plus mark schemes.

**Proposed final lesson structure.**
1. **Economic reasoning and the weighing of evidence** — New — hypotheses, identification vs correlation, magnitude checks, and a reusable appraisal framework; makes the four methodology checklist topics real.
2. **Global inequality** — Absorbs Core lesson A; adds continuous Gini derivation, top shares, within/between decomposition, and a data-appraisal task.
3. **Financial crises** — Absorbs Core lesson B; adds bank runs, contagion, and capital regulation as the policy answer to the leverage arithmetic.
4. **The economics of climate change** — Absorbs Core lesson C; adds the Ramsey rule derivation, social cost of carbon, and carbon-pricing worked example.
5. **Migration and Brexit** — New — labour-market effects of migration, gravity evidence on trade costs, and reading contested empirical literatures honestly.
6. **Pandemic economics and the recovery** — Absorbs the COVID applied exercise; GDP-shock arithmetic, policy response, scarring vs rebound, ending with the marked essay case.

**Notes.** The marked essay with mark scheme is the single highest-value addition. Registry part has 9 flashcards, 6 bank questions.

## y3-behavioural-and-experimental-insights — Behavioural and Experimental Insights
**Page:** `content/year-3/behavioural-and-experimental-insights.html` · **status** reviewed · **tier** 2 (Tier 2 confirmed, but at the top of the band: the module is parametrically quantitative and 70% written exam, so its lessons should be built to near-Tier-1 depth on prospect theory, discounting and social preferences even though the Tier 2 question quota applies.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 4,662 words, 1 quizzes with 5 questions, 3 worked-example headings, 6 collapsible solutions, 0 code blocks (1 runners), 1 problem set(s) (ps-y3-behavioural-and-experimental-insights), 9 flashcards, 6 bank questions, 6 external resource links.

**Strengths.**
- Full TK92 parametrisation taught and computed correctly (v(100)=57.544, prospect value −35.965, indifference gain £251.3, risk-seeking-in-losses comparison −64.74 vs −70.35, w(0.01)=0.0553) — all verified in-page.
- The β–δ preference reversal is computed from both vantage points (37.54 vs 35.92 at day 0; 100 vs 62.70 at day 10) with the one-line mechanism (βδ=0.57 at the front edge, δ=0.95 elsewhere), plus real field evidence correctly cited (Ashraf–Karlan–Yin; DellaVigna–Malmendier; Ariely–Wertenbroch).
- The Fehr–Schmidt acceptance threshold s*=αm/(1+2α) is derived line by line, checked at α=2 and in the α→∞ limit — proper proof-layer content already present.
- The proposer-vs-heterogeneous-population pyrunner is an outstanding applied exercise; the printed table is verified and the economic reading (the selfish optimum is the fair-looking offer) is the right punchline.
- ps-y3-behavioural-and-experimental-insights is a genuine exam-level set (40 marks) with a full M/A mark scheme, verified numbers, and coverage extending the page (mental accounting, subgame perfection).

**Missing prerequisite explanations.**
- Expected-utility theory is invoked as the benchmark ('required curvature is absurd') without a one-paragraph restatement or link to Microeconomics 2's EU treatment — the anomaly cannot land without the norm on the page.
- Subgame perfection is used in the PS but never refreshed on the page.

**Missing theory.**
- Heuristics and biases (anchoring, availability, overconfidence, confirmation) — standard opening block of any behavioural module, entirely absent from the page.
- Mental accounting holds a topic-checklist row but has no lesson: it appears only in the mistakes box and the problem set (theatre-ticket example lives solely in the PS).
- Probability weighting is defined but the four-fold pattern of risk attitudes is never assembled; no mention of cumulative/rank-dependent weighting even as a signpost.
- Behavioural finance applications promised in 'why it matters' (underreaction/overreaction behind momentum and value) are never taught — only the disposition effect is treated.
- Trust, dictator and public-goods games are described in passing but not formally treated (no game forms, no headline parameter facts).
- Nudges/choice architecture and defaults (pension auto-enrolment) — one clause, no content.
- 'Interpreting experimental evidence' checklist row: power, multiple testing and the replication record of behavioural results are mentioned but not taught (no worked power check on a described experiment).

**Missing derivations / proofs.**
- A general demonstration that β<1 generates preference reversal (the condition βδ·L > S > ... derived symbolically rather than only numerically).
- The proposer's optimal offer against a distribution of α types derived analytically (the runner computes it; a derivation layer should accompany it).
- Estimation of λ from choice data — at least a stylised two-choice identification argument, matching the overview's claim that these models are 'estimated from data'.

**Missing worked examples.**
- A worked four-fold-pattern example (lottery ticket + insurance + risky loss + sure gain in one table with w(p) applied).
- A worked mental-accounting example on-page (the PS theatre example should be absorbed and extended to the house-money effect).
- A worked experiment-design example: the page lists design rules but never designs an experiment end to end outside the PS.
- A worked disposition-effect magnitude calculation from stylised brokerage data (Odean is described, not exercised).

**Missing applications.**
- An applied case/essay brief with mark scheme mirroring the real module's 30% individual project (apply behavioural theory to a concrete financial setting) — required for Tier 2 and currently absent.
- Momentum/underreaction connection to the factor-investing project promised in the footer but never made concrete in content.

**Missing coding.**
- One good pyrunner exists; add a λ-and-β estimation exercise (fit parameters to a small synthetic choice dataset) to match the 'parametrised, estimated from data' framing.

**Question gaps vs tier quota.** Current: 5 quiz + 6 bank + 6 on-page practice + 5-question multi-part exam PS (~20 scorable parts) ≈ 35–37 items — nominally at the Tier 2 ≥35 line but thin on retrieval (only 6 bank questions) and missing the applied case/essay with mark scheme. Add ~12 retrieval/conceptual bank questions on the new lesson content plus the essay brief.

**Solutions.** All checked arithmetic verified. Note: the PS brief says 60 minutes/40 marks, while §8b states Y3 elective exam sets use 75 minutes — and the set lives in assessments-ps-year2-b.js rather than a year3 file; worth normalising during the upgrade.

**Proposed final lesson structure.**
1. **Heuristics, biases and the behavioural benchmark** — New: anchoring, availability, overconfidence; expected utility restated as the norm deviations are measured against.
2. **Prospect theory I: reference dependence and loss aversion** — Existing lesson 1 absorbed; add λ-estimation worked example and the general refusal condition.
3. **Prospect theory II: probability weighting and mental accounting** — New: four-fold pattern worked; mental accounting promoted from the mistakes box; house money and framing.
4. **Time inconsistency and self-control** — Existing lesson 2 absorbed; symbolic reversal condition, sophistication vs naivety formalised, commitment-device evidence.
5. **Social preferences and the games that measure them** — Existing lesson 3 absorbed; trust/dictator/public-goods forms added; proposer's problem derived as well as simulated.
6. **Experimental method, evidence and behavioural finance** — Design rules exercised end to end; power and replication; disposition, underreaction and momentum with the factor project link.

## y3-development-economics — Development Economics
**Page:** `content/year-3/development-economics.html` · **status** reviewed · **tier** 2 (Tier 2 confirmed, borderline Tier 1: FGT/RCT/DiD are fully quantitative and the real module has a 50% written exam. Recommend building the methods lessons to Tier 1 depth while holding the Tier 2 question quota, since the thematic half is essay-like.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 3,820 words, 1 quizzes with 5 questions, 3 worked-example headings, 6 collapsible solutions, 0 code blocks (0 runners), 1 problem set(s) (ps-y3-development-economics), 9 flashcards, 5 bank questions, 6 external resource links.

**Strengths.**
- The FGT lesson is exemplary: all three indices computed, then the 20-unit transfer policy experiment computed both ways (P2 0.072 vs 0.104) to show that choosing α is choosing a distributional ethic — theory, arithmetic and ethics in one worked example, all six numbers correct.
- The RCT lesson carries the full inferential chain (SE 0.2828, t 2.83, CI, and the MDE self-critique 'powered to detect 0.8 and found 0.8 — no margin'), and the microcredit solution correctly develops ITT vs LATE with the divide-by-take-up logic.
- The DiD lesson computes the 2×2 both ways (15−7 = 10−2 = 8), gives the regression form with clustering noted, and model answer 2 signs the bias under selection-on-trends and names the event-study diagnostic.
- The mistakes box is precise and module-specific (clustering amnesia, under-powered nulls, takers-vs-non-takers).
- The exam-level PS exists (40 marks, 75 min) and the final quiz question (ITT 0.1 at 25% take-up ⇒ complier effect ≈0.4, CI spans zero and meaningful effects) is one of the best inference questions on the platform.

**Missing prerequisite explanations.**
- Clustered standard errors are commanded ('cluster at the level of randomisation') but never explained — no design-effect formula 1+(m−1)ρ, no worked instance; students cannot obey an instruction they haven't been taught.
- Instrumental-variables logic behind the ITT→LATE scaling is used in a solution without a refresher or link to Econometrics 2.

**Missing theory.**
- Poverty traps: defined and flagged as 'the empirical debate', but no S-shaped income-dynamics model, no threshold diagram, no statement of what the transfer evidence tests.
- Cash and asset transfers: a checklist topic with no taught evidence (unconditional vs conditional results, graduation programmes) — currently only the definition of CCT vs UCT.
- Intra-household bargaining: definition only; no collective/Nash-bargaining model despite being a named topic and driving the 'who receives the transfer' mistake bullet.
- Health and education themes: nothing taught (low demand for high-return prevention, user-fee elasticities, cost-effectiveness comparisons).
- Firms and misallocation: definition only; no MPK-dispersion example, no management-intervention evidence; labour-market frictions and women's-empowerment topics likewise untaught.
- Modern DiD caveats (staggered adoption) are name-checked in a resource blurb but not taught even at signpost level.

**Missing derivations / proofs.**
- The required-n formula is derived in a solution (good) but the MDE≈2.8·SE approximation itself is asserted — one short derivation from size and power would complete it.
- The ITT = take-up × LATE relationship asserted; a two-line derivation under the exclusion restriction belongs in the lesson.
- Design effect for clustered assignment (deff = 1+(m−1)ρ) — absent entirely.

**Missing worked examples.**
- A clustered-SE worked example (naive vs corrected SE on village-assigned treatment).
- A bargaining worked example (transfer to wife vs husband changing the household allocation under a simple collective model).
- A misallocation worked example (two firms, MPK 40% vs 10%, output gain from reallocating a unit of capital).
- A cost-effectiveness worked example in the health/education style (cost per additional year of schooling across interventions).
- A poverty-trap dynamics example (piecewise income transition map iterated from two starting points).

**Missing applications.**
- An essay/applied-case brief with mark scheme mirroring the module's 35% project (~1,200 words on real research data) — the applied data exercise is a good outline but is unassessed; Tier 2 requires the marked version.
- Seminal-paper capsules: the checklist standard is 'summarise one seminal paper per topic: question, design, finding, limitation' but the page never models one.

**Missing coding.**
- Zero runners despite 'the coursework is real data analysis'; a small RCT-analysis runner (difference in means, clustered SE, FGT triple at endline) would rehearse the module's actual project.

**Question gaps vs tier quota.** Current: 5 quiz + 5 bank + 6 on-page practice + 1 exam PS (~5 multi-part ≈ 20 parts) ≈ 31–36 items — around the Tier 2 ≥35 line but with only 5 retrieval bank questions and no assessed applied case/essay with mark scheme. Add ~12 questions weighted to retrieval/conceptual on the new thematic lessons, plus the marked essay brief.

**Solutions.** All checked arithmetic verified; solutions complete and honest. Coverage of the thematic half is the gap.

**Proposed final lesson structure.**
1. **Measuring poverty and testing for traps** — Existing lesson 1 absorbed; S-shaped dynamics model and what transfer evidence tests.
2. **RCTs: design, inference and integrity** — Existing lesson 2 absorbed; clustering/design effect derived and worked; attrition and balance.
3. **Difference-in-differences and event studies** — Existing lesson 3 absorbed; staggered-adoption caveat at signpost level; ITT→LATE derivation.
4. **Transfers and the household** — New: cash/asset transfer evidence, conditionality, collective bargaining model with worked example.
5. **Human capital: health and education** — New: demand for prevention, user fees, cost-effectiveness arithmetic, one seminal-paper capsule each.
6. **Firms, labour and misallocation** — New: MPK dispersion worked example, management evidence, link back to the growth question.

## y3-final-project-questions-and-methods — Final Project: Questions and Methods
**Page:** `content/year-3/final-project-questions-and-methods.html` · **status** reviewed · **tier** 2 (Tier 2 confirmed. Discursive research-methods module with a genuine quantitative core (power arithmetic, DiD); no exam at Imperial, so exam-drill machinery is not needed, but the ≥35-question quota and an essay-with-mark-scheme are.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 4,611 words, 1 quizzes with 5 questions, 3 worked-example headings, 5 collapsible solutions, 0 code blocks (0 runners), 1 problem set(s) (ps-y3-final-project-questions-and-methods), 8 flashcards, 5 bank questions, 7 external resource links.

**Strengths.**
- The five-part question anatomy (outcome, focus, population/unit, comparison, scope) with the descriptive/predictive/causal trichotomy is a genuinely teachable framework, and the social-media practice question applies it well.
- Power/MDE arithmetic is fully worked and verified twice (MDE 2.80pp on 400 participants; required n per arm 1570), including the honest 'change the outcome, design or question' response.
- The method-matching table (RCT/DiD/RDD/IV/panel FE/prediction/qualitative, each with its identifying assumption) is the strongest single artefact on the page; the Scotland minimum-unit-price DiD example is computed step by step (−0.5).
- Lesson 3's synthesis-matrix idea, the seven-part proposal skeleton and the staging rule ('riskiest assumption is milestone one') are concrete and original; the ESG worked example runs the whole machinery once.
- ps-y3-final-project-questions-and-methods exists (30 marks, 60 min, B-mark scheme by design per §8b) with model answers and a brief that correctly frames design questions as having multiple full-mark answers.

**Missing prerequisite explanations.**
- Power/MDE assumes fluency with normal quantiles and the concept of test power without restating either or linking back to where power was first taught (Probability and Statistics / Econometrics 1).
- RDD and IV are offered in the matching table as choices, but their mechanics live in Econometrics 2 and are not even sketched here — a student choosing between designs needs a one-paragraph refresher per design with a link.

**Missing theory.**
- Literature-search technique: nothing on databases, citation chasing, snowballing, or narrative vs systematic review — the module assesses a literature review but only teaches how to write one, not how to find the papers.
- Qualitative and mixed methods occupy a topic-checklist row and one table row but have no teaching content (purposive sampling, interview/case-study design, when regression is the wrong tool).
- Project planning: critical path is defined but never computed; no worked plan, no Gantt/CPM example, no risk register format.
- 'Presenting a research plan' and 'peer feedback and group working' are checklist rows with one paragraph and no content respectively — the presentation carries 55% of the real module's mark.
- Pre-registration / pre-analysis plans are gestured at in the data-leakage trap but never taught as a formal object.
- Research ethics and data-access approval (consent, secondary-data permissions) — absent entirely, yet feasibility hinges on it.

**Missing derivations / proofs.**
- The MDE formula is asserted; a short derivation from the power of a two-sample z-test (why z_{0.975}+z_{0.80} appears) is appropriate at this level and currently missing.
- The selection-bias decomposition is stated without its two-line algebraic derivation (add and subtract E[Y0|D=1]).

**Missing worked examples.**
- A filled-in synthesis matrix on 3–4 real (or realistic stylised) papers — the matrix is described but never shown populated.
- A marked exemplar 750-word literature review with margin commentary against the assessment criteria — the highest-value missing artefact in the module.
- A worked project plan: milestones, owners, dependencies, critical path computed, one slippage propagated.
- A worked RDD feasibility example (bandwidth, effective sample near threshold, MDE) to complement the RCT power example.
- A worked qualitative design (research question → purposive sample → interview guide → analysis plan).

**Missing applications.**
- Presentation/defence practice: no viva-style question bank for defending a proposal aloud, despite the group presentation being 55% of the module.
- No peer-review exercise with a structured feedback rubric (the page asserts 'feedback is data' but supplies no instrument).

**Missing coding.**
- Zero code blocks. A small power-calculator pyrunner (statsmodels or hand-rolled normal quantiles) reproducing the lesson's 2.80pp MDE and the n=1570 result would be the natural, honest coding element.

**Question gaps vs tier quota.** Current: 5 quiz + 5 bank + 5 on-page practice + 6-question problem set ≈ 21 items vs Tier 2 quota of ≥35 total questions. Need ~15 more (retrieval on the design table and anatomy; calculation on MDE/DiD; interpretation on synthesis vs summary), plus a second assessed piece: an essay/applied-case brief with mark scheme (e.g. 'critique and repair this flawed proposal') to secure the Tier 2 applied-case requirement beyond the existing discursive set.

**Solutions.** On-page solutions are strong model answers with reasoning standards stated; no weak solutions found. The gap is quantity, not quality.

**Proposed final lesson structure.**
1. **From topic to question** — Five-part anatomy, question types, falsifiability — expansion of existing core lesson 1 first half.
2. **Feasibility: power, samples and data access** — MDE derived and computed, required-n, data-access risk, with a power-calculator runner.
3. **Finding and synthesising the literature** — Search strategy, populated synthesis matrix, marked exemplar 750-word review.
4. **Identification and method-matching** — Selection-bias decomposition derived; the matching table with one mini worked example per design (RCT, DiD, RDD, IV).
5. **Quantitative, qualitative and mixed methods** — When each answers the question; purposive sampling, interview design, scoping claims.
6. **The proposal, the plan and the defence** — Proposal skeleton, computed critical path, risk register, peer-feedback rubric, viva question bank.

**Notes.** Existing core lessons map cleanly onto proposed lessons 1, 2, 4 and parts of 3/6 — absorb, do not rewrite. The hub page keeps the overview, checklist, formula summary and case study.

## y3-mergers-acquisitions-and-private-equity — Mergers, Acquisitions and Private Equity
**Page:** `content/year-3/mergers-acquisitions-and-private-equity.html` · **status** reviewed · **tier** 2 (Tier 2 confirmed — the module's own framing ('the mathematics is light; the reasoning is not') and its case/essay assessment style fit Tier 2; the priority is the missing accretion/dilution content and a marked applied case, not proof-layer depth.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 4,615 words, 1 quizzes with 5 questions, 3 worked-example headings, 6 collapsible solutions, 0 code blocks (0 runners), 1 problem set(s) (ps-y3-mergers-acquisitions-and-private-equity), 9 flashcards, 5 bank questions, 6 external resource links.

**Strengths.**
- Core lesson 1's 'one deal, priced both ways' is exemplary: cash and stock offers on identical fundamentals, the post-deal balance-sheet check (820 = 800+200+60-240), the break-even exchange ratio (0.65), and a solution that corrects the deal's own synergy figure via a growing perpetuity (£83.33m, not £60m) with the g < r condition stated.
- Core lesson 2's VC-method example is complete through dilution adjustment, and solution 2 quantifies the classic error (discounting a success-scenario exit at CAPM 12% overvalues by a factor of 4.3).
- Core lesson 3's LBO anatomy decomposes the equity gain (EV growth vs debt paydown), constructs the unlevered counterfactual (24.6% vs 12.5% IRR) and computes a PME — the three benchmarking traps (survivorship, marks, timing) are matched to the measure each distorts.
- The applied case study (dissect a real deal from primary sources, sensitivity table over g and r, announcement-window verdict) is a genuine rehearsal of the group project.
- Exam set exists (ps-y3-mergers-acquisitions-and-private-equity, assessments-ps-year3-b.js, 40 marks/75 min with mark scheme).

**Missing prerequisite explanations.**
- Goodwill is defined in the key-definitions box but the accounting mechanics (purchase-price allocation, impairment) that the page says 'live in Year 1 Accounting' are never bridged with even one journal-entry-level example.
- WACC and free-cash-flow valuation are declared 'assumed fluent' with a link, but the deal-valuation lesson never shows one FCF-based target valuation connecting the Year 2 machinery to a deal context.

**Missing theory.**
- Accretion/dilution analysis is promised in the 'why it matters' bullets ('accretion/dilution logic... asked precisely to see whether it is [understood]') and never appears anywhere — no EPS arithmetic at all.
- The economic role of M&A (topic 1): merger waves, the market for corporate control, hubris vs synergy hypotheses are absent as taught content (the winners/losers evidence exists only inside a quiz explanation).
- Screening PE investments (topic 8) and exit strategies (topic 9): definitions-box lines only; no screening criteria framework, no exit-route economics.
- VC term-sheet economics: liquidation preferences, participation, option pools — none present, though start-up valuation (topic 7) is incomplete without them.
- ESG in venture (topic 6): named in overview, zero content.

**Missing derivations / proofs.**
- The deal identity is stated then used; a short derivation from combined-value accounting would cost three lines and is absent.
- No derivation of the n = f/(1-f) N share-issuance formula (asserted in the def box).
- IRR = MOIC^(1/T) - 1 is given for the single-cash-flow case without noting/deriving when it fails (interim flows) — the PME discussion needs it.

**Missing worked examples.**
- An accretion/dilution worked example (acquirer P/E vs target P/E, cash vs stock funding).
- A multi-round dilution cap-table example (the d adjustment is used once abstractly; a two-round table would make it concrete).
- A merger-arbitrage spread example (deal terms, completion probability, annualised spread) — promised as a bridge to IPM, never delivered.
- A goodwill/purchase-price-allocation example.
- A full mini-LBO with interim cash flows (entry/exit multiple, debt schedule over 3 years) rather than the two-point version.

**Missing applications.**
- The applied case study lacks a mark scheme — Tier 2 requires at least one applied case/essay with a mark scheme, and this one has none.
- No coding (codeBlocks 0): a small LBO model or a cap-table calculator in a pyrunner would be the natural, honest coding touch for this module (optional at Tier 2 but cheap and high-value).
- No interview-explanation sections despite the module being pitched as interview preparation.

**Missing coding.**
- Optional but recommended: a pyrunner LBO model (debt schedule, MOIC/IRR under scenario toggles) and a cap-table dilution calculator; both directly reinforce Lessons 3 and 2 respectively.

**Question gaps vs tier quota.** Current: 5 quiz + 5 bank + 6 hub practice = 16 items plus one 40-mark exam set and 9 flashcards. Tier 2 quota: >=35 total questions, >=1 full problem set (met), >=1 applied case/essay with mark scheme (NOT met — the case study has no mark scheme). Needs ~20 further questions weighted to retrieval/conceptual/calculation, plus the marked case.

**Solutions.** Existing solutions are complete and verified; the applied case study is the only assessed-style item without a mark scheme or model answer.

**Proposed final lesson structure.**
1. **Why firms merge: rationales, waves and the evidence** — Market for corporate control, synergy vs hubris vs agency motives, announcement-return evidence taught properly (currently quiz-only).
2. **Deal valuation: synergies, premium and payment method** — Expansion of existing core lesson 1, adding an FCF-based target valuation and a derived deal identity.
3. **Deal mechanics: accretion/dilution, goodwill and merger arbitrage** — The promised-but-absent EPS arithmetic, purchase-price allocation, and a worked merger-arb spread.
4. **Venture capital: the VC method and term-sheet economics** — Expansion of existing core lesson 2, adding cap tables, liquidation preferences, option pools and ESG-in-venture.
5. **LBO economics and investment screening** — Expansion of existing core lesson 3's LBO half into a multi-year model; screening criteria and debt-capacity logic (credit-risk project tie-in).
6. **Exits and benchmarking PE returns** — Exit routes and timing; MOIC/IRR/PME formalised with the three distortions; a marked applied case (the 'dissect a real deal' exercise given a mark scheme).

**Notes.** The most glaring single defect is a marketing/content mismatch: the page sells accretion/dilution and merger arbitrage as its interview payoffs and then teaches neither.

## y3-text-mining-in-economics-and-finance — Text Mining in Economics and Finance
**Page:** `content/year-3/text-mining-in-economics-and-finance.html` · **status** reviewed · **tier** 1 (Adjusted from Tier 2 to Tier 1. Rationale: the module is as method-and-computation-heavy as Advanced Machine Learning (Tier 1), is assessed 70% by a written exam testing mechanics, already carries more verified code than most current Tier 1 pages, and is directly load-bearing for the platform's alternative-data/quant-career strand. Apply the proof quota sparingly (cosine bounds, Bayes, smoothing) — it is derivation-light by nature, which is the only Tier 2-ish feature it has.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 4,525 words, 1 quizzes with 5 questions, 3 worked-example headings, 6 collapsible solutions, 3 code blocks (1 runners), 1 problem set(s) (ps-y3-text-mining-in-economics-and-finance), 8 flashcards, 5 bank questions, 6 external resource links.

**Strengths.**
- Lesson A's worked example runs df → idf → tf-idf → cosine on a three-document policy corpus entirely by hand, with the geometry-recovers-the-economics payoff, then reproduces it in stdlib code with expected output.
- Lesson B teaches the dictionary method with its failure modes given equal weight (negation blindness, Loughran–McDonald domain mismatch, vocabulary drift), and practice solution 1 constructs documents where polarity and density normalisations rank oppositely.
- Lesson C computes multinomial Naive Bayes with Laplace smoothing fully by hand (every smoothed probability tabulated, 12-to-1 posterior odds) and reconciles the hand computation with log-space code to 4 d.p.
- The tightening-cycle case study is a working pyrunner with a built-in negation stress test ('will not raise rates' scores unchanged) — critique embedded in code.
- The critical-reading strand is genuinely assessed material: the leakage quiz question (IDF fitted on 2000-2024) and the hawkish-tone identification question are the two best MC items in the nine modules.
- Exam set exists (ps-y3-text-mining-in-economics-and-finance, assessments-ps-year3-c.js).

**Missing prerequisite explanations.**
- Log-probability arithmetic and underflow are mentioned but the log rules being relied on (log of product = sum) deserve one linked line to fc-exponents-logs.
- Sparse-matrix storage is name-checked ('hash maps and sparse storage matter') with no bridge to the data-structures module's actual content.

**Missing theory.**
- Classifier evaluation is entirely absent: no confusion matrix, precision, recall, F1, or class-imbalance discussion — a supervised-text module that never teaches how to score a classifier is the single biggest hole.
- Word embeddings (topic 3) get a definitions-box paragraph only: no training objective (even the skip-gram idea in words), no embedding-arithmetic example, no document-embedding aggregation.
- Topic-style modelling (topic 6): one definitions paragraph; the generative story of an LDA-style model and a tiny worked mixture example are absent.
- Regularised regression for text (the standard modern baseline between NB and neural models) is missing entirely.
- n-grams are defined in one line but never used; negation handling via bigrams — the fix for the module's own demonstrated failure — is not shown.

**Missing derivations / proofs.**
- Bayes' rule is applied but never restated/derived in context (three lines, and the module's central classifier deserves it).
- Cosine similarity's bounds (why in [0,1] for count vectors; Cauchy–Schwarz) asserted in the table without argument — the module's one natural proof-layer item.
- No derivation of why the naive independence assumption preserves ranking while breaking calibration (currently asserted; a two-word correlated example would show it).

**Missing worked examples.**
- A precision/recall/F1 worked example from a labelled confusion matrix (once evaluation is added).
- An embedding-similarity worked example (given 3-4 small vectors, nearest-neighbour and analogy arithmetic).
- A two-topic mixture worked example (tiny corpus, word-topic table, document mixtures).
- A bigram-based negation fix applied to the case study's stress test.
- A train/test-split text pipeline with vocabulary fitted on training only — the leakage rule practised, not just quizzed.

**Missing applications.**
- The news-sentiment project is linked but the page never runs even a miniature end-to-end evaluation (train NB, score held-out documents, report F1) — the natural capstone code block.
- No interview-explanation sections (alt-data interviews are cited as motivation).
- An applied essay/critical-reading exercise with a mark scheme (assessing a published text-mining claim) would match the module's 70% exam's critique component.

**Missing coding.**
- End-to-end NB pipeline with train/test split and F1 on held-out documents.
- Bigram tokeniser fixing the negation stress test in the case study.
- Cosine-similarity search over a small embedded corpus (given pre-baked vectors).
- Vocabulary-fitted-on-training-only leakage demonstration (quantify the inflation).

**Question gaps vs tier quota.** Current: 5 quiz + 5 bank + 6 hub practice = 16 items plus one 40-mark exam set and 8 flashcards. Against the Tier 1 quota (~75+ items, 2 timed sets, cumulative test) needs ~55 new questions with coding (>=5) well supported by existing infrastructure and proof applied lightly (cosine bounds, Bayes, smoothing-as-prior); against its current Tier 2 quota it is also short (16 < 35). timedExamCount 0.

**Solutions.** Existing solutions complete and verified; several (polarity vs density, smoothing necessity) are excellent. Volume only.

**Proposed final lesson structure.**
1. **Text as data: the pipeline** — Tokenisation choices, types vs tokens, Zipf's law with a computed example, n-grams; what each representation throws away.
2. **Document-term matrices and TF-IDF** — Expansion of existing Lesson A; variants reconciled, cosine bounds argued, sparse-storage bridge.
3. **Dictionary methods and central-bank tone** — Expansion of existing Lesson B; Loughran–McDonald story, validation against hand-labelled samples, absorbs the tightening-cycle case study with the bigram fix.
4. **Naive Bayes from first principles** — Expansion of existing Lesson C: Bayes derived, smoothing as a prior, calibration vs ranking demonstrated.
5. **Evaluating text classifiers** — The missing lesson: confusion matrix, precision/recall/F1, imbalance, thresholds; end-to-end held-out evaluation in code.
6. **Regularised regression for text** — Logistic/lasso on DTM features, coefficient inspection as measurement, comparison against NB and dictionaries.
7. **Topics and embeddings** — Mixture/topic models with a tiny worked example; embeddings' objective in words, similarity and analogy arithmetic, document embeddings.
8. **Research design and critical reading for text studies** — Leakage taxonomy, event-study identification for tone effects, a marked critical-reading exercise on a published claim.

**Notes.** The absence of any classifier-evaluation material is the one defect that would embarrass the module in front of an examiner; fix it first.


# Tier 3 — skills / reflection / project standard

## y1-essential-skills-1 — Essential Skills 1: Self-awareness and Effective Collaboration
**Page:** `content/year-1/essential-skills-1.html` · **status** reviewed · **tier** 3 (Tier 3 correct — a reflective-practice module; quizzes and question banks are the wrong instrument beyond light retrieval.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 3,665 words, 1 quizzes with 5 questions, 1 worked-example headings, 6 collapsible solutions, 0 code blocks (0 runners), 0 problem set(s) (none), 8 flashcards, 5 bank questions, 4 external resource links.

**Strengths.**
- Genuinely non-generic scenarios: the dismissed-suggestion sixty-second walkthrough, the SBI-vs-temptation drafting task for the missed-deadlines partner, and the take-credit conversation diagnosed with the three-conversations model before redrafting.
- The trigger-log reflection exercise is a real, doable practice with a concrete week-long protocol (situation, body signal, action; 'do not editorialise; record').
- The four-week group-project rescue case study gives the module a capstone with stakes.
- Frameworks are named and applied rather than listed (four-domain EI model, SBI, three-conversations).

**Missing prerequisite explanations.**
- None identified.

**Missing theory.**
- Social identity theory — checklist topic, no section teaches it.
- Values and their effect on communication/decision-making — checklist topic, untaught.
- Personality types and working styles — checklist topic, untaught.
- Networking and building workplace relationships — checklist topic, untaught.

**Missing derivations / proofs.**
- None identified.

**Missing worked examples.**
- Model responses: the scenarios ask students to draft SBI openings and better conversation openers, but no exemplar answers are shown to calibrate against (Tier 3 standard explicitly requires model responses)
- An annotated feedback dialogue — a full exchange marked up line by line showing where it goes right/wrong

**Missing applications.**
- A networking exercise with a concrete artefact (e.g. a written outreach message plus follow-up plan, with a model response)
- A values-conflict scenario (e.g. corners cut under deadline pressure in group work)

**Question gaps vs tier quota.** Tier 3 quota: ≥20 meaningful prompts and ≥2 applied exercises. On hand: 5 quiz + 5 bank + ~7 scenario prompts + 1 reflection exercise + 1 case study ≈ 17–19 prompts (marginal), 2 applied exercises (met, just). Needs ~8–10 additional scenario prompts concentrated in the four untaught topics, plus the required self-evaluation checklist and rubrics, which are entirely absent.

**Solutions.** The structural gap is calibration material: no model responses, no rubrics for judging one's own drafts, no self-evaluation checklist. Every scenario should gain a collapsible model response with commentary.

**Proposed final lesson structure.**
1. **Self-awareness, regulation and working styles** — Absorbs Core lesson A; adds personality/working-style frameworks and the trigger-log as its running exercise.
2. **Feedback that lands** — Absorbs Core lesson B; adds an annotated model dialogue and model SBI responses for every scenario.
3. **Challenging conversations** — Absorbs Core lesson C; three-conversations model with worked redrafts and failure modes.
4. **Identity, values and building relationships** — New — social identity theory, values in decision-making, networking with concrete artefacts; closes four untaught checklist topics.
5. **Reflective practice toolkit** — Journaling templates, the self-evaluation checklist, rubrics for the module's drafting tasks, and the group-project rescue case as capstone.

**Notes.** No problem set exists and none is required at Tier 3. Registry part has 8 flashcards, 5 bank questions.

## y2-essential-skills-2 — Essential Skills 2: Emotional Intelligence in the Workplace
**Page:** `content/year-2/essential-skills-2.html` · **status** reviewed · **tier** 3

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 3,384 words, 1 quizzes with 5 questions, 0 worked-example headings, 3 collapsible solutions, 0 code blocks (0 runners), 0 problem set(s) (none), 9 flashcards, 5 bank questions, 4 external resource links.

**Strengths.**
- The free-rider case study is concrete and well-staged (four members, three silent weeks, 30% of the module grade, the group chat 'quietly routing around them') with a prepared conversation as the deliverable.
- SBI (Situation-Behaviour-Impact) is taught as a usable script structure with a preparation checklist, not name-dropped.
- The five conflict modes framework comes with an 'applying it' section and a practice scenario — mode-selection rather than mode-listing.
- Mini-lesson 1 assigns an actually recurring exercise ('do this, then keep doing it weekly'), which is the right shape for reflective practice.
- Honest module framing: definitions and common-mistakes boxes exist even in a soft-skills module.

**Missing prerequisite explanations.**
- None required for a Tier 3 module — links back to Essential Skills 1's self-awareness material would suffice and currently exist via the module-sits section.

**Missing theory.**
- Reading others' emotions / empathy in professional interactions — two checklist topics with no section.
- Self-management and emotion regulation techniques — checklist topic, only glanced at in mini-lesson 1.
- Networking skills — checklist topic, zero content.
- Emotional intelligence and leadership — checklist topic, zero content.
- Building relationships with clients and stakeholders (beyond peers) — checklist topic, zero content.

**Missing derivations / proofs.**
- Not applicable to a Tier 3 skills module.

**Missing worked examples.**
- Model responses: worked 'good vs poor' versions of an SBI feedback conversation and a conflict-mode choice, annotated line by line (the Tier 3 standard's model-responses requirement).
- A worked reflective-journal entry showing the frameworks applied to a real week.
- A networking scenario walked through (career-fair or alumni-coffee script with follow-up message).

**Missing applications.**
- A second full applied exercise beyond the free-rider case (Tier 3 needs ≥2): e.g. receiving harsh feedback on a group deliverable, or a stakeholder-expectations conversation in a data-project setting.
- A self-evaluation checklist/rubric the student scores themselves against per scenario — required by the tier standard, currently absent.

**Missing coding.**
- Not applicable.

**Question gaps vs tier quota.** Tier 3 quota is ≥20 meaningful prompts and ≥2 applied exercises. Current: 5 quiz questions, 5 bank questions, roughly 4 practice scenarios/prompts and 3 solution blocks ≈ 9-14 items, of which the reflective prompts are the meaningful kind — call it ~8 genuine prompts and 1 complete applied exercise. Gap: ~12 further prompts (journalling, scenario-response, self-rating) and ≥1 further applied exercise with a mark-scheme-style rubric and model response.

**Solutions.** Only 3 solution blocks and the case-study model conversation exist; every new scenario needs a model response plus a rubric, since 'solutions' here means annotated exemplars.

**Proposed final lesson structure.**
1. **Self-awareness and self-regulation** — Absorbs mini-lesson 1; adds regulation techniques and a worked journal entry with template.
2. **Reading others: empathy and emotional data** — New section covering the empathy/reading-others checklist topics with observation exercises.
3. **Feedback and challenging conversations** — Absorbs mini-lesson 2 and the free-rider case; adds good/poor model responses annotated line by line.
4. **Conflict and negotiation at work** — Absorbs mini-lesson 3; adds a second full applied exercise with rubric and self-scoring.
5. **Networking, stakeholders and leading with EI** — New section for the three untouched checklist topics; scripts, failure modes, self-evaluation checklist for the whole module.

**Notes.** Tier 3 confirmed — no case for promotion; the module is coursework/reflection-assessed. The upgrade is mostly writing exemplars, rubrics and prompts rather than theory.

## y3-essential-skills-3 — Essential Skills 3
**Page:** `content/year-3/essential-skills-3.html` · **status** reviewed · **tier** 3 (Tier 3 confirmed. Professional-skills module; its fairness arithmetic is quantitative but serves judgement-training, and the real module is assessed by report and presentation, not exam.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 4,367 words, 1 quizzes with 5 questions, 2 worked-example headings, 6 collapsible solutions, 0 code blocks (0 runners), 0 problem set(s) (none), 10 flashcards, 5 bank questions, 5 external resource links.

**Strengths.**
- The decision protocol (three lenses + publicity and reversibility stress tests + named residual harm) is a usable framework, and the fintech social-media-data worked example runs every step of it honestly.
- The UK GDPR seven-principles table with 'typical failure' column is accurate at textbook level, and the pseudonymisation/anonymisation distinction is handled correctly including the re-identification argument in model answer 2.
- The fairness arithmetic is fully computed and verified (precision 2/3 vs 3/7 at equal error rates; the rework at lower base rates gives 12/19 and 4/13) and correctly cites the Chouldechova and Kleinberg–Mullainathan–Raghavan impossibility results.
- The automation-bias model answer (judgement-first sampling, symmetric accountability) is concrete organisational design, not platitude.
- The applied case study — a structured ethics review of the credit-risk scorecard project — is a genuine Tier 3 applied exercise with six defined deliverables.

**Missing prerequisite explanations.**
- The fairness arithmetic silently assumes confusion-matrix fluency (TPR/FPR/precision); one linking paragraph to the Machine Learning module's classifier metrics is missing.

**Missing theory.**
- AI sustainability is promised in the overview ('weighing the promise of AI against its social and environmental costs') and holds a topic-checklist row, but there is zero content — no energy/water/lifecycle-emissions material at all. This is the module's largest honesty gap.
- 'Human-AI interaction in decision-making' is covered only via automation bias; nothing on explanation/recourse rights, meaningful-human-review standards under UK GDPR Art 22-equivalent, or interface design effects.
- 'Regulatory compliance challenges for organisations' has only the one worked audit; no treatment of DPIAs, breach-notification duties, or the compliance-function view.
- 'Data integrity in professional practice' is a definition only — no content on p-hacking/researcher degrees of freedom as an ethics matter (natural bridge to the final project).

**Missing derivations / proofs.**
- A short algebraic demonstration of the calibration-vs-error-rate impossibility (one page, from precision = TPR·π / (TPR·π + FPR·(1−π))) would convert the asserted theorem into taught material; currently it is shown only by numeric example.

**Missing worked examples.**
- A worked stakeholder map as an actual power/interest grid diagram or table (currently prose only).
- A worked DPIA-lite for a concrete system.
- A worked sustainability estimate (e.g. order-of-magnitude energy cost of training vs inference for a model class, with sources) once the missing section exists.

**Missing applications.**
- No model response or mark scheme for the 70% individual report — the single most useful missing artefact; a marked exemplar analysis (one dilemma, full protocol, graded commentary) is needed.
- Only one applied exercise vs the ≥2 required; a second (e.g. principle-by-principle audit of a given data-sharing scenario, with model response) is needed.

**Missing coding.**
- Optional at Tier 3, but a small pyrunner computing per-group TPR/FPR/precision from a supplied confusion-matrix table would make the fairness measurement step of the case study executable.

**Question gaps vs tier quota.** Current prompts: 6 on-page practice + 5 quiz + 5 bank ≈ 16 vs ≥20; applied exercises 1 vs ≥2. Need ~8 new prompts (scenario-classification drills against the seven principles, fairness-metric computations, oversight-design critiques) plus the second applied exercise and a report rubric.

**Solutions.** Existing model answers are strong. No problem set exists (problemSetCount 0); at Tier 3 that is acceptable only once the essay-with-rubric artefacts exist.

**Proposed final lesson structure.**
1. **Ethical frameworks and stakeholder analysis** — Existing lesson 1 plus a drawn stakeholder grid, failure modes, and extra scenarios.
2. **Data ethics and privacy law in practice** — Existing lesson 2 plus DPIA-lite worked example and a compliance case bank.
3. **Bias in human and algorithmic decisions** — Existing lesson 3 plus the impossibility algebra and an executable fairness-metrics runner.
4. **Human–AI interaction, AI ethics and sustainability** — New: oversight design, recourse and explanation, environmental costs with sourced numbers.
5. **Writing the ethics report** — Rubric, marked model response, self-evaluation checklist, second applied audit exercise.

## y3-final-project-report — Final Project: Report
**Page:** `content/year-3/final-project-report.html` · **status** reviewed · **tier** 3 (Tier 3 confirmed. Craft/process module (pipeline, robustness, writing); its quantitative moments (OLS influential point, SEs) serve the craft rather than constituting a theory syllabus.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 4,323 words, 1 quizzes with 5 questions, 3 worked-example headings, 6 collapsible solutions, 1 code blocks (1 runners), 0 problem set(s) (none), 8 flashcards, 5 bank questions, 6 external resource links.

**Strengths.**
- The seven-step cleaning protocol is concrete and correct, and the six-row worked example is runnable, hand-verified (median £89,285.7 → £89,286 recomputed in prose) and honestly flags that 40% of the sample was excluded.
- The influential-observation example is excellent: OLS slope computed fully twice (0.2 with the outlier, 2.0 without), with the right lesson — investigate and report both, not delete.
- The before/after results-paragraph rewrite and the 'fact, diagnosis, scoped decision' limitations pattern are directly imitable; model answer 2 on the ±2.3 (s.e. 1.4) estimate is a model of honest reporting.
- Quiz distractors are diagnostic (curation, silent deletion, averaging incompatible estimates) and the winsorisation question is a genuinely good data-leakage teach.
- The applied case study (inflation-forecasting dress rehearsal) is exactly the right Tier 3 applied exercise in outline.

**Missing prerequisite explanations.**
- Assumes pandas-level cleaning skill from Y1 data science but the worked example deliberately uses only the standard library; one sentence on when to graduate to pandas (and a link) is missing.

**Missing theory.**
- Version control for teams: no git content at all, though the module's own standard ('re-runnable by a stranger') practically requires it; a failure-mode gallery (edited-in-place notebooks, final_v2_REAL.docx) belongs here.
- 'Presenting findings to a professional standard' is a topic-checklist row with zero content — no slide/figure standards for the talk, no Q&A preparation.
- Figure standards are described in one sentence but no worked figure (bad → good) is shown.
- Missing-data handling beyond flagging: no treatment of when imputation is defensible vs dropping, even at cookbook level.

**Missing derivations / proofs.**
- None required at Tier 3; the OLS slope formula is applied, not derived, which is appropriate here.

**Missing worked examples.**
- A worked decision log (the actual artefact, 8–10 lines) — described as 'becomes the data appendix almost verbatim' but never shown.
- A worked report skeleton filled in at miniature scale (one page of the dress-rehearsal report written out as a model response).
- A bad-figure/good-figure pair with the repair rules annotated.

**Missing applications.**
- The dress-rehearsal case study is unassessed: no checklist/rubric to mark it against, so it functions as advice rather than an exercise.
- No peer-review instrument (the 'can you trace every number' question deserves a structured checklist).

**Missing coding.**
- One worked code block and one runner exist; missing is a small end-to-end pipeline task (raw CSV → cleaned table → one estimate → one formatted sentence) with a broken-pipeline debugging variant, per §4's coding-lesson pattern.

**Question gaps vs tier quota.** Current prompts: 4 on-page practice + 5 quiz + 5 bank ≈ 14 vs Tier 3 quota of ≥20 meaningful prompts; applied exercises: 1 vs ≥2. Need ~8 new prompts (rewrite-to-standard drills, spot-the-pipeline-sin scenarios, precision-matching exercises) and a second applied exercise (the pipeline coding task above).

**Solutions.** Existing solutions are complete. The module has no problem set at all (problemSetCount 0), which is acceptable at Tier 3 only if the applied exercises are made assessable with rubrics.

**Proposed final lesson structure.**
1. **The reproducible pipeline** — Audit trail, decision-log template, folder structure, git failure modes — existing lesson 1 plus the actual templates.
2. **Robustness and honest inference** — Existing lesson 2 plus a runnable leave-one-out exercise and a robustness-table template.
3. **Writing the report** — Canonical structure, numbers/figures standards with a worked figure pair, marked model extract, rubric mapped to the 85% report.
4. **Teams, version control and presenting findings** — Ownership rules, review rotation, presentation standards, Q&A drills.
5. **The dress rehearsal, assessed** — The miniature project formalised with a self-evaluation checklist and peer-review instrument.

## y3-i-explore — I-Explore
**Page:** `content/year-3/i-explore.html` · **status** reviewed · **tier** 3 (Tier 3 confirmed. The page correctly teaches the choice/transfer/study-habits meta-skills since no single module content exists; it is the lightest upgrade in this batch.)

**Current inventory.** 1 page(s) (0 dedicated lesson pages, 1 registry lesson entries), 4,164 words, 1 quizzes with 5 questions, 3 worked-example headings, 6 collapsible solutions, 0 code blocks (0 runners), 0 problem set(s) (none), 8 flashcards, 5 bank questions, 5 external resource links.

**Strengths.**
- The framing is unusually honest: 'there is no such single module', with the official catalogue named as the only authority — no fabricated option lists.
- The weighted decision matrix is fully computed and verified, including the instructive 3.95–3.95 tie and the stress test that breaks it to 4.05 vs 3.95 — the arithmetic in the table and the reweighting both check out.
- The four-step transfer protocol with the science-communication worked example (base-rate fluency transfers; the conditional-probability table does not; natural frequencies win) is genuinely good interdisciplinary teaching.
- The Gibbs cycle is applied to a concrete mid-mark essay with a dated action plan, and the 'marking standard' model answers state checkable criteria (Description contains only observable fact, etc.).
- 'Credit-weight neglect' is a well-named, original failure pattern with a structural fix (defended slot + repayment rule).

**Missing prerequisite explanations.**
- None identified.

**Missing theory.**
- Genre apprenticeship is taught abstractly; no side-by-side worked example of the same content written as an EFDS report paragraph vs an argued humanities essay paragraph (the single most instructive missing artefact).
- Nothing on ranked-choice allocation mechanics beyond one sentence ('honest ordering'), though the page leans on it strategically.
- Language-option specifics (placement, continuous assessment rhythm) get one clause; a short subsection on studying a language as the outside option would serve a common real choice.

**Missing derivations / proofs.**
- None identified.

**Missing worked examples.**
- The side-by-side genre pair described above.
- A filled Gibbs journal template and a blank decision-matrix template as downloadable/copyable artefacts — both are described, neither supplied.
- A marked model reflective piece (many Horizons options assess reflection; the module teaches Gibbs but shows no assessed exemplar).

**Missing applications.**
- Only one applied exercise (build-your-shortlist) vs ≥2; add a transfer-mapping exercise (complete protocol Step 2 for a named STEMM option with model response) or the genre-rewrite exercise.
- No self-evaluation checklist for the term (week-6 criteria-vs-experience review is mentioned inside the exercise but not extracted as a checklist).

**Question gaps vs tier quota.** Current prompts: 6 on-page practice + 5 quiz + 5 bank ≈ 16 vs ≥20; applied exercises 1 vs ≥2. Need ~6 new prompts (matrix arithmetic variants, protocol-ordering scenarios, Gibbs stage-identification drills, allocation-strategy scenarios) plus one more applied exercise.

**Solutions.** Model answers are complete and appropriately criteria-based for open-ended tasks.

**Proposed final lesson structure.**
1. **Choosing strategically** — Existing lesson 1 plus blank matrix template and selection-process mechanics.
2. **Transferring the toolkit** — Existing lesson 2 plus the side-by-side genre gallery and a second transfer worked example.
3. **Studying as a visitor** — Existing lesson 3: calendar fusion, genre apprenticeship, credit-weight defence, schedule-rule template.
4. **Reflection that earns marks** — Gibbs template, marked model reflection, self-evaluation checklist, second applied exercise.


---

**Total estimated authoring effort:** ~1451 agent-hours across 52 modules, before verification passes.
