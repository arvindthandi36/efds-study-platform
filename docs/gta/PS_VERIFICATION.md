# BUSI40002 Probability and Statistics — independent verification (wave 2)

Date: 2026-12-19. Independent verifier: adversarial audit of the 13 PS fixes recorded in
`docs/gta/PS_FIXES_APPLIED.md` against the extracted evidence in
`/private/tmp/claude-501/s/587272773773/scratchpad/gta/pdf-text/` (prefix `ps-`) and the Issue
Register. This verifier edited nothing; all corrections are returned to the orchestrator as
exact string replacements. Scripts used for recomputation live in
`/private/tmp/claude-501/s/587272773773/scratchpad/scripts/` and were run with `python3 -I`.

## 1. Blind-solve audit — 27/27 agree

Every newly authored question was solved independently and every numeric claim recomputed from
scratch (exact rational arithmetic or closed form; the CLT claim by full convolution).

**Procedural note, recorded for honesty:** for the two mocks, the mark schemes came into view in
the same read as the stems (they share source lines), so those ten questions were not solved
cold; every number in them was nevertheless recomputed from first principles and cross-checked
by script, including the exact discrete distribution behind two sanity-check claims. The 17
other questions were solved before their stored solutions were read.

| Item | Independent result | Stored | Verdict |
|---|---|---|---|
| Midterm mock Q1 (30 tokens, 8 gold) | 4/15; C(8,6)/C(30,6) = 28/593,775 ≈ 4.7e−5; C(8,2)C(22,4)/C(30,6) ≈ 0.3449, hypergeometric; C(6,2)(8/30)²(22/30)⁴ ≈ 0.3085, binomial | same | ✓ |
| Midterm mock Q2 (fair die + loaded die ½/1/10) | 1/3; 5/36; P(fair|two sixes) = 1/10 | same | ✓ |
| Midterm mock Q3 | E[X(X−1)] = σ²+µ²−µ; Poisson Var = λ | same | ✓ |
| Midterm mock Q4 (U(2,6)) | f = ¼; E = 4; E[X²] = 52/3; (E[X])² = 16; Var = 4/3 = (b−a)²/12; E[1/X] = ln3/4 ≈ 0.2747 > 0.25, Jensen | same | ✓ |
| Final mock Q1 (0.95/0.9/0.8/0.6) | E = 3.25; Var = 0.5375; P(X>0) = 0.9996; P(X=2) = 0.1324; full distribution 0.0004/0.0134/0.1324/0.4434/0.4104 sums to 1 and reproduces E and Var (enumerated exactly) | same | ✓ |
| Final mock Q2 (48 spins U{1..8}) | µ = 4.5, σ² = 5.25; SE = 0.3307; z = ±1.51; P ≈ 0.86896; exact P(192≤S≤240) = 0.877065 by convolution — the quoted "0.8771" is right | same | ✓ |
| Final mock Q3 (U,V,W iid N(0,1)) | 0.86638·0.68268·0.95450 = 0.5645; E[(2U−V+W)²] = 6; P(U+2V≤3W) = ½ via N(0,14) | same | ✓ |
| Final mock Q4 (randomised trial length) | (A1)/(A2)/(A3) exactly as ps-slides10 p15-16 states them; C07 routed (within-pair dependence ≠ violation; restriction narrows generalisation only) | same | ✓ |
| Final mock Q5 (N on {1..12}) | E[X] = E[Y] = 1/3; P(both) = 1/12 ≠ 1/9, dependent; Cov = −1/36; Var(X+Y) = 7/18; E[(X+Y)²] = 5/6 (confirmed by direct enumeration) | same | ✓ |
| Final mock Q6 (triangle (0,0),(2,0),(0,1)) | f = 1; f_X = 1−x/2; E = 2/3; Var = 2/9; X|Y=½ ~ U(0,1), E = ½, Var = 1/12, labelled conditional | same | ✓ |
| L07 practice Q1 | SE = 12; t = 25/12 ≈ 2.0833, reject; p = 0.0375; CI (821.48, 868.52) | same | ✓ |
| L07 practice Q2 | SE = √1.22 = 1.104536; t = 2.1729, reject; p = 0.0300; CI (0.2351, 4.5649) | same | ✓ |
| L07 practice Q3 | 0.02018; 0.59970; 0.61708; 0.90824 | same | ✓ |
| L07 practice Q4 | Type I, 0.05; 1−0.95²⁰ = 0.641514; fail-to-reject vocabulary | same | ✓ |
| L07 practice Q5 | SE = 0.15; t = 1.4 < 1.645, fail to reject; 1.28 = 10% one-sided; CI (−0.084, 0.504) ∋ 0 | same | ✓ (one wording defect in (c), see §4) |
| L07 quiz ×6 | 2.0; fail-to-reject vocabulary; 1.1045; 0.64108; 5.494; duality (0 out → reject; −1 in → fail) | same | ✓ |
| L01 practice Q7 (insurance/Jensen) | E[L] = 9; EU = 9.5; √91 = 9.539392 > 9.5; CE = 90.25; π_max = 9.75 = 9 + 0.75 risk premium | same | ✓ |
| L02 practice Q7 (U(1,5), E[1/X]) | ln5/4 = 0.402359 > 1/3, Jensen; divergence on [0,5] | same | ✓ |
| L03 practice Q7 (triangle (0,0),(4,0),(0,2)) | f = ¼; f_X = (4−x)/8, integrates to 1; E = 4/3; Var = 8/9; X|Y=1 ~ U(0,2), E = 1, Var = 1/3 | same | ✓ |
| fc L01 practice Q6 | 4!·11!/15! = 1/C(15,4) = 1/1365; C(5,2)C(9,4)/C(14,6) | same | ✓ |
| fc qbank ×2 | 3!·6!/9! = 1/C(9,3) = 1/84; C(5,2)C(9,4)/C(14,6) = 60/143 ≈ 0.4196 | same | ✓ |

