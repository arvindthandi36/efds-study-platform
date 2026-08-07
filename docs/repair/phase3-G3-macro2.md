# Phase 3 completion record — C-MACRO2: Macroeconomics 2 (BUSI50008) second half

Job: write the four dedicated sections the landed first half (docs/repair/phase3-G3.md,
evaluated in docs/repair/eval/macro2.md) honestly declared "still to be written", then update the
coverage callout and learning-order paragraph so every claim is true of the file as left.
File owned and changed: `content/year-2/macroeconomics-2.html` (465 → 687 lines). No other
platform file touched.

## 1. Evidence table (before this job)

Published items from `docs/repair/research-y2.md` §BUSI50008 (byte-checked against the doc,
blockquote line-wrapping normalised) and `officialProvenance` in `data/curriculum-research.json`
(7 Module Content bullets, list explicitly non-exhaustive: "Examples of questions you will
address, with a mixture of theory and data, will be: …").

| # | Published item (verbatim) | Before-classification (coverage.js / eval) | Action this job |
|---|---|---|---|
| 1 | "Time Series Analysis of Macroeconomic Variables. Summary of Facts on Macroeconomic Variables" | substantively taught (G3 first half, dedicated section) | none — out of scope |
| 2 | "Growth: Facts about Economic Growth across Time and Space, Exogenous Savings and Growth (Solow Model)" | substantively taught (G3 section + mini-lesson 1) | none |
| 3 | "Using the Solow Model: Total Factor Productivity and the Solow Residual" | substantively taught (mini-lesson 3) | none |
| 4 | "Consumption, Savings and Interest Rates: … two-date … dynamic and static forms of the intertemporal budget constraint … and Ricardian Equivalence" | substantively taught (mini-lesson 2 + multi-period section) | none |
| 5 | "Monetary Policy: Stabilization Policies and Rules vs. Discretion" | **partially taught** — Key-definitions entries, illustrative Taylor row, PS Q5 only; callout said "a dedicated section is still to be written" | **NEW dedicated section** |
| 6 | "Fiscal Policy: Taxation, Public Debt, and Redistribution" | **uncovered** (audit: mention) — mini-lesson 2 experiment + PS Q4 only; "still to be written" | **NEW dedicated section** |
| 7 | "Introduction to Dynamic Macroeconomic Models: Euler equations and optimal growth in the Ramsey model" | **partially taught (split)** — Euler well taught, no Ramsey treatment beyond formula row + PS Q6; "still to be written" | **NEW dedicated section** |
| 8 | Inequality — no bullet; official at **description tier**: description question "What causes changes in the level of inequality over time, and does this matter for macroeconomic policy?" + LO3 "Assess key facts about inequality and consider their macroeconomic implications" | **uncovered** — PS Q6(d) sub-part + project link only; "still to be written" | **NEW dedicated section, marked official-paraphrase** |

All six verbatim quotes used in new provenance lines byte-match research-y2.md (bullets 5–7,
the interest-rate and inequality description questions, LO3), verified by script.

## 2. Repairs (all in `content/year-2/macroeconomics-2.html`, inserted between mini-lesson 3 and Key definitions, in the learning order the page recommends)

### 2.1 "Monetary policy — stabilisation, rules versus discretion" (bullet 5)
Intuition (time inconsistency, Kydland–Prescott/Barro–Gordon); formal quadratic-loss
inflation-bias model with a stabilisation role (Phillips curve \(y=\bar y+(\pi-\pi^e)-\varepsilon\),
loss \(\tfrac12\pi^2+\tfrac12\lambda(y-\bar y-k)^2\), FOC, rational expectations, bias \(\lambda k\)
plus shock-splitting \(\lambda\varepsilon/(1+\lambda)\)); worked example (\(\lambda=1,k=2\)):
bias, calm-times losses, big-shock losses, expected-loss comparison with the exact threshold
\(\sigma^2\lt 8\); Taylor-type rule connected to the existing formula-summary row with a plug-in
and the Taylor principle; limitations; 3 practice items (routine/transfer/interpretation incl.
Rogoff conservative banker) with verified solutions. **Deliberately complements, does not
duplicate, PS Q5**: the problem set works the linear-temptation loss \(\tfrac12\pi^2-b(\pi-\pi^e)\)
(bias \(\pi=b=2\)); the section works the quadratic variant and cross-references the parallel
(same bias 2 for \(\lambda=1,k=2\)).

### 2.2 "Fiscal policy — taxation, public debt and redistribution" (bullet 6)
Government flow budget constraint; exact debt-ratio law \(b_{t+1}=\frac{1+r}{1+g}b_t-s\)
(convention stated); debt-stabilising surplus \(s^*=\frac{r-g}{1+g}b\); worked r-vs-g example
(treadmill 1.96%, melting −1.94%, 10-year drift pyrunner, unstable fixed point under a fixed
surplus); Ricardian equivalence stated generally by substituting the government IBC into the
household's — built on mini-lesson 2's experiment (shows the −10/+11 pair satisfies the
government IBC), not repeating it; distortionary taxation via the after-tax Euler tilt
(1.045 → 1.007); redistribution mechanics (MPC-weighted balanced-budget transfer, ΔC = 7;
UK Gini magnitudes labelled enrichment); 3 practice items with verified solutions.

### 2.3 "The Ramsey model — Euler equations and optimal growth" (bullet 7)
Builds on mini-lessons 1–2 and the multi-period section, repeats none (stated in provenance);
resource constraint + Euler with \(r_{t+1}=f'(k_{t+1})-\delta\); modified golden rule
\(f'(k^*)=\delta+\rho\) connected to the existing formula row (\(\theta g\) term explained as the
growth correction) and to PS Q6(c)'s 4.17%; worked steady state (\(\alpha=\tfrac13,\beta=0.96,
\delta=0.05\): \(k^*=6.934\), \(y^*=1.907\), \(c^*=1.560\), implied saving 18.2%, golden-rule
comparison \(k_{gold}=17.213\), \(c_{gold}=1.721\), \(s_{gold}=\alpha\) matching mini-lesson 1);
**graphical analysis in house style** (no SVG exists anywhere in the repo's HTML — checked; other
hubs use tables/prose/simulation): phase-diagram description with a four-region motion table
(both loci, steady state left of the hump's peak) plus a **shooting-simulation pyrunner**
(three \(c_0\) from \(k_0=3\): crash / saddle \(c_0\approx0.974\) by bisection / over-accumulation),
with the finite-precision drift honestly flagged; transversality tied to the multi-period
section's \(a_{T+1}=0\); transition intuition tied to the growth-facts section; cross-link to
Year 3 Advanced Macroeconomics lesson 1 (link target verified to exist); 3 practice items with
verified solutions.

### 2.4 "Inequality and macroeconomic policy" (description tier, marked official-paraphrase)
Measurement: Lorenz/Gini, discrete mean-absolute-difference formula, worked five-household Gini
(exactly 0.40) with top/bottom shares, a worked redistribution scheme (Gini 0.40 → 0.30, top
share 50% → 40%) and measurement caveats; MPC-weighted transmission (aggregate MPC 0.305,
targeting ratio 2.95, monetary redistribution channel, HANK named as enrichment, first-round
limitations stated); worked return-heterogeneity example **extending PS Q6(d) with the same
parameters** (\(\sigma=2,\beta=0.96\); rich growth factor 1.0276 is the problem set's own
number; poor 0.9895; 30-period consumption-ratio tripling 3.10); 3 practice items with verified
solutions.

### 2.5 Truth-maintenance edits (the four "still to be written" clauses)
- Learning-order paragraph: now says every stop on the route has a worked section, naming the
  four new sections after mini-lesson 3 — verified against the h2 sequence of the file as left.
- Coverage callout: bullets 5, 6, 7 and the inequality item remapped to the now-real dedicated
  sections (each named artefact — Key-definitions entries, Taylor row, PS questions, project
  link — verified to exist).
- Honest-gap paragraph: "policy vocabulary" clause upgraded to "the monetary-policy section's
  inflation-bias model with its stabilisation role"; the no-RBC/NK-model gap statement is
  retained because it remains true.
- Muted audit label: now names both batches ("G3 or C-MACRO2") and attributes number-verification
  to "the respective author"; each of the 4 new sections carries "authored in the August 2026
  repair batch (C-MACRO2); pending independent verification".
- Quiz block: 4 new questions appended (existing 5 untouched, byte-preserved ids/answers).
- Minor: £ moved outside math mode in the new MC explain (KaTeX hygiene).

## 3. Every printed number, verified by own python3 computation before printing

Monetary: FOC/RE algebra checked symbolically and by fixed-point iteration; bias \(\lambda k=2\);
calm losses 4 vs 2; \(\varepsilon=3\): \(\pi=3.5\), gap −1.5, losses 12.25 vs 12.5; expected-loss
formulas \(4+\sigma^2/4\) and \(2+\sigma^2/2\) confirmed by 400,000-draw Monte Carlo at
\(\sigma=2\) (4.999 vs 5.0; 4.000 vs 4.0); threshold \(\sigma^2=8\), \(2\sqrt2\approx2.83\);
Taylor plug-ins \(i=8\), real 3 and (practice) \(i=1.5\), real 0.5; practice losses 6 vs 4.
Fiscal: \(s^*=0.02/1.02=0.0196\) with exact \(b'=1.0\) check; \(-0.0194\); drift factors
1.019608 and 0.980583; 10-year 121.4% and 82.2% (pyrunner output byte-matches, run via the
page's decoded textarea code); fixed point \(b^\dagger=0.51\) and 1.0 → 1.105 in 10 years under
\(s=0.01\); Euler tilts 1.045/1.007 and (practice) 0.9975; ΔC = 7; practice 1.76%.
Ramsey: \(\rho=1/24\approx0.0417\); \(\delta+\rho=0.0917\); \(k^{-2/3}=0.275\);
\(k^*=3.636^{1.5}=6.934\); \(y^*=1.907\); \(\delta k^*=0.347\); \(c^*=1.560\); \(s=0.182\);
\(k_{gold}=17.213\); \(y_{gold}=2.582\); \(c_{gold}=1.721\); \(s_{gold}=1/3\);
\(r_0=f'(3)-\delta=0.1603-0.05\approx0.110\); shooting pyrunner byte-matches (crash in period 12
for \(c_0=1.10\); the printed k,c rows at t=0,10,20,30,40 for 0.974 and 0.90 all from direct
execution); practice \(k^*=10.031\), \(y^*=2.157\), \(c^*=1.856\); \(\rho=0.0204\),
\(k^*=10.301\).
Inequality: pairwise-gap sums 400 (unordered)/800 (ordered), \(G=800/2000=0.40\); shares 50%/15%;
post-scheme sums 300/600, \(G=0.30\), top share 40%; \(MPC_{agg}=0.305\); ratio 2.95; growth
factors 0.9895 (−1.05%/period) and 1.0276 (+2.76%); per-period ratio 1.0385; 30-period 3.10;
practice Gini \(320/960=1/3\), top-25% 50%; 0.38 and 2.1.
All four pyrunner blocks on the page (2 pre-existing + 2 new) execute with output matching their
`expected-output` blocks character-for-character (entity-decoded, as js/pyrunner.js reads them).

## 4. New objective quiz questions — independent solves vs stored keys

| Question (new index) | Stored key | Independent solve (python3, from the stem as stored in the file) |
|---|---|---|
| q6 inflation bias, \(\lambda=0.5,k=3\) | 1.5 (tol 0.01) | fixed-point iteration of \(\pi=\lambda(\pi^e+k)/(1+\lambda)\) with \(\pi^e=\pi\) → 1.5 ✓ |
| q7 debt-stabilising surplus, \(b=0.8,r=5\%,g=2\%\) | 2.35 (tol 0.01) | solved from the law directly: \(s=(1.05/1.02)\times0.8-0.8=0.023529\) → 2.3529% ✓ |
| q8 modified golden rule, \(f=k^{1/2},\delta=\rho=0.05\) | 25 (tol 0.01) | bisection on \(\tfrac12 k^{-1/2}=0.10\) → 25.000 ✓ (explain's golden-rule contrast k=100 also checked) |
| q9 MC uniform transfer, 25%/75% MPC 0.8/0.05 | index 2 ("£23.75") | \(0.25\times80+0.75\times5=23.75\) → choice index 2 ✓ |

MC answer-index variety: existing MC answers are 1, 1; the new MC uses index 2. New MC
`patterns` length = `choices` length = 4. Quiz JSON parses; 9 questions total; existing 5
untouched. No new ids, slugs, anchors or data-topics introduced (checked against the file and
`docs/id-baseline.json` — nothing to collide).

## 5. Gates and checks run
Custom HTML tag-balance parse: 0 errors, empty stack at EOF. Quiz JSON parses. KaTeX: 46 `$$`
(balanced), 569 `\(` = 569 `\)`, no `\[ \]`; no raw `<`/`>` in any *new* math (the two raw-`>`
segments found are pre-existing — the formula-summary Ramsey row and original quiz q2 explain —
preserved per house rules; new content uses `\lt`/`\gt`). `tools/check.py` QC clean (one
pre-existing advisory on an unrelated econometrics lesson), `tools/check_duplicates.py` no
within-module duplicates, `tools/check_rosters.py` clean. `tools/build.py` NOT run (orchestrator
builds centrally); `data/generated.js`, `data/assessments.js` and all forbidden shared files
untouched. British English sweep clean (US spellings only inside verbatim Imperial quotes).
No group/oral activities added; all practice is individual.

## 6. Files changed
- `content/year-2/macroeconomics-2.html` — 465 → 687 lines: 4 new dedicated sections, 4 new quiz
  questions, 4 truth-maintenance edits (learning order, callout mappings, honest-gap clause,
  muted batch label). All pre-existing content, ids, answer indices and array lengths preserved.
- `docs/repair/phase3-G3-macro2.md` — this report.

## 7. Unresolved / honest labels
1. **No RBC or New Keynesian fluctuations model** — unchanged, deliberate: the handbook publishes
   no such bullet; the page's honest-gap paragraph still says so and maps the model half of LO2
   to Year 3 Advanced Macroeconomics Core lesson D (verified present on main by the G3 evaluation).
2. **Graphical treatment is table-and-simulation, not drawn figures** — matches house style
   (zero `<svg>` in the repo's 219 HTML files; sibling hubs render "diagrams" as prose/tables/
   pyrunner). The phase diagram is delivered as a four-region motion table plus a verified
   shooting simulation; the page says exactly that.
3. **Shooting drift** — the saddle trajectory peels off the knife-edge after t≈40 with 3-d.p.
   \(c_0\); flagged in the page text rather than hidden.
4. All four new sections are labelled "pending independent verification" (C-MACRO2), as required.
5. Coverage bookkeeping is proposed below, not applied (forbidden shared files).

## 8. PROPOSED CENTRAL UPDATES (for the orchestrator — no shared file touched by this job)

Coverage overrides (docs/coverage-overrides.json / regenerated data/coverage.js):
- `y2-macroeconomics-2/monetary-policy-rules-vs-discretion`: status `substantively_taught`
  (was `partially_taught`); prov `official_exact`; hubEvidence: "Dedicated hub section 'Monetary
  policy — stabilisation, rules versus discretion': quadratic-loss inflation-bias model derived
  (FOC, rational expectations, bias λk, shock-splitting λ/(1+λ)), worked λ=1,k=2 example with
  exact rule-vs-discretion expected-loss threshold σ²=8, Taylor-type rule connected to the
  formula-summary row with Taylor-principle plug-in, 3 practice items with verified solutions;
  complements PS Q5's linear-temptation variant"; note: "authored Aug 2026 repair batch
  (C-MACRO2); pending independent verification".
- `y2-macroeconomics-2/fiscal-policy-debt-redistribution`: status `substantively_taught`
  (was `uncovered`); prov `official_exact`; hubEvidence: "Dedicated hub section 'Fiscal policy —
  taxation, public debt and redistribution': flow GBC, exact ratio law b'=((1+r)/(1+g))b−s,
  stabilising surplus worked for r above g (1.96%) and below g (−1.94%), 10-year drift pyrunner
  (121.4%/82.2%), unstable-fixed-point knife-edge, Ricardian equivalence derived from the GBC on
  top of mini-lesson 2's experiment, after-tax Euler tilt 1.045→1.007, MPC-weighted
  redistribution mechanics, 3 practice items with verified solutions"; note as above.
- `y2-macroeconomics-2/euler-equations-ramsey-model`: status `substantively_taught`
  (was `partially_taught`); prov `official_exact`; hubEvidence: "Mini-lesson 2 + multi-period
  Euler path plus dedicated 'The Ramsey model' section: modified golden rule f'(k*)=δ+ρ derived
  and worked (k*=6.934, c*=1.560, implied saving 18.2% vs golden-rule 1/3), four-region
  phase-diagram table, verified shooting simulation from k0=3 (crash / saddle c0≈0.974 /
  over-accumulation), transversality tied to the multi-period terminal condition, PS Q6 CRRA
  Euler cross-referenced, 3 practice items with verified solutions"; note as above.
- `y2-macroeconomics-2/inequality-and-macro-policy`: status `substantively_taught`
  (was `uncovered`); prov `official_paraphrase`; hubEvidence: "Dedicated hub section 'Inequality
  and macroeconomic policy' (description-tier official, marked official-paraphrase): discrete
  Gini worked exactly (0.40→0.30 under a worked tax-transfer scheme), top/bottom shares,
  MPC-weighted transmission (aggregate MPC 0.305, targeting ratio 2.95, HANK as labelled
  enrichment), return-heterogeneity worked example extending PS Q6(d) (growth factors
  0.9895/1.0276, 30-period ratio 3.10), 3 practice items with verified solutions"; note as above.

Docs:
- `docs/FULL_CURRICULUM_FIDELITY_AUDIT.md`: append to the BUSI50008 entry that the four gaps it
  flagged (monetary partial, fiscal mention, Ramsey split-partial, inequality mention) were
  closed by dedicated hub sections in the August 2026 repair batch C-MACRO2, pending independent
  verification (this report).
- `docs/repair/phase3-G3.md` "Undone" items 1 and 3 (macro-2 second half; macro-2 coverage
  bookkeeping): mark as addressed by C-MACRO2, citing this report. Item's "graphical" clause:
  satisfied in house style (table + simulation; repo contains no SVG precedent).
- No change needed to `docs/assumptions.md` or `data/uncertainties.js`: the new sections
  introduce no unverifiable assumption beyond the labelled UK-Gini enrichment magnitudes, which
  are hedged in-page as rounded ONS-scale figures.

## 9. Arithmetic tally
All printed numbers in the four new sections and four new quiz items were computed by the author
in python3 before printing (sections 3–4 above); pyrunner outputs verified by executing the
exact decoded textarea code; expected-output blocks match character-for-character. Independent
re-verification is pending per the page's own labels.
