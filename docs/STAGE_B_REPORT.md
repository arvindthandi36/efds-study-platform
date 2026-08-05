# Stage B — final report (subject-matter verification complete)

Written 5 August 2026. Stage B was the last pre-learning stage: its purpose was to
finish the subject-matter verification the earlier stages had left undone, so that
the platform can be used to learn from rather than audited further.

**Verification coverage is now 100% of the current platform.**

---

## 1. Scope — how the uncovered set was determined

Stage A's A7 report recorded the gap as "61 lesson pages, 40 hub pages, 502 quiz
questions". Those figures came from a loose test: a page counted as covered if any
verification report merely *mentioned* it.

Stage B re-derived the set from the A6 reports' **declared remits** — the explicit
file lists each verifier stated it read end to end — and treated a page named only
inside a *"Not checked / out of scope"* section as **not** covered.

| | Uncovered |
|---|---|
| Lesson pages | **30** — fc-integration L01–09, fc-python L01–04, y1-DSA L01, y2-corporate-finance L01–08, y2-econometrics-1 L01–08 |
| Hub pages | **52** — every hub except `linear-algebra.html`, the only one inside an A6 scope |
| Quiz questions on those pages | **428** |
| Words / KaTeX regions | 364,254 / 18,670 |

The two determinations do not nest: this method finds **more** uncovered hubs
(52 vs 40) and **fewer** uncovered lessons (30 vs 61), because the 31 lessons in the
gap sit inside A6 scopes whose reports state they read those files end to end and
recomputed their numbers.

Rather than adjudicate, Stage B took the **superset**: it verified all 82 uncovered
pages in full, and then independently re-solved the **376 quiz questions on the
A6-covered pages as well**. Every one of the platform's **804** answer keys has
therefore been worked from scratch by someone who did not author it. That is what
makes the 100% claim checkable rather than definitional.

---

## 2. Method

**Page verification (82 pages).** One agent per batch, each required to: read the
page end to end; recompute every worked example, formula application, table cell
and prose figure from first principles with `python3`, never copying the page's own
arithmetic; re-run seeded simulations from their stated seeds; execute code blocks
and diff against their `expected-output`; check formula sheets and definition boxes
against the standard statements (missing hypotheses, dropped factors, wrong signs,
conditions on the wrong side); and check economic and financial reasoning, not only
arithmetic.

**Answer keys (804 questions).** Every question was solved **from the stem alone**,
before the stored `answer` index or `explain` text was read. Only then was the
comparison made. Explanations were separately checked for agreement with the key
and the stem, and numeric `tolerance` values were checked against the classic trap
value each question exists to catch.

**Second review.** Every confirmed defect whose correction was **not**
mathematically obvious went to an independent reviewer who re-derived the claim
themselves and was explicitly told to overturn if warranted. Plain arithmetic and
typographical errors were fixed directly, without review machinery.

**Reliability.** Seven of the first 18 batches failed on API stalls or dropped
connections. They were re-run at halved scope, which resolved all but one; that one
was re-run again at one page per agent. No batch was reported as complete on the
strength of a partial run. One report (`fc-hubs-c`) was complete on disk but lost
its structured return to a disconnect; its findings were transcribed from its own
report file and are marked as such.

---

## 3. Results

### Coverage

| | |
|---|---|
| Content pages with subject-matter verification | **157 / 157** |
| Quiz questions independently solved | **804 / 804** |
| **Answer-key disagreements, platform-wide** | **0** |

**Not one correct-answer index in the platform is wrong.** This was the single most
important thing to establish, and it held across both passes independently.

### Findings

| Classification | Count |
|---|---|
| Confirmed defect | **82** (3 high, 34 medium, 45 low) |
| Optional improvement — not fixed | 92 |
| Curriculum uncertainty | 2 |
| False positive | 2 |
| Tooling defect | 2 |
| **Total** | **180** |

### Second review of 55 non-obvious corrections

| Verdict | Count |
|---|---|
| Upheld, fix applied as proposed | 19 |
| Upheld, **fix corrected by the reviewer** | 34 |
| Overturned | 1 |
| Cannot fix safely as a single edit | 1 |

The review changed the proposed edit in **62%** of cases. That is the clearest
argument for having run it: over half the first-pass corrections, applied as
written, would have been wrong, incomplete, or would have introduced a new error.

**The overturned finding** — `B-y2h-2-004`, a claim about shrinkage MSE — was
withdrawn because the first verifier had silently substituted "proportion of MSE
that survives" for "proportion gained" and misread a sentence that is correct as
written. No edit was made.

### Fixes

**80 defects fixed**, in file-disjoint scopes, each independently verified after
application by a different agent that re-read the bytes, recomputed the arithmetic
and audited `git diff` hunk by hunk. **All scopes verified clean, no collateral
damage, nothing skipped or failed.**

---

## 4. The three high-severity defects

All three were the kind that teaches a wrong idea rather than a wrong digit.

