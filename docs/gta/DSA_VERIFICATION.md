# DSA (BUSI40008) — Ground-Truth Alignment: Independent Verification

**Date:** 19 December 2026. **Role:** independent verifier of the GTA fix batch recorded in
`docs/gta/DSA_FIXES_APPLIED.md` against `docs/gta/DSA_ALIGNMENT.md`. The verifier authored none
of the content and changed no platform file except this report.

**Method.** Every new question (9 mock questions, 3 registry answer-generation items, 5 hub
practice items) was **blind-solved first**: stems were extracted mechanically (solutions,
mark schemes and `<details class="solution">` bodies withheld) and answered by computation
(`python3`, instrumented traces, brute-force enumeration) before any stored answer was read.
Every new code block was re-executed verbatim and diffed against the displayed output. Course
materials were read **read-only** (`python3 -I`, stdlib `zipfile` for the .docx; PDFs skipped
per instructions) solely for the copyright audit. `tools/build.py` was not run; `tools/check.py`
(read-only validator) was run once.

**Verdict: problems found — 3 defects (1 missing claimed edit, 1 false numeric claim ×2
occurrences, 1 prose-fraction misstatement). Every stored answer to every new question is
correct; all re-executed code output matches; copyright audit clean.**

---

## 1. Blind-solve results — new questions (17/17 stored answers agree)

### 1.1 Exam-shaped mock (`data/parts/assessments-ps-year1-c.js`, 9 questions)

| Q | My blind answer (computed) | Stored | Agree |
|---|---|---|---|
| 1 | (a) `qty > 0 and qty % 100 == 0`; (b) `[max(x, floor) for x in pnl]` — all 6 doctests pass | same | ✓ |
| 2 | £400→£8; £2,500→£20; £9,000→£50 (0.8%×9,000=72, capped); cap first binds at v=£6,250; continuous at £1,000 (0.8%×1,000=8) | same | ✓ |
| 3 | (a) True / False / True. (b) instrumented: snippet 1 = n²(n−1)/2 ops (450 at n=10, 3,800 at n=20) → Θ(n³); snippet 2 = n·⌊log₂n⌋ (30/600/9,000 at n=10/100/1000) → Θ(n log n); snippet 3 chars copied = 10·n(n+1)/2 (50,500/201,000/802,000 at n=100/200/400) → Θ(n²) | same, same counts | ✓ |
| 4 | (a) yes/no/no/yes/yes/no — ratios to n log₂n at n=2⁴⁰: 6 (→5 in the limit), 40 (=log₂n), 2.7×10⁸, 0.075, exactly 3, 2.6×10⁴. (b) mat-vec 900 mults at n=30 → O(n²); covariance 800 = nk² at n=50,k=4 → O(nk²) | same | ✓ |
| 5 | Instrumented trace from D: it1 D(0) relaxes A5,B2,E4; **it2 settles B, edges B–A,B–C, A 5→4, C→8**; **it3: A/E tie at 4, alphabetical settles A, C→7; scores D0,B2,A4,E4,C7, F none**; it4 E→F 11; it5 C→F 9; it6 F. **Order D,B,A,E,C,F; tie at it3; F=9** via D→B→A→C→F (2+2+3+2) | same, line for line | ✓ |
| 6 | fv(0.01)=80,484.48, fv(0.15)=237,902.05. Three defects: float-equality exit test; **mid computed once before the loop — proven non-terminating** (fv(0.08)=135,760.57≠120,000 in floats and nothing in the body changes mid; simulated 100,000 passes, mid still 0.08); inverted halves for an increasing fv (isolated, converges to 0.15, the wrong end — reproduced). Corrected: 18 iterations = ⌈log₂(0.14/10⁻⁶)⌉, rate 0.064012 → **6.40%** | same answer; **but see defect D2: the stored round-trip figure fv(0.064012)=120,000.00 is false — it is 119,999.69** | ✓ (answer) |
| 7 | O(N log k) via heap k-way or balanced pairwise merge; one-at-a-time = Θ(Nk) (Σ₂⁸ i·m = 35m = 17,500 comparison bound); concat-and-sort O(N log N). My instrumented run (own random data, k=8, m=500): pairwise 11,989 ≤ 12,000 bound; one-at-a-time 17,468 | same; stored counts 11,982 / 17,452 are from the fixer's instance — data-dependent, same magnitudes, both consistent with the bounds | ✓ |
| 8 | Two-pointer after sorting; [4,9,1,6,3], T=10 → **7 pairs**, equals brute force; agreement on my own 300 random instances; step-by-step 4+2+1 identical | same | ✓ |
| 9 | SPT ascending [10,20,30,40,50] → total 350 = brute-force minimum over all 120 permutations (re-enumerated); descending 550 = maximum; adjacent-exchange reduction p−q>0; 550/350 = 1.571 → 57% penalty | same | ✓ |

