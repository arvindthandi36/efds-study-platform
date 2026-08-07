# Evaluation report — scope: ml (Job G4, BUSI50003 Machine Learning)

Evaluator: read-only review of recovery-branch draft vs main, 2026-08-07.

## Files in scope

| File | Draft change | Verdict |
|---|---|---|
| content/year-2/machine-learning.html | +200 lines: rewrites 2 paragraphs, adds checklist provenance note, adds Core lessons 4–8, 6 formula-table rows, 3 quiz questions | **LAND_WITH_FIXES** (3 fixes, 1 optional nit) |
| content/year-2/machine-learning/lesson-02-penalised-regression-cv.html | 1 paragraph edited: post-selection pointer now targets hub Core lesson 8 | **DEPENDS** (on the hub draft; land together) |

No changes to data/parts/module-y2-machine-learning.lessons.js — correct, since no new lesson *files* are added; the roster still lists exactly lessons 1–5, matching the five files on disk.

## 1. Completeness

- Draft hub file ends cleanly (`</html>`, all sections complete, no truncation).
- HTML tag balance verified with a python `html.parser` walker for both files: **no unclosed tags, no stray closers**.
- The single `<script type="application/json">` quiz block parses as JSON (8 questions: 5 pre-existing + 3 new).
- Claimed content exists: the intro says "five further core lessons (4–8 below)" and "all eight core lessons" — Core lessons 4, 5, 6, 7, 8 are all present in full (Intuition / Formal treatment / Worked example(s) / Practice questions / Solutions each). The known "claims lessons that don't exist" failure mode does NOT occur here.
- Hub diff hunks (verified by independent diff of main vs draft): lines 51 and 55 rewritten, provenance note inserted after checklist, Core lessons 4–8 inserted before "Key definitions", 6 formula rows, 3 quiz questions. Nothing else touched. Lesson-02 draft differs from main in exactly one paragraph (line 518).

## 2. Curriculum mapping

- The provenance note quotes the five published bullets. Checked character-for-character against docs/repair/research-y2.md §BUSI50003 (lines 294–299): **all five verbatim quotes match exactly**, including "Penalized" (US spelling) and punctuation. "five bullets naming roughly seventeen items… p.33" matches the research doc ("5 bullets, ~17 named items", "#16 p.33") and officialProvenance (`publishedContentItems: 5`, handbookLocation p.33).
- officialProvenance says all 13 recorded slugs are official_exact, `slugsWithNoSupportInOfficialText: "None."` — consistent with the draft's "no row lacks support in the published list".
- Per-section provenance claims verified: NN in bullet 2 ✓, SGD in bullet 1 ✓, "dimension reduction, factor analysis" in bullet 3 ✓, "matrix completion" in bullet 3 ✓, "Model selection and inference after model selection." = full bullet 4 ✓.
- Coverage-claims audit of the checklist note ("rows 1–3, 5, 6, 8 and 13, plus… have full dedicated-lesson treatment"):
  - row 1 curse: lesson-01 has an `<h2>The curse of dimensionality</h2>` section with worked distance-concentration computations ✓
  - row 2/3/5: lessons 1–2 ✓; row 6 trees: lesson 4 ✓; row 13: lesson 5 ✓
  - coordinate-descent half of row 4: lesson-02 implements coordinate descent (6 mentions, runnable code) ✓
  - row 8 kNN: lesson-03 has a full `<h2>` section computing kNN by hand (borderline — lesson-03 itself calls kNN "the contrast rather than the main subject", and the deeper kNN treatment is hub Core lesson 3; defensible, not an overstatement I would block on)
- All new sections carry the required "Authored in the August 2026 repair batch; pending independent verification" label ✓. New coverage is not claimed as full-lesson depth; the note explicitly says "core-lesson depth on this page" — no overstatement.
- Minor nit (optional fix 4): Core lesson 7's provenance says "Imperial's fifth Module Content bullet, verbatim:" then quotes only the bullet's first sentence ("An introduction to bandit problems and reinforcement learning."). The excerpt is verbatim, but the full bullet has a second sentence ("Application of these methods to economic analysis.") — quoted correctly in the checklist note. Suggest "the first sentence of Imperial's fifth Module Content bullet, verbatim:".

## 3. Correctness — every number recomputed (python3, first principles)

61 scripted scalar checks + 4 numerical integrations + 1 verbatim code-block run. **59/61 items clean; 2 defects.**

