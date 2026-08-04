# A6 fixes — scope: platform-audit

Applied mechanically from the verified fix brief. Three defects, all applied.
No other defect, file or line was touched. `data/generated.js` and
`data/assessments.js` were NOT edited (auto-generated; the orchestrator runs
`tools/build.py`).

---

## A6-PLAT-007 — crosswalk overstates the volatility-and-entropy-bounds gap

**Files:** `docs/EFDS_2024_COHORT_CROSSWALK.md` (3 edits),
`docs/RESUME_STATE.md` (1 edit)

### Edit 1 — `docs/EFDS_2024_COHORT_CROSSWALK.md` line 63

old (exact):

```
| volatility-and-entropy-bounds | **not covered — see below** |
```

new (exact):

```
| volatility-and-entropy-bounds | volatility bound: FE hub core lesson 1 (derivation, definitions box, formula sheet, equity-premium case study) and IPM L03 (derivation, seven-step worked example, formula sheet, checkpoint); entropy bounds **thin — see below** |
```

Verification: anchor grepped before editing — occurred exactly once. Post-edit
`repr()` of line 63 matches the intended bytes character for character; the em
dash in `**thin — see below**` is U+2014, identical to the codepoint in the
replaced text and to the existing `**thin — see below**` convention rows at
lines 135–136. Adjacent line 64 (`intertemporal-capm`) unchanged.

### Edit 2 — `docs/EFDS_2024_COHORT_CROSSWALK.md` lines 66–69 (whole paragraph)

old (exact, 4 lines):

```
**Confirmed topics still missing:** `volatility-and-entropy-bounds`
(Hansen–Jagannathan bounds) and a full treatment of the **intertemporal CAPM**.
Both are asset-pricing-theory strands rather than stochastic-calculus ones;
they are recorded here as genuine gaps for a later batch, not silently dropped.
```

new (exact, 9 lines):

```
**Confirmed topics still missing or thin:** the *volatility* half of
`volatility-and-entropy-bounds` is fully covered — the Hansen–Jagannathan bound
is derived, worked numerically (tight in a two-state complete market), on both
formula sheets, flashcarded, banked and examined for 3 marks. The *entropy* half
is thin: entropy bounds are named in the module overview and carry a mark in the
timed set's question 3, but are never defined or computed. A full treatment of
the **intertemporal CAPM** is genuinely missing. Both are asset-pricing-theory
strands rather than stochastic-calculus ones; they are recorded here for a later
batch, not silently dropped.
```

Verification: anchor occurred exactly once. Post-edit lines 66–74 re-read via
`repr()` and match byte for byte. En dash U+2013 preserved in
`Hansen–Jagannathan`; em dash U+2014 preserved in `fully covered — the`; the
apostrophe in `timed set's` is a plain ASCII `'` as specified. Blank line 65
before and blank line 75 after the paragraph both intact; the following
`**Natural quantitative deepening:**` paragraph is unchanged (now line 76).

### Edit 3 — `docs/EFDS_2024_COHORT_CROSSWALK.md` line 160 → now line 165

old (exact):

```
honest gaps recorded (volatility/entropy bounds, intertemporal CAPM, ESG
```

new (exact):

```
honest gaps recorded (entropy bounds thin, intertemporal CAPM, ESG
```

Verification: anchor occurred exactly once. The line number shifted from 160 to
165 because edit 2 added 5 lines above it; content anchor matched regardless.
Post-edit `repr()` of line 165 confirms the new bytes; the wrapped continuation
line 166 (`investing, and developed behavioural/liquidity lessons). …`) is
untouched, and "four honest gaps" on line 164 is unchanged (still four items).

### Edit 4 — `docs/RESUME_STATE.md` line 256

old (exact):

```
docs/EFDS_2024_COHORT_CROSSWALK.md (records 4 honest gaps: volatility/entropy
```

new (exact):