**1. Sharpe-ratio standard error mixed frequencies** — `B-fc-python-013`,
`fc-python/lesson-04-capstone-fund-factsheet.html`.
Lo's formula `sqrt((1 + S²/2)/n)` was applied to the **annualised** Sharpe ratio
with **n = 36 monthly** observations. Lo requires the estimate and n at the same
frequency; annualising multiplies the standard error by √12. The page understated
it by that factor, and contradicted itself one bullet later where it correctly used
1/√T for the information ratio.

The second reviewer classified this **cannot-fix-safely** and returned no edit, on
sound grounds: the convention was load-bearing across **nine** mutually consistent
passages, and any single-span edit would have left 0.58 in one place and 0.168 in
eight others — replacing a uniform error with a page that visibly contradicts
itself, in a lesson whose explicit subject is reading your own output sceptically.

It was nonetheless **fixed**, as one coordinated nine-site pass, because the
reviewer supplied a fully specified remedy and the numbers were verified
independently before application:

| | Was | Is |
|---|---|---|
| se(annualised Sharpe) | 0.168 | **0.5777** ≈ 1/√3 = 0.5774 |
| Distance from zero | "about one standard error" | **0.31** — about a third |
| 95% interval | −0.15 to +0.51 | **−0.95 to +1.31** |
| Data for se = 0.10 | "about 8.5 years" | **≈ 100 years** |
| Data for se = 0.05 | "nearly 34 years" | **≈ 400 years** |

Every qualitative conclusion on the page survives and is strengthened; only the
magnitudes moved. The quiz `answer` index was not touched — choice 0 remains
correct and in fact becomes the only tenable answer.

**2. Return attribution reversed** — `B-fc-python-012`, same lesson.
The page said beta exposure captured "most of the difference" and alpha was "a
quarter the size of the headline gap". Alpha is **94%** of the gap (2.66pp of
2.82pp); the extra beta explains ~18%. The page's own Solution 5 stated it
correctly.

**3. Stern–Nordhaus discounting reversed** — `B-y3h-4-002`,
`year-3/economics-and-finance-of-climate-change.html`.
The calibration labelled "Nordhaus-flavoured" was given **Stern's** pure rate of
time preference (δ = 0.1%), and the passage then told the reader the famous
disagreement comes from η and g rather than δ — inverting the central point of the
best-known debate in climate economics. With Nordhaus's own DICE-2016R parameters
the discount rate is **4.40%**, not the 3.1% shown, and the Stern/Nordhaus present-
value ratio is 4.30, not 2.30.

---

## 5. Two systemic patterns worth naming

**Lesson counters and end-of-module pointers were wrong in three modules.**
Corporate Finance and Econometrics 1 each have nine lessons but every page read
"Lesson N of 8"; lesson 8 of each told the learner "this is the final lesson of the
module" with no forward link; fc-integration lesson 9 declared itself final though
lesson 10 exists and the hub instructs that it be worked next. **A learner
following the page navigation would silently have skipped a whole lesson in each
case.** All corrected, with forward links added.

**Several quiz distractors carried mistake-pattern tags that did not match their
misconception.** Because `js/quiz.js` prints the pattern's advice verbatim and
`js/engine.js` routes repeat offences into the revision queue, a wrong answer sent
the learner to revise the wrong topic — a Dijkstra tie-breaking distractor tagged
`probability-misinterpretation`; a greedy-versus-dynamic-programming distractor
routed to the mean value theorem and improper integrals; a binomial risk-neutral
probability tagged `wrong-limits` (integration limits). All retagged to ids that
exist in `data/mistake-patterns.js`, with array lengths unchanged.

---

## 6. A deliberate interpretation, stated openly

Three numeric `tolerance` values were **widened or tightened**. The brief said to
preserve quiz behaviour; this was read as protecting the engine, scoring and
persistence mechanics, not as protecting a tolerance that grades the wrong method
correct. In each case the current band admitted the exact trap the question exists
to catch:

| Question | Was | Problem | Is |
|---|---|---|---|
| Bayes base rate (`y1-mathfound` L06) | 0.002 | accepted 0.1071, the answer that drops the P(not default) weight | 0.0005 |
| Effective annual rate (`fc-exponents-logs` L01) | 0.0002 | accepted e^0.06−1 = 0.061837, which its own explanation names as an error | 0.0001 |
| Growing perpetuity (`y1-mathfound` L03) | 0.01 | rejected the correct answer rounded to the nearest pound, though the stem states no rounding | 0.5 |
| Forward rate (`y3-IPM` hub) | 0.01 | accepted 6.00, the linear route its explanation calls out | 0.005 |

Each was verified against the grader's own rule (`Math.abs(val - answer) <= tol`):
the keyed answer and its sensible roundings pass; the named trap now fails. No
`answer` value was altered.

**Multiple-choice options were not reordered**, per instruction. The choice-position
bias recorded as O1 in `docs/open-defects.md` therefore remains open and unchanged.

---

## 7. Final gate results

Every gate run after the last edit.

