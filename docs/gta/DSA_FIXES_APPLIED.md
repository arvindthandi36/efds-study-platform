# DSA (BUSI40008) — Ground-Truth Alignment: Fixes Applied

**Date:** 19 December 2026. **Role:** fixer, implementing the numbered fix list of `docs/gta/DSA_ALIGNMENT.md` (all 10 fixes, including the three second-review-flagged ones; everything below is pending independent verification).
**Course bundle policy respected:** no file under `/Users/arvindthandi/Downloads/Data Struct and Algorith/` was opened, read or executed by this fixer. All new teaching and all new questions are fresh, written in the platform's voice; the bundle's content enters only via the alignment report's findings. All numeric verification ran in the GTA scratch dir (`…/scratchpad/gta/dsa-fix/verify1–8.py`), plain `python3`, no course files touched.
**Not touched, per instructions:** `data/generated.js`, `data/assessments.js`, `tools/build.py` (orchestrator rebuilds). No existing id, slug, URL, answer key or array entry was altered or removed; all changes are additions or relabels.

## Files changed

| File | Nature of change |
|---|---|
| `content/year-1/data-structures-and-algorithms.html` | Fixes 1, 2, 3, 4, 6, 8, 10 + roster/label updates (meta description; "six mini-lessons"; learning-order items; connect-box mapping paragraph; new ML1 bisection box; new ML3 BFS + heap subsections and Dijkstra-dialect practice; ML4 enrichment flag; new ML5 greedy section; key-definitions + cost-table rows; two common-mistakes bullets; assessment-scope box with health warning) |
| `content/year-1/data-structures-and-algorithms/lesson-02-python-files-exceptions-classes-stdlib.html` | Fix 7 (OOP exam-scope banner at the top of Part 2) |
| `data/coverage.js` | Fix 2 (graphs-and-networks entry upgraded, note cites the alignment report) |
| `data/parts/module-y1-data-structures-and-algorithms.js` | Fix 9 (5 flashcards + 3 answer-generation questions appended) |
| `data/parts/assessments-ps-year1-b.js` | Fix 7 (one-line coursework-rail label on PS Q6(b) pandas item; question text otherwise unchanged) |
| `data/parts/assessments-ps-year1-c.js` | **NEW** — Fix 5 (exam-shaped 2-hour/100-point mock problem set, id `ps-y1-data-structures-and-algorithms-exam`) |

## Fix-by-fix record

### Fix 1 — Greedy mini-lesson (ML5) on the hub ✅
New section "Mini-lesson 5 — Greedy algorithms: when the locally best choice is provably right": exchange-argument framing; earliest-finish interval scheduling with the stays-ahead sketch; fractional vs 0/1 knapsack on a fresh 4-item/40 kg instance; coin-change counterexamples ({1,3,4}→6 pays 3 vs 2; {3,4}→6 greedy gets stuck; fresh extra {1,20,25}→40 pays 16 vs 2); worked code example contrasting earliest-finish (4 meetings, equal to brute-force max over 2⁷ subsets) with earliest-start (2 meetings) on the same fresh 7-meeting data; two practice items (petrol-stops design question with stays-ahead argument; coin computation) with full solutions.
*Second-review flag resolved:* **no 14th slug invented** — the section is hub-only; its provenance line states this and points at the report; the connect box and the coverage note carry the audit trail. No new topic checkbox (would fail `check.py` against curriculum topics).
**Verification:** interval instance greedy=4=brute-force max; earliest-start=2; fractional 199.0 vs 0/1 optimum 170 (A+B, 35 kg) vs density-greedy 165; coins {1,3,4}/6 → [4,1,1] vs [3,3]; {3,4}/6 → greedy [4] remainder 2 (stuck) vs [3,3]; {1,20,25}/40 → 16 coins vs [20,20]; petrol greedy stops {350, 700} = brute-force minimum 2 (verify1.py, verify8.py). Code block output is the actual executed output.

### Fix 2 — BFS subsection in hub ML3 + coverage.js ✅
New h3 "Graph search without weights — breadth-first search": layers, queue mechanics, first-sighting-is-shortest, O(V+E) with the `pop(0)`→O(V²) trap and `deque` repair, adjacency list vs matrix trade-off, one-line DFS contrast, BFS-vs-Dijkstra decision rule; worked example on a fresh 7-vertex graph (executed output embedded); trace-from-E practice with solution.
`data/coverage.js` `y1-data-structures-and-algorithms/graphs-and-networks`: `partially_taught` → `substantively_taught`, new `hubEvidence`, note cites `docs/gta/DSA_ALIGNMENT.md` fix 2 and preserves the August 2026 audit rating for the trail (*second-review flag resolved*).
**Verification:** BFS from A: order A,B,C,D,E,F,G; distances A0 B1 C1 D2 E2 F2 G3. From E: order E,B,F,A,D,C,G; layers {0:E},{1:B,F},{2:A,C,D,G} (verify2.py, verify5.py, verify7.py — embedded output is the executed output).