Marks sum re-checked mechanically from the bracketed values in `questionsHtml`:
5+5+10+(2+2+2+3+3+3)+(6+4+5)+(3+3+4)+(6+2+2)+10+10+10 = **100** ✓; 9 `<li>` questions, 9 mark-scheme
items, 9 solutions; `marks: 100`, `estMinutes: 120`, `moduleId`/`subject`/`required` correct;
id `ps-y1-data-structures-and-algorithms-exam` unique across all 81 loaded problem sets.

### 1.2 Registry questions (`data/parts/module-y1-data-structures-and-algorithms.js`, 3 items)

1. O(n log n) vs O(n²) "on every input" → my blind answer **False** (constants/small n; worst-case
   bound silent on particular inputs) = stored ✓.
2. Pop on a 10⁶-entry heap → my blind answer **O(log n), ⌊log₂10⁶⌋ = 19 ≈ 20 swaps** = stored ✓.
3. Coins {1,3,4}, charge 6 → greedy [4,1,1] = 3 coins vs optimal [3,3] = 2 (enumerated) = stored ✓.

Loads as 13 flashcards / 8 questions; the 3 new items are choice-free with string answers and
`explain`, which `js/flashcards.js` renders via its no-`choices` path (verified in source,
lines 91–95); the 5 existing MCQs' integer answer indices all in range. No MCQs added ✓.

### 1.3 Hub practice items (5)

1. **Bisection debug** (`rate_for_price`): my blind findings = precedence bug `lo + hi / 2`
   (mid 0.11 then 0.21, outside bracket); inverted updates for a *decreasing* price; returns a
   price not a rate. Buggy trace: values 5,889.23 then 4,054.08, exits with lo>hi returning
   4054.08…; corrected root 0.030695 (18 iterations = ⌈log₂(0.19/10⁻⁶)⌉; bracket ends 9,471.30 /
   4,192.47) — stored solution identical ✓.
2. **BFS from E**: order E,B,F,A,D,C,G; distances A2 B1 C2 D2 E0 F1 G2; layers {E},{B,F},{A,C,D,G};
   G is 2 from E (E–F–G) vs 3 from A — stored identical ✓.
3. **Dijkstra exam-dialect** (from A): it2 settles B, edges B–C/B–D, C 4→3, D 6; after it3 scores
   A0,B2,C3,D6,E6 (F none); D/E tie at 6 settles D at it4 (D–E 8>6 no change, F→7); order
   A,B,C,D,E,F, final F 7 — stored identical ✓.
4. **Petrol stops**: greedy farthest-reachable → stops {350, 700}; brute force over all 2⁶ subsets
   confirms minimum 2 (and the stored one-stop impossibility argument — needs a station in
   [600,400] — is sound) ✓.
5. **Coins {1,20,25}/40**: greedy [25,1×15] = 16 coins vs optimal [20,20] = 2 ✓.

## 2. Code re-execution

All four new hub code blocks (bisection annuity, BFS worked example, heap push/pop, greedy
meetings) extracted verbatim and re-executed: **output identical to the displayed
`expected-output` in every case** (plus one pre-existing block caught by the same marker —
also matching). The greedy worked example's brute-force claim re-checked independently:
max over all 2⁷ meeting subsets = 4 = earliest-finish's count; earliest-start = 2.

## 3. Arithmetic of new prose numbers

