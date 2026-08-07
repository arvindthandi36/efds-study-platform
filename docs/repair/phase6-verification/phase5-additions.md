# Independent verification — scope: phase5-additions

Verifier: independent (did not author the material). Date: 2026-08-08.

Scope:
(a) The LESSON 10 question (Q15) of the Corporate Finance and Capital Markets cumulative
module test in `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js`;
the mark-scheme totals (43 marks over 15 questions); the hub bullet's claim in
`content/year-2/corporate-finance-and-capital-markets.html`; distinctness of Q15's numbers
from every `y2-cf-l10-check` item.
(b) The new practice question + solution in Core lesson E of
`content/year-3/economics-and-finance-of-climate-change.html` — the annuitisation chain.

Verdict: **DEFECTS_FOUND** — one confirmed defect, in `data/coverage.js` (a stale
hubEvidence claim contradicted by the scoped addition). All scoped arithmetic, the mark
scheme, the hub bullet, the distinctness claim and the annuitisation chain are correct.

---

## Protocol disclosure

My very first structural grep on the assessments file (pattern `LESSON|lesson`)
unintentionally displayed Q15's `explain` line before the blind solve, because the word
"lessons" occurs inside that explanation's closing sentence. I then performed the blind
solve anyway (the stem is a one-line deterministic computation with no answer choices to
be primed by), and both blind solves below were executed with python3 from the extracted
stem only. Disclosed for honesty; no practical effect on the verification.

## 1. Blind quiz solves (2 attempted, 2 agreed, 0 disagreed)

### Q15 (module test, LESSON 10) — numeric, no choices
Stem extracted by script with answer/explain masked (file lines 105–108).
Blind solve: FCF = EBIT(1−τ) + D − Capex − ΔNWC = 120,000×0.75 + 30,000 − 45,000 − 15,000
= 90,000 + 30,000 − 60,000 = **£60,000** (python3).
Stored: `answer: 60000, tolerance: 1` → **AGREES**. Explain chain (90,000; +30,000;
−60,000; £60,000) recomputed — every intermediate correct. Type `numeric` with a single
`pattern: "algebra-slip"` (patterns-array checks not applicable to numeric items).

### Lesson E practice question (peatland) — worked answer in `<details>`
Stem extracted (climate file lines 191–194) with the solution (lines 195–197) masked.
Blind solve: AF₃₀ = (1 − 1.05⁻³⁰)/0.05 = **15.3725** (4 d.p.); 2400/15.3725 = **£156.12**
per hectare per year; 156.12/5 = **£31.22/t**. Merit order at £90/t: peatland (≈£31/t)
enters, below point-source (≈£70/t, also enters); DAC (≈£300/t) does not. Quality risks:
permanence, additionality, land opportunity cost.
Stored solution: identical on every figure and every ordering claim → **AGREES**.
Rounding convention checked both ways: dividing by the full-precision factor and by the
printed 4-d.p. factor both give 156.12 and 31.22.

## 2. Numeric recomputation (63 checks, 0 wrong)

All with python3, from first principles.

### Scope (a) core
| Claim | Recomputed | Printed | Verdict |
|---|---|---|---|
| Q15 after-tax EBIT | 90,000 | 90,000 | OK |
| Q15 after add-back | 120,000 | 120,000 | OK |
| Q15 capex+ΔNWC | 60,000 | 60,000 | OK |
| Q15 FCF | 60,000 | 60,000 | OK |
| Question count | 15 | "15 questions" | OK |
| 3-markers (Q1–8, Q10–13, Q15) | 13 questions | as listed | OK |
| 2-markers (Q9, Q14 — the two MC items) | 2 questions | as listed | OK |
| Total 13×3 + 2×2 | 43 | "43 marks" | OK |
| Sum of `[n marks]` heads in explains | 43 (3,3,3,3,3,3,3,3,2,3,3,3,3,2,3) | markScheme | OK — the two agree |
| Hub bullet: minutes | estMinutes 90, timeLimitMin 90 | "90 minutes" | OK |
| Hub bullet: questions/mode | 15, mode "exam" | "15 questions in exam mode" | OK |
| Hub bullet: "samples all ten lessons" | L1(Q1) L2(Q2,3) L3(Q4,5) L4(Q6) L5(Q7) L6(Q8) L7(Q9) L8(Q10) L9(Q11–13, Q14 proof) L10(Q15) | claim | OK — TRUE |

