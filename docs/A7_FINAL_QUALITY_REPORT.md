# A7 — final quality report (Stage A close-out)

Written 5 August 2026. This is the authoritative statement of the platform's
state at the end of Stage A. It reports what was verified, how, what was fixed,
and — in equal detail — what was **not** verified and what remains open.

---

## 1. Starting state, verified against disk and Git

Before any work, the saved state in `docs/RESUME_STATE.md` was checked against
the repository. **No discrepancies were found.**

| Claim | Verified how | Result |
|---|---|---|
| HEAD `a7c6cde`, branch `main`, clean tree | `git log`, `git status --porcelain` | matched, 0 uncommitted files |
| Zero remotes | `git remote -v`, `git config --get-regexp '^remote\.'` | both empty |
| 305-file manifest unchanged | `shasum -a 256 -c docs/a6b-hashes.txt` | **0 mismatches** |
| All 11 A6 scope reports present | `ls docs/a6-verification/` | 11/11 |
| Build and static QC | `tools/build.py`, `tools/check.py` | build OK, QC clean |
| ID preservation | `tools/id_snapshot.py diff` | 157/153/160/79/53/466, unchanged |

---

## 2. Reproduction and classification of the 73 open findings

A6 left 73 findings open (22 medium, 51 low), none independently reproduced —
the A6 rule forbade editing on trust. A7 discharged that rule in two passes:

1. **Reproduction** — one agent per verification scope (11 scopes), each
   required to read the current bytes on disk, recompute every number itself
   from the source page's own stated premises, re-run seeded simulations from
   their stated seeds, and classify. Reports: `docs/a6-verification/repro/*.md`.
2. **Adversarial audit** — every `confirmed-defect` *and* every `false-positive`
   call was given to a second agent instructed to **refute** it. Auditing both
   directions matters: a wrong "false positive" silently buries a real bug.

65 findings were contested and audited. The audit **overturned one** and
**corrected the proposed edit in 16**, which is the main reason to run it.

| Final classification of the 73 | Count |
|---|---|
| Confirmed defect — fixed | 62 |
| Tooling defect — documented, not fixed | 3 |
| Optional improvement — not fixed | 4 |
| Curriculum uncertainty — documented | 2 |
| False positive | 1 |
| Already fixed by FIX-01 | 1 |
| **Total** | **73** |

Plus the **2 defects found during reproduction** (below), giving the **64**
defects actually fixed in the fix phase. The optional-improvement count is 4,
not 3, because `A6-DERIVA-008` was downgraded into that bucket on audit.

**Two defects were found that were not in the original 76**, both during
reproduction of a neighbouring finding:

- `A6-CORPOR-002b` — a PV term printed as `93.342518` when 105/1.04³ =
  **93.344618**, so the three displayed terms did not sum to the displayed total.
- `A6-DERIVA-008b` — `60e^{0.05}` printed as `63.0770` when it is **63.0763**,
  and the storage accumulation as `1.2735` when it is **1.2742**.

**The one overturned call:** `A6-DERIVA-008` was reported and reproduced as a
wrong distractor value. The audit showed the same qbank does the same thing
elsewhere with values nobody would call typos, so "explanation names a mis-step
value that is not offered" is that file's authoring convention, not a defect.
Downgraded to optional-improvement and **not** changed. Its adversary did,
however, find the real slip beside it — logged above as `A6-DERIVA-008b`.

---

## 3. Fix phase — 64 defects

Applied in 11 file-disjoint scopes, then independently verified per scope by a
different agent that re-read disk bytes, recomputed the arithmetic, and audited
`git diff` hunk by hunk for collateral change.

- **64/64 applied, 0 failed, 0 skipped.**
- Fixers were forbidden from touching `data/generated.js` and
  `data/assessments.js` (AUTO-GENERATED) and from running the build;
  `tools/build.py` was run once, centrally, afterwards.
- **One error was caught in a fix brief itself.** The `A6-PLAT-007` brief said
  entropy bounds carry a mark in "question 1(d)". They are in question **3** —
  the third `<li>` of `questionsHtml` is "The stochastic discount factor";
  question 1 is "Mean-variance and the CAPM". The fixer had reproduced the brief
  faithfully; the post-fix verifier caught the underlying error. Corrected
  before commit, and the fix record itself was amended.

Full per-defect detail: `docs/A6_FIX_LOG.md` (FIX-02 … FIX-12).

### Integrity gate

44 files changed between checkpoint `639a65b` and the fix commit. **Every one
maps to a defect ID.** The only unmapped files are `data/generated.js` and
`data/assessments.js`, both rebuilt by `tools/build.py` from the changed parts.
The independent diff-discipline sweep re-derived this mapping over 90 hunks and
336 new-side text fragments and reached the same conclusion.

---

## 4. A7 quality control — six sweeps plus a completeness critic

Six independent read-only sweeps ran over the whole platform after the fix
phase, then a critic was asked what the sweeps would still miss. 23 findings.

