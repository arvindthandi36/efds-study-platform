# Evaluation report — scope micro2 (BUSI50001 Microeconomics 2 hub draft)

**Draft:** `content/year-2/microeconomics-2.html` (recovery snapshot, +384 lines vs main; main 358 → draft 734 lines)
**Evaluator stance:** adversarial; READ-ONLY on repo. All computation done in scratch space.
**Verdict: LAND_WITH_FIXES** (three wording-level fixes; zero numeric errors found in 201 recomputed values).

---

## 0. Context and the critical warning

A previous attempt at this job was REVERTED because its hub edit claimed all ten published
bullets were served while at least two promised sections (moral hazard/principal-agent;
competition policy) did not exist. This draft is a later attempt. **Every coverage claim in
this draft was checked against sections that actually exist in the draft file itself. All
claimed sections exist**, including the two that were missing in the reverted attempt:

| Coverage-callout claim (draft lines 88-91) | Section in draft | Exists? |
|---|---|---|
| Recap of Micro 1 → "the recap section directly below" | h2 "Micro 1 recap — the toolkit this module assumes" (line ~93) | YES |
| Monopoly + Pricing → monopoly-pricing section (Lerner, 3rd-degree, two-part tariff) | h2 "Monopoly pricing — the Lerner rule and price discrimination"; contains all three named elements | YES |
| Demand Estimation (Uber) → ride-hailing case study near end | h2 "Applied case study — estimating ride-hailing demand" (pre-existing, near end) | YES |
| Oligopoly (Cournot + Bertrand + Sequential Games) → mini-lesson 1 (Cournot with Bertrand benchmark) + Stackelberg section | Mini-lesson 1 has an explicit "Bertrand benchmark" list item (main line 106) + quiz MC + 2 formula rows; new h2 "Sequential-move games — Stackelberg and the value of commitment" | YES |
| Repeated Games + Collusion → repeated-games section | h2 "Repeated games and collusion — when patience sustains cartels" | YES |
| **Competition Policy and practical cases → competition-policy section** | h2 "Competition policy — cartels, mergers and practical cases" | **YES** |
| Asymmetric Information + Adverse Selection, Signaling, Screening → mini-lesson 3 + signalling-and-screening section | Mini-lesson 3 (pre-existing) + new h2 "Signalling and screening — escaping the lemons trap" | YES |
| **Principal Agent → moral-hazard and principal-agent section** | h2 "Moral hazard and the principal–agent problem" | **YES** |
| Auctions → auctions section | h2 "Auctions — price discovery by design" | YES |
| GE + welfare; public goods (description tier, "marked official-paraphrase") | h2 "General equilibrium and welfare…" and h2 "Public goods, Coase and quantity instruments", each with a provenance line beginning "official-paraphrase" | YES |

The learning-order paragraph's claim "Every other topic on the checklist is taught by a
worked section on this page, in the order listed" was verified against the 11-slug checklist
and the H2 sequence: recap(1) → monopoly(2) → [demand-estimation(3) explicitly excepted,
taught by the end-of-page case study] → mini-lesson 1 + Stackelberg(4) → repeated games(5) →
competition policy(6) → GE(7) → mini-lesson 2 + public goods(8) → mini-lesson 3 +
signalling(9) → moral hazard(10) → auctions(11). Order holds. TRUE.

## 1. Completeness

- Snapshot diff vs live main reproduced byte-for-byte by `git diff --no-index` (no drift).
- File ends properly: final sections complete, closing `</main></body></html>` present.
- **HTML tag balance:** custom `html.parser` checker — 0 unclosed tags, 0 stray closes, 0 implicit-close errors.
- **Quiz JSON:** the single `<script type="application/json">` block parses; 11 questions (5 pre-existing unchanged apart from a trailing-comma continuation, 6 new).
- **No phantom content claims:** every "see section X" reference resolves to a section in the same file (verified table above). Cross-references into pre-existing content verified: "mini-lesson 2's market (P=100−Q, MPC=20+Q, d=20, Q*=30)" matches main lines 134-137 exactly; "Monopoly output is 45 (mini-lesson 1)" matches mini-lesson 1's monopoly benchmark (Qm=45, Pm=75, profit 2025); Stackelberg's "Cournot benchmark (each firm earned 900 at q=30, P=60)" matches mini-lesson 1's worked example.
- No lesson files added, so no three-way lesson consistency to check; `data/parts/module-y2-microeconomics-2*` untouched (not in the snapshot diff set) — consistent with the hub-sections-only approach.

