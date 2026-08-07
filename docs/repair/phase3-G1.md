# Phase 3 repair record — G1: Probability & Statistics (BUSI40002) and Macroeconomics 1 (BUSI40007)

**Job:** content repair against Imperial's PUBLISHED module items (not the platform's editorial
topic lists). **Date:** 7 August 2026.
**Inputs read end to end:** both hubs (`content/year-1/probability-and-statistics.html`,
`content/year-1/macroeconomics-1.html`), `docs/repair/research-y1.md` (§4 module entries, quoted
published bullets and LOs), `docs/repair/y1-rederivation.md` (both module sections),
the two `officialProvenance` blocks in `data/curriculum-research.json`, the macro problem set in
`data/parts/assessments-ps-year1-b.js` (read to avoid numeric duplication),
`data/parts/module-y1-probability-and-statistics{.js,.lessons.js,.qbank.js}`,
`data/parts/module-y1-macroeconomics-1.js`, the fc-statistical-inference lessons 04/05/06
(section inventories), the Econometrics 1 hub (model of honest strand labelling), the G7 report
(marking conventions), and the two salvaged draft lessons from the dead prior attempt
(`scratchpad/wave1-salvage/macro1-lessons/`).
**Constraints honoured:** `data/generated.js` and `data/assessments.js` untouched;
`tools/build.py` not run; every existing id, slug, URL, answer index and choices/patterns length
preserved (verified by diff: the only "deleted" lines are re-added append commas and one quiz
title string, id unchanged); all existing quiz questions unchanged, new ones appended only;
British English; provenance badges on everything new; every newly authored page/section marked
"authored in the August 2026 repair batch (G1); pending independent verification";
no group/oral activities; no fabricated Imperial specifics; 2025-26 facts cited as 2025-26.

---

## 1. Evidence tables — PUBLISHED items vs actual platform coverage (built before any repair)

Classification legend: **ST** substantively taught · **PT** partially taught · **XM** cross-module
taught · **MO** mention only · **CO** checklist only · **AB** absent.

### 1a. BUSI40002 Probability and Statistics — published Module Content = 5 bullets
("Topics covered include:" — the entire published list, S3 p.31), 4 published LOs

| Published item (verbatim) | Coverage before repair (judged on substance, hub + 6 lessons read) | Class | After repair |
|---|---|---|---|
| "Distributions" | Lessons 1–2: pmf/cdf discipline, Bernoulli/binomial/Poisson derived; densities, uniform/exponential in full, normal/standardisation/quantiles | **ST** | unchanged |
| "Inference" | Lessons 4–5: sampling distributions with proofs, Chebyshev→weak law, CLT with MGF sketch + simulation lab; bias/variance/MSE proved, MoM v MLE, four MLE derivations | **ST** | unchanged |
| "Confidence intervals" | In-module: hub Mini-lesson 2 only (z and t intervals, one worked fund example, 2 practice) + PS Q4. Full treatment exists at `content/foundation-companion/statistical-inference/lesson-04-confidence-intervals.html` (verified content: pivot derivation, t from first principles, proportions, sample-size planning, coverage simulation) — but **unlinked from this hub** | **PT** in-module / **XM** unlabelled | **XM made explicit and prominent** — new hub mapping section (see §2a) + 2 appended hub-quiz questions (t-interval upper limit; sample-size planning) |
| "Hypothesis testing" | In-module: same Mini-lesson 2; slope test in lesson 6; **no Type I/II framework, power or two-sample tests in-module**. Full treatment exists at `.../lesson-05-hypothesis-testing-power.html` (rejection-region construction, Type I/II, power function derived, sample-size design, test/CI duality proved, Neyman–Pearson) + lesson-06 (p-values) — unlinked from this hub | **PT** in-module / **XM** unlabelled | **XM made explicit and prominent** — same mapping section + 1 appended hub-quiz question (Type I error identification) |
| "Correlation and linear regression analysis" | Lesson 3 (covariance/correlation bound proved) + lesson 6 (normal equations, ANOVA/R², assumptions, slope inference, confounding case) | **ST** | unchanged |

