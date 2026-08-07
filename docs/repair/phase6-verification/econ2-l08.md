# Phase 6 independent verification — econ2-l08

**Scope:** `content/year-2/econometrics-2/lesson-08-dynamic-causal-effects-distributed-lags.html`
plus its hub roster row (`content/year-2/econometrics-2.html`, line 59 and strand intro lines 52/111),
its registration entry (`data/parts/module-y2-econometrics-2.lessons.js` lines 121–136, mirrored in
`data/generated.js` lines 6808–6823), and the coverage entries for the two official topics the lesson
declares (`data/coverage.js` keys `y2-econometrics-2/dynamic-causal-effects` and
`y2-econometrics-2/time-series-regressions-panel-data`; source overrides in
`docs/coverage-overrides.json`).

**Verifier:** independent (did not author this material). All recomputation performed with python3 +
numpy from first principles; scripts in the session scratchpad (`extract_run.py`, `verify14.py`,
`prose_checks.py`, `quiz_check.py`, `quiz_math.py`, `struct_checks.py`).

**Verdict: DEFECTS_FOUND** — one stale-coverage defect (data layer), one wrong printed digit in a
solution intermediate (conclusion unaffected), plus four MINOR observations. Every runnable code
block reproduces its printed output byte-for-byte; every quiz key agrees with an independent solve;
every verbatim provenance quote byte-matches the research record.

---

## 1. Code runs (protocol item 3)

Extracted every `<pre><code>` block, HTML-unescaped, executed sequentially in one namespace
(python3.x + numpy), and diffed captured stdout against the adjacent
`<pre class="expected-output">` block.

| # | Block | Result |
|---|-------|--------|
| 1 | ADL(1,1) multiplier recursion table (seed-free) | **MATCH** (byte-for-byte, incl. 0.007812 / 1.392187 / 1.396094 float-print edge cases) |
| 2 | Counterfactual simulation, seed 20260808, `np.allclose` True | **MATCH** |
| 3 | Implied VAR(1) impulse response `[0.4, 0.78, 0.796, 0.6822]` | **MATCH** |
| 4 | DL(2) estimation, T=500, seed 20260808: L=5; estimates 2.1123/0.7939/0.4787/0.2591; OLS s.e. 0.0521/0.0537/0.0640/0.0537; HAC s.e. 0.0767/0.0571/0.0514/0.0516; ratios 1.47/1.06/0.80/0.96; long-run 1.5317 | **MATCH** |
| 5 | Static regression: slope 1.2539; plim arithmetic 1.2970 | **MATCH** |
| 6 | Reparameterised regression: same residuals True; 2.1123/0.7939/1.2726/1.5317; HAC ratios 1.47/1.06/1.30/1.49 | **MATCH** |
| 7 | 1,000-rep coverage MC (`default_rng(1)`): sd 0.0646; mean OLS se 0.0434; mean HAC se 0.0602; coverage 0.816 / 0.929 | **MATCH** (~40 s runtime) |
| 8 | Panel three estimators, seed 20260809: pooled 0.8454/0.4118/0.3854; within 0.5961/0.3001/0.0898; FE+lead 0.6016/0.2999/0.0895; lead −0.0098; long-run pooled 1.6425, within 0.9860 | **MATCH** |
| 9 | Panel reparameterised, iid vs clustered: 0.5961 (0.0170/0.0161, 0.95), 0.8962 (0.0185/0.0264, 1.42), 0.9860 (0.0183/0.0329, 1.80) | **MATCH** |
| 10 | Debugging task (`fit_dl` intentionally undefined) | correctly non-runnable; **SKIP** |

Pyrunner block (stdlib only) also executed: pulse output equals the dynamic-multiplier sequence
(0.4, 0.5, 0.25, 0.125, …), step output equals the cumulative sequence (0.4, 0.9, 1.15, 1.275, …);
`phi=0.9` gives long-run 7.0 as the surrounding text claims; `phi=0.0` gives 0.4, 0.3, 0, 0 —
"over after one period" as claimed. **9/9 runnable blocks byte-match; pyrunner claims verified.**