Also recomputed and correct (not counted in the 27): the L07 checkpoint (SE = 0.25, t = 2.4,
p = 0.0164, CI (2.11, 3.09)); the L07 central worked example (Var(d̂) = 0.176643, SE = 0.420289,
t = −2.1414, p = 0.0324, CI (−1.7238, −0.0762)); the one-sided section (t = 2.0, p = 0.02275);
the L02 Pareto section (all moment thresholds, α = 3/1.5/0.5 cases, median 2^{1/3} = 1.259921)
and its checkpoint (5/3; 4^{−2.5} = 1/32; Var = 20/9); the L03 worked section (mass 1, f_X = 4x³,
f_{Y|X} = 2y/x² on [0,x], E = 2x/3, Var = x²/18); every quoted Φ value against the true normal
cdf (Φ(2.08) = 0.98124, Φ(2.17) = 0.98500, Φ(2.05) = 0.97982, Φ(−1.33) = 0.09176, Φ(−0.67) =
0.25143, Φ(1.24) = 0.89251, Φ(2.4) = 0.99180, Φ(2.14) = 0.98382, Φ(1.51) = 0.93448, etc.); the
five base-bank conversions; a 10-item sample of the 55 qbank conversions (Poisson 6.25/0.8839;
exponential 0.2/median 3.4657; OLS 1 and 10; R² = 0.50/se 0.3536; vol ±17.46%; EL £9.45m with
band £7.45m–£11.45m; Chebyshev survey 12,500; MSE divisor table 0.500/0.360/0.333 at n = 5;
2401; 576); mark-totals of both mocks (40 and 60, parts summing to 10 per question).

## 2. Copyright audit — clean

Eighteen distinctive new phrases (custody box/bearer tokens, prize wheel, trading venues,
certainty equivalent, trade tickets, review panel, onboarding, warehouses, slippage, streaming
free trial, card issuer, pension consultancy, fulfilment, etc.) were grepped against all 57
evidence files: zero hits. Genre-by-genre comparison against the real papers:

- **Mock midterm vs practice midterm:** Q1 cards→tokens (different counts, different parts);
  Q2 is the mandated pick-then-repeat genre — same (a)(b)(c) skeleton as the real two-coins
  question but a different device (die), different success probabilities (fair 1/6 vs ½;
  loaded ½ vs 1/10) and different answers throughout (1/3, 5/36, 1/10 vs 3/10, 13/100, 25/26).
  Closest call in the batch; judged fresh-in-the-same-genre, which hard rule 1 requires.
  Q3 proves a different identity; Q4 instantiates the real paper's symbolic U(a,b) with
  concrete 2,6 and adds a Jensen part.
- **Mock final vs practice final:** one-for-one genre mirror as the brief claims. Q1 shares
  three of four round probability values with the real Q1 (0.9/0.8/0.6) but a different story,
  a different fourth value and different answers everywhere; remaining questions use fresh
  thresholds, coefficients, regions and stories.
- The ten-step workflow uses the standard statistical step names (unavoidable shared
  vocabulary) with independently worded explanations, and the lesson says so.
- The Pareto section re-parameterises (k = 1) with a fresh context; the real question's
  general αk^α/x^{α+1} was not reproduced.
