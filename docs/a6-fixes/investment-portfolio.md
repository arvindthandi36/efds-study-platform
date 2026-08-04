# A6 fixes applied — scope: investment-portfolio

All 11 defects in the brief were applied. Every anchor was grepped before editing and every
edited region was re-read afterwards. No file other than the six listed below was touched.
`data/generated.js` and `data/assessments.js` were **not** edited (auto-generated); `tools/build.py`
was **not** run.

Files edited (line counts unchanged in all cases; every edit is a 1:1 in-line replacement):

| File | Lines touched |
|---|---|
| `content/year-3/investment-and-portfolio-management/lesson-01-portfolio-mathematics-matrix-form.html` | 128, 129, 130, 282, 458, 583, 605 |
| `content/year-3/investment-and-portfolio-management/lesson-03-capm-factors-alpha-beta.html` | 703 |
| `content/year-3/investment-and-portfolio-management/lesson-04-estimation-error-shrinkage-costs.html` | 685 |
| `content/year-3/investment-and-portfolio-management/lesson-05-fixed-income-risk-var-attribution.html` | 194, 310, 676, 740 |
| `data/parts/module-y3-investment-and-portfolio-management.qbank.js` | 398 |
| `data/parts/assessments-y3-investment-and-portfolio-management-extra.js` | 38, 39, 46, 54, 57 |

---

## A6-INVEST-001

- **File:** `content/year-3/investment-and-portfolio-management/lesson-01-portfolio-mathematics-matrix-form.html` (line 458)
- **Old:** `a "volatility" of \(83.8\%\)`
- **New:** `a "volatility" of \(73.35\%\)`
- **Verification:** anchor occurred exactly once before the edit (`83.8` count in file = 1). After the
  edit `83.8` count = 0 and `73.35` count = 2 (the new one plus the pre-existing solution figure at
  line 448). Single-backslash `\(` … `\)` HTML form preserved. `git diff` shows one changed line.

## A6-INVEST-002

- **File:** `data/parts/module-y3-investment-and-portfolio-management.qbank.js` (line 398)
- **Old:** `The Kupiec proportion-of-failures statistic is 7.73 against a 5% critical value of 3.84.`
- **New:** `The Kupiec proportion-of-failures statistic is 7.11 against a 5% critical value of 3.84.`
- **Verification:** `7.73` count in file was 1 before, 0 after; `7.11` count 0 before, 1 after. The
  `answer` index and every other field of the item were left untouched. Brace/bracket/paren balance
  after the edit: `{}` 356/356, `[]` 68/68, `()` 489/489; no line has an odd number of unescaped
  double quotes. **Build not run** (per instructions) — `data/generated.js` still carries the old
  `7.73` string and will pick this up when the orchestrator runs `tools/build.py`.

## A6-INVEST-003

- **File:** `content/year-3/investment-and-portfolio-management/lesson-05-fixed-income-risk-var-attribution.html` (line 310)
- **Old:** `<td>£357,826.05</td><td>£358,589.99</td>`
- **New:** `<td>£357,826.05</td><td>£357,858.71</td>`
- **Verification:** `358,589.99` count 1 before, 0 after; `357,858.71` count 0 before, 2 after (the
  new table cell plus the pre-existing lab expected-output at line 497, which now agree). The other
  23 cells of the row are byte-identical in the diff.

## A6-INVEST-004

- **File:** `data/parts/assessments-y3-investment-and-portfolio-management-extra.js` (lines 38 and 54)
- **Site 1 (line 38) old:** `\\(\\mathbf{x}=(0.00633246,\\,0.00095574,\\,0.00053860)\\)`
- **Site 1 new:** `\\(\\mathbf{x}=(0.00633170,\\,0.00095588,\\,0.00053922)\\)`
- **Site 2 (line 54) old:** `0.00633246+0.00095574+0.00053860=0.00782680`
- **Site 2 new:** `0.00633170+0.00095588+0.00053922=0.00782680`
- **Verification:** each old token had count 2 before and 0 after; each new token has count 2. The
  stated sum `0.00782680` is unchanged (count still 3) and the mark-scheme weights
  `(0.808977, 0.122129, 0.068894)`, return `4.710856%`, variance `127.766180` and volatility
  `11.303370%` were not touched. Double-backslash `\\(` JS-string form preserved throughout.

