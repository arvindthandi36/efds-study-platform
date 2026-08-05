# Stage B verification — batch `y1-dsa-lesson`

**Page:** `content/year-1/data-structures-and-algorithms/lesson-01-complexity-big-o.html`
(708 lines, "Complexity analysis and big-O in practice")

**Verifier environment:** CPython 3.14.0 (clang 16), numpy 2.5.0, pandas 3.0.5, darwin/arm64.
**Method:** read end to end; every code block extracted from the HTML, unescaped and executed;
every numeric claim in prose, tables and solutions recomputed from first principles in `python3`;
all five quiz questions solved independently from the stem before the stored key was consulted.
**No file in `content/` was modified.**

---

## 1. Coverage

| Artefact | Count | Status |
|---|---|---|
| `<pre><code>` blocks executed | 5 / 5 | all run |
| `<pre class="expected-output">` blocks compared | 5 / 5 | see §3 |
| `.pyrunner` interactive block executed | 1 / 1 | claim confirmed (§3.6) |
| Tables recomputed cell by cell | 3 (growth table, space table, cost table) | §4 |
| "Stop and practise" checkpoints solved | 3 | §5 |
| Practice questions + complete solutions recomputed | 6 | §6 |
| Quiz questions solved independently | 5 / 5 | §7 — **0 disagreements** |
| Distinct numeric tokens in prose enumerated and accounted for | 187 | §8 |
| Internal links resolved | 9 / 9 | §9 |
| Mistake-pattern ids checked against `data/mistake-patterns.js` | 4 / 4 exist | §9 |

**Findings: 5** — 2 confirmed defects (1 medium, 1 low), 3 optional improvements (all low).
No critical or high-severity defect. The mathematics of the lesson is, with one exception noted
below, correct to every digit I could check.

---

## 2. Executive summary

This is an unusually well-verified page. Every closed form, every table cell, every ratio quoted
in the prose, every solution number and every quiz key reproduced exactly under independent
recomputation. The deterministic code output matches character for character. The
machine-dependent code output reproduces the documented *pattern* on my machine (which is roughly
1.7–2× faster than the authoring machine), including the pandas crossover at n between 200 and 500.

The one substantive defect is conceptual, not arithmetic: the page asserts four times that string
concatenation in a Python loop is Θ(n²). On CPython this is false in the exact case the page's own
checkpoint poses (accumulating into a local variable inside a function), because of CPython's
in-place unicode-append optimisation. Applying the page's own prescribed verification method
(fit log t against log n) to the page's own claim returns p = 1.01, not 2. This matters because
the lesson explicitly trains the learner to test complexity claims rather than believe them.

---

## 3. Code blocks — executed and compared

### 3.1 Block 0 — `count_ops_linear` / `count_ops_quadratic` (lines 109–146)

Extracted, HTML-unescaped and executed verbatim. Output diffed against the stored
`expected-output`: **exact match on all 9 lines** (the only diff hunk was the absence of a
trailing newline in the stored block, which is a `<pre>` artefact, not a discrepancy).

```
       n    linear ops   predicted n    quad ops    predicted n(n-1)/2
      10            10            10          45                    45
     100           100           100        4950                  4950
     500           500           500      124750                124750
    1000          1000          1000      499500                499500
```

Independently: Σ_{i=0}^{n-1}(n−1−i) = n(n−1)/2 → 45, 4950, 124750, 499500 ✓.
Field widths in the f-strings (`>8`, `>14`, `>14`, `>12`, `>22`) reproduce the header alignment ✓.

Prose check (line 149): 499500/124750 = **4.004008…** → page says 4.004 ✓.

### 3.2 Block 1 — log-log fitting experiment (lines 269–330)

Executed; runs clean. Timings are declared machine-dependent, so I checked **internal
consistency** instead: does a `np.polyfit` of the *printed* timings reproduce the *printed*
fitted exponents?

| series | fit recomputed from the page's own printed timings | page's printed p |
|---|---|---|
| linear | 1.0271 | 1.024 |
| sorted | 1.1406 | 1.144 |
| quadratic | 2.0196 → rounds to 2.020 | 2.020 |

All three are consistent once the 6-decimal rounding of the timing column is accounted for
(I enumerated the 2⁴ corners of the rounding box for each series; every printed p falls inside).

Prose ratios (line 331) recomputed from the printed table:
0.000015/0.000007 = **2.1429** (page 2.14) ✓; 0.000028/0.000015 = **1.8667** (1.87) ✓;
0.000061/0.000028 = **2.1786** (2.18) ✓; 0.018938/0.004512 = **4.1973** (4.20) ✓;
0.075081/0.018938 = **3.9646** (3.96) ✓; 0.303072/0.075081 = **4.0366** (4.04) ✓;
sorted ratios **2.143, 2.178, 2.306** — page says "about 2.1 to 2.3" ✓.