- Short attributed quotations ("probability density (mass) function (pdf or pmf)", "allowed
  but not necessary", "maximum likelihood, if time allows", the never-accept rule) are
  dialect documentation with attribution — within the platform's own convention.

## 3. Fidelity spot-checks — 11 checked, 10 hold, 1 fails

Confirmed against the evidence: the three OLS assumptions incl. fourth moments of u AND X
(ps-slides10 p15-16); "You NEVER accepta null" (ps-week9_class); critical values 1.645/1.28/1.96
and "small sample size - OPTIONAL" (ps-slides09); final-paper aids (two-hour, two A4 double-sided
pages, calculator, normal table; ps-problem-sets-and-exam-qs p14); midterm aids (one A4 page;
"Calculator is allowed but not necessary" on the 2023-headed paper; "College approved calculator"
on the 2024 paper; strict show-your-work on both); the symbolic-counting instruction (both
papers); "law of iterated expectations (LIE)" (PS9; ps-week10_class writes "ILIEI"); pdf-for-
discrete (ps-slides03; "its pdf p(k)" in the PS3 solution); core texts LM 6e/SW 4e with "Any
earlier version works just as well" and Blitzstein supplementary (ps-syllabus); week-1 tutorial
"Practice with integration (IBP and double integrals)"; practice-midterm Q4 is indeed symbolic
U(a,b) with E(1/X), as lesson 2's new solution claims; binomial annotation on the November-2024
midterm (ps-midterm-2024-tutorial).

**Failure:** the week-4 tutorial plan reads "THURS 7th Nov. No tutorials (WEEK 5)" and "THURS
14th Nov. Mid-term questions (answers (WEEK 6)". The midterm was sat Wednesday 6 November. So
the midterm-week tutorial was cancelled and the tutorial AFTER the midterm reviewed the paper.
The hub's "the tutorial before the midterm runs as exam Q&A" has the direction backwards
(defect returned). Related numbering note: the hub's week-by-week table anchors itself on the
delivered sequence (midterm after a session-5 review), under which testing is session 9 and
regression sessions 10–11 (decks 9/10/11 confirm) — but its 10–11 and 12–13 rows describe the
syllabus-numbered topics instead, sending a week-10 learner to the wrong lesson (two row
defects returned). The lesson-7 banner's "sits with session 11" cites the syllabus list, which
does name session 11 "Hypothesis testing and confidence intervals" — that phrasing is left
alone.

## 4. Defects returned (besides the fidelity ones above)

1. Hub assessment section: "the 2024 paper leaned on binomial recognition ... alongside a
   two-stage Bayes calculation, a moment-identity proof and a continuous-density workout" —
   the sat 2024 paper is visible only to Q1 plus the tutor's binomial annotation; the three
   other genres come from the published practice paper. Rewritten to attribute each correctly.
2. Hub week-by-week intro: the maths toolkit (IBP, double integrals) is drilled by the week-1
   TUTORIAL, not by session 1's lecture (slides01 has no integration content).
3. Lesson 7, Solution 5(c): "the one-sided test at 5% pairs with a 90% two-sided interval's
   upper reading" — the pairing for H₁: µ>0 is with the interval's LOWER endpoint (reject iff
   0 falls below x̄ − 1.645·SE). Corrected.
4. Lesson 7, quiz item 2's explain: one raw `<` inside maths in an HTML file (`|1.2|<1.96`),
   against hard rule 4 and the file's own `&lt;` usage two lines up. (The JS data files'
   long-standing convention tolerates raw `<` before digits; those are left as found, matching
   wave-1 practice.)

## 5. Mechanics — pass

No `type: "mc"` and no `choices:` remain anywhere in the three converted PS files (verified by
executing them under jsc with a window shim: 60 bank questions, types {numeric: 10, short: 50};
both mocks registered; l07 registered with officialTopics; all five base items converted). All
six edited JS files parse and execute. All quiz JSON blocks parse. Tag balance holds in all
nine edited/new HTML files. KaTeX delimiters are exclusively `$$...$$`/`\(...\)` in new content;
no single-`$` or `\[` introduced. New prose is British English throughout. All ten
officialTopics slugs exist on the hub checklist. `git diff --name-only HEAD` touches no
forbidden file (no data/generated.js, data/assessments.js, data/coverage.js,
docs/coverage-overrides.json, data/term-position.js, tools/, js/). The 55 pre-existing
multiple-choice items in `module-fc-probability.qbank.js` are outside this wave's PS scope and
are noted here for a future fc wave.

## 6. Honesty — pass with the corrections above

The mock briefs state the even-marks convention and its reason (real papers print no
per-question marks); the alignment report's evidence truncations are respected (no claims about
PS6–PS9 official solutions or the sat midterms' unseen questions, after the §4 correction);
enrichment labels consistently say "not examined in the 2024-25 evidence" rather than "not
examinable"; D01/D02/C02/C05/C06/C07 routings all verified present in the new content.

## 7. Label upgrades

Having verified every new question, this verifier returned defects swapping the pending labels
for "independently verified December 2026 (docs/gta/PS_VERIFICATION.md)" on: both mock briefs,
the lesson-07 banner, the three lesson practice Q7s, fc-probability lesson 1's Q6, and the two
verified worked sections (lesson 2 Pareto; lesson 3 conditional densities). These upgrades
assume the orchestrator applies defects 3 and 4 of §4 (both inside lesson 7) in the same pass.
Hub factual-claim labels (assessment section, week-by-week, textbooks, dialect notes) are left
"pending" since several of those blocks are being edited by this round's defects.

**Reminder for the orchestrator:** `tools/build.py` has not been run by the fixer or this
verifier; `data/generated.js`/`data/assessments.js` still need the central rebuild for l07 and
the new items to surface in generated-data-driven views.
