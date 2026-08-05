# Stage B — fixes applied, scope 9

All five defects in `fixspecs/scope-9.md` were applied as specified (6 edits across 3 files).
No source file outside the brief was touched; `data/generated.js`, `data/assessments.js` and
`tools/build.py` were not run or modified.

---

## B-y2h-1b-001 — `content/year-2/operations-research.html` (2 edits)

**Edit 1 of 2 — line 105 (key definition box, Lesson 1)**

OLD:
```
        <p><strong>Linear programme (standard form).</strong> Choose \(\mathbf{x}\in\mathbb{R}^n\) to maximise ...
```
NEW:
```
        <p><strong>Linear programme (canonical maximisation form).</strong> Choose \(\mathbf{x}\in\mathbb{R}^n\) to maximise ...
```
(Only the parenthetical label changed; the remainder of the sentence is byte-identical.)

**Edit 2 of 2 — line 280 (formula summary table row)**

OLD:
```
          <tr><td>LP standard form</td><td>\(\max\;\mathbf{c}^{\top}\mathbf{x}\) s.t. \(A\mathbf{x}\leq\mathbf{b}\), \(\mathbf{x}\geq\mathbf{0}\)</td><td>minimisation and \(\geq\)/\(=\) constraints convert by sign flips and slack variables</td></tr>
```
NEW:
```
          <tr><td>LP canonical maximisation form</td><td>\(\max\;\mathbf{c}^{\top}\mathbf{x}\) s.t. \(A\mathbf{x}\leq\mathbf{b}\), \(\mathbf{x}\geq\mathbf{0}\)</td><td>minimisation and \(\geq\)/\(=\) constraints convert by sign flips; slack variables then give the standard (equality) form</td></tr>
```

**Verification:** both anchors grepped as exactly 1 occurrence before editing. Post-edit `sed -n '105p;280p'`
confirms the new bytes, single-backslash `\(` KaTeX form preserved throughout, `\top` / `\leq` / `\geq`
macros untouched, `<td>` cell count unchanged (3 per row).

---

## B-y2h-1b-002 — `content/year-2/operations-research.html`, line 95

OLD:
```
      <p class="muted">The three lessons below cover the most load-bearing topics: LP formulation and the geometry the Simplex algorithm exploits, Lagrange multipliers, and dynamic programming. Integer programming, branch-and-bound and the application areas are summarised in the definitions and formula sections; study them in the Imperial course or the textbooks listed below before ticking them.</p>
```
NEW:
```
      <p class="muted">The three mini-lessons below are quick-revision summaries of three load-bearing topics: LP formulation and the geometry the Simplex algorithm exploits, Lagrange multipliers, and dynamic programming. Integer programming and branch-and-bound are covered in full by the third lesson in the roster above, and Monte Carlo simulation is developed in the newsvendor case study lower down. The application areas are only sketched here; study them in the Imperial course or the textbooks listed below before ticking them.</p>
```

