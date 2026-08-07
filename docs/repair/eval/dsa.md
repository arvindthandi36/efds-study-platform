# Evaluation report — scope: dsa (BUSI40008 Data Structures and Algorithms, job G2)

Evaluator: recovery-draft review, 7 August 2026. Repo read-only; all execution in scratch space.

## Draft under evaluation

| File | Nature | Size of change |
|---|---|---|
| content/year-1/data-structures-and-algorithms.html | hub, modified | +126/−3 lines (roster row + intro sentence, "five mini-lessons" wording, coverage-map box, new Mini-lesson 0, new Mini-lesson 4, 2 new cost-table rows) |
| content/year-1/data-structures-and-algorithms/lesson-02-python-files-exceptions-classes-stdlib.html | NEW lesson | 404 lines |
| data/parts/module-y1-data-structures-and-algorithms.lessons.js | registry, modified | +19 lines (l02 entry) |

Snapshot integrity: for all three files the snapshot diff's changed lines are identical to a fresh
`diff -u` of current main vs the snapshot draft files (verified by script). Lesson-02 does not exist
on main.

## 1. COMPLETENESS — PASS

- Both HTML files end with `</html>`; custom `html.parser` balance check: **0 tag errors, 0 unclosed
  tags** in both files.
- Both `<script type="application/json">` quiz blocks parse: hub quiz (pre-existing, 5 questions,
  unchanged) and NEW `y1-data-structures-and-algorithms-l02-check` (5 questions).
- Three-way consistency for the new lesson: file exists in draft set; lessons.js entry id
  `y1-data-structures-and-algorithms-l02`, url `content/year-1/data-structures-and-algorithms/lesson-02-python-files-exceptions-classes-stdlib.html`,
  title "Python in the large: files, exceptions, classes and the standard library" all match the hub
  roster row ("2. Python in the large: …", Core, 75 min, `data-lesson-state="…-l02"`) and the lesson
  file (h1, `<title>`, `data-readiness-lesson`, `data-lesson-complete`, badge "75 min",
  "Introductory"). type "core"/"Core", difficulty "introductory"/badge agree.
- No phantom-content claims: "Two deep lessons extend this hub" = lessons 1+2 ✓; "the five
  mini-lessons" = 0,1,2,3,4 after this draft (main has exactly 1,2,3) ✓; lesson-02's "mini-lessons
  0–4" reference ✓; coverage box's mini-lesson assignments each point at sections that exist (ML1
  linear/binary search, ML2 insertion/merge sort, ML3 graphs/Dijkstra on main; ML0/ML4 in this
  draft).
- FOUND (mechanism, not in the three files): pages load `data/generated.js`, which is built by
  `tools/build.py` from `data/parts/*.js`. Current generated.js contains l01 but NOT l02, and the
  draft does not include a rebuilt generated.js. Landing the draft without running `tools/build.py`
  leaves the new lesson unregistered at runtime (no roster state, readiness gate, or plan wiring).
  Named as a required landing step.

## 2. CURRICULUM MAPPING — PASS with one wording defect

Published record (docs/repair/research-y1.md, BUSI40008 section; 7 Module Content bullets, 4 LOs).
Every quote presented as verbatim was compared character-for-character:

- "Algorithms and computational thinking" (hub box + ML0 provenance) — exact.
- "Search and sorting algorithms" — exact except the published trailing semicolon ("…algorithms;");
  immaterial.