Theory check (line 332, "n log n locally resembles n^1.1"): fitting log(n·ln n) against log n over
n ∈ {500,1000,2000,4000} gives **p = 1.1387** ✓ — inside the code's stated `~1.05-1.15` band and
consistent with "near 1.1". log₂ over the range runs 8.966 → 11.966, page says "from 9 to 12" ✓.

My own run: p = (1.003, 1.220, 2.000). The `sorted` value landed above the stated band; the page's
own caveat ("the second and third digits are noise", "drifts with the range of n tested") covers
this. Not treated as a defect.

### 3.3 Block 2 — membership, append, over-allocation (lines 337–402)

The **third panel is deterministic** and matched my run **exactly**:

```
  length   0:    56 bytes
  length   1:    88 bytes
  length   5:   120 bytes
  length   9:   184 bytes
  length  17:   248 bytes
  length  25:   312 bytes
  length  33:   376 bytes
```

I also derived these from CPython's growth rule `new_allocated = (newsize + (newsize>>3) + 6) & ~3`
by hand: capacities 4, 8, 16, 24, 32, 40 → 56 + 8·capacity = 88, 120, 184, 248, 312, 376 ✓,
first reached at lengths 1, 5, 9, 17, 25, 33 ✓. This confirms the page's claim (line 405) that
CPython's growth factor is **1.125**, not 2 ✓.

Timing panels (machine-dependent) — my run: list column 2.954 µs / 30.1 µs / 307 µs / 3086 µs
(page: 5.741 / 58.0 / 588 / 5903 µs); list-vs-set ratios 173 / 1767 / 18257 / 180749
(page: 180 / 1824 / 18496 / 184072). Same tenfold-per-decade pattern, same ≈1.8×10⁵ ratio at
n=10⁶ ✓. Set/dict columns flat across three decades ✓.

Prose µs conversions (line 403) verified: 0.000005741 s = 5.741 µs → "5.7"; 0.000058004 → "58";
0.000588354 → "588"; 0.005903081 → "5,903" ✓.
Per-append column (line 404): 0.000373/10⁴ = 3.73e-8; 0.002988/10⁵ = 2.988e-8;
0.032873/10⁶ = 3.2873e-8; 0.334926/10⁷ = 3.34926e-8 — all match the printed values to the stated
precision, and the prose range "roughly 30 to 37 nanoseconds" brackets 29.9–37.3 ns ✓.

The list/set ratio column: the *displayed* 9-dp values give 179.4 / 1812.6 / 18386 / 184471 against
printed 180 / 1824 / 18496 / 184072. Each printed value is recoverable from a set-time inside the
displayed rounding interval (3.15e-8 … 3.25e-8), so this is display rounding, **not** a defect.

### 3.4 Block 3 — pandas join (lines 409–443)

Executed (pandas 3.0.5). My run:

```
    200         0.000163s         0.000721s       0.2
    500         0.000978s         0.000320s       3.1
   1000         0.003828s         0.000310s      12.4
   2000         0.015550s         0.000606s      25.6
   4000         0.062131s         0.000576s     107.9
rows returned by the last pandas merge: 4000
```

The page's structural claims all reproduce: ratio 0.2 at n=200 (nested loop wins), crossover
between 200 and 500, naive column quadrupling on doubling, pandas column nearly flat, 4000 rows
out for 4000 rows in ✓.

Page's own ratios recomputed: 0.007539/0.002039 = **3.697** (page 3.70) ✓;
0.030195/0.007539 = **4.005** (4.01) ✓; 0.118388/0.030195 = **3.921** (3.92) ✓.
Ratio column: 0.2226 → 0.2 ✓; 1.8827 → 1.9 ✓; 7.4496 → 7.4 ✓; 29.062 → 29.1 ✓; 113.18 → 113.2 ✓.

Minor: line 446 says the nested loop is "roughly five times faster" at n=200. From the unrounded
figures it is 4.49×; from the displayed ratio 0.2 it is 5×. Within rounding — not reported.

### 3.5 Block 4 — debugging task (lines 451–478)

Executed. My run: 34.6 / 78.8 / 169.6 / 324.5 speed-up against the page's 33.2 / 87.2 / 168.8 /
340.7, with `same answer? True` throughout ✓. Same-shape reproduction.

