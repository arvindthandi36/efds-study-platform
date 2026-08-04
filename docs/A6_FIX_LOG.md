# A6 fix log

Every change to a completed A1–A5 file is recorded here against a confirmed
defect ID. A changed file with no defect ID is an integrity-gate failure.

## FIX-01 — raw `<` inside KaTeX breaks rendering
**Defect IDs:** A6-PLAT-001 (critical), A6-PLAT-002 (high), A6-PLAT-003 (high)
**Reported by:** platform-audit verifier
**Independently reproduced:** yes — before editing anything, `tools/fix_katex_lt.py`
(written for this fix) scanned every `content/**/*.html`, root `*.html` and
`data/parts/*.js`, restricting itself to text inside KaTeX delimiters
(`\( \)`, `$$ $$`, and the `\\( \\)` form used inside JS string literals).
It found **40** occurrences of `<` immediately followed by `[A-Za-z/!?]` in
**20** files — a superset of the three reported findings, which had sampled the
problem rather than enumerated it.

**Why it is a genuine defect:** HTML5 enters the tag-open state at `<` followed
by an ASCII letter, so the parser consumes everything to the next `>`. Confirmed
with Python's `html.parser`: `<span>\(d<R<u\)</span></label>` yields the visible
text `\(d` — the rest of the expression and the element's closing tags are
destroyed. In `js/quiz.js` (choices are injected with `innerHTML`) this silently
mangled the **correct answer** of two module-test questions; in `js/render.js`
it destroyed up to ~1,255 visible characters of a single `solutionsHtml`; on two
lesson pages it broke at page load with no JavaScript involved.

**Fix applied:** each hazardous `<` escaped to `&lt;`. Occurrences of `<`
followed by a digit, backslash or space are harmless and were deliberately left
untouched. No numbers, wording, structure, ids or URLs were altered.

**Files changed (40 fixes / 20 files):**
`content/foundation-companion/python/lesson-01-numpy-vectorised-finance.html` (1);
`content/year-1/probability-and-statistics.html` (1);
`content/year-1/probability-and-statistics/lesson-04-sampling-lln-clt.html` (1);
`content/year-2/econometrics-2/lesson-05-forecasting-evaluation.html` (1);
`data/parts/assessments-ps-year3-a.js` (6);
`data/parts/assessments-ps-year3-c.js` (1);
`data/parts/assessments-y1-mathematical-foundations-extra.js` (3);
`data/parts/assessments-y1-probability-and-statistics-extra.js` (1);
`data/parts/assessments-y2-corporate-finance-and-capital-markets-extra.js` (1);
`data/parts/assessments-y2-econometrics-2-extra.js` (1);
`data/parts/assessments-y2-operations-research-extra.js` (1);
`data/parts/assessments-y3-financial-engineering-and-stochastic-calculus-extra.js` (8);
`data/parts/module-fc-integration.qbank.js` (1);
`data/parts/module-fc-limits-continuity.js` (1);
`data/parts/module-fc-probability.js` (1);
`data/parts/module-fc-probability.qbank.js` (1);
`data/parts/module-y1-probability-and-statistics.qbank.js` (1);
`data/parts/module-y2-corporate-finance-and-capital-markets.qbank.js` (5);
`data/parts/module-y2-econometrics-2.qbank.js` (3);
`data/parts/module-y3-advanced-macroeconomics.js` (1).
Plus the two regenerated build outputs `data/generated.js` and
`data/assessments.js`.

**Post-fix verification:** scanner re-run → 0 hazards remain; `build.py` OK;
`check.py` QC clean; `check_rosters.py` clean; `check_duplicates.py` clean;
id-preservation diff shows **no change at all** (157/153/160/79/53/466 before
and after — the fix touches only character escaping). In-browser on
`econometrics-2/lesson-05`: 516 KaTeX renders, 0 literal delimiters, and the
Diebold–Mariano passage that A6-PLAT-003 reported as destroyed is present again.
The critical quiz choice now stores `d&lt;R&lt;u`, which `html.parser` confirms
renders as the intended `\(d<R<u\)`.

**Note on concurrency:** the econometrics-ml and finance verifiers were still
running when this fix was applied. The edit changes only character escaping
inside maths, never a numeric value or structure, so their arithmetic findings
remain valid; any line numbers they cite may be off by a few characters.

**Tool added:** `tools/fix_katex_lt.py` (report mode by default, `--apply` to
fix). Suitable as a permanent gate for future batches.
