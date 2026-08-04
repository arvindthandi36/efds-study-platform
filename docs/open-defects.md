# Open defects — depth upgrade

Defects found after a batch was signed off. Each entry states the evidence,
the exact fix, and who should apply it. Nothing here is silently edited into
a completed batch; fixes are applied by the relevant verification wave or on
explicit instruction.

## Open

*(none)*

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
