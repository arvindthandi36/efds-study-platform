# Phase 3 completion record — C-MA: Mergers, Acquisitions and Private Equity (BUSI60052)

Job key: **C-MA**. Scope: `content/year-3/mergers-acquisitions-and-private-equity.html` only (plus this
report). Completes item 1 of the "Undone vs the G8 brief" list in `docs/repair/phase3-G8.md`
(M&A substantive repairs — the published bullets at mention-only). The checklist-provenance paragraph
that landed in the G8 reconciliation was left untouched and is not contradicted by anything added here.

## 1. Evidence table (built BEFORE any edit)

Published record: `docs/repair/research-y3-econ-b.md` §7 — five Module Content bullets under
*"Topics will include:"* (non-exhaustive, Y3 Handbook 2025-26 v2, p38) and four published LOs.
Platform coverage judged from a full read of the hub as it stood, cross-checked against
`docs/coverage-overrides.json` (read-only).

| Published item (verbatim) | Platform checklist row(s) | Coverage BEFORE repair | Evidence before repair |
|---|---|---|---|
| "The role of mergers and acquisitions" (bullet 1) | `economic-role-of-ma` | **partially taught** | Overview prose poses the question; quiz Q3 + one flashcard carry the announcement-return evidence; PS Q2 (8 marks) carries the real substance. **No taught hub section.** |
| "Valuation principles for mergers and acquisitions" (bullet 2) | `ma-valuation` | **substantively taught** | Core lesson 1: deal identity, verified cash-vs-stock worked example, break-even exchange ratio, practice with verified solutions. No repair needed. |
| "Private Equity and Venture Capital in the Economy, Venture Capital and ESG" (bullet 3) | `pe-and-vc-in-the-economy`; `venture-capital-and-esg` | **mention only / mention only** (coverage file: `uncovered` ×2) | One overview sentence each ("private-equity side treats the asset class from first principles…", "ESG considerations in venture investing are treated alongside"); PS Q3(e) is 1 mark on ESG. No fund structure, fees, J-curve, or ESG treatment anywhere on the hub. |
| "Start-up valuation and selecting private equity investments" (bullet 4) | `start-up-valuation`; `screening-pe-investments` | **substantively taught / mention only** (coverage file: `uncovered` for screening) | Core lesson 2 fully covers the valuation half. The selection half: a checklist row and an overview clause ("how buyout funds screen investments") — nothing taught. |
| "How and when to exit a private equity deal" (bullet 5) | `exit-strategies` | **partially taught (thin)** | One line in the key-definitions box ("Exit routes: …") plus PS Q4(c), 2 marks. No taught section; no waterfall anywhere. |
| LO1 "Appraise mergers and acquisition deals" | — | substantively taught | Core lesson 1 + PS Q1. |
| LO2 "Evaluate the viability of reasons for undertaking M&A deals as well as the benefits and disadvantages of such deals to different concerned parties" | `deal-rationales-and-synergies` (ded.), `winners-and-losers-in-ma` (partial) | **partially taught overall** | Synergy valuation taught (Core lesson 1); rationale taxonomy assessment-only (PS Q2(b)); winners/losers in quiz Q3 + PS Q2(a)(c), no hub section. |
| LO3 "Synthesise an understanding of how Private Equity functions as an asset class" | (spans PE rows) | **partially taught** | Core lesson 3 covers returns, leverage, PME; fund structure, GP/LP, fees, J-curve absent. |
| LO4 "Compare private equity returns with other asset classes" | `pe-returns-benchmarking` | substantively taught | Core lesson 3 (PME, counterfactual) + PS Q5. No repair needed. |

Tally matches the audit: 4 dedicated / 3 partial / 3 mention across the 10 editorial rows. The G8
brief's "likely mention-only" list is confirmed as: `pe-and-vc-in-the-economy`,
`venture-capital-and-esg`, `screening-pe-investments`, with `exit-strategies` thin-partial and
`economic-role-of-ma` partial with a published bullet and no taught section.

