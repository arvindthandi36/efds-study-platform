# A6 fixes — scope: financial-engineering

All five briefed defects applied. No other lines, files or defects touched.
`tools/build.py` was NOT run (per orchestrator instruction); `data/generated.js` and
`data/assessments.js` were NOT edited.

---

## A6-FINANC-001 — applied

**File:** `/Users/arvindthandi/efds-study-platform/content/year-3/financial-engineering-and-stochastic-calculus/lesson-02-conditional-expectation-martingales.html` (lines 535–537)

Three unique replacements (each anchor matched exactly once before editing, `grep -F -c` = 1).

(1) line 535
- old: `0.36\times1375.4832+0.48\times16.2006+0.16\times477.4225=495.173953+7.776300+76.387600`
- new: `0.36\times1375.4827+0.48\times16.2006+0.16\times477.4225=495.173756+7.776300+76.387600`

(2) line 536
- old: `0.36\times1030.5306+0.48\times0.9506+0.16\times718.2225=370.991025+0.456300+114.915600`
- new: `0.36\times1029.6077+0.48\times0.9506+0.16\times720.9225=370.658756+0.456300+115.347600`

(3) line 537
- old: `0.36\times640.0490+0.48\times60.2129+0.16\times1128.1626=230.417640+28.902180+180.506025`
- new: `0.36\times640.0900+0.48\times60.2564+0.16\times1131.4814=230.432400+28.923075+181.037025`

**Verification.** Re-read lines 535–537; bytes are exactly as intended. Independently
recomputed with `decimal` (prec 50) from the page's own premises (values 152.0875 /
119.025 / 93.15, probabilities 0.36 / 0.48 / 0.16):

| c | squares (4 dp) | products (6 dp) | sum |
|---|---|---|---|
| 115 | 1375.4827, 16.2006, 477.4225 | 495.173756, 7.776300, 76.387600 | 579.337656 |
| 120 | 1029.6077, 0.9506, 720.9225 | 370.658756, 0.456300, 115.347600 | 486.462656 |
| 126.7875 | 640.0900, 60.2564, 1131.4814 | 230.432400, 28.923075, 181.037025 | 440.392500 |

Every new printed term now sums to the (unchanged, already-correct) stated total.
Single-backslash `\(` / `\times` HTML form preserved; totals, the c=125 / c=110 figures,
ids and structure untouched.

---

## A6-FINANC-002 — applied

**File:** `/Users/arvindthandi/efds-study-platform/content/year-3/financial-engineering-and-stochastic-calculus/lesson-02-conditional-expectation-martingales.html` (line 413)

- old: `\(0.2704\times0.931949=0.252039\)`
- new: `\(0.2704\times0.931949=0.251999\)`

**Verification.** `grep -o '0.2704\times0.931949=0.[0-9]*'` now returns
`0.2704\times0.931949=0.251999`; `grep -c '0.252039'` over the file returns 0. The
"up to the rounding of the printed figures" clause, the em dashes (U+2014) elsewhere in
the line, and the surrounding `9.388250-9.136251=0.251999` figures were left alone.
Independent check: 0.2704 × 0.931949 = 0.2519990096 → 0.251999 at 6 dp.

---

## A6-FINANC-003 — applied

**File:** `/Users/arvindthandi/efds-study-platform/content/year-3/financial-engineering-and-stochastic-calculus/lesson-01-no-arbitrage-replication-binomial.html`
(quiz `…-l01-check`, Q5 `explain`; was line 543, now line 544 after the FINANC-005 insertion)

- old (literal on-disk bytes): `answering 30 prices \\(V_0 - F/R\\)`
- new: `answering 13.20 prices \\(V_0 - F/R\\)`

**Verification.** Anchor matched exactly once before editing. After the edit,
`grep -c 'answering 30'` = 0 and the line reads
`answering 13.20 prices \\(V_0 - F/R\\), which is a forward rather than an option and ignores limited liability.`
The double-backslash JSON-literal form is preserved. `"answer": 19.85`,
`"tolerance": 0.02` and `"pattern": "conditions-ignored"` are unchanged (lines 541–543).
The embedded `application/json` quiz block still parses with `json.loads` (1 block,
keys `id`, `title`, `questions`). Independent check: 120 − 110/1.03 = 13.203883… → 13.20.