### Fix 3 — Bisection-on-reals box under hub ML1 ✅
New h3 "Bisection on a continuous interval — the same halving, without a list": bracket invariant, tolerance-not-float-equality, monotonicity ⇒ convergence, iteration formula ⌈log₂(w/tol)⌉; worked annuity example (find r with price(r)=£8,500 for 10×£1,000; r=0.030695 in exactly 18 iterations, matching ⌈log₂(0.19/10⁻⁶)⌉=18); debug practice item in the exam genre with **fresh bugs** (operator-precedence midpoint `lo + hi / 2`; updates inverted for a *decreasing* function; returns the price instead of the rate — a deliberately different defect set from the 2024 paper's as reported).
**Verification:** verify3.py + verify6.py — bracket values 9,471.30/4,192.47; true root 0.03069562; corrected loop 18 iterations; buggy version traced (passes at mid 0.11 then 0.21, exits with lo>hi, returns 4054.08…). Embedded expected-output is the executed output.

### Fix 4 — Binary-heap mechanics box + Dijkstra exam-dialect practice in ML3 ✅
New h3 "The engine underneath — a binary heap in an array": array layout (children 2i+1/2i+2, parent ⌊(i−1)/2⌋), heap property, sift-up/sift-down walked by hand, height ⌊log₂ n⌋ ⇒ O(log n) push/pop (~20 swaps at 10⁶), tie-in to Dijkstra's "pop the node with the lowest score" and O((V+E)log V); worked example (push 7,3,9,1, pop twice — hand sift matches `heapq` state for state); "not sorted ≠ not a heap" point.
New h4 practice in the 2024-Q5 dialect (iterations, scores, edges considered, alphabetical tie-break) on a **fresh** 6-vertex/8-edge graph from A, with a tie (D/E at 6) firing at iteration 4.
**Verification:** verify2.py (heap states; ⌊log₂10⁶⌋=19) and the instrumented per-iteration Dijkstra trace (settle order A,B,C,D,E,F; final A0 B2 C3 D6 E6 F7; iteration-2 edges B–C/B–D; after-iteration-3 scores A0,B2,C3,D6,E6). verify7.py captured exact printed output.

### Fix 5 — Exam-shaped problem set (NEW `data/parts/assessments-ps-year1-c.js`) ✅
`EFDS.assessments.problemSets` push, id `ps-y1-data-structures-and-algorithms-exam`, 9 questions / 100 points / 120 minutes, mirroring the real paper's **shape** only (easy write-code openers 20 · complexity 30 · trace 10 · debug 10 · three designs 30), all questions fresh. Q7–Q9 marked "no Python required — argue the big-O" per the report. Full mark scheme and model solutions; 10 commonErrors.
**Per-question verified answers (all recomputed — verify3/4.py and the Node load harness):**
- Q1(a) `is_round_lot`: `qty > 0 and qty % 100 == 0`; (b) `clip_losses`: `[max(x, floor) for x in pnl]` — all 6 doctests pass.
- Q2 commission: £400→£8; £2,500→£20; £9,000→£50; cap binds at £6,250; continuous at £1,000 (0.8%×1000=8).
- Q3(a) True (O weakens upward) / False (bounds bind beyond n₀) / True ((2n)²/n²=4). (b) snippet 1 Θ(n³) (450 ops at n=10 = n²(n−1)/2); snippet 2 Θ(n log n) (30/600/9,000 ops at n=10/100/1000 = n·⌊log₂n⌋); snippet 3 Θ(n²) (chars copied 50,500/201,000/802,000 at n=100/200/400 = 10·n(n+1)/2).
- Q4(a) yes/no/no/yes/yes/no, ratios to n log₂ n checked numerically at n=2⁴⁰ (5; log₂n; n/100log; →0; exactly 3; 2.6×10⁴). (b) mat-vec O(n²) (900 at n=30); covariance O(nk²) (800 at n=50,k=4).
- Q5 Dijkstra from D (fresh graph): it-2 edges B–A/B–C (A 5→4, C 8); after it-3 scores D0,B2,A4,E4,C7; order D,B,A,E,C,F with the A/E tie at iteration 3; F final 9 via D→B→A→C→F (2+2+3+2). Instrumented-run verified.
- Q6 FV bisection debug (fresh bugs: float-equality loop, mid computed once outside the loop, inverted halves for an increasing function): fv(0.01)=80,484.48, fv(0.15)=237,902.05; buggy loop demonstrated non-terminating (mid stuck at 0.08 after 1,000 passes); inverted-halves-only variant converges to the wrong end (0.15); corrected rate 0.064012 → 6.40%, fv(0.064012)=120,000.00; 18 iterations = ⌈log₂(0.14/10⁻⁶)⌉.
- Q7 k-way/pairwise merge O(N log k): measured 11,982 comparisons on k=8, m=500 (bound N log₂k=12,000, output verified sorted); one-at-a-time 17,452 (Θ(Nk)); naive O(N log N) discussed.
- Q8 two-pointer pairs ≤ T: [4,9,1,6,3], T=10 → 7 pairs, two-pointer = brute force, and agreement on 300 random instances.
- Q9 SPT: ascending [10,20,30,40,50] total completion 350 = brute-force minimum over all 120 permutations; descending 550; adjacent-exchange argument (reduction p−q>0).
Marks sum checked mechanically: 10+10+15+15+10+10+10+10+10 = 100.

### Fix 6 — Real-exam scope lines on the hub ✅
New box under "How this module is assessed": closed-book pen-and-paper; NumPy/pandas excluded unless instructed; optional OOP deck not examinable; slides + session notebooks + assignments in scope; 2024 shape and ~13 min/question pacing; explicit instruction to sit B10 (mock) and B12 (2024 paper) timed, 2 hours, closed book, before January; B00's archived-2024/25 caveat kept (no inference about the next paper); pointer to the new exam-shaped set.

### Fix 7 — OOP + pandas scope flags ✅
Lesson-02 Part 2 banner: "kept for the coursework rail and later modules; the corresponding OOP deck was labelled NOT EXAMINABLE in the delivered course…". `assessments-ps-year1-b.js` Q6(b): "(Coursework rail — excluded from the written exam…)" prefix added to the pandas item; question, answers and array length unchanged.

### Fix 8 — ML4 linked-list enrichment flag ✅
One muted paragraph after ML4's provenance: enrichment, no evidence taught/examined in the delivered course, deprioritise before January in favour of ML5 + bisection + heap material. Nothing removed.

### Fix 9 — Registry additions ✅
`module-y1-data-structures-and-algorithms.js`: 5 flashcards appended (exchange argument; fractional-vs-0/1 knapsack with the verified 165-vs-170 instance; BFS-vs-Dijkstra choice; heap layout and push/pop costs; bisection tolerance + ⌈log₂(w/tol)⌉ with the verified width-1→20-iterations example). 3 questions appended in **answer-generation format** (no `choices`; `q`/`answer`-string/`explain`, matching the renderer's no-choices path in `js/flashcards.js`): the asymptotically-better-⇒-always-faster discriminator (the 2024-Q3(a) *genre*, fresh wording); heap-pop cost at 10⁶ entries (⌊log₂10⁶⌋=19, verified); the {1,3,4}/6 greedy coin failure. **No MCQs introduced.** Existing 5 MCQ questions and 8 flashcards untouched.

### Fix 10 — Supplied-solutions health warning ✅
Placed in the hub assessment box (with fix 6), phrased per the report's specification, respectfully and citing the report: "…B11's Q1/Q2 model answers contain verified defects — attempt first, trust B13/B16 more than B11, and treat any solution's log base as declared-or-suspect", with the framing sentence that the bundle's own study guide already cautions the solutions were not independently checked ("this is that caution made specific, not a criticism of the source"), and the citation `docs/gta/DSA_ALIGNMENT.md` §4.2. (*Second-review flag resolved.*)

## Validation run

- `python3 tools/check.py`: **no problems from any file this fixer touched.** 221 HTML files, 195 quizzes parsed (no quiz JSON blocks were edited or added by this batch; all new hub practice uses the `<ol>` + `<details class="solution">` pattern). Remaining output: 2 problems in `content/year-1/introduction-to-data-science/lesson-05-…` (broken ref to a not-yet-existing `lesson-06-strings-and-regex.html`) — that file is a *different* module's in-flight work by another fixer (it shows modified in git status alongside other IDS lessons) and is outside this batch's scope; 1 pre-existing advisory ('trivially') in a Year-2 econometrics lesson, also untouched.
- JS parse: vendored Node (`~/eveleen-gcse/tools/node/bin/node --check`) passes on `assessments-ps-year1-c.js`, `module-y1-data-structures-and-algorithms.js` (+ `.lessons.js`), `assessments-ps-year1-b.js`, `coverage.js`. Execution harness (browser-style `window`): module data loads with 3 lessons / 13 flashcards / 8 questions (3 new ones choice-free with string answers); problem sets load with the new set present, marks 100, estMinutes 120, correct moduleId/subject.
- Every changed region re-read after editing.
- Reminder for the orchestrator: `tools/build.py` must be re-run to fold the new/changed parts into `data/generated.js` / `data/assessments.js`; `check.py`'s lesson-id gate reads `generated.js`, so nothing new needed registering there (no new lesson pages or lesson ids were created).