Page's stated ratios recomputed: slow 0.010191/0.002245 = **4.539** (4.54) ✓;
0.038919/0.010191 = **3.819** (3.82) ✓; 0.154058/0.038919 = **3.958** (3.96) ✓.
Fast 0.000117/0.000068 = 1.721 (1.72) ✓; 0.000231/0.000117 = 1.974 (1.97) ✓;
0.000452/0.000231 = 1.957 (1.96) ✓.
The extrapolation "340× at n=8,000 would be roughly 340,000× at n=8,000,000" is correct: the
speed-up is Θ(m) = Θ(n), so a 1000-fold increase in n multiplies it by 1000 ✓.
Operation accounting also checks out: at n=8000 with m=4000, the expected scan work is
8000 × (0.5·2000 + 0.5·4000) = 2.4×10⁷ element comparisons; the page's 0.154 s implies 6.4 ns per
comparison — the right order for CPython's C-level `list.__contains__` loop ✓.

### 3.6 The `.pyrunner` block (lines 486–502)

Executed. It backs the claim at line 483 that rebuilding the set inside the comprehension is
*worse than the original*:

```
n=1000   rebuild-inside=0.003147s  build-once=0.000026s  same? True
n=2000   rebuild-inside=0.011147s  build-once=0.000049s  same? True
n=4000   rebuild-inside=0.051294s  build-once=0.000091s  same? True
```

Against my own run of the block-4 slow version at the same sizes (0.001202 / 0.005312 / 0.020529),
the "incorrect repair" is 2.5–2.6× **slower** than the un-repaired original ✓. Claim confirmed.

---

## 4. Tables — recomputed cell by cell

### 4.1 Growth table (lines 162–170) — all 24 cells

| n | log₂n computed | page | n log₂n computed | page | n² | time at 10⁸ ops/s |
|---|---|---|---|---|---|---|
| 10 | 3.3219 → 3.32 | 3.32 ✓ | 33.219 → 33.2 | 33.2 ✓ | 100 ✓ | 1e-6 s = 1 µs ✓ |
| 100 | 6.6439 → 6.64 | 6.64 ✓ | 664.39 → 664 | 664 ✓ | 10,000 ✓ | 1e-4 s = 0.1 ms ✓ |
| 1,000 | 9.9658 → 9.97 | 9.97 ✓ | 9965.8 → 9,966 | 9,966 ✓ | 1e6 ✓ | 0.01 s ✓ |
| 1,000,000 | 19.9316 → 19.93 | 19.93 ✓ | 19,931,568.57 → 19,931,569 | 19,931,569 ✓ | 1e12 ✓ | 1e4 s = 2.7778 h → 2.78 h ✓ |

### 4.2 Opening arithmetic (line 34)

10¹²/10⁸ = 10⁴ s = **2.7778 h** → "roughly 2.8 hours" ✓.
10⁶·log₂10⁶ = **1.9932×10⁷** → "about 2×10⁷" ✓; /10⁸ = **0.199 s** → "0.2 seconds" ✓.
10⁴/100 = **100 s** → "a hundred seconds" ✓.

### 4.3 Space table (lines 204–215)

Every row checked against standard results: linear search Θ(n)/Θ(1) ✓; iterative binary search
Θ(log n)/Θ(1) ✓; recursive binary search Θ(log n)/Θ(log n) (one frame per level) ✓; merge sort
Θ(n log n)/Θ(n) ✓; in-place quicksort Θ(n log n)/Θ(log n) both qualified "average" ✓ (the table
correctly avoids the un-qualified Θ(log n) stack claim, which fails in the worst case);
set-from-list Θ(n)/Θ(n) ✓; pairwise distance matrix Θ(n²)/Θ(n²) ✓.
Line 216: (10⁵)² = 10¹⁰ numbers × 8 bytes = **8×10¹⁰ B = 80 GB** (74.5 GiB) ✓ — and identically at
line 529 ✓. `sys.getrecursionlimit()` on this machine = **1000**, matching "around 1,000 frames" ✓.

### 4.4 Cost reference table (lines 229–244) — 11 rows

`x in list` Θ(n)/Θ(n) ✓ · `x in set`/`x in dict` Θ(1)/Θ(n) ✓ · `d[k]` Θ(1)/Θ(n) ✓ ·
`append` Θ(1) amortised / Θ(n) single call ✓ · `insert(0,·)`, `pop(0)` Θ(n) ✓ (measured: ratios
3.96, 3.97 on doubling → quadratic in a loop, confirming Θ(n) per call) · `list[i]` Θ(1) ✓ ·
`sorted` Θ(n log n) both columns, Timsort note ✓ · `bisect` Θ(log n) ✓ ·
`merge` Θ(n+m) hash join / Θ(nm) on duplicate keys ✓ · `groupby.agg` Θ(n) ✓ ·
`sort_values` Θ(n log n) ✓.

---

## 5. Checkpoints