**Verification:** anchor unique (1 occurrence). Post-edit re-read confirms exact bytes. I also
confirmed the two factual claims the new sentence makes, so the fix does not introduce a fresh
inaccuracy: line 44 of the same file links
`operations-research/lesson-03-integer-programming.html` titled "3. Integer programming and
branch-and-bound", and line 350 is `<h2>Applied case study: Monte Carlo for a stocking decision
(the newsvendor)</h2>` (also announced at line 50). `class="muted"` and the `<p>` wrapper are
unchanged.

---

## B-y2h-1b-003 — `content/year-2/operations-research.html`, line 119

OLD:
```
pivots to the adjacent vertex that improves fastest,
```
NEW:
```
pivots to an improving adjacent vertex,
```

**Verification:** anchor unique (1 occurrence). Post-edit line 119 reads "... and if so pivots to an
improving adjacent vertex, repeating until no improvement exists." The em dashes (U+2014) later in
the same sentence and the surrounding `<em>basic feasible solution</em>` markup are untouched.

---

## B-y3h-2-001 — `content/year-3/advanced-machine-learning.html`, line 142

OLD:
```
UCB1 nearly halves it by concentrating exploration where uncertainty remains.
```
NEW:
```
UCB1 nearly halves it here by concentrating exploration where uncertainty remains — but that is one draw, not a verdict: averaged over many seeds UCB1's regret at \(T = 10{,}000\) is actually the higher of the two, because a gap this small keeps its exploration bonus probing the weak arm longer than \(\varepsilon\)-greedy's fixed 10% does.
```

**Verification:** anchor unique (1 occurrence). Post-edit re-read confirms the new bytes. Character
audit of line 142: the only non-ASCII codepoint on the line is U+2014 (em dash), matching the page's
existing style; apostrophes are ASCII `'`, as in the pre-existing "\(\varepsilon\)-greedy's" on the
same line. Single-backslash `\(...\)` used (HTML context, not a JS/JSON string), consistent with the
neighbouring `\(T\)` and `\(\varepsilon\)`. The following sentence ("Doubling \(T\) roughly doubles
... linear versus logarithmic in action.") was deliberately retained — the second reviewer verified
it is sound. `<p>` open/close balance for the file is 51/51.

---

## B-y3h-2-002 — `content/year-3/advanced-machine-learning.html`, line 226

OLD:
```
suppose the reward for reaching the goal were paid not on arrival but as 10 <em>per period</em> for remaining in an absorbing state 4 forever.
```
NEW:
```
suppose the reward for reaching the goal were paid not as a single 10 on arrival but as 10 <em>per period</em> for remaining in an absorbing state 4 forever, the first payment landing on arrival.
```

**Verification:** anchor unique (1 occurrence). Post-edit line 226 confirmed; `<em>per period</em>`
preserved intact, `<li>...</li>` wrapper and the trailing "Using the geometric series, compute
\(V^*(4)\) with \(\gamma = 0.9\), and the new \(Q^*(3, \text{right})\)." are unchanged. `<em>`
open/close balance for the file is 44/44. Solution 2 (line 235, `Q^*(3,right) = 10 + 0.9 × 100 =
100`) now agrees with the stem rather than contradicting it; the solution itself was not edited, per
the brief.

---

## B-y3h-2-003 — `content/year-3/derivatives-and-structured-products.html`, line 289

OLD:
```
            "answer": 80.80, "tolerance": 0.02,
```
NEW:
```
            "answer": 80.80, "tolerance": 0.005,
```

**Verification:** anchor unique (1 occurrence). The `answer` value, the `"pattern":
"compounding-convention"` line and the `explain` string (including its double-backslash `\\(`
KaTeX form) are untouched. The embedded `<script type="application/json">` block re-parses cleanly:

```
python3 -c "json.loads(block)"  ->  1 block, 5 questions, q1: numeric 80.8 tol 0.005 pattern compounding-convention
```

Grader behaviour re-checked against `js/quiz.js:118` (`Math.abs(val - q.answer) <= tol`):

- correct continuous answer `80*exp(0.01) = 80.804013`, `|80.804013 - 80.80| = 0.004013 <= 0.005` → still accepted
- named distractor `80*(1.04)**0.25 = 80.788273`, `|80.788273 - 80.80| = 0.011727 > 0.005` → now rejected, so the `compounding-convention` pattern fires

---

## Post-edit whole-file checks

| File | JSON quiz blocks parse | `<em>` balance | `<p>` balance |
|---|---|---|---|
| `content/year-2/operations-research.html` | 1 block, 5 questions — OK | 30/30 | 65/65 |
| `content/year-3/advanced-machine-learning.html` | 1 block, 5 questions — OK | 44/44 | 51/51 |
| `content/year-3/derivatives-and-structured-products.html` | 1 block, 5 questions — OK | 19/19 | n/a (unchanged prose) |

No element ids, hrefs, file names, quiz `answer` indices, `choices` lengths or `patterns` tags were
altered. The one numeric change (`tolerance` 0.02 → 0.005) is the defect named in B-y3h-2-003.

---

## OBSERVATIONS (noticed, NOT fixed)

1. **`content/year-2/operations-research.html` line 92 / line 54 — application-areas checklist item
   has no teaching anywhere on the platform.** The checklist offers a tickable topic
   `y2-operations-research/or-applications` ("Applications: revenue management, portfolio
   optimisation, ad auctions") and line 54 promises "Applications run from airline revenue
   management through portfolio construction to online-advertising auctions", but the module's five
   lesson files contain no treatment of revenue management or ad auctions (this matches the second
   reviewer's grep, which I did not repeat exhaustively). The B-y2h-1b-002 fix keeps routing the
   learner outside the platform for these, which is honest, but the checklist item remains
   effectively untickable from platform material alone. Out of scope — no edit made.

2. **`content/year-3/advanced-machine-learning.html` lines ~140-141 — the single-seed
   `expected-output` block is now annotated but still headline-framed.** The prose fix (B-y3h-2-001)
   correctly qualifies the comparison, but the `<pre class="expected-output">` block still presents
   `eps-greedy 109.0` vs `UCB1 60.7` as the module's canonical bandit result. A learner skimming the
   code block alone would still take the unrepresentative draw as the lesson. Any remedy (changing
   the seed, averaging over seeds, or labelling the block) would change verified code output and was
   not authorised by the brief. Out of scope — no edit made.

3. **`content/year-2/operations-research.html` line 119 — "Degeneracy and cycling are handled by
   pivoting rules; the details belong to the Imperial lectures".** This is the same class of stale
   routing note that B-y2h-1b-002 fixed one paragraph earlier: lesson 2
   (`lesson-02-simplex-and-duality.html`) exists on this page's roster and covers the tableau and
   pivoting. I did not verify whether it treats degeneracy/cycling specifically, and the brief names
   only the "improves fastest" clause on this line, so no edit was made. Flagging for a future pass.