**Decision:** no new content authored for this module. The re-derivation's verdict stands: the gap
is navigational, and the published bullets ARE genuinely taught on the platform — in the
foundation companion. Smallest sufficient form chosen: an explicit, prominent cross-module mapping
(link + why-it-satisfies paragraph per bullet, LO3 quoted verbatim) + module-level practice where
the hub quiz was thin on exactly these two bullets (2 of 5 questions touched them; now 5 of 8).

### 1b. BUSI40007 Macroeconomics 1 — published Module Content = 6 grouped bullets (S3 p.37), 5 published LOs

Grouped bullets hide zero-content components (re-derivation caution heeded): every component is
named below.

| Published item (verbatim, components split) | Coverage before repair | Class | After repair |
|---|---|---|---|
| B1 "What is macroeconomics? Aggregate macroeconomic variables: output, consumption, inflation and unemployment" | Y=C+I+G+X−M in definitions box; quiz/bank items; unemployment arithmetic PS Q1(c) only; **no CPI/deflator teaching on hub** | **PT** | **ST** — new lesson 1 (adopted from salvage after full re-verification): output measured three ways, both inflation measures computed and reconciled on the same data, unemployment/participation with denominators; consumption via hub ML2 + new consumption-and-saving hub section |
| B2 "National Accounts, Economic Measurement and Data" | Expenditure approach only on hub; deflator/real GDP in PS Q1(b) only; **income and output approaches absent everywhere** | **PT** (components AB) | **ST** — lesson 1: value-added/expenditure/income worked to agreement on a three-firm economy, deflator v CPI, saving–investment identity derived and numerically verified, measurement limitations section, live-data (FRED/ONS) practice |
| B3 "Economic Growth – the Solow Model **and beyond**" | Hub ML1 dedicated (steady state, golden rule, checks); cross-country case study derives income-ratio formula, honest TFP conclusion; PS Q2 | **ST** (the "and beyond" only partially served) | unchanged content; coverage map now states plainly that "and beyond" is served only by the TFP-residual argument — no endogenous-growth model taught (honest label, not filler) |
| B4 "Goods and Financial Markets, Consumption, Savings, The updated IS-LM Model, Labor Markets, Unemployment, The AS-AD Model" | Goods market + IS-MP: hub ML2 dedicated. Consumption: input to IS only. Savings: PS Q3 identity only. **Financial markets: absent from hub. Labour markets: mention-only (u_n as a Phillips parameter). AS-AD: literally checkbox-only — one occurrence, zero teaching** | **PT** (three components AB/MO) | **ST across components** — labour markets/unemployment/AS-AD: new lesson 2 (adopted from salvage after full re-verification: WS/PS→natural rate with comparative statics, Okun, AS-AD solved for demand and supply shocks to the medium run); financial markets: new lesson 3 (authored); consumption/savings: new substantive hub section with the paradox-of-thrift worked exactly + practice; IS-MP unchanged |
| B5 "The Phillips Curve, Inflation, Nominal Money Growth, Interest Rates" | Phillips curve: hub ML3 dedicated. **Money growth/interest rates: Fisher row in definitions box; quantity-theory growth only inside PS Q5(c); no money market or transmission anywhere** | **PT** (money/rates ≈ MO) | **ST** — new lesson 3: money market behind the MP line (worked), bond-price/rate inverse relation computed, quantity theory in growth form (exact v approximate), Fisher (exact v approximate), liquidity-v-Fisher-effect horizon distinction |
| B6 "Expectations and Risk -- Links between Macroeconomics and Financial Markets Monetary and Fiscal Policy" | Expectations (adaptive v anchored): ML3 genuine. **Risk: PS Q6(a) only. Financial-markets links: absent.** Policy: worked numerically in ML2/ML3 | **PT** (risk/links ≈ AB) | **ST** — lesson 3: term structure via expectations hypothesis (curve→forecast extraction, inverted-curve case), risk premium v promised yield on a defaultable bond (expected-value computation per published LO2's "use probability"), crisis wedge between policy and borrowing rates; policy remains in ML2/ML3, now cross-referenced |
| LO3 component "in open and closed economies" | "exchange rate" = 0 hits (audit, re-confirmed) | **AB** | **explicitly unresolved** — transparent label on the hub coverage map: open-economy dimension limited to net exports in the accounts; no exchange-rate or open-economy IS-LM taught; deferred to Year 2 with the scope decision recorded |

---

## 2. Repairs made, and the form chosen for each

Repair-form ladder honoured (section < worked example < dedicated lesson < cross-map < honest label).

### 2a. BUSI40002 — two repairs, both minimal forms
1. **Cross-module mapping section** (`content/year-1/probability-and-statistics.html`, inserted
   directly after the lesson roster — prominent, before the module overview): quotes the five
   published bullets and LO3 verbatim; states honestly that CI and hypothesis testing get a
   working (not lesson-depth) in-module treatment; maps each bullet to its fc-statistical-inference
   lesson with a why-it-satisfies paragraph grounded in those lessons' actual section inventories
   (read this pass); gives the prerequisite-ordered route through them. Classification label:
   cross-module; marked authored-in-G1/pending verification.
2. **Three appended hub-quiz questions** (existing five untouched): t-based CI upper limit
   (13.24), Type I error MC (answer index 3), sample-size planning (139). Rationale: the quiz
   previously touched the two weak published bullets in only 2 of 5 questions and never priced
   the t-correction, the error taxonomy or design-for-width.

### 2b. BUSI40007 — two lessons adopted from salvage, one authored, one hub section, one cross-referenced map, three quiz questions
1. **Salvage disposition.** Both drafts were reviewed critically and re-verified from scratch
   (see §3): lesson 1 — 39/39 arithmetic checks pass; lesson 2 — 27/27 checks pass (sympy on the
   simultaneous AS-AD solutions). Structure, provenance quoting, badge conventions and link
   targets all conform to platform conventions (checked against
   `probability-and-statistics/lesson-04` and the G7-authored pages). **Adopted with one
   addition each:** the visible "authored in the August 2026 repair batch (G1); pending
   independent verification" sentence in the Provenance box (drafts carried it only as an HTML
   comment). Nothing else was changed; nothing was discarded — verification found no defects.
   Both now live at `content/year-1/macroeconomics-1/`.
