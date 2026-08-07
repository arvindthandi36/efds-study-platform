# Independent review — Econometrics 2 (BUSI50009) multivariate strand (lessons 06–07)

**Reviewer pass:** 7 August 2026. Drafts reviewed from the WIP drafts tree (not main):
`content/year-2/econometrics-2/lesson-06-multivariate-time-series-var.html` and
`lesson-07-structural-var-identification-irf.html`.
**Method:** every printed matrix, IRF value, FEVD share, information criterion, test statistic and
bootstrap band recomputed from first principles with python3/numpy (numpy 2.5.0, scipy 1.18.0),
simulations re-run from the stated seeds; both browser runners executed under the stdlib only,
including their alternative branches; all 12 quiz questions solved blind before reading the keys;
provenance checked against `docs/repair/research-y2.md` (handbook-verbatim outcomes and the
10-bullet Module Content list); the platform's own `tools/run_code_examples.py` run over both pages.

**Headline:** both lessons are mathematically sound to an unusual standard — of the several hundred
printed numbers, exactly two fail to reproduce, and both are in prose, not in code output. Verdict
for both: **integrate with fixes**. The fixes are small and exact; none touches the pedagogy.

---

## 1. Reproduction results

### Lesson 06 — multivariate time series and VARs

All four `expected-output` blocks reproduce **exactly** (also confirmed by
`tools/run_code_examples.py`: 11/11 runnable blocks across the two pages pass, 2 debugging
exercises correctly skipped):

- Hand example: eigenvalues {0.6, 0.3}; μ = (5, 5); forecast path (5.5, 5.1), (5.27, 5.09),
  (5.153, 5.063), (5.0891, 5.0405); s.d. path 1, 1.178983, 1.242538, 1.265884;
  Γ₀ = [[1.636626, 0.878618], [0.878618, 1.293638]]; sd(∞) = 1.2793; the 90% interval
  (3.3306, 7.2094); AΣ and AΣA′ intermediates all check.
- Simulation (seed 20260806, T = 500, burn 200): every estimate, s.e. and t statistic in the
  printed block reproduces to the digit (e.g. â₂₁ = 0.0808, t = 1.753).
- Lag-order block: full table reproduces; AIC, BIC and HQ all minimised at p = 1 as printed;
  the quoted BIC-penalty rise 0.150159 and log-det improvement 0.046570 both check.
- Granger block: F(1,496) = 15.0863 (p = 0.0001) and 3.0743 (p = 0.0802) — exact.
- Stability section: eigenvalues {1.3, 0.1}; 0.6 ± 0.5i with modulus 0.781025; θ = 0.694738,
  cycle 9.0440; the quoted first-row sequence of Aʰ is exact through h = 5, and h = 6 = −0.1175
  confirms "heading back up"; VAR(2) companion moduli [0.867898, 0.5, 0.326922, 0.140977];
  long-run matrix [[4, 3], [2, 4]].
- Solutions: S1 eigenvalues {0.8, 0.3}, half-life 3.1063, μ = (10, 5), all three forecasts, 
  MSE(2) = [[6.0025, 2.1775], [2.1775, 3.1725]], interval (6.80975, 14.87025) — all exact.
  S3 IC table recomputed cell by cell (all 15 entries exact; AIC→p=2, BIC/HQ→p=1). S4
  F = 2.119835, p = 0.0804 (scipy: 0.080409); Wald 8.479339, p = 0.0755 (scipy: 0.075516). S5
  counts (140/136/25/150, 5.44, 45 vs 13) all check.
- Browser runner: runs on the stdlib alone; stable, explosive and complex branches all correct.

**Two numbers do not reproduce (both prose, both in lesson 06):**

1. §Second worked example, after the Granger output: *"Re-running the identical test on 4,000
   observations from the same process gives F = 153.29 and F = 49.73."* Continuing the lesson's
   generator after the 500-observation draw gives **F = 144.7730 (y2→y1)** and **F = 62.6148
   (y1→y2)**; a fresh `default_rng(20260806)` gives 146.42 and 64.09. Neither convention yields
   the printed pair. The qualitative claim (both p < 10⁻⁶; the missed channel becomes decisive)
   holds under every variant, so the pedagogy survives; the figures must match a stated
   construction.
2. Solution 2(b): *"a half-life of ln 0.5 / ln 0.8679 = 4.8946 periods."* Actual value 4.8923
   (4.89239 with 0.8679; 4.89232 with the exact modulus 0.867898). 3.1063 in Solution 1 is right.

### Lesson 07 — structural VARs, identification, IRFs

