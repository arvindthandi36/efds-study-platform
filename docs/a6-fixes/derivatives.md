# A6 fixes applied — scope: derivatives

All ten defects in the brief were applied: 19 string replacements across 6 files.
`tools/build.py` was NOT run (orchestrator runs it once at the end); `data/generated.js`
and `data/assessments.js` were NOT edited.

---

## A6-DERIVA-001
**File:** `data/parts/assessments-y3-derivatives-and-structured-products-extra.js` (lines 57 markScheme, 64 solutionsHtml)

Replacement 1 (markScheme, 1 occurrence):
- old: `at \\(g = 15.027380/85 = 19.0393\\%\\)`
- new: `at \\(g = 16.183424/85 = 19.0393\\%\\)`

Replacement 2 (solutionsHtml, 1 occurrence):
- old: `when \\(0.85g\\times100 = 15.027380\\)`
- new: `when \\(0.85g\\times100 = 16.183424\\)`

**Verification:** grep confirms both new strings present exactly once; `15.027380` now occurs
0 times in the file. `19.0393` left unchanged at both sites, as instructed. Double-backslash
JS-string form preserved throughout.

## A6-DERIVA-002
**File:** `content/year-3/derivatives-and-structured-products/lesson-03-black-scholes-implied-vol-surface.html` (lines 204, 691)

- old: `so the quote is 0.005950 <em>below</em> the floor`
- new: `so the quote is 0.055950 <em>below</em> the floor`
- old: `The quote 50.60 is below it by 0.005950`
- new: `The quote 50.60 is below it by 0.055950`

**Verification:** `0.055950` now at lines 204 and 691; `0.005950` occurs 0 times. Both sites are
plain prose outside `\( … \)`, so single-backslash HTML KaTeX delimiters were untouched.

## A6-DERIVA-003
**File:** `content/year-3/derivatives-and-structured-products/lesson-04-greeks-delta-hedging.html` (line 190)

- old: `under one per cent of the premium.`
- new: `about 3% of the premium.`

**Verification:** row now reads
`<tr><td>Rho</td><td>&minus;24.99 per basis point</td><td>Small — 100 basis points of rate rise costs about 2,499, about 3% of the premium.</td></tr>`.
`&minus;` entity and em dash preserved. `under one per cent` occurs 0 times in the file.

## A6-DERIVA-004
**File:** `content/year-3/derivatives-and-structured-products/lesson-04-greeks-delta-hedging.html` (lines 180, 642)

1. old: `=-9.773074/1.414214=-6.910449\); the second is \(-0.04\times98.019867\times0.509872=-1.999262\)`
   new: `=-9.773074/1.414214=-6.910607\); the second is \(-0.04\times98.019867\times0.509872=-1.999105\)`
2. old: `=-\dfrac{9.773074}{1.414214}=-6.910449\)`
   new: `=-\dfrac{9.773074}{1.414214}=-6.910607\)`
3. old: `\(+0.04\times98.019867\times0.490128=+1.921532\)`
   new: `\(+0.04\times98.019867\times0.490128=+1.921690\)`
4. old: `\(\Theta_p=-6.910449+1.921532=-4.988917\)`
   new: `\(\Theta_p=-6.910607+1.921690=-4.988917\)`

**Verification:** line 642 now reads
`… =-\dfrac{9.773074}{1.414214}=-6.910607\). Second term: \(N(-d_2)=1-0.509872=0.490128\), so \(+0.04\times98.019867\times0.490128=+1.921690\). Sum: \(\Theta_p=-6.910607+1.921690=-4.988917\) per year.`
The three old values (`6.910449`, `1.999262`, `1.921532`) occur 0 times in the file. Totals
`-8.909711` and `-4.988917` untouched, per the brief. Single-backslash HTML form preserved.

## A6-DERIVA-005
**File:** `content/year-3/derivatives-and-structured-products/lesson-05-spreads-exotics-structured-products.html` (line 749)

- old: `could obtain 87.26% participation`
- new: `could obtain 87.19% participation`

**Verification:** new string present at line 749; `87.26` occurs 0 times in the file. The
displayed `0.871857=87.19\%`, the `22.19` gap and the `4.13` PV were left untouched.

## A6-DERIVA-006
**File:** `content/year-3/derivatives-and-structured-products/lesson-04-greeks-delta-hedging.html` (lines 235, 576)

- old: `reporting the carry of a hedged book, and the difference is 29% of the theta figure.`
- new: `reporting the carry of a hedged book, and the difference is 22% of the theta figure.`
- old: `and \(-0.027423\), a difference of 29% of the theta figure.`
- new: `and \(-0.027423\), a difference of 22% of the theta figure.`

**Verification:** `% of the theta figure` now reads `22%` at both 235 and 576; `29%` occurs
0 times in the file. `-0.035356` and `-0.027423` untouched.

## A6-DERIVA-007
**File:** `content/year-3/derivatives-and-structured-products/lesson-01-forwards-futures-payoffs-parity.html` (lines 262–263, 624–625)

1. old: `value \(S_{t_1}-K+D\) where \(S_{t_1}\) is the cum-dividend price`
   new: `value \(S_{t_1}-K\) where \(S_{t_1}\) is the cum-dividend price`
2. old: `$$S_{t_1}-K+D\ &gt;\ S_{t_1}-D-Ke^{-r(T-t_1)}+D\quad`
   new: `$$S_{t_1}-K\ &gt;\ S_{t_1}-D-Ke^{-r(T-t_1)}\quad`
