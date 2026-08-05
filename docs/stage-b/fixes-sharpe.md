# B-fc-python-013 — Sharpe standard error applied at the wrong frequency

**File:** `content/foundation-companion/python/lesson-04-capstone-fund-factsheet.html`
**Job:** `sharpe` — nine coordinated sites, all applied.
**QC:** `python3 tools/check.py` → `checked 186 HTML files, 160 quizzes / QC clean`. Quiz JSON re-parsed after every quiz edit. `data/generated.js`, `data/assessments.js` untouched; `tools/build.py` not run.

## The defect

Lo's approximation `se(S) = sqrt((1 + S^2/2)/n)` requires the Sharpe estimate and `n` at the **same frequency**. The page fed the **annualised** Sharpe (0.18) into the formula with `n = 36` **monthly** observations, understating the standard error by a factor of `sqrt(12)` ≈ 3.46. The page then contradicted itself one bullet later, where the information-ratio standard error is correctly given as `1/sqrt(T years) = 1/sqrt(3) = 0.58`. Nine passages carried the wrong convention consistently, so all nine were corrected together.

## Verification arithmetic (recomputed independently, `python3`)

| Quantity | Value |
|---|---|
| `S_ann = (0.0480 − 0.0200)/0.1568` | `0.17857142857` (prints as 0.18) |
| `S_monthly = S_ann/sqrt(12)` | `0.05154913118` |
| `S_monthly^2` | `0.00265731293` |
| `S_monthly^2/2` | `0.00132865646` |
| `(1 + S_m^2/2)/36` | `0.02781468490` |
| `se(S_monthly)` | `0.16677735129` → **0.166777** |
| `se(S_ann) = sqrt(12) × se(S_m)` | `0.57773369196` → **0.577734** |
| cross-check `1/sqrt(3)` | `0.57735026919` (agrees to 4 d.p. — this is the internal contradiction resolved) |
| t-stat `= 0.178571/0.577734` | `0.30908952` → **about a third of a standard error**, not "about one" |
| half-width `1.96 × se` | `1.13235804` → **±1.13** |
| 95% interval | `−0.95378661` to `+1.31092946` → **−0.95 to +1.31** |
| `n` for `se_ann = 0.10` | `12(1 + S_m^2/2)/0.10^2 = 1201.594` months `= 100.13` years → **about 100 years** |
| `n` for `se_ann = 0.05` | `4806.378` months `= 400.53` years → **about 400 years** |
| halving ratio | `4806.378/1201.594 = 4.000` exactly — halving se needs 4× the data, so **3 years → 12 years** |

The old figures (`0.16799`, `±0.33`, `−0.15` to `+0.51`, `101.6` months / 8.5 years, `406` months / 34 years, `eight to nine years`, quiz/interview `0.17`) all followed from the same single error and all move together.

## The nine sites

### Site 1 — sceptical-reading bullet (was ~line 397)

**Old**
```
On thirty-six observations the standard error of a Sharpe ratio is roughly \(\sqrt{(1 + \hat S^2/2)/n} = \sqrt{(1 + 0.016)/36} = 0.168\), so \(0.18\) is about one standard error from zero.
```

**New**
```
On thirty-six observations the standard error of a Sharpe ratio is roughly \(\sqrt{(1 + \hat S^2/2)/n}\), but the estimate and \(n\) must be at the same frequency: the monthly Sharpe is \(0.178571/\sqrt{12} = 0.051549\), giving \(\sqrt{(1 + 0.001329)/36} = 0.166777\) a month, and annualising multiplies that by \(\sqrt{12}\) to give \(0.578\) — essentially the \(1/\sqrt{3} = 0.58\) of the bullet below. So \(0.18\) is about a third of a standard error from zero.
```

The trailing sentence (`The honest sentence is "no evidence of risk-adjusted outperformance", not "outperformed".`) is unchanged and is now better supported. The explicit tie to `1/sqrt(3) = 0.58` points at the very next bullet, which already carried that figure.

### Site 2 — practice question 3(b) stem (was ~line 580)

The stem previously *instructed* the student to commit the error (`compute it for n = 36` with the annualised S).

**Old**
```
(b) The approximate standard error of a Sharpe estimate is \(\sqrt{(1 + \hat S^2/2)/n}\); compute it for \(n = 36\) and state what can honestly be concluded.
```

**New**
```
(b) The approximate standard error of a Sharpe estimate is \(\sqrt{(1 + \hat S^2/2)/n}\), and it requires the estimate and \(n\) at the same frequency; convert the Sharpe ratio to a monthly figure, compute the standard error over \(n = 36\) months, annualise it, and state what can honestly be concluded.
```

Parts (a) and (c) of the question untouched.

### Site 3 — Solution 3(b) lead-in and KaTeX display (was ~lines 606–607)

**Old**
```
<p>(b) <em>Standard error.</em> With \(\hat S = 0.17857\), \(\hat S^2 = 0.031887\), so</p>
$$\mathrm{se} = \sqrt{\frac{1 + 0.031887/2}{36}} = \sqrt{\frac{1.015944}{36}} = \sqrt{0.028221} = 0.16799 .$$
```

