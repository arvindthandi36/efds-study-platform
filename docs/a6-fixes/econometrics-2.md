# A6 fixes applied — scope: econometrics-2

Applied 2026-08-04. Three defects, four string replacements, three files. No other files touched
by this agent. `tools/build.py` NOT run (orchestrator runs it once at the end). No `data/parts/`,
`data/generated.js`, or `data/assessments.js` edits were required or made — all three defects live
in hand-authored lesson HTML.

---

## A6-ECONOM-002

- **File:** `/Users/arvindthandi/efds-study-platform/content/year-2/econometrics-2/lesson-05-forecasting-evaluation.html` (line 691)
- **Status:** applied (1 replacement)

**Old string (exact):**

```
=\sqrt{137.083333/144}=0.975767
```

**New string (exact):**

```
=\sqrt{137.083333/144}=0.975688
```

**Pre-edit anchor check:** `grep -c` = 1; `grep -o '0\.975767' | wc -l` = 1 (single occurrence in
the whole file, so no ambiguity about which numeral was replaced).

**Post-edit verification:**
- Re-read line 691. It now ends: `The Harvey&ndash;Leybourne&ndash;Newbold factor also changes, to \(\sqrt{(144+1-8+12/144)/144}=\sqrt{137.083333/144}=0.975688\).</p>`
- `grep -c '0\.975767'` on the file = 0 (no residue).
- Surrounding bytes untouched: the `&ndash;` entities in "Harvey&ndash;Leybourne&ndash;Newbold",
  the single-backslash HTML form `\(`/`\)`, and the intermediate `137.083333/144` are all byte-identical to HEAD.
- Independent arithmetic recheck (Decimal, prec=40): `sqrt((144+1-8+12/144)/144)` = 0.9756882660935267149…
  → **0.975688** at 6 d.p. Confirms the new value.
- File line count unchanged: 801 → 801.

---

## A6-ECONOM-003

- **File:** `/Users/arvindthandi/efds-study-platform/content/year-2/econometrics-2/lesson-02-ar-ma-arma-box-jenkins.html` (lines 517, 518)
- **Status:** applied (2 replacements)

**Edit 1 — old string (exact):**

```
0.000036540=0.833118
```

**Edit 1 — new string (exact):**

```
0.000036540=0.833103
```

**Edit 2 — old string (exact):**

```
Since \(0.833118&lt;7.814728\)
```

**Edit 2 — new string (exact):**

```
Since \(0.833103&lt;7.814728\)
```

**Pre-edit anchor check:** each anchor `grep -c` = 1; `grep -o '0\.833118' | wc -l` = 2 total in the
file, i.e. exactly the two sites named by the brief and no third occurrence elsewhere.

**Post-edit verification:**
- Line 517 now ends: `\(Q(4)=22{,}800\times0.000036540=0.833103\).</p>`
- Line 518 now reads: `(b) Degrees of freedom \(m-p-q=4-1-0=3\). Since \(0.833103&lt;7.814728\), the null of no remaining autocorrelation is not rejected; the p-value is 0.8415.</p>`
- `grep -c '0\.833118'` on the file = 0 (no residue).
- **`&lt;` escape preserved** — verified by direct grep of the literal `&lt;` in the new line-518 bytes;
  it was not converted to a raw `<`, so the KaTeX/FIX-01 escaping convention is intact.
- The four displayed term values (`0.000016779`, `0.000006081`, `0.000002721`, `0.000010959`), the
  displayed sum `0.000036540`, the `22{,}800` thousands-brace form, the critical value `7.814728`,
  and the p-value `0.8415` were all left untouched — only the two `0.833118` numerals changed.
- Independent arithmetic recheck (Decimal, prec=40): `22800 * (0.0025/149 + 0.0009/148 + 0.0004/147 + 0.0016/146)`
  = 0.8331028142442791965… → **0.833103** at 6 d.p. Confirms the new value.
- File line count unchanged: 748 → 748.

---

## A6-ECONOM-004