**Checkpoint 1 (line 97).** (a) Θ(n) ✓ (b) Θ(n²) ✓ (c) Θ(log n) ✓ (d) Θ(nm), repaired to Θ(n+m) ✓.
The exact claim in (c) — "the number of halvings from n to 1 is ⌊log₂ n⌋" and "for n = 10⁶ that is
19 passes" — I verified **exhaustively**: simulating `while n>1: n//=2` for every n in [2, 200000]
gives a pass count equal to ⌊log₂ n⌋ in **all 199,999 cases**, and 19 at n = 10⁶ ✓. This statement
is exactly right. (Contrast with Solution 1(c), finding 002.)

**Checkpoint 2 (line 255).** (a) `insert(0,·)` in a loop is Θ(n²) ✓ — measured ratios 3.96, 3.97 on
doubling. (b) Both repairs Θ(n) ✓. (c) See finding 001.
Note on (a): the exact number of element shifts is 0+1+…+(n−1) = n(n−1)/2, while the solution writes
1+2+…+n = n(n+1)/2. Since the solution's own premise is the Θ-level statement "the k-th insertion
costs Θ(k)", the sum is internally consistent and both are Θ(n²). **Not** reported as a defect.

**Checkpoint 3 (line 508), the as-of lookup.** (a) nm = 2×10⁵ × 5×10⁶ = **10¹²** ✓.
(b) Θ(n log m), `bisect` / `merge_asof` ✓. (c) log₂(5×10⁶) = **22.2535** → "22.3" ✓;
m log₂ m = **1.1127×10⁸** → "≈1.1×10⁸" ✓. (d) n log₂ m = **4.4507×10⁶** → "≈4.5×10⁶" ✓;
10¹²/1.11×10⁸ = **8987**, i.e. just under four orders of magnitude → "four orders of magnitude
below the naive 10¹²" ✓ (fair rounding).

---

## 6. Practice questions and complete solutions

**Solution 1.** (a) n(n−1)/2 = 499,500 at n=1000 ✓, and the limit (n(n−1)/2)/n² → ½ ✓.
(b) exactly 10n, Θ(n) ✓. (c) **see finding 002.**
(d) n calls to `sorted` on length n → Θ(n² log n) ✓.
The base-change constant 1/log₂3 = **0.6309298** → "0.6309" ✓.

**Solution 2.** (a) (4n³+100n²)/n³ = 4 + 100/n → 4, Θ(n³) ✓; 4n³ = 100n² at n = **25** ✓.
(b) n log n / n = log n → ∞, Ω(n) and not O(n) ✓.
(c) √n/log n → ∞ ✓; at n=10⁶, √n = **1000**, log₂n = **19.93** ✓.
(d) (2/3)ⁿ → 0, so 2ⁿ = O(3ⁿ) not Θ(3ⁿ) ✓.

**Solution 3.** Best 1, worst n, average (n+1)/2; at n=1000 → 1 / 1,000 / **500.5** ✓.
(c) absent target collapses all three to n ✓ — and the observation that this is why the membership
benchmark used `miss = -1` is correct and consistent with the block-2 code ✓.

**Solution 4.** Simulated the capacity sequence directly. Capacities copied from:
1,2,4,8,16,32,64,128,256,512, final capacity 1024.
(a) **10** reallocations ✓; ⌈log₂1000⌉ = **10** ✓.
(b) total copies **1023** = 2¹⁰−1 ✓.
(c) 1023 < 2n = 2000 ✓; the bound Σ₀ᵏ2ⁱ = 2^{k+1}−1 < 2n follows from 2ᵏ < n ✓, and +n writes → <3n ✓.
(d) fixed increment 100 at n=1000: 100+200+…+1000 = **5,500** ✓;
100·(n/100)(n/100+1)/2 ≈ n²/200 ✓; at n=10⁶ that is **5×10⁹** ✓;
5×10⁹ / 2×10⁶ = **2,500** ✓.

**Solution 5.** (a) Θ(n+m) with a set, Θ(nm) with a list ✓.
(b) fixed-size-10 min-heap, Θ(log 10) per op → Θ(n) time, Θ(1) space ✓ (a min-heap of size 10 is
the correct structure for the *ten largest*) ✓.
(c) Θ(m log m + n log m); `merge_asof` requires both frames sorted on the key ✓.
(d) `Counter`/`defaultdict(int)`, Θ(n) time, Θ(v) space ✓.
(e) `deque` Θ(1) at both ends; a list gives Θ(1) only at the right ✓.

