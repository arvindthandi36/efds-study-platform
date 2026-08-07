# Stage B — fixes applied, scope 11

Three defects, three edits, two files. No other files touched. `data/generated.js`,
`data/assessments.js` and `tools/build.py` were not touched or run.

---

## B-y3h-8-003 — `content/year-3/i-explore.html` (module overview, line 38)

> **SUPERSEDED (7 August 2026, Year 3 core provenance pass — G9; record below preserved
> unedited).** The "Horizons and STEMM families" clause this fix inserted was an editorial
> inference later contradicted by the official CLCC module-restrictions page (2026-27 cycle):
> only five named BPES modules are barred to EFDS (L1N3) students, and the remaining BPES
> options are open to them. The hub has since been corrected to the sourced position. See
> `docs/repair/research-core-y3.md` §6.3 and `docs/repair/phase3-G9.md`.

BPES was listed as one of three I-Explore option families available to the reader
while the same page defines BPES as Business-School-taught, contradicting the
page's own "module from outside the home department" definition for an EFDS
(Business School) student.

**Anchor check:** `and STEMM modules taught by other departments. Because the choice is yours,` — 1 occurrence.

**OLD:**

```
and STEMM modules taught by other departments. Because the choice is yours,
```

**NEW:**

```
and STEMM modules taught by other departments — though BPES is itself Business School-taught, so an EFDS student, whose home department is the Business School, chooses from the Horizons and STEMM families. Because the choice is yours,
```

**Post-edit verification:**
- `though BPES is itself Business School-taught` occurs exactly once.
- Region re-read in full: the three-family sentence now reads
  `... Business for Professional Engineers and Scientists (BPES) modules, and STEMM
  modules taught by other departments — though BPES is itself Business School-taught,
  so an EFDS student, whose home department is the Business School, chooses from the
  Horizons and STEMM families. Because the choice is yours, ...`
- Inserted non-ASCII characters: exactly one `—` at U+2014 (em dash), matching the
  surrounding prose. No en dashes, `&lt;` escapes or `£` signs in the edited span.
- The page's single `application/json` quiz block still parses (`json.loads` OK).
- No element id, URL, filename, `answer` index, `choices` length or nav structure changed.

---

## B-y3h-8-004 — `content/year-3/i-explore.html` (core lesson 3, model answer 2, line 153)

The model answer described a 90-minute weekly slot as being "sized to the module's
~5 ECTS weight", contradicting the framework earlier on the same page (5–7 h/week
for a 5–7.5 ECTS module). Re-derived: at 1 ECTS = 20–30 h, 5 ECTS = 100–150 h total;
90 min/week yields 15 h/term, 33 h over two terms, 45 h over a full year — well
under the smallest defensible total, so the model answer was the outlier.

**Anchor check:** `covering that week's quiz plus 30 minutes of the next assessment's groundwork` — 1 occurrence.

**OLD:**

```
covering that week's quiz plus 30 minutes of the next assessment's groundwork — sized to the module's ~5 ECTS weight — with a standing rule
```

**NEW:**

```
covering that week's quiz plus 30 minutes of the next assessment's groundwork — the protected core of the credit-proportional weekly slot from the framework above, not a replacement for it — with a standing rule
```

**Post-edit verification:**
- `the protected core of the credit-proportional weekly slot` occurs exactly once;
  `sized to the module` now occurs 0 times anywhere in the file.
- Region re-read in full: `A defensible rule: one fixed 90-minute slot per week (say
  Tuesday, straight after the option's teaching, when material is fresh) covering that
  week's quiz plus 30 minutes of the next assessment's groundwork — the protected core
  of the credit-proportional weekly slot from the framework above, not a replacement
  for it — with a standing rule that final-project overruns may never cannibalise the
  slot ...`
- Inserted non-ASCII characters: exactly two `—` at U+2014, both pre-existing
  positions (the edit replaced only the text between them).
- Framework text at line 141 (`roughly 5–7 hours for a 5–7.5 ECTS module`, U+2013 en
  dashes) left untouched, as specified.
- Quiz JSON block re-validated after both edits to this file: parses.

---

## B-y3h-1-002 — `content/year-3/industrial-organisation.html` (lesson 2, worked example, item 1)

`Q = e^5 × 4^{-1.5}` printed as `18.5517` "to four decimal places"; the correctly
rounded value is `18.5516`.

**Anchor check:** `18.5517` — 1 occurrence in the whole repo (`content/`, all `.html`
and `.js`), at industrial-organisation.html:145.

**OLD:**

```
= 148.4132/8 = 18.5517\) to four decimal places.
```

**NEW:**

```
= 148.4132/8 = 18.5516\) to four decimal places.
```

**Post-edit verification:**
- `18.5517` now occurs 0 times in the file; `18.5516` occurs once.
- Line re-read in full (raw bytes): `<li><strong>Reading the curve.</strong> At \(P = 4\):
  \(\ln Q = 5 - 1.5\ln 4\), so \(Q = e^5 \times 4^{-1.5} = 148.4132/8 = 18.5516\) to
  four decimal places.</li>`
- Single-backslash `\(` / `\)` / `\ln` / `\times` KaTeX delimiters preserved (this is
  an HTML file, not a JS string literal); no escape form changed.
- Arithmetic re-derived independently: `math.exp(5)/8 = 18.551644887822075`,
  `round(..., 4) = 18.5516`. Confirmed.
- The file's `application/json` quiz block still parses.

---

## OBSERVATIONS (noticed, deliberately NOT fixed)

1. **`content/year-3/i-explore.html`, quiz question 1 `explain` (~line 195)** — still
   reads "one module from outside the home department — Horizons, BPES or a STEMM
   option ... It is not an extra Business School elective (that would defeat the
   breadth purpose)." That is the same internal tension B-y3h-8-003 identified, and
   the second reviewer's corrected fix scoped the repair to the module overview only.
   The quiz explain still lists BPES as an available family for the reader while
   ruling out Business School electives in the next sentence. Left as-is per the
   brief's exact edit. Worth a follow-up scope if the intent was to fix all three
   sites named in the defect's Location field.

2. **`content/year-3/i-explore.html`, key definitions box (~line 160)** — "BPES:
   Business for Professional Engineers and Scientists — Business School-taught modules
   designed for students of other departments." This one is now *consistent* with the
   amended overview, so no action is needed; noting it only because the defect's
   Location field listed it.

3. **`content/year-3/industrial-organisation.html`:145** — the displayed intermediate
   `148.4132` divided by 8 is exactly `18.55165`, which under round-half-up would give
   `18.5517`, so the printed chain `148.4132/8 = 18.5516` can look self-inconsistent to
   a reader who only checks the displayed intermediate. The new digit is correct for
   the true value (`e^5/8 = 18.551644887...`); the residual friction is the rounded
   intermediate, not the answer. A future edit could show `148.41316/8` or drop the
   intermediate. Out of scope here — the brief specified the digit replacement only.
