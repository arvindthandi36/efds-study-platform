# Independent review — Accounting (BUSI40005) draft lessons 01–05

Reviewer: independent review agent, 7 August 2026.
Drafts reviewed (wipdrafts, not on main): `content/year-1/accounting/lesson-01…lesson-05`.
Method: every worked example rebuilt in python3; every embedded pyrunner block executed and
diffed against its `expected-output` (all five match byte-for-byte); all 25 quiz questions solved
blind before reading the stored keys; coverage checked against the six published content bullets
in `docs/repair/research-y1.md` (S3 p.35) and against the existing hub `content/year-1/accounting.html`.

## Verdict summary

| Lesson | Verdict | Blocking fixes |
|---|---|---|
| 01 double entry, T-accounts, trial balance | integrate-with-fixes | false "transposition" examples in Solution 3; LO labelled Official is a paraphrase |
| 02 adjusting entries, inventory, write-downs | integrate-with-fixes | wrong figure in quiz Q4 explanation (£1,000 → £3,000); LO labelling |
| 03 trial balance to three statements | integrate-with-fixes | link to nonexistent lesson-06; LO labelling |
| 04 ratio analysis and the annual report | integrate-with-fixes | LO labelling only |
| 05 CVP and budgeting | integrate-with-fixes | three references to nonexistent lesson-06; LO labelling |

No arithmetic in any worked example fails to reconcile. Every journal balances, both trial
balances agree (£133,000 unadjusted; £133,500 adjusted), Halston's and Thameside's balance sheets
balance (103,300; 690), profit flows to retained earnings correctly in both (0+3,300−2,000=1,300;
176+135−40=271), and both cash-flow statements reconcile opening to closing cash (0→52,500;
60→200) with direct and indirect methods agreeing (−500=−500; 279=279). Netherby (solution set,
lesson 3) also ties end to end (TB 1,344; BS 528; cash 33→90). The lesson-5 cash budget,
production/materials chains, and the eight-variance reconciliation (24,000 → 27,380) are exact.

Quiz record: 25 questions checked, 25 stored keys correct (my blind answers matched every key).
The single quiz defect is in an explanation string, not a key.

## Defects and exact fixes

### Lesson 01 — `lesson-01-double-entry-t-accounts-trial-balance.html`

**D1 (content error, Solution 3, ~line 315).** The two illustrative "transpositions" are not
transpositions. 4,590→4,050 and 1,269→1,809 both differ by 540 (divisible by 9, as claimed) but
neither is a digit swap of the other (verified exhaustively over all digit-pair swaps). Fix —
replace:

> `4,590 entered as 4,050, or 1,269 as 1,809`

with:

> `£820 entered as £280, or £1,825 as £1,285`

(both are genuine digit transpositions and both differ by exactly £540).

**D2 (provenance wording, line 34 — shared with all five lessons, see below).**

Everything else verified clean: 12-transaction journal set balances entry by entry; Cash T-account
108,000 Dr / 55,500 Cr → 52,500; TB debit and credit columns both 133,000; checkpoint
(750/month, 2,250 expense, 15,750 c/f split 9,000 current + 6,750 non-current, profit understated
15,750) all recomputed; Solutions 1–5 all recomputed, including the diagnostic logic in Solution 3
(each of (a)–(d) correctly fails to explain the £540 difference). Code block runs and reproduces
the printed trial balance exactly.

### Lesson 02 — `lesson-02-adjusting-entries-inventory-and-write-downs.html`

**D1 (wrong number in quiz explanation, Q4, ~line 359).** The stored key (−500, a £500 loss) is
correct and verified. The explanation's first "slip" is miscomputed: ignoring the £8,000 residual
gives an annual charge of 6,000, accumulated depreciation 3.5 × 6,000 = 21,000, carrying amount
27,000, and proceeds 30,000 ⇒ a "profit" of **£3,000**, not £1,000. Fix — replace:

> `ignoring the residual value gives an annual charge of 6,000 and a 'profit' of £1,000`

with:

> `ignoring the residual value gives an annual charge of 6,000 and a 'profit' of £3,000`

(The second slip in the same sentence — forgetting the half-year charge gives a loss of £3,000 —
is correct: 48,000 − 15,000 = 33,000 carrying; 30,000 − 33,000 = −3,000.)

**D2 (provenance wording, line 34).** Shared issue, below.

Everything else verified clean: adjusted TB 133,500 = 133,500; profit 4,100 → 3,300 (−19.5% ✓);
FIFO 7,640/2,860 and perpetual AVCO 7,793.04/2,706.96 both satisfy the £10,500 identity; NRV
write-down 240 → closing 2,620; disposal journal balances at 48,000 with a £500 loss; allowance
expense 16,750 = W + (A₁−A₀); checkpoint releases (1,000; 2,500) correct; Solutions 1–5 all
recomputed including the reducing-balance table (72,000 × 0.75⁴ = 22,781.25) and the elegant
cross-check that both depreciation methods charge 46,000 in total over the asset's life. Code
block reproduces expected output exactly. IAS 2 claim (LIFO prohibited) correct.

