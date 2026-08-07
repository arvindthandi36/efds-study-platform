# Phase 6 independent verification — fe-core-lesson-4

**Scope:** Core lesson 4 ("Factor structure and time-series properties of the SDF") of
`content/year-3/financial-engineering-and-stochastic-calculus.html` (lines 220–264), its two quiz
questions (the two most recent hub-quiz additions: Q6 numeric, Q7 MC), the two lesson-4
formula-table rows ("Affine SDF ⇔ beta model", "Conditional HJ bound"), the two lesson-4 key
definitions, the restored topic-list row (line 99) and the two provenance notes (lines 91, 221).

**Verifier independence:** this pass did not author any of the material; it recomputed every
number from first principles with python3 *before* reading the prior repair record
(`docs/repair/phase3-G5-G6.md` §4/§7), then compared. Read-only on all platform content; the only
file written is this report.

**Sequencing disclosure:** protocol step 1 (read the scoped file end to end) necessarily exposed
the stored quiz keys before the blind-extraction script ran. The quiz solves below were
nevertheless computed independently from stems alone with python3; both are one-step calculations
whose answers do not admit anchoring ambiguity.

**Verdict: CLEAN — 0 confirmed defects, 1 minor observation (adjacent data file, no action
required in scoped content).**

---

## 1. Numeric recomputation (all with python3, from the page's stated inputs)

### Worked example 1 (a=0.97, b=−2.5, E[f]=0.06, σ(f)=0.18)

| Page claim | Recomputed | Verdict |
|---|---|---|
| R_f = 1/0.97 = 1.030928 | 1.0309278350 | OK |
| net rate 3.093% | 3.0927835% → 3.093% | OK |
| Var(f) = 0.0324 | 0.0324 | OK |
| λ = −R_f·b·Var(f) = 0.083505 | 0.0835051546 | OK |
| β=1 premium 8.351% | 8.3505154% → 8.351% | OK |
| β=0.5 premium 4.175% | 4.1752577% → 4.175% | OK |
| σ(m) = 2.5×0.18 = 0.45 | 0.45 | OK |
| σ(m)/E[m] = 0.463918 | 0.4639175258 | OK |
| factor Sharpe 0.06/0.18 = 0.3333 (inside bound) | 0.333333; 0.3333 < 0.4639 | OK |
| reverse b = −0.06/(1.030928×0.0324) = −1.796296 | −1.7962962963 | OK |

### Worked example 2 (calm m∈{0.92,1.02}, turbulent m∈{0.82,1.12}, equal probs, regimes 50/50)

| Page claim | Recomputed | Verdict |
|---|---|---|
| conditional means both 0.97 | 0.97 / 0.97 | OK |
| risk-free 3.093% both regimes | 3.0927835% | OK |
| conditional σ 0.05 / 0.15 | 0.05 / 0.15 | OK |
| conditional bounds 0.051546 / 0.154639 | 0.0515464 / 0.1546392 | OK |
| bound "triples" | ratio exactly 3.000 | OK |
| unconditional E[m] = 0.97 | 0.97 | OK |
| Var(m) = ¼(0.0025+0.0025+0.0225+0.0225) = 0.0125 | dev² terms 0.0025/0.0025/0.0225/0.0225; Var 0.0125 | OK |
| σ(m) = 0.111803 | 0.1118033989 | OK |
| unconditional bound 0.115261 | 0.1152612360 | OK |
| "between the two conditional bounds" | 0.051546 < 0.115261 < 0.154639 | OK |
| "accept any strategy with Sharpe up to 0.115" | bound 0.1153 | OK |
| turbulent bound "a third higher" than unconditional | ratio 1.3416 (≈34% higher) | OK (fair rounding) |

### Practice Solution 1 (a=0.96, b=−3, σ(f)=0.20)

| Page claim | Recomputed | Verdict |
|---|---|---|
| R_f = 1.041667, net 4.167% | 1.0416667; 4.1666667% | OK |
| Var(f)=0.04; λ = 0.125 (12.5%) | 0.04; 0.125 | OK |
| β=0.8 excess = 0.10 (10%) | 0.100 | OK |

### Practice Solution 2 (λ=0.07, Var(R_m)=0.04, gross R_f=1.02)

