# Phase 6 independent verification — scope `ma-lessons-4-7`

Verifier: independent (did not author the material). Date: 2026-08-08.
Scope: Core lessons 4–7 of `content/year-3/mergers-acquisitions-and-private-equity.html`, quiz Q6–Q10,
the three new formula rows, new key definitions and common-mistakes entries (author record
`docs/repair/phase3-G8-ma.md`), consistency with the landed provenance note (five published bullets),
and the learning-order paragraph's claims. All checks run with python3; nothing edited.

**VERDICT: CLEAN — no CONFIRMED_DEFECT. Zero wrong numbers out of ≈98 recomputed. All 5 blind quiz
solves agree with stored keys. All 9 verbatim quotes byte-match the research doc. All coverage.js
claims for this module are true of the file.**

## 1. Files read end to end

- `content/year-3/mergers-acquisitions-and-private-equity.html` (539 lines, full)
- `docs/repair/phase3-G8-ma.md` (author record, full)
- `docs/repair/research-y3-econ-b.md` §7 (published record for BUSI60052)
- `data/curriculum-research.json` — BUSI60052 entry incl. `officialProvenance`
- `data/coverage.js` — all 10 `y3-mergers-acquisitions-and-private-equity/*` entries
- `data/mistake-patterns.js`; `data/assessments.js` (M&A problem set); `docs/id-baseline.json` (grep)

## 2. Numeric recomputation (every printed number, first principles, python3)

### Core lesson 4 — economic role / who wins — ALL OK
| Claim | Recomputed | Verdict |
|---|---|---|
| Target gain 0.20×£2,000m = +£400m | 400 | OK |
| Acquirer loss 0.01×£10,000m = −£100m | 100 | OK |
| Combined +£300m on £12bn = +2.5% | 300; 0.025 | OK (text honestly notes vs stylised +2%) |
| Sol 1: new shares 500/20 = 25m; ratio 25/50 = 0.5 | 25; 0.5 | OK |
| Combined EPS 150/125 = £1.20 (+20%) | 1.20 | OK |
| Post-deal price 2500/125 = £20.00 (unchanged) | 20.00 | OK |
| P/E 20/1.20 = 16.67 | 16.667 | OK |

### Core lesson 5 — PE/VC in the economy, fees — ALL OK
| Claim | Recomputed | Verdict |
|---|---|---|
| Fees 2%×100×10 = £20m; invested £80m | 20; 80 | OK |
| Gross 80×2.5 = £200m; profit over committed £100m; carry £20m | 200; 100; 20 | OK |
| LP £180m; net MOIC 1.80×; 2.0× on committed pre-carry | 180; 1.80; 2.00 | OK |
| Practice at 2.0×: gross 160; carry 12; LP 148; net 1.48× | 160; 12; 148; 1.48 | OK |
| Value created 120 (2.5×) split 80 LP / 40 GP → GP 33.3% | 120; 80+40; 0.3333 | OK |
| Value created 80 (2.0×) split 48 LP / 32 GP → GP 40% | 80; 48+32; 0.40 | OK |

### Core lesson 6 — screening — ALL OK
| Claim | Recomputed | Verdict |
|---|---|---|
| Outcome counts 10/6/3/1 of 20; rates sum 1 | 20; 1.0 | OK |
| Non-winner proceeds 6×5+3×15 = £75m | 75 | OK |
| Winner needs 250−75 = £175m on £5m = 35× | 175; 35 | OK |
| Check (0+30+45+175)/100 = 2.5× | 2.5 | OK |
| Capped variant 75+50 = 125 → 1.25× | 125; 1.25 | OK |
| Debt 5×30 = 150; EV 8×30 = 240; equity 90; 62.5% debt | all exact | OK |
| Interest 12; coverage 2.5×; stressed 21/12 = 1.75×; 15/12 = 1.25× | all exact | OK |
| 6× variant: equity 60; interest 14.4; 2.083×; 1.458× < 1.5 floor | 2.0833; 1.4583 | OK |