## 2. Repairs (smallest sufficient form: hub sections with worked examples; no new lesson pages)

Four new hub sections, numbered consecutively after the existing Core lessons 1–3 — **the file as
left contains exactly Core lessons 1–7, in that order**. Every new section carries a provenance
line quoting its published bullet verbatim (byte-match against research-y3-econ-b.md §7 verified
programmatically, see §5) and the label "Authored in the August 2026 repair batch (C-MA); pending
independent verification".

1. **Core lesson 4 — The economic role of M&A, and who wins** (bullet 1 + LO2's winners/losers).
   Market-for-corporate-control framing, merger-vs-contract logic, merger waves; rationale taxonomy
   box (value-creating vs transferring/destroying, party-by-party incl. bondholders/consumers/state);
   verified worked example reconciling the stylised evidence (targets +20%, acquirers ≈0, combined
   ≈+2% — the same numbers as PS Q2) via size asymmetry; practice: EPS-bootstrap computation
   (labelled *enrichment* illustrating LO2) + rationale-classification transfer question, both with
   verified solutions.
2. **Core lesson 5 — Private equity and venture capital in the economy, and ESG in venture**
   (bullet 3 + LO3). Economic-function treatment (VC as governance technology for extreme information
   asymmetry: staging, syndication, boards, convertible preferred; buyouts as governance engineering);
   fund-structure box (GP/LP, committed capital, calls, 2-and-20, J-curve, DPI/TVPI cross-ref PS Q5);
   verified worked example: what 2-and-20 does to LP returns (2.5× gross on invested = 2.0× on
   committed = 1.8× net), with assumptions stated (fee basis, no hurdle, MOIC-not-IRR); **Venture
   capital and ESG** subsection: three materiality channels (LP mandates, exit pricing of ESG
   liabilities, governance failure as write-off cause — consistent with PS Q3(e)'s model answer),
   practice instruments, and an explicit limitations block (no standardised disclosure, self-report,
   survivorship). Practice: fee recompute at 2.0× + GP-share-of-value-created analysis (33.3% → 40%
   as performance falls); ESG-backtest critique (interpretation), verified solutions.
3. **Core lesson 6 — Screening and selecting private-equity investments** (selection half of
   bullet 4; provenance line notes Core lesson 2 covers the valuation half). Two-screen framework
   (venture upside vs buyout downside); verified worked example 1: power-law portfolio arithmetic —
   the single winner must return 35× for a 2.5× gross fund; verified worked example 2: debt-capacity
   screen (5× EBITDA debt, 8× entry, 62.5% debt-funded, coverage 2.5× base / 1.75× stressed).
   Practice: capped-upside variant (10× cap → fund 1.25× gross, screening conclusion) and 6×-leverage
   variant (2.08× / 1.46× — fails a 1.5× covenant floor; trade-off vs Core lesson 3's leverage
   arithmetic), verified solutions.
4. **Core lesson 7 — How and when to exit a private-equity deal** (bullet 5; provenance notes PS
   Q4(c)). Routes box with trade-offs (trade sale / IPO / secondary buyout / dividend recap —
   consistent with the existing key-definitions line and PS Q4(c) model answer); dual-track; three
   timing clocks; distribution-waterfall box (capital → preferred → 100% catch-up → 80/20; the
   full-catch-up invariant GP = k × profits). Verified worked example: the waterfall run on **Core
   lesson 3's own deal** (£40m in, £120m out at year 5): pref £18.77m, catch-up £4.69m, LP £104.0m
   (2.6×, net IRR 21.06%), GP £16.0m = exactly 20% of the £80m profit; carry ≈ 3.5 IRR points
   (24.57% → 21.06%). Timing computation: year-4 2.5× (IRR 25.74%) vs year-6 3.25× (IRR 21.71%) —
   IRR/MOIC conflict tied back to Core lesson 3. Practice: waterfall reruns at £90m (GP £10.0m, LP
   2.0×) and £55m (profits £15m below the £18.77m pref → GP zero, LP £55m) + route-selection
   transfer question, verified solutions.

Supporting additions (all additions only; everything existing preserved):
- **Learning-order paragraph**: one sentence mapping arcs to lessons ("Core lessons 4 and 1 …
  then 5, 2, 6, 7 and 3") and stating Core lessons 4–7 were added in the August 2026 repair batch
  (C-MA) so that every published content bullet now has taught hub coverage. Both claims verified
  true of the final file (lessons 1–7 present; bullet 1→L4, 2→L1, 3→L5, 4→L2+L6, 5→L7). This
  replaces nothing — the G8-rejected phantom sentence never landed; main's original sentence was
  kept and extended.
- **Key definitions**: 7 new entries (GP/LP, committed capital/calls, fee/carry, preferred+catch-up,
  waterfall, J-curve, DPI/TVPI) with a muted C-MA provenance line.
- **Formula summary**: 3 new rows (LP net multiple, preferred return, full-catch-up invariant) with
  a muted C-MA provenance line. All existing rows untouched.
- **Common mistakes**: 3 new entries (EPS accretion as value creation; carry on the wrong base;
  preferred return read as expected return) with a muted C-MA provenance line.
- **Quiz**: 5 new questions appended (Q6–Q10) to the existing quiz id
  `y3-mergers-acquisitions-and-private-equity-quiz` (no new ids; id exists in docs/id-baseline.json;
  no collision). Existing Q1–Q5 byte-untouched (verified: types/answers `numeric 30, numeric 26.92,
  mc 1, numeric 41.42, mc 1` unchanged; all choices/patterns array lengths preserved). New MC answer
  indices 0, 2, 3 — varied against the existing 1, 1. All pattern tags drawn from
  `data/mistake-patterns.js` ids.
- **Meta description**: extended to name the added content (fund economics and fees, screening,
  exit routes and waterfalls). No id, slug, URL, answer index or array length changed anywhere.

## 3. Every number verified (python3, before printing)

Core lesson 4: 0.20×2000 = 400; 0.01×10000 = 100; 400−100 = 300; 300/12000 = 2.5%.
Bootstrap practice: 500/20 = 25m shares; ratio 0.5; EPS 150/125 = 1.20; price 2500/125 = 20.00
(unchanged); P/E 20/1.2 = 16.67.

Core lesson 5: fees 0.02×100×10 = 20; invested 80; gross 80×2.5 = 200; profit-over-committed 100;
carry 20; LP 180; net MOIC 1.80. Practice: 80×2.0 = 160; carry 12; LP 148; net 1.48. GP share of
value created: 40/120 = 33.3% at 2.5×; 32/80 = 40.0% at 2.0× (splits sum: 80+40 = 120; 48+32 = 80 ✓).

Core lesson 6: non-winners 6×5 + 3×15 = 75; winner 250−75 = 175 on 5 = 35×; expected MOIC
(0+30+45+175)/100 = 2.5 ✓. Capped variant (75+50)/100 = 1.25×. LBO screen: 5×30 = 150; 8×30 = 240;
equity 90; 150/240 = 62.5%; interest 12; 30/12 = 2.5; 21/12 = 1.75; 15/12 = 1.25. Practice: 180
debt, equity 60, interest 14.4, 30/14.4 = 2.083, 21/14.4 = 1.458.

Core lesson 7: 1.08⁵ = 1.4693280768; pref 40×0.46933 = 18.7731; catch-up c = 0.2(18.7731+c) →
c = 4.6933 (GP then holds 4.6933/23.4664 = 20.0000% of distributed profits ✓); remainder 56.5336;
LP 40+18.7731+45.2269 = 104.0000; GP 4.6933+11.3067 = 16.0000 = 0.2×80 ✓; LP MOIC 2.6; LP IRR
2.6^{1/5}−1 = 21.058% (quoted 21.06%); gross 3^{1/5}−1 = 24.573% (matches the untouched Core
lesson 3 figure 24.57%). Practice: £90m → remainder 26.5336, GP 10.0000, LP 80.0000 (2.0×);
£55m → profits 15 < pref 18.773, GP 0, LP 55 (1.375×). Timing: 2.5^{1/4}−1 = 25.743%;
3.25^{1/6}−1 = 21.707% (quoted 25.74% / 21.71%).

## 4. Quiz solves — every new objective question solved independently from its own stem

| Q | Stored key | Independent solve | Agree |
|---|---|---|---|
| Q6 (mc) | index 0 | Only the procurement/overhead combination produces the same output at lower resource cost (total surplus rises). EPS accretion: python3 check 150/125 = 1.20 with price unchanged £20 — ratio arithmetic, not value; market power = transfer + DWL; conglomerate diversification duplicated free by shareholders. → index 0 | ✓ |
| Q7 (numeric) | 1.8 (tol 0.01) | python3: 80×2.5 = 200; carry 0.2×(200−100) = 20; LP 180; 180/100 = **1.80** | ✓ |
| Q8 (mc) | index 2 | The stem's distribution makes the fund outcome ride on one outlier (lesson 6: 35× requirement); failure rates are not compressible to 10% at this stage; entry price cannot lift a capped ceiling; debt capacity is the buyout screen. → index 2 | ✓ |
| Q9 (numeric) | 16 (tol 0.1) | python3: pref 40(1.08⁵−1) = 18.7731; catch-up 4.6933 (GP share of 23.4664 distributed = 20% ✓); remainder 56.5336 → GP +11.3067; total **16.0** (= 0.2×80, invariant) | ✓ |
| Q10 (mc) | index 3 | python3: 2.5^{1/4}−1 = 25.74%, 3.25^{1/6}−1 = 21.71% — both stem figures correct, so choice 2 is false; IRR assumes 25.7% redeployment (choice 0 false), multiple ignores time (choice 1 false); the decision needs redeployment rate, fund life, benchmark. → index 3 | ✓ |

## 5. Verification gates run locally (build NOT run — central, per house rules)

- Quiz JSON parses; 10 questions; every MC has 4 choices, patterns length 4, `null` at the answer
  index; existing Q1–Q5 keys unchanged.
- KaTeX: 233 `\(` = 233 `\)`; `$$` count even; no `\[`/`\]` delimiters; no raw `<`/`>` inside any
  math span (new math uses `\lt`; existing entity style untouched).
- Tag balance: div/details/ul/ol/li/p/h2/h3/table all matched.
- Verbatim byte-match (HTML-entity-decoded hub vs whitespace-normalised research doc): all 5 content
  bullets + LO2 + LO3 quotes match exactly. LO4 not quoted (Core lesson 3 pre-exists; not relabelled).

## 6. Files changed

- `/Users/arvindthandi/efds-study-platform/content/year-3/mergers-acquisitions-and-private-equity.html` — the only content file touched.
- `/Users/arvindthandi/efds-study-platform/docs/repair/phase3-G8-ma.md` — this report.

No shared files touched. No new lesson pages, no data/parts registration needed (all repairs are hub
sections, the smallest sufficient form). No new ids of any kind.

## 7. Unresolved / honest labels

- **Group project**: assessment section unchanged; the existing individual "Applied case study"
  already serves as the platform's individual substitution and is labelled as such — nothing further
  needed.
- **`venture-capital-and-esg`** is taught as a subsection of Core lesson 5, not a standalone lesson —
  appropriate to Imperial's own bullet, which couples it with the asset class. It is qualitative:
  it has explanation, mechanisms, an explicit limitations block, and interpretation practice with a
  solution, but no numeric worked example (none is natural). Proposed as substantively taught; if
  the independent verifier prefers "partially taught" for want of a numeric example, the honest
  in-page labelling supports either reading.
- **Event-study machinery** for winners/losers remains deferred by explicit link to the Year 2
  corporate-finance page (pre-existing design, unchanged).
- The hub's "Content: reviewed" badge predates this repair; every new section is individually
  labelled "pending independent verification". Whether to adjust the badge is a central decision.
- `tools/build.py` / `tools/check.py` not run (forbidden to this job); local structural checks in §5
  substitute until the central build.

## 8. PROPOSED CENTRAL UPDATES (not applied — shared files untouched)

`docs/coverage-overrides.json` — proposed replacement entries (module `y3-mergers-acquisitions-and-private-equity`):

- `economic-role-of-ma`: `status: "substantively_taught"`; hubEvidence: "Core lesson 4 (C-MA, Aug
  2026, pending verification): rationale taxonomy box (creating vs transferring/destroying,
  party-by-party), size-asymmetry evidence arithmetic (+£400m/−£100m/+£300m = +2.5% of £12bn),
  EPS-bootstrap practice (EPS +20%, price unchanged £20, P/E 16.67, verified), classification
  practice; quiz Q3 and Q6; PS Q2."
- `winners-and-losers-in-ma`: `status: "substantively_taught"`; hubEvidence: "Core lesson 4's worked
  evidence example and buy-side-competition explanation give the topic a taught hub section (C-MA,
  pending verification); quiz Q3, PS Q2(a)(c); event-study method still deferred to Y2 corporate
  finance by explicit link."
- `pe-and-vc-in-the-economy`: `status: "substantively_taught"`; hubEvidence: "Core lesson 5 (C-MA,
  pending verification): economic-function treatment (VC governance tools; buyout discipline),
  fund-structure box (GP/LP, calls, 2-and-20, J-curve, DPI/TVPI), verified fee worked example
  (2.5× gross = 2.0× committed = 1.80× net; practice 1.48×, GP value share 33.3%→40%); quiz Q7."
- `venture-capital-and-esg`: `status: "substantively_taught"` (verifier may prefer
  `partially_taught` — see §7); hubEvidence: "Core lesson 5's 'Venture capital and ESG' subsection
  (C-MA, pending verification): three materiality channels consistent with PS Q3(e), practice
  instruments, explicit measurement-limitations block, backtest-critique practice with solution.
  Qualitative topic — interpretation exercise in place of a numeric worked example."
- `screening-pe-investments`: `status: "substantively_taught"`; hubEvidence: "Core lesson 6 (C-MA,
  pending verification): two-screen framework, verified power-law example (winner must return 35×;
  10×-cap variant strands the fund at 1.25×), verified debt-capacity screen (62.5% debt, coverage
  2.5×/1.75×; 6× variant 2.08×/1.46× fails a 1.5× floor); quiz Q8."
