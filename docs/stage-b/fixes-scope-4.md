# Stage B — fixes applied, scope 4

Five edits across four defect ids in three files. Every anchor was grepped before editing and
confirmed to occur exactly once; every edited region was re-read after editing.

Files touched (and only these):

- `/Users/arvindthandi/efds-study-platform/content/foundation-companion/python/lesson-03-matplotlib-monte-carlo.html`
- `/Users/arvindthandi/efds-study-platform/content/foundation-companion/python/lesson-04-capstone-fund-factsheet.html`
- `/Users/arvindthandi/efds-study-platform/content/foundation-companion/vectors-matrices.html`

No file under `data/` was touched; `tools/build.py` was not run.

---

## B-fc-python-010 — applied

**File:** `content/foundation-companion/python/lesson-03-matplotlib-monte-carlo.html`
**Location:** expected-output block, line 426 (block now spans 423–427)

**OLD (1 occurrence):**

```
beyond +/- 2 sd     : 0.0405   normal theory 0.0455</pre>
```

**NEW:**

```
beyond +/- 2 sd     : 0.0405   normal theory 0.0455
annualised sd       : 0.1996</pre>
```

**Post-edit verification.** Re-read lines 423–427: the block now reads

```
days                : 2520
sample mean         : 0.000373   target 0.000238
sample sd           : 0.012573   target 0.012599
beyond +/- 2 sd     : 0.0405   normal theory 0.0455
annualised sd       : 0.1996</pre>
```

The added line's column alignment matches the source f-string at line 410
(`annualised sd` + 7 spaces + `: `, colon in column 21, identical to the other four lines).
Value checked against the printed sd: 0.012573 × sqrt(252) = 0.19959, printing as `0.1996`
at `:.4f`, and matching the prose at (new) line 429. `</pre>` still closes the block; no other
bytes on the line changed.

---

## B-fc-python-009 — applied

**File:** `content/foundation-companion/python/lesson-03-matplotlib-monte-carlo.html`
**Location:** line 353, "The practical reading"

**OLD (1 occurrence):**

```
the interval is \(\pm 0.025\), about a third of a penny,
```

**NEW:**

```
the interval is \(\pm 0.025\), about two and a half pence,
```

**Post-edit verification.** Re-read line 353. Only the six words after the KaTeX span changed;
the `\(\pm 0.025\)` span is byte-identical, and the surrounding em dashes (U+2014) are intact.

*Note on the brief's transcription:* the spec quoted this string with doubled backslashes
(`\\(\\pm 0.025\\)`). On disk this is HTML prose, which uses the single-backslash `\(` form
(verified: the double-backslash form has 0 occurrences here, the single-backslash form 1).
I applied the single-backslash form per hard rule 4.

---

## B-fc-python-011 — applied

**File:** `content/foundation-companion/python/lesson-03-matplotlib-monte-carlo.html`
**Location:** medium-task solution, line 460 before the -010 insertion, line 461 after

**OLD (1 occurrence):**

```
0.9704\sqrt{0.423 \times 0.577} = 0.4797
```

**NEW:**

```
0.9704\sqrt{0.423 \times 0.577} = 0.4794
```

**Post-edit verification.** Re-read line 461: `... standard deviation \(0.9704\sqrt{0.423 \times
0.577} = 0.4794\).` Arithmetic re-checked: 0.423 × 0.577 = 0.244071, sqrt = 0.4940354,
× 0.9704 = 0.4794. Downstream figures on the same line (`12.5`, "twenty-six times larger",
`26^2 \approx 680`) were left untouched, as the brief specified. Same backslash note as -009:
HTML prose, single-backslash `\(` form.

---

## B-fc-python-012 — applied

**File:** `content/foundation-companion/python/lesson-04-capstone-fund-factsheet.html`
**Location:** line 396, first bullet of "Now the sceptical reading"

**OLD (1 occurrence):**

```
<li><strong>The fund beat the benchmark, and mostly by taking more risk.</strong> Annualised return \(4.80\%\) against \(1.98\%\) looks decisive until the volatilities are set beside it: \(15.68\%\) against \(11.35\%\), a ratio of \(1.38\), while beta is \(1.26\). A passive investor could have held \(1.26\) units of the benchmark and captured most of the difference. What remains after paying for that exposure is the alpha, \(2.66\%\) a year — real, but a quarter the size of the headline gap.</li>
```

