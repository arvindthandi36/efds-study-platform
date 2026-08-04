# A6 fixes — scope: corporate-finance-additions

Applied by the fix-application agent from
`scratchpad/fixbriefs/corporate-finance-additions.md`.
All edits were made in `data/parts/` sources or `content/`; **no generated file
(`data/generated.js`, `data/assessments.js`) was touched**, and `tools/build.py`
was **not** run (the orchestrator runs it once at the end).

Files edited (3):

| File | Lines before | Lines after |
| --- | --- | --- |
| `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js` | 101 | 104 (+3, comment header only) |
| `data/parts/module-y2-corporate-finance-and-capital-markets.qbank.js` | 247 | 247 |
| `content/year-2/corporate-finance/lesson-09-payout-capital-structure.html` | 626 | 626 |

Every anchor was grepped before editing and confirmed to occur **exactly once**
in its file.

---

## A6-CORPOR-001 — markScheme mark allocation off by one question

**File:** `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js`
(`markScheme`, line 20 before / line 23 after)

Two replacements in the same string. En dashes are U+2013 in both old and new.

**Old (1):**
```
Q1–Q9 and Q11–Q13 are 3 marks each
```
**New (1):**
```
Q1–Q8 and Q10–Q13 are 3 marks each
```

**Old (2):**
```
Q10 and Q14 are 2 marks each
```
**New (2):**
```
Q9 and Q14 are 2 marks each
```

**Verification:** re-read line 23. Both new strings present, both old strings
absent (`grep -c` = 0). Dash codepoints in `Q1–Q8 and Q10–Q13` confirmed as
`0x2013, 0x2013` via python3. The clause now matches the per-question
`[n marks:]` tags in the explanations: Q1–Q8 = 3, Q9 = 2 (mc, data snooping),
Q10 = 3 (Sharpe numeric), Q11–Q13 = 3, Q14 = 2. Total unchanged at
12 × 3 + 2 × 2 = 40. No id, answer index or number outside the brief was
touched.

---

## A6-CORPOR-002 — Q4 distractor value (face-value omission)

**File:** `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js`
(Q4 `explain`, line 46 before / line 49 after)

**Old:**
```
gives 13.3502
```
**New:**
```
gives 13.8755
```

**Verification:** re-read line 49; the sentence now reads "Forgetting to add the
face value to the final coupon gives 13.8755, a magnitude error…". Confirmed
arithmetically: `5/1.04 + 5/1.04**2 + 5/1.04**3 = 13.875455` → 13.8755 at 4 dp.
`13.3502` no longer occurs anywhere in the file. Keyed `answer: 102.7751` and
`tolerance: 0.01` untouched.

---

## A6-CORPOR-002b — Q4 third PV term

**File:** `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js`
(same `explain` string and same line as 002)

**Old:**
```
+93.342518=102.7751
```
**New:**
```
+93.344618=102.7751
```

**Verification:** re-read line 49; the worked line is now
`=4.807692+4.622781+93.344618=102.7751`. Confirmed:
`105/1.04**3 = 93.344618` at 6 dp, and the three displayed terms now sum to
`102.775091` → the displayed and keyed 102.7751. The total `102.7751` was
deliberately **not** touched (it is correct and grades the answer).
`93.342518` no longer occurs in the file.

Note: the brief for both 002 and 002b instructed a rebuild / a parallel hand-edit
to `data/assessments.js:4936`. Per the hard rules that instruction was **not**
followed: `data/assessments.js` is auto-generated and the orchestrator rebuilds.

---

## A6-CORPOR-003 — Q6 correlation-for-covariance distractor

**File:** `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js`
(Q6 `explain`, line 56 before / line 59 after)

**Old:**
```
gives 12.9%
```
**New:**
```
gives 12.6548%
```

**Verification:** re-read line 59; the sentence ends "…is the classic slip and
gives 12.6548%." Confirmed: `sqrt(16 + 144 + 2·0.4·0.6·0.3) = 12.654801` →
12.6548%. Keyed `answer: 13.7405` and `tolerance: 0.01` untouched. The edited
span sits in plain prose with no quotes, backslashes or KaTeX delimiters.

---

## A6-CORPOR-004 — Q12 D/E-as-D/V distractor

**File:** `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js`
(Q12 `explain`, line 87 before / line 90 after)

