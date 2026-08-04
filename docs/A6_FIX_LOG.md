# A6 fix log

Every change to a completed A1–A5 file is recorded here against a confirmed
defect ID. A changed file with no defect ID is an integrity-gate failure.

## FIX-01 — raw `<` inside KaTeX breaks rendering
**Defect IDs:** A6-PLAT-001 (critical), A6-PLAT-002 (high), A6-PLAT-003 (high)
**Reported by:** platform-audit verifier
**Independently reproduced:** yes — before editing anything, `tools/fix_katex_lt.py`
(written for this fix) scanned every `content/**/*.html`, root `*.html` and
`data/parts/*.js`, restricting itself to text inside KaTeX delimiters
(`\( \)`, `$$ $$`, and the `\\( \\)` form used inside JS string literals).
It found **40** occurrences of `<` immediately followed by `[A-Za-z/!?]` in
**20** files — a superset of the three reported findings, which had sampled the
problem rather than enumerated it.

**Why it is a genuine defect:** HTML5 enters the tag-open state at `<` followed
by an ASCII letter, so the parser consumes everything to the next `>`. Confirmed
with Python's `html.parser`: `<span>\(d<R<u\)</span></label>` yields the visible
text `\(d` — the rest of the expression and the element's closing tags are
destroyed. In `js/quiz.js` (choices are injected with `innerHTML`) this silently
mangled the **correct answer** of two module-test questions; in `js/render.js`
it destroyed up to ~1,255 visible characters of a single `solutionsHtml`; on two
lesson pages it broke at page load with no JavaScript involved.

**Fix applied:** each hazardous `<` escaped to `&lt;`. Occurrences of `<`
followed by a digit, backslash or space are harmless and were deliberately left
untouched. No numbers, wording, structure, ids or URLs were altered.

**Files changed (40 fixes / 20 files):**
`content/foundation-companion/python/lesson-01-numpy-vectorised-finance.html` (1);
`content/year-1/probability-and-statistics.html` (1);
`content/year-1/probability-and-statistics/lesson-04-sampling-lln-clt.html` (1);
`content/year-2/econometrics-2/lesson-05-forecasting-evaluation.html` (1);
`data/parts/assessments-ps-year3-a.js` (6);
`data/parts/assessments-ps-year3-c.js` (1);
`data/parts/assessments-y1-mathematical-foundations-extra.js` (3);
`data/parts/assessments-y1-probability-and-statistics-extra.js` (1);
`data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js` (1);
`data/parts/assessments-y2-econometrics-2-extra.js` (1);
`data/parts/assessments-y2-operations-research-extra.js` (1);
`data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` (8);
`data/parts/module-fc-integration.qbank.js` (1);
`data/parts/module-fc-limits-continuity.js` (1);
`data/parts/module-fc-probability.js` (1);
`data/parts/module-fc-probability.qbank.js` (1);
`data/parts/module-y1-probability-and-statistics.qbank.js` (1);
`data/parts/module-y2-corporate-finance-and-capital-markets.qbank.js` (5);
`data/parts/module-y2-econometrics-2.qbank.js` (3);
`data/parts/module-y3-advanced-macroeconomics.js` (1).
Plus the two regenerated build outputs `data/generated.js` and
`data/assessments.js`.

**Post-fix verification:** scanner re-run → 0 hazards remain; `build.py` OK;
`check.py` QC clean; `check_rosters.py` clean; `check_duplicates.py` clean;
id-preservation diff shows **no change at all** (157/153/160/79/53/466 before
and after — the fix touches only character escaping). In-browser on
`econometrics-2/lesson-05`: 516 KaTeX renders, 0 literal delimiters, and the
Diebold–Mariano passage that A6-PLAT-003 reported as destroyed is present again.
The critical quiz choice now stores `d&lt;R&lt;u`, which `html.parser` confirms
renders as the intended `\(d<R<u\)`.

**Note on concurrency:** the econometrics-ml and finance verifiers were still
running when this fix was applied. The edit changes only character escaping
inside maths, never a numeric value or structure, so their arithmetic findings
remain valid; any line numbers they cite may be off by a few characters.

**Tool added:** `tools/fix_katex_lt.py` (report mode by default, `--apply` to
fix). Suitable as a permanent gate for future batches.

---

# A7 fix phase — 64 confirmed defects (4 August 2026)

Every open A6 finding (22 medium, 51 low) was independently reproduced before
any edit, then every `confirmed-defect` and `false-positive` call was put to an
adversarial second opinion instructed to REFUTE it. Only defects that survived
both passes were fixed. Reproduction reports: `docs/a6-verification/repro/*.md`.
Per-scope application reports: `docs/a6-fixes/*.md`.

