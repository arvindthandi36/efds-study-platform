# Phase 6 independent verification — macro2-second-half

**Scope:** the four completion-batch (C-MACRO2) sections of `content/year-2/macroeconomics-2.html`
(Monetary policy; Fiscal policy; Ramsey model; Inequality and macroeconomic policy, lines 311–510),
their 4 quiz questions (q6–q9), the updated coverage callout (lines 87–91) and learning-order
paragraph (line 71), consistency with the problem set's inflation-bias (Q5) and CRRA-Euler (Q6)
questions in `data/parts/assessments-ps-year2-a.js`, the matching `data/coverage.js` entries, and
provenance against `docs/repair/research-y2.md` and `data/curriculum-research.json`. Author record:
`docs/repair/phase3-G3-macro2.md`.

**Verifier:** independent (did not author this material). All checks by fresh python3 computation
and script-driven extraction; no platform file modified except this report.

**Verdict: CLEAN** — 0 confirmed defects. 2 MINOR notes (one in the author record, not the page;
one wording-compression note), no action required.

---

## 1. Numeric recomputation (86 checks, all from first principles in python3)

Method: every printed number in the four sections, their practice solutions, the callout, and the
related problem-set parts was recomputed independently (fractions/floats, bisection, fixed-point
iteration, 400k-draw Monte Carlo for the expected-loss formulas). Script: recompute.py (scratchpad).

### Monetary policy — stabilisation, rules versus discretion (18 checks) — ALL OK
| Claim | Printed | Recomputed |
|---|---|---|
| FOC ⇒ π = λ(π^e+ε+k)/(1+λ); RE ⇒ π^e = λk | derivation | re-derived symbolically + fixed-point iteration converges to λk ✓ |
| π = λk + λε/(1+λ); y−ȳ = −ε/(1+λ) | as printed | ✓ (substitution check) |
| Bias, λ=1, k=2 | π^e = 2 | 2 ✓ |
| Calm-times losses | discretion 4, rule 2 | 4.0, 2.0 ✓ |
| ε=3: π, gap, losses | 3.5, −1.5, 12.25 vs 12.5 | 3.5, −1.5, 12.25, 12.5 ✓ |
| L_disc collapses to (2+ε/2)²; E[L_disc]=4+σ²/4; E[L_rule]=2+σ²/2 | as printed | algebra ✓; MC at σ=2: 4.9987 vs 5.0, 3.9998 vs 4.0 ✓ |
| Rule wins iff σ² < 8, σ < 2√2 ≈ 2.83 | as printed | 2.8284 ✓ |
| Taylor plug-in i, real rate | 8, 3 | 8.0, 3.0 ✓ |
| Practice: bias/losses (λ=0.5, k=4) | 2; 6 vs 4 | 2.0; 6.0, 4.0 ✓ |
| Practice Taylor (π=1, ŷ=−2) | i=1.5, real 0.5 | 1.5, 0.5 ✓ |
| Rogoff reading (λ_R/(1+λ_R) shrinks ⇒ more shock on output) | qualitative | monotonicity of 1/(1+λ) confirms ✓ |

### Fiscal policy — taxation, public debt and redistribution (16 checks) — ALL OK
| Claim | Printed | Recomputed |
|---|---|---|
| Ratio law b' = (1+r)/(1+g)b − s; s* = (r−g)b/(1+g) | derivation | re-derived from flow GBC ÷ Y_{t+1} ✓ (convention stated in-page) |
| Treadmill s* (b=1, r=4%, g=2%) | 0.0196; b'=1.0 exact | 0.019608; 1.000000 ✓ |
| Melting s* (r=1%, g=3%) | −0.0194 | −0.019417 ✓ |
| Drift factors and 10-year values | 1.0196→121.4%; 0.9806→82.2% | 1.019608→1.21432; 0.980583→0.82194 ✓ |
| Fixed point b† = s(1+g)/(r−g), s=1% | 51%; unstable; ≈110.5% at 10y | 0.51; coefficient 1.0196>1 ✓; 1.10501 ✓ |
| Ricardian: −10 + 11/1.1 | 0 | 0 exact ✓ |
| Euler tilts β=0.95, r=0.10 | 1.045; τ=0.4 → 1.007 | 1.045, 1.007 exact ✓ |
| Redistribution ΔC | 10×(0.9−0.2) = 7 | 7 ✓ |
| Practice: s* (b=0.6, r=5%, g=2%); approx | ≈1.76%; 1.8% | 1.7647%; 1.80% ✓ |
| Practice: τ=0.5 tilt | 0.9975 | 0.9975 exact ✓ |

