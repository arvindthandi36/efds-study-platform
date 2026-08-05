# Open defects — depth upgrade

Defects found after a batch was signed off. Each entry states the evidence,
the exact fix, and who should apply it. Nothing here is silently edited into
a completed batch; fixes are applied by the relevant verification wave or on
explicit instruction.

## Open

**Five** items remain open (O4 was closed by Stage B on 5 August 2026). All were
reproduced and classified in A7 and are deliberately **not fixed**. None is a wrong
answer or a broken derivation. Full evidence in `docs/A6_VERIFICATION_REPORT.md`,
`docs/A7_FINAL_QUALITY_REPORT.md` and `docs/STAGE_B_REPORT.md`.

### O1 — Choice-position bias in multiple-choice items (tooling defect)

- **Defect IDs:** `A6-ECON1A-003`, `A6-ECONOM-001`
- **Evidence:** 819 of 1,161 MC items in `data/parts/` (70.5%) key `answer: 0`;
  35 files are at 100%. Nothing shuffles choices at render time — `js/quiz.js:76`
  paints `q.choices` in stored order, and the only `shuffle` in the repo
  (`js/flashcards.js:31`) reorders the *deck*, never a choices array.
- **Why not fixed:** no minimal fix exists. Permuting the arrays would falsify
  the **46 explanations that reference choice positions** ("option 2 is true",
  "choice 3 is the whole observed difference"), and repairing those is a content
  rewrite, which was out of scope by instruction.
- **Recommended fix:** permute only items whose `explain` contains no positional
  reference, with a script that moves the parallel `patterns` array (and its
  `null`) with the key. Verify by asserting the correct choice *text* is
  unchanged and `answer` still indexes it.

### O2 — Cumulative module tests are scored by question count, not by marks

- **Defect ID:** `A6-PLAT-005`
- **Evidence:** nine module tests publish unequal per-question marks summing to
  40, but `js/quiz.js` computes `Math.round(100 * correct / questions.length)`.
  Enumerating all 2^14 answer patterns for the `fc-integration` mark vector,
  **1,287 of 16,384 (7.86%) cross a grade band**, maximum divergence 3 points.
- **Why not fixed:** both remedies exceed "minimal" — reword nine tests, or add
  per-question `marks` metadata to 126 questions plus a scoring change.

### O3 — Exam `markScheme` fields are unreachable

- **Found by:** A7 data-schema sweep
- **Evidence:** `js/render.js` reads `markScheme` only at `:428` (problem sets)
  and `:486` (case studies and essays). Exams route through `quizBlock`
  (`:402-410`), which emits only `title` and `estMinutes`. All 9 exam mark
  schemes — 360 marks of allocation guidance — never reach a learner. The
  per-question `[3 marks: …]` tags *do* render (`js/quiz.js:131`).
- **Note:** this is why `A6-CORPOR-001` sat undetected. Same root cause as O2.
- **Recommended fix:** mirror the `psEntry` line in `quizBlock`, or drop the
  field from the 9 exams that carry it (the other 9 have neither field nor tags).

### O4 — CLOSED by Stage B (5 August 2026)

Subject-matter verification now covers **100% of the platform**: all 157 content
pages have been checked from first principles and all 804 embedded quiz answer
keys independently re-solved, with **zero** answer-key disagreements. See
`docs/STAGE_B_REPORT.md`. The original entry is kept below for the record.

### O4 (historical) — Subject-matter verification has only ever covered the Stage A additions

- **Found by:** A7 completeness critic
- **Evidence:** 61 of 104 lesson pages and 40 of 53 hub pages are named in no
  report under `docs/a6-verification/`; A6's own "Not checked / out of scope"
  sections say so explicitly. 502 of 804 embedded quiz questions (205 of them
  numeric) sit on pages no verifier has recomputed. No automated gate checks
  mathematical *truth*: `tools/check.py` verifies an answer index is in range,
  never that it is right.
- **Why not fixed:** out of scope for A7, which was scoped to the A6 findings.
  This is the largest honest gap in the project and is stated as such.

### O5 — Two advertised `tools/check.py` checks have no implementation

- **Found by:** A7 completeness critic
- **Evidence:** the docstring advertises "script includes match the canonical
  list (per depth)" and "duplicate element ids of interactive anchors across data
  files". Neither exists in the body; the only duplicate check is on quiz ids.
  The tool still prints "QC clean."
- **Recommended fix:** implement both, or amend the docstring to match.

### O6 — The code-example gate is narrower than its summary implies

- **Found by:** A7 completeness critic
- **Evidence:** of 424 code blocks, 91 are skipped as non-runnable, and 44 of
  those still display an `expected-output` block to the learner that is
  therefore never checked. On executed blocks the timing-line filter
  `\b\d+(\.\d+)?\s*(ms|µs|us|s\b|x\b)` drops 76 expected lines before
  comparison, 55 of which contain no timing word (any digit followed by " s" or
  " x" matches) — e.g. `s^2 = 0.764492   s = 0.874352   R^2 = 0.958162`.
  Comparison is bidirectional substring, so a short expected line matches a
  longer wrong output.
- **Recommended fix:** anchor the timing regex to whole lines, and report the
  skip and filter counts in the summary line so the gate cannot read as
  broader than it is.

## Closed

### D1 — WITHDRAWN (not a defect): multivariable lesson-06 gradient-check output

- **File:** `content/foundation-companion/multivariable/lesson-06-gradient-descent-least-squares.html`, final code block.
- **Originally raised** 4 Aug 2026 by `tools/run_code_examples.py`: the block's
  stated output (`coded gy at end point: -0.000008   finite-difference gy:
  0.750020`) did not reproduce when the page's code blocks were executed
  cumulatively, which instead printed `-281737.571766 / -1028320.312500`.
- **Withdrawn the same day.** The block is the model answer inside a
  *debugging task*: the surrounding prose fixes Bug 1 (the update sign) and
  then finite-differences the gradient **at the "false destination"
  (0.75, 2.5)** reached while Bug 2 (a dropped chain factor in `gy`) is still
  present. Reproducing that exact state gives
  `x=0.7500, y=2.5000, f=-6.8125` and
  `coded gy at end point: -0.000008   finite-difference gy: 0.750020` —
  matching the lesson to every digit.
- **Root cause of the false alarm:** the checker executed the page's blocks
  cumulatively from the *original broken* code (sign bug intact), so the
  variables were at divergent values, not at the pedagogical checkpoint.
- **Tooling fix applied:** `run_code_examples.py` now skips (a) indented
  fragments, (b) deliberately broken code flagged by nearby prose, and
  (c) model answers inside `<details class="solution">` that follow a nearby
  debugging task, since those assume reader-applied fixes. Timing lines are
  excluded from output comparison (lessons already caveat them as
  machine-specific).
- **Status:** CLOSED — no content change was made or needed.

## Environment note (resolved)

`scipy` and `pandas` were absent from the local Python when batch A1 ran, so
A1's `optimisation/lesson-06` scipy examples could not have been executed by
their author at authoring time. Both were installed on 4 Aug 2026
(scipy 1.18.0, pandas 3.0.5). With them present, **all A1 and A2 code blocks
execute cleanly** (126 executed, 126 passed platform-wide). Batches from A2
onwards are briefed that numpy, sympy, scipy, pandas and matplotlib are
available.