**Every printed number reproduces exactly.** Verified: the counting argument (3/4/1); the hand
Cholesky (b₂₂ = √0.75 = 0.8660); Θ₁ and Θ₂ by hand and by code; the full 6-horizon IRF table;
cumulative [2.38336, 0.551849, 1.19168, 1.512202] vs long-run [2.5, 0.61859, 1.25, 1.546474];
the FEVD table h = 1..5 (y1-own 1 → 0.956207; y2-from-shock-1 0.25 → 0.300884) and the prose
limits ("about 95.5%" — computed limit 0.9547; "about 30%" — 0.3020); the reversed-ordering
impact matrix [[0.5, 0.866025], [1, 0]] and the four own-share entries (0.958684 / 0.630112 /
0.700987 / 0.987114); the rotation Q = [[0.5, 0.8660], [0.8660, −0.5]] with QQ′ = I.

Three-variable example (seed 20260807, T = 600, burn 500): Σ_true, A-hat, Σ-hat, P-hat, the max
eigenvalue moduli (0.741424 true — a complex pair 0.690444 ± 0.270178i, so the claimed damped
cycle is real — and 0.7618 estimated), all nine horizons of the true and estimated policy-shock
IRFs, cumulative −1.1460 / −1.1678, the normalisation arithmetic (0.25/0.8063 = 0.3101;
−0.2530 × 0.3101 = −0.0784), the FEVD at h = 1, 4, 8, 40 with row sums exactly 100, the
ordering-flip table (impact +0.1229; cumulative −1.2847), and — replaying the generator state —
the **entire 1000-replication bootstrap table**: every band endpoint, the star flags, the
cumulative band [−1.3346, −0.9657], width 0.3689, and the ordering gap 0.1169. The prose
comparisons (gap ≈ a third of the band width; ≈ 10% of the cumulative effect) check.

Solutions all recomputed by hand and correct: S2 (B = [[2,0],[1,2]], Θ₁, Θ₂, MSE(2) =
[[6.12, 3.94], [3.94, 7.21]], share 2.21/7.21 = 0.3065, long-run 8.5714); S3 (B_alt, Q =
[[0.4472, 0.8944], [0.8944, −0.4472]], shares 100% vs 80%, ρ = 0.4472); S5 (−0.3444, −1.3778).
The debugging task's two planted bugs and stated repairs are correct (off-by-one
`matrix_power(A, h)`; elementwise `contrib / mse`), and the diagnosis that bug 1 leaves row sums
at one is right. The browser runner is stdlib-only and its FLIP branch reproduces B_alt exactly.

## 2. Identification story (protocol item 3)

Sound throughout. Reduced-form innovations vs structural shocks distinguished correctly and
repeatedly; the counting argument is given twice (intuitive and formal) and both are right; the
observational-equivalence set {PQ : QQ′ = I} and the dimension n(n−1)/2 of the orthogonal group
are correctly stated and correctly matched to the missing restrictions; the Cholesky ordering is
consistently presented as an *economic timing assumption* with its impact zeros flagged as imposed,
not found. Order-dependence is not merely stated but **demonstrated numerically twice** (bivariate
FEVD flip; three-variable IRF flip), and the identification-vs-sampling-uncertainty comparison
(gap ≈ ⅓ of the bootstrap band, non-shrinking) is both correct and the best paragraph in the
strand. Long-run (Blanchard–Quah 1989), sign restrictions (Uhlig 2005, with the correct caveats
about set identification and the median-response error), proxy/external-instrument SVAR, and
heteroskedasticity identification are described accurately and are *not* claimed as taught in
depth — the provenance paragraph explicitly owns the selection. Attributions (Sims 1980,
Zellner/SUR collapse, price puzzle, invertibility/news shocks) all correct.

## 3. Official-topic coverage (protocol item 4)

Against the corrected baseline (research-y2.md §4, BUSI50009: 10 published Module Content bullets
+ 2 description-derived slugs):

| Thin topic | Status after these drafts |
|---|---|
| `multivariate-time-series` (published bullet) | **Covered thoroughly** (L06 primary, L07 secondary) |
| `structural-var` (description-derived, officially attested) | **Covered thoroughly** (L07 primary) |
| `model-selection-estimation` (published bullet) | Lag-order half genuinely reinforced by L06 |
| `dynamic-causal-effects` (published bullet) | **NOT covered.** L07's Next action links to `lesson-08-dynamic-causal-effects-distributed-lags.html`, which does not exist in the drafts or on main |
| `time-series-regressions-panel-data` (published bullet) | **NOT covered** (no panel content anywhere in either draft; note the module outcome "Formulate empirical strategies to overcome endogeneity … by taking advantage of the panel structure" is served by nothing in this strand) |

No duplication: no existing lesson teaches VAR/SVAR (only passing eigenvalue cross-references in
year-1 mathematical foundations lesson 05).

## 4. Required fixes

### Lesson 06 (integrate with fixes)

