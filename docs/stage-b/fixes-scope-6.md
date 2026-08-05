# Stage B — fixes applied, scope 6

Six defects, six files, one edit each. All anchors were grepped and confirmed at
count 1 before editing. No `data/generated.js`, `data/assessments.js`, or
`data/parts/` file was touched; `tools/build.py` was not run.

---

## B-y1-hubs-a-002 — `content/year-1/probability-and-statistics.html`

**Location:** line 211, Mini-lesson 3, Practice Solution 1, final clause.

**OLD (verified count 1):**

```
comfortably contains 0.5, so 90 tosses cannot convict this coin of bias.
```

**NEW:**

```
only just contains 0.5 (the upper limit is 0.5012), so 90 tosses cannot convict this coin of bias — but only barely: the two-sided p-value against \(p=0.5\) is about 0.06.
```

**Post-edit verification:** new string occurs exactly once, on line 211. Line
still opens `<p>` and closes `</p>` (1/1); parentheses balanced. Line 211 is
outside every `<script>` block, so no quiz JSON is implicated. The single
non-ASCII dash on the line is U+2014 (em dash), matching the file's existing
convention. KaTeX uses the single-backslash `\(...\)` form, matching the rest of
the file. `0.06.` sits outside the KaTeX delimiters, so the trailing period is
plain HTML text.

---

## B-y2-cf-b-001 — `content/year-2/corporate-finance/lesson-01-time-value-of-money.html`

**Location:** line 132, Applied EFDS example, Step 2 — the approximation.

**OLD (verified count 1):**

```
Why: expanding the exact relation, \(1+r_{\text{real}} = (1+i)(1+\pi)^{-1} \approx (1+i)(1-\pi) = 1 + i - \pi - i\pi\), so the approximation drops the cross-term \(i\pi = 0.06 \times 0.035 = 0.0021\), scaled by the deflator.
```

**NEW:**

```
Why: the exact relation rearranges to \(i = r_{\text{real}} + \pi + r_{\text{real}}\pi\), so exactly \(r_{\text{real}} = i - \pi - r_{\text{real}}\pi\). The approximation drops that cross-term \(r_{\text{real}}\pi = 0.0241546 \times 0.035 = 0.000845\) — precisely the overstatement measured above.
```