Containing-test insurance (all 13 numeric answers of the module test recomputed): Q1
9.380690→9.3807; Q2 275.339125→275.3391; Q3 1840.021763→1840.0218; Q4 102.775091→102.7751;
Q5 3.809524→3.8095; Q6 13.740451→13.7405; Q7 0.941176→0.9412; Q8 1→1; Q10 0.811899→0.8119;
Q11 12.45→12.45; Q12 8.764706→8.7647; Q13 640,000→640000; Q15 60,000→60000. All within
stated tolerances. 0 wrong.

### Distinctness from y2-cf-l10-check (claim in file header and implied by Phase 5)
`y2-cf-l10-check` (lesson-10 file, lines 166–200; JSON parses, 4 items):
- Item 1 (numeric): EBIT 150, τ 20%, dep 40, capex 70, ΔNWC 10 → 80 (recomputed: 80.0 ✓).
  No parameter or answer shared with Q15 (120,000 / 25% / 30,000 / 45,000 / 15,000 → 60,000).
- Item 2 (MC, interest exclusion): no numbers.
- Item 3 (numeric): FCF 60, g 2%, WACC 8% → EV 1,000 (recomputed: 1000.0 ✓). No overlap.
- Item 4 (MC, blanket WACC): mentions 6.8% and 12% only — no overlap.
**Distinctness claim TRUE of every item.**

### Scope (b) core
| Claim | Recomputed | Printed | Verdict |
|---|---|---|---|
| AF₃₀ = (1−1.05⁻³⁰)/0.05 | 15.372451 | 15.3725 | OK |
| 2400/AF₃₀ | 156.1234 (156.1233 via 4-d.p. factor) | £156.12 | OK |
| Cost/tonne 156.12/5 | 31.2247 (31.2247 full-precision) | £31.22 | OK |
| Merit order: 31.22 < 70 < 90; 300 > 90 | ordering holds | (b) statements | OK |
| Lesson E worked forestry AF₂₅ | 14.093945 | 14.0939 | OK |
| 1000/AF₂₅ | 70.9525 | £70.95 | OK |
| 70.95/8 | 8.8691 (8.8688 via printed 70.95) | £8.87 | OK |

### Hub-file sweep (insurance on the scoped file; 29 further checks, all OK)
Fisher separation 9.09/109.09/209.09; T-bill 4.87% (0.012146 × 4.010989) and practice
4.93% (0.049315); CIP 1.2262 ($1.2875 leg) and practice 1.2755; tangency example
(0.00048/0.00096 → 1/3, 2/3; μ 6%; σ² 0.010667; σ 10.33%; Sharpe 0.387; w 0.484 → 3.94%;
w 1.45); hub practice solutions (5/13, 5.154%, 0.005917 + 0.003787, 9.851%, 0.320; 1.523,
6.80%). Zero discrepancies.

## 3. Code runs

- The one runnable block in the scoped files: the climate page's pyrunner (lines 344–353).
  Extracted and executed with python3 — output matches the `expected-output` block
  **byte-for-byte** (3 lines: 5000.0 / 4166.7 / 2500.0). The prose check beneath it
  (75×2=150; 300−150=150; 150/0.06=2,500; threshold 300/2=150) is arithmetically correct.
- `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js`: no runnable
  examples; structural validation done via python parsing (below). The exam object is
  present in the built aggregate `data/assessments.js` (test title found; Q15 stem found),
  so the hub bullet's pointer to the assessments page is true of the built artifact.

## 4. Structure, links, KaTeX

- Quiz JSON: all four `application/json` blocks across the three files parse
  (hub quiz-1: 6 q; hub quiz-2: 6 q; climate confidence check: 8 q; y2-cf-l10-check: 4 q).
- MC structural checks (containing test): Q9 and Q14 each have 4 choices, in-range answer,
  patterns length 4, `null` at the answer index. (Both key at index 0 — see MINOR-2.)
- HTML tag balance: clean on all three files (no mismatches, no unclosed tags).
- KaTeX: `\( \)` counts balanced (hub 187/187; climate 232/232; lesson-10 72/72);
  `$$` counts even; no `\[ \]` delimiters anywhere; no raw `<`/`>` inside math in any
  scoped addition (Q14's choice correctly uses `&lt;`). Out-of-scope raw-`<` instances
  noted as MINOR-3.
- Links: the scoped hub bullet's section links to `../../assessments.html` — resolves.
  Neither scoped addition introduces any other link.

## 5. Provenance and honesty

- Neither scoped addition presents a verbatim quote, so nothing to byte-match; diligence
  check anyway: Core lesson E's provenance quote "The Economics of Emissions Mitigation
  and Carbon Capture (incl. natural)" matches `docs/repair/research-y3-econ-b.md` line 314.
- Honesty labels present on both additions: Q15's explain ends "(Question added in the
  August 2026 repair batch, Phase 5 assessment check, so the test samples all ten
  lessons.)"; the peatland question carries "(Added in the August 2026 repair batch
  (Phase 5 assessment check); pending independent verification.)".