1. **Invalid mistake-pattern id.** Trap box "Adding variables because they are available" ends
   `Mistake-pattern id: <code>overfitting</code>` — `overfitting` does not exist in
   `data/mistake-patterns.js`. Fix: `<code>overfitting</code>` → `<code>conditions-ignored</code>`
   (closest existing id; alternatively extend the taxonomy, but the drafts change no data files).
2. **Unreproducible F statistics.** Replace *"gives \(F=153.29\) and \(F=49.73\), both with
   \(p&lt;10^{-6}\)"* with *"gives \(F=144.77\) and \(F=62.61\), both with \(p&lt;10^{-13}\)"*
   (values from continuing the same generator with `simulate_var1(4000)` immediately after the
   500-observation draw — state that construction), or drop the exact figures and keep
   "both with \(p&lt;10^{-6}\)". All downstream references ("p &lt; 10⁻⁶ at T = 4,000" in the trap
   box, Diagnosis, quiz Q3 explain, Solution 4d) remain true under the corrected numbers.
3. **Half-life.** Solution 2(b): `4.8946` → `4.8923`.
4. **Provenance quotes are paraphrases presented as verbatim.** Both quoted fragments in the
   Provenance paragraph — *"analyse time series data with applications to finance and
   macroeconomics"* and *"closes with structural vector autoregressions for macroeconomic
   analysis"* — are the platform record's editorial paraphrases (`data/curriculum-research.json`),
   not Imperial's published wording. The handbook verbatim (research-y2.md §4) is *"Conduct the
   analysis of time series data with a focus on applications to finance and macroeconomics"* and
   *"…and structural vector autoregressions (SVAR) (with macroeconomic applications)"*. Since
   research-y2.md §5.2 flags precisely this paraphrase-as-verbatim failure elsewhere, the new
   lessons must not reintroduce it. Fix: substitute the verbatim handbook wording inside the
   quote marks (and for the description, e.g. *"the published module content ends with 'structural
   vector autoregressions (SVAR) (with macroeconomic applications)'"*).

### Lesson 07 (integrate with fixes)

1. **Same provenance misquotes** as lesson 06 (both fragments appear verbatim in its Provenance
   paragraph); same fix. The sentence "Those two sentences are the whole of what is officially
   stated about this topic" is accurate in substance and can stand once the quotes are verbatim.
2. **Dead link.** Next action links `lesson-08-dynamic-causal-effects-distributed-lags.html`,
   which does not exist. Either land lesson 08 in the same integration, or point Next action at
   the module hub (`../econometrics-2.html`) until it exists. This is also the coverage gap of §3.
3. Nits (optional): the "NBER working paper series" resource links a specific paper
   (`/papers/w21978`) while describing the series — link `https://www.nber.org/papers` or name the
   paper; Solution 3(c) sentence *"the \(y_2\) shock is the same statistical object in neither
   case"* is garbled — suggest *"the '\(y_2\) shock' is not the same statistical object under the
   two orderings"*.

### Integration notes (not lesson defects)

The drafts do not register the new lessons anywhere: `data/parts/module-y2-econometrics-2.lessons.js`
/ `data/generated.js` and the hub `content/year-2/econometrics-2.html` currently stop at lesson 05.
Whatever integrates these files must add the registrations, or the readiness widgets, quiz logging
and hub listing will not pick the lessons up.

## 5. Quiz audit (all solved blind before reading keys)

**L06 — 6/6 agree with keys.** Q1 eigenvalues {1.3, 0.3} → unstable → choice 0 ✓. Q2 μ₁ = 1.4/0.28
= 5.0 ✓ (distractor arithmetic 3 and 4.4643 verified). Q3 choice 0 ✓. Q4 1 + 0.39 = 1.39 ✓.
Q5 choice 0 (SUR/GLS collapse under identical regressors) ✓. Q6 choice 0 ✓.

**L07 — 6/6 agree with keys.** Q1 16 − 10 = 6 ✓. Q2 choice 1 ✓. Q3 chol([[4,2],[2,5]])₂₂ = 2.0 ✓.
Q4 choice 2 ✓. Q5 0.34/1.21 = 0.280992, key 0.281 ± 0.0005 ✓ (both distractor computations in the
explain field verified: 0.4595, 0.719008). Q6 choice 3 ✓. All pattern tags valid taxonomy ids;
both JSON blocks parse.

## 6. Structure and consistency

Head/tail boilerplate, script list (19 tags), breadcrumbs, `data-page-id`, readiness ids
(`y2-econometrics-2-l06`/`l07`), quiz module/subject attributes, badge row, and section order all
match lessons 01–05 exactly. All internal links resolve (econometrics-1 lessons 08/09/12 exist;
project anchors `#inflation-forecasting`/`#strategy-backtest` match existing-lesson convention)
except the lesson-08 link noted above.