### Lesson 03 — `lesson-03-trial-balance-to-three-statements.html`

**D1 (broken link, Related lessons, line 498).** `lesson-06-investment-appraisal-npv-irr-payback.html`
does not exist in the draft set or the repo. See the set-level note on the DCF bullet below. Fix:
either ship lesson 06 in the same integration, or de-link the entry — e.g.
`<li>Lesson 6: investment appraisal (planned) — … until it lands, the discounting bridge is
core lesson C on the <a href="../accounting.html">module hub</a>.</li>`

**D2 (provenance wording, line 34).** Shared issue, below.

Everything else verified clean, and this is the lesson where the reconciliation burden is
heaviest: Halston's three statements (profit 3,300; BS 103,300 = 103,300; direct-method CFO −500
cross-checked by indirect −500; cash 0 → 52,500) and Thameside's full year (every schedule
recomputed: cost 460, dep 46, accdep 161, disposal loss 5, gross receivables 80, allowance 4, bad
debts 7, COGS 545, accrual-basis opex 258, payables 89, cash 200; IS 1,050 → 135; BS 690 = 690;
indirect CGO 279 = direct 279; CFO 270 / CFI −110 / CFF −20; 60 + 140 = 200). Tax paid nil with
the 45 accrued is handled correctly, the net-receivables treatment of bad debts avoids the
double-count and says so, and the checkpoint and Solutions 1–5 all recompute exactly (including
tax paid 20 via the roll-forward and the payable-days window-dressing case 58.0 → 84.1 days).
Code block prints all three verification lines True and matches expected output.

### Lesson 04 — `lesson-04-ratio-analysis-and-the-annual-report.html`

**D1 (provenance wording, line 34).** Shared issue, below. No other defects found.

Verified clean: Calder's statements internally consistent (BS 900 = 900; PBT 84, tax 21 at 25%);
every ratio in both tables recomputed to the stated precision (ROE 32.07% vs 31.50%; DuPont
products close exactly; ROCE 34.94% vs 24.0%; CCC 37.1 vs 41.6; gearing 28.5% vs 199.5% with the
debt definition stated); the 10%-revenue-fall stress (Calder cover 3.3 → ~1.7; Thameside 21 → ~15)
checks; Marlow's three-year diagnostic table recomputed in full (CCC 49.4 → 84.0 → 123.5;
CFO/NI 1.25 → 0.76 → 0.35; accruals ratio −1.5% → +1.5% → +4.3%; WC absorbed 105, 142; the
£104k receivables-deterioration decomposition); checkpoint retailer (negative CCC −11.0) and
Solutions 1–5 recomputed (incl. buyback ROE 15.0% → 18.75% at unchanged profit). The code block's
deliberately-unfinished payable-days line evaluates to None and is filtered as the text describes;
output matches expected byte-for-byte. Annual-report and audit-opinion content is accurate
(opinion hierarchy, IAS 7/IFRS 16 statements, APM reconciliation requirement).

### Lesson 05 — `lesson-05-cost-volume-profit-and-budgeting.html`