**New**
```
<p>(b) <em>Standard error.</em> The formula holds only when \(\hat S\) and \(n\) are at the same frequency, and \(n = 36\) counts months, so the monthly Sharpe is what goes in: \(\hat S_{\text{monthly}} = 0.178571/\sqrt{12} = 0.051549\), whose square is \(0.002657\). Annualising then multiplies both the estimate and its standard error by \(\sqrt{12}\):</p>
$$\mathrm{se}(\hat S_{\text{monthly}}) = \sqrt{\frac{1 + 0.002657/2}{36}} = \sqrt{\frac{1.001329}{36}} = \sqrt{0.027815} = 0.166777, \qquad \mathrm{se}(\hat S) = \sqrt{12} \times 0.166777 = 0.577734 .$$
```

`\qquad` and `\text{...}` were both already in use on this page (line 65), so the display keeps house style. Six-decimal intermediates retained.

### Site 4 — Solution 3(b) interpretation (was ~line 608)

**Old**
```
The estimate is therefore \(0.18 \pm 0.33\) at 95% confidence, an interval running from about \(-0.15\) to \(+0.51\). What can honestly be concluded: <strong>nothing about risk-adjusted skill</strong>. The point estimate is roughly one standard error from zero, and the data are equally consistent
```

**New**
```
That is almost exactly the \(1/\sqrt{3} = 0.58\) the report already quotes for a three-year information ratio, as it should be. The estimate is therefore \(0.18 \pm 1.13\) at 95% confidence, an interval running from about \(-0.95\) to \(+1.31\). What can honestly be concluded: <strong>nothing about risk-adjusted skill</strong>. The point estimate is about a third of a standard error from zero, and the data are equally consistent
```

Remainder of the paragraph unchanged.

### Site 5 — Solution 3(c) sample size (was ~line 609)

**Old**
```
Solve \(0.10 = \sqrt{1.015944/n}\): squaring gives \(0.01 = 1.015944/n\), so \(n = 101.6\) months, that is <strong>about 8.5 years</strong> of monthly data. To halve the standard error again, to \(0.05\), would take \(n = 406\) months — nearly 34 years,
```

**New**
```
Solve \(0.10 = \sqrt{12}\sqrt{1.001329/n}\): squaring gives \(0.01 = 12 \times 1.001329/n\), so \(n = 1201.6\) months, that is <strong>about 100 years</strong> of monthly data. To halve the standard error again, to \(0.05\), would take \(n = 4806\) months — about 400 years,
```

The trailing clause (`over which the fund's strategy, its manager and its market will all have changed…`) is unchanged and is now far more forceful.

### Site 6 — Solution 5, back-reference to solution 3 (was ~line 622)

**Old**
```
(i) a longer history, since eight to nine years would halve the standard error on the Sharpe ratio, as solution 3 computes;
```

**New**
```
(i) a longer history, since halving the standard error on the Sharpe ratio takes four times the data — twelve years rather than three, the same fourfold step solution 3 computes between \(\mathrm{se} = 0.10\) and \(\mathrm{se} = 0.05\);
```

The back-reference now resolves: solution 3's `1201.6 → 4806` step is exactly 4×, matching the general `sqrt(n)` rule, and 3 years → 12 years is that rule applied from the sample actually in hand.

### Site 7 — quiz question 5 stem (was ~line 656)

**Old** `…over 36 monthly observations, with an approximate standard error of 0.17. What is the honest conclusion?`
**New** `…over 36 monthly observations, with an approximate standard error of 0.58. What is the honest conclusion?`

### Site 8 — quiz question 5 `explain` (was ~line 660)

**Old**
```
A point estimate one standard error from zero supports no directional claim: the 95% interval runs from about −0.15 to +0.51.
```

**New**
```
A point estimate about a third of a standard error from zero supports no directional claim: the 95% interval runs from about −0.95 to +1.31.
```

U+2212 MINUS SIGN preserved (`e2 88 92`, verified by hexdump before and after). Rest of the `explain` string unchanged.

### Site 9 — interview script (was ~line 667)

**Old** `a Sharpe ratio of 0.18 over 36 months has a standard error of 0.17, so the honest conclusion`
**New** `a Sharpe ratio of 0.18 over 36 months has a standard error of about 0.58 once the annualisation is carried through, so the honest conclusion`

## Invariants checked after the edits

- Quiz JSON parses (`json.loads` on the extracted block): id `fc-python-l04-check`, 5 questions.
- `answer` indices unchanged: `−0.25` (numeric, `tolerance` 0.001 unchanged) then `0, 0, 0, 0`. Choice 0 of question 5 ("the sample cannot distinguish … from zero") remains correct and is now the only tenable answer.
- `choices` lengths `4, 4, 4, 4` and `patterns` lengths `4, 4, 4, 4` unchanged; no pattern id retagged, so no lookup in `data/mistake-patterns.js` was required.
- Character forms: U+2014 em dash ×119, U+2212 minus ×3, `£` ×2, `&lt;` ×30, no U+2013 (none present before either).
- Backslash convention held: 252 `\(` / 252 `\)` single-backslash in prose; 4 double-backslash `\\(` inside the JSON quiz block; the one `\\(` outside it is the pre-existing KaTeX `renderMathInElement` delimiter config on line 14 (JS string literal) and was not touched.
- KaTeX delimiter balance: 257 segments scanned, 0 with unbalanced braces; `$$` count 10 (even).
- No element ids, URLs or anchors changed.

## Not mine

The working tree also shows a change to the *preceding* bullet (`The fund beat the benchmark…`, ~line 396). That edit was already present in the working tree before this job began — it appears in my first read of the file and is not part of B-fc-python-013. I did not touch it.