**Solution 6.** (a) 19.6/1.2 = **16.33333** ✓; ln 16.3333 = **2.79321** → "2.793" ✓;
ln 4 = **1.38629** → "1.386" ✓; p = **2.014874** → "2.015" ✓.
(b) 100^2.014874 = **10,708.96** → the page's "10^{4.0298} = 10709" ✓;
1.2 × 10,708.96 = **12,850.75 s** → "12,851" ✓; /3600 = **3.5697 h** → "3.57 hours" ✓;
with p = 2: 12,000 s = **3.3333 h** → "3.3 hours" ✓.
(c) the three named defects are all genuine (see finding 004 on `DataFrame.append`).
(d) c = 1.2×10⁻⁴ s/row → t(10⁶) = **120 s** ✓; 12,850.75/120 = **107.09** → "about 107" ✓;
speed-up = n/10⁴ ✓ (algebra checked); 3.5697 h / 10 = **21.4 minutes** → "21 minutes" ✓.

*Borderline, judged acceptable and not reported:* the closing clause of Solution 6(d), "[a machine
ten times faster] would have to be bought again at every doubling of the data". Under quadratic
growth a doubling costs 4×, so a 10× machine survives log₄10 = **1.66** doublings, not 1. The
sentence overstates the treadmill by ~1.7× but is directionally correct and clearly rhetorical;
its point (hardware does not close an asymptotic gap) is sound.

---

## 7. Quiz — independently solved

Quiz id `y1-data-structures-and-algorithms-l01-check`, 5 questions.
I worked each from the stem alone before reading `answer` or `explain`.
**Disagreements with the stored key: 0 of 5.**

| # | type | my independent answer | stored | agree? | explanation internally consistent? |
|---|---|---|---|---|---|
| 1 | mc | index 0, Θ(n²) | 0 | ✓ | ✓ — and I verified the explain's claim that *all four options are literally true*: Θ(n²) ✓, O(n³) ✓, Θ(3n²) ✓ (Θ(3n²) and Θ(n²) are the same class, so the statement is true but non-standard, exactly as the explain says), Ω(n) ✓ |
| 2 | numeric | 499,500 | 499,500 (tol 1) | ✓ | ✓ — Σ_{i=0}^{999}(999−i) = 999·1000/2; the named distractors are also right: 10⁶ = n², 999,000 = n(n−1) |
| 3 | mc | index 0, Θ(nm) + set fix | 0 | ✓ | ✓ — nm = 10⁵·10⁵ = **10¹⁰** as stated; the rebuttal of the "sort it" distractor (sorting gives Θ(log m) binary search, and `in` would not use it) is correct |
| 4 | numeric | 1,023 | 1,023 (tol 1) | ✓ | ✓ — all four sub-numbers recomputed: 2¹⁰−1 = 1023, 2n = 2000, 100+…+1000 = **5,500**, n²/200 at 10⁶ = **5×10⁹** |
| 5 | mc | index 0, p ≈ 2.015 → quadratic | 0 | ✓ | ✓ — 16.3333 = 4^p, p = 2.0149; "about 3.6 hours" (3.57 ✓) and "about 120 seconds" (120 ✓) both agree with Solution 6 |

Structural checks on the JSON: parses cleanly; every `patterns` array has the same length as its
`choices` array; the pattern slot at each correct index is `null` in all three mc questions
(so a correct answer cannot accrue a mistake pattern); both numeric questions carry a `pattern`
and a `tolerance`.

**Cross-checked and judged sound:** in Q3 the distractor at index 3 opens with "Θ(n²)", which is
numerically true here because n = m = 10⁵. It is nonetheless unambiguously wrong as an answer,
because the question asks "what is the complexity, **and what is the fix**?" and its fix
("sort id_list, which makes membership Θ(1)") is false — and the `explain` rebuts precisely that
half. Option 0 is also strictly better on the lesson's own standard of naming n and m separately.
Not a defect.