**Outcome of classification (73 findings):** 64 confirmed defects fixed (including
2 discovered *during* reproduction and absent from the original 76), 3 tooling
defects, 3 optional improvements, 2 curriculum uncertainties, 1 false positive,
1 already fixed by FIX-01. The audit round overturned one call (A6-DERIVA-008,
downgraded to optional-improvement) and corrected the proposed edit in 16 cases.

**Integrity gate:** 44 files changed since checkpoint `639a65b`; every one maps
to a defect ID below. The only unmapped files are `data/generated.js` and
`data/assessments.js`, which are AUTO-GENERATED by `tools/build.py`.


## FIX-02 — scope: corporate-finance-additions (9 defects)

| Defect | File(s) | Edits | What changed |
|---|---|---|---|
| `A6-CORPOR-001` | `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js` | 2 | markScheme allocation corrected: 'Q1–Q9 and Q11–Q13 are 3 marks each' -> 'Q1–Q8 and Q10–Q13 are 3 marks each' and 'Q10 and Q14 are 2 marks each' -> 'Q9 and Q14 are 2 marks each'. En dashes verified as U+2013 by codepoint. Now matc |
| `A6-CORPOR-002` | `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js` | 1 | Q4 explain: 'gives 13.3502' -> 'gives 13.8755'. Verified 5/1.04+5/1.04^2+5/1.04^3 = 13.875455. Keyed answer 102.7751 / tolerance 0.01 untouched. Did NOT run tools/build.py and did NOT hand-edit data/assessments.js, per hard rules. |
| `A6-CORPOR-002b` | `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js` | 1 | Same Q4 explain line: '+93.342518=102.7751' -> '+93.344618=102.7751'. Verified 105/1.04^3 = 93.344618 and the three displayed terms now sum to 102.775091 = the displayed/keyed total. The total 102.7751 deliberately left alone so g |
| `A6-CORPOR-003` | `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js` | 1 | Q6 explain: 'gives 12.9%' -> 'gives 12.6548%'. Verified sqrt(16+144+2*0.4*0.6*0.3) = 12.654801. Plain prose, no quotes/backslashes/KaTeX in the touched span. Keyed answer 13.7405 untouched. |
| `A6-CORPOR-004` | `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js` | 1 | Q12 explain: 'would give 8.35%' -> 'would give 6.185%'. Verified 0.3(12.45)+0.7(5)(0.7) = 6.185 exactly. Sibling distractor 9.3824% and keyed answer 8.7647 / tolerance 0.02 untouched. |
| `A6-CORPOR-005` | `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js` | 1 | Q2 explain: literal bytes '\\(1.08\\times3\\)' -> '\\(1+0.08\\times3\\)'. Double-backslash JS-string form preserved exactly. Verified 600/(1+0.08*3) = 483.870968, matching the file's existing 483.87, which was not touched. Keyed a |
| `A6-CORPOR-006` | `data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js` | 1 | Header block-comment only (lines 3-5 -> 3-8, +3 lines, zero runtime effect). Replaced the false 'Distinct in every question ... and every lesson quiz' claim with the brief's exact replacement text naming Q4/Q9/Q14 as repeats. Comm |
| `A6-CORPOR-008` | `data/parts/module-y2-corporate-finance-and-capital-markets.qbank.js` | 1 | Line 176 interview explain: 'to 10.59% at that gearing' -> "to 10.59% at the benchmark's £4,000,000 of debt, where the taxed debt-equity ratio is 8/9". Apostrophe sits inside a double-quoted JS string so needs no escaping; brace/q |
| `A6-CORPOR-009` | `content/year-2/corporate-finance/lesson-09-payout-capital-structure.html` | 1 | Line 585 explain: 'and because interest is subtracted from a smaller equity base' -> 'even though interest is now subtracted from the earnings'. No quote, backslash or '<' introduced, so the embedded JSON quiz block is unaffected. |

*A6-CORPOR-002b: INCIDENTAL — found during reproduction of A6-CORPOR-002. Displayed PV term 93.342518; 105/1.04^3 = 93.344618, so the three displayed terms did not sum to the displayed total 102.7751.*

*A6-CORPOR-006: the adversarial audit disagreed with the first reproduction and its corrected edit was the one applied.*

## FIX-03 — scope: derivatives (10 defects)

