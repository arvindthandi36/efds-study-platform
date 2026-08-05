# Stage B — fixes applied, scope 1

Brief: `/private/tmp/claude-501/-Users-arvindthandi/a73f1aa7-88f1-449a-8d31-6121bc2fdfb0/scratchpad/fixspecs/scope-1.md`
Defects in scope: 5. Applied: 5. Skipped: 0. Failed: 0.
Files touched: 4 (no generated file touched; `tools/build.py` not run).

---

## B-fc-hubs-a-001 — applied

**File:** `/Users/arvindthandi/efds-study-platform/content/foundation-companion/derivative-applications.html` (line 227, Solution 4(c) "Direction of error via concavity")

Anchor grep before edit: 1 occurrence of `the further you lean on the tangent`.

**OLD:**
```
and the relative error (about \(1.56\%\)) is larger because tenth powers amplify the \(2\%\) move: curvature matters more the further you lean on the tangent.
```

**NEW:**
```
and the absolute error, \(0.019\), is about sixteen times the \(0.0012\) in part (a) even though the step here is smaller, because the curvature is far greater: \(g''(1) = 90\) against \(|f''(1)| = 1\), and the tangent-line error is governed by \(\tfrac12 f''(a)(x-a)^2\).
```

**Post-edit verification:** line 227 re-read; single-backslash `\( \)` form preserved throughout (this is HTML body text, not a JS/JSON literal); surrounding `&lt;` / `&gt;` escapes untouched; em dashes on the line unchanged; `<em>` tags balanced. Arithmetic re-checked in python3: `1.02**10 - 1.2 = 0.0189944`, `0.05 - ln(1.05) = 0.0012098`, ratio `= 15.70`, i.e. "about sixteen times" — correct; step 0.02 < 0.05 confirms "even though the step here is smaller".

---

## B-fc-hubs-a-002 — applied

**File:** `/Users/arvindthandi/efds-study-platform/content/foundation-companion/derivative-applications.html` (line 153, Difficult example, "Step 6 — stop and report")

Anchor grep before edit: the bare phrase `agree to five decimal places` occurs **twice** (lines 153 and 236). Line 236 (Solution 5, sqrt(10)) is correct and must not change, so the edit was anchored on the longer, unique string `\(x_3\) and \(x_4\) agree to five decimal places` (grep count 1).

**OLD:**
```
\(x_3\) and \(x_4\) agree to five decimal places
```

**NEW:**
```
\(x_3\) and \(x_4\) agree to four decimal places
```

**Post-edit verification:** line 153 re-read; only the single word changed. Line 236 re-checked and confirmed still reads "agree to five decimal places" (untouched, and correct: 3.162281 vs 3.162278, gap 3.3e-6).

---

## B-fc-hubs-c-003 — applied

**File:** `/Users/arvindthandi/efds-study-platform/content/foundation-companion/descriptive-statistics.html` (line 152)

Anchor grep before edit: 1 occurrence.

**OLD:**
```
— four of five months of evidence point the same way, and no pair pulls strongly against.
```

**NEW:**
```
— three of the five portfolios point the same way, and the other two contribute nothing rather than pulling against.
```

**Post-edit verification:** line 152 re-read; leading character confirmed as em dash U+2014 (byte-inspected before the edit and preserved); `<p>` tags balanced. Consistent with the same sentence's own list (portfolios 1, 2 and 5 = three) and with the page's products row 4, 1, 0, 0, 4.

---

## B-fc-hubs-c-004 — applied

**File:** `/Users/arvindthandi/efds-study-platform/content/foundation-companion/descriptive-statistics.html` (line 376)

Anchor grep before edit: 1 occurrence. Applied the second reviewer's corrected version (keeps the `../../foundation.html` hub link).

**OLD:**
```
The next module in the foundation sequence is Python foundations, which is not yet published, so continue via the <a href="../../foundation.html">foundation companion hub</a>.
```

**NEW:**
```
The next module in the foundation sequence is <a href="python.html">Python foundations</a>; the full sequence is on the <a href="../../foundation.html">foundation companion hub</a>.
```