- **File:** `/Users/arvindthandi/efds-study-platform/content/year-2/econometrics-2/lesson-04-unit-roots-spurious-cointegration.html` (line 654)
- **Status:** applied (1 replacement)

**Old string (exact):**

```
Note the short-run coefficient \(b_0=0.9\) exceeds the long-run multiplier is not the case here
```

**New string (exact):**

```
Note that the short-run coefficient \(b_0=0.9\) does not exceed the long-run multiplier here
```

**Pre-edit anchor check:** `grep -c` = 1.

**Post-edit verification:**
- Line 654 now reads in full: `<p><em>(c)</em> The disequilibrium decays as \(u_t\approx(1+\alpha_y)u_{t-1}=0.7u_{t-1}\), so the half-life is \(\dfrac{\ln0.5}{\ln0.7}=\dfrac{-0.693147}{-0.356675}=1.9434\) periods. Note that the short-run coefficient \(b_0=0.9\) does not exceed the long-run multiplier here (\(0.9&lt;1.3333\)), so the adjustment to a permanent shift in \(x\) is gradual and monotone rather than overshooting.</p>`
- Word-level diff confirms the change is exactly `+that`, `exceeds` → `does not exceed`, and deletion
  of `is not the case`. Nothing else on the line moved.
- **Left untouched as instructed:** the escaped parenthetical `(\(0.9&lt;1.3333\))` — including its
  `&lt;` escape — and the `rather than overshooting` clause. Also untouched: the half-life chain
  `-0.693147 / -0.356675 = 1.9434`.
- Semantic recheck: long-run multiplier `(0.9-0.5)/(1-0.7)` = 1.3333…, and `0.9 < 1.3333` is True, so
  the new sentence ("does not exceed") agrees with the parenthetical it introduces. The old text's
  two candidate readings were contradictory; the new text has one reading and it is the correct one.
- File line count unchanged: 772 → 772.

---

## Global sanity checks

- `git diff --stat` for my three files: `4 ++--` (lesson-02), `2 +-` (lesson-04), `2 +-` (lesson-05)
  — i.e. exactly 4 changed lines, 4 insertions / 4 deletions, no line-count drift in any file.
- No `.js` file was edited by this agent, so the brace/quote balance check on `data/parts/` was not
  applicable. (Other entries appearing in `git status` — year-1 mathematical-foundations,
  econometrics-1, year-3 financial-engineering, and
  `data/parts/assessments-y3-derivatives-and-structured-products-extra.js` — are from other
  concurrently-running scope agents and were **not** touched by me; my diff is confined to
  `content/year-2/econometrics-2/`.)
- `tools/build.py` was not run and no generated file was written.

---

## OBSERVATIONS (noticed, NOT fixed — out of scope)

1. **`lesson-05-forecasting-evaluation.html` line 689 — HLN factor for h=1 is rounded up in the last
   digit.** The page prints `\(\sqrt{(144+1-2)/144}=\sqrt{143/144}=0.996523\)`. Exact value
   (Decimal, prec=40) is 0.9965217285917831684… which rounds to **0.996522** at 6 d.p., so the
   printed `0.996523` is one in the last place too high. This was flagged by the A6-ECONOM-002
   auditor as adjacent-but-out-of-scope and I did not touch it.

   Caveat for whoever picks this up: it is **not** a one-numeral fix. The same line derives
   `\(\mathrm{DM}^{*}=-1.666667\times0.996523=-1.660872\)`, and −1.666667 × 0.996523 = −1.660871998…
   → −1.660872, so the printed product is internally consistent with the *wrong* factor. Using the
   correct 0.996522 (or full precision) gives −1.66087 / −1.660870. Line 690 then re-uses the value
   as `\(|-1.660872|&lt;1.9769\)`. Correcting 0.996523 therefore cascades to at least two further
   numerals across lines 689–690, and the sign of the conclusion ("not rejected at 5%") is unaffected
   either way. Should be handled as its own defect, not folded into A6-ECONOM-002.

2. No other anomalies noticed in the three edited regions.