| Page claim | Recomputed | Verdict |
|---|---|---|
| a = 1/1.02 = 0.980392 | 0.9803922 | OK |
| b = −0.07/(1.02×0.04) = −1.715686 | −1.7156863 | OK |
| σ(m) = 0.343137 | 0.3431373 | OK |
| σ(m)/E[m] = 0.35 | 0.3500000 (exact: ratio = λ/σ(R_m)) | OK |
| market Sharpe 0.07/0.20 = 0.35, equality | 0.35; equality confirmed, |ρ|=1 mechanism correct | OK |

### Practice Solution 3 (two-regime interpretation)

| Page claim | Recomputed | Verdict |
|---|---|---|
| unconditional bound "0.1153" | 0.11526 → 0.1153 | OK |
| turbulent demand "0.1546" | 0.15464 → 0.1546 | OK |
| candidate SDF vol 0.12/0.97 passes unconditional, fails turbulent | 0.12371: ≥0.11526 yes; <0.15464 yes | OK |

### Formula-table rows (symbolic verification)

- **Affine SDF ⇔ beta model** row: from 1 = a·E[R] + b·Cov(f,R) with R_f = 1/a,
  E[R] − R_f = −R_f·b·Cov(f,R) = β·λ with β = Cov(R,f)/Var(f), λ = −R_f·b·Var(f);
  reverse b = −λ/(R_f·Var f). Derivation checked line by line — OK.
- **Conditional HJ bound** row: |E_t[R^e]|/σ_t(R^e) ≤ σ_t(m)/E_t[m]; scaled-payoff note
  E[m·z_t·R] = E[z_t] follows from E_t[mR]=1 by iterated expectations — OK.
- Sign-logic sentence in the formal box (good-news factor ⇒ b<0 ⇒ λ>0) — OK.
- Key definitions "Factor structure of the SDF" and "Time-series properties of the SDF"
  (lines 271–272) consistent with the derivations above — OK.

**Numbers checked: 44. Wrong: 0.**

## 2. Runnable code blocks

None exist in scope. The hub file loads `js/pyrunner.js` but contains no `<pre>`, pyrunner,
or interactive code blocks (verified by grep). Nothing to execute.

## 3. Blind quiz solves (scoped: the two most recent additions, Q6 and Q7)

- **Q6 (numeric).** Stem: affine SDF a=0.98, b=−2, σ(f)=0.15; compute σ(m)/E[m] to 3 d.p.
  Independent solve: |−2|×0.15/0.98 = 0.306122 → **0.306**. Stored key 0.306, tolerance 0.002 —
  **agree**. Tolerance check: the named distractor 0.300 (forgetting ÷E[m]) is outside the
  tolerance band (|0.300−0.306| = 0.006 > 0.002), and a signed-b answer (−0.306) is also
  excluded. Explanation text arithmetic (0.30/0.98) verified. OK.
- **Q7 (MC).** Stem: conditional mean of SDF equal across regimes, conditional vol doubled in
  crisis. Independent solve: R_{f,t} = 1/E_t[m] unchanged; conditional HJ ceiling
  σ_t(m)/E_t[m] doubles; nothing forces return vol to double → choice index **2**. Stored key 2 —
  **agree**. Explanation verified. OK.
- **Patterns/structure (whole quiz, 7 questions):** JSON parses; every MC `patterns` array has
  length == choices length, `null` exactly at the answer index, answers in range
  (Q2: 1, Q4: 1, Q7: 2 — key positions varied; the scoped addition placed its key at a new
  index). Numeric questions carry single `pattern` strings per platform convention. OK.

**Solves attempted: 2. Agreed: 2. Disagreed: 0.**

## 4. Provenance

- Line 221 quote «"Factor Structure and Time-Series Properties"» byte-matches
  `docs/repair/research-y3-quant.md` (lines 122, 129, 385) and
  `docs/repair/provenance-y3-quant.md` (lines 62, 77). Attribution "(Year 3 Programme Handbook
  2025-26, p.37)" matches `officialProvenance.handbookLocation` ("…p37") in
  `data/curriculum-research.json`. OK.
- Line 91 claim "five grouped headings with roughly fourteen named sub-topics … p.37" matches
  `officialProvenance.topics.nonExhaustiveWording` ("5 grouped headings with ~14 named
  sub-topics (Handbook p37)") and the research doc's 5-heading listing (research-y3-quant.md
  §4.2; sub-topics named under headings 1, 2 and 4 total 14). OK.