2. **New lesson 3 authored** (`lesson-03-money-interest-rates-financial-markets.html`), because
   the money-growth/interest-rate components of B5 and the risk/financial-links components of B6
   were taught nowhere (a definitions-box row and one PS question are not teaching), and the
   salvaged lesson 2 already cross-referenced it as the planned home of the financial-markets
   half of B4. Contents: money market worked example (target-rate defence via bond purchases),
   bond-price/rate inversion computed, quantity theory + Fisher exact-v-approximate (two worked
   examples), expectations-hypothesis term structure with pyrunner and inverted-curve reading,
   risk premium v promised yield worked (probability-weighted payoffs), interpretation +
   limitations (velocity instability, term premia, ZLB), 3 practice questions
   (routine/transfer/interpretation) with full solutions, 4-question confidence check.
   Chosen as a dedicated lesson (not a hub section) because it carries components of THREE
   published bullets plus published LO4 verbatim — a section could not hold two formal treatments,
   four worked examples and its own practice without bloating the hub.
3. **Consumption-and-saving hub section** (smallest sufficient form for B4's "Consumption,
   Savings" components): saving function derived from the consumption function, APC observation,
   paradox-of-thrift worked exactly (S = 90 before and after the thrift shift; ΔY = −40 = −10×4),
   domain-of-validity interpretation, 1 practice question with verified solution. A dedicated
   lesson would have been filler: the consumption function itself is already taught in ML2.
4. **Lesson roster** added to the hub (Econometrics-1-style honest labelling: each row states
   which published components it serves and carries the pending-verification note) with
   `data-lesson-state` spans for l01–l03.
5. **Coverage map section** added to the hub: all six published bullets quoted verbatim,
   component-by-component where-taught statements, and two honest labels — the "and beyond"
   residual and the open-economy gap (see §4).
6. **Three appended hub-quiz questions** (existing five untouched): WS/PS natural rate (4),
   stagflation diagnosis MC (answer index 3), quantity-theory + Fisher chain (5.5).
7. **Registration:** new `data/parts/module-y1-macroeconomics-1.lessons.js` appending l01–l03 to
   the module's lessons array (executed under JavaScriptCore: registers 3 lessons; overview entry
   untouched). Picked up by the next `tools/build.py` run — not run by this job, per constraints.