| Sweep | Verdict | Scale of what was actually checked |
|---|---|---|
| maths regression | 1 low finding | Recomputed **all ~82 changed numeric values** from source premises; re-ran every seeded simulation; then sampled **~200 untouched numeric claims** across 16 blocks in 15 files spanning all four levels as a regression check |
| links / anchors | **clean** | 3,916 hrefs + 3,884 srcs over 186 pages; 3,285 relative links resolved case-exactly; 250 fragments resolved against runtime data; 341 `.html` strings in 148 data files; 961 id attributes, 0 duplicates; 0 orphan pages |
| data schema | 6 findings | All 135 `data/parts/*.js` loaded under JavaScriptCore and the live object graph dumped; every embedded quiz JSON parsed; every `answer` index range-checked; mark arithmetic re-derived |
| render / KaTeX | 2 findings | Renderer contract established from bytes; corpus-wide scan for raw `<` hazards, unsupported `\[ \]`, unbalanced delimiters and unsupported macros |
| diff discipline | 1 low finding | 90 hunks, 336 fragments mapped to defect ids; generated files re-derived independently at both ends of the range |
| docs honesty | 13 findings | Every count in 9 documents re-derived from disk |

### The 6 confirmed A7 defects, all fixed

| ID | Sev | What was wrong |
|---|---|---|
| `A7-001` | medium | `\,^{-1}` in an OLS-variance distractor — a thin-space atom before a superscript is a **KaTeX parse error**, so the option rendered as red raw LaTeX. Confirmed against the site's own KaTeX 0.16.11. **Pre-existing**, not introduced by the fix phase. |
| `A7-002` | medium | A mark scheme awarding `B1+B1` = 2 against a `[3]` tag — the same defect class as `A6-CORPOR-001`, one level down at sub-part granularity. Totals-only checking misses it because the aggregate still reconciles to 40. |
| `A7-003` | low | `M1/A1` — the only occurrence in the repo — for a part tagged `[1]`. |
| `A7-004` | low | An exam-level `id` that 17 of 18 exams lack, duplicating its own quiz id; the only cross-namespace id collision in the data layer. |
| `A7-005` | low | `=1.388/0.675=2.056` where the expression shown evaluates to **2.055225** (2.056 comes from dividing 3-d.p.-rounded intermediates). |
| `A7-006` | low | The standing KaTeX gate scanned 321 files and missed `js/onboarding.js` (54 math regions) and `data/mappings.js` (15). Globs widened; both clean today. |

### One A7 finding rejected as a false positive

The sweep reported `data-subject` missing from two quiz `<div>`s. Both module
data files state the reason in their own headers: *"No subject tag is applied
because the module sits outside the platform's technical subject areas."*
Essential Skills 1 and 2 are professional-skills modules; Essential Skills 3
differs legitimately because data ethics and algorithmic bias do map to
data-science. Not a defect, and not changed.

Documentation findings were addressed by rewriting the stale documents (§6).

---

## 5. Final gate results

Every gate below was run after the last edit.

| # | Gate | Result |
|---|---|---|
| 1 | `tools/build.py` | **OK** (89 generated parts, 38 assessment parts) |
| 2 | `tools/check.py` | **QC clean** — 186 HTML files, 160 quizzes |
| 3 | `tools/check_rosters.py` | **clean** — 21 multi-lesson modules, 104 lesson pages |
| 4 | `tools/check_duplicates.py` | **no within-module duplicates** (cross-module repeats advisory only) |
| 5 | `tools/fix_katex_lt.py` (widened) | **0 rendering-breaking `<` in 0 files** |
| 6 | `tools/id_snapshot.py diff` | **nothing lost** — 157 files / 153 lesson ids / 160 quiz ids / 79 problem sets / 53 module keys / 466 topic slugs, all unchanged |
| 7 | `tools/run_code_examples.py` | **333 executed, 333 passed, 0 failed** (91 skipped as non-runnable — see O6) |
| 8 | Browser: `tests.html` | **19 / 19 passed** |
| 9 | Browser: `EFDS.validateData()` | **0 issues** |
| 10 | Browser console | **0 errors** |
| 11 | **Runtime KaTeX parse gate** | **24,156 regions parsed through the site's own KaTeX 0.16.11 — 0 errors**, after HTML-entity decoding to mirror the real `innerHTML` → auto-render path |
| 12 | **Whole-corpus render gate** | **153 / 153 content pages loaded in a real browser: 61,911 KaTeX nodes, 0 `.katex-error`, 0 literal delimiters** |
| 13 | Integrity mapping | 44 changed files, **all mapped to a defect ID** |
| 14 | Fragment resolution | `#options-pricing-tool` verified end-to-end in-browser (the `A6-PLAT-006` fix) |

A methodological note, because it nearly produced a false alarm: a first run of
gate 11 reported 25 parse errors. They were an artefact of the harness, not the
content — the data layer stores `&lt;` entities, which the browser decodes when
the string is inserted with `innerHTML`, *before* KaTeX sees it. Feeding the raw
stored string to KaTeX therefore fails where the real path succeeds. This is
exactly FIX-01 working as designed. Gate 11 was corrected to decode first.

---

## 6. Documentation corrected

The docs-honesty sweep found the project's own records had drifted. Fixed:

- **`RESUME_STATE.md`** claimed the project "is not a git repository" and that
  no commits were ever made — false since the A4 checkpoint, and contradicted
  by the same file's own citation of commit hashes. Also stale: the A6
  reproduction/classification/fix phases described as not done, and the a6b
  manifest described as showing zero changed files.
- **`completion-report.md`** presented v1-era figures as current; now marked
  **SUPERSEDED** with a pointer to this report.
- **`open-defects.md`** read "Open: (none)"; now carries all six open items.
- **`EFDS_2024_COHORT_CROSSWALK.md`** — three rows said "cross-linked to" where
  no hyperlink exists (the phrase meant topic ownership); and ESG was classified
  "not covered" while behavioural-finance and liquidity were called "thin",
  although all three have identical treatment on disk (learning outcome,
  definitions entry, topic checkbox, prose mention, no dedicated lesson).
- **`docs/a6-fixes/platform-audit.md`** recorded a byte-for-byte verification of
  crosswalk text that no longer matched disk after the question-3 correction.

Two counting conventions worth stating once, since the same numbers appear in
several documents with different meanings: **157** is content pages
(`content/**/*.html`); **186** is all HTML files, including the 29 top-level
shells, and is what `check.py` reports. Word count is now **1,121,123** for
content pages (the previously recorded 1,120,852 predates the fix-phase prose
edits; the +271 drift was confirmed by re-running the same counting routine
against the pre-A6 tree, which reproduces 1,120,852 exactly).

---

## 7. Inventory, recounted from disk

| Quantity | Value |
|---|---|
| Content pages | 157 |
| Top-level shells | 29 |
| Total HTML files | 186 |
| Words (content pages) | 1,121,123 |
| Curriculum modules | 53 |
| Registered lessons | 153 |
| Embedded quizzes | 160 |
| Problem sets / practice sheets | 79 |
| Timed exams and module tests | 18 |

---

## 8. What is still open — read this before trusting the platform

Six items, in `docs/open-defects.md` with full evidence. None is a wrong answer
or a broken derivation. The first is by far the most important.

1. **O4 — verification has only ever covered the Stage A additions.** 61 of 104
   lesson pages and 40 of 53 hub pages appear in no verification report; A6's
   own out-of-scope sections say so. 502 of 804 embedded quiz questions (205 of
   them numeric) sit on pages nobody has recomputed. **No automated gate checks
   mathematical truth** — `check.py` verifies an answer index is *in range*,
   never that it is *right*. A6 found 64 real defects in the portion it did
   read; the unread portion has not been shown to be cleaner. This is the
   honest headline: the Stage A material is well verified, the pre-Stage-A
   material is not.
2. **O1 — choice-position bias.** 819/1,161 MC items (70.5%) key index 0, 35
   files at 100%, and nothing shuffles choices at render time. Not fixed
   because the only fix that does not rewrite content would falsify the 46
   explanations that reference choice positions.
3. **O2 — module tests scored by question count, not published marks.** 7.86%
   of answer patterns cross a grade band on the test measured.
4. **O3 — all 9 exam `markScheme` fields are unreachable by any render path.**
5. **O5 — two checks advertised in `check.py`'s docstring are unimplemented.**
6. **O6 — the code gate is narrower than "333/333" implies**: 91 blocks skipped
   (44 of which still show the learner an unchecked expected output), and 76
   expected lines dropped by an over-broad timing filter.

Items 3–6 share one trait worth naming: each is a gate or field whose success
message is broader than what it actually covers. They will not fail loudly.

---

## 9. Deployment status — confirmation

- **Zero Git remotes.** `git remote -v` is empty and
  `git config --get-regexp '^remote\.'` returns nothing. No remote has ever
  been configured, so no push has occurred or could have occurred.
- **Nothing published, uploaded or deployed.** No artifact was created, no
  hosting service contacted, no external endpoint written to.
- The project exists only at `/Users/arvindthandi/efds-study-platform` on this
  machine, plus local Git objects inside it.
- **One honest qualification.** Local static servers (`python3 -m http.server`)
  were used for browser QC. They were started by earlier sessions and bind to
  all interfaces (`*:8000`, `*:8331`), not to loopback only, so while they run
  they are reachable from the local network. That is not a deployment or a
  publication, but it is not strictly private either. They can be stopped at
  any time; nothing depends on them.
- External network access during A7 was **read-only and limited to the local
  server**; the only third-party origin the pages reference at runtime is the
  jsDelivr CDN for KaTeX and (optionally) Pyodide, unchanged from v1.

---

## 10. Stage A status

**Stage A is complete.** All 76 A6 findings are dispositioned: 67 fixed
(3 by FIX-01, 64 in the A7 fix phase), 9 classified and documented as not
requiring a content change. The 6 defects A7 found itself are fixed. All 14
gates pass. Every changed file maps to a defect ID.

**Stage B has not been started and is not approved.** No lessons or modules
were added in A7, and no content was broadly rewritten — every edit was a
minimal, individually reproduced correction.

Checkpoints (all local, zero remotes): `639a65b` pre-fix →
`aa66e71` fix phase → **`7330312` A7 final, Stage A complete**.
