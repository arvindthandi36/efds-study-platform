# Integration record — INT-E2 (Econometrics 2, BUSI50009, multivariate strand)

**Job key:** INT-E2 · **Date:** 7 August 2026
**Review applied:** `docs/repair/review-econ2-var.md` (verdicts: lessons 06 and 07 both
integrate-with-fixes)
**Draft source:** scratchpad `wipdrafts/content/year-2/econometrics-2/`
(`lesson-06-multivariate-time-series-var.html`, 616 lines;
`lesson-07-structural-var-identification-irf.html`, 736 lines)

## Files created

1. `content/year-2/econometrics-2/lesson-06-multivariate-time-series-var.html`
   — copied verbatim from the draft, then edited per fixes L06-1 … L06-4 below. Nothing else
   touched.
2. `content/year-2/econometrics-2/lesson-07-structural-var-identification-irf.html`
   — copied verbatim from the draft, then edited per fixes L07-1 … L07-3 below. The Next-action
   link to `lesson-08-dynamic-causal-effects-distributed-lags.html` (the review's L07 fix 2) was
   deliberately **left in place** because lesson 08 was created in this same batch (below), which
   is the review's preferred resolution ("either land lesson 08 in the same integration…").
3. `content/year-2/econometrics-2/lesson-08-dynamic-causal-effects-distributed-lags.html`
   — **newly authored in this batch** (not from a draft), closing the two published-bullet gaps
   the review's §3 flags: `dynamic-causal-effects` and `time-series-regressions-panel-data`.
   Marked **pending independent verification** in an HTML comment at the top of `<main>`, in the
   badge row, in the Provenance paragraph, in the hub strand note and in the registry comment.
4. `docs/repair/integrate-INT-E2.md` — this record.

## Files changed

5. `data/parts/module-y2-econometrics-2.lessons.js`
   — three `lessons.push` entries appended (l06, l07, l08) on the exact pattern of the existing
   five, under a comment recording the batch and the verification status. Existing entries
   untouched.
6. `content/year-2/econometrics-2.html` (module hub)
   — roster intro sentence updated ("Five lessons expand…" → "Eight lessons expand…, in two
   strands…"); a new `<h3>Multivariate strand — VARs, structural identification and dynamic
   causal effects</h3>` section added after the existing five-lesson roster table, with an honest
   note distinguishing the strand (lessons 6–7 independently reviewed, lesson 8 pending
   independent verification) and a second `lesson-roster` table carrying `data-lesson-state`
   spans for l06/l07/l08, modelled on the Econometrics 1 hub's causal-strand labelling;
   and the stale muted note under the topic checklist ("…deserve study in the Imperial course
   itself…") corrected to point at lessons 6–8, again flagging lesson 8's pending status.
   No id, slug, URL or quiz content on the hub was altered.

`data/generated.js` and `data/assessments.js` were **not** touched and `tools/build.py` was
**not** run (orchestrator builds centrally). `tools/check.py` accordingly still reports the three
new lesson ids as "not registered in data/generated.js" — the expected pre-build state, identical
to the pending INT-BD batch's module.

## Fixes applied (old → new, all byte-verified after editing)

### Lesson 06

- **L06-1 (invalid mistake-pattern id).** Trap box "Adding variables because they are available":
  `Mistake-pattern id: <code>overfitting</code>` → `Mistake-pattern id: <code>conditions-ignored</code>`.
  `grep -c overfitting` over the file now returns 0.
- **L06-2 (unreproducible F statistics, with the construction stated).**
  old: `Re-running the identical test on 4,000 observations from the same process gives
  \(F=153.29\) and \(F=49.73\), both with \(p&lt;10^{-6}\): the second channel was always there`
  → new: `Re-running the identical test on 4,000 observations from the same process &mdash; drawn
  by calling <code>simulate_var1(4000)</code> immediately after the 500-observation draw, so the
  generator continues from where it left off &mdash; gives \(F=144.77\) and \(F=62.61\), both with
  \(p&lt;10^{-13}\): the second channel was always there`.
  **Independently re-verified before applying:** continuing the seed-20260806 generator with
  `simulate_var1(4000)` after the 500-draw gives F(1,3996) = 144.7730 (y2→y1) and 62.6148
  (y1→y2), survival p = 8.8e-33 and 3.2e-15, both < 10⁻¹³. The downstream references the review
  lists (trap box, Diagnosis, quiz Q3 explain, Solution 4d) all say `p<10⁻⁶ at T=4,000`, which
  remains true; none needed changing.
- **L06-3 (half-life).** Solution 2(b): `\(\ln0.5/\ln0.8679=4.8946\)` → `\(\ln0.5/\ln0.8679=4.8923\)`
  (re-verified: 4.892385 with 0.8679; 4.892306 with the exact modulus 0.867898).
- **L06-4 (provenance paraphrase-as-verbatim).**
  old: `The module's published learning outcomes include &quot;analyse time series data with
  applications to finance and macroeconomics&quot;, and the published description states that the
  module &quot;closes with structural vector autoregressions for macroeconomic analysis&quot;;`
  → new: `The module's published learning outcomes include &quot;Conduct the analysis of time
  series data with a focus on applications to finance and macroeconomics&quot;, and the published
  module content ends with &quot;structural vector autoregressions (SVAR) (with macroeconomic
  applications)&quot;;` (handbook verbatim wording per research-y2.md §4, framing per the review's
  suggested fix).

### Lesson 07

- **L07-1 (same provenance misquotes).**
  old: `The module's published description states that it &quot;closes with structural vector
  autoregressions for macroeconomic analysis&quot;, and its published learning outcomes include
  &quot;analyse time series data with applications to finance and macroeconomics&quot;.`
  → new: `The published module content ends with &quot;structural vector autoregressions (SVAR)
  (with macroeconomic applications)&quot;, and the module's published learning outcomes include
  &quot;Conduct the analysis of time series data with a focus on applications to finance and
  macroeconomics&quot;.` The following sentence ("Those two sentences are the whole of what is
  officially stated…") retained, as the review says it can stand once the quotes are verbatim.
- **L07-2 (dead lesson-08 link).** Resolved by landing lesson 08 in this integration (file 3
  above); the link is now live. No edit to the sentence itself.
- **L07-3 (nits, both applied).**
  (a) NBER resource: `href="https://www.nber.org/papers/w21978"` → `href="https://www.nber.org/papers"`
  (link text "NBER working paper series" unchanged, now describing what it links).
  (b) Solution 3(c): `Note that the \(y_2\) shock is the same statistical object in neither case;`
  → `Note that the &quot;\(y_2\) shock&quot; is not the same statistical object under the two
  orderings;` (review's suggested wording).

## Lesson 08 — authorship notes (pending independent verification)

- **Coverage:** distributed-lag models; dynamic vs cumulative vs long-run multipliers (hand
  derivations and the ADL(1,1) recursion, long-run \((\theta_0+\theta_1)/(1-\varphi)\));
  exogeneity vs strict exogeneity as the causal licence; HAC standard errors applied, not
  re-taught (cross-links lesson 03, uses its \(L=\lfloor4(T/100)^{2/9}\rfloor\) rule); the
  Δ-reparameterisation for cumulative-multiplier standard errors; the ADL+AR(1)-for-x ⇒ VAR
  derivation with the innovation-correlation link to lesson 07's identification problem
  (cross-links lessons 06 and 07); and the panel bridge — fixed effects with lags by the within
  transformation, clustered standard errors as HAC's panel analogue, lead-of-x placebo
  (cross-links Econometrics 1 lesson 15).
- **Provenance:** quotes the two published Module Content bullets verbatim from research-y2.md §4
  ("Dynamic causal effects (in macroeconomics)"; "Time series regressions, and panels") and the
  two panel-relevant learning outcomes verbatim; states the pending-verification status.
- **Numbers:** every printed figure is captured stdout from python3/numpy. Seeds stated in-page:
  20260808 (time-series example and counterfactual), 20260809 (panel example),
  `default_rng(1)` (coverage Monte Carlo). Key results: ADL multipliers 0.4/0.5/0.25/…,
  long-run 1.4, counterfactual difference identical to the multiplier sequence
  (`np.allclose` printed True); DL(2) estimates 0.7939/0.4787/0.2591 vs truth 0.8/0.5/0.3;
  static-regression blend 1.2539 vs plim 1.2970 = 0.8+0.5(0.7)+0.3(0.49); HAC/OLS ratio 1.49 on
  the long-run multiplier with 1,000-rep coverage 0.816 (OLS) vs 0.929 (HAC) at nominal 95%;
  panel pooled long-run 1.6425 vs within 0.9860 vs truth 1.00, lead placebo −0.0098, clustered/iid
  ratio 1.80 on the long-run.
- **Verification already done in-batch:** `tools/run_code_examples.py` over lessons 06–08:
  20/20 runnable blocks pass (3 correctly skipped: two debugging exercises, one pyrunner);
  quiz JSON parses (html-unescaped `json.loads`), 6 questions, answer indices
  [numeric 1.75, 2, numeric 0.25, 1, 3, 0] — varied as required; both numeric answers and all
  distractor arithmetic in the explain fields re-derived; every `patterns` array has length 4,
  null at the correct index, and only valid `data/mistake-patterns.js` ids
  (algebra-slip, conditions-ignored, causal-misinterpretation, notation-misread,
  probability-misinterpretation, data-leakage); all internal links resolve; 19 script tags,
  breadcrumbs, `data-page-id`, readiness id `y2-econometrics-2-l08` and section order match
  lessons 06–07.
- **Solutions:** six practice questions with complete solutions; arithmetic re-verified
  (e.g. S2: multipliers 0.3/0.41/0.287/0.2009, long-run 1.6667, C₃ = 1.1979 = 71.87% of
  long-run; S4: bandwidth ⌊4(2.04)^{2/9}⌋ = 4, Bartlett weights 0.8/0.6/0.4/0.2;
  S6: a₁₂ = 0.4(0.7)+0.3 = 0.58, Cov(e₁,e₂) = 0.4σ_v², response 0.78 = 0.5(1)+0.4(0.7)).

## Verification summary

- Quiz JSON blocks of all three lessons parse after html-unescaping; L06 answers
  [0, 5.0, 0, 1.39, 0, 0] and L07 answers [6, 1, 2.0, 2, 0.281, 3] unchanged from the reviewed
  drafts (no quiz content was touched by the fixes).
- `tools/check_rosters.py`: "rosters and links clean" (21 multi-lesson modules, 111 lesson pages).
- `tools/check.py`: no problems attributable to this batch other than the expected
  pre-build "not registered in data/generated.js" for the three new ids. One pre-existing
  advisory (`banned word 'trivially'` in L06 Solution 6) is in reviewed content the reviewer
  passed without a fix; left as-is per the apply-fixes-exactly rule.
- Every applied fix re-read from the integrated files and byte-confirmed.

## Could not apply

Nothing. All review fixes for both lessons were applied; the L07 lesson-08 link was resolved by
authoring lesson 08 rather than by redirecting the link, which is the review's stated preference.