## 2. Curriculum mapping

- Research doc (`docs/repair/research-y2.md` §BUSI50001): 10 published bullets, quoted verbatim. All ten bullet quotes in the draft match the research doc **character-for-character** (scripted comparison). The three description-tier quotes (GE/welfare sentence; government-intervention/public-goods sentence; adverse-selection/moral-hazard clause) also match verbatim after unwrapping the doc's blockquote line breaks.
- `officialProvenance` (curriculum-research.json): publishedContentItems=10, recordedSlugCount=11, the two non-bullet slugs classified official_paraphrase — the draft's callout states exactly this ("exactly ten Module Content bullets… Two further topics from the published module description… marked official-paraphrase"). The draft's tier labelling matches the provenance record's perTopicProvenance line-for-line (official_exact bullets get "official EFDS topic … verbatim" lines; GE and public-goods get "official-paraphrase"; moral-hazard section correctly says "Principal Agent" is the verbatim bullet while moral hazard is imported from the description).
- House labels: all 10 new H2 sections carry "Section authored in the August 2026 repair batch (G3); pending independent verification" — matching the established convention (cf. development-economics.html G7 sections).
- The draft also FIXES an overreach flagged by the fidelity audit: the old sentence claiming the topic "is built around a famous application of surge-pricing data from Uber" is replaced by an honest provenance line ("The handbook names only the topic and the application; the data below are this platform's own illustrative construction, not Imperial's or Uber's").
- **One overstatement found (Defect 1 below):** the callout claims "every number in the three original mini-lessons was independently recomputed in the August 2026 fidelity audit." The audit (docs/FULL_CURRICULUM_FIDELITY_AUDIT.md, BUSI50001 section, line 516) documents a six-number spot recompute ("every number I recomputed (Cournot DWL 450, monopoly 1012.5, λ≤1/3 and 3/7, δ=9/17, p=6/11, elasticity −0.499) checks out"), not an exhaustive recompute. Same claim-class as the reverted attempt's failure, so mandatory fix.

## 3. Correctness — 201 numeric claims recomputed, 0 wrong

Scripted from first principles (fractions + sympy + Monte Carlo; scratch scripts). Groups:

- **Recap** (16 checks): Q*=16, P*=28, CS=256, PS=128, TS=384, ε=−0.875, Cobb-Douglas (4,8), MRS=2; practice Q*=40, P*=60, CS=PS=800, ε=−1.5. ALL OK.
- **Monopoly** (22): Q1=40/P1=60, Q2=40/P2=40, ε=−1.5/−2, Lerner both = MC=20, π=2400; uniform benchmark Q=80, P=140/3≈46.67, market-2 qty 26.67>0, π≈2133.33, gain ≈267, equal total output 80; two-part tariff: linear Q=15/P=25/π=225/DWL=112.5, tariff Q=30/F=450/π=450 (=2×225); practice π=1125, ε_A≈−1.33, ε_B≈−1.67. ALL OK.
- **Stackelberg** (20): leader-profit reduction verified symbolically (sympy identity ≡ 0); q1=45, q2=22.5, P=52.5, π=1012.5/506.25, Cournot 30/60/900, FMA=112.5, 3/4>2/3; practice q=30/15, P=35, π=450/225 vs Cournot 20/40/400, +50/−175. ALL OK.
- **Repeated games** (17): monopoly 45@75; 3-firm πC=675, πN=506.25 (q=22.5), πD=900 (q=30), δ*=225/393.75=4/7≈0.571; duopoly πC=1012.5 (half of 2025), πD=33.75²=1139.0625 @P=63.75, δ*=126.5625/239.0625=9/17≈0.529<4/7; one-period punishment δ=126.5625/112.5=1.125>1. Comparative statics on δ* (raising πD or πN raises δ*) verified by differentiation. ALL OK.
- **Competition policy** (23): HHI 10,000/1,000; ΔHHI=2s1s2 verified symbolically; 2250→2550, Δ=300; welfare example CS 5000→4512.5 (−487.5), π=760, net +272.5, Williamson 285−12.5=272.5 AND cross-checked by exact integration of total surplus (∫ checks: +272.5); practice HHI 3000→3400, Δ=400; practice-2 −187.5 (trapezoid confirmed), π=315, net +127.5=140−12.5, integral check +127.5. 2010 HMG thresholds (2500 / Δ>200) and 2023 guidelines (1800 / Δ>100) — factually correct. Case sketches: trucks cartel (2016-17, then-record fine, MAN immunity, 14-year duration 1997-2011) ✓; Airtours/First Choice CFI 2002 annulment + coordinated-effects conditions ✓; Google Shopping 2017 €2.4bn ✓. ALL OK.
- **General equilibrium** (24): p=1 (sympy solve), (5,5)/(5,5), Walras y-clearing, MRS=1; redistribution m=8/12 → (4,4)/(6,6); utilities 25/25 → 16/36, utilitarian 52>50, Rawlsian 25>16; practice p=0.75 (=12/16 shortcut), m=13/11, allocations (8⅔,6.5)/(7⅓,5.5), both markets clear, both MRS=0.75. Quiz version p=0.8 (=12/15), demands 7.875+7.125=15. ALL OK.
- **Public goods** (14): G*=25, private 10, MB2(10)=30<50, DWL=225 (triangle AND ∫(ΣMB−MC)dG from 10 to 25); permits: price 70−50=20 = Pigouvian tax; practice G*=20, private 10, DWL=100 (both ways). Coase 300-vs-400 bargaining ranges coherent. ALL OK.
- **Signalling/screening** (12): Spence range [5,10] from both ICs, Riley e*=5, H nets 75, pooling wage 75, Pareto comparison (75=75, 75>50); screening: H's outlay 10+0.4D, D≥100 (sympy), = full stripping at loss 100; practice range [7.5,15], H nets 90. Formula-table Spence range (θH−θL)/cL ≤ e* ≤ (θH−θL)/cH consistent. ALL OK.
- **Moral hazard** (18): effort gain 40>10; FB profit 70; b*=25, IC both sides =10 (boundary), wage 20, rent 10, SB profit 60>40; practice b*=20, wage 18, rent 10, profit 72 vs FB 82; c=30 variant b*=75, induce 20 < shirk 40, FB surplus 50>40, 10 destroyed. ALL OK.
- **Auctions** (12): order-statistic fact k/(n+1)·v̄ (Monte-Carlo confirmed, 400k draws: 2nd-of-3 ≈ 50.0); n=3: SP revenue 50, FP (2/3)·75=50; n=4: 60 = (3/4)·80; overbid example EV 10 vs 0. First-price bid function (n−1)/n·v — standard result, correct. ALL OK.
- **Uber case study** (3): reran the page's pyrunner code verbatim → "Estimated price elasticity: -0.499" matches expected-output block; NEW extension-solution claim (drop m=1.6 → −0.501) reproduced exactly; revenue 1.2×913=1095.6, +9.6%. The identification discussion (simultaneity, surge-rounding discontinuity design) accurately describes the well-known published study. ALL OK.
- **New quiz keys** (recomputed independently — see §4): 45, 300, 25 (with 10/0.8=12.5 as the named slip), 0.8. ALL OK.

**Total: 201 checked, 0 wrong.**

## 4. Blind quiz solves (6 new questions, indices 5-10)

Protocol disclosure: stems+choices were extracted by script, but strict blindness was
compromised because the full diff (including answer fields) had already been read during the
completeness pass. Each question was nonetheless solved by independent computation before
comparing.

| # | Stem (short) | My independent answer | Stored key | Agree? |
|---|---|---|---|---|
| 5 | Stackelberg leader output, P=120−Q, c=30 | backward induction → 45 | 45 (tol .01) | YES |
| 6 | ΔHHI merging 15% and 10% | 2·15·10 = 300 | 300 | YES |
| 7 | Which is screening? | insurer deductible menu → index 0 | 0 | YES |
| 8 | Minimum bonus, p1=.8, p0=.4, c=10 | 10/0.4 = 25 | 25 | YES |
| 9 | GE price, endowments (12,3)/(3,9), u=xy | 12/15 = 0.8 (clearing solved symbolically) | 0.8 | YES |
| 10 | Second-price dominant strategy | bid exactly value → index 3 | 3 | YES |