- "Data structures such as arrays, lists and graphs" (hub box + ML4 provenance) — exact.
- "Representing networks with graph data structures; shortest-path problems" — exact.
- Bullet 5, full quote in lesson-02 provenance ("Core programming concepts in Python including
  operators, …, the Python standard library") — exact; hub box quotes the fragment "operators,
  variables, …, the Python standard library" — exact fragment.
- "Good programming practices and debugging" — exact.
- "Python data analytics libraries including numpy, pandas, matplotlib" — exact.
- LO3 in ML0 provenance ("Describe the process of moving from a problem statement to formulating a
  computational solution method.") — exact.
- LO4 in lesson-02 ("Read, design, and implement medium-sized programs in Python.") — exact.
- Citations "2025–26 handbook, S3 pp.39–40" match the research doc's sourcing.

Coverage claims are corroborated by the platform's own audit layer (docs/coverage-overrides.json):
collections-files-exceptions, object-oriented-programming, python-standard-library are currently
"uncovered — checklist-only … honest gap", so the lesson's claim that the bullet's second half was
"previously taught nowhere on the platform" is confirmed (repo-wide grep: no page teaches
`with open`, try/except, or classes as Python content; one incidental `__init__` in an ML code
listing). The audit's arrays-and-lists note ("no linked lists, no insertion/deletion mechanics, no
array-vs-list structural comparison") names exactly what ML4 supplies. Search/sorting/shortest-path
are already `substantively_taught` per the audit, matching the box's "already served" claims.
Cross-module targets exist and were spot-checked: content/foundation-companion/python.html teaches
variables/types/conditions/loops/functions/lists/dicts/comprehensions with coding tasks, solutions
and a traceback debugging task (so lesson-02's "foundation companion's traceback exercise" reference
is real); fc-python lessons 01–04 (numpy/pandas/matplotlib/capstone) exist on main.

House labels: every new section and the lesson carry "Authored in the August 2026 repair batch
(G2); pending independent verification" in the same form as landed G7 pages (advanced-macroeconomics,
health-economics, development-economics). Hub keeps its "Content: reviewed" badge — identical to
those landed precedents, so not a defect. The cross-module mapping is explicitly labelled and even
warns against ticking unearned checklist items.

**Defect D1 (hub coverage box):** "…module content, and 40% of the published assessment is
practical." The published assessment is 20% Individual Problem Sets (Coursework) + 20% Individual
Tutorial Hand-In (Practical) + 60% exam. Only 20% is labelled Practical; 40% is the combined
non-exam share. Overstates the official record's "practical" label. Exact fix below.

**Defect D2 (hub ML0 intuition):** "…which structure makes the important operation cheap — the
previous mini-lessons' question…". Mini-lesson 0 is the FIRST mini-lesson on the page; there are no
previous mini-lessons. Stale positional reference. Exact fix below.

## 3. CORRECTNESS — every number recomputed; 0 wrong

Code execution (all six expected-output pairs, byte-for-byte after HTML-unescaping):

| Block | Result |
|---|---|
| Hub ML0 reconciliation (T3 / T2 mismatch / T5) | MATCH |
| Hub ML4 linked list + bracket matcher + deque | MATCH |
| Lesson-02 WE1 trade loader (trades.csv reconstructed from comment) | MATCH incl. "line 5" numbering, net {'AAPL': 6, 'MSFT': 5, 'VOD': -20}, cash −3,071.40 |
| Lesson-02 WE2 Position/Portfolio | MATCH incl. exact field widths and reprs (183.0, 401.2) |
| Lesson-02 WE3 Counter/defaultdict/deque/datetime | MATCH |
| Lesson-02 Part 4 max_drawdown + tests | MATCH |

Unpaired code verified by execution: practice Q2 `parse()` prints exactly Solution 2's predicted
"ok 7 / done / bad seven / done" (finally-before-return interposition correct); Solution 1
`mean_mark` skips-and-counts, raises on all-invalid; Solution 3 `weight` returns 0.355769…, raises
KeyError when unheld; Solution 5 repaired `add_trade` gives independent books and the buggy default
demonstrably leaks.

Hand-arithmetic recomputed with python3 (26 checks, 26 OK, 0 FAIL):
−10(182.50)−5(401.20)+4(185.00)+20(0.98) = −1,825 − 2,006 + 740 + 19.60 = −3,071.40; 6×185=1,110;
(185−183)×6=+12; 5×402=2,010; (402−401.20)×5=+4.00; 1,110+2,010=3,120; 1,110/3,120=0.355769→35.6%,
2,010/3,120→64.4%, weights sum to 1; (101.5+99.8+102.2)/3=303.5/3=101.1667→101.17; 2026-03-02→
2026-06-01 = 29+30+31+1 = 91 days; (120−90)/120=30/120=0.25; [3,2,1]→2/3; monotonic path→0.0; quiz
distractor slips 30/90=0.333, 10/100=0.10, recovery 30/90=33.3%; 250.50 vs 205.50 is a digit
transposition; 1,000-element front insert = 1,000 shifts. Cost-table rows (linked list O(1)/O(k)/O(1);
deque all O(1); CPython deque = doubly linked blocks) are standard facts and correctly stated.

## 4. BLIND QUIZ SOLVES — 5/5 agree

Protocol note: the full-file completeness read (check 1) necessarily exposed the JSON earlier; the
solve was still done from an extraction of stems+choices only, answered from first principles.

| Q | Mine | Stored | Result |
|---|---|---|---|
| 1 (with-statement guarantee) | 1 | 1 | AGREE |
| 2 (narrow except in loop) | 3 | 3 | AGREE |
| 3 (self = the instance) | 0 | 0 | AGREE |
| 4 (collections.Counter) | 2 | 2 | AGREE |
| 5 (numeric, drawdown) | 0.25 | 0.25 (tol 0.001) | AGREE |

MC hygiene: all four `patterns` arrays have length 4 == choices length, `null` exactly at the answer
index, all other entries non-null, all answers in range. Answer positions 1,3,0,2 — all four
positions used, no positional bias. All pattern slugs (conditions-ignored, notation-misread,
code-syntax, algebra-slip) exist in data/mistake-patterns.js. Numeric question uses the singular
`pattern` field, matching the hub quiz's existing convention.

## 5. LINKS + IDS — PASS

Every internal href/src in both draft pages resolves against main, except the hub's link to
lesson-02 which resolves within this same draft set (intra-set dependency, fine). Full listing in
evaluation transcript; includes ../foundation-companion/python.html and all four fc-python lesson
pages, plan.html, sources.html, subject-programming.html, all data/*.js and js/*.js.
External links: three docs.python.org tutorial/library URLs (canonical, stable).

IDs: `y1-data-structures-and-algorithms-l02` and `…-l02-check` appear nowhere in
docs/id-baseline.json (no collisions); they follow the l01/l01-check convention exactly.
`data-page-id` has no .html suffix (matches lesson-01). officialTopics slugs
(collections-files-exceptions, object-oriented-programming, python-standard-library,
debugging-and-good-practice) all exist among the module's 13 record slugs in
data/curriculum-research.json. required topic "python" and appliesTopics "data-analysis" exist in
data/current-plan.js; quiz data-subject "programming" exists in data/subjects.js.

## 6. BRIEF CONFORMANCE

Delivered:
- Bullet 1 "Algorithms and computational thinking" (was uncovered/mention): Mini-lesson 0 — method
  box, code-verified reconciliation example, 2 practice + solutions, LO3 served. Upgrade.
- Bullet 3 "arrays, lists and graphs" (arrays-and-lists was partial): Mini-lesson 4 — linked-list
  pointer mechanics, stack/queue disciplines, code-verified, exactly the audit-named gaps. Upgrade.
- Bullet 5 Python (three topics uncovered): NEW lesson-02 — files/csv, exceptions, classes/OOP,
  stdlib tour, assertions/tests; three pyrunner blocks (brief's "runnable Python"). Upgrade.
- Bullet 6: lesson-02 Part 4 + existing lesson-01 debugging task, mapped. Upgrade (partial→subst.).
- Bullets 2 and 4: documented as already dedicated (platform audit agrees). Correctly not rebuilt.
- Bullet 7: served cross-module (fc-python lessons 01–04), honestly disclosed in the coverage box.
- The brief's guess "trees/hash tables at the published level" did not survive the published
  wording — bullet 3 names "arrays, lists and graphs", no trees; hash structures already covered by
  the dict/set cost row. The draft did what the brief actually asked: served the published wording.

Undone / remaining:
1. tools/build.py not run — data/generated.js lacks the l02 registry entry (REQUIRED at landing).
2. docs/coverage-overrides.json not updated — overrides take priority over officialTopics
   declarations in tools/gen_coverage.py, so without the proposed override changes the coverage map
   keeps saying "uncovered" for topics the lesson now teaches; then tools/gen_coverage.py must be
   re-run (data/coverage.js).
3. graphs-and-networks stays partially_taught (no BFS/DFS/adjacency-matrix teaching added; the
   draft does not claim otherwise).
4. No new in-module numpy/pandas/matplotlib content (mapping-only service of bullet 7 — defensible,
   disclosed; the coverage status should become cross_module, not substantively_taught).

## Verdicts

- content/year-1/data-structures-and-algorithms.html — **LAND_WITH_FIXES** (D1, D2 below). Must
  land together with the other two files.
- content/year-1/data-structures-and-algorithms/lesson-02-python-files-exceptions-classes-stdlib.html
  — **LAND** (no defects found; all code verified, quiz sound, labels correct). Lands with the set.
- data/parts/module-y1-data-structures-and-algorithms.lessons.js — **LAND** (entry correct and
  convention-conformant), with the required post-land steps: `tools/build.py`, coverage-override
  update, `tools/gen_coverage.py`.

### Exact fixes

D1. content/year-1/data-structures-and-algorithms.html, coverage-map box (second paragraph, draft
line ~108):
- old: `module content, and 40% of the published assessment is practical.`
- new: `module content, and 40% of the published assessment is non-exam: 20% practical tutorial hand-ins plus 20% coursework problem sets.`

D2. content/year-1/data-structures-and-algorithms.html, Mini-lesson 0 Intuition (draft line ~114):
- old: `which structure makes the important operation cheap — the previous mini-lessons&#39; question` (rendered: "— the previous mini-lessons' question")
- new: `which structure makes the important operation cheap — the question mini-lessons 1&ndash;4 below keep asking`

### Proposed coverage-override changes (docs/coverage-overrides.json), implied by landing

- y1-data-structures-and-algorithms/computational-thinking → substantively_taught; lessons []; hubEvidence "HUB SECTION (ML0: specify–decompose–represent–verify method box, payment-reconciliation worked example verified by code, two practice items with solutions incl. loop invariant; serves LO3)"; note "August 2026 repair batch G2; pending independent verification".
- y1-data-structures-and-algorithms/arrays-and-lists → substantively_taught; lessons ["y1-data-structures-and-algorithms-l01"]; hubEvidence "HUB SECTION (ML4: linked-list pointer mechanics with hand-built Node code, array-vs-list trade-off table rows, stack bracket-matcher, deque queue, practice + solutions) plus lesson-01's dynamic-array/amortised-append analysis"; note "G2 repair closes the audit-named gaps (linked lists, insertion/deletion mechanics, structural comparison); pending independent verification".
- y1-data-structures-and-algorithms/collections-files-exceptions → substantively_taught; lessons ["y1-data-structures-and-algorithms-l02"]; note "files+exceptions taught in l02 Part 1 (dirty-CSV loader, try/except/else/finally); core collections in fc-python (cross-module), collections module toured in l02 Part 3; G2, pending independent verification".
- y1-data-structures-and-algorithms/object-oriented-programming → substantively_taught; lessons ["y1-data-structures-and-algorithms-l02"]; note "l02 Part 2: classes, __init__/methods/__repr__, invariant-defending Portfolio, class-vs-dict judgement; G2, pending independent verification".
- y1-data-structures-and-algorithms/python-standard-library → substantively_taught; lessons ["y1-data-structures-and-algorithms-l02"]; note "l02 Part 3: 8-module working tour + code-verified example; G2, pending independent verification".
- y1-data-structures-and-algorithms/debugging-and-good-practice → substantively_taught; lessons ["y1-data-structures-and-algorithms-l02"]; hubEvidence "lesson-01's measured debugging task (accidental quadratic loop) + l02 Part 4 (assertions at boundaries, three-case test suite, defensive raising)"; note "G2 upgrade from partial; pending independent verification".
- y1-data-structures-and-algorithms/python-core-programming → cross_module; lessons []; hubEvidence "content/foundation-companion/python.html: operators-through-collections with worked examples, coding tasks, full solutions, traceback debugging task and confidence check; hub coverage box discloses the packaging difference"; note "published bullet's first half taught as prerequisite material; G2 mapping, pending independent verification".
- y1-data-structures-and-algorithms/numpy-pandas-matplotlib → cross_module; lessons ["fc-python-l01","fc-python-l02","fc-python-l03","fc-python-l04"]; note "served by the foundation companion numpy/pandas/matplotlib lessons + capstone; in-module contribution is lesson-01's pandas join-cost analysis; G2 mapping, pending independent verification".
- (unchanged: computational-complexity, search-algorithms, sorting-algorithms, shortest-path-problems substantively_taught; graphs-and-networks remains partially_taught.)

Then run `tools/build.py` and `tools/gen_coverage.py`.