| # | Gate | Result |
|---|---|---|
| 1 | `tools/build.py` | **OK** |
| 2 | `tools/check.py` | **QC clean** — 186 HTML files, 160 quizzes |
| 3 | `tools/check_rosters.py` | **clean** — 21 multi-lesson modules, 104 lesson pages |
| 4 | `tools/check_duplicates.py` | **no within-module duplicates** |
| 5 | `tools/fix_katex_lt.py` | **0 hazards in 0 files** |
| 6 | `tools/id_snapshot.py diff` | **nothing lost** — 157 / 153 / 160 / 79 / 53 / 466 unchanged |
| 7 | `tools/run_code_examples.py` | **333 executed, 333 passed, 0 failed** |
| 8 | Quiz & answer-key validation | **804 questions, 0 structural problems** — every `answer` in range, every `patterns` array the right length with `null` at the key, every numeric question carrying a tolerance |
| 9 | Mistake-pattern resolution | **every id resolves** in `data/mistake-patterns.js` |
| 10 | Browser: `tests.html` | **19 / 19 passed** |
| 11 | Browser: `EFDS.validateData()` | **0 issues** |
| 12 | Browser console | **0 errors** |
| 13 | Runtime KaTeX parse gate | **24,156 regions, 0 parse errors** |
| 14 | **Whole-corpus render check** | **153 / 153 pages loaded in a real browser — 61,953 KaTeX nodes, 0 `.katex-error`, 0 literal delimiters** |
| 15 | Integrity mapping | **61 changed files, all 61 map to a logged defect ID** (80 distinct ids) |
| 16 | Working tree after final commit | **clean** |

`data/generated.js` and `data/assessments.js` are unchanged from the Stage B
baseline, because every Stage B fix landed in a content page rather than a
`data/parts/` source. The build was still re-run to confirm idempotence.

---

## 8. What is still open

Stage B fixed every confirmed defect it found except one, which it overturned. It
did **not** close the six items already recorded in `docs/open-defects.md`, none of
which is a wrong answer or a broken derivation:

- **O1 — choice-position bias.** 819 of 1,161 multiple-choice items key index 0 and
  nothing shuffles choices at render time. Out of scope by instruction ("do not
  reorder multiple-choice options as part of this stage"), and unfixable minimally
  in any case because 46 explanations reference choice positions.
- **O2 — module tests scored by question count, not by their published unequal
  marks.** 7.86% of answer patterns cross a grade band on the test measured.
- **O3 — the nine exam `markScheme` fields are unreachable** by any render path.
- **O5 — two checks advertised in `tools/check.py`'s docstring are unimplemented.**
- **O6 — the code-example gate is narrower than "333/333" implies**: 91 blocks
  skipped (44 of which still show the learner an unchecked expected output), and 76
  expected lines dropped by an over-broad timing filter.

**O4 is now closed** — it was precisely the gap Stage B existed to fill.

92 findings were classified **optional improvement** and deliberately left alone:
content that is correct but could be sharper. Fixing them would have been style
editing, which the brief excluded.

---

## 9. Deployment status

- **Zero Git remotes.** `git remote -v` is empty; `git config --get-regexp '^remote\.'`
  returns nothing; no `.git/refs/remotes` directory exists. No push has occurred or
  could have.
- Nothing was published, uploaded or deployed. The project exists only at
  `/Users/arvindthandi/efds-study-platform` on this machine.
- The only servers used were local `python3 -m http.server` instances for browser
  QC. As recorded in the A7 report, they bind to all interfaces rather than
  loopback only, so while running they are reachable on the local network. That is
  not a deployment; they can be stopped at any time and nothing depends on them.

---

## 10. Verdict

**The platform is ready to learn from.**

Every page has had its mathematics, statistics, economics and finance checked from
first principles by someone who did not write it. Every one of the 804 answer keys
has been independently re-derived and all 804 are correct. The defects that would
have taught you something wrong — the Sharpe standard error, the reversed return
attribution, the inverted Stern–Nordhaus attribution, the mis-tagged revision
routing, the navigation that skipped lessons — are fixed and verified.

**Limitations that genuinely affect learning accuracy, in order of how much they
matter:**

1. **Multiple-choice answers cluster at the first option** (70.5% platform-wide).
   Your quiz *scores* will be inflated relative to your real understanding, and
   because scores feed the recommendation engine, its suggestions will be
   correspondingly optimistic. Practical workaround: cover the options, answer from
   the stem, then look. This is the one open item likely to affect you day to day.
2. **Cumulative module tests score by question count**, not by the unequal marks
   they publish, so a band near a boundary can be off by up to 3 percentage points.
   Treat the band as indicative.
3. **92 optional improvements were left in place.** These are correct but
   improvable passages — imprecise phrasings, conclusions that could be sharper.
   None is wrong.
4. **Coverage is of correctness, not completeness.** Verification confirms the
   material is right; it does not certify that the syllabus matches Imperial's
   2026–27 electives, which are not public. The honest gaps in curriculum coverage
   remain recorded in `docs/EFDS_2024_COHORT_CROSSWALK.md`.

Nothing in that list is a reason to delay starting.

**Stage B is complete. No Stage C is proposed, and no further audit, redesign or
expansion phase is recommended or needed.**

Final checkpoint: **`f6c9226`** (local; zero remotes).