**Module practice:** the existing 30-mark problem set (`assessments-ps-year1-b.js`,
`ps-y1-macroeconomics-1`) already assesses measurement, Solow, consumption/saving, IS-LM,
Phillips/money and risk/policy with a full mark scheme; each new lesson adds its own
routine/transfer/interpretation practice + 4-question quiz on the newly taught components, and the
hub quiz grew from 5 to 8. No new problem set needed (and none added — no filler).

---

## 3. Numbers verified (every one recomputed blind, python3; sympy for simultaneous systems)

### Salvaged lesson 1 (39/39 pass)
Three-firm economy: VA 100+150+350=600 = expenditure 600 = income 350+250=600; turnover
over-count 950 (+58.3%). Real/nominal: 500→575.3 nominal (+15.06%), real 538 (+7.6%), deflator
106.93, CPI 107.0, exact reconciliation 1.076×1.06933=1.15060 ✓, bread 10% v cheese 5% explains
CPI>deflator. Labour: LF 31.0m, u 4.0%, part 77.5%; exit case 2.7%/76.5%. S–I identity:
1800 economy, S=306, S+(T−G)=270=I+(X−M) ✓. Practice: 210 three ways; 1113/1.06=1050, 5.0%,
cross-term 0.3pt; 4.76%/78.75% → 3.91%/76.75%. Quiz: 250; deflator 115 (distractor 87); 240−30=210.

### Salvaged lesson 2 (27/27 pass)
Natural rate: (1.06−0.96)/2=5%; benefits 7%; markup 6%; m=1/0.96−1=4.17%. Okun ±0.8.
AS-AD demand shock: (500,1.5)→(530,1.65)→(500,1.8); AD check 860−330=530 ✓ (sympy).
Supply shock: (490,1.55)→(480,1.6). Practice: 6%→4%; favourable case (510,1.45)→(520,1.4);
Okun 1.6pt over two years. Quiz: 4%; medium-run P=1.

### Authored lesson 3 (33/33 design checks pass, run before writing)
Money market: M=2000×0.2=400; income 2200 with M fixed → i=5.91%; defence M=440. Bond prices:
96.1538→94.3396 = −1.89%; yield at 96 = 4.1667%. Quantity/Fisher: 6−2.5=3.5% approx v
1.06/1.025→3.41% exact; i=5.0% approx v 1.015×1.035→5.05% exact. [CORRECTED in Phase 6
verification, 8 Aug 2026: applying the exact Fisher form to the APPROXIMATE inflation was
internally inconsistent with Practice 2's exact-π convention; the page now prints
1.015×1.03415→4.97%, the fully exact chain.] Term structure:
√(1.03×1.05)−1=3.995% v average 4%; implied forward 1.045²/1.03→6.02%. Risk: E[payoff]
0.9×110+0.1×55=104.50; risk-neutral 100.48; expected return 104.5/95−1=10.00%; premium 6pt;
promised 15.79%. Practice: 2y bond 90.70→89.00 (−1.88%) v 1y −0.94%; 8/3/2 case π 5% approx v
4.85% exact, i 7% v 6.95%; disinflation 1%/3%; inverted curve 1.044²/1.05→3.80%. Quiz: 4.17;
(5−2)+1=4; 108/96−1=12.5% promised.

