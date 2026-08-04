# A6 fixes applied — scope: optimisation-or

Applied 2026-08-04. Mechanical application of the audited fix brief at
`/private/tmp/claude-501/-Users-arvindthandi/a73f1aa7-88f1-449a-8d31-6121bc2fdfb0/scratchpad/fixbriefs/optimisation-or.md`.

Six defect ids, eight distinct string replacements across four files (A6-OPTI-001 edits 2/3
and A6-OPTI-002 edits 1/2 are the same two replacements, applied once).

`data/generated.js` and `data/assessments.js` were NOT touched — the sources under
`data/parts/` were edited instead, and `tools/build.py` was NOT run (orchestrator handles it).

---

## A6-OPTI-001 — applied

**File:** `/Users/arvindthandi/efds-study-platform/content/year-2/operations-research/lesson-04-lagrange-kkt.html`

### Edit 1 (line 156) — the mis-attributed cross-reference

old:
```
the workshop LP of <a href="lesson-01-formulating-linear-programs.html">lesson 1</a>
```
new:
```
the desks-and-chairs LP of the <a href="../operations-research.html">module hub</a>, priced by tableau in <a href="lesson-02-simplex-and-duality.html">lesson 2</a>
```

Applied the brief's primary form (with the lesson-2 clause), not the strict-minimality fallback.

### Edits 2 and 3 — see A6-OPTI-002 below (same two replacements; recorded once, applied once)

**Verification.** Line 156 now reads verbatim:

`<p>Apply the conditions to the desks-and-chairs LP of the <a href="../operations-research.html">module hub</a>, priced by tableau in <a href="lesson-02-simplex-and-duality.html">lesson 2</a>, written as a minimisation in standard form: minimise \(-3x-5y\) subject to \(x-4\le0\), \(2y-12\le0\), \(3x+2y-18\le0\), \(-x\le0\), \(-y\le0\). Stationarity in \((x,y)\) reads</p>`

- `grep -c "workshop LP of"` in the file = 0 (was 1).
- Anchor tag balance on line 156: 2 `<a ` / 2 `</a>`.
- Both link targets exist on disk: `content/year-2/operations-research.html` and
  `content/year-2/operations-research/lesson-02-simplex-and-duality.html`.
- `href="../operations-research.html"` was already the file's convention (1 pre-existing
  occurrence; now 2).
- Single-backslash KaTeX form (`\(`, `\le0`) untouched — this is HTML, not a JS string literal.
- No number altered.

---

## A6-OPTI-002 — applied (4 replacements)

### Edit 1 — `content/year-2/operations-research/lesson-04-lagrange-kkt.html` line 158

old:
```
one further unit of varnishing capacity is worth 1.5 (£150)
```
new:
```
one further unit of chair-line capacity is worth 1.5 (£150)
```
Pre-edit anchor count on disk: 1.

### Edit 2 — same file, line 450 (Solution 5, part (d))

old:
```
One extra unit of varnishing capacity is worth \(\mu_2=1.5\), that is £150.
```
new:
```
One extra unit of chair-line capacity is worth \(\mu_2=1.5\), that is £150.
```
Pre-edit anchor count on disk: 1. Single-backslash `\(\mu_2=1.5\)` preserved exactly (HTML form).

### Edit 3 — `/Users/arvindthandi/efds-study-platform/data/parts/module-y2-operations-research.qbank.js` line 369 (`q:` stem)

old:
```
1.5 on varnishing and 1 on assembly
```
new:
```
1.5 on the chair line and 1 on assembly
```
Pre-edit anchor count on disk: 1.

### Edit 4 — same file, line 375 (`explain:`)

old:
```
here the varnishing limit priced at
```
new:
```
here the chair-line limit priced at
```
Pre-edit anchor count on disk: 1.

**Verification.**
- Line 158 now contains `one further unit of chair-line capacity is worth 1.5 (£150),`; the
  surrounding `£100`, `£150`, `\(\mu_1=0\)`, `36`, `(0,-1.5,-1)` are unchanged.
