# A6 fix application — scope: econ1-additions

Applied 2026-08-04. Four defects, three string edits in one HTML file and two string edits in one `data/parts` source file. No other files touched. `tools/build.py` deliberately NOT run (orchestrator runs it once at the end); `data/generated.js` and `data/assessments.js` were not edited.

---

## A6-ECON1A-001

- **File:** `/Users/arvindthandi/efds-study-platform/content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-out.html` (line 529, quiz `y2-econometrics-1-l09-check`, Q "Frisch-Waugh-Lovell says the multiple-regression coefficient on \\(x_1\\) equals the coefficient from regressing:", choice index 2)
- **Status:** applied (1 replacement)

**Old string**

```
against \\(x_1\\) itself, with the other regressors still included
```

**New string**

```
against \\(x_1\\) itself, with the other regressors dropped
```

**Verification**

- Pre-edit anchor count in file: 1 (unique).
- Post-edit: old substring `with the other regressors still included` count = 0; new substring `with the other regressors dropped` count = 1.
- The double-backslash form `\\(x_1\\)` (JS/JSON string literal form) is preserved on both sides of the edit; the touched line 529 contains no non-ASCII characters before or after.
- The embedded `<script type="application/json">` quiz block still parses: `json.loads` succeeds, `id` = `y2-econometrics-1-l09-check`, the question's four choices render as expected, and `answer` is still `0` (unchanged).
- File line count unchanged at 584.

---

## A6-ECON1A-002

- **File:** `/Users/arvindthandi/efds-study-platform/data/parts/module-y2-econometrics-1.qbank.js` (lines 129-133, FWL item)
- **Status:** applied (2 replacements — EDIT 1 and EDIT 2 as specified in the brief)

**EDIT 1 — line 130, choice index 2**

Old string

```
"Regressing \\(y\\) on the residuals of \\(x_2\\), without residualising \\(y\\)"
```

New string

```
"Regressing the residuals of \\(y\\) on the raw \\(x_2\\), without residualising \\(x_2\\)"
```

**EDIT 2 — line 132, `explain` parenthetical**

Old string

```
(Residualising only \\(x_2\\) also reproduces the coefficient, because the residual maker is idempotent and symmetric, but the symmetric statement is the one to remember and the one that makes the standard errors work out.)
```

New string

```
(The asymmetry is the trap: residualising only \\(x_2\\) still reproduces the coefficient, because idempotence gives \\(\\tilde x_2'y=\\tilde x_2'\\tilde y\\), but residualising only \\(y\\) does not — it cleans the numerator while leaving the unresidualised \\(x_2'x_2\\) in the denominator, so the slope comes out as \\(b_2(1-R^{2}_{\\text{aux}})\\). The symmetric statement is the one to remember, and the one that makes the standard errors work out.)
```

**Verification**

- Both old strings occurred exactly once pre-edit; both are now absent (count 0). Both new strings present exactly once.
- `answer: 0` untouched, as instructed. Question stem, choices 0/1/3, `subject`, `difficulty` untouched.
- Character forms: the en dash U+2013 in the stem ("Frisch–Waugh–Lovell", line 129) is intact; the only non-ASCII character introduced into line 132 is an em dash U+2014, verified by codepoint inspection. All LaTeX in the new text uses the double-backslash JS-string form (`\\(`, `\\tilde`, `\\text`), matching the surrounding file.
- No `"` character appears inside either new string, so no escaping hazard; whole-file double-quote count is even (736).
- Whole-file delimiter balance after edit: `{}` 216/216, `[]` 54/54, `()` 498/498. Line count unchanged at 249; both edits are in-line replacements, so the JS object/array structure is byte-for-byte identical apart from the two string bodies. (`node --check` unavailable in this environment — `node: command not found` — so the balance/parity check was used instead.)
- `data/generated.js` still carries the pre-edit text at its mirrored location; that is expected and resolves when the orchestrator runs `tools/build.py`.

---

## A6-ECON1A-004

- **File:** `/Users/arvindthandi/efds-study-platform/content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-out.html` (line 201)
- **Status:** applied (1 replacement)

**Old string**

```
too small, by the factor \(\sqrt{(n-k)/(n-k_1)}\)
```

**New string**

```
too small, by the factor \(\sqrt{(n-k_1)/(n-k)}\)
```

**Verification**

- Pre-edit anchor count: 1 (unique). Post-edit: old count 0, new count 1.
- Single-backslash HTML form `\(...\)` preserved (this is body HTML, not a JS string) — confirmed by reading the raw line back.
- Line 201's only non-ASCII character is the trailing em dash U+2014, unchanged.
- Consistency check against the two sibling statements, neither of which was touched: line 431 reads `standard errors that are too small by \(\sqrt{(n-k_1)/(n-k)}\)` and line 346 reads `the ratio is \(\sqrt{(n-1)/(n-k)}\)`. All three now use the same (>1) orientation, which is the point of the fix.
- File line count unchanged at 584.

---

## A6-ECON1A-005

- **File:** `/Users/arvindthandi/efds-study-platform/content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-out.html` (line 408)
- **Status:** applied (1 replacement)

**Old string**

```
because \(s^2\) and the sample variance of \(z_1\) also fluctuate from design to design
```

**New string**

```
because \(s^2\) also fluctuates from design to design
```

**Verification**

- Pre-edit anchor count: 1 (unique). Post-edit: old substring `sample variance of \(z_1\) also fluctuate` count 0; new string count 1.
- Subject-verb agreement corrected to "fluctuates" as specified in the brief, since the compound subject collapsed to a singular one.
- Single-backslash HTML form preserved; line 408's non-ASCII characters are em dashes U+2014 only, all pre-existing.
- Surrounding sentence still reads coherently: "... \(\sqrt{7133.74} = 84.5\) against the realised \(77.5\): the two differ because \(s^2\) also fluctuates from design to design, but the mechanism is unmistakable."
- File line count unchanged at 584.

---

## OBSERVATIONS (noticed, not fixed)

1. **`tools/build.py` not run, by instruction.** The brief for A6-ECON1A-002 explicitly told me to re-run `python3 tools/build.py` so `data/generated.js` picks up the qbank change. My operating rules forbid running build tools or editing generated files, so I did not. `data/generated.js` currently still contains the pre-edit choice text and the pre-edit `explain` parenthetical (it is the only non-doc file that still matches the old strings). **The orchestrator's build pass is required for this fix to reach users** — without it, nothing user-visible changes for A6-ECON1A-002.

2. **Stale quotations in docs are expected, not defects.** `docs/A6_VERIFICATION_REPORT.md`, `docs/a6-verification/econ1-additions.md` and `docs/a6-verification/repro/econ1-additions.md` still contain the old strings for A6-ECON1A-001 and -002. That is correct — they are verification records quoting the pre-fix text — and they were not touched.

3. **The revised qbank choice 2 is now genuinely false, as intended.** Regressing residualised \(y\) on raw \(x_2\) gives \(x_2'M_1y/(x_2'x_2) = \tilde x_2'\tilde y/(x_2'x_2)\), which is \(b_2(1-R^2_{\text{aux}})\) rather than \(b_2\), because the denominator is not residualised. This matches the new `explain` text exactly, so the item now has exactly one correct choice (index 0) and the keyed answer remains right.

4. **No new defect found in passing.** The lesson-09 `explain` at line 532 ("residualising \(y\) is not strictly necessary — regressing raw \(y\) on \(\tilde x_1\) gives the same slope") remains true and is not in tension with the A6-ECON1A-001 edit, since that choice describes the opposite (and false) asymmetry. It was left alone.
