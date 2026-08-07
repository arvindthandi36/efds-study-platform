# Independent review — Microeconomics 1 (BUSI40006) draft lessons 01–05

**Reviewer pass:** 7 August 2026.
**Drafts reviewed** (materialised under the WIP drafts tree, `content/year-1/microeconomics-1/`):

| # | File | Verdict |
|---|------|---------|
| 1 | `lesson-01-lagrange-corner-solutions-elasticity.html` | **integrate-with-fixes** |
| 2 | `lesson-02-labour-supply-and-taxes.html` | **integrate-with-fixes** |
| 3 | `lesson-03-firm-costs-and-competitive-supply.html` | **integrate-with-fixes** |
| 4 | `lesson-04-competitive-equilibrium-and-policy.html` | **integrate-with-fixes** |
| 5 | `lesson-05-market-failure.html` | **integrate-with-fixes** |

Every fix below is small and mechanical. **One numeric error was found in ~200 verified
computations** (lesson 2, a comparative aside, not a worked answer). All 25 quiz keys are
correct. All five embedded Python blocks reproduce their printed expected output exactly.

---

## 1. How the review was run

1. **Completeness** — checked close tags, provenance badge, objectives, worked examples
   (4–5 per lesson, all quantitative), practice with full solutions (5 per lesson), quiz
   (5 questions per lesson), template conformity against the integrated
   `mathematical-foundations/lesson-01` page (head, body attributes, script list — identical).
2. **Economics verification** — mechanisms, assumption boxes, diagram descriptions and policy
   reasoning read line by line (details in §4).
3. **Recomputation** — every number in every worked example, solution and quiz explanation
   recomputed with python3/sympy: optima, multipliers, envelope checks, Slutsky splits,
   labour-supply solutions, reservation wages, EMTR compositions, cost curves, efficient
   scales, entry counts, all surplus/DWL areas, incidence splits, Pigouvian accounts, Coase
   ranges, Samuelson/Nash public-good levels, lemons thresholds.
4. **Embedded code** — each lesson's pyrunner block extracted and executed verbatim;
   stdout diffed against the in-page `expected-output` pre. **All five match byte-for-byte.**
   (Note: `tools/run_code_examples.py` matches `<pre><code>` blocks only, so pyrunner
   `<textarea>` blocks are outside the automated runner — a pre-existing gap, not introduced
   here; these five were verified manually.)
5. **Quizzes solved blind** before reading keys: **25/25 agreement** (5/5 per lesson).
6. **Duplication** checked against the module hub (`content/year-1/microeconomics-1.html`),
   the foundation-companion optimisation hub, and the rest of the content tree.

---

## 2. Findings that require fixes

### F1 — one wrong number (lesson 2, worked example 3(b)) — the only numeric error found
The aside "Compare with worked example 1, where the same decomposition would give **+1.6 and
−1.6** and a net zero" is wrong under either reading. Recomputed:
- WE1's own wage change (15→24, u=c^{2/3}ℓ^{1/3}): substitution **+4/3 ≈ +1.33**, income **−4/3**.
- WE3-style doubling (10→20) applied to WE1's preferences: **+16/9 ≈ +1.78** / **−16/9**.