- Line 450 now reads: `<p><em>(d)</em> \(\mu_3=1\) in units of £100 (the objective was written in hundreds of pounds), so one extra assembly hour is worth £100 at the margin. One extra unit of chair-line capacity is worth \(\mu_2=1.5\), that is £150. Extra desk-line capacity is worth nothing, since \(\mu_1=0\): the constraint has slack \(4-2=2\).</p>`
- qbank line 369 now: `... shadow prices of 0 on the desk-line limit, 1.5 on the chair line and 1 on assembly, with the objective in units of £100. A supplier offers 4 extra assembly hours for £320. ...` — `answer` index untouched.
- qbank line 375 now: `... a different constraint — here the chair-line limit priced at £150 — becomes the binding one ...` (em dashes U+2014 preserved).
- `grep -c "varnishing"` = 0 in both edited files.
- `data/parts/assessments-ps-year2-a.js` and `data/assessments.js` deliberately NOT touched
  (their bookcases/desks "varnishing" framing is self-consistent).
- `data/generated.js` NOT hand-edited, per the hard rules; the brief's suggestion to edit
  `data/generated.js:8057`/`:8063` or to run `tools/build.py` was ignored — the orchestrator
  runs the build.

---

## A6-OPTI-003 — applied (2 replacements)

**File:** `/Users/arvindthandi/efds-study-platform/content/year-2/operations-research/lesson-04-lagrange-kkt.html`

### Line 39

old:
```
predicts the improvement from a partial relaxation to four decimal places.
```
new:
```
predicts the improvement from a partial relaxation of 0.01 to two decimal places.
```

### Line 501 (interview quote)

old:
```
predicted the gain from a small partial relaxation to about four decimal places.
```
new:
```
predicted the gain from a partial relaxation of 0.01 to two decimal places.
```

Applied the brief's primary option, not the "4.1e-4 unit-tagged" or the
"error grows as the square" alternatives.

**Verification.**
- Line 39 tail now: `... raises minimum monthly variance from \(3.011111\) to \(3.181818\) in percent-squared units, and the multiplier on the excluded asset predicts the improvement from a partial relaxation of 0.01 to two decimal places.</p>` — the numbers 3.011111 and 3.181818 unchanged.
- Line 501 tail now: `... and the multiplier on the excluded asset predicted the gain from a partial relaxation of 0.01 to two decimal places."</p>` — closing double quote of the spoken quote preserved; `3.011`/`3.182` earlier in the sentence unchanged.
- `grep -c "four decimal places"` in the file = 0 (was 2).

---

## A6-OPTI-004 — applied

**File:** `/Users/arvindthandi/efds-study-platform/data/parts/module-y2-operations-research.lessons.js` (line 19, l01 registry `summary`)

old:
```
blending, scheduling and network flow
```
new:
```
product mix, blending and portfolio allocation
```
Pre-edit anchor count on disk: 1 (and 1 across all of `data/parts/`).

**Verification.** Line 19 now reads:

`  summary: "Turning a decision problem into a linear programme: naming decision variables and their units, writing the objective and every resource, requirement and definitional constraint, the standard modelling patterns for product mix, blending and portfolio allocation, and the convex-polyhedron geometry that puts an optimum at a vertex."`

Double-quoted JS string still intact (no apostrophe/quote escaping issue introduced);
file bracket/string balance verified as `balanced`; line count unchanged at 72.

---

## A6-OPTI-005 — applied

**File:** `/Users/arvindthandi/efds-study-platform/data/parts/module-y2-operations-research.qbank.js` (line 454, big-M flashcard `back:`)

old:
```
so exactly one binds
```
new:
```
so exactly one is enforced
```
Pre-edit anchor count on disk: 1.

**Verification.** Line 454 now reads:

`    back: "Either–or: with binary \\(z\\), write constraint A \\(\\leq Mz\\) and constraint B \\(\\leq M(1-z)\\) so exactly one is enforced. Fixed charge \\(K\\) incurred only if \\(x>0\\): add \\(Kz\\) to the objective and the linking constraint \\(x\\leq Mz\\). ..."`

The double-backslash JS-string form (`\\(`, `\\leq`) is preserved throughout, the en dash in
"Either–or" (U+2013) is preserved, and the bare `>` in `\\(x>0\\)` is untouched. The keyed MC
option at line 123 ("so exactly one is relaxed") was left alone, as the brief specifies.