## A6-INVEST-005

- **File:** `data/parts/assessments-y3-investment-and-portfolio-management-extra.js` (lines 39, 46, 57)
- **Site 1 (line 39) old:** `\\(\\mathbf{x}=(0.01829231,\\,0.01460633)\\)`
- **Site 1 new:** `\\(\\mathbf{x}=(0.01941868,\\,0.01550571)\\)`
- **Site 2 (line 57) old:** `\\mathbf{x}=(0.01829231,0.01460633)\\), whose entries sum to \\(0.03289864\\)`
- **Site 2 new:** `\\mathbf{x}=(0.01941868,0.01550571)\\), whose entries sum to \\(0.03492438\\)`
- **Site 3 (line 46) old:** `M1 for \\(\\mathbf{1}^{\\top}\\mathbf{x}=0.03289864\\)`
- **Site 3 new:** `M1 for \\(\\mathbf{1}^{\\top}\\mathbf{x}=0.03492438\\)`
- **Verification:** `0.01829231`, `0.01460633` and `0.03289864` each had count 2 before and 0 after;
  `0.01941868`, `0.01550571` and `0.03492438` each have count 2 after. Note site 1 uses the
  `,\\,` separator and site 2 the bare `,` separator — both forms were preserved exactly as found.
  Downstream mark-scheme values (weights `0.556021 / 0.443979`, excess return `6.775918%`, volatility
  `13.928992%`, Sharpe `0.486461`, `k=1.328233`, CML `10.756306%`) untouched. Post-edit file balance:
  `{}` 322/322, `[]` 51/51, `()` 654/654; no odd-quote lines.

## A6-INVEST-006

- **File:** `content/year-3/investment-and-portfolio-management/lesson-05-fixed-income-risk-var-attribution.html` (line 740)
- **Old:** `Dropping the correlation term gives £171,690 and over-states the risk by 4.6%`
- **New:** `Dropping the correlation term gives £170,634 and over-states the risk by 4.0%`
- **Verification:** `171,690` count 1 before, 0 after; `170,634` count 1 after; `4.6%` count 1 before,
  0 after. Confined to line 740 (the `explain` string of the third check item) — the `answer` 164116
  and `tolerance` 60 are untouched, and the docs/ evidence copies of the old string were not touched.

## A6-INVEST-007

- **File:** `content/year-3/investment-and-portfolio-management/lesson-01-portfolio-mathematics-matrix-form.html` (line 605)
- **Old:** `answering \\(18.03\\%\\) drops the factor of two on the cross term`
- **New:** `answering \\(19.62\\%\\) drops the factor of two on the cross term`
- **Verification:** `18.03` count 1 before, 0 after; `19.62` count 1 after. Double-backslash form
  preserved (this string lives inside the embedded JSON check block). `answer`, `tolerance` and
  `pattern: "algebra-slip"` untouched.

## A6-INVEST-008

- **File:** `content/year-3/investment-and-portfolio-management/lesson-03-capm-factors-alpha-beta.html` (line 703)
- **Old:** `Answering \\(3.85\\) applies beta to the whole market return rather than the premium; answering \\(-0.15\\) uses \\(\\beta=1.0\\).`
- **New:** `Answering \\(3.85\\) forgets to add the risk-free rate; answering \\(2.50\\) uses \\(\\beta=1.0\\).`
- **Verification:** the edited line was re-read in full and still parses as a well-formed JSON string
  (the surrounding `"explain": "…" },` structure is intact, the em dash later in the same string is
  unchanged). The two remaining `-0.15` occurrences in the file are at lines 435 and 438, inside an
  unrelated factor-correlation `np.array` code block, and were not touched.