- `exit-strategies`: `status: "substantively_taught"`; hubEvidence: "Core lesson 7 (C-MA, pending
  verification): routes with trade-offs, verified distribution waterfall on Core lesson 3's deal
  (pref £18.77m, catch-up £4.69m, LP £104.0m = 2.6× at 21.06% net IRR, GP £16.0m = 20% of profits),
  timing computation (25.74% vs 21.71%), practice waterfalls (£90m → GP £10m; £55m → GP nil) and
  route-selection transfer; quiz Q9–Q10; PS Q4(c)."
- `deal-rationales-and-synergies`: keep `substantively_taught`; amend hubEvidence's "rationales are
  assessment-only" clause — the rationale taxonomy is now hub-taught in Core lesson 4.

`docs/FULL_CURRICULUM_FIDELITY_AUDIT.md`: update the BUSI60052 row from 4 ded/3 partial/3 mention to
reflect the above (all 10 editorial rows with taught hub coverage, pending independent verification);
note the repair was hub-sections-only, no new lessons.

`docs/assumptions.md`: optionally record the two stated modelling assumptions now used in-page —
management-fee basis held at committed capital for the full fund life (labelled as slightly
overstating drag), and the carry-base convention (profits over committed capital including fees).
Both are stated where used; central listing is optional.

`data/uncertainties.js`: no new uncertainties — all provenance claims trace to research-y3-econ-b.md
§7 (Y3 Handbook 2025-26 v2, p38).

`docs/repair/phase3-G8.md` bookkeeping: "Undone" item 1 (M&A substantive repairs) is completed by
this job.