---

## A6-OPTI-006 — applied (2 multi-line comment replacements)

### `/Users/arvindthandi/efds-study-platform/data/parts/module-y2-operations-research.qbank.js` (header, lines 4–5)

old:
```
the two lesson
   quizzes (y2-operations-research-l04-check, -l05-check) and
```
new:
```
the five lesson
   quizzes (y2-operations-research-l01-check … -l05-check) and
```

### `/Users/arvindthandi/efds-study-platform/data/parts/assessments-y2-operations-research-extra.js` (header, lines 5–6)

old:
```
from the two
   lesson quizzes y2-operations-research-l04-check and -l05-check, and from
```
new:
```
from the five
   lesson quizzes y2-operations-research-l01-check … -l05-check, and from
```

Each multi-line anchor occurred exactly once on disk.

**Verification.**
- qbank lines 4–5 now: `   part, the hub confidence check (y2-operations-research-quiz), the five lesson` / `   quizzes (y2-operations-research-l01-check … -l05-check) and`
- extra lines 5–6 now: `   from the hub confidence check y2-operations-research-quiz, from the five` / `   lesson quizzes y2-operations-research-l01-check … -l05-check, and from`
- Horizontal-ellipsis U+2026 count = 1 in each file (the character just inserted); no ASCII
  `...` substituted.
- Both replacements are inside `/* ... */` block comments — inert JS, nothing rendered.
- Three-space continuation indent preserved; line counts unchanged (qbank 462, extra 185).

---

## Post-edit whole-file checks

| File | Lines | Bracket/string balance |
|---|---|---|
| `data/parts/module-y2-operations-research.lessons.js` | 72 | balanced |
| `data/parts/module-y2-operations-research.qbank.js` | 462 | balanced |
| `data/parts/assessments-y2-operations-research-extra.js` | 185 | balanced |
| `content/year-2/operations-research/lesson-04-lagrange-kkt.html` | 545 | n/a (HTML); anchor tags balanced on the edited line |

Balance check used a comment- and string-literal-aware scanner (skips `/*…*/`, `//`, and
`"`/`'`/`` ` `` literals with backslash escapes) over each `.js` file; all three returned
`balanced`. `node --check` was unavailable in this environment (`node: command not found`).

No line was added or removed in any file. `tools/build.py` was not run.

---

## OBSERVATIONS (noticed, NOT fixed)

1. **`data/generated.js` is now stale for three of these edits.** The A6-OPTI-002 (×2),
   A6-OPTI-005 and A6-OPTI-006 (×1) strings still carry their old text in
   `data/generated.js` (around lines 8057, 8063, 8142 and the qbank header), and
   `data/generated.js` is what `index.html`, `year2.html` and `assessments.html` actually
   load. This resolves as soon as the orchestrator runs `tools/build.py`; flagging it only so
   nobody ships without that step. Same applies to the A6-OPTI-004 lessons-registry summary.

2. **A6-OPTI-001's redirect leaves one residual asymmetry.** Lesson 4 line 158 still names the
   `3x+2y\le18` row "assembly" ("one further assembly hour"). The module hub
   (`content/year-2/operations-research.html:122`) and lesson 2 name the x-row the desk line
   and the 2y-row the chair line, but I did not verify that they also call the third row
   "assembly". If they use a different name for that row, line 158 and line 450 would carry a
   third naming inconsistency of exactly the same kind as A6-OPTI-002. Not in the brief, so
   not touched — worth a look in a later pass.

3. **The lesson-1 workshop framing at `lesson-01-formulating-linear-programs.html:56-57`**
   (a qualitative desks-and-chairs workshop with £1,200/£1,500 level-set illustrations and no
   constraints) is now the only "workshop" in lesson 1 that a reader arriving from lesson 4's
   old wording might have been hunting for. After edit 1 nothing points there any more, so
   there is no live defect — noting it only because it explains why the original mis-reference
   looked plausible.

4. **`data/parts/assessments-y2-operations-research-extra.js:100`** ("The test samples all five
   lessons in order") was already correct and is now consistent with the corrected header; no
   change was needed there.