## A6-INVEST-009

- **File:** `content/year-3/investment-and-portfolio-management/lesson-05-fixed-income-risk-var-attribution.html` (lines 194 and 676)
- **Site 1 (line 194) old:** `Investing \(0.583333\times73.069021=£42.623929\)m in the short zero buys \(42.623929/0.888996=£47.945748\)m of face; investing \(0.416667\times73.069021=£30.445092\)m in the long zero buys \(30.445092/0.555265=£54.830491\)m of face.`
- **Site 1 new:** `Investing \(0.583333\times73.069021=£42.623595\)m in the short zero buys \(42.623595/0.888996=£47.945748\)m of face; investing \(0.416667\times73.069021=£30.445425\)m in the long zero buys \(30.445425/0.555265=£54.830491\)m of face.`
- **Site 2 (line 676) old:** `=17.821206+13.490050=£31.311256\)m`
- **Site 2 new:** `=17.821385+13.489871=£31.311256\)m`
- **Verification:** `42.623929` and `30.445092` each had count 2 before and 0 after; `42.623595` and
  `30.445425` each have count 2 after (money amount and the divisor in the following clause, as
  required). `17.821206` / `13.490050` count 1 → 0; `17.821385` / `13.489871` count 1 each. The
  printed totals `73.069021`, `47.945748`, `54.830491` and `31.311256` are unchanged, as are the
  `£` (U+00A3), em dash (U+2014) and `✓` (U+2713) characters on line 194.

## A6-INVEST-010

- **File:** `content/year-3/investment-and-portfolio-management/lesson-01-portfolio-mathematics-matrix-form.html` (lines 128–130)
- **Old (three consecutive lines):**
  ```
  <p><strong>When does adding a second asset help at all?</strong> Differentiate \(\sigma_p^2(w)\) at \(w=0\), the point of holding only \(B\):</p>
  $$\frac{d\sigma_p^2}{dw}\Big|_{w=0}=2\bigl(\sigma_{AB}-\sigma_B^2\bigr).$$
  <p>A small holding in \(A\) reduces portfolio risk precisely when \(\sigma_{AB}<\sigma_B^2\), that is when \(\rho\sigma_A<\sigma_B\). With \(\sigma_A=16\%\) and \(\sigma_B=20\%\) the threshold is \(\rho<0.8\): at any correlation below \(0.8\), a first slice of the <em>more</em> volatile-looking asset lowers total risk even though its own volatility is lower than \(B\)'s only by a margin the correlation can undo. …
  ```
- **New (three consecutive lines):**
  ```
  <p><strong>When does adding a second asset help at all?</strong> Differentiate \(\sigma_p^2\) with respect to the weight held in \(B\), evaluated at the point of holding only \(A\):</p>
  $$\frac{d\sigma_p^2}{d(1-w)}\Big|_{w=1}=2\bigl(\sigma_{AB}-\sigma_A^2\bigr).$$
  <p>A small holding in \(B\) reduces portfolio risk precisely when \(\sigma_{AB}&lt;\sigma_A^2\), that is when \(\rho\sigma_B&lt;\sigma_A\). With \(\sigma_A=16\%\) and \(\sigma_B=20\%\) the threshold is \(\rho&lt;0.8\): at any correlation below \(0.8\), a first slice of the <em>more</em> volatile asset lowers total risk even though its own volatility is higher than \(A\)'s — higher only by a margin the correlation can undo. …
  ```
  (The unchanged tail of line 130, from "Volatility on its own never decides…" through the
  `lesson-03-capm-factors-alpha-beta.html` link, was left byte-identical.)