```
docs/EFDS_2024_COHORT_CROSSWALK.md (records 4 honest gaps: thin entropy
```

Verification: anchor occurred exactly once. Post-edit `repr()` of line 256
matches; continuation line 257 (`bounds, intertemporal CAPM, ESG investing, …`)
is untouched, so the sentence reads "records 4 honest gaps: thin entropy /
bounds, intertemporal CAPM, …". Line count of the file unchanged.

---

## A6-PLAT-009 — 25 lesson rows on three v1 hubs paint no progress marker

**Files:** `content/foundation-companion/integration.html`,
`content/year-2/econometrics-1.html`,
`content/year-2/corporate-finance-and-capital-markets.html`

25 purely additive edits. On each earlier lesson row, ` <span
data-lesson-state="{lessonId}"></span>` was inserted immediately before the
closing `</li>` — the exact shape already used by the A3-added final row of each
hub. No id, URL, list type, lesson title, tag or duration text was changed, and
no line was added or removed (line counts stayed 269 / 284 / 280).

Representative old → new (integration.html line 58):

old:

```
        <li><a href="integration/lesson-01-riemann-sums.html">Riemann sums and the area idea</a> — reinforcement · 40 min</li>
```

new:

```
        <li><a href="integration/lesson-01-riemann-sums.html">Riemann sums and the area idea</a> — reinforcement · 40 min <span data-lesson-state="fc-integration-l01"></span></li>
```

The other 24 edits are the same single-token append; only the lesson id differs:

| file | lines | ids appended |
| --- | --- | --- |
| `content/foundation-companion/integration.html` | 58–66 | `fc-integration-l01` … `fc-integration-l09` (9 rows) |
| `content/year-2/econometrics-1.html` | 58–65 | `y2-econometrics-1-l01` … `y2-econometrics-1-l08` (8 rows) |
| `content/year-2/corporate-finance-and-capital-markets.html` | 59–66 | `y2-cf-l01` … `y2-cf-l08` (8 rows) |

Applied with a guarded script that asserted, per line, that the target started
with `        <li><a href=`, ended with `</li>`, and did not already contain
`data-lesson-state`; any failed assertion would have aborted before writing.
All 25 assertions passed.

Verification:

- Pre-edit dump confirmed the anchors: 10 / 9 / 9 lesson rows, of which only the
  last row of each (line 67 / 66 / 67) already carried a span.
- Post-edit `repr()` re-read of lines 57–68 / 57–67 / 58–68 shows every row now
  carrying exactly one `data-lesson-state` span, the pre-existing final-row spans
  (`fc-integration-l10`, `y2-econometrics-1-l09`, `y2-cf-l09`) unmodified, and
  the em dash U+2014 and `·` U+00B7 separators preserved in every row.
- `git diff -U0` on the three files shows exactly 9 + 8 + 8 = 25 changed lines
  and nothing else; the diff hunks are confined to lines 58–66 / 58–65 / 59–66.
- Every one of the 25 ids was independently confirmed to exist as
  `data-lesson-complete="<id>"` on its lesson page
  (`grep -ho 'data-lesson-complete="[^"]*"'` over the three lesson directories
  returns exactly the 10 + 9 + 9 ids, a superset of the 25 written).
- Files still end with `</ol>` on the line following the last row; no trailing
  newline change (files read and rewritten with `newline=''`).

---

## A6-PLAT-010 — `fc-integration-ps1` missing `moduleId` / `subject` / `level`

**File edited:** `data/parts/assessments-fc-integration.js` (lines 8–10)

`data/assessments.js` was deliberately NOT hand-edited despite the brief
mentioning it — it is a build output of `tools/build.py`, which the orchestrator
runs once at the end. See OBSERVATIONS.

old (exact):

```
  id: "fc-integration-ps1",
  title: "Integration and its applications — problem set 1",
  required: [
```

new (exact):