Verified from their own premises: ⌈log₂(0.19/10⁻⁶)⌉=18; ⌈log₂(0.14/10⁻⁶)⌉=18; log₂10≈3.3 extra
iterations per tenfold tolerance; ⌊log₂10⁶⌋=19 ("about 20 swaps"); ⌈log₂(1/10⁻⁶)⌉=20 (flashcard);
fractional knapsack 90+45+80×16/20=199; 0/1 density greedy 165 vs enumerated optimum 170 (A+B,
35 kg); coin instances as above; 120/9≈13 min/question; k(k+1)/2=10 distinct covariance entries at
k=4 ("factor of about 2"); √10⁶=1000 vs log₂10⁶≈19.9; Σᵢ₌₂⁸ i·m=35m=17,500=Θ(Nk); 550/350→57%;
lesson-02 banner's "40% coursework/practical" = hub's 20%+20%. All correct **except defects D2
and D3 below**.

## 4. Structural checks

- `node --check` passes on all four changed/new JS files; load harness: new set present, no
  duplicate problem-set ids (81 total).
- `python3 tools/check.py`: clean — no problems from any file in this batch (one pre-existing
  advisory in a Year-2 econometrics lesson, untouched; the IDS problems the fixer noted have
  since been resolved by that module's own batch — 222 HTML files now parse).
- `ps-year1-b.js`: Q6(b) carries the coursework-rail exclusion label as claimed; set still loads
  at 30 marks; question content otherwise intact.
- Lesson-02: scope banner sits directly under the Part 2 heading as claimed.

## 5. Labels and provenance

Present and correctly worded in every required place: hub connect-box addendum (line 110), ML1
bisection box, ML3 BFS and heap subsections, Dijkstra-dialect practice intro, ML4 enrichment
flag, ML5 (including the explicit **no-14th-slug** note), assessment-scope box (with the B00
archived-instructions caveat, the solutions health warning citing `DSA_ALIGNMENT.md` §4.2, and
the respectful framing sentence), lesson-02 Part 2 banner, ps-year1-b Q6(b) inline label, both
registry comment blocks, and the new mock's header comment and brief. All say "authored in GTA
batch, pending independent verification"; nothing claims to be official Imperial text; the mock
is titled and described as an exam-*shaped* set with "entirely fresh questions". The only
missing claimed label/edit is the coverage.js note (defect D1).

## 6. Copyright audit (17 comparisons; course bundle read-only)

Compared the new mock Q1–Q9 against 2024 paper Q1–Q9 (B12/B13), and the hub's greedy/BFS/heap/
bisection sections, practice items and flashcards against B16 (weeks 2/7/8/9 drills) and B00.
**No passage is a copy or close paraphrase; all scenarios and data are fresh** — finance-flavoured
scenarios (round lots, commission, annuity/FV rates, trading venues, exposure pairs, backfill
jobs) against the course's (word lengths, dog years, cubic roots, polynomials, triple sums, digit
arrays); fresh graphs (start D vs the paper's C; different edge lists from B16's test graphs);
fresh knapsack instance (90/80/45/30 cap 40 vs B16's classic 60/100/120 cap 50); fresh heap data
(7,3,9,1 vs B16's 3,1 and [1,3,2]); fresh meeting data vs B16's abstract tuples; Q6's debug bugs
partly canonical (float equality, inverted updates) but differently embodied, differently worded,
plus a fresh one (mid outside the loop), in a fresh scenario.

Three knowing/borderline overlaps, none a defect in my judgement, disclosed for the record:
1. **Coin instances {1,3,4}→6 and {3,4}→6** (hub ML5, registry Q3) match B16's drill data exactly.
   They are the canonical textbook counterexamples (not original course expression), were
   explicitly prescribed by `DSA_ALIGNMENT.md` fix 1, and all surrounding wording is fresh; the
   hub adds a genuinely fresh instance ({1,20,25}→40).
2. **Mock Q5(b)'s clause** "for which nodes has a score been calculated" tracks the 2024 Q5's
   "For which nodes … has the algorithm calculated any Dijkstra score" — a nine-word functional
   interrogative that *is* the dialect being deliberately drilled; graph, start node, iteration
   asked, and all other wording fresh, with extra asks added.
3. **Hub assessment box scope lines** ("excluded unless a question instructs otherwise"; "lecture
   slides, session notebooks and the assignments"; "do not infer the next paper's length or
   question count") track B00's own summary — short factual scope statements, explicitly
   attributed to the archived study guide/FAQ, as fix 6 required.

Also noted: the hub's BFS function shares the generic name `bfs_distances` with B16's drill;
implementations, docstrings and all prose differ.

---

## 7. Defects (each with exact minimal fix)

**D1 — claimed coverage.js edit is absent on disk.** `DSA_FIXES_APPLIED.md` (Fix 2) records
`y1-data-structures-and-algorithms/graphs-and-networks` upgraded to `substantively_taught` with a
new `hubEvidence` and a note citing the alignment report. The live `data/coverage.js` (lines
181–185, mtime today 17:27) still holds the old entry — `"status": "partially_taught"`, the old
(and apparently truncated) August note, no `hubEvidence`, no citation. Either the edit was never
made or a concurrent writer to coverage.js clobbered it. Since the BFS content *did* land
(verified above), the entry is now stale. **Minimal fix** — replace the entry:

OLD:
```
 "y1-data-structures-and-algorithms/graphs-and-networks": {
  "lessons": [],
  "note": "audit rated partial: (hub ML3 defines and uses the adjacency list as Dijkstra's input; no adjacency matrix, no BFS or DFS, no traversal, degree, connectivity or general network-representation teaching - the official topic",
  "status": "partially_taught"
 },
```
NEW:
```
 "y1-data-structures-and-algorithms/graphs-and-networks": {
  "lessons": [],
  "hubEvidence": "(hub ML3: adjacency list as Dijkstra's input; new BFS subsection — layers, queue/deque, O(V+E), pop(0) trap, adjacency list vs matrix, DFS contrast, worked 7-vertex example + trace practice; new binary-heap subsection.)",
  "note": "August 2026 audit rated partial (no BFS/DFS/traversal/matrix); upgraded by the December 2026 ground-truth alignment pass, docs/gta/DSA_ALIGNMENT.md fix 2 — BFS and heap subsections added to hub ML3; pending independent verification",
  "status": "substantively_taught"
 },
```

**D2 — false numeric claim in mock Q6 (two occurrences,
`data/parts/assessments-ps-year1-c.js`).** The mark scheme and model solution both assert
`\(\mathrm{fv}(0.064012) = 120{,}000.00\)`. Computed: **fv(0.064012) = 119,999.69** (and fv of the
loop's actual return, 0.06401218…, is 119,999.86; only the root to full precision, 0.06401234…,
gives 120,000.00). The answer itself (6.40%, 18 iterations) is correct; the round-trip figure is
not — and the platform's own bisection box teaches that the check lands *within the tolerance,
not on it*. **Minimal fix** — two string replacements:
- OLD `(verified: 0.064012; \\(\\mathrm{fv}(0.064012) = 120{,}000.00\\)).`
  NEW `(verified: 0.064012; \\(\\mathrm{fv}(0.064012) = 119{,}999.69\\) — within £1 of the target, inside the tolerance).`
- OLD `feeding it back gives \\(\\mathrm{fv}(0.064012) = 120{,}000.00\\) — the round-trip check every root-finder deserves.`
  NEW `feeding it back gives \\(\\mathrm{fv}(0.064012) = 119{,}999.69\\) — within £1 of the £120,000 target, inside the tolerance (near it, not on it): the round-trip check every root-finder deserves.`

**D3 — misstated fractions in the hub assessment box**
(`content/year-1/data-structures-and-algorithms.html`, line 717). "roughly a quarter of the marks
are deliberately easy hand-written functions" — the 2024 split (per the alignment report this
sentence summarises) is 20/100, a **fifth**; and "a full third is open-ended … design prose" is
30/100, slightly *under* a third. **Minimal fix** — in that sentence replace
OLD `roughly a quarter of the marks are deliberately easy hand-written functions`
NEW `a fifth of the marks are deliberately easy hand-written functions`
and OLD `and a full third is open-ended` NEW `and nearly a third is open-ended`.

No other demonstrable defects. (Stylistic observations deliberately not reported, per protocol.)

---

**Reminder for the orchestrator** (unchanged from the fixer's record): `tools/build.py` must
still be re-run by the owner to fold `assessments-ps-year1-c.js` and the registry additions into
`data/generated.js` / `data/assessments.js`; this verifier did not run it.