### Core lesson 7 — waterfall and timing — ALL OK
| Claim | Recomputed | Verdict |
|---|---|---|
| 1.08⁵ = 1.46933; pref 40×0.46933 = £18.77m | 1.4693280768; 18.7731 | OK |
| Catch-up: 0.8c = 3.755 → c = £4.69m; GP = 20.00% of £23.47m paid | 3.7546; 4.6933; 0.2000 of 23.4664 | OK |
| Remainder £56.53m → LP £45.23m / GP £11.31m | 56.5336; 45.2269; 11.3067 | OK |
| LP total £104.0m = 2.6×; net IRR 2.6^{1/5}−1 = 21.06% | 104.0000; 21.058% | OK |
| GP total £16.0m = 20%×80 (invariant) | 16.0000 | OK |
| Carry cost ≈3.5 IRR pts (24.57→21.06) | 3.515 | OK |
| Timing: 2.5^{1/4}−1 = 25.74%; 3.25^{1/6}−1 = 21.71% | 25.743%; 21.707% | OK |
| Proceeds 100/130 on £40m = 2.5× / 3.25× | exact | OK |
| Practice (a) £90m: profits 50 clears £23.47m; GP £10.0m; LP £80.0m = 2.0×; explicit-step check matches | GP 10.0000; LP 80.0000 | OK |
| Practice (b) £55m: profits 15 < pref 18.77 → GP £0; LP £55m = 1.375× | exact | OK |

### Cross-references into untouched lessons 1–3 (supplementary; all recomputed) — ALL OK
L1: 240/40/20.50/20.3846/244.62/15.38/0.65/83.33/43.33/125. L2: 7.59375/26.34/18.98%/234,330/21.34/
25.31%/7.529536→112.94/1.76234→113.49/factor 4.3. L3: 24.57%/12.47%/PME 1.667/41.42%/2.4^{2/3}=1.79256.
Lessons 4–7 quote these figures consistently (e.g. L6 Sol 2's "24.6% versus 12.5%", L7's setup
"gross MOIC 3.0×, gross IRR 24.57%").