- Core lesson 4 (all ✓): WE1 z1=1, z2=1, ŷ=1.5, params 6+3=9; WE2 forward z=2, L=9; gradients −6/−12/−12/−6; η=0.05 update v=w=1.6, b=0.3, new z=3.5, ŷ=5.6, loss 0.36; η=0.1 gives v=w=2.2, b=0.6, ŷ=11.0, loss 36; Sol1 z=(−3,−2), ŷ=0.5, 3–4–1 params 16+5=21; Sol2 gradient −8, β′=0.9.
- Core lesson 5 (all ✓): [[5,2],[2,5]] eigenvalues 7,3; eigenvectors (1,1)/√2, (1,−1)/√2; Σ(1,1)ᵀ=(7,7)ᵀ; share 70%. Sol1 [[6,2],[2,3]]: char poly λ²−9λ+14, λ=7,2; direction (2,1)/√5; Σ(2,1)ᵀ=(14,7)ᵀ; share 7/9≈77.8%.
- Core lesson 6: worked example ✓ (completion (6,9), rank-1 exact, 7 observed entries, unique). **Practice Q1 DEFECTIVE — see Fix 1.**
- Core lesson 7: WE(a) P(A)=0.95, reward 0.685, regret 0.015 ✓; WE(b) ln100=4.6052, bonuses 0.2262/0.6786, indices 0.8462/1.2286, B chosen ✓; Sol1 0.85/0.84/0.06, uniform 0.7/0.2, ratio 3.33 ("more than three times") ✓; Sol2 ln190=5.2470, indices 0.8615/0.7791, A chosen ✓ — **but one sentence in Sol2 is factually wrong, see Fix 2.**
- Core lesson 8: E[max of k N(0,1)] by numerical integration = 0.5642, 0.8463, 1.1630, 1.5388 for k=2,3,5,10 — matches claimed 0.56/0.85/1.16/1.54 and the "1.539" theory line ✓. Sol1: 2Φ(2.1)−1=0.9643 ✓ (given value is correct); 0.9643²⁰=0.483 (20·ln0.9643=−0.7271≈−0.7274 as printed, e⁻⁰·⁷²⁷=0.4833); answer 0.517 ✓.
- New runnable code block (winner's-curse simulation): executed verbatim; output matches the `expected-output` block **byte-for-byte** including spacing: `1.538 SEs` / `-0.001 SEs` / `theory for the maximum of 10 nulls      : 1.539 SEs`.
- New formula-table rows: parameter count (p+1)m+m+1 ✓; ε-greedy 2-arm identity (1−ε/2)q_best+(ε/2)q_other ✓ (algebraically equals 1−ε+ε/2 exploit form); UCB index ✓; winner's-curse row values ✓.

### Defects found

**Fix 1 (CONFIRMED, must fix before landing) — Core lesson 6, practice question 1 + its solution are mutually inconsistent.**
The stated observed entries `[[4,?,2],[6,3,?],[?,2,1]]` admit **no rank-1 completion**: columns 1 and 3 force u₂/u₃ = (6/4)/(1/2) = 3, but column 2's observed entries force u₂/u₃ = 3/2. The printed solution's "completed" matrix [[4,4,2],[6,6,3],[2,2,1]] is rank 1 but has entry (2,2)=6, **contradicting the observed value 3 given in the question**. Verified numerically.
*Exact fix:* in the question, change the matrix's (2,2) entry from 3 to 6 — old fragment `\begin{pmatrix}4&amp;?&amp;2\\6&amp;3&amp;?\\?&amp;2&amp;1\end{pmatrix}` → new `\begin{pmatrix}4&amp;?&amp;2\\6&amp;6&amp;?\\?&amp;2&amp;1\end{pmatrix}`. With that one change the entire printed solution (M12=4, M23=3, M31=2, both verification routes, uniqueness claim) is correct as written — verified numerically.

**Fix 2 (CONFIRMED wording error) — Core lesson 7, solution 2, final parenthetical.**
"(Both bonuses grew slightly with t — ln t rose — but B's fell relative to A's because n(B) grew tenfold.)" is false: A's bonus grew 0.2262→0.2415, but B's bonus fell **absolutely** (0.6786→0.2291), not merely relative to A's.
*Exact fix:* replace with "(A's bonus grew slightly — \(\ln t\) rose while \(n(A)\) was unchanged — but B's collapsed from 0.6786 to 0.2291 because \(n(B)\) grew tenfold.)"

**Fix 3 (stale sentence the draft should have updated) — Verified free resources, ISLR line (draft line 619).**
"chapters 2, 5 and 6 cover this page's three core lessons in depth" — the page now has eight core lessons; ISLR chs. 2/5/6 map only to Core lessons 1–3.
*Exact fix:* old fragment "cover this page's three core lessons in depth" → new "cover this page's first three core lessons in depth".

**Optional nit 4** — CL7 provenance "Imperial's fifth Module Content bullet, verbatim:" → "the first sentence of Imperial's fifth Module Content bullet, verbatim:". Also cosmetic: quiz title ("…validation and neighbours") and the "Content: reviewed" badge predate the new sections; neither blocks landing (new sections carry their own pending-verification labels).

## 4. Blind quiz solves (3 new questions)

Protocol note: full-file reading (required by check 1) preceded the solves; answers were nonetheless recomputed independently from the stems by script.

| Q | Stem | My answer | Stored | Agree |
|---|---|---|---|---|
| q6 numeric | ReLU forward pass at (2,1): z₁=2, z₂=0 → h=(2,0), ŷ=2+0−0.5 | 1.5 | 1.5 (tol .001) | ✓ |
| q7 mc | PC1 of [[5,2],[2,5]] | choice 0 ((1,1)/√2, 70%) | 0 | ✓ |
| q8 numeric | ε-greedy, q=(0.9,0.3), ε=0.4 | 0.8·0.9+0.2·0.3=0.78 | 0.78 (tol .001) | ✓ |

3/3 agree. MC hygiene: all 4 MC questions have patterns length == choices length (4), `null` at the correct index, answers in range; MC answer positions across the quiz are [2,1,2,0] — varied. Explanations for q6–q8 recomputed and correct (q6's z₂=0 kink case handled correctly; q8's regret 0.12 correct).

## 5. Links + IDs

- `operations-research/lesson-05-dynamic-programming-bellman.html` (from hub, Core lesson 7 ×2) → content/year-2/operations-research/lesson-05-dynamic-programming-bellman.html — **exists on current main**; no dependency on any other draft.
- `machine-learning/lesson-02-penalised-regression-cv.html`, `machine-learning/lesson-05-ml-for-economic-analysis.html` (Core lesson 8) — exist on main ✓.
- lesson-02's `../machine-learning.html` — exists; but the sentence's claim ("Core lesson 8, covering the winner's curse and sample splitting") is true only after the hub draft lands — hence lesson-02 verdict DEPENDS on the hub file. The description of Core lesson 8's content is accurate against the draft hub.
- Pre-existing links (projects, sources, assessments, subject pages) untouched.
- IDs: no new lesson files, no new quiz ids, no new topic slugs. Quiz id `y2-machine-learning-quiz` already in docs/id-baseline.json (existing quiz extended in place — no collision). All mistake-pattern slugs used in new content (`algebra-slip`, `sign-error`, `probability-misinterpretation`, `conditions-ignored`, `units-scaling`, `data-leakage`) exist in data/mistake-patterns.js.

## 6. Brief conformance

Brief: "smallest sufficient repair for any PUBLISHED item at mention-only/absent — expect mostly substantive hub sections or explicit cross-module mappings."

Delivered: substantive hub core-lesson sections for every published item previously at mention-only/absent depth — neural networks + SGD (CL4), dimension reduction + factor analysis (CL5), matrix completion (CL6), bandits + intro RL (CL7, with an explicit labelled cross-module mapping to Operations Research lesson 5 for the Bellman/DP machinery), inference after model selection (CL8). Plus: formula-table rows, 3 quiz questions extending the existing quiz, honest non-uniform-coverage statement in the overview, provenance note under the checklist, and the lesson-02 cross-reference the brief asked to verify (verified accurate).

Undone vs brief: nothing material. Two internal-consistency touch-ups the author missed are listed as Fixes 2–3; the one substantive error is Fix 1. The author's job produced no report (session killed) — this document substitutes.

## Proposed coverage overrides (if landed with fixes)

- y2-machine-learning/neural-networks → status: covered-hub; hubEvidence: "Core lesson 4: worked forward pass, one SGD step by hand, parameter counts, quiz q6"; note: authored Aug 2026 repair batch, pending independent verification
- y2-machine-learning/gradient-descent-methods → status: covered; lessons: [lesson-02 (coordinate descent)]; hubEvidence: "Core lesson 4 (SGD update, learning-rate divergence demo)"
- y2-machine-learning/dimension-reduction-factor-analysis → status: covered-hub; hubEvidence: "Core lesson 5: PCA eigendecomposition by hand, factor model Σ=ΛΛᵀ+Ψ, quiz q7"
- y2-machine-learning/matrix-completion → status: covered-hub; hubEvidence: "Core lesson 6: rank-1 completion by hand, nuclear-norm relaxation, missing-not-at-random caveat"; note: land only with Fix 1 applied
- y2-machine-learning/bandits-and-reinforcement-learning → status: covered-hub; hubEvidence: "Core lesson 7: ε-greedy and UCB computed; explicit cross-module mapping to y2-operations-research lesson-05 (Bellman/DP); quiz q8"
- y2-machine-learning/model-selection-and-inference → status: covered; lessons: [lesson-02 (selection), lesson-05 (cross-fitting)]; hubEvidence: "Core lesson 8: winner's-curse expectation values verified, sample-splitting protocol, verified simulation"

## Arithmetic ledger

61 scripted scalar checks run, 0 numerical mismatches; 4 numerical integrations (E[max k nulls]) all match claims; 1 verbatim code run matches expected output byte-for-byte; 3 quiz solves agree. **2 non-numeric-mismatch defects**: (1) matrix-completion practice Q1 data admits no rank-1 completion and its solution contradicts the given data — the only substantive error in the draft; (2) one false sentence in CL7 Sol2 ("Both bonuses grew"). Everything else checked clean.
