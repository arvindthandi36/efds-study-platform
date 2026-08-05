# Stage B — fixes applied, scope 5

Applier: mechanical application of `/private/tmp/claude-501/-Users-arvindthandi/a73f1aa7-88f1-449a-8d31-6121bc2fdfb0/scratchpad/fixspecs/scope-5.md`.
6 edits across 4 files, covering 5 defect ids. No generated files touched; `tools/build.py` not run.

---

## B-y1h-1-001 — applied

**File:** `/Users/arvindthandi/efds-study-platform/content/year-1/data-structures-and-algorithms.html` (line 204)

**Old:**
```
insertion sort on the same list <em>reversed</em> (<code>[8,7,6,5,4,3,2,1]</code>)
```

**New:**
```
insertion sort on a <em>reverse-sorted</em> list of eight items (<code>[8,7,6,5,4,3,2,1]</code>)
```

**Pre-edit anchor check:** exactly 1 occurrence.

**Post-edit verification:** new substring present on line 204, count 1 in file; old substring count 0. Line retains one U+2014 em dash (the pre-existing `— the \(n(n-1)/2\) worst case`). KaTeX delimiters balanced: 1 `\(` / 1 `\)`. HTML tags balanced (`<p>`, `<em>`, `<code>`). The number 28, the `\(n(n-1)/2\)` identity and the bracketed list were left untouched — only the false description changed.

---

## B-y1h-1-002 — applied

**File:** `/Users/arvindthandi/efds-study-platform/content/year-1/data-structures-and-algorithms.html` (line 350, inside the `y1-data-structures-and-algorithms-quiz` JSON block)

**Old:**
```
                        "Two paths happen to have equal total cost"],
            "answer": 1,
            "patterns": ["notation-misread", null, "conditions-ignored", "probability-misinterpretation"],
```

**New:**
```
                        "Two paths happen to have equal total cost"],
            "answer": 1,
            "patterns": ["notation-misread", null, "conditions-ignored", "conditions-ignored"],
```

**Pre-edit anchor check:** the three-line anchor occurred exactly 1 time.

**Post-edit verification:**
- JSON block re-parsed with `json.loads`: OK (1 `application/json` script block in the file, at line 310).
- Parsed question confirmed: `q` = "Dijkstra's algorithm can give wrong answers when:", `choices` length **4** (unchanged), `answer` **1** (unchanged), `patterns` `['notation-misread', None, 'conditions-ignored', 'conditions-ignored']` — length **4** (unchanged), `null` placeholder still at the correct-answer index 1.
- `probability-misinterpretation` now occurs 0 times in this file.
- Target id resolves: `data/mistake-patterns.js:13` registers `conditions-ignored` → name 'Using formulas without checking conditions'.

---

## B-y1-dsa-lesson-001 — applied (1 of the 4 sites named in the Location field; see OBSERVATIONS)

**File:** `/Users/arvindthandi/efds-study-platform/content/year-1/data-structures-and-algorithms/lesson-01-complexity-big-o.html` (line 259, Solution 2(c))

**Old:**
```
and the total is \(\Theta(n^2)\) in the number of lines.
```

**New:**
```
and the total is \(\Theta(n^2)\) in the number of lines — with one caveat you will meet the moment you time it: when the accumulator is a plain local variable holding the only reference to the string, CPython resizes it in place and the loop measures linear, but that shortcut vanishes as soon as the target is an attribute or a global, or a second reference to the string survives the statement, and PEP 8 warns against relying on it, since it is fragile even in CPython and absent from implementations that do not use reference counting.
```

**Pre-edit anchor check:** `grep -cF` → exactly 1 occurrence. (A `grep -c` with BRE escaping returned 0 initially; the fixed-string check and the on-disk read both confirm the anchor, so this was a regex-quoting artefact, not a byte mismatch.)

**Post-edit verification:** new substring present on line 259, count 1; the old sentence-ending form `in the number of lines. The repair` now occurs 0 times. Dash inserted is U+2014. KaTeX delimiters balanced: 4 `\(` / 4 `\)`, all pre-existing (`\(k\)`, `\(\Theta(k)\)`, `\(\Theta(n^2)\)`, `\(\Theta(\text{total length})\)`) — the inserted clause contains no math. HTML tags balanced. Single-backslash `\(` form preserved (HTML context, not a JS string literal). The file's single `application/json` block still parses.

---

## B-y1-dsa-lesson-002 — applied

**File:** `/Users/arvindthandi/efds-study-platform/content/year-1/data-structures-and-algorithms/lesson-01-complexity-big-o.html` (line 578, Solution 1(c))

**Old:**
```
the number of times \(n\) can be divided by 3 before reaching 1, which is \(\lfloor\log_3 n\rfloor\)
```