| Defect | File(s) | Edits | What changed |
|---|---|---|---|
| `A6-DERIVA-001` | `data/parts/assessments-y3-derivatives-and-structured-products-extra.js` | 2 | markScheme (line 57) and solutionsHtml (line 64): 15.027380 -> 16.183424 at both sites; 19.0393% left unchanged. Both anchors were unique. '15.027380' now occurs 0 times in the parts file. Double-backslash JS-string form preserved |
| `A6-DERIVA-002` | `content/year-3/derivatives-and-structured-products/lesson-03-black-scholes-implied-vol-surface.html` | 2 | Lines 204 and 691: 0.005950 -> 0.055950. Both sites are plain prose outside \( \) delimiters, so no KaTeX escaping affected. '0.005950' now occurs 0 times in the file. |
| `A6-DERIVA-003` | `content/year-3/derivatives-and-structured-products/lesson-04-greeks-delta-hedging.html` | 1 | Line 190 rho row: 'under one per cent of the premium.' -> 'about 3% of the premium.' The &minus; entity and em dash in the same cell are intact; 'under one per cent' now occurs 0 times. |
| `A6-DERIVA-004` | `content/year-3/derivatives-and-structured-products/lesson-04-greeks-delta-hedging.html` | 4 | Lines 180 and 642: -6.910449 -> -6.910607 (x2), -1.999262 -> -1.999105, +1.921532 -> +1.921690, and the put sum restated as -6.910607+1.921690=-4.988917. Totals -8.909711 and -4.988917 untouched per brief. All three old values now |
| `A6-DERIVA-005` | `content/year-3/derivatives-and-structured-products/lesson-05-spreads-exotics-structured-products.html` | 1 | Line 749: 'could obtain 87.26% participation' -> '87.19%'. The displayed 0.871857=87.19%, the 22.19-point gap and the 4.13 PV were left untouched; '87.26' now occurs 0 times. |
| `A6-DERIVA-006` | `content/year-3/derivatives-and-structured-products/lesson-04-greeks-delta-hedging.html` | 2 | Lines 235 and 576: '29% of the theta figure' -> '22% of the theta figure'. The figures -0.035356 and -0.027423 untouched; '29%' now occurs 0 times in the file. |
| `A6-DERIVA-007` | `content/year-3/derivatives-and-structured-products/lesson-01-forwards-futures-payoffs-parity.html` | 4 | Both passages fixed (lines 262-263 and 624-625): the spurious +D removed from the exercise side and the continuation side, and line 624's prose reworded to 'and the share so obtained is still cum-dividend'. &gt; escapes and $$ dis |
| `A6-DERIVA-008b` | `data/parts/module-y3-derivatives-and-structured-products.qbank.js` | 1 | Line 392 explain: applied both numbers in one contiguous replacement — 63.0770 -> 63.0763 and 1.2735 -> 1.2742. choices, answer:1 and the 64.3505 total untouched; both old values now occur 0 times. NOTE: data/generated.js still ca |
| `A6-DERIVA-009` | `content/year-3/derivatives-and-structured-products/lesson-01-forwards-futures-payoffs-parity.html` | 1 | Line 655 quiz stem: 'A one-year European call struck at \\(K=110\\)' -> 'A European call struck at \\(K=110\\)'. T=0.75, the 3.47 key and the tolerance untouched. Double-backslash form preserved. 'one-year European call' now occur |
| `A6-PLAT-006` | `content/year-3/derivatives-and-structured-products/lesson-05-spreads-exotics-structured-products.html` | 1 | Line 822: href='../../../projects.html#option-pricer' -> '#options-pricing-tool'. Link text and the sibling #var-engine link in the same paragraph untouched; '#option-pricer"' now occurs 0 times. |

*A6-DERIVA-008b: INCIDENTAL — found during the adversarial audit of A6-DERIVA-008. Cash-and-carry cross-check printed 60e^{0.05}=63.0770 and storage accumulated 1.2735; correct values 63.0763 and 1.2742.*

## FIX-04 — scope: econ1-additions (4 defects)