**Old:**
```
would give 8.35%
```
**New:**
```
would give 6.185%
```

**Verification:** re-read line 90; the sentence reads "Using \\(D/E\\) directly
as \\(D/V\\) is the most common slip and would give 6.185%; omitting
\\((1-\\tau)\\) … gives 9.3824%." Confirmed: `0.3(12.45) + 0.7(5)(0.7) = 6.185`
exactly. The sibling distractor 9.3824% and the keyed `answer: 8.7647`,
`tolerance: 0.02` were left alone.

---

## A6-CORPOR-005 — Q2 simple-discounting divisor

**File:** `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js`
(Q2 `explain`, line 36 before / line 39 after)

Literal file bytes (double-backslash JS-string form) shown:

**Old:**
```
\\(1.08\\times3\\)
```
**New:**
```
\\(1+0.08\\times3\\)
```

**Verification:** re-read line 39; the clause now reads "discount the year-3 flow
by \\(1+0.08\\times3\\) rather than \\(1.08^{3}\\), which is simple rather than
compound discounting and gives 483.87 for that term." Confirmed:
`600/(1+0.08*3) = 483.870968` → the quoted 483.87. The double-backslash form
`\\(` / `\\)` and `\\times` is preserved exactly (this is a JS string literal,
not HTML). `483.87` was not touched. Keyed `answer: 275.3391` untouched.

---

## A6-CORPOR-006 — false "distinct in every question" header claim

**File:** `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js`
(block comment, lines 3–5 before / lines 3–8 after). Comment-only; zero runtime
effect.

**Old:**
```
   upgrade, batch A3). Distinct in every question from
   y2-corporate-finance-and-capital-markets-exam, ...-ps1, ps-tvm-bonds,
   ps-portfolio-capm and every lesson quiz: this test samples all NINE
```
**New:**
```
   upgrade, batch A3). Distinct in every question from
   y2-corporate-finance-and-capital-markets-exam, ps-tvm-bonds and
   ps-portfolio-capm. Three items are deliberate repeats: Q4 is the ...-ps1
   Q2(a) bond (same 5%/3yr/4% parameters, same 102.7751), Q9 restates
   y2-cf-l07-check Q5 and Q14 restates y2-cf-l09-check Q3. This test samples
   all NINE
```

**Verification:** re-read lines 1–14. The replacement sits wholly inside the
opening `/* … */` block comment; the comment still opens at line 1 and closes at
line 14 with `*/`, and the block-comment scan below reports no unterminated
comment. Q4/Q9/Q14 themselves were **not** re-scenarioed, per the brief. The
companion markScheme correction named at the end of this defect is the same edit
as A6-CORPOR-001 and was applied once, there.

I used the brief's primary wording ("Three items are deliberate repeats:") rather
than the parenthetical alternative, since determining authorial intent is
re-litigation. See OBSERVATION 1.

---

## A6-CORPOR-008 — interview item attaches 10.59% to the wrong gearing

**File:** `data/parts/module-y2-corporate-finance-and-capital-markets.qbank.js`
(line 176, `explain` of the "Debt is cheaper than equity" interview item)

**Old:**
```
to 10.59% at that gearing
```
**New:**
```
to 10.59% at the benchmark's £4,000,000 of debt, where the taxed debt-equity ratio is 8/9
```

**Verification:** re-read line 176. The sentence now reads "With a 25% tax rate
the WACC does fall — to 10.59% at the benchmark's £4,000,000 of debt, where the
taxed debt-equity ratio is 8/9 — but the model that produces the fall…". The
surrounding em dashes (U+2014) are intact on both sides. The inserted text
contains an apostrophe inside a **double**-quoted JS string, which needs no
escaping, and no backslash or brace; the brace/quote balance check below passes.
The preceding no-tax sentence (D/E = 2/3, r_E 12% → 16%, WACC 12%) was left
unchanged, as it is correct. `answer: 0` untouched.

Per the hard rules, the brief's "rerun tools/build.py" instruction was not
followed and `data/generated.js:5530` was left for the orchestrator's build.

---

## A6-CORPOR-009 — y2-cf-l09-check Q5 explanation: interest as a cause of EPS rise

**File:** `content/year-2/corporate-finance/lesson-09-payout-capital-structure.html`
(line 585, `"explain"` of the debt-funded-buyback mc item)