## 2. Numeric recomputation (protocol item 2)

Every printed number in prose, tables, solutions and quiz explains was recomputed from first
principles. ~75 distinct checks; the single wrong value is Finding D2 below.

Central example: m0=0.4; m1=0.5·0.4+0.3=0.50 ✓; m2=0.25, m3=0.125 ✓; cumulative 0.4/0.9/1.15/1.275 ✓;
C∞=0.7/0.5=1.4 ✓; 1.4/0.5=2.8 → "nearly three times" ✓. C∞ algebra
θ0+(φθ0+θ1)/(1−φ)=(θ0+θ1)/(1−φ) verified symbolically ✓.
VAR link: a12=0.4·0.7+0.3=0.58 ✓; Cov(e1,e2)=0.4σv² ✓ (=θ0σv², formula-table row ✓); IRF
0.4/0.78/0.796/0.6822 recomputed by hand-propagation ✓; reconciliation 0.78=0.5·1+0.4·0.7 ✓.
Second example: true long-run 0.8+0.5+0.3=1.6 ✓; plim 0.8+0.5(0.7)+0.3(0.49)=1.2970 ✓ (and the
plim formula Σδ_hρ^h is the correct population projection given u ⟂ x ✓); "sample estimate 1.2539
sits within one standard error of that limit" ✓ — recomputed static-slope s.e.: HAC 0.0638, OLS
0.0448, gap |1.2539−1.2970|=0.0431, within either ✓; cumulative h≤1 = 0.7939+0.4787=1.2726 ✓;
long-run 1.5317 = sum of the three ✓; 0.0674/0.0451=1.4945→"ratio 1.49" ✓; delta-method HAC s.e. of
the sum from the level-form covariance = 0.0674, identical to the reparameterised printout ✓
(strong internal consistency); adjacent-lag HAC coefficient correlations −0.077 and −0.277
(negative, as the model answer asserts) ✓; cumsum-of-s.e. 0.160 vs correct 0.0674 = 2.38× too wide,
supporting the debugging-task direction claim ✓. MC: 0.0434/0.0646=0.672 → "a third too small" ✓;
0.816→"81.6%" ✓ (repeated in trap box and Solution 4c ✓); 0.929→"92.9%" ✓; interview "82% at a
nominal 95%" ✓.
Panel: within (0.596, 0.300, 0.090) ✓ rounds from printed; pooled long-run 1.6425 ✓ (trap box "1.64
vs truth 1.00" ✓); within long-run 0.9860 = 0.5961+0.3001+0.0898 ✓; cumulative 0.8962 ✓;
1.96·0.0183=0.0359→"±0.036" ✓; 1.96·0.0329=0.06448→"±0.064" ✓; clustered/iid 1.80 ✓.
Solutions: S1 C0/C1/C2 = 1.2/2.0/2.4 ✓, path +1.2/+2.0/+2.4/+2.4 ✓; S2 m1=0.41, m2=0.287,
m3=0.2009, C∞=0.5/0.3=1.6667, C3=1.1979, ratio 0.7187→"about 72%" ✓, tail 28.1%>¼ ✓;
S4 ln2.04=0.712950 ✓, ×2/9=0.158433 ✓, **exp value: see D2**, 4×(2.04)^{2/9}=4.6867 ✓, L=4 ✓,
Bartlett weights 0.8/0.6/0.4/0.2 ✓; S5 t=0.21/0.05=4.2 ✓; S6 all four parts recomputed ✓.
Formula table: m_h=φ^{h−1}(φθ0+θ1) reproduces 0.25/0.125 ✓. Trap box: 1/(1−0.95)=20 ✓.
Quiz distractor arithmetic: Q1 0.7 / 1.25=0.5/0.4 / 1.1667=0.7/0.6 ✓; Q3 0.1=φ²θ0 / 0.5 / 1.15=C2 ✓.

## 3. Blind quiz solves (protocol item 4)

Stems+choices extracted by script; solved independently (numerics recomputed in python3, § 2);
stored keys read only afterwards. Quiz JSON parses (html-unescape + `json.loads`) ✓.

| Q | Type | My solve | Stored key | Agreement |
|---|------|----------|-----------|-----------|
| 1 | numeric | (0.5+0.2)/(1−0.6)=1.75 | 1.75 ± 0.005 | AGREE |
| 2 | mc | index 2 (mean independence of current+past x) | 2 | AGREE |
| 3 | numeric | m2=0.5·(0.5·0.4+0.3)=0.25 | 0.25 ± 0.005 | AGREE |
| 4 | mc | index 1 (long-run multiplier; partialling logic) | 1 | AGREE |
| 5 | mc | index 3 (t=4.2, strict exogeneity fails) | 3 | AGREE |
| 6 | mc | index 0 (plim blend Σδ_hρ^h) | 0 | AGREE |

Structure: all four MC `patterns` arrays have length 4 = #choices with `null` exactly at the answer
index ✓; both numeric items have scalar answers with tolerances ✓; MC key positions [2, 1, 3, 0] —
varied ✓; all six pattern ids (`algebra-slip`, `causal-misinterpretation`, `conditions-ignored`,
`data-leakage`, `notation-misread`, `probability-misinterpretation`) exist in
`data/mistake-patterns.js` ✓.

Disclosure: the full lesson file (including answers) was necessarily read end-to-end for the other
protocol items before the scripted stem-only extraction; the solves above were nonetheless derived
independently and the numeric ones recomputed in python3.

## 4. Provenance (protocol item 5)

All four verbatim quotes byte-match the research record:

| Lesson claim (verbatim quote) | Source | Match |
|---|---|---|
| "Dynamic causal effects (in macroeconomics)" | `docs/repair/research-y2.md` §4 lines 478–479; `docs/repair/provenance-y2.md` line 296 | ✓ |
| "Time series regressions, and panels" | `research-y2.md` line 479; `provenance-y2.md` line 297 | ✓ |
| "Demonstrate a clear understanding of data structures such as panel data and time series" | `research-y2.md` lines 469–470 (marked "verbatim") | ✓ |
| "Formulate empirical strategies to overcome endogeneity in econometric analysis by taking advantage of the panel structure of the data" | `research-y2.md` lines 470–471 | ✓ |

`data/curriculum-research.json` officialProvenance for BUSI50009: `perTopicProvenance` lists
`dynamic-causal-effects: official_exact` and `time-series-regressions-panel-data: official_exact` —
consistent with the lesson's claims and with the `prov` fields in `data/coverage.js` ✓. The lesson's
framing ("Those bullets and outcomes are the whole of what is officially stated; the selection and
ordering of material is this platform's") is consistent with the record's
"editorial-study-structure" classification ✓. Both topic slugs exist in `data/curriculum-years.js`
(lines 1344–1351) ✓. No lecture schedule / lecturer / past-paper claims made ✓.

## 5. Coverage truth (protocol item 6) — see Finding D1

`data/coverage.js` (auto-generated; header says "Regenerate after any lesson/registry change"):

- `y2-econometrics-2/dynamic-causal-effects`: `lessons: []`, `status: "uncovered"`, note "audit
  rated mention — no substantive teaching; honest gap".
- `y2-econometrics-2/time-series-regressions-panel-data`: `lessons: []`,
  `status: "partially_taught"`, note citing only lesson-03's clustering section.

Both contradict the current state of the platform: lesson `y2-econometrics-2-l08` is registered with
`officialTopics: ["dynamic-causal-effects", "time-series-regressions-panel-data"]`, and the hub
(`content/year-2/econometrics-2.html` line 111) states "Topics 9–12 — multivariate time series,
structural VARs, dynamic causal effects and the panel link — are now taught in full by lessons 6–8".
Root cause: `docs/coverage-overrides.json` still carries the pre-integration audit statuses, and
overrides take priority over `officialTopics` declarations in `tools/gen_coverage.py`, so
regeneration alone will not fix it. The same staleness affects `structural-var` ("uncovered") and
`multivariate-time-series` ("partially_taught"), whose lessons 06–07 passed independent review —
noted here for the record; those keys belong to the lesson-06/07 scope.

No `hubEvidence`/`note` anywhere in `data/coverage.js` cites lesson-08, so nothing **overstates**
lesson-08 content; the defect is the opposite: the coverage map denies coverage that the hub and
registry claim. One surface is necessarily false.

## 6. Links + structure (protocol item 7)

- All 48 internal `href`/`src` targets resolve on disk ✓ (lessons 3–7 same dir;
  `../econometrics-1.html`; `../econometrics-1/lesson-15-panel-data-fixed-effects.html`;
  `../econometrics-2.html`; `../../../{plan,sources,projects,year2}.html`; all 13 data/ and 6 js/
  scripts incl. `js/pyrunner.js`; favicon; css). 8 external URLs (KaTeX CDN ×3 + 5 resources).
- `projects.html#inflation-forecasting` / `#strategy-backtest`: page is JS-rendered
  (`data-render="projects"`); both ids exist in `data/projects.js` (lines 17, 1014); identical
  anchor pattern used by reviewed lessons 01–07 ✓.
- HTML tag balance: no mismatched/stray/unclosed tags ✓.
- Quiz JSON parses ✓ (§ 3).
- KaTeX: 433 math segments in prose; zero raw `<`/`>` inside prose math (all comparisons use
  `&lt;`/`&gt;` entities) ✓; no `\[ \]` delimiters ✓; 423/423 balanced `\(`/`\)`; 20 `$$` (even) ✓.
  One raw `<` inside math in a quiz JSON string — Finding M3.
- Hooks: `data-page-id`, `data-readiness-lesson`, `data-lesson-complete` all
  `y2-econometrics-2-l08`; quiz `data-module="y2-econometrics-2"` ✓ — consistent with registry id.
- Registration: parts entry and `data/generated.js` entry byte-identical ✓; hub row (title "8.
  Dynamic causal effects, distributed lags and the panel link", Application, 65,
  state span `y2-econometrics-2-l08`) consistent with registry (type "application", estMinutes 65) ✓.

## 7. Honesty (protocol item 8)

- "Pending independent verification" stated in the badge row, the provenance paragraph, the top-of-file
  HTML comment, and the hub strand intro (lines 52 and 111) ✓ — accurate at time of authoring; this
  report is that verification.
- Cross-lesson attributions verified: lesson-03 does state the bandwidth rule
  `L=⌊4(T/100)^{2/9}⌋` and the `1+2Σρ^x_jρ^u_j` inflation factor ✓; Econometrics 1 lesson 15 does
  teach the within transformation and clustered standard errors (25 hits) ✓.
- Enrichment labelled: local projections "named here so that the term is familiar, not taught" ✓.
- No claimed section, lesson, or coverage that does not exist ✓ (the coverage defect D1 is the
  reverse direction). No group-work substitutions in this lesson.

---

## Findings

### CONFIRMED_DEFECT

**D1 — Stale coverage map contradicts hub and registry (data layer).**
Files: `docs/coverage-overrides.json` (keys `y2-econometrics-2/dynamic-causal-effects`,
`y2-econometrics-2/time-series-regressions-panel-data`) and the generated `data/coverage.js`
(lines 887–892 and 954–959).
Wrong content: `dynamic-causal-effects` → `status: "uncovered"`, note "audit rated mention — no
substantive teaching; honest gap", `lessons: []`; `time-series-regressions-panel-data` →
`status: "partially_taught"` with a note citing only lesson-03 — while lesson
`y2-econometrics-2-l08` is registered as serving both topics and the hub says they are "now taught
in full by lessons 6–8".
Exact fix (after this verification closes): in `docs/coverage-overrides.json`, update
`y2-econometrics-2/dynamic-causal-effects` → `{"status": "substantively_taught", "lessons":
["y2-econometrics-2-l08"], "note": "lesson-08 (verified phase 6): multipliers, exogeneity, HAC,
ADL→VAR, panel bridge"}` and `y2-econometrics-2/time-series-regressions-panel-data` → status
`substantively_taught` (or at minimum extend the note and lessons to include
`y2-econometrics-2-l08`), then regenerate `data/coverage.js` with `tools/gen_coverage.py`
(regeneration alone is insufficient — overrides outrank `officialTopics` declarations). The
sibling keys `structural-var` / `multivariate-time-series` have the same staleness from lessons
06–07 and should be fixed in the same pass (flagged for the lesson-06/07 scope owner).

**D2 — Wrong sixth decimal in Solution 4(a) intermediate.**
File: `content/year-2/econometrics-2/lesson-08-dynamic-causal-effects-distributed-lags.html`,
line 508.
Wrong content: "exponentiating gives \(1.171675\), so \(4\times1.171675=4.6867\)". True value:
\(2.04^{2/9}=1.1716738\), which is 1.171674 to 6 d.p. (and exp of the printed rounded exponent
0.158433 gives 1.171673 — no rounding path yields …75).
Exact fix: `1.171675` → `1.171674` (both occurrences in the sentence). Conclusion unaffected
(4×1.171674 = 4.6867, L=4 — final answer and Bartlett weights all correct).

### MINOR (no action required)

**M1 — "differs by a factor of two in the central example below"** (Recognition rule, line 93).
In the central example the computed contrasts are 0.5 vs 1.4 = 2.8× (called "nearly three times" at
line 120) or 0.4 vs 1.4 = 3.5×; no printed pair in *that* example equals 2 (the second worked
example's 0.8 vs 1.6 is exactly 2×). Suggest "by nearly a factor of three" or pointing at the
second example. Loose prose, not a computed claim.

**M2 — "too small by half (0.0451 against 0.0674, ratio 1.49)"** (line 271). 0.0451 is smaller by a
third (0.669×), not half; the same magnitude is later correctly called "a third too small" (0.0434
vs 0.0646, line 301). Defensible only under the reading "needs inflating by half" (ratio 1.49 is
printed beside it). Numbers themselves are correct.

**M3 — Raw `<` inside quiz-JSON math**: Q1 explain contains `\(|\varphi|=0.6<1\)`. Injected via
`innerHTML` in `js/quiz.js`, but `<` followed by a digit is parsed as literal text, so it renders
correctly; the independently reviewed lesson 06 has the same pattern (`p<10^{-6}`). For robustness
prefer `\lt` (or `&lt;` pre-escaped in the JSON) as used everywhere else on the page.

**M4 — Header comment seed list incomplete** (line 26): "seeds 20260808 and 20260809" omits the
coverage Monte Carlo's `default_rng(1)`, which is stated in the visible code (line 287) and in
`docs/repair/integrate-INT-E2.md`. Invisible-to-reader comment; no user-facing claim is wrong.

### OK (spot list)

All 9 runnable code blocks byte-match; pyrunner claims verified by execution; counterfactual =
multiplier identity verified; delta-method vs reparameterisation cross-check 0.0674 = 0.0674;
all 6 quiz keys agree with blind solves; patterns/tolerances/key-spread all conform; all provenance
quotes byte-match; registry/hub/lesson triple consistent; all links resolve; tags balanced; KaTeX
prose hygiene clean; honesty labels present and accurate.