**Fix:** replace "+1.6 and −1.6" with "+1.33 and −1.33" (and, ideally, anchor it: "for
worked example 1's own wage rise from 15 to 24"). The "net zero" clause is correct.

### F2 — dangling links to lesson 6 (10 occurrences) and "Lesson N of 6" badges
`lesson-06-oligopoly-price-discrimination-rules.html` exists neither in the drafts nor on
main. Links: L1 ×1 (assumptions), L3 ×4 (connect, limitations ×2, related), L4 ×2 (connect,
related), L5 ×3 (formal treatment, related, **Next action**). L5's "Next lesson" button would
404. All five badges read "Lesson N of 6".

**Fix (either):** (a) hold integration until lesson 6 is drafted in the same batch, or
(b) integrate now with the lesson-06 anchors de-linked to plain text ("a later lesson on
oligopoly and price discrimination"), badges re-set to "Lesson N of 5", and L5's Next action
pointed at the module hub. Do not ship dangling links.

### F3 — broken links to Macroeconomics 1 lesson 3 (lesson 2, 3 occurrences)
`../macroeconomics-1/lesson-03-labour-markets-and-unemployment.html` — the directory
`content/year-1/macroeconomics-1/` is empty on main and no macro lessons are in the drafts.
Occurrences: connect box, limitations bullet, related-lessons list.

**Fix:** point all three at the module hub `../macroeconomics-1.html` ("Macroeconomics 1,
labour-market block") until macro lessons exist.

### F4 — wrong relative paths (lessons 4 and 5, 4 occurrences)
From `content/year-1/microeconomics-1/`, companion and other-year content needs `../../`:
- L4 prerequisites: `../foundation-companion/integration.html` → `../../foundation-companion/integration.html`
- L4 connect box: `../year-2/microeconomics-2.html` → `../../year-2/microeconomics-2.html`
- L5 connect box and related list (×2): `../year-2/microeconomics-2.html` → `../../year-2/microeconomics-2.html`

(All other cross-links verified against the tree and resolve: hub, plan, mathematical-
foundations, accounting, probability-and-statistics, big-issues, operations-research,
industrial-organisation, behavioural-and-experimental-insights, macroeconomics-1 hub,
foundation-companion optimisation/multivariable/differentiation.)

### F5 — provenance wording (lessons 1, 4, 5)
"Imperial College London EFDS **programme specification** as recorded in
`data/curriculum-research.json`" — module-level topic lists and learning outcomes come from
the **2025-26 Year 1 Programme Handbook** (the spec publishes no module descriptions;
`docs/repair/research-y1.md` §1). **Fix:** "…EFDS programme record (2025-26 Year 1 Programme
Handbook) as recorded in `data/curriculum-research.json`". Lessons 2 and 3 avoid the claim
and need no change.

### F6 — minor diagram/wording nits
- **L1**, "Reading the diagram": endpoint pairs are flipped — "runs from (0, 120) to (40, 0)"
  is (P,Q) while "midpoint (60, 20)" is (Q,P). Fix to (Q,P) throughout: "from (120, 0) to
  (0, 40)".
- **L5**, WE1 "Diagram in words": axis "Quantity 0–40" but demand is drawn to (80, 0).
  Fix: "Quantity 0–80 horizontally".
- **L5**, Solution 4(c): the good-car owner's fallback is misstated as selling "against
  £5,000 without"; in the no-warranty pool a good owner keeps the car (worth £9,000 to
  them). The inequality and the conclusion are unchanged (10,700 > 9,000). Fix the clause to
  "against keeping the car, worth £9,000".

### F7 — integration prerequisite (not a lesson defect)
`data/generated.js` holds a Stage-A lesson registry per module
(`EFDS.moduleData["y1-microeconomics-1"].lessons.push({...})` entries, as done for
Mathematical Foundations). No such entries exist yet for `y1-microeconomics-1-l01…l05`;
without them the readiness widgets (`data-readiness-lesson`), completion buttons and hub
linkage have nothing to bind to. The integrator must add the registry additions alongside
the HTML.

---

## 3. Verification detail (what was recomputed and confirmed)

**Lesson 1.** WE1: x\*=20, y\*=24, u_x=0.446240, λ\*=0.111560 (both routes), u\*=22.312012,
numeric dv/dm=0.1115601, λ/u\*=0.005000 — all confirmed. WE2 corner: MRS 1.5 vs ratio 2,
corner (0, 60), u=120 vs 90; switching price 1.5 ✓. WE3 quasi-linear: x\*=25 at both m=80 and
m=100; corner check m<50 ✓. WE4 Slutsky (4→2): m′=160, split +12/+8 of +20 ✓. Elasticity
table for Q=120−3P and revenue midpoint (20, 60, 1200) ✓; arc income elasticity 2.3333 and
cross 1.3333 ✓. All five practice solutions confirmed (P1 λ=1/9 exactly ≈0.111111, exact-not-
approximate Δu=2/3; P2 corner 13.75 cups, switch at p_C=2.00; P3 x=36/p²with ε=−2 constant,
threshold m=12; P4 elasticities −0.25/−1/−4, rev-max P=25 rev 2500; P5 split −10/−10 of −20).
Quiz keys 0.167185 / choice 2 / −2 / choice 0 / 12 — all confirmed blind.

**Lesson 2.** WE1: h=32/3 at both wages ✓ (exact CD offset). WE2: h 10.67→9.33 with M=60 ✓.
WE3 Stone–Geary: h=8+20/w, decomposition +1.5/−2.5 via compensated F=220 ✓ (aside error F1
above). WE4: w_R=(104−40)/16=4.00; 100% withdrawal logic; stacking 1−0.37×0.72=0.7336 ✓.
WE5: full table (t=0…0.6) reproduced by the code run; DWL=τ²/4 checks at every row; Laffer
peak t=0.5; revenue +19% vs DWL +178% ✓. Practice: P1 h=12 at both wages, elasticity-zero
claim h=(1−α)T ✓; P2 h=11 (pure income effect, one hour per £80) ✓; P3 h=8+15/w ✓; P4 net
wage 10.08, effective 4.536, EMTR 67.6% (multiplicative), taper-to-40% counterfactual 6.048 ✓;
P5 DWL=36 by both routes ✓. Common-mistakes 0.37×0.80=0.296→70.4% ✓. Quiz keys 12 / choice 3 /
7 / choice 1 / 36 — confirmed blind.

**Lesson 3.** WE1: MC=2+q, min AVC=2, efficient scale 16, break-even 18; P=12/18/26 table
(loss −78 with AVC(10)=7<12; PS three ways = 288 at P=26 incl. the integral) ✓. WE2: K/L=4/9,
(L,K)=(90,40), C(q)=12q=2√(wr)q, equal input shares £360, CRS→horizontal LR supply ✓.
WE3: LR (18, 1280, 80 firms); SR after shift P=64/3=21.3333, q=19.3333, π=58.8889; new LR 105
firms ✓. Solutions: S1 break-even 24, π(30)=138, PS=338 ✓; S2 AVC min at q=5, shut-down 7,
MC(5)=7 ✓; S3 C(q)=12.480503q by direct solve and by the closed form ✓; S4 P=2√50=14.1421,
n≈129.7, SR P=10.6066, loss −21.875, produce since AVC<P ✓; S5 PS=100, π=40, at P=10 PS=9
loss −51 ✓. Quiz keys 7 / choice 2 / 24 / choice 0 / 100 — confirmed blind.

**Lesson 4.** WE1: (30, 120), CS 1800/PS 1200; £5 tax either side → (33, 28, 108); accounts
1458+972+540=2970, DWL 30; buyer/seller loss anatomy 324+18 / 216+12; elasticity split
0.6 ✓. WE2 ceiling £20: trade 60, shortage 100; efficient rationing CS 1950/DWL 750; lottery
mean valuation £40 → CS 1200/DWL 1500 ✓. WE3 subsidy: (27, 32, 132), cost 660, DWL 30, wedge
32 vs 27 at the margin ✓. WE4: Q(t)=120−2.4t, t\*=25, R=1500, DWL=1.2t², marginal figures at
t=5 and t=20 ✓. Solutions: S1 (40, 60)→(44, 34, 48), DWL 60, share 0.4 ✓; S2 floor: PS 800 via
∫, DWL 150 ✓; S3 shares 0.75/0.324, distortion ratio ≈2.7 ✓; S4 quota: (37.5, 25), rent 1125,
DWL 187.5, equivalent tax 12.5 ✓; S5 tariff: DWL 50, full pass-through as ε_s→∞ ✓. Quiz keys
120 / choice 0 / 0.75 / choice 2 / 660 — confirmed blind.

**Lesson 5.** WE1: Q_m=30, Q\*=24, DWL=18 by integral and triangle; four-line welfare account
270 vs 288, distributional reading (−81/−81/+36/+144) ✓. WE2 Coase: X 10→6, gain 80, ranges
[48,128] and [72,252], distribution gap up to 180 ✓. WE3: G\*=8, G_N=2 (with the correct
no-profitable-deviation argument), DWL=144, £32 charge vs £96 benefit ✓. WE4 lemons:
pool 7000 < 8000 unravels; threshold θ≥2/3; 7600/8500 checks ✓. Solutions: S1 (40, 35),
DWL 12.5, accounts 600 vs 612.5 ✓; S2 (15, 20), DWL 50, accounts 750 vs 800, subsidy price
60 ✓; S3 G\*=15, G_N=0, DWL 337.5, charge 225 < benefit 337.5 ✓; S4 θ≥2/3, 9,500 at 0.75, and
the warranty example honestly computes that separation *fails* at these numbers (8,500 >
5,000) — the failure is the pedagogical point and the ≥£6,000 condition is right ✓; S5 X 20→8,
gain 720, ranges [288, 1008] / [192, 512], per-fishery share ≈0.20 ✓. Quiz keys 18 / choice 1 /
choice 1 / 0.667 / choice 2 — confirmed blind.

---

## 4. Does economics carry the weight? — **Yes, in all five.**

This was the instruction of record, with lesson 1's title flagged for particular scrutiny.

- **Lesson 1** is the closest call by title, not by content. The Lagrangian mechanics occupy
  perhaps a quarter of the page and are consistently given economic meaning: λ as the
  marginal utility of income *with* the non-invariance warning ("λ is not a welfare
  comparison"), corners as a statement about preferences rather than algebra, quasi-linearity
  justified as *the* welfare workhorse, the Slutsky split tied to Giffen conditions and the
  Jensen–Miller evidence, elasticity tied to revenue, the Lerner rule and tax incidence. The
  limitations section (Engel's law against Cobb–Douglas; preferences taken as given) is
  genuine economics. Optional polish: lead the h1 with the economics ("The consumer's
  problem: …") — the filename need not change.
- **Lesson 2** is economics-first throughout: intensive/extensive margins, reservation wages,
  the poverty trap, taper design trade-offs, and an honest summary of empirical elasticities
  ("a parameter the data have repeatedly declined to supply"). The functional-form warning
  (CD imposes the answer) is exactly the model-critique outcome the module publishes.
- **Lesson 3** derives the supply curve as an economic object (beliefs, entry, zero-profit
  meaning, fixed-vs-sunk, Coase's question flagged as outside the model).
- **Lesson 4** is the strongest: the rationing-rule analysis, the legal-vs-economic incidence
  point, the quota/tax distribution comparison and the Ramsey fairness tension are
  institutions-and-policy reasoning with the arithmetic in service of it.
- **Lesson 5** pairs every market-failure result with its policy instrument *and* the
  government-failure counter-case (capture, preference revelation, Ostrom, Weitzman flagged
  as beyond scope) — the comparative-institutions framing the module's fifth outcome asks for.

Diagram descriptions were checked point by point (budget lines, indifference-curve tangency
and corner logic, MC/AC/AVC crossings, tax-wedge rectangles and DWL triangles with vertices,
MSC/MSB gaps): all accurate except the two coordinate nits in F6.

## 5. Duplication

- **Lesson 1 vs `foundation-companion/optimisation` and hub mini-lesson 1:** partial overlap
  on Lagrangian mechanics, tangency and the Cobb–Douglas share shortcut — but the lesson
  cites both, assumes rather than re-teaches them, and everything past the formal box
  (corners, quasi-linear, Slutsky, the elasticity family) exists nowhere else on the
  platform. Not duplication; acceptable bridging.
- **Lesson 4 vs the hub's applied case study:** the hub works a £5 tax on Q_d=100−2P,
  Q_s=3P−25; lesson 4 uses a different market and generalises (elasticity incidence,
  ceilings/floors with rationing, quota rents, revenue-maximising tax). Complementary, and
  the lesson cites the hub example as its simplest version.
- **Lessons 2, 3, 5:** no platform counterpart (hub has no Slutsky, labour supply, cost
  curves, surplus policy instruments or market-failure treatment).

## 6. Official-topic verification (against the corrected baseline)

All slugs cited in the provenance boxes exist in `data/curriculum-research.json` for
BUSI40006, whose `officialProvenance` correctly classifies the 11-slug list as editorial
expansion of an expressly non-exhaustive published list. Coverage across the five lessons:
`constrained-optimisation` (L1), `labour-supply-decisions` (L2), `the-firm-and-its-customers`
(L1, L3), `competitive-markets` (L3, L4), `market-success-and-failure` (L4, L5),
`government-intervention` (L2, L4, L5), `evaluating-policy-effects` (L1, L2, L4, L5),
`model-critique` (L5). Uncovered by lessons 1–5: `strategic-interaction`,
`rules-of-the-game`, `pricing-and-market-power` — precisely the planned lesson-6 territory
(hub mini-lessons 2–3 cover them at hub depth meanwhile). Every lesson's box carries the
required "no Imperial lecture/week/paper is claimed" disclaimer.

**Noticed in passing (pre-existing, not a draft defect):** the record's
`officialProvenance.handbookLocation` for BUSI40006 says "S3 p.35";
`docs/repair/research-y1.md` places Microeconomics 1 at S3 **p.36** (p.35 is Accounting).
Worth a one-character correction in `data/curriculum-research.json`.