### Formula rows (the 3 new ones) — ALL OK
- LP net multiple = (gross proceeds − carry)/committed — reproduces 180/100 = 1.80× in Core lesson 5. OK.
- Preferred return pref = C[(1+h)^T − 1] — reproduces 40(1.08⁵−1) = 18.77. OK.
- Full-catch-up invariant GP = k×profits with the stated validity condition ("once profits clear
  pref + catch-up") — verified: at profits 23.466 (= pref/0.8) GP share is exactly 20%; below pref the
  GP gets zero; both practice outcomes confirm. Condition is stated correctly. OK.

### New common-mistakes and key-definitions numbers — ALL OK
2.5×/2.0×/1.8× triple (verified above); "LPs earned 21.06%… £55m outcome gave them everything"
(verified); EPS bootstrap "+20% EPS, not a penny of value" (verified).

## 3. Code runs

No runnable code blocks exist in the file (no pyrunner/interactive/pre/code blocks; `js/pyrunner.js`
is a page-level script include only). All "verified with python3" claims re-executed by this
verification instead — every one reproduced.

## 4. Blind quiz solves (stems+choices extracted by script before consulting keys)

| Q | Type | My independent solve | Stored key | Agree |
|---|---|---|---|---|
| Q6 | mc | Cost synergies = same output, fewer resources → index 0 | 0 | YES |
| Q7 | numeric | 80×2.5=200; carry 0.2×(200−100)=20; LP 180/100 = **1.80** | 1.8 ±0.01 | YES |
| Q8 | mc | Power-law → ceiling question → index 2 | 2 | YES |
| Q9 | numeric | pref 18.773; catch-up 4.693; +0.2×56.534 → **16.0** | 16 ±0.1 | YES |
| Q10 | mc | Stem IRRs check out (25.74/21.71); neither measure decides alone → index 3 | 3 | YES |

Q7's explain-text alternatives also verified: carry on proceeds = £40m; carry over invested = £24m.
MC hygiene (all 10 questions): patterns length == choices length (4), `null` exactly at the answer
index, answers in range. MC key positions across the quiz: 1, 1, 0, 2, 3 — varied. All pattern tags
(`conditions-ignored`, `algebra-slip`, `compounding-convention`, `notation-misread`,
`causal-misinterpretation`, `probability-misinterpretation`, `units-scaling`) exist in
`data/mistake-patterns.js`. Existing Q1–Q5 keys spot-checked (30; 26.92 = 700/26; mc 1; 41.42; mc 1)
— consistent with the record's byte-untouched claim. Quiz JSON parses; 10 questions; quiz id present
in `docs/id-baseline.json`.

## 5. Provenance — verbatim byte-match (entity-decoded, whitespace-normalised)

All nine quoted strings match `docs/repair/research-y3-econ-b.md` §7 exactly, and appear in the hub
exactly: the five content bullets, the preamble "Topics will include:", LO2 (full sentence), LO3, and
the one-sentence module description. Ordinal claims correct (L4→bullet 1, L5→bullet 3, L6→selection
half of bullet 4, L7→bullet 5). Problem-set claims true of `data/assessments.js`: PS Q2 uses the same
stylised numbers (targets +20%, acquirers 0 to −1%, combined ≈+2%); Q3(e) is the 1-mark ESG part;
Q4(c) is exit routes + timing; Q5 works DPI/TVPI/PME. `officialProvenance` in
`data/curriculum-research.json` agrees with every hub claim: 5 published content items,
non-exhaustive "Topics will include:", "synergies" unsupported in official text, handbook p38,
10 editorial checklist rows.

## 6. Coverage truth (`data/coverage.js`)

All seven C-MA-touched entries verified against the file — every cited number, section, quiz item
and PS reference exists and matches: `economic-role-of-ma`, `winners-and-losers-in-ma`,
`pe-and-vc-in-the-economy`, `venture-capital-and-esg`, `screening-pe-investments`, `exit-strategies`,
`deal-rationales-and-synergies`. No overstatement found. The `venture-capital-and-esg` entry itself
discloses the qualitative nature and the partially_taught alternative; verifier judgment: with
mechanisms, an explicit limitations block and interpretation practice with solution,
`substantively_taught` is defensible for a topic Imperial itself couples qualitatively to bullet 3 — OK.

## 7. Links, structure, KaTeX

- Internal links in the scoped additions resolve (`industrial-organisation.html` ×2; no other new links).
- HTML tag balance: div/details/summary/ul/ol/li/p/h2/h3/table/thead/tbody/tr/td/th/script/label/strong/em all matched.
- KaTeX: 233 `\(` = 233 `\)`; `$$` count even (6); no `\[`/`\]`; no raw `<`/`>` inside any math span
  (new math uses `\lt`; pre-existing spans use entities).

## 8. Honesty checks

- Learning-order paragraph's claims are TRUE of the file: exactly Core lessons 1–7 in order;
  arc mapping 4,1 then 5,2,6,7,3 matches the bullets; "every published content bullet now has taught
  hub coverage" verified (1→L4, 2→L1, 3→L5, 4→L2+L6, 5→L7).
- All four new lessons carry the verbatim-bullet provenance line and "Authored in the August 2026
  repair batch (C-MA); pending independent verification"; muted C-MA labels present on the new
  definitions, formula rows and common-mistakes entries.
- Enrichment labelled (L4 practice Q1 "Enrichment example illustrating LO2's 'viability of reasons'").
- Group project handled honestly (existing individual applied case study as the platform's rehearsal;
  assessment text flags platform conventions as non-Imperial).

## 9. Findings

1. **OK (observation, no action).** The landed provenance paragraph says "two rows anchored in
   published learning outcomes rather than the content list" while the research doc also treats
   `deal-rationales-and-synergies` as LO2-anchored; the paragraph discloses exactly this in its next
   sentence ("the anchored half of that row is LO2's 'reasons for undertaking M&A deals'"), so no
   reader is misled. Pre-existing G8 text, outside the authored additions.
2. **MINOR (no action).** L4's illustration yields +2.5% combined vs the stylised +2%; the text
   itself flags the dependence on illustrative sizes. Convention-level, self-disclosed.
3. Everything else: **OK**. No CONFIRMED_DEFECT anywhere in scope.