- **Verification:** the auditor-corrected version was applied, **not** the original proposal (σ_A=16%,
  σ_B=20% is preserved, so lines 114, 115, 127, 146 and 258 remain consistent). `git diff --unified=0`
  confirms exactly three replaced lines with no line-count change. The em dash before "higher only by"
  is U+2014 and the apostrophe in `\(A\)'s` is the plain ASCII `'`, both matching the brief byte for
  byte. The three `<` comparisons became `&lt;` exactly as the brief specifies; `\rho<0.8` count is now
  0 and `\rho&lt;0.8` count is 1.

## A6-INVEST-011

- **File 1:** `content/year-3/investment-and-portfolio-management/lesson-01-portfolio-mathematics-matrix-form.html`
  - Line 282 old: `<td>\(10.746\%\)</td>` → new: `<td>\(10.747\%\)</td>`
  - Line 583 old: `so \(\sigma_p=0.107465\), that is \(10.746\%\)` → new: `so \(\sigma_p=0.107465\), that is \(10.747\%\)`
  - The "0.111 of a percentage point" sentence on line 583 was deliberately left untouched, per the brief.
- **File 2:** `content/year-3/investment-and-portfolio-management/lesson-04-estimation-error-shrinkage-costs.html` (line 685)
  - Old: `Edges: \((1-0.816497)^{2}=0.033671\) and \((1+0.816497)^{2}=3.299599\). Implied condition number \(=3.299599/0.033671=97.996\)`
  - New: `Edges: \((1-\sqrt q)^{2}=0.033674\) and \((1+\sqrt q)^{2}=3.299660\). Implied condition number \(=\bigl((1+\sqrt q)/(1-\sqrt q)\bigr)^{2}=97.990\)`
  - The self-checking form from the auditor was used (not the first proposal, whose printed division
    would have evaluated to 97.988). `\(\sqrt q=0.816497\)` earlier in the same sentence and the
    trailing "— roughly 98, against a true condition number of 1…" clause (em dash U+2014) are unchanged.
- **Verification:** `10.746` count 2 before, 0 after; `10.747` count 2 after. `0.033671`, `3.299599`,
  `97.996` all count 1 before, 0 after; `0.033674`, `3.299660`, `97.990` count 1 each after. No other
  occurrence of these MP-edge figures exists anywhere in lesson 04.

---

## OBSERVATIONS (noticed, not fixed)

1. **Generated aggregates still stale (expected).** `data/generated.js` still contains
   `statistic is 7.73` (1 occurrence) and `data/assessments.js` still contains `0.00633246` (2) and
   `0.01829231` (2). These are the files the HTML pages actually load. Per the hard rules I did not
   touch them and did not run `tools/build.py`; the orchestrator's single build at the end must run
   for A6-INVEST-002, -004 and -005 to reach the served pages.

2. **A6-INVEST-010 incidentally changes `<` to `&lt;`.** The brief's replacement text encodes the three
   inequality signs as `&lt;` where the old line used raw `<`. I applied it verbatim as instructed.
   This is consistent with repo convention (122 files under `content/` already use `&lt;`), and KaTeX
   renders the entity fine, so I flag it only because it is a change beyond the numeric defect itself.

3. **A6-INVEST-009's site-1 fix makes line 194 self-consistent but the numbers are now rounded from a
   different exact quantity than the printed weights.** `0.583333 × 73.069021` literally evaluates to
   `42.623571`, not the new `42.623595` (which is the exact 7/12 split). This is what the auditor
   intended — the face amounts printed one clause later require the exact fraction — but a reader
   multiplying the two printed six-decimal figures will land 2.4e-5 away. Left exactly as briefed.

4. **`docs/` copies of the old strings remain.** `docs/A6_VERIFICATION_REPORT.md` and
   `docs/a6-verification/*.md` quote several of the now-corrected strings (e.g. `£171,690`,
   `4.6%`) as evidence. Those are verification records, not content, and were correctly left alone.

5. No new defects were found in the edited regions.