**Old:**
```
and because interest is subtracted from a smaller equity base
```
**New:**
```
even though interest is now subtracted from the earnings
```

**Verification:** re-read line 585. The clause now reads "EPS rises because the
denominator shrank even though interest is now subtracted from the earnings; the
equity is riskier, so the market applies a lower multiple…". The inserted text
contains no `"`, no backslash and no `<`, so the embedded JSON quiz block is
unaffected; the trailing `;` and the rest of the sentence are unchanged.
Per the brief, choice 0's "falls by the same proportion that EPS rose" was
deliberately **left alone** (see OBSERVATION 2), as were `"answer": 0` and the
`patterns` array.

---

## Post-edit structural checks

`node` is not installed in this environment, so a python3 tokenizer-based scan
(skips string literals and comments, tracks `{}`, `()`, `[]`, string termination
and comment termination) was run on both edited `.js` files:

```
data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js
  -> balances {'{': 0, '(': 0, '[': 0}  instr=None  comment=None
data/parts/module-y2-corporate-finance-and-capital-markets.qbank.js
  -> balances {'{': 0, '(': 0, '[': 0}  instr=None  comment=None
```

All delimiters balance, no string or block comment is left open. The only line
count change is +3 in the extra.js block comment (A6-CORPOR-006), which cannot
affect JS structure.

Character-form audit of the extra.js file after editing: U+2013 × 3,
U+2014 × 16, `&lt;` × 1 — the `&lt;` in Q14's choice 0 (`V_L&lt;V_U`) is intact.

Arithmetic re-verification of every number introduced:

| Value written | Independent computation |
| --- | --- |
| 13.8755 | `5/1.04 + 5/1.04**2 + 5/1.04**3 = 13.875455` |
| 93.344618 | `105/1.04**3 = 93.344618`; three terms sum to `102.775091` |
| 12.6548% | `sqrt(16 + 144 + 2·0.4·0.6·0.3) = 12.654801` |
| 6.185% | `0.3(12.45) + 0.7(5)(0.7) = 6.185` exactly |
| 1+0.08×3 | `600/1.24 = 483.870968` → the file's 483.87 |
| 8/9 gearing | D = 4.0m, E = 4.5m at V_L = 8.5m ⇒ D/E = 0.8889, WACC = 10.5882% |

---

## OBSERVATIONS (noticed, not fixed)

1. **A6-CORPOR-006 word choice.** The brief offered a conditional alternative:
   drop "deliberate" and write "Three items repeat existing material:" if the
   repetition was not intended. The header's own original claim to be "Distinct
   in every question" is circumstantial evidence the repeats were **not**
   intended, which would favour the neutral wording. I applied the brief's
   primary form as written rather than adjudicate authorial intent. Changing
   `deliberate repeats` → `repeat existing material` is a one-token comment edit
   if the orchestrator prefers the neutral reading.

2. **`content/.../lesson-09-payout-capital-structure.html:579`** (choice 0 of the
   same Q5 as A6-CORPOR-009) says the P/E "falls by the same proportion that EPS
   rose". In the worked benchmark EPS rises 20% while the P/E falls 16.67%
   (8.333333 → 6.944444), so the two proportions are not equal. The brief
   explicitly instructed leaving this, as it is ambiguous English in a correctly
   keyed option. Not fixed — flagged only.

3. **Duplicate MM Proposition I item.** While confirming A6-CORPOR-006 I noted
   the brief's auditor also places a third appearance of the MM-Prop-I question
   at `data/parts/module-y2-corporate-finance-and-capital-markets.qbank.js:141`.
   The qbank is outside the header's distinctness claim, so it is correctly not
   part of the defect, and the new header text does not mention it. No action
   taken; recorded in case the scope of the claim is ever widened.

4. **Generated files still stale.** `data/assessments.js` and
   `data/generated.js` still carry the pre-fix strings (`13.3502`, `93.342518`,
   `12.9%`, `8.35%`, `1.08\times3`, `at that gearing`) because `tools/build.py`
   was intentionally not run. The learner-facing pages
   (`assessments.html` → `data/assessments.js`, `index.html` →
   `data/generated.js`) will not reflect any of these fixes until the
   orchestrator's final build runs.