| Defect | File(s) | Edits | What changed |
|---|---|---|---|
| `A6-ECON1A-001` | `content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-out.html` | 1 | Line 529, quiz y2-econometrics-1-l09-check, choice index 2: 'with the other regressors still included' -> 'with the other regressors dropped'. Anchor was unique pre-edit; post-edit old count 0, new count 1. Double-backslash JS-str |
| `A6-ECON1A-002` | `data/parts/module-y2-econometrics-1.qbank.js` | 2 | EDIT 1 (line 130, choice 2): 'Regressing \\(y\\) on the residuals of \\(x_2\\), without residualising \\(y\\)' -> 'Regressing the residuals of \\(y\\) on the raw \\(x_2\\), without residualising \\(x_2\\)'. EDIT 2 (line 132, expla |
| `A6-ECON1A-004` | `content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-out.html` | 1 | Line 201: 'too small, by the factor \(\sqrt{(n-k)/(n-k_1)}\)' -> 'too small, by the factor \(\sqrt{(n-k_1)/(n-k)}\)'. Anchor unique pre-edit; post-edit old 0, new 1. Single-backslash HTML LaTeX form preserved. Lines 431 and 346 le |
| `A6-ECON1A-005` | `content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-out.html` | 1 | Line 408: 'because \(s^2\) and the sample variance of \(z_1\) also fluctuate from design to design' -> 'because \(s^2\) also fluctuates from design to design' (verb agreement per brief). Anchor unique pre-edit; post-edit old 0, ne |

## FIX-05 — scope: econometrics-2 (3 defects)

| Defect | File(s) | Edits | What changed |
|---|---|---|---|
| `A6-ECONOM-002` | `content/year-2/econometrics-2/lesson-05-forecasting-evaluation.html` | 1 | Line 691: '=\sqrt{137.083333/144}=0.975767' -> '=\sqrt{137.083333/144}=0.975688'. Anchor grep -c = 1 pre-edit and 0.975767 occurred exactly once in the file. Post-edit re-read confirms new bytes; 0 residue. Independently rechecked |
| `A6-ECONOM-003` | `content/year-2/econometrics-2/lesson-02-ar-ma-arma-box-jenkins.html` | 2 | Line 517: '0.000036540=0.833118' -> '0.000036540=0.833103'. Line 518: 'Since \(0.833118&lt;7.814728\)' -> 'Since \(0.833103&lt;7.814728\)'. Each anchor grep -c = 1; 0.833118 occurred exactly twice file-wide, i.e. only the two name |
| `A6-ECONOM-004` | `content/year-2/econometrics-2/lesson-04-unit-roots-spurious-cointegration.html` | 1 | Line 654: 'Note the short-run coefficient \(b_0=0.9\) exceeds the long-run multiplier is not the case here' -> 'Note that the short-run coefficient \(b_0=0.9\) does not exceed the long-run multiplier here'. Anchor grep -c = 1. Wor |

## FIX-06 — scope: financial-engineering (5 defects)

| Defect | File(s) | Edits | What changed |
|---|---|---|---|
| `A6-FINANC-001` | `content/year-3/financial-engineering-and-stochastic-calculus/lesson-02-conditional-expectation-martingales.html` | 3 | Lines 535-537: corrected six printed squared deviations and six printed products in Solution 6(c). Each anchor was unique (grep -F -c = 1). Independently recomputed with decimal prec 50 from the page's own premises; new terms now  |
| `A6-FINANC-002` | `content/year-3/financial-engineering-and-stochastic-calculus/lesson-02-conditional-expectation-martingales.html` | 1 | Line 413: \(0.2704\times0.931949=0.252039\) -> \(0.2704\times0.931949=0.251999\). Anchor unique; 0.252039 now returns 0 hits in the file. The 'up to the rounding of the printed figures' clause and surrounding em dashes left untouc |
| `A6-FINANC-003` | `content/year-3/financial-engineering-and-stochastic-calculus/lesson-01-no-arbitrage-replication-binomial.html` | 1 | Quiz l01-check Q5 explain (was line 543, now 544 after the FINANC-005 insertion): 'answering 30 prices \\(V_0 - F/R\\)' -> 'answering 13.20 prices \\(V_0 - F/R\\)'. Double-backslash JSON-literal form preserved. answer 19.85, toler |
| `A6-FINANC-004` | `data/parts/module-y3-financial-engineering-and-stochastic-calculus.qbank.js` | 1 | Line 319 antithetic-variates explain: replaced 'A linear payoff has \\(\\rho = -1\\)...entirely.' with the shock-linear version adding rho = -e^{-sigma^2 T} = -0.934728 and efficiency 15.32. Anchor unique. Em dash is U+2014 as in  |
| `A6-FINANC-005` | `content/year-3/financial-engineering-and-stochastic-calculus/lesson-01-no-arbitrage-replication-binomial.html` | 1 | BLOCK 5 expected-output (line 354): appended the missing final printed line '  physical expected stock return = +7.0000%, risk-free = +4.0000%' with two leading spaces, moving </pre> to its end to keep the no-trailing-newline styl |

## FIX-07 — scope: foundations-maths (1 defects)

| Defect | File(s) | Edits | What changed |
|---|---|---|---|
| `A6-FOUN-001` | `content/year-1/mathematical-foundations/lesson-03-sequences-series-taylor.html` | 1 | Line 411: replaced '— four hundredths of a penny on a hundred pounds — and at 100 basis points it is \(0.36\), roughly a hundred times larger' with '— under four thousandths of a penny on a hundred pounds — and at 100 basis points |

## FIX-08 — scope: investment-portfolio (11 defects)

| Defect | File(s) | Edits | What changed |
|---|---|---|---|
| `A6-INVEST-001` | `content/year-3/investment-and-portfolio-management/lesson-01-portfolio-mathematics-matrix-form.html` | 1 | Line 458: a "volatility" of \(83.8\%\) -> \(73.35\%\). Anchor occurred exactly once; post-edit 83.8 count 0, 73.35 count 2 (new + pre-existing solution figure at line 448). Single-backslash HTML KaTeX form preserved. |
| `A6-INVEST-002` | `data/parts/module-y3-investment-and-portfolio-management.qbank.js` | 1 | Line 398 stem: 7.73 -> 7.11. answer index untouched. Post-edit 7.73 count 0, 7.11 count 1. Brace/bracket/paren balance 356/356, 68/68, 489/489; no odd-quote lines. Build NOT run per hard rules — data/generated.js still carries the |
| `A6-INVEST-003` | `content/year-3/investment-and-portfolio-management/lesson-05-fixed-income-risk-var-attribution.html` | 1 | Line 310 table cell: £358,589.99 -> £357,858.71. Post-edit 358,589.99 count 0; 357,858.71 count 2 (table cell now agrees with the seeded lab output at line 497). Other 23 cells byte-identical in git diff. |
| `A6-INVEST-004` | `data/parts/assessments-y3-investment-and-portfolio-management-extra.js` | 2 | Line 38 x=(0.00633246,0.00095574,0.00053860) -> (0.00633170,0.00095588,0.00053922) with \\, separators preserved; line 54 sum expression likewise, stated total 0.00782680 unchanged. Old tokens count 2->0, new tokens count 2 each.  |
| `A6-INVEST-005` | `data/parts/assessments-y3-investment-and-portfolio-management-extra.js` | 3 | Lines 39, 57, 46: x=(0.01829231,0.01460633) -> (0.01941868,0.01550571) and 1'x 0.03289864 -> 0.03492438 at both sites. Site 1 uses ',\\,' separator and site 2 bare ',' — both forms preserved. Old tokens 2->0, new tokens 2 each. Do |
| `A6-INVEST-006` | `content/year-3/investment-and-portfolio-management/lesson-05-fixed-income-risk-var-attribution.html` | 1 | Line 740 explain string: £171,690 -> £170,634 and 4.6% -> 4.0%. Both old tokens count 1->0. Scoped to line 740 only; answer 164116 / tolerance 60 untouched; docs/ evidence copies left alone. |
| `A6-INVEST-007` | `content/year-3/investment-and-portfolio-management/lesson-01-portfolio-mathematics-matrix-form.html` | 1 | Line 605 explain string: answering \\(18.03\\%\\) -> \\(19.62\\%\\) for the drop-the-factor-of-two clause. Double-backslash JS/JSON form preserved. 18.03 count 1->0, 19.62 count 1. answer, tolerance and pattern 'algebra-slip' unto |
| `A6-INVEST-008` | `content/year-3/investment-and-portfolio-management/lesson-03-capm-factors-alpha-beta.html` | 1 | Line 703: 'Answering \\(3.85\\) applies beta to the whole market return rather than the premium; answering \\(-0.15\\) uses \\(\\beta=1.0\\).' -> 'Answering \\(3.85\\) forgets to add the risk-free rate; answering \\(2.50\\) uses \ |
| `A6-INVEST-009` | `content/year-3/investment-and-portfolio-management/lesson-05-fixed-income-risk-var-attribution.html` | 2 | Line 194: 42.623929 -> 42.623595 and 30.445092 -> 30.445425 (both occurrences each, money amount and the divisor in the following clause). Line 676: 17.821206+13.490050 -> 17.821385+13.489871, printed total 31.311256 unchanged. Ol |
| `A6-INVEST-010` | `content/year-3/investment-and-portfolio-management/lesson-01-portfolio-mathematics-matrix-form.html` | 1 | Lines 128-130 replaced with the AUDITOR-CORRECTED version (derivative w.r.t. weight in B at w=1, condition sigma_AB<sigma_A^2 i.e. rho*sigma_B<sigma_A, threshold rho<0.8, 'more volatile asset ... higher than A's'). sigma_A=16%/sig |
| `A6-INVEST-011` | `content/year-3/investment-and-portfolio-management/lesson-01-portfolio-mathematics-matrix-form.html,<br> content/year-3/investment-and-portfolio-management/less` | 3 | L01 line 282 <td>\(10.746\%\)</td> -> 10.747 and line 583 'so \(\sigma_p=0.107465\), that is \(10.746\%\)' -> 10.747 (10.746 count 2->0, 10.747 count 2); the '0.111 of a percentage point' sentence left untouched as instructed. L04 |

## FIX-09 — scope: machine-learning (8 defects)

| Defect | File(s) | Edits | What changed |
|---|---|---|---|
| `A6-MACHIN-001` | `content/year-2/machine-learning/lesson-04-trees-forests-boosting.html` | 2 | Both sites replaced: line 118 body prose (single-backslash \( form) and line 914 quiz Q2 explain (double-backslash \\( form). Example rebuilt as node of 800 (600/200) split into (350,50) and (250,150); misclassification 0.25 -> 0. |
| `A6-MACHIN-002` | `content/year-2/machine-learning/lesson-04-trees-forests-boosting.html` | 1 | Line 824 practice Q5(d): \(\text{SSE}(F_1)=14.5\) -> \(\text{SSE}(F_1)=2.5\). Anchor was unique; post-edit grep for '14\.5' in the file returns zero hits. Question now agrees with the lesson's own Solution 5(d). |
| `A6-MACHIN-003` | `data/parts/assessments-y2-machine-learning-extra.js` | 7 | All six brief sub-edits applied (sub-edit 4 was two replacements: stem + answer). Lines 44, 51, 64, 146, 147, 149: p*sigma^2/n -> 2p*sigma^2/n throughout, 0.05 -> 0.10, answer: 0.4 -> 0.8, 100/250=0.4 -> 200/250=0.8, distractor 0. |
| `A6-MACHIN-004` | `content/year-2/machine-learning/lesson-03-classification-metrics.html` | 1 | Applied the brief's PREFERRED variant, not the fallback: line 296 '90% sensitivity and 95% specificity' -> '95% sensitivity and 95% specificity'. The quoted 0.5 and 0.087 were left untouched and are now exact (1/2 and 19/218 = 0.0 |
| `A6-MACHIN-005` | `content/year-2/machine-learning/lesson-01-learning-problem-bias-variance.html` | 1 | Line 308: 'more than nineteen times better' -> 'more than eighteen times better'. Ratio 6.7671/0.3641 = 18.586. Surrounding table figures and &mdash; entities untouched. Line 38's looser 'nineteen times worse' deliberately left al |
| `A6-MACHIN-006` | `data/parts/assessments-y2-machine-learning-extra.js` | 1 | Line 53 timed-2 Q3(d): removed the surplus 'M1 ' tag ('=500/5000=0.1\\); M1 at \\(t=0.5\\)' -> '=500/5000=0.1\\); at \\(t=0.5\\)'). Re-counted one-mark tags across the paper's five mark-scheme items: now 8,8,8,8,8 (was 8,8,9,8,8), |
| `A6-MACHIN-007` | `content/year-2/machine-learning/lesson-04-trees-forests-boosting.html` | 1 | Line 833 Solution 1(b) Split B: '=0.375000+0.168709=0.543564' -> '=0.375000+0.168564=0.543564'. Addends now sum to the printed total; -0.875*log2(0.875)=0.1685644. Downstream H_R, weighted entropy and info gain untouched. Post-edi |
| `A6-MACHIN-008` | `content/year-2/machine-learning/lesson-01-learning-problem-bias-variance.html` | 1 | Line 348: '451 times as far as the nearest' -> '452 times as far as the nearest'. Companion '1.35 times as far' clause and the table's own 451.1786 column value at line 341 left untouched. |

## FIX-10 — scope: optimisation-or (6 defects)

| Defect | File(s) | Edits | What changed |
|---|---|---|---|
| `A6-OPTI-001` | `content/year-2/operations-research/lesson-04-lagrange-kkt.html` | 1 | Line 156: 'the workshop LP of <a href="lesson-01-formulating-linear-programs.html">lesson 1</a>' -> 'the desks-and-chairs LP of the <a href="../operations-research.html">module hub</a>, priced by tableau in <a href="lesson-02-simp |
| `A6-OPTI-002` | `content/year-2/operations-research/lesson-04-lagrange-kkt.html,<br> data/parts/module-y2-operations-research.qbank.js` | 4 | lesson-04:158 'one further unit of varnishing capacity is worth 1.5 (£150)' -> 'one further unit of chair-line capacity is worth 1.5 (£150)'; lesson-04:450 'One extra unit of varnishing capacity is worth \(\mu_2=1.5\), that is £15 |
| `A6-OPTI-003` | `content/year-2/operations-research/lesson-04-lagrange-kkt.html` | 2 | Line 39 'predicts the improvement from a partial relaxation to four decimal places.' -> '...from a partial relaxation of 0.01 to two decimal places.'; line 501 (interview quote) 'predicted the gain from a small partial relaxation  |
| `A6-OPTI-004` | `data/parts/module-y2-operations-research.lessons.js` | 1 | Line 19 l01 registry summary: 'blending, scheduling and network flow' -> 'product mix, blending and portfolio allocation'. Anchor count 1 in the file and 1 across all of data/parts/. Post-edit line re-read verbatim; JS double-quot |
| `A6-OPTI-005` | `data/parts/module-y2-operations-research.qbank.js` | 1 | Line 454 big-M flashcard back: 'so exactly one binds' -> 'so exactly one is enforced'. Anchor count = 1 pre-edit. Post-edit re-read confirms the double-backslash JS-string forms (\\(z\\), \\leq Mz, \\leq M(1-z), \\(x>0\\)) and the |
| `A6-OPTI-006` | `data/parts/module-y2-operations-research.qbank.js,<br> data/parts/assessments-y2-operations-research-extra.js` | 2 | qbank.js header lines 4-5: 'the two lesson\n   quizzes (y2-operations-research-l04-check, -l05-check) and\n' -> 'the five lesson\n   quizzes (y2-operations-research-l01-check … -l05-check) and\n'; assessments-y2-operations-researc |

## FIX-11 — scope: platform-audit (3 defects)

| Defect | File(s) | Edits | What changed |
|---|---|---|---|
| `A6-PLAT-007` | `docs/EFDS_2024_COHORT_CROSSWALK.md,<br> docs/RESUME_STATE.md` | — | All 4 brief edits applied. Crosswalk line 63 row rewritten to credit the covered Hansen-Jagannathan volatility bound and mark only entropy bounds '**thin — see below**' (matching the doc's existing convention at lines 135-136); th |
| `A6-PLAT-009` | `content/foundation-companion/integration.html,<br> content/year-2/econometrics-1.html,<br> content/year-2/corporate-finance-and-capital-markets.html` | — | All 25 purely additive edits applied: ' <span data-lesson-state="{id}"></span>' inserted immediately before the closing </li> of integration.html lines 58-66 (fc-integration-l01..l09), econometrics-1.html lines 58-65 (y2-econometr |
| `A6-PLAT-010` | `data/parts/assessments-fc-integration.js` | — | Added moduleId: "fc-integration", subject: "mathematics", level: "intermediate" between title and required in the fc-integration-ps1 record (now lines 10-12). Used the auditor-corrected level "intermediate", NOT the original findi |

## FIX-12 — scope: probability-statistics (4 defects)

| Defect | File(s) | Edits | What changed |
|---|---|---|---|
| `A6-PROB-001` | `content/foundation-companion/probability/lesson-01-axioms-counting.html` | 2 | Two sites, each anchor unique (grep -c = 1). Line 219: 'factor of roughly 11 at \(n = 23\)' -> 'factor of roughly 8 at \(n = 23\)'. Line 379 (quiz q5 explain): 'about eleven times smaller' -> 'about eight times smaller'. Verified: |
| `A6-PROB-002` | `content/foundation-companion/probability/lesson-05-expectation-variance-proofs.html` | 1 | Line 400, quiz fc-probability-l05-check q2 explain. Applied the brief's primary short variant: 'Answering 96 forgets the covariance term entirely.' -> 'Answering 72 forgets the covariance term entirely.' Anchored on the full sente |
| `A6-PROB-003` | `content/foundation-companion/statistical-inference/lesson-04-confidence-intervals.html` | 1 | Line 245 prose (no JSON involved): 'so 94.81% is within 0.13 standard errors of target' -> 'so 94.81% is within 1.3 standard errors of target'. gap/se = 1.2653 < 1.3, so the 'within' claim is true as written. Verified nothing else |
| `A6-PROB-004` | `content/foundation-companion/statistical-inference/lesson-05-hypothesis-testing-power.html` | 1 | Line 166: added the missing second term rather than changing the value, per brief. '\(\Phi(1.0 - 1.95996) = \Phi(-0.95996) = 0.17008\)' -> '\(\Phi(1.0 - 1.95996) + \Phi(-1.0 - 1.95996) = \Phi(-0.95996) + \Phi(-2.95996) = 0.16854 + |

---

# A7 quality-control fixes (5 August 2026)

Six independent A7 QC sweeps (maths regression, links/anchors, data schema,
render/KaTeX, diff discipline, docs honesty) plus a completeness critic ran over
the whole platform after the A6 fix phase. They produced 23 findings. Each was
verified independently before any edit; the ones below were confirmed and fixed.

| Defect | Severity | File | Fix | Verification |
|---|---|---|---|---|
| `A7-001` | medium | `data/parts/module-y2-econometrics-1.qbank.js` | `\,^{-1}` → `^{-1}` in an OLS-variance distractor. The thin-space atom before a superscript is a KaTeX parse error, so the option rendered as red raw LaTeX. | Confirmed against the site's own KaTeX 0.16.11 in-browser: old string → `Got group of unknown type: 'internal'`; new string → OK. **Pre-existing, not introduced by the fix phase** (`git diff 639a65b..HEAD` does not touch that line). |
| `A7-002` | medium | `data/parts/assessments-ps-year3-b.js` | Q2 mark scheme part (b) awarded `B1+B1` = 2 against a `[3]` tag. Split into three explicit B1 awards. | Sub-part tags (a)[3] (b)[3] (c)[2] = 8; scheme now awards 3+3+2 = 8. Part (c) awards B1+B1 for its `[2]` tag, fixing the reading. |
| `A7-003` | low | `data/parts/assessments-ps-statistics.js` | `ps-statistics-2` Q2(c) used `M1/A1` — the only occurrence in the repo — for a part tagged `[1]`. Changed to `B1`. | Sub-parts (a)[3] (b)[2] (c)[1] = 6, matching the stated total; (a) and (b) already separate awards with semicolons. |
| `A7-004` | low | `data/parts/assessments-y2-econometrics-2-extra.js` | Removed an exam-level `id` that 17 of the 18 exams do not carry and that duplicated its own nested quiz id. | Exams are rendered by array index (`js/render.js:402-410`, `:506`), never by id, so the field was inert. Removing it clears the only cross-namespace id collision in the data layer. |
| `A7-005` | low | `content/year-3/investment-and-portfolio-management/lesson-04-estimation-error-shrinkage-costs.html` | Solution 2(c): `=1.388/0.675=2.056` → `=1.388094/0.675398=2.055225`. | q = 40/1260, √q = 0.178174; (1+√q)²/(1−√q)² = **2.055225**. The stated 2.056 came from dividing 3-d.p.-rounded intermediates (1.388/0.675 = 2.056296). Now matches the six-decimal convention part (b) uses. |
| `A7-006` | low | `tools/fix_katex_lt.py` | Widened the standing KaTeX gate's target globs to include `js/*.js` and the hand-authored `data/*.js`, excluding the four AUTO-GENERATED concatenations. | The gate previously scanned 321 files and missed `js/onboarding.js` (54 math regions) and `data/mappings.js` (15). Both are clean today; this closes the blind spot. Re-run after widening: **0 hazards in 0 files**. |

## A7 findings deliberately NOT fixed

| Finding | Why |
|---|---|
| `data-subject` absent on the Essential Skills 1 and 2 quiz `<div>`s, and their `patterns` arrays all null | **False positive.** Both module data files state it in their own headers: *"No subject tag is applied because the module sits outside the platform's technical subject areas."* These are professional-skills modules; not tagging them is the documented design. Essential Skills 3 differs legitimately (data ethics and algorithmic bias genuinely map to data-science). |
| All 9 exam `markScheme` fields are unreachable — `js/render.js` reads `markScheme` only for problem sets and case studies/essays; exams route through `quizBlock`, which never reads it | Real, and the same root cause as `A6-PLAT-005`. Both fixes exceed "minimal": surface the field in `quizBlock` (a renderer behaviour change), or delete 9 authored mark schemes. Recorded as open. |
| Choice-position bias (819/1,161 MC items key index 0) | See `docs/A6_VERIFICATION_REPORT.md`. No minimal fix: permuting would falsify the 46 explanations that reference choice positions. |
| Three crosswalk "cross-linked to …" rows, and ESG classified "not covered" while two identically-treated topics are called "thin" | Corrected in the crosswalk as documentation accuracy, not content defects — see the A7 final quality report. |