**On the raw `<` at line 656** (`2^{k+1}-1 < 2n` inside Q4's `explain`): this is correct as
written and must not be "fixed". Inside `<script type="application/json">` the HTML parser does not
decode character references, so `&lt;` there would survive into the JSON string literally and be
rendered by KaTeX as the four characters `&lt;`. `quiz.js:131` inserts `explain` via innerHTML, and
`<` followed by a space is not a tag start, so the raw character survives to KaTeX correctly.
The raw form is also the platform-majority convention (39 quiz blocks raw vs 8 entity-escaped).
The `&lt;` / `&gt;` inside the body-level `$$…$$` and `\(…\)` maths (lines 59, 61, 62, 66, 67, 187)
is the FIX-01 convention and is correct there.

---

## 8. Conceptual claims audited (no defect found)

- Formal O/Ω/Θ definitions (lines 59–62): correct, with the existential constants and the
  "for all n ≥ n₀" quantifier stated properly.
- Limit test (lines 63–69): all five bullets correct, and properly hedged by "Suppose
  L = lim … **exists** in [0,∞]" — the oscillating-ratio case is not silently assumed away.
- Amortised definition (line 72): correctly stated as a worst-case guarantee **about sequences**,
  and line 190 correctly distinguishes it from an average over random inputs and warns that it says
  nothing about individual latency. This is a common textbook error and the page avoids it.
- Doubling argument (lines 186–188): the index bookkeeping "resizes at 1,2,…,2ᵏ where 2ᵏ < n ≤ 2^{k+1}"
  is consistent with Solution 4 and with the arithmetic (n=1000 → k=9 → 10 resizes → 1023 copies).
- Recurrences (lines 194–200): T(n)=T(n/2)+1, T(1)=1 → 1+log₂n ✓; T(n)=2T(n/2)+n, T(1)=0 → n log₂n ✓
  (the two base cases differ, but each is the one that makes its own closed form exact).
  At n=2²⁰: 20 levels × 1,048,576 = **2.097×10⁷** ✓; n² = **1.0995×10¹²** ✓; ratio **52,429** →
  "about fifty thousand" ✓.
- Master-theorem sketch (line 200): both instantiations correct (n^{log₂1}=1 ties f=1 → log n;
  n^{log₂2}=n ties f=n → n log n), and it is explicitly flagged as "in outline" with the formal
  statement deferred — so the omitted regularity/polynomial-separation conditions are not a defect.
- Case analysis (line 182): quicksort Θ(n log n) average / Θ(n²) worst on sorted input with a naive
  pivot ✓; hash lookup Θ(1) average / Θ(n) worst under total collision, and the hash-flooding DoS
  reference is a real attack class ✓.
- 2¹⁰⁰ = **1.2677×10³⁰** → "≈1.27×10³⁰" ✓. Growth hierarchy at line 160 is correctly ordered ✓.
- Binomial tree O(N²) nodes ✓ and Monte-Carlo error 1/√m ✓ (line 35).
- Decision checklist (lines 520–530): all nine items correct, including the heap Θ(log n) vs rescan
  Θ(n) contrast and the 80 GB memory stop-check.
- "Pairwise distance **or covariance** matrix on 100,000 observations" (line 216): checked and
  judged sound. Read as the sample covariance of *variables* this would be dimensionally wrong, but
  the sentence's own conclusion names kernel methods and hierarchical clustering, for which the
  n×n Gram/covariance matrix over observations is exactly the standard object. Not reported.
- Interview explanation (line 669): every quantitative claim in it re-derived above; no new numbers.

---

## 9. Tooling / structural checks

- All 9 internal hrefs resolve on disk (`exponents-logs.html`, the log-linearisation lesson,
  `python.html`, `sequences-series.html`, the module hub, `plan.html`, `projects.html`,
  `assets/favicon.svg`, `css/main.css`).
- `data-readiness-lesson`, `data-lesson-complete` and the quiz `id` all use the stem
  `y1-data-structures-and-algorithms-l01`, which is registered in `data/generated.js:3852`.
- All four mistake-pattern ids used (`code-syntax`, `conditions-ignored`, `notation-misread`,
  `algebra-slip`) exist in `data/mistake-patterns.js`.
- All five code blocks unescape to syntactically valid Python and execute without error; the
  `&gt;`/`&lt;` inside `<pre><code>` are format specifiers and comparison operators and unescape
  correctly.

---

## 10. Findings

### B-y1-dsa-lesson-001 — medium — confirmed-defect
**String concatenation in a loop is asserted to be Θ(n²) without the CPython qualification; the
claim is false in the exact case the lesson poses.**

Locations (four, plus one back-reference):
- line 78: "String concatenation in a loop rebuilds the string each time, so it is \(O(n^2)\) in total."
- line 189: "the same argument explains why `str += piece` in a loop is quadratic while `"".join(pieces)` is linear."
- line 259 (Checkpoint 2 solution (c)): "Python strings are immutable, so `text + line` builds a new string and copies everything accumulated so far: the \(k\)-th concatenation copies \(\Theta(k)\) characters and the total is \(\Theta(n^2)\) in the number of lines."
- line 535 (Common mistakes): "`text = text + line` in a loop (strings are immutable, so each concatenation copies everything so far) … Every one of these turns \(\Theta(n)\) into \(\Theta(n^2)\)."
- line 622 back-references it ("quadratic for the same reason string concatenation is").

**Evidence.** I applied the lesson's own prescribed test (fit log t against log n) to the lesson's
own claim, on CPython 3.14, accumulating a 36-character line into a local variable inside a
function, over n from 50,000 to 800,000 (a 16× range):

| form | times (s) at n = 50k/100k/200k/400k/800k | ratios on doubling | fitted p |
|---|---|---|---|
| `text = text + line` | 0.001255, 0.002547, 0.005280, 0.010481, 0.020502 | 2.03, 2.07, 1.99, 1.96 | **1.010** |
| `text += line` | 0.001201, 0.002538, 0.005129, 0.010251, 0.021119 | 2.11, 2.02, 2.00, 2.06 | **1.029** |
| `"".join(parts)` | 0.000718, 0.001393, 0.002836, 0.005840, 0.011820 | 1.94, 2.04, 2.06, 2.02 | **1.015** |

Page predicts p = 2 for the first two; measured p = **1.01** and **1.03**. `join` is faster only by
a constant factor (~1.75×), not by a growth class.

The claim *is* correct when CPython's in-place unicode-append optimisation does not apply. Same
machine, same loop, target changed from a function-local to a module global or an attribute:

| target | ratios on doubling | fitted p |
|---|---|---|
| module global `text = text + line` | 3.33, 3.68, 4.03 | **1.875** |
| attribute `b.text = b.text + line` | 3.89, 4.09, 4.48 | **2.050** |
| local, but a second reference retained each pass | 5.60, 4.65 | quadratic |

So the mechanism the page describes is real, but CPython resizes in place when the accumulator is a
local with refcount 1 — which is precisely how Checkpoint 2(c) frames it ("a colleague builds a
report with `text = text + line` inside the same loop").

**Why it matters.** The lesson's central methodological claim is "verify rather than believe … a
routine you predicted to be linear that fits p ≈ 2 contains a scan you did not account for". A
learner who applies that method to this page's string claim measures the opposite of what the page
predicts, which undermines the method the page is teaching. The practical advice (use `join`) is
unaffected and remains correct.

**Proposed fix (requires judgement — not applied):** qualify rather than delete. E.g. at line 259,
after "…is \(\Theta(n^2)\) in the number of lines.", add a sentence such as: "CPython adds a caveat:
when the accumulator is a plain local variable holding the only reference to the string, the
interpreter resizes it in place and the loop measures linear — but the guarantee evaporates the
moment the target is an attribute, a global, or a second reference exists, and it does not hold in
other implementations, so `\"\".join(pieces)` remains the correct habit." Lines 78, 189 and 535 need
a shorter hedge ("in general", "unless CPython's in-place append applies"). Because there are four
sites and the wording choice changes what the passage teaches, this should get a second opinion.
`fixIsObvious: false`.

---

### B-y1-dsa-lesson-002 — low — confirmed-defect
**Solution 1(c) gives ⌊log₃ n⌋ as the *exact* pass count for `while k > 1: k //= 3`; it undercounts
by one for about half of all n.**

Location: line 578 — "Each pass divides \(k\) by 3, so the number of passes is the number of times
\(n\) can be divided by 3 before reaching 1, which is \(\lfloor\log_3 n\rfloor\)."
Practice question 1 (line 563) explicitly asks for "the **exact** operation count", and parts (a)
and (b) do give exact counts (n(n−1)/2 and 10n), so ⌊log₃ n⌋ is offered in the same register.

**Evidence.** Simulating the loop for every n in [2, 20000]:
- ⌊log₃ n⌋ disagrees with the true pass count for **9,842 of 19,999 values (49.2 %)**, always
  undercounting by exactly 1.
- Concrete: n = 20 → the loop runs 20→6→2→0, **3 passes**, but ⌊log₃ 20⌋ = **2**.
  n = 2000 → 2000→666→222→74→24→8→2→0, **7 passes**, but ⌊log₃ 2000⌋ = **6**.
- The exact closed form under floor division is ⌊log₃(n/2)⌋ + 1 (0 mismatches over the same range
  bar one boundary value). ⌈log₃ n⌉ is also wrong (10,149 mismatches).
- The failure is structural: floor division sends 2 → 0, so the sequence never lands on 1 for
  n ∈ [2·3ʲ, 3^{j+1}).

**Contrast, and why this is a genuine slip rather than a convention.** The same claim for base 2 in
Checkpoint 1(c) — "the number of halvings from n to 1 is ⌊log₂ n⌋" — is **exactly right**: 0
mismatches over all n in [2, 200000]. The base-2 statement appears to have been generalised to base
3 without re-checking, and the generalisation does not hold.

The Θ(log n) class, and the base-irrelevance argument that follows it, are both correct and
unaffected.

**Proposed fix (requires judgement — not applied):** the minimal honest repair is to stop calling it
exact, e.g. replace "which is \(\lfloor\log_3 n\rfloor\)" with "which is \(\log_3 n\) to within one
pass (exactly \(\lfloor\log_3(n/2)\rfloor + 1\) under integer division)". Note that the obvious
patch ⌊log₃ n⌋+1 is *also* wrong (it over-counts at n = 100, where the loop runs 4 times), so this
must not be applied mechanically. `fixIsObvious: false`.

---

### B-y1-dsa-lesson-003 — low — optional-improvement
**"10⁸ basic operations per second — a realistic order of magnitude for interpreted Python" is
about 4× optimistic, and is contradicted by the page's own timing data.**

Location: line 161.

**Evidence.** The page's own block-1 output times `alg_quadratic`, a pure-Python double loop with
one comparison in the body. Dividing its inner-iteration count n(n−1)/2 by the printed seconds:

| n | inner iterations | printed seconds | implied Python-level ops/s |
|---|---|---|---|
| 500 | 124,750 | 0.004512 | 2.765×10⁷ |
| 1000 | 499,500 | 0.018938 | 2.638×10⁷ |
| 2000 | 1,999,000 | 0.075081 | 2.662×10⁷ |
| 4000 | 7,998,000 | 0.303072 | 2.639×10⁷ |

So the authoring machine ran **2.6×10⁷** interpreted operations per second, not 10⁸. (My faster
machine: 5.0×10⁷.) The 10⁸ figure is right for a C-level inner loop — the block-2 list scan
measures ≈1.7×10⁸ element comparisons/s — but not for the "basic operations" of interpreted
Python that the sentence names.

Consequence: the headline "2.78 hours" for 10¹² operations would be ≈10.5 hours at the rate the
page itself measures. The pedagogical point (the gap between n log n and n² is unbridgeable by
hardware) is completely unaffected, and 10⁸ vs 2.6×10⁷ is inside one order of magnitude, so this
is offered as an improvement rather than an error.

**Proposed fix (not applied):** either soften the parenthetical to "…a convenient round figure;
interpreted Python is nearer 10⁷ per second and compiled inner loops nearer 10⁸", or keep 10⁸ and
drop the "for interpreted Python" attribution. `fixIsObvious: false`.

---

### B-y1-dsa-lesson-004 — low — optional-improvement
**`DataFrame.append` was removed in pandas 2.0 and does not exist in the environment this platform
runs against.**

Location: line 622 (Solution 6(c)) — "A third candidate worth checking is repeated
`DataFrame.append` or `pd.concat` inside a loop…".

**Evidence.** `pandas.__version__` here is **3.0.5**; `hasattr(pd.DataFrame, 'append')` returns
**False**. The method was deprecated in pandas 1.4 and removed in 2.0. A learner who tries it gets
`AttributeError`. The `pd.concat`-in-a-loop half of the claim is correct and still current, as is
the quadratic diagnosis.

**Proposed fix (not applied):** either drop `DataFrame.append` or mark it historical, e.g.
"repeated `pd.concat` inside a loop (or `DataFrame.append`, removed in pandas 2.0)". Judgement is
needed on whether the owner wants the historical reference retained for reading legacy code, hence
`fixIsObvious: false`.

---

### B-y1-dsa-lesson-005 — low — optional-improvement
**The over-allocation panel labels the initial length-0 reading as a growth event, and the prose
repeats it, so the panel appears to show seven reallocations where CPython performed six.**

Locations: line 396 (expected output) — "  length   0:    56 bytes  <- the list grew here";
line 405 (prose) — "The reported object size jumps at lengths 0, 1, 5, 9, 17, 25, 33 — the points
where CPython reallocated".

**Evidence.** An empty CPython list has `ob_item == NULL` and `allocated == 0`; `sys.getsizeof([])`
= 56 bytes is the bare object header with **no** item array allocated. The first line is printed
only because `prev` is initialised to `None`, so the `size != prev` test fires on the very first
reading. The genuine reallocations are at lengths 1, 5, 9, 17, 25, 33 — **six** of them, to
capacities 4, 8, 16, 24, 32, 40 (verified by hand against CPython's
`new_allocated = (newsize + (newsize>>3) + 6) & ~3`, and by execution: my run reproduces the panel
byte for byte).

Everything else in that panel and its commentary is correct, including the 1.125 growth factor.

**Proposed fix (not applied):** either seed `prev = sys.getsizeof(out)` before the loop and
re-generate the expected output, or leave the code alone and amend the prose to "jumps at lengths 1,
5, 9, 17, 25, 33 (the 56-byte line is the empty list's starting size, before any item array is
allocated)". Because the first option changes the code block *and* the stored expected output, and
the second changes what the passage says, `fixIsObvious: false`.

---

## 11. Verdict

The page is sound. Five hundred-odd individual numbers, five executed code blocks, three tables,
three checkpoints, six worked solutions and five quiz keys were recomputed independently, and
everything reproduced except the items in §10 — of which only **B-y1-dsa-lesson-001** would teach
the learner something that a measurement contradicts. The quiz is fully correct: my independent
answers matched all five stored keys, and every explanation agrees with its own stem and with its
own arithmetic.
