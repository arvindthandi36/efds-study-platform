# Stage B — fixes applied, scope 8

Scope: 5 defects across 2 files. All 5 applied, 0 skipped, 0 failed.
Files touched: `content/year-2/machine-learning.html`, `content/year-2/microeconomics-2.html`.
No generated file (`data/generated.js`, `data/assessments.js`) was touched. `tools/build.py` was not run.

---

## B-y2h-2-003 — LOOCV conclusion contradicted by a finer grid

- **File:** `/Users/arvindthandi/efds-study-platform/content/year-2/machine-learning.html`
- **Line:** 233 (prose `<p>` after the ridge/LOOCV expected-output block)
- **Status:** applied (1 edit)

**OLD**
```
Read the result honestly: LOOCV picks \(\lambda=0\) here — with five observations and one predictor there is no variance problem for shrinkage to solve, so the bias it introduces is a pure loss.
```

**NEW**
```
Read the result honestly: of the three penalties tried, LOOCV prefers \(\lambda=0\) — but that grid is coarse, and a finer search finds a shallow interior minimum near \(\lambda\approx0.44\) (LOOCV MSE 0.4170 against 0.4321 at \(\lambda=0\)), so a little shrinkage does help here, by about 3.5%. With five observations and one predictor there is little variance for shrinkage to cut, which is why the gain is so slight.
```

**Verification**
- Anchor grepped before editing: exactly 1 occurrence.
- Trailing sentence of the paragraph ("Penalisation earns its keep when predictors are many…") preserved unchanged.
- KaTeX delimiters balanced on the line: 3 `\(` opens, 3 `\)` closes.
- Line 233 lies outside the page's JSON block (lines 332–373), so the single-backslash `\(` HTML form is correct here and was used.
- Non-ASCII audit of the line: only U+2014 em dash. No en dash / `&lt;` / `£` involved.

---

## B-y2h-2-005 — units-scaling bullet stated backwards

- **File:** `/Users/arvindthandi/efds-study-platform/content/year-2/machine-learning.html`
- **Line:** 325 (fourth bullet, Common mistakes box)
- **Status:** applied (1 edit)

**OLD**
```
unstandardised penalisation punishes variables for being measured in small units
```

**NEW**
```
unstandardised penalisation punishes variables measured in large units, because the same effect recorded in kilometres rather than metres carries a coefficient a thousand times larger
```

**Verification**
- Anchor grepped before editing: exactly 1 occurrence.
- Surrounding `<li><strong>…</strong> (<em>units-scaling</em>):` structure and the trailing `.</li>` preserved.
- Non-ASCII audit of the line: only U+2014 em dash (the pre-existing one before "unstandardised").
- Outside the JSON block; no delimiters affected.

---

## B-y2h-1a-001 — Q2 distractors tagged with wrong mistake patterns

- **File:** `/Users/arvindthandi/efds-study-platform/content/year-2/microeconomics-2.html`
- **Line:** 249 (quiz question 2, Bertrand, `patterns` array)
- **Status:** applied (1 edit)

**OLD**
```
            "patterns": ["conditions-ignored", null, "algebra-slip", "notation-misread"],
```

**NEW**
```
            "patterns": ["conditions-ignored", null, "conditions-ignored", "conditions-ignored"],
```

**Verification**
- Anchor grepped before editing: exactly 1 occurrence.
- `patterns` array length unchanged at 4; `answer` still `1`; `choices` still length 4. Retagging is in scope per the brief (the tag values *are* the defect).
- `conditions-ignored` confirmed to be a real pattern id: `data/mistake-patterns.js:13`.
- JSON block re-parsed after edit — parses clean.

---

## B-y2h-1a-002 — second-price auction row missing both qualifiers

- **File:** `/Users/arvindthandi/efds-study-platform/content/year-2/microeconomics-2.html`
- **Line:** 213 (formula summary table, 'Second-price auction' row)
- **Status:** applied (1 edit)

**OLD**
```
<td>dominant strategy: your bid sets only whether you win, not what you pay</td>
```

**NEW**
```
<td>weakly dominant with private values: your bid sets only whether you win, not what you pay</td>
```

**Verification**
- Anchor grepped before editing: exactly 1 occurrence.
- Row structure intact: `<tr><td>Second-price auction</td><td>bid \(=\) own value</td><td>…</td></tr>`. The `\(=\)` cell was not touched and retains its single-backslash HTML form.

---

## B-y2h-1a-003 — English words wrapped in KaTeX maths delimiters

- **File:** `/Users/arvindthandi/efds-study-platform/content/year-2/microeconomics-2.html`
- **Line:** 264 (quiz question 4, `explain` field)
- **Status:** applied (2 edits — one per wrapped word)

**OLD (edit a)**
```
"explain": "Adverse selection is about hidden \\(type\\) determining who enters the contract:
```
**NEW (edit a)**
```
"explain": "Adverse selection is about hidden <em>type</em> determining who enters the contract:
```

**OLD (edit b)**
```
The other three are hidden \\(action\\) after contracting
```
**NEW (edit b)**
```
The other three are hidden <em>action</em> after contracting
```

**Verification**
- Both anchors grepped before editing: 1 occurrence each.
- Residual check: zero remaining `\\(type\\)` / `\\(action\\)` in the file.
- `<em>` inside an `explain` field is established practice on the platform — precedent at `content/foundation-companion/statistical-inference.html:168` ("…concerns the <em>mean</em>, not indiv…"), and `js/quiz.js:130` inserts `explain` via `innerHTML`.
- The JSON block is `<script type="application/json">` (opens line 232); raw `<em>`/`</em>` are legal both in a JSON string and inside that script element (no `</script>` sequence introduced).
- Q4 `answer` still `1`, `choices` length 4, `patterns` still `[null,null,null,null]`.
- JSON block re-parsed after edit — parses clean; both `<em>type</em>` and `<em>action</em>` confirmed present in the decoded string.
- Non-ASCII audit of the line: only U+2014 em dash.

---

## Post-edit whole-file checks

- `python3 json.loads` over the `<script type="application/json">` block in **both** files: 1 block each, both parse, top-level keys `['id','title','questions']`.
- No `.js` file was edited in this scope, so no quote/brace balance check was applicable.
- All four HTML anchor regions re-read after editing; bytes match intent exactly.

---

## OBSERVATIONS (noticed, not fixed — out of scope)

1. **`conditions-ignored` carries calculus-only revision topics.**
   `data/mistake-patterns.js:13` defines:
   `revisionTopics: ['mean-value-theorem', 'improper-integrals']`.
   That pattern is now attached to three of the four Bertrand distractors in
   `content/year-2/microeconomics-2.html:249`, so a learner who misses that
   economics question is routed to mean-value-theorem and improper-integrals
   revision. Note this is **pre-existing** — index 0 already used
   `conditions-ignored` before this scope's edit — but the retag in B-y2h-1a-001
   widens the exposure from one distractor to three. The pattern's *advice*
   string ("state its conditions in one line and verify each against the
   question") is subject-neutral and reads correctly for Bertrand; only the
   `revisionTopics` routing is mis-targeted. Worth a look at whether
   `revisionTopics` should be subject-scoped, or whether an economics-side
   equivalent pattern id should exist. Not fixed: the brief names the tag values
   as the intended end state, and `data/mistake-patterns.js` is outside this
   scope's file list.