3. old: `and the holder then owns the share and collects \(D\), so the total is \(S_{t_1}-K+D\) valued at \(t_1\)`
   new: `and the share so obtained is still cum-dividend, so the total is \(S_{t_1}-K\) valued at \(t_1\)`
4. old: `\(S_{t_1}-K+D&gt;(S_{t_1}-D)-Ke^{-r(T-t_1)}+D\), that is`
   new: `\(S_{t_1}-K&gt;(S_{t_1}-D)-Ke^{-r(T-t_1)}\), that is`

**Verification:** re-read of lines 262–263 and 624–625 confirms the new bytes. `&gt;` escapes
preserved at all three sites that carried them; `$$ … $$` display delimiters intact; the
`\quad\Longleftrightarrow\quad D\ &gt;\ K\bigl(1-e^{-r(T-t_1)}\bigr).$$` tail on line 263 is
unchanged and still follows correctly from the corrected inequality. On line 625 the surviving
intermediate step `that is \(-K+D&gt;-Ke^{-r(T-t_1)}\)` remains valid (add \(D\) to both sides of
the corrected inequality), so no further edit was needed there.

## A6-DERIVA-009
**File:** `content/year-3/derivatives-and-structured-products/lesson-01-forwards-futures-payoffs-parity.html` (line 655, quiz stem)

- old: `A one-year European call struck at \\(K=110\\)`
- new: `A European call struck at \\(K=110\\)`

**Verification:** line 655 now begins `"q": "A European call struck at \\(K=110\\) on a non-dividend share …`.
`one-year European call` occurs 0 times repo-wide outside `docs/`. Double-backslash JS-string
form preserved. `T=0.75`, the key `3.47` and the tolerance were untouched.

## A6-PLAT-006
**File:** `content/year-3/derivatives-and-structured-products/lesson-05-spreads-exotics-structured-products.html` (line 822)

- old: `<a href="../../../projects.html#option-pricer">option-pricing engine</a>`
- new: `<a href="../../../projects.html#options-pricing-tool">option-pricing engine</a>`

**Verification:** new href present at line 822; `#option-pricer"` occurs 0 times in the file.
The sibling `#var-engine` link in the same paragraph was not touched.

## A6-DERIVA-008b
**File:** `data/parts/module-y3-derivatives-and-structured-products.qbank.js` (line 392, `explain`)

Applied as one contiguous replacement covering both numbers:
- old: `repay \\(60e^{0.05} = 63.0770\\) plus storage \\(1.2735\\) accumulated`
- new: `repay \\(60e^{0.05} = 63.0763\\) plus storage \\(1.2742\\) accumulated`

**Verification:** the full string
`repay \\(60e^{0.05} = 63.0763\\) plus storage \\(1.2742\\) accumulated, total 64.3505`
is present at line 392; `63.0770` and `1.2735` occur 0 times in the file. `choices`, `answer: 1`,
and the `64.3505` total were untouched.

---

## Structural sanity checks

- `git diff --numstat` on the two edited `data/parts/*.js` files: 2/2 and 1/1 — line counts unchanged
  (196 and 550 lines respectively, same as before).
- Crude string-stripped bracket balance on both edited parts files: braces 0, brackets 0,
  `"` parity 0. The `assessments-…-extra.js` file shows parens −1, but the identical −1 is
  present in the `HEAD` version of the same file, so it is an artefact of the naive stripper
  (apostrophes in prose), not a regression from these edits.
- `git diff --word-diff` over `content/year-3/derivatives-and-structured-products/` and
  `data/parts/` shows exactly the 19 intended token changes and nothing else in this scope.
  (Other files in the working tree carry other agents' scopes; none were touched here.)
- `node --check` was unavailable in this environment (`node: command not found`), so the
  Python balance check above stands in for it.

---

## OBSERVATIONS (noticed, not fixed)

1. **Generated mirrors are stale until the build runs.** `data/assessments.js` still contains
   `15.027380` twice and `data/generated.js` still contains `63.0770` once. Per the hard rules I
   did not edit those files and did not run `tools/build.py`; the orchestrator's final build will
   refresh them. Nothing else in this scope has a generated mirror: `K=110` does not appear in
   `data/generated.js`, and the lesson-01 quiz stem lives only in the hand-maintained HTML.

2. **A6-DERIVA-004 residual rounding artefact (expected, per brief).** After the fix the call
   line's two six-decimal components sum to −8.909712 while the printed total remains −8.909711.
   The brief states this is unavoidable at six decimals (no single first term makes both the call
   and put sums exact), so it was left as-is.

3. **A6-DERIVA-003 wording style.** The replacement `about 3% of the premium.` uses the numeric
   `3%` form while the surrounding table cell uses spelled-out prose elsewhere on the page
   (`under one per cent` was the only spelled-out percentage in that column). Other
   "% of the premium" statements on the page (lines 372, 419–421, 685) already use the numeric
   form, so the new text matches the dominant convention. Applied exactly as specified; noted only
   for the record.

4. **Not a defect, checked and clear.** `data/parts/assessments-y3-derivatives-and-structured-products-extra.js`
   also contains a `European call struck at …` stem, but it is a different item and does not carry
   the stale `one-year` descriptor, so A6-DERIVA-009 needed no companion edit there.
