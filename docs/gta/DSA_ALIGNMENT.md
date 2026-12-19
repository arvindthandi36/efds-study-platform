# DSA (BUSI40008) — Ground-Truth Alignment Report

**Date:** 19 December 2026. **Analyst role only — no platform files were changed.**
**Course bundle:** `/Users/arvindthandi/Downloads/Data Struct and Algorith/01_Project_Upload/` (18 files, archived module BUSI40008_2425, Spring 2025 delivery; exam sat January).
**Platform:** `/Users/arvindthandi/efds-study-platform` — hub `content/year-1/data-structures-and-algorithms.html`, lessons 01–02, registry `data/parts/module-y1-data-structures-and-algorithms*.js`, coverage `data/coverage.js`, problem set in `data/parts/assessments-ps-year1-b.js`.

**Reading limitation (stated once):** the 12 lecture/tutorial/mock PDFs (B01–B10, B14, B15) are not readable on this machine and were skipped. Lecture-level findings below come from the readable sources: B00 (study guide with per-lecture titles and page map), B11/B12/B13 (exam .docx, text extracted via stdlib zipfile), B16 (supplementary solutions text), B99, and the `03_File_Lists` / `04_Supplementary_Coding_Practice` text files. Where only a PDF could confirm something (e.g. exactly which sorts Lecture 5 covers, the exam FAQ's precise wording), that is marked *inferred*. Equation-heavy exam text (OMML) flattens in extraction — e.g. `2n2+4` for 2n²+4 — so individual sub-items of the 2024 Q4(a) function list are not quoted as ground truth here.

---

## 1. Real course map

### 1.1 Lecture blocks (B00's own wording, "ACTUAL LECTURE ORDER IN THE SUPPLIED SLIDES")

| Block | Weeks | Content per B00 |
|---|---|---|
| B02: "Python, Functions and Sequences" | 1–3 | L1 Python basics + computational problem solving; L2 functions, abstraction, **first algorithms** (numerical: B16 week 2 = Euclid gcd, **bisection sqrt**, **Horner's rule** — Horner confirmed course material by the 2024 Q7 solution's reference to "the Horner rule we saw in HW1"); L3 sequential data, lists, strings, loops |
| B03: "Complexity, Search, Sorting and Dictionaries" | 4–6 | L4 computational complexity + search; L5 sorting; L6 dictionaries, sets, modules and libraries |
| B04: "Graphs, Shortest Paths and Greedy Algorithms" | 7–9 | L7 graphs and graph search **including breadth-first search**; L8 **Dijkstra** and efficient implementations (heap-based — confirmed by 2024 Q5); L9 **greedy algorithms and knapsack** |

This matches the three-block phrasing the task asked to confirm: Python/functions/sequences → complexity/search/sorting/dictionaries → graphs/shortest paths/greedy. Note the handbook's seven published bullets never name greedy/knapsack, BFS, heaps or bisection — all four are really taught (block titles + B16 week mapping + exam questions). The platform was built against the bullets, which is exactly where the gaps fall (§2).

### 1.2 Examinable vs not
- **Lecture 10** = exam preparation, "explicitly no new material/session exercises" (B00). A separate revision lecture recaps the course. B09 contains the exam FAQ + Lecture 10 + revision lecture (PDF, unreadable here).
- **B14 OOP deck: labelled NOT EXAMINABLE in Canvas** (B00, twice). The indicative syllabus once placed OOP in session 7; the delivered sequence dropped it to optional.
- **Exam FAQ scope (as summarised in B00, "HISTORICAL EXAM SCOPE")**: closed-book **pen-and-paper** exam on core Python and algorithms; **NumPy/pandas excluded unless a question instructs otherwise**; optional/out-of-scope material excluded; scope includes lecture slides, **session notebooks and the assignments** (the notebooks/assignments themselves are missing from the bundle — B99 gap DSA-G01; B15/B16 are the owner-commissioned replacement).
- B00 cautions: do not infer a future paper's length/question count from the mock or 2024 paper; these are archived 2024/25 instructions.

### 1.3 Real exam shape — 2024 paper (B12/B13)
May 2024, closed book, **2 hours, 9 questions, 100 points** (header says "BUSI400008" — source typo for BUSI40008).

| Q | Title (as printed) | Pts | Format |
|---|---|---|---|
| 1 | Writing Out Python Code | 10 | Write two tiny functions by hand from docstring + doctest (length check; filter words by length) |
| 2 | Writing out More Python Code | 10 | One small conditional-arithmetic function (`dog_years`) |
| 3 | Computational Complexity | 15 | MCQ-with-justification on what asymptotic dominance implies; big-O of two code snippets (one O(n^(n+1)), one O(n log n)) |
| 4 | More Computational Complexity | 15 | Classify a list of functions as O(n²) or not, each with one-line justification; big-O of matrix multiplication (O(n³)) and Kronecker product (O(n⁴)) |
| 5 | Dijkstra's Algorithm | 10 | **Trace** heap-based Dijkstra on a pictured graph from node C, alphabetical tie-breaking: which edges in iteration 3, which nodes have scores, exploration order |
| 6 | Bisection Search | 10 | **Debug** a friend's `cubic_root` bisection function stuck in an infinite loop: find all mistakes, explain convergence (float-equality test, swapped bracket updates, `//` vs `/`, spurious rounding) |
| 7 | Algorithm Design | 10 | Design an efficient algorithm to multiply n polynomials; worst-case big-O analysis (solution invokes Horner + recursive pairwise merging) |
| 8 | Triple Sum | 10 | Propose an O(n²) algorithm for a+b+c=0 across three arrays — "high level rather than writing Python code" (solution: sort + **two-pointer**) |
| 9 | Creating the Largest Number | 10 | Propose the most efficient algorithm (merge digits of two arrays into max k-digit number, order preserved); solution sketches greedy/**dynamic-programming**; naive enumeration = partial credit |

**Mark distribution by skill:** write Python by hand 20 · complexity analysis 30 · algorithm trace 10 · debug given code 10 · open-ended "propose an algorithm + big-O" 30. No proofs beyond brief justifications and an informal correctness/convergence argument.

### 1.4 Mock exam (B11; questions restated inside the solutions file)
Closed book, **7 questions, 100 points**: Q1–2 write-code 20 · Q3–4 complexity 30 (incl. the verified "largest n in one hour at 10¹⁰ ops/s" table, §4.1) · Q5 propose algorithms (unique-count, mode) 10 · Q6 two 1–2-paragraph conceptual answers (what complexity is and why not wall-clock; Dijkstra on the Wikipedia link graph) 20 · Q7 max-points-on-a-line design, target O(n² log n) 20. Same genre mix, with the design/discussion share even higher (50/100).

---

## 2. Alignment table — platform vs the real course

Platform columns verified by reading the hub, both lessons, the registry, `coverage.js` and the PS block; "real course" from §1 sources.

| Real course topic (week) | Platform home | Verdict |
|---|---|---|
| Python basics, conditionals, loops (W1) | fc-python (cross-module) + hub checklist disclosure | **Aligned** (location differs from Imperial's packaging; hub already discloses) |
| Functions + numerical algorithms: Euclid, bisection sqrt, Horner (W2) | Nothing — binary search on lists only | **Taught-but-missing**: continuous-domain bisection with tolerance (10 exam pts in 2024 Q6) and Horner (referenced by 2024 Q7 solution) absent; no float-equality pitfall teaching |
| Lists, strings, loops (W3) | fc-python + ML4 partially | **Aligned** |
| Complexity + search (W4) | lesson-01 (deep) + hub ML1 | **Aligned, deeper than course** (limit test, amortised analysis, log-log fitting are enrichment); exam-style snippet analysis well covered |
| Sorting (W5) | hub ML2 (insertion, merge, Timsort) + PS Q3 (selection) | **Aligned** (course solutions mention quicksort/mergesort/bucket sort in passing; exact L5 roster unverifiable without the PDF) |
| Dictionaries, sets, modules, libraries (W6) | lesson-01 costs + lesson-02 Part 3 + fc-python | **Aligned** — note the real course teaches dictionaries *as tools* (mock Q2 builds a dict of lists); the platform matches this level. **No tree teaching exists on the platform** (the repair added linked lists/stacks/queues, not trees — "tree" appears only as recursion-tree/binomial-tree asides), and no evidence the real course teaches trees either, so **no tree gap in either direction**. Hash tables appear on the platform only as "a set/dict is a hash table, O(1) average" — same level as the course; no internals needed |
| Graphs + graph search incl. BFS (W7) | hub ML3 = Dijkstra only | **Taught-but-missing**: **zero BFS/DFS content** — "BFS"/"breadth" appear nowhere under content/year-1/data-structures*; `coverage.js` itself rates `graphs-and-networks` **partially_taught** with exactly this note. Mock Q6(b) applies shortest-path thinking to an unweighted link graph |
| Dijkstra + efficient implementations (W8) | hub ML3: relaxation, 5-vertex hand trace, heapq code, non-negativity; PS Q6(a) hand trace | **Mostly aligned**; missing the **heap itself as a structure** (array layout, sift-up/sift-down, why pop is O(log n)) — the 2024 Q5 pseudocode is phrased in heap-score bookkeeping ("pop the node with the lowest score"), and B16 W8 drills `heap_push`/`heap_pop` by hand |
| Greedy algorithms + knapsack (W9) | Nothing — "greedy" occurs only as "greedy edge choice fails for shortest paths" | **Taught-but-missing (largest content gap)**: no interval scheduling, no fractional-vs-0/1 knapsack, no coin-change counterexample, no exchange argument. An entire examinable lecture week with zero platform coverage; 2024 Q9 is greedy/DP-flavoured design |
| OOP (B14, **not examinable**) | lesson-02 Part 2, typed "core", coverage `substantively_taught` | **Platform-only for the exam**: legitimate vs the handbook bullet (coursework rail), but nothing tells the student it is not examined. Needs a scope flag, not removal |
| numpy/pandas/matplotlib (bullet 7) | fc-python lessons + lesson-01 join analysis + **PS Q6(b) pandas item** | **Platform-only for the exam**: FAQ excludes NumPy/pandas from the paper unless instructed. Keep for coursework; flag as out of exam scope |
| Linked lists, stacks, queues (hub ML4, Node mechanics) | hub ML4 | **Platform-only (enrichment)**: no evidence of linked-list/Node teaching in the delivered course (queues appear only as BFS machinery — B16 drill 5 is about `pop(0)` cost). Keep; deprioritise for January |
| Computational thinking (ML0), debugging (lesson-01 task, lesson-02 Part 4, PS Q4) | hub + lessons | **Aligned** — debugging practice exists and the 2024 paper examines it (Q6), though the exam's debug target is numerical bisection, not dict/string bugs |

---

## 3. January-exam divergences that matter

Ordered by expected mark impact on a 100-point paper shaped like 2024's.

1. **Algorithm-design questions (30 pts in 2024, 50 in the mock) have no platform practice genre.** Every platform practice item is trace-this / implement-this / state-the-output. The real paper's last three questions are "propose an algorithm at a high level, argue its big-O, most efficient = full credit" — two-pointer after sorting, divide-and-conquer merging, greedy-with-DP. The student needs rehearsal at *writing prose algorithm sketches with a runtime argument*, which is a different muscle from writing code.
2. **Greedy week absent (direct exposure: 2024 Q9, 10 pts; plus any greedy question a new paper draws from L9).** The only platform mentions of greedy actively teach that greedy *fails* (shortest-path context) — strictly true but exactly backwards as preparation for a week whose point is when greedy *works* and how to argue it.
3. **Bisection-on-reals debugging (2024 Q6, 10 pts).** The platform teaches binary search on sorted lists thoroughly, but never the continuous version: tolerance loops, bracket updates, why testing float equality hangs, why monotonicity makes halving converge. The 2024 question is precisely this, as a debugging task.
4. **BFS/graph search (W7 examinable).** Platform `coverage.js` already concedes `partially_taught`. One mini-section (BFS queue, distance-by-layers, O(V+E), `pop(0)` trap) closes it.
5. **Exam-conditions calibration.** The real paper is closed-book, pen-and-paper, ~13 min/question average, and its first 20 points are *very* easy function-writing (a `len(word)==k` one-liner earns 5 points). Platform practice is finance-flavoured and uniformly harder — good training, wrong pacing model. The student should sit B10 (mock) and B12 (2024) under 2-hour conditions; the platform currently nowhere says "do the real past papers, timed." Conversely the hub's "How this module is assessed" correctly says the exam is written and trace-on-paper matters — that framing is right, it just lacks the scope exclusions (no NumPy/pandas, no OOP) and the design-question genre.
6. **Dijkstra bookkeeping dialect.** Platform traces use a tentative-distance table (correct), but 2024 Q5 asks in heap-vocabulary: "which edges go through in iteration 3", "for which nodes has any Dijkstra score been calculated", explicit alphabetical tie-breaking. One practice item in that dialect prevents a translation stumble under time pressure.

---

## 4. Exam-calibration findings

### 4.1 Verified numeric/algorithmic claims (all re-derived with `python3 -I` in the GTA scratch dir; no course file executed)
- Mock Q4(b) budget table (10¹⁰ ops/s × 3600 s = 3.6×10¹³ ops): n² → **6.0×10⁶** ✓; n³ → **3.302×10⁴** ✓ (solution's "3.301" is a rounding slip); 100n² → **6.0×10⁵** ✓; 2ⁿ → **45.03** ✓; 2^(2^n) → **5.493** ✓; n log n → the supplied **1.29×10¹²** is correct **only with natural log** (with log₂ it is ≈9.06×10¹¹) — worth teaching as "state your log base".
- 2024 Q2: dog_years(15) = 21 + 13×4 = **73** ✓ (supplied branch for ≤2 years returns an unrounded float, e.g. 10.5 — docstring says rounded; minor source blemish).
- 2024 Q3(b) O(n^(n+1)) and Q3(c) O(n log n) ✓ — Q3(c) confirmed empirically: operation counts for n = 8, 64, 512 are exactly n·log₂n (24, 384, 4608).
- 2024 Q4(b): standard matrix multiply O(n³), Kronecker O(n⁴) ✓ by counting (n² inner products × O(n); n⁴ scalar products × O(1)).
- 2024 Q6: the solution's corrected bisection converges — re-typed and run: cubic_root(8) → 2.0, cubic_root(27) → 3.0001 within tol 0.01 ✓. Its listed mistakes (float-equality loop test, both bracket updates wrong-way, `//` instead of `/`, rounding breaking the tolerance) are internally consistent.
- B16 spot-checks: quick-check assertions for `horner([2,-3,4],5)==39`, `iteration_counts(4)=={'triangle':10,'halving':3}`, fractional knapsack 240 on the classic (60,10)/(100,20)/(120,30) cap-50 instance, and greedy coin counterexample 6 with {1,3,4} → [4,1,1] vs optimal [3,3] — all verified by re-execution. B16 is trustworthy as a practice source.

### 4.2 Supplied mock solutions contain real defects (B00 warns solutions were "not independently checked"; confirmed by execution)
- **Mock Q1(a)/(b):** solution bodies compute with `a, b, c(, d)` while the parameters are `first, second, third(, fourth)` → **NameError** as written. The intended formulas ((a+b+c)/3.0; sum minus min over 3.0) are right.
- **Mock Q2 (`collect_by_artist`):** supplied solution assigns `theSongs[song[0]] = song[1]`, overwriting — returns the *last* song per artist as a string, while its own doctest expects **lists** of songs ( `['The Man', 'Anti-Hero']` ). Correct pattern is append-to-list (e.g. `setdefault(artist, []).append(song)`). **If the student revises from B11 uncritically they will learn a wrong idiom for a 10-point question type.**
- These are useful teaching material: "grade the examiner" is exactly the 2024 Q6 skill.

### 4.3 2024 worked structure for revision planning
Easy floor (Q1–Q2, 20 pts: basic function writing) + bread-and-butter middle (Q3–Q5, 40 pts: complexity + one trace) + skill ceiling (Q6–Q9, 40 pts: debug + three designs). A student solid on the platform's current content should bank ~60 pts (Q1–Q6 minus slips) but is unprepared for ~30 design pts and the bisection question — which is precisely the fix list's targeting.

---

## 5. Fix list (numbered, smallest-sufficient; analyst proposes, owner executes; `tools/build.py` must be re-run by the owner after any `data/parts` change — not run here)

1. **Add a greedy-algorithms mini-lesson (ML5) to the hub** — `content/year-1/data-structures-and-algorithms.html`: earliest-finish interval scheduling with the exchange-argument sketch, fractional vs 0/1 knapsack, coin-change counterexample (6 with {1,3,4}; stuck case {3,4}), one design-style practice item with solution. Mirrors delivered L9. *(Second-review flag: greedy has no official-topic slug — decide whether it lives under the existing `shortest-path-problems`/`computational-thinking` coverage keys or gets a hub-only note; do not invent a 14th slug without updating the audit trail.)*
2. **Add a BFS subsection to hub ML3** (same file): queue-based BFS, distances-in-edges, O(V+E), why `pop(0)` degrades it, one trace practice. Then update the `graphs-and-networks` entry in `data/coverage.js` from `partially_taught` once content lands. *(Second-review flag: coverage.js edits feed the audit chain — the note field should cite this report.)*
3. **Add a bisection-on-reals box to hub ML1 or lesson-01** — tolerance loops, bracket invariants, never test float equality, monotonicity ⇒ convergence; practice item styled as "find all the bugs in this cubic-root bisection" (2024 Q6 genre, fresh bugs).
4. **Add a binary-heap mechanics box to hub ML3** — array layout, sift-up/sift-down, O(log n) push/pop, tied to Dijkstra's "pop the lowest score"; plus one Dijkstra trace practice item phrased in the 2024 Q5 dialect (iteration-by-iteration edges considered, scores known, alphabetical tie-break).
5. **Add a second, exam-shaped problem set** — new part file `data/parts/assessments-ps-year1-c.js` (auto-collected by the build) or appended push in `assessments-ps-year1-b.js`: 2-hour / 100-point mock mirroring the 2024 shape, including **three high-level design questions** (two-pointer after sorting; a divide-and-conquer combination; a greedy-with-justification) marked "no Python required, argue the big-O", and two deliberately-easy write-code openers for pacing.
6. **Add real-exam scope lines to the hub's "How this module is assessed"** (`content/year-1/data-structures-and-algorithms.html`): closed-book pen-and-paper; NumPy/pandas excluded unless a question says otherwise; the optional OOP deck is not examinable; session notebooks/assignments are in scope; and an explicit instruction to sit the owner's B10 mock and B12 2024 paper timed before January. Keep B00's caveat that these are archived 2024/25 instructions, not a promise about the next paper.
7. **Flag OOP as exam-out-of-scope in lesson-02 Part 2** (`content/year-1/data-structures-and-algorithms/lesson-02-python-files-exceptions-classes-stdlib.html`): one banner line "kept for the coursework rail and later modules; labelled NOT EXAMINABLE in the delivered course". Same one-liner for the pandas item PS Q6(b) in `assessments-ps-year1-b.js` ("coursework rail — excluded from the written exam").
8. **Mark hub ML4 linked-list/Node material as enrichment** (one line in the hub): useful mental model, no evidence it is taught or examined in the delivered course — deprioritise before January.
9. **Registry additions** — `data/parts/module-y1-data-structures-and-algorithms.js`: flashcards for greedy exchange argument, fractional-vs-0/1 knapsack, BFS vs Dijkstra choice, heap push/pop costs, bisection tolerance; 2–3 quiz questions in the exam's MCQ-with-justification style (e.g. the "asymptotically better ⇒ better except possibly small inputs" discriminator from 2024 Q3(a)).
10. **Add a "supplied solutions health warning" note wherever the platform points at the course bundle** (fits naturally in the hub assessment section edit of fix 6): B11's Q1/Q2 model answers contain verified defects (§4.2) — attempt first, trust B13/B16 more than B11, and treat any solution's log base as declared-or-suspect. *(Second-review flag: wording should stay respectful of the source and cite this report rather than editorialise.)*

Smallest-sufficient ordering for January: fixes 5 and 6 first (format calibration costs nothing and moves the most marks), then 1, 3, 2, 4, then the flags (7, 8, 10), then 9.

## 6. Copyright note
The course bundle is Imperial College London teaching material archived for the owner's personal study. This report quotes only minimal identifying fragments (question titles, point values, one-line solution gists, short code identifiers) needed to verify alignment; no complete questions, solutions or slide content are reproduced, and none should be copied onto the platform. Platform fixes must be written as original teaching that covers the same *topics and genres*, not paraphrases of the 2024 paper or mock. B15/B16 are owner-commissioned supplementary material (24 Nov 2026), not Imperial coursework; the same restraint applies. Scratch extractions live only under the session scratchpad (`.../scratchpad/gta/dsa/`).
