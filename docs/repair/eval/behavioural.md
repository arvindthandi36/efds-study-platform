# Draft evaluation — scope: behavioural (Job G8 behavioural portion)

**Draft file:** `content/year-3/behavioural-and-experimental-insights.html` (hub; the only file in this scope — the recovery snapshot contains no lessons.js, coverage, or docs diff for this module)
**Diff:** 138-line unified diff, net +93 lines (350 → 443); verified `main + diff == draft` byte-for-byte with `patch -p1` on a scratch copy.
**Brief (verbatim):** "behavioural 4/5/1 of 10; behavioural's loss-aversion slug has specific provenance notes — check the research report and honour them."
**Evidence sources:** `docs/repair/research-y3-econ-b.md` §5 (BUSI60047, handbook p36); `data/curriculum-research.json` → curriculum.years[2].modules[4].officialProvenance; `docs/id-baseline.json`; `docs/coverage-overrides.json`; `data/coverage.js`.

**Verdict: LAND_WITH_FIXES** — three exact fixes, all in the one file. The draft is honest, well-provenanced, and closes exactly the gaps the coverage map records (4 substantively taught / 5 partial / 1 uncovered = "4/5/1 of 10"), but one worked-example passage about the certainty effect contains an arithmetically false claim repeated in a quiz explanation, and one rounding is off in the last digit.

---

## 1. Completeness — PASS

- Custom `html.parser` walk: **0 tag mismatches, 0 unclosed tags**, file ends `</html>`, no truncation. Final section ("Where this module sits") complete with footer/scripts identical to main.
- The single `<script type="application/json">` quiz block **parses**: id `y3-behavioural-and-experimental-insights-quiz` (pre-existing, updating its own quiz — not a collision), 8 questions (5 existing + 3 new).
- **No phantom-content claims.** The checklist paragraph claims "Core lessons 4–6 were added in the August 2026 repair batch so that each of Imperial's six named topics now has hub teaching" — all three sections exist in the draft, and the six-topic mapping verifies: prospect theory→L1, time inconsistency/self-control→L2 (as "present bias", flagged), social preferences→L3, behavioural decision theory→L4 (new), mental accounting→L5 (new), reciprocity→L6 (new). This mirrors the already-landed G7 house pattern (cf. development-economics.html line 70).
- Three-way lesson consistency: N/A — the draft adds hub-internal sections, no lesson files, no registry change needed. `data/parts/module-y3-behavioural-and-experimental-insights.js` untouched (correctly — its single "overview" lesson entry still points at this hub page).
- The pyrunner block and its expected-output `<pre>` are unchanged from main; re-run anyway — output matches all five printed lines exactly.

## 2. Curriculum mapping / provenance — PASS (this is the draft's strongest suit)