### Ramsey model (24 checks) — ALL OK
| Claim | Printed | Recomputed |
|---|---|---|
| ρ = 1/0.96 − 1 = 1/24 ≈ 0.0417; δ+ρ ≈ 0.0917 | as printed | 0.0416667, 0.0916667 ✓ |
| k^{−2/3} = 0.275; k* ≈ 6.934; y* ≈ 1.907; δk* ≈ 0.347; c* ≈ 1.560 | as printed | 0.275, 6.93427, 1.90693, 0.34671, 1.56021 ✓ |
| Implied saving s = 0.182 | 0.182 | 0.181818 ✓ (= αδ/(δ+ρ)) |
| k_gold ≈ 17.213; y_gold ≈ 2.582; c_gold ≈ 1.721 > c*; s_gold = 1/3 | as printed | 17.21326, 2.58199, 1.72133, 1/3 exact ✓ |
| Modified golden rule β(1+f'−δ)=1 ⇒ f'(k*) = δ+ρ | derivation | ✓ |
| Phase-diagram loci: Δc=0 at k*≈6.93; hump peak at k_gold≈17.21; steady state (6.93, 1.56) on rising stretch | as printed | ✓; four-region motion signs verified from Euler/resource-constraint inequalities ✓ |
| r_0 = f'(3) − δ ≈ 0.110, above ρ ≈ 0.042 | as printed | 0.110250 ✓ |
| Practice 1 (δ=0.03): δ+ρ ≈ 0.0717; k* ≈ 10.031; y* ≈ 2.157; c* ≈ 1.856 | as printed | 0.0716667, 10.03096, 2.15666, 1.85573 ✓ |
| Practice 2 (β=0.98): ρ ≈ 0.0204; k* ≈ 10.301, < k_gold | as printed | 0.020408, 10.30110 ✓ |
| PS Q6(c) cross-ref r = 4.17% | as printed | 0.0416667 ✓ and byte-consistent with the PS mark scheme |

### Inequality and macroeconomic policy (24 checks) — ALL OK
| Claim | Printed | Recomputed |
|---|---|---|
| Five-household Gini: unordered gaps 10,20,30,90,10,20,80,10,70,60, sum 400; ordered 800; G = 800/2000 = 0.40 | as printed | gap list element-by-element ✓; 400/800; 0.4000000 ✓ |
| Shares: top 20% = 50%, bottom 40% = 15% | as printed | ✓ |
| Post-scheme (15,25,35,45,80): mean 40; ΣΣ|xi−xj| = 600; G = 0.30; top share 40%; "a quarter of measured inequality" removed | as printed | 40, 600, 0.3000000, 0.40, 25% reduction ✓ |
| MPC_agg = 0.3×0.9 + 0.7×0.05 = 0.305; targeting ratio 0.9/0.305 ≈ 2.95 | as printed | 0.305, 2.9508 ✓ |
| Return heterogeneity: (0.96×1.02)^{1/2} ≈ 0.9895 (−1.05%/period); (0.96×1.10)^{1/2} ≈ 1.0276 (+2.76%); ratio ≈ 1.0385; ^30 ≈ 3.10 | as printed | 0.98955, 1.02762, 1.03848, 3.1038 ✓ |
| "worked comparison put it near 0.5" (ML2 temporary MPC) | near 0.5 | 0.5263 ✓ consistent with mini-lesson 2 solution 2 |
| Practice 1 (10,20,30,60): gaps 10,20,50,10,40,30; G = 320/960 = 1/3; top 25% = 50% | as printed | ✓ exact |
| Practice 2: MPC 0.38; ratio ≈ 2.1 | as printed | 0.380, 2.105 ✓ |

### Callout / learning-order numeric claims — ALL OK
"Seven Module Content bullets": matches `curriculum-research.json` officialProvenance
(`publishedContentItems: 7`) and research-y2.md ("Published topic list — 7 bullets"). Non-exhaustive
framing matches `publishedListIsExhaustive: false` and the byte-matched "Examples of questions…"
quote.

**Tally: 86 recomputation checks, 0 wrong numbers on the page.**

## 2. Code runs

All 4 pyrunner blocks on the page were extracted (HTML-entity-decoded exactly as `js/pyrunner.js`
reads them) and executed with python3; stdout compared character-for-character against each
`expected-output` block:

| Block | Section | Result |
|---|---|---|
| 1 | Business-cycle facts (G3, bonus) | MATCH |
| 2 | Mini-lesson 1 Solow transition (bonus) | MATCH |
| 3 | **Fiscal debt-drift (in scope)** | **MATCH** (years 2–10, both cases, incl. 121.4%/82.2%) |
| 4 | **Ramsey shooting (in scope)** | **MATCH** (crash in period 12 for c0=1.10; all k,c rows at t=0,10,20,30,40 for c0=0.974 and 0.90) |

No stderr from any block. The Euler timing in the shooting code (r_{t+1} = f'(k_{t+1}) − δ) matches
the section's formal treatment; the saddle-drift caveat printed on the page is honest and accurate.

## 3. Blind quiz solves (q6–q9)

Stems+choices were extracted by script (extract_quiz.py) without printing answer/explain fields;
each solved independently in python3 (solve_quiz.py), then compared with stored keys.
(Disclosure: protocol step 1 required reading the whole file first, so the solves are independent
computations rather than psychologically blind; every solve was done from the stem alone.)

| Q | Independent solve | Stored key | Agree |
|---|---|---|---|
| q6 | π = λk = 0.5×3 = 1.5 (algebra + fixed-point iteration) | 1.5, tol 0.01 | ✓ |
| q7 | s = (1.05/1.02)×0.8 − 0.8 = 0.0235294 → 2.35% (2 d.p.) | 2.35, tol 0.01 | ✓ |
| q8 | ½k^{−1/2} = 0.10 ⇒ k = 25 (algebra + bisection 25.000) | 25, tol 0.01 | ✓ |
| q9 | 0.25×0.8×100 + 0.75×0.05×100 = 23.75 → choice "£23.75" | index 2 | ✓ |

Distractor rationales in q9's explain all recompute correctly (80.00 all-HTM; 42.50 unweighted
mean; 3.75 smoothers-only). Explain fields of q6–q8 re-derived and correct (q6 derivation, q7's
2.40% shortcut contrast, q8's golden-rule contrast k=100).

Structure: quiz JSON parses; 9 questions. All MC questions: patterns length == choices length (4),
exactly one null, null at the answer index, answers in range (q2:1, q4:1, q9:2). Numeric answers
all have tolerances and valid pattern slugs; every pattern slug used by q6–q9 (`algebra-slip`,
`compounding-convention`, `conditions-ignored`) exists in `data/mistake-patterns.js`. MC key
positions across the quiz are [1, 1, 2] — the new MC adds a third position; with only 3 MC items
total this is acceptable variety.

## 4. Provenance (byte-match against docs/repair/research-y2.md)

Normalisation applied: blockquote `\n> ` line-wraps joined; researcher `**bold**` markers stripped
(they are the research doc's own emphasis, not Imperial's). All 11 verbatim-presented quotes in the
scoped additions byte-match the research doc:

1. "Examples of questions you will address, with a mixture of theory and data, will be:" (callout) ✓
2. Bullet 1 (callout + business-cycle provenance) ✓
3. Bullet 2 "…across Time and Space…" (callout) ✓
4. Bullet 3 (callout) ✓
5. "Monetary Policy: Stabilization Policies and Rules vs. Discretion" (callout + monetary provenance) ✓
6. "What is the role of interest rate policy in managing these fluctuations?" (monetary provenance) ✓
7. "Fiscal Policy: Taxation, Public Debt, and Redistribution" (callout + fiscal provenance) ✓
8. "Introduction to Dynamic Macroeconomic Models: Euler equations and optimal growth in the Ramsey model" (callout + Ramsey provenance) ✓
9. "What causes changes in the level of inequality over time, and does this matter for macroeconomic policy?" (inequality provenance) ✓
10. "Assess key facts about inequality and consider their macroeconomic implications" (LO3, inequality provenance) ✓
11. US spelling "Stabilization" appears only inside verbatim quotes; the platform's own prose uses "stabilisation" ✓

Claims about what Imperial publishes match the officialProvenance block: 7 published bullets,
list non-exhaustive, inequality at description tier (description + LO3, no bullet, per-topic prov
`official_paraphrase`), no business-cycle-model bullet despite LO2. The callout's honest-gap
paragraph matches the research doc's own flag verbatim in substance. The four sections'
prov tiers on-page (official_exact ×3, official-paraphrase for inequality) match
`perTopicProvenance` exactly.

## 5. Coverage truth (data/coverage.js)

All four scoped entries checked claim-by-claim against the file:

- `monetary-policy-rules-vs-discretion` (substantively_taught, official_exact): section exists;
  FOC/RE/bias λk/shock-splitting λ/(1+λ) all present and correct; λ=1,k=2 worked; σ²=8 threshold
  correct; Taylor-principle plug-in present and connected to the formula-summary row (which
  exists); 3 practice items with a solutions block; complementarity with PS Q5 true (linear
  temptation vs quadratic loss; same bias 2). **No overstatement.**
- `fiscal-policy-debt-redistribution`: every number in hubEvidence (1.96%, −1.94%, 121.4%/82.2%,
  1.045→1.007) verified on-page and recomputed; unstable-fixed-point knife-edge present; GBC-based
  Ricardian derivation present and building on (not repeating) mini-lesson 2; 3 practice items.
  **No overstatement.**
- `euler-equations-ramsey-model`: k*=6.934, c*=1.560, saving 18.2% vs golden-rule 1/3 all verified;
  four-region table present with correct motion signs; shooting simulation verified by execution
  (crash / saddle c0≈0.974 / over-accumulation); transversality tied to a_{T+1}=0 as claimed;
  PS Q6 CRRA Euler cross-referenced in-page; 3 practice items. **No overstatement.**
- `inequality-and-macro-policy` (official_paraphrase, description tier): Gini 0.40→0.30 exact;
  MPC 0.305 and ratio 2.95 verified; HANK explicitly labelled "Enrichment"; growth factors
  0.9895/1.0276 and 30-period ratio 3.10 verified; PS Q6(d) extension uses the same σ=2, β=0.96 and
  the PS's own 1.0276; 3 practice items. **No overstatement.**

Notes fields ("authored August 2026 repair batch (C-MACRO2); pending independent verification";
"was uncovered") are true of the page's own labels and the author record's before-classification.

## 6. Links and structure

- Internal links in scoped additions: `../year-3/advanced-macroeconomics.html` EXISTS and its
  "Core lesson D — Fluctuations: supply and monetary shocks, with the open economy" covers AD–AS
  with supply and monetary shocks (line 198 ff.) — the callout's claim is TRUE;
  `../year-3/advanced-macroeconomics/lesson-01-growth-and-dynamic-systems.html` EXISTS.
  Referenced project anchors `boe-rate-analysis` and `inequality-analysis` exist as ids in
  `data/projects.js` (client-rendered on projects.html, the platform's pattern); the page's
  project links (line 657) referenced by the callout exist.
- HTML tag balance: custom parse — 0 errors, empty stack at EOF.
- Quiz JSON parses (json.loads clean).
- KaTeX: 46 `$$` (even/balanced); 569 `\(` = 569 `\)`; no `\[ \]` anywhere; 273 math snippets in
  the scoped ranges contain **zero** raw `<`/`>` (new content uses `\lt`/`\gt` throughout; the two
  known raw-`>` occurrences are pre-existing, outside scope, harmless in HTML).
- No new `id=` attributes or `data-topic` attributes introduced in the scoped ranges (no collision
  risk).
- Learning-order paragraph verified against the actual h2 sequence: data sections (h2 #6, #7),
  mini-lessons 1/2/3 (#8, #9, #11), multi-period section after mini-lesson 2 (#10), then the four
  dedicated sections in exactly the promised order (#12 monetary, #13 fiscal, #14 Ramsey,
  #15 inequality). The callout sits directly beneath the progress bar as claimed.

## 7. Honesty checks

- All four sections carry "authored in the August 2026 repair batch (C-MACRO2); pending independent
  verification" — accurate at the time of writing; this report is that independent verification.
- Enrichment labelled in all three places it occurs (repeated-game Barro–Gordon; UK Gini
  magnitudes; HANK).
- No group/oral activities added; all practice individual (grep clean).
- The honest-gap paragraph (no RBC/NK model) remains true: no such section exists on the page, and
  the Year 3 mapping target exists.
- Problem-set consistency: PS Q5 (π = b = 2, loss 2 vs 0) and PS Q6 (1.0276 = 2.76%, r = 4.17%,
  Q6(d) mechanism) were independently recomputed and match every cross-reference the new sections
  make to them. No contradiction between the section variants and the PS variants.

## 8. Findings

### CONFIRMED_DEFECT
None.

### MINOR (no action required)
1. **Author record rounding slip (not learner-facing).** `docs/repair/phase3-G3-macro2.md` line 110
   prints "r_0 = f'(3) − δ = 0.1603 − 0.05 ≈ 0.110"; f'(3) = (1/3)·3^{−2/3} = 0.160250, which
   rounds to 0.1602 at 4 d.p. The page itself prints only "≈ 0.110" (correct: 0.110250). If ever
   touched: old "0.1603" → new "0.1602".
2. **Wording compression in the inequality redistribution paragraph** (macroeconomics-2.html,
   line 490). The first Gini computation carefully distinguishes "ten unordered pairwise gaps …
   summing to 400; ordered pairs double it to 800"; the post-scheme sentence says only "the
   pairwise gaps now sum to 600", where 600 is the ordered (doubled) sum — the ten unordered gaps
   sum to 300. The printed G = 600/2000 = 0.30 is correct (the formula's double sum is over ordered
   pairs), but a reader mimicking the first computation gets 300 and must infer the doubling.
   Optional clarification: old "the pairwise gaps now sum to 600" → new "the unordered gaps now sum
   to 300 (ordered: 600)". Classified MINOR because no printed number is false under the formula's
   own (ordered-pair) definition.

### Observations (out of scope, for the orchestrator)
- The page badge "Content: reviewed" (line 31) coexists with the four sections' "pending
  independent verification" labels; the muted callout paragraph resolves the tension, and this
  report discharges the pending status for the scoped sections.
- The research doc's Ramsey-bullet quote ends "…Ramsey model." with the period inside the quotation;
  the page quotes the span without the terminal period — standard quote-boundary trimming, the
  quoted span byte-matches.

## 9. Tally

- 86 numeric recomputation checks: 0 wrong on-page.
- 4/4 pyrunner blocks: output matches expected-output character-for-character.
- 4/4 quiz solves agree with stored keys; MC structure valid.
- 11/11 verbatim quotes byte-match the research doc; provenance-tier claims match
  curriculum-research.json.
- 4/4 coverage.js entries: every hubEvidence claim true of the file; no overstatement.
- Links resolve; tags balance; quiz JSON parses; KaTeX hygiene clean in scope.

**Verdict: CLEAN.**
