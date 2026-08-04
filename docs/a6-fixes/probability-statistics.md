# A6 fixes — scope: probability-statistics

All four defects from the fix brief were applied. Every anchor was grepped before editing and
confirmed to occur **exactly once**. Total footprint: **5 insertions, 5 deletions, 4 files**,
all line-for-line replacements (no line-count change in any file).

No file under `data/parts/` was touched, `data/generated.js` and `data/assessments.js` were not
touched (mtime unchanged at `Aug 4 22:25`), and `tools/build.py` was **not** run.

---

## A6-PROB-001

**File:** `/Users/arvindthandi/efds-study-platform/content/foundation-companion/probability/lesson-01-axioms-counting.html`

Two sites. The stated factor of 11 is the comparison-count ratio (253/23 = 11 exactly); the
probability ratio at n = 23 is 0.5072972/0.0611506 = 8.296.

### Site 1 — line 219 (Step 8 prose)

Old:
```
The two questions differ by a factor of roughly 11 at \(n = 23\)
```
New:
```
The two questions differ by a factor of roughly 8 at \(n = 23\)
```

### Site 2 — line 379 (quiz `fc-probability-l01-check` q5 `explain`)

Old:
```
about eleven times smaller
```
New:
```
about eight times smaller
```

**Post-edit verification**
- Line 219 now reads `differ by a factor of roughly 8 at \(n = 23\)`; single-backslash HTML form
  `\(` / `\)` preserved.
- Line 379: the surrounding JSON string still uses the double-backslash form (`\\(`, `\\text`,
  `\\binom`) and the literal `—` escape immediately preceding the phrase is intact — verified
  the byte sequence `u2014 about eight times smaller` is present (1 hit). No raw em dash introduced.
- The file's single `application/json` block re-parses cleanly: `id = fc-probability-l01-check`,
  5 questions, **q5 `answer` index = 0 (unchanged)**.
- Stale-anchor sweep: `factor of roughly 11` and `eleven times smaller` now return 0 hits.

---

## A6-PROB-002

**File:** `/Users/arvindthandi/efds-study-platform/content/foundation-companion/probability/lesson-05-expectation-variance-proofs.html`
(line 400, quiz `fc-probability-l05-check` q2 `explain`)

Dropping the covariance term gives 36 + 36 = 72. The value 96 is the `2ab = +12` sign slip that
the immediately preceding clause already names, so the two sentences contradicted each other.

Old:
```
Answering 96 forgets the covariance term entirely.
```
New:
```
Answering 72 forgets the covariance term entirely.
```

Applied the brief's primary (short) variant, not the optional longer one.

**Post-edit verification**
- Line 400 now reads `Answering 72 forgets the covariance term entirely.`
- JSON block re-parses: `id = fc-probability-l05-check`, 5 questions.
- q2 metadata **unchanged**: `answer = 48`, `tolerance = 0.01`, `pattern = "sign-error"`.
- The en dash in `long–short` (U+2013) and the em dash in `— the product` (U+2014) elsewhere on the
  line are untouched; double-backslash `\\(` / `\\operatorname` forms preserved.
- Stale-anchor sweep: `Answering 96 forgets` returns 0 hits. Note a naive `sed` on bare `96` would
  have been wrong — `96` occurs elsewhere in the file — so the full sentence was used as the anchor.

---

## A6-PROB-003

**File:** `/Users/arvindthandi/efds-study-platform/content/foundation-companion/statistical-inference/lesson-04-confidence-intervals.html`
(line 245)

gap = 0.95 − 0.94805 = 0.00195; se = 0.0015411; gap/se = 1.265. The stated 0.13 is the correct
value with the decimal point slipped one place.

Old:
```
so 94.81% is within 0.13 standard errors of target
```
New:
```
so 94.81% is within 1.3 standard errors of target
```

**Post-edit verification**
- Line 245 now reads `so 94.81% is within 1.3 standard errors of target`.
- 1.2653 < 1.3, so the "within" claim is true as written.
- Nothing else on the line changed: the SE value `0.00154`, the coverage figures 94.81% / 91.51%,
  the 3.5 percentage points, the width 2.4995, `c_4 = 0.97266` and the 2.5049 expected width are
  all byte-identical. This file has no quiz JSON edit.
- Stale-anchor sweep: `0.13 standard errors` returns 0 hits.

---

## A6-PROB-004

**File:** `/Users/arvindthandi/efds-study-platform/content/foundation-companion/statistical-inference/lesson-05-hypothesis-testing-power.html`
(line 166)

Φ(−0.95996) = 0.16854, not 0.17008. The quoted 0.17008 is the correct two-term power
(0.16854 + 0.00154), so the term was **added** rather than the value changed.

Old:
```
\(\Phi(1.0 - 1.95996) = \Phi(-0.95996) = 0.17008\)
```
New:
```
\(\Phi(1.0 - 1.95996) + \Phi(-1.0 - 1.95996) = \Phi(-0.95996) + \Phi(-2.95996) = 0.16854 + 0.00154 = 0.17008\)
```

**Post-edit verification**
- Line 166 now contains the full chain, verified verbatim including the tail
  `0.16854 + 0.00154 = 0.17008`.
- The final value 0.17008 is **unchanged**, so the downstream power table and the "missed five times
  in six" prose remain consistent.
- KaTeX safety: no raw `<` or `>` was introduced, so the FIX-01 escaping state is intact. The
  single-backslash HTML form `\(` / `\)` / `\Phi` is used throughout, matching the `\Phi(-3.0 - 1.95996)`
  style already on line 165. Surrounding `<p><em>…</em>…</p>` markup intact.

---

## OBSERVATIONS (noticed, not fixed)

1. **A6-PROB-002 — the value 96 is now unlabelled.** With the short variant applied, the explain
   describes the sign slip qualitatively ("taking `2ab=+12`") but never states that it produces 96.
   A student who answered 96 no longer sees their number named. This is a deliberate consequence of
   the brief's chosen minimal variant, not a new defect — the brief explicitly offered the longer
   `…; answering 96 is the sign slip above.` form as an equally-correct alternative if the label is
   wanted. Flagging only so the choice is a conscious one.

2. **Pre-existing dirty working tree.** `git diff` shows ~41 modified files across `content/`,
   `data/parts/` and `docs/` from other agents/sessions (lesson-state spans, qbank edits, crosswalk
   docs). None of these are mine; my footprint is confined to the four files listed above, which I
   confirmed by running `git diff --stat` restricted to those paths. Worth knowing before the
   orchestrator's build/commit step, since a blanket `git add -A` would sweep in unrelated work.

3. **No brace/quote balance check was applicable.** The instruction to sanity-check `.js` structure
   did not apply — all four edits were in `.html` files. The equivalent check for these files is the
   embedded `application/json` quiz block, which I parsed with `json.loads` after editing for both
   lesson-01 and lesson-05 (both clean, answer indices and tolerances unchanged). Lesson-04 and the
   hypothesis-testing lesson had prose-only edits outside any JSON block.