**New:**
```
the number of floor-divisions by 3 that take \(n\) down to 1 or below, which is \(\lfloor\log_3(n/2)\rfloor + 1\) — not \(\lfloor\log_3 n\rfloor\), because <code>2 // 3</code> is <code>0</code>, so the sequence can step past 1 rather than land on it
```

**Pre-edit anchor check:** exactly 1 occurrence.

**Post-edit verification:** new substring present on line 578, count 1; the old phrase `can be divided by 3 before reaching 1` now occurs 0 times. Dash is U+2014. KaTeX delimiters balanced: 8 `\(` / 8 `\)`. The two inserted `<code>` elements are **outside** all `\(...\)` spans, so no `&lt;` escaping is required and none was introduced. HTML tags balanced. The trailing `Class: \(\Theta(\log n)\)` sentence and the base-change remark were left untouched.

---

## B-y1h-2-004 — applied

**File:** `/Users/arvindthandi/efds-study-platform/content/year-1/introduction-to-data-science.html` (line 270, Common mistakes box)

**Old:**
```
<strong>Cleaning by overwriting the raw file</strong> (<em>data-leakage</em> of the irreversible kind): raw data is read-only;
```

**New:**
```
<strong>Cleaning by overwriting the raw file</strong>: raw data is read-only;
```

**Pre-edit anchor check:** exactly 1 occurrence.

**Post-edit verification:** new substring present on line 270, count 1; `<em>data-leakage</em>` now occurs 0 times in the file. Line contains no non-ASCII characters (the `£` on line 267 is untouched and unaffected). HTML tags balanced (`<li>`, `<strong>`). The remaining five bullets and their taxonomy ids (`probability-misinterpretation`, `causal-misinterpretation`, `units-scaling`, `code-syntax`, `conditions-ignored`) were not touched. The file's `application/json` block still parses.

---

## B-y1-hubs-a-001 — applied

**File:** `/Users/arvindthandi/efds-study-platform/content/year-1/mathematical-foundations.html` (line 187, Mini-lesson 2, Solution 1, final sentence)

**Old:**
```
always true for a symmetric matrix.
```

**New:**
```
always true for a symmetric matrix when the eigenvalues are distinct.
```

**Pre-edit anchor check:** exactly 1 occurrence.

**Post-edit verification:** new substring present on line 187, count 1. Line retains its pre-existing U+2014 em dash (`perpendicular — always true`) and U+2713 check mark; note the brief's Evidence field rendered this dash as a hyphen, but the bytes on disk are and remain U+2014, and the anchor did not span it. KaTeX delimiters balanced: 6 `\(` / 6 `\)`. HTML tags balanced.

---

## Global checks

- Files modified: exactly the 4 named above. `data/generated.js` and `data/assessments.js` untouched; no file under `data/` was modified at all.
- `tools/build.py` not run.
- No `.js` file was edited, so no quote/brace balance risk was introduced; the only JSON-bearing edit (B-y1h-1-002) re-parses cleanly.
- Every `application/json` block in all four edited files parses.
- No element id, URL, file name, quiz `answer` index, `choices` length, `patterns` length, `tolerance` value or navigation entry was changed. The one `patterns` **entry** retag was the named defect in B-y1h-1-002.

---

## OBSERVATIONS (noticed, deliberately NOT fixed)

1. **B-y1-dsa-lesson-001 has three further unfixed sites.** The brief's Location field names lines 78, 189, 259 and 535 (back-referenced at 622), but its EXACT EDIT block supplies a single old→new pair, for line 259 only. Per the hard rules I applied only what was specified. The unconditional quadratic claim therefore survives at:
   - line 78: `String concatenation in a loop rebuilds the string each time, so it is \(O(n^2)\) in total.` (in the "invisible loops" prose)
   - line 535: the common-mistakes entry whose `list`/concatenation family text asserts the same class change (the brief quotes `turns Theta(n) into Theta(n^2)` from this region)
   - line 189 is, on inspection, **not** a string-concatenation claim — it is the fixed-increment `list` growth argument (`copying 100 + 200 + ... + n ≈ n^2/200`), which is correct as written and needs no change. Line 622 is a back-reference in a debugging-task solution and contains no explicit complexity claim about concatenation.

   Net: lines 78 and 535 still state unconditionally what line 259 now qualifies, so the lesson is currently internally inconsistent on this point. Worth a follow-up scope.

2. **Prose flow at line 259.** The specified insertion places a long caveat between the claim and the sentence `The repair is to collect the pieces in a list...`, so the paragraph now argues "quadratic — except when it isn't — here is the repair". This is exactly what the brief prescribed and I applied it verbatim; flagging only because a reviewer may want the caveat moved after the repair sentence. No edit made.

3. **`grep` BRE quoting hazard.** The line-259 anchor returned a false negative under `grep -c` with a backslash-heavy BRE while being present on disk. Any future scope that verifies KaTeX-bearing anchors should use `grep -F` (or a Python fixed-string count) to avoid mistakenly recording `failed`.