---

## A6-FINANC-004 — applied

**File:** `/Users/arvindthandi/efds-study-platform/data/parts/module-y3-financial-engineering-and-stochastic-calculus.qbank.js` (line 319, antithetic-variates `explain`)

- old (literal on-disk bytes): `A linear payoff has \\(\\rho = -1\\) and the technique removes the variance entirely.`
- new: `A payoff linear in the driving shock has \\(\\rho = -1\\) and the technique removes the variance entirely; a forward is linear in \\(S_T\\) but not in \\(Z\\), so under geometric Brownian motion it gives \\(\\rho = -e^{-\\sigma^2 T}\\), which at the lesson's \\(\\sigma = 0.30\\) and \\(T = 0.75\\) is \\(-0.934728\\) — an efficiency of \\(15.32\\), large but finite.`

**Verification.** Anchor matched exactly once. Re-read line 319; bytes as intended.
The dash is U+2014 (em dash), matching the brief's bytes. All LaTeX escapes use the
double-backslash JS-string form. Independent arithmetic: `-exp(-0.09*0.75)` =
−0.9347277206160275 → −0.934728 at the file's 6-dp house style; `1/(1-exp(-0.0675))` =
15.3204393877127 → 15.32. `answer: 0` untouched. No raw `<` introduced (the single `<`
on the line is the pre-existing `\\(\\rho<0\\)`).

Structural sanity check on the whole file (string/comment-aware scanner): no unterminated
string at EOF, and `{}` / `[]` / `()` all balance at 0. Line 319 contains exactly two `"`
characters (the delimiters) and no escaped `\"`. Line count unchanged (1-for-1 replacement).

`tools/build.py` was deliberately NOT run — the orchestrator runs it once at the end, at
which point `data/generated.js` will pick up this string.

---

## A6-FINANC-005 — applied

**File:** `/Users/arvindthandi/efds-study-platform/content/year-3/financial-engineering-and-stochastic-calculus/lesson-01-no-arbitrage-replication-binomial.html` (BLOCK 5 expected-output, line 354)

- old: `  P(up) = 0.80: 'price' = 12.307692   replication cost = 8.205128   arbitrage profit = 4.102564</pre>`
- new (two lines; two leading spaces on the appended line, `</pre>` moved to its end):

```
  P(up) = 0.80: 'price' = 12.307692   replication cost = 8.205128   arbitrage profit = 4.102564
  physical expected stock return = +7.0000%, risk-free = +4.0000%</pre>
```

**Verification.** Re-read lines 350–356: the `<pre class="expected-output">` block now
ends with the appended line immediately followed by `</pre>`, preserving the block's
no-trailing-newline style. The appended text matches BLOCK 5's final `print` (line 349)
under its own inputs: (0.6×100 + 0.4×64)/80 − 1 = 0.07 → `+7.0000%`, and R − 1 = 0.04 →
`+4.0000%`. Diff for this file is +2/−1 lines; no other line altered.

---

## OBSERVATIONS (noticed, NOT fixed)

1. `data/parts/module-y3-financial-engineering-and-stochastic-calculus.qbank.js` line 319
   contains a pre-existing raw `<` inside a LaTeX span in the same `explain` string:
   `\\(\\rho<0\\)` (and a matching `\\(\\rho>0\\)`). This predates my edit and is outside
   the brief, so I left it exactly as found. If the KaTeX/`innerHTML` rendering path is
   sensitive to raw `<` in question `explain` strings (the FIX-01 class of issue referenced
   elsewhere in the brief), this line would be a candidate — flagging only, not fixed.

2. `git diff --stat` at the time of my verification showed edits in ~19 other files
   outside my scope (other A6 scopes running concurrently). None of them were touched by
   me; my diff is confined to the three files listed above (lesson-01 +3/−2, lesson-02
   +4/−4, qbank.js +1/−1).