**D1 (references to nonexistent lesson 06 — three places).** Line 34 (provenance: "the
discounting half is lesson 6"), line 442 (Related lessons) and line 450 (Next action) all link
`lesson-06-investment-appraisal-npv-irr-payback.html`, which does not exist. Same fix options as
lesson 03 D1. If lesson 06 is not shipped, line 450's "Next lesson" should point back to the
module hub instead.

**D2 (provenance wording, line 34).** Shared issue, below.

Everything else verified clean: high–low split (36; 216,000) with the check at the high point;
break-even 9,000 units / £540,000 by both routes; post-tax target 15,667 (round-up correctly
insisted on); DOL 2.8 verified against a direct 28.0% recomputation and DOL 19.0 near break-even;
multi-product mix c̄ 26.40 → BE 10,000 (contribution at BE exactly 264,000) and the mix-shift to
27.60 → 9,565.2 (−4.3%); the full quarterly budget chain (receipts 42,840/50,580/61,920;
production 850/1,050/1,250/1,425; purchases 18,600/22,600/26,400; closing cash 18,240/−3,580/8,740;
shortfall 8,580; financing draw 9,000, repay 9,090, March floor cleared at 8,650); checkpoint (a)
and (b) recomputed to the pound (February closes at exactly £20); worked example 3's flexed budget
(48,000) and all eight variances, reconciling 24,000 → 27,380 exactly; Solutions 1–5 recomputed,
including the high–low outlier (5.3% error, both parameters corrupted) and the four-variance
reconciliation 40,000 → 36,000. Code block matches expected output exactly.

### Shared issue — "Official learning outcome served" quotes a paraphrase (all five lessons)

Each provenance box quotes a learning outcome inside quotation marks under the label **"Official
learning outcome served"**. The quoted strings are the saved record's paraphrases from
`data/curriculum-research.json`, whose own `officialProvenance` block states: *"Recorded outcomes
are paraphrases, not Imperial's published wording."* The corrected baseline
(`docs/repair/research-y1.md`, S3 p.35) gives the published wording, which differs (e.g. the
record's "Record common business transactions using standard reporting rules and conventions"
fuses a content bullet into the published LO3 "Apply the rules and conventions of financial
statements"). The lessons do cite `curriculum-research.json` as their source, so this is a
labelling problem, not a fabrication — but a repair batch should not mint new pages that put
quotation marks around paraphrase under the word "Official".

Fix (mechanical, one line per lesson): change the label to
**"Learning outcome served (platform paraphrase of the published outcome):"** — or substitute the
S3-published wording from research-y1.md §BUSI40005. Affected lines: L01:34, L02:34, L03:34,
L04:34, L05:34. The topic-slug phrasing ("Official topic served: *slug* — 'title'") is
acceptable as-is: the lessons define the term as "official EFDS topic" and the record confirms
all 11 slugs trace to the six published bullets.

## Coverage against the six published content bullets (S3 p.35)

| Published bullet | Coverage in drafts |
|---|---|
| 1. Construction and interpretation of the three main financial statements | L1 (raw material), **L3 (dedicated, both methods)** — covered |
| 2. Recording common and significant transactions: depreciation, accruals and prepayments, bad and doubtful debts, non-current asset disposals, writing down inventory | **L1 + L2 (dedicated)** — every named item present, incl. disposals and write-downs — covered |
| 3. Annual report and ratio analysis | **L4 (dedicated)** — covered, incl. the disclosure/notes half |
| 4. Cost volume profit analysis applied to product sales and production decisions | **L5 (dedicated)** — covered, incl. multi-product mix |
| 5. Financial planning in the form of budgets | **L5 (dedicated)** — covered: master-budget chain, cash budget, flexed budget and variances |
| 6. Long-term business investment decisions, in the form of discounted cash flow techniques | **NOT covered by this batch.** Referenced four times as "lesson 6" (L3 ×1, L5 ×3) but no lesson-06 file exists. The hub's core lesson C covers NPV compactly, so the module is not left dark — but the drafts promise a page that is not there |

Topic-slug mapping (all verified against the record): L1 → `double-entry-bookkeeping`;
L2 → `depreciation-accruals-prepayments`, `bad-debts-and-write-downs`;
L3 → `constructing-the-balance-sheet`, `constructing-the-income-statement`,
`statement-of-cash-flows`; L4 → `ratio-analysis`, `annual-report-analysis`;
L5 → `cost-volume-profit-analysis`, `budgets-and-financial-planning`.
Ten of the record's 11 slugs gain a dedicated lesson; `discounted-cash-flow-decisions` remains
hub-only. **Recommendation: draft lesson 06 before or with integration**, otherwise apply the
de-linking fixes in L3-D1/L5-D1.

## Duplication with the existing hub

None that matters. The hub (`content/year-1/accounting.html`) carries three inline core lessons
(A: accounting equation; B: depreciation/accruals; C: ratios, break-even, discounting) with
different companies and different numbers. Each draft explicitly positions itself as extending
the corresponding core lesson and links back rather than restating (L1↔A, L2↔B, L4/L5↔C). A
platform-wide grep found no other page teaching double entry, trial balances, or break-even as
content (only passing uses of "break-even" in Year-2/3 finance lessons). IDs are collision-free
and follow platform conventions exactly (`y1-accounting-lNN`, quiz `y1-accounting-lNN-check`,
readiness `y1-accounting-lNN`, breadcrumbs and script blocks identical in shape to
`probability-and-statistics` lessons); the hub keeps `y1-accounting-overview` and
`y1-accounting-quiz`.

## Conventions check (protocol item 3)

British terminology throughout (trade receivables/payables, inventory, gearing, corporation tax,
allowance for doubtful debts, acid-test). Accruals-vs-cash logic consistently right, including
the two hard spots: net-receivables working-capital movement without a bad-debt add-back (L3) and
tax paid via liability roll-forward (L3). Inventory valuation is FIFO and perpetual AVCO as
claimed, with the periodic-average trap explicitly distinguished (L2 quiz Q2). Depreciation
arithmetic (straight-line with residual, reducing balance, proportionate in year of disposal)
all verified. CVP algebra, post-tax gross-up, DOL and mix-weighted break-even all verified.
IAS 2 / IAS 7 / IFRS 16 side-claims are accurate.