```
  id: "fc-integration-ps1",
  title: "Integration and its applications — problem set 1",
  moduleId: "fc-integration",
  subject: "mathematics",
  level: "intermediate",
  required: [
```

`level: "intermediate"` (not the original finding's `"exam"`), per the auditor's
correction and consistent with this set's own `difficulty: "intermediate"` on
line 22.

Verification:

- Anchor grepped before editing; the three-line sequence occurred exactly once
  in the file.
- Post-edit `repr()` of lines 7–23 confirms the new bytes, the em dash U+2014 in
  the title untouched, two-space indentation matching neighbours, and the
  `required: [` array plus `estMinutes: 90 / marks: 40 / difficulty:
  "intermediate"` unchanged below.
- Field order (`id`, `title`, `moduleId`, `subject`, `level`, `required`) is
  byte-for-byte the same shape as the peer set `y2-econometrics-1-ps1` at
  `data/parts/assessments-y2-econometrics-1.js:8-13`.
- Value sanity: `moduleId: "fc-integration"` matches the registry key
  `EFDS.moduleData["fc-integration"]` at
  `data/parts/module-fc-integration.js:6` and is already used as a `moduleId`
  elsewhere in the assessments parts; `subject: "mathematics"` is the most
  common existing subject value (36 occurrences across the parts).
- JS structural sanity: a comment- and string-literal-stripping
  bracket-balance check over the edited file reports **balanced** with an empty
  stack; file is 137 lines (3 added, none removed).

---

## OBSERVATIONS (noticed, not fixed)

1. **Brief instruction deliberately not followed (A6-PLAT-010).** The brief says
   "Apply in BOTH `data/parts/assessments-fc-integration.js` (line 8) and
   `data/assessments.js` (line 119)". Per the hard rules for this task,
   `data/assessments.js` is auto-generated and must not be hand-edited, so only
   the part file was changed. The generated aggregate will still show the old
   record until `tools/build.py` is run. **The build must be run for this fix to
   take effect at runtime**, since `js/render.js` reads the aggregate.
2. **Pre-existing uncommitted changes in the working tree.** `git diff --stat`
   shows ~37 other files already modified (other A6 scopes running in the same
   working copy — content lesson pages, `data/parts/assessments-y2-*`,
   `module-*.qbank.js`). None of those were touched by this scope. The files
   attributable to this scope are exactly: `docs/EFDS_2024_COHORT_CROSSWALK.md`,
   `docs/RESUME_STATE.md`, `content/foundation-companion/integration.html`,
   `content/year-2/econometrics-1.html`,
   `content/year-2/corporate-finance-and-capital-markets.html`,
   `data/parts/assessments-fc-integration.js`.
3. **Possible sibling of A6-PLAT-007, not fixed.** `docs/RESUME_STATE.md` line
   256 still says "records 4 honest gaps" and the crosswalk summary (line 164)
   still says "four honest gaps", while after this fix one of the four is
   downgraded from a whole missing topic to a thin half-topic. The wording is
   defensible as written (four items are still listed) and the brief did not
   name the count, so it was left alone.
4. **Not verified by this scope:** no build, no `tools/check.py`, no
   `tools/check_rosters.py` run — the task forbids running writing tools, and
   the roster checker's expectations for the three hubs were taken from the
   auditor's already-completed scratch-copy validation (reported `tools/check.py`
   exit 0 with all 25 edits applied).

> **A7 correction to this record.** The fix brief for A6-PLAT-007 said the entropy-bounds
> mark sits in "question 1(d)". It does not: in `data/parts/assessments-ps-year3-a.js` the
> entropy sentence is in the THIRD `<li>` of `questionsHtml` ("The stochastic discount
> factor (8 marks)"), question 1 being "Mean-variance and the CAPM". The error was in the
> brief, not in this fixer's application — the text was reproduced faithfully. The A7
> post-fix verifier caught it and the crosswalk was corrected to "question 3" before the
> fix phase was committed. The snippet above has been updated to the as-applied text.