**NEW:**

```
<li><strong>The fund beat the benchmark, and it took more risk to do it — but the extra market risk is not where the return came from.</strong> Annualised return \(4.80\%\) against \(1.98\%\) looks decisive until the volatilities are set beside it: \(15.68\%\) against \(11.35\%\), a ratio of \(1.38\), while beta is \(1.26\). A passive investor could have held \(1.26\) units of the benchmark for roughly \(1.26 \times 1.98\% \approx 2.5\%\) a year against the fund's \(4.80\%\), so that exposure accounts for only about half a percentage point of the \(2.82\)-point gap. What remains after paying for it is the alpha, \(2.66\%\) a year — very nearly the whole of the headline gap, which is why the case for the manager stands or falls on that single number and the standard error attached to it.</li>
```

**Post-edit verification.** Re-read line 396; it matches the second reviewer's corrected wording
byte for byte, including the three em dashes (U+2014) and the single-backslash `\(` KaTeX form
throughout. `<li>`/`</li>` and `<strong>`/`</strong>` remain balanced; the diff is confined to
this one line. Arithmetic in the new sentence re-checked: 1.26 × 1.98% = 2.4948%, i.e. 0.51 pp
above the benchmark's 1.98% — "about half a percentage point" of the 4.80 − 1.98 = 2.82-point
gap; alpha 2.66/2.82 = 94%, "very nearly the whole of the headline gap". The bullet now agrees
with Solution 5 further down the page rather than contradicting it.

---

## B-fc-hubs-b-001 — applied

**File:** `content/foundation-companion/vectors-matrices.html`
**Location:** line 256, quiz `fc-vectors-matrices-check`, question index 1, `explain` field

**OLD (1 occurrence, double-backslash JSON form):**

```
(that would need \\(\\mathbf{w}^\\top X\\)-style shapes)
```

**NEW (shorter reviewer-preferred form, introduces no new symbol):**

```
(that would need \\(X^\\top\\) applied to a \\(250\\times1\\) column)
```

**Post-edit verification.** The `<script type="application/json">` block re-parses with
`json.loads` (5 questions, id `fc-vectors-matrices-check`). Decoded, the field now reads
"... The result cannot be \(3\times1\) (that would need \(X^\top\) applied to a \(250\times1\)
column) and cannot keep the \(250\times3\) shape ..." — i.e. correct single-backslash KaTeX
after JSON decoding, which is what the renderer receives. Question 1's `answer` is still `0`,
`choices` still length 4, `patterns` still length 4; the `q` and `choices` strings are
unchanged. All three JSON quiz blocks in the touched files were re-parsed successfully.

**Whole-scope check.** `git diff` for the three files shows exactly five changed lines
(three in lesson-03, one in lesson-04, one in vectors-matrices) and one inserted line —
no incidental whitespace or reflow. I also grepped `data/`, `js/` and `tools/` for each edited
string: none of them is duplicated in a generated or parts source, so no companion edit is
required and no auto-generated file needed touching.

---

## OBSERVATIONS (noticed, NOT fixed)

1. **Brief transcription artefact, not a page defect.** The spec entries for B-fc-python-009 and
   B-fc-python-011 quoted the KaTeX delimiters with doubled backslashes (`\\(`), but both
   targets are ordinary HTML prose where the file uses the single-backslash form. I matched the
   bytes on disk. Flagging only so a later automated diff of spec-vs-applied does not read this
   as a deviation.

2. **`content/foundation-companion/python/lesson-03-matplotlib-monte-carlo.html`, line 429.**
   Now that the fifth transcript line is present, the prose "the annualised standard deviation
   comes back as \(0.1996\)" is redundant with the block immediately above it rather than
   supplying it. This is a style point, not an error, and is out of scope — no edit made.

3. **Working tree contains unrelated modifications.** `git status` shows ~31 modified content
   files, of which only the three above are mine; the rest are other Stage B scopes applied in
   parallel. Noted so this report is not read as covering them.