- The markScheme labels the 70/60/50/40 bands as "this platform's conventions, not
  Imperial grade boundaries" — correct honesty framing.
- File-header claims checked: "samples all TEN lessons in order" TRUE (lesson labels
  non-decreasing 1,2,2,3,3,4,5,6,7,8,9,9,9,[MM proof],10); "distinct numbers from every
  y2-cf-l10-check item" TRUE (section 2); "the per-question mark allocation is carried at
  the head of each explanation as well as in the markScheme field below — the two agree"
  TRUE at the per-question-total level (see MINOR-1).

## 6. Coverage truth (data/coverage.js)

- No coverage entry mentions the cumulative module test, Q15, or the peatland question by
  name (grep: 0 hits for "cumulative", "module test", "Q15", "peatland").
- `y3-economics-and-finance-of-climate-change/carbon-capture` (line ~1734): hubEvidence
  describes Core lesson E and then claims **"No practice question or quiz item — the
  thinnest of the six new sections."** This is now FALSE of the file: lesson E contains a
  practice question with a full solution (climate file lines 191–197), added by the very
  Phase 5 batch under verification. → CONFIRMED_DEFECT below.
- CF-module coverage entries make no claims about my scoped content (they describe
  lesson 10 and the hub core-topic sections, which are other phases' scopes); nothing
  overstated with respect to this scope.

---

## Findings

### CONFIRMED_DEFECT 1 — stale coverage claim contradicted by the scoped addition
- File: `data/coverage.js`, entry `"y3-economics-and-finance-of-climate-change/carbon-capture"` (hubEvidence, line ~1735).
- Wrong text: `No practice question or quiz item — the thinnest of the six new sections.`
- Why wrong: `content/year-3/economics-and-finance-of-climate-change.html` lines 191–197
  now contain a Core lesson E practice question (peatland: £2,400/ha, 5 tCO₂/ha/yr, 30
  years, 5% → £156.12/ha/yr, £31.22/t) with a full worked solution.
- Proposed fix (old → new), inside the hubEvidence string:
  - old: `No practice question or quiz item — the thinnest of the six new sections.`
  - new: `Practice question (peatland: £2,400/ha, 5 t/ha/yr over 30y at 5% → £156.12/ha/yr, £31.22/t) + solution added in the August 2026 repair batch (Phase 5 assessment check); still no quiz item.`

### MINOR 1 — sub-mark wording differs between markScheme and explanations (no action)
The markScheme describes every 3-mark question generically as "1 method mark for the
correct formula…, 1 method mark for the substitution, 1 accuracy mark…", while the
explanations allocate by computation stage (Q15: "1 for after-tax EBIT, 1 for the
depreciation add-back, 1 for netting capex and the working-capital increase"). Totals
agree everywhere (43/43), which is what the header's "the two agree" most naturally
asserts; the sub-splits are different decompositions of the same 3 marks. Style only.

### MINOR 2 — both MC keys in the module test sit at index 0 (out of scope, no action)
Q9 and Q14 (the only MC items; both pre-existing, not Phase 5 additions) both key answer
0. With only two MC items this is a weak signal, but a future edit could vary positions.

### MINOR 3 — raw `<` inside math outside the scoped additions (no action for this scope)
- climate file line 234 (Lesson H solution): `\(<\)`;
- lesson-10 file lines 60 and 71 (`g<\text{WACC}` in display/inline math) and line 189
  (inside quiz JSON, HTML-inert).
All are HTML-parse-safe (`<` followed by a non-letter is text), and the JSON one never
touches the HTML parser, but house style elsewhere uses `&lt;` (e.g. hub lines 180, 199).
Pre-existing, outside this scope; flagged for whichever scope owns those files.

### OK — everything else
Q15 (blind-solved, agrees; chain verified), mark scheme totals (43 over 15, allocation
consistent), hub bullet (all four claims true), distinctness from every y2-cf-l10-check
item (true), peatland annuitisation chain (blind-solved, agrees, rounding-stable),
forestry worked chain, pyrunner (byte-identical output), quiz JSON, tag balance, KaTeX,
links, honesty labels, provenance.