**Post-edit verification:** new string occurs exactly once, on line 132. `<p>`/
`</p>` balanced 1/1; parentheses balanced. Not inside a `<script>` block. The em
dash is U+2014. Single-backslash `\(...\)` preserved throughout, and `\%` remains
escaped in the untouched leading clause. The surrounding sentences ("It overstates
the exact answer by about 0.085 percentage points." before, "Harmless at low rates;
badly misleading when inflation is high." after) are byte-identical.

---

## B-y2-cf-a-001 — `content/year-2/corporate-finance/lesson-04-risk-and-return.html`

**Location:** line 103, Intermediate example, Step 6 — interpret.

**OLD (verified count 1):**

```
the bond fund tends to deliver its best returns in exactly the state (recession) where the equity fund is losing money — the boom-state product \(-12.528\) dominates the sum.
```

**NEW:**

```
the bond fund's worst state (boom, \(-1\%\)) is exactly the equity fund's best, so that single state contributes \(-12.528\) and dominates the sum; in recession both funds sit below their own means, which actually contributes \(+1.968\).
```

**Post-edit verification:** new string occurs exactly once, on line 103. `<p>`/
`</p>` balanced 1/1; parentheses balanced. Not inside a `<script>` block. Em dash
in the preserved `Step 6 —` label is U+2014. The `%` inside the new KaTeX span is
written `\%`, so it is escaped rather than starting a LaTeX comment. The trailing
sentence about the `\(-0.43\)` correlation is byte-identical.

---

## B-y2-cf-a-003 — `content/year-2/corporate-finance/lesson-05-portfolio-theory.html`

**Location:** line 228, Solution 5, final sentence of Step 2.

**OLD (verified count 1):**

```
more than double the minimum-variance portfolio's risk (7.91%)
```

**NEW:**

```
about two-thirds more risk than the minimum-variance portfolio's 7.91%
```

**Post-edit verification:** new string occurs exactly once, on line 228. Line 228
is a continuation of the paragraph opened on line 226, so its `<p>`=0 / `</p>`=1
count is correct and unchanged by the edit; parentheses balanced. Not inside a
`<script>` block. The `13.1697\%` figure earlier in the same sentence was not
touched, so the volatility is stated once, not twice. The trailing clause
", bought to raise the mean from 5.31% to 8%." is byte-identical.

---

## B-y2-cf-b-003 — `content/year-2/corporate-finance/lesson-06-capm-beta.html`

**Location:** line 24, `lesson-meta`.

**OLD (verified count 1):**

```
Lesson 6 of 8 · ~60 minutes
```

**NEW:**

```
Lesson 6 of 9 · ~60 minutes
```

**Post-edit verification:** line 24 now reads
`<p class="lesson-meta">Corporate Finance and Capital Markets · Lesson 6 of 9 · ~60 minutes</p>`,
occurring exactly once. The separators are U+00B7 middots, unchanged. Only the
denominator digit changed; the numerator, the `~60 minutes` duration, the class
name, and the tag structure are untouched. No id, href, quiz answer index, or
`patterns` entry is affected.

---

## B-y2-cf-b-004 — `content/year-2/corporate-finance/lesson-07-market-efficiency-factors.html`

**Location:** line 24, `lesson-meta`.

**OLD (verified count 1):**

```
Lesson 7 of 8 · ~60 minutes
```

**NEW:**

```
Lesson 7 of 9 · ~60 minutes
```

**Post-edit verification:** line 24 now reads
`<p class="lesson-meta">Corporate Finance and Capital Markets · Lesson 7 of 9 · ~60 minutes</p>`,
occurring exactly once. Separators are U+00B7, unchanged. Single-digit change only.
Confirmed the pre-edit string `Lesson 7 of 9 · ~60 minutes` had count 0 in this
file before the edit, so no collision was possible.

---

## Cross-file checks after all six edits

- Grepped each edited file for its own stale anchor: all six are gone.
- Line counts unchanged in every file (384 / 305 / 326 / 312 / 307 / 325), so no
  edit spilled across a newline.
- No `.js` file was edited, so no quote/brace balance check was required; no
  edited line lies inside a `<script>` block, so no quiz JSON block was modified
  and none needed re-parsing.
- No element id, href, file name, quiz `answer` index, `choices` length,
  `patterns` length, or navigation entry was changed.

---

## OBSERVATIONS (noticed, not fixed — out of scope)

1. **`content/year-2/corporate-finance/lesson-05-portfolio-theory.html` line 24**
   carries the same stale lesson counter that B-y2-cf-b-003 and B-y2-cf-b-004
   fixed elsewhere:
   `<p class="lesson-meta">Corporate Finance and Capital Markets · Lesson 5 of 8 · ~60 minutes</p>`.
   The module roster is nine. Both briefs explicitly name this line and state it
   is outside this batch, so it was left alone even though this scope edited a
   different line (228) of the same file. Until it is fixed, the module shows two
   different denominators: lesson-05 says "of 8" while lessons 06 and 07 now say
   "of 9". Worth confirming it is assigned to some scope.

2. **Same file, same edit region (lesson-01 line 132).** With the Fisher
   cross-term corrected, the paragraph no longer displays the first-order
   expansion `1 + i - \pi - i\pi` anywhere. That expansion was itself wrong in
   sign (it undershoots the exact 2.4155% rather than overshooting), so removing
   it is correct, but a reader coming from a textbook that states the
   `i - \pi - i\pi` form now has no bridge to it on the page. Not a defect in the
   new text; flagging only in case a later pedagogical pass wants to add one
   sentence contrasting the two.