- The coverage note's citation "research-y3-quant.md 4.2/8.4" resolves: §4.2 ("New official
  detail not in the saved record") and §8.4 ("Financial Engineering — one genuinely absent
  official topic") both exist and describe exactly this gap. OK.
- `officialProvenance.topics.slugsWithNoSupportInOfficialText` records the 7 August 2026 repair
  and the "pending independent verification" status — consistent with the page and coverage
  labels. OK.

## 5. Coverage truth (`data/coverage.js`, key `…/factor-structure-time-series-properties`)

Every hubEvidence claim checked against the file and found TRUE:
affine-SDF⇔beta both directions (formal box, line 228); conditional HJ bound (line 230);
"lambda 0.083505 from a=0.97, b=−2.5, sigma_f=0.18" (line 236, recomputed); two-regime bounds
"0.051546/0.154639 vs unconditional 0.115261" (lines 242–243, recomputed); "interpretation and
limitations" section (line 244); "routine+transfer+interpretation practice with verified
solutions" (lines 248–250, three labelled questions + three solutions); "2 confidence-quiz
questions" (Q6, Q7). Status `substantively_taught` is not an overstatement; the note honestly
retains "pending independent verification". OK.

## 6. Links and structure

- Internal links in the scoped additions: none exist (grep over lines 220–264 returns no href),
  so nothing to resolve. OK.
- HTML tag balance on the scoped file: parser pass clean, no unclosed/mismatched tags. OK.
- Quiz JSON parses (7 questions). OK.
- KaTeX in scope: 119 `\(`…`\)` pairs balanced; 2 `$$` display blocks (4 delimiters, even); no
  `\[ \]` delimiters anywhere in the file; no raw `<` or `>` inside math (comparisons use
  `&lt;`/`&gt;`, e.g. line 228). Whole-file counts also balanced (446/446 inline, 22 `$$`). OK.
- Platform checkers (read-only): `tools/check.py` — QC clean, 221 files, 195 quizzes, one
  advisory in an Econometrics 2 lesson outside this scope; `tools/check_coverage.py` — clean,
  386 topics. OK.

## 7. Honesty

- The section is labelled "authored in the August 2026 repair batch … pending independent
  verification" on the page (line 221), in the coverage note, and in phase3-G5-G6.md §6 —
  consistent everywhere. OK.
- Line 51's "four core mini-lessons" claim matches the four Core lesson sections present. OK.
- Line 99's checklist title byte-matches the `topics[]` title in curriculum-research.json. OK.
- No claimed coverage overstates what exists; the platform's teaching decomposition is labelled
  as the platform's (line 91). OK.

## 8. Comparison with prior same-programme checks (read only AFTER recomputation)

`docs/repair/phase3-G5-G6.md` §4 and §7 report the same values this pass computed independently
(R_f 1.030928, λ 0.083505, bounds 0.463918 / 0.051546 / 0.154639 / 0.115261, solutions
1.041667 / 0.125 / 0.10 and 0.980392 / −1.715686 / 0.35, quiz 0.306122, MC index 2). Full
agreement; no number was taken on trust from that record. That record itself notes it "does not
discharge the independence requirement" — this pass, run outside the repair programme's
authoring sessions and against the live tree, is the independence-discharging check.

## 9. Findings

1. **MINOR (adjacent data file, outside strict content scope, no scoped-content action):**
   `data/curriculum-research.json`, module BUSI60050,
   `officialProvenance.topics.nonExhaustiveWording` still says "the saved 12 flat topics are a
   decomposition of it", while the saved list now has 13 flat topics
   (`recordedSlugCount: 13`; the 13th slug was added in the August 2026 repair, as the adjacent
   `slugsWithNoSupportInOfficialText` field itself records). The stale count is a snapshot of
   the pre-repair research report (cited "report 5.2") left in present tense. Suggested fix if
   a maintenance pass touches this file:
   old: "the saved 12 flat topics are a decomposition of it"
   new: "the saved flat topics (13 since the August 2026 repair) are a decomposition of it".
   No scoped page or quiz content is affected; the two authoritative numeric fields in the same
   block are correct.
2. **All other checks: OK.** No CONFIRMED_DEFECT anywhere in scope.

**Overall: the Core lesson 4 additions pass independent verification. The
"pending independent verification" labels on line 221 of the hub, in the coverage note, and in
the provenance JSON may now be updated by a maintenance pass to cite this report.**