**Post-edit verification:** line 376 re-read; both `<a>` elements open and close correctly; the existing `../../foundation.html` URL is retained verbatim; the rest of the paragraph (probability.html, plan.html, assessments.html links) is byte-identical. Target existence confirmed: `content/foundation-companion/python.html` exists (58,193 bytes), so the new sibling-relative `python.html` href resolves.

---

## B-fc-hubs-c-005 — applied

**File:** `/Users/arvindthandi/efds-study-platform/content/foundation-companion/integration.html` (line 37)

Anchor grep before edit: 1 occurrence of `nine lessons`.

**OLD:**
```
It runs the full journey in nine lessons:
```

**NEW:**
```
It runs the full journey in ten lessons:
```

**Post-edit verification:** line 37 re-read; the curly quotes and em dashes later in the sentence are unchanged. Roster re-counted from the page itself: `data-lesson-state="fc-integration-l01"` … `l10` = 10 entries.

---

## B-fc-hubs-c-006 — applied (2 edits)

**File:** `/Users/arvindthandi/efds-study-platform/content/foundation-companion/exponents-logs.html` (lines 280 and 283, inside the `application/json` quiz block)

The brief's instruction was "correct the printed value to 0.051271", applied to both the distractor and the matching reference in `explain`. Grep before edit: `0.0512` occurred exactly twice, on lines 280 and 283.

**Edit 1 — line 280, OLD:**
```
"choices": ["\\(0.0500\\)", "\\(0.0488\\)", "\\(0.0512\\)", "\\(0.0212\\)"],
```
**NEW:**
```
"choices": ["\\(0.0500\\)", "\\(0.0488\\)", "\\(0.051271\\)", "\\(0.0212\\)"],
```

**Edit 2 — line 283, OLD:**
```
0.0512 is \\(e^{0.05}-1\\), the conversion run in the wrong direction.
```
**NEW:**
```
0.051271 is \\(e^{0.05}-1\\), the conversion run in the wrong direction.
```

**Post-edit verification:** the whole `<script type="application/json">` block re-parsed with `json.loads` — parses OK. Re-dumped the edited item: `choices` length still 4, `patterns` length still 4, `answer` still `1`, `pattern` tag `compounding-convention` at index 2 unchanged, `£` characters intact, double-backslash `\\(` JSON-literal form preserved on both lines. Value re-checked: `math.exp(0.05) - 1 = 0.05127109637602412`.

---

## OBSERVATIONS (noticed, not fixed)

1. **`exponents-logs.html` line 280 — formatting tell in the choice list (introduced by the specified fix).** The other three choices are printed to 4 d.p. (`0.0500`, `0.0488`, `0.0212`); the corrected distractor is now 6 d.p. (`0.051271`), which makes it visually distinguishable from the rest of the list. The brief named `0.051271` explicitly, so that is what was applied. The alternative minimal repair — `0.0512` → `0.0513`, which is `e^{0.05}-1` correctly rounded to the list's own 4 d.p. and matches the brief's "off by one in the last decimal place" phrasing — would preserve the uniform formatting. Flagging for the orchestrator to choose; not changed unilaterally.

2. **`integration.html` line 37 — prose arc still describes nine lessons' worth of content.** The count is now correct ("ten lessons"), but the sentence that follows enumerates the journey through Monte Carlo simulation and never mentions Lesson 10 (`lesson-10-improper-type-ii-and-failures.html`, "Unbounded integrands and failing expectations"). Out of scope for this brief; not touched.

3. **`derivative-applications.html` line 236 — deliberately left alone.** It contains the same phrase "agree to five decimal places" as the defect at line 153, but there it is correct (x2 = 3.162281 vs sqrt(10) = 3.162278). Recording this so a future grep-based sweep does not "fix" it by mistake.

4. **Working tree contains many other modified files.** `git diff --stat` shows 43 modified files across `content/`, from other Stage B scopes running in parallel. Only the four files listed above were modified by this scope; their diffs were inspected line-by-line (`git diff -U0`) and contain exactly the five defects' edits and nothing else.