**6/6 agreement.** MC hygiene: both MC questions have patterns arrays of length 4 =
choices length; answer indices 0 and 3 in range; correct-choice pattern slot is null (house
convention, cf. main Q2/Q4); all pattern ids used (`conditions-ignored`, `algebra-slip`,
`inequality-direction`, `notation-misread`) exist in `data/mistake-patterns.js`.
Whole-quiz MC answer positions now 1,1,0,3 — varied. Numeric answers 60, 72, 0.5, 45,
300, 25, 0.8 — varied. Explanations recomputed and correct (including the deliberate
"12.5 classic slip" contrast in Q8's explain).

## 5. Links and IDs

- All internal hrefs resolve against the current tree: `../year-1/microeconomics-1.html`, `../year-1/mathematical-foundations.html`, `econometrics-1.html`, `macroeconomics-2.html`, top-level pages, assets, css, js — all exist on main. **No link depends on any other draft landing.**
- No new lesson/quiz/ps ids. Quiz id `y2-microeconomics-2-quiz` unchanged and present in `docs/id-baseline.json` (quizIds). The 11 `data-topic` slugs are byte-identical to main and match id-baseline topicSlugs. No collisions possible.
- External links unchanged from main.
- Math delimiters (`\(..\)`, `$$..$$`) match conventions already used on this page.

## 6. Brief conformance

Delivered (micro-2 portion of G3):
- Mention-tier published items upgraded with substantive hub sections + verified worked examples + practice-with-solutions: competition policy (was MENTION), moral-hazard/principal-agent (was MENTION), micro-1 recap (was MENTION).
- Partial-tier items upgraded: monopoly+pricing (price discrimination was ENTIRELY ABSENT per audit — now 3rd-degree + two-part tariff + policy discussion), oligopoly sequential games (Stackelberg was hub-absent), repeated games (was assessment-only), GE+welfare (now Edgeworth/both welfare theorems/Walras/SWFs), public goods (was NOT TAUGHT — now Samuelson/free-riding/Coase/permits), signalling+screening (was one sentence — now Spence + Rothschild–Stiglitz-flavoured screening), auctions (now four formats, FP bid function, revenue equivalence, winner's curse).
- Used the smallest sufficient form: hub sections only, no new lessons/files — exactly what the brief suggested.
- Coverage callout is honest about tiers (bullet vs description) and carries the pending-verification label; the critical-warning failure mode (claiming nonexistent sections) is NOT present.
- Bonus: 6 new quiz questions covering the new sections; 5 new formula-table rows; 6 new definitions; 2 new common-mistake bullets; extension solution for the previously unsolved case-study exercise; meta description updated accurately.

Undone / out of scope:
- Nothing material against the micro-2 brief. Non-blocking observations: no new flashcards/bank questions for the new sections (brief did not require them); the "Asymmetric Information" bullet has no standalone section but is honestly mapped to mini-lesson 3 + signalling (the research doc itself notes the saved slug list absorbs it); problem set untouched (not asked).

## 7. Defects (all wording-level; fixes specified exactly)

1. **[MANDATORY] Overstated audit claim — draft line 90.** The callout says the fidelity audit independently recomputed "every number in the three original mini-lessons"; the audit documents a 6-number spot check. Same claim-class that got the previous attempt reverted, so must not land as-is.
   - OLD: `and every number in the three original mini-lessons was independently recomputed in the August 2026 fidelity audit.`
   - NEW: `and the August 2026 fidelity audit spot-recomputed numbers across the three original mini-lessons without finding an error.`
2. **[SHOULD-FIX] Spence IC wording — draft line 414.** "H must prefer signalling to being pooled with L: \(100 - 5\,e^* \ge 50\)". The right-hand side 50 is the wage when treated AS type L; a genuine pooling wage would be 75 and would give e* ≤ 5, contradicting the stated range [5,10]. The algebra is the standard (correct) constraint; only the label is wrong.
   - OLD: `H must prefer signalling to being pooled with L:`
   - NEW: `H must prefer signalling to taking no education and being paid as type L:`
3. **[MINOR] Missing batch label on new sub-block — draft line 672.** The new "Extension solution (verified)" inside the pre-existing case study carries no repair-batch label; house precedent (development-economics.html line 157) labels sub-section additions inline.
   - OLD: `<summary>Extension solution (verified)</summary>`
   - NEW: `<summary>Extension solution (verified; added in the August 2026 repair batch)</summary>`
4. **[NOTE, no fix required] Draft line 484:** the winner's-curse illustration ("whoever bids their signal wins… paying 120") implicitly assumes a first-price format without naming it; harmless as a naive-bidding illustration. **Also noted:** classifying the single-type two-part tariff as "second-degree discrimination's cleanest case" follows the standard textbook (Varian) classification; defensible.

## 8. Proposed coverage overrides on landing

All 11 slugs → hub-taught, pending independent verification (G3). See structured output.