- **Verbatim quote check:** the checklist-provenance paragraph quotes Imperial's Module Content sentence ("Topics will include: behavioural decision theory, … economics and finance.") — **exact match** (whitespace-normalised) against research-y3-econ-b.md §5.2.
- **Loss-aversion slug notes honoured** (the brief's specific instruction): the draft states the `Loss aversion and reference dependence` row "has no anchor in any official text… neither phrase appears anywhere in the handbook or specification (grep-verified in the August 2026 research pass)… platform-derived, not published" — matches §5.3.1 and officialProvenance.topics.slugsWithNoSupportInOfficialText precisely, including the "defensible derivation" hedge.
- §5.3.2 honoured: notes "present bias" (L2's title) is the literature's label, Imperial's term is "time inconsistency and self-control".
- §5.3.3 honoured: `Interpreting experimental evidence` row attributed to published LO3, not the content sentence.
- §5.3.4 / §4.3.1 honoured: assessment paragraph rewritten from "A written examination carries 70%" to 'the handbook prints simply *"70% Examination"*, so the format and duration are not published, and "written" would be this platform's assumption' — and the project-format "typically" is flagged as platform guidance. Correct per handbook evidence (BUSI60049 shows Imperial writes "written" when it means it).
- §5.2 honoured: "the rudiments of behavioural and experimental economics" quoted correctly (present in research doc across a line-wrap); "no prerequisites are published, so the predecessor modules above are editorial" matches.
- Topic-count honesty: "six named topics plus two method clauses, expressly non-exhaustive ('will include'). The ten rows below are this platform's decomposition." — no overstatement anywhere; per-lesson ordinals check out (BDT = 1st, mental accounting = 3rd, reciprocity = 5th named topic).
- **Labels:** all three new sections carry "Authored in the August 2026 repair batch (G8); pending independent verification" — identical style to landed G7 sections in advanced-macroeconomics.html / development-economics.html.
- Cross-reference verified: L5's provenance claim "The problem set's question 2 assesses this topic with the theatre-ticket experiment; the worked example below is deliberately different" — TRUE: `ps-y3-behavioural-and-experimental-insights` Q2 (7 marks) is the theatre-ticket/lost-cash question; the draft's hedonic-editing example is disjoint.

## 3. Correctness — 45 claims recomputed from first principles; 2 defects

Script: `scratchpad/checks/arithmetic.py` (α=β=0.88, λ=2.25, γ=0.61 per TK92, matching Lesson 1).

**Verified correct (selection; all at claimed precision unless noted):**
- L4 weighting: w(0.89)=0.698804→0.6988 ✓; 1−w(0.89)=0.3012 ✓; w(0.11)=0.1952 ✓; w(0.10)=0.1863 ✓; w(0.11)−w(0.10)=0.008896→0.0089 ✓; ratio 33.86≈"thirty-four-fold" (arithmetic of the ratio itself ✓ — but see Defect A for why the comparison is invalid).
- L4 Allais algebra: A≻B ⇔ 0.11u(1)>0.10u(5); D≻C ⇔ reverse; exact contradiction for every u ✓ (1−0.89=0.11 ✓). Practice solution restates it correctly ✓.
- L5 hedonic editing: v(60)=36.71 ✓, v(40)=25.69 ✓, sum 62.40 ✓, v(100)=57.54 ✓, gap 4.86 ✓; v(−60)=−82.60 ✓, v(−40)=−57.81 ✓, sum −140.404→−140.40 ✓, v(−100)=−129.47 ✓; v(−80)=−106.390→−106.39 ✓, v(100)+v(−80)=−48.846→−48.85 ✓, v(20)=13.96 ✓.
- L5 Solution 1: v(30)=19.95 ✓, v(20)=13.96 ✓, sum 33.91 ✓, v(50)=31.27 ✓, diff 2.6396→2.64 ✓.
- L5 Solution 2: v(10)=7.5858→7.59 ✓, sum −121.888→−121.89 ✓, v(−90)=−118.009→−118.01 ✓, integration less painful ✓ (folk rule genuinely fails at these parameters ✓).
- L6 trust game: r*=2s from Fehr–Schmidt guilt (dU/dr = −1+2β; equalising r*=(4s)/2=2s) ✓ symbolically; full-send both £20 ✓; expected payoff 10+s(2p−1) ✓; p=0.6,s=10 → £12 ✓; practice s=8,β=0.7: r*=16, both £18, surplus £16=2s ✓; p=0.4 → £8.40<£10 ✓; "£20 achievable surplus from full send" = 2×10 ✓.
- New quiz numerics: Q7 answer 2.64 (exact 2.6396, tol 0.02) ✓ and its explain figures ✓; Q6 explain inequalities ✓.
- Assessment 70+30=100 ✓.

**Defect A (correctness, two locations — the serious one).** Core lesson 4, worked-example paragraph: *"the step from probability 0.89 to 1 is treated as far more significant than the step from 0.10 to 0.11, though both are moves of 0.01"* — **false**: 0.89→1 is a move of **0.11**, not 0.01. The follow-on comparison of 1−w(0.89)=0.3012 (an 0.11-sized step) with w(0.11)−w(0.10)=0.0089 (an 0.01-sized step) as "the same-sized probability change" is therefore invalid, and "**a thirty-four-fold difference**" is an artefact of comparing unequal steps. The honest equal-step version uses win probabilities (B wins something w.p. 0.99 vs A's 1.00; D 0.10 vs C 0.11 — both moves of 0.01): 1−w(0.99)=0.0884 vs w(0.11)−w(0.10)=0.0089, **roughly ten-fold** (exact ratio 9.94). The error is repeated in quiz Q6's explain ("the same 0.01 of probability is felt 34 times more strongly"). The individually printed w-values are all correct; only the pairing is wrong. The lesson's core (the algebraic contradiction) is unaffected, and Q6's answer key is unaffected.

**Defect B (rounding).** Core lesson 5, Solution 2: "the marginal relief of shrinking the loss from £100 to £90 (**11.47** units)" — exact 129.473986 − 118.009216 = **11.4648**, i.e. **11.46** (also 129.47−118.01=11.46 from the displayed figures). Conclusion unaffected (11.46 > 7.59).

Qualitative citations spot-checked and sound: Berg–Dickhaut–McCabe trust game (both endowed, tripled send), Thaler–Johnson house money, Fehr–Kirchsteiger–Riedl gift exchange, Akerlof gift-exchange model, TK anchoring wheel, Odean 1999 overconfidence/disposition.

## 4. Blind quiz solves — 3 new questions, 3/3 agree

(Stems+choices extracted by script; solves derived independently from the stems, though note the full file had necessarily been read during the completeness pass.)
- **Q6** (Allais MC): my solve — the pair violates EU for every u (0.11u(1)>0.10u(5) and its reverse); risk aversion cannot rescue; pattern survives real incentives → choice **0**. Stored: 0. **Agree.**
- **Q7** (numeric): v(30)+v(20)−v(50) = 19.9465+13.9607−31.2675 = **2.6396** → 2.64. Stored: 2.64 ± 0.02. **Agree.**
- **Q8** (trust-game MC): backward-induction "always a mistake" false vs equalisers; one-shot anonymity kills the repetition story; conditionality separates reciprocity from altruism → choice **3**. Stored: 3. **Agree.**
- Mechanics: all MC `patterns` arrays length 4 == choices length, `null` exactly at the answer index, answers in range; numeric Q7 uses singular `pattern` per house convention; pattern ids (`conditions-ignored`, `notation-misread`, `algebra-slip`) all exist in `data/mistake-patterns.js`. MC answer positions across the full quiz: 1,1,2,0,3 — varied.

## 5. Links + IDs — PASS

- href diff draft-vs-main: **no links added, none removed**. (`../../assessments.html#problem-sets` is pre-existing; its anchor is JS-generated in js/render.js:438.)
- No new ids/slugs of any kind: data-topic, data-lesson-complete, data-progress-module, data-readiness-module, data-module attribute sets all identical to main. Quiz id already in id-baseline.json quizIds (same-file update, not a collision). No dependence on any other draft landing.

## 6. Brief conformance

**Delivered:** hub teaching for the three named topics that lacked it — behavioural decision theory (incl. the heuristics-and-biases block the audit note flagged as absent: anchoring/availability/overconfidence now present), mental accounting, and reciprocity (the one `uncovered` topic); a checklist-provenance paragraph that fully honours the research doc's loss-aversion, present-bias, LO3 and prerequisite notes; the "70% written examination" over-specification fix; 3 new quiz questions; 3 new formula-summary rows; repair-batch + pending-verification labels in house style.

**Undone / left for follow-up:**
1. `docs/coverage-overrides.json` not updated and `data/coverage.js` not regenerated — if the hub lands as-is the coverage map still says mental-accounting/BDT "partially_taught" and reciprocity "uncovered". Proposed override entries are in the structured summary; regenerate with `tools/gen_coverage.py` after editing.
2. The three genuinely-partial topics stay partial (applications-economics-finance, experimental-design, interpreting-experimental-evidence): the audit's specific gaps (power/sample-size arithmetic, multiple testing) are untouched. The quoted brief portion emphasises the named-topic/provenance work, so this may have been out of scope, but no author report exists to confirm.
3. Optional polish, not blockers: the module registry lesson summary and flashcards still describe only lessons 1–3 material; `curriculum-research.json`'s saved *description* still says "present bias" (§5.3.2 targets the saved record, which this file-scope job could not edit).

## Required fixes (exact)

**Fix 1** — `content/year-3/behavioural-and-experimental-insights.html`, Core lesson 4, worked-example paragraph (draft line 189).
OLD: `the step from probability 0.89 to 1 is treated as far more significant than the step from 0.10 to 0.11, though both are moves of 0.01. Prospect theory's weighting function makes this quantitative (verified numerically): with the Tversky–Kahneman \(w(p)\) at \(\gamma = 0.61\), the drop from certainty costs \(1 - w(0.89) = 1 - 0.6988 = 0.3012\) of decision weight, while the same-sized probability change lower down moves it by only \(w(0.11) - w(0.10) = 0.1952 - 0.1863 = 0.0089\) — a thirty-four-fold difference.`
NEW: `the step from a 0.99 chance of winning something (B) to certainty (A) is treated as far more significant than the step from a 0.10 chance (D) to a 0.11 chance (C), though both are moves of 0.01. Prospect theory's weighting function makes this quantitative (verified numerically): with the Tversky–Kahneman \(w(p)\) at \(\gamma = 0.61\), the last 0.01 to certainty carries \(1 - w(0.99) = 1 - 0.9116 = 0.0884\) of decision weight, while the same-sized step lower down carries only \(w(0.11) - w(0.10) = 0.1952 - 0.1863 = 0.0089\) — roughly a ten-fold difference.`
(Verified: w(0.99)=0.911584; 1−w(0.99)=0.088416→0.0884; ratio 9.94.)

**Fix 2** — same file, quiz Q6 `explain` (draft line 342).
OLD: `The weighting function measures what drives it: \\(1-w(0.89)=0.3012\\) versus \\(w(0.11)-w(0.10)=0.0089\\) (verified numerically) — the same 0.01 of probability is felt 34 times more strongly at the certainty boundary.`
NEW: `The weighting function measures what drives it: B wins something with probability 0.99 against A's certainty, and \\(1-w(0.99)=0.0884\\) versus \\(w(0.11)-w(0.10)=0.0089\\) (verified numerically) — the same 0.01 of probability is felt roughly ten times more strongly at the certainty boundary.`

**Fix 3** — same file, Core lesson 5, Solution 2 (draft line 220).
OLD: `the marginal relief of shrinking the loss from £100 to £90 (11.47 units)`
NEW: `the marginal relief of shrinking the loss from £100 to £90 (11.46 units)`