### Hub additions
Macro consumption/saving: Y=120/0.25=480, Y_D=440, C=350, S=90, 90+(40−50)=80=I ✓; thrift
Y=110/0.25=440, S=90 unchanged, ΔY=−40=−10×4. Practice: Y=170/0.2=850, S=110, 110−10=100=I ✓;
thrift Y=800, S=110, ΔY=−50. Macro quiz: 0.10/2.5=4%; 6−2+1.5=5.5%. PS quiz: SE 0.6, half-width
2.064×0.6=1.2384, upper 13.2384→13.24 (t crit confirmed scipy 2.0639; z-distractor 13.176 is
outside the 0.01 tolerance by design); n=(1.96×12/2)²=138.2976→139.

### Structural validation
All five quiz JSON blocks parse; every MC patterns array matches choices length with null at the
answer index; MC answer indices varied — macro hub [1,0,3], PS hub [1,2,3], l01 [1,3], l02 [2,0],
l03 [3,1]. `module-y1-macroeconomics-1.lessons.js` executed under jsc: 3 lessons registered.
Tag balance checked on all five touched/created HTML files. All new internal link targets
verified to exist. Diff confirms hub edits are pure additions (3 re-added lines are append-comma
mechanics + one quiz title string; the quiz id and all answer indices unchanged).

---

## 4. Explicitly unresolved (transparent labels, not silence)

1. **BUSI40007 open-economy dimension of published LO3** ("in the short and long run; as well as
   in open and closed economies"): still not taught beyond net exports in the accounts and
   problem-set arithmetic. Labelled plainly in the hub coverage map ("Known remaining gap, stated
   plainly"), with the scope rationale (no evidence on delivered depth; Year 2 macro takes it up).
   Authoring an exchange-rate/open-economy-IS-LM lesson on no published detail beyond four words
   of an LO risked fabricating module content; the honest label was the smallest sufficient form.
2. **BUSI40007 "Solow Model and beyond"**: the "and beyond" remains served only by the
   cross-country TFP-residual argument; the coverage map says so explicitly rather than claiming
   endogenous growth is taught.
3. Both salvaged lessons and everything newly authored carry the **pending independent
   verification** label — this job's own verification is recorded above but is not independent.

## 5. Files changed

| File | Change |
|---|---|
| `content/year-1/macroeconomics-1/lesson-01-national-accounts-measurement.html` | NEW — adopted from salvage after full re-verification; visible G1 pending-verification sentence added |
| `content/year-1/macroeconomics-1/lesson-02-labour-markets-as-ad.html` | NEW — adopted from salvage after full re-verification; visible G1 pending-verification sentence added |
| `content/year-1/macroeconomics-1/lesson-03-money-interest-rates-financial-markets.html` | NEW — authored this batch |
| `content/year-1/macroeconomics-1.html` | hub: lesson roster with `data-lesson-state` spans; coverage map of the six published items with honest gap labels; consumption-and-saving section with worked example + practice; 3 quiz questions appended; quiz title updated (id unchanged) |
| `data/parts/module-y1-macroeconomics-1.lessons.js` | NEW — registers l01–l03 |
| `content/year-1/probability-and-statistics.html` | hub: prominent cross-module mapping section for the CI and hypothesis-testing bullets (fc-statistical-inference lessons 04/05/06); 3 quiz questions appended |
| `docs/repair/phase3-G1.md` | this record |
