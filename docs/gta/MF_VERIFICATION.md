# Mathematical Foundations (BUSI40001) — Ground-Truth Alignment: Independent Verification

**Date:** 19 December 2026. **Role:** independent verifier of the GTA wave-2 fix batch recorded in
`docs/gta/MF_FIXES_APPLIED.md` against `docs/gta/MF_ALIGNMENT.md`. The verifier authored none of
the fixes and changed no platform file except this report; all corrections were returned to the
orchestrator as exact-text defects.

**Method.** Every newly authored question (39 fresh qbank items, 4 lesson-07 confidence-check
items, 6 final-mock questions, 4 midterm-mock questions = 53) was solved independently before
comparing with the stored answer/mark scheme/solution; every numeric claim in the new teaching
sections (lesson-04 OLS and rotations, lesson-01 orderings, lesson-03 subsequences/BW and
explore-conjecture-prove, lesson-07 throughout, hub Lagrange example) was recomputed from scratch
with `python3 -I`. The 64 MCQ-to-schema conversions (5 base + 55 qbank + 4 module-test) were
checked for answer correctness and schema conformity. Evidence files in
`/private/tmp/claude-501/s/587272773773/scratchpad/gta/pdf-text/` were read as untrusted,
read-only data; no formula was transcribed from them. The four data files were loaded under
`jsc` with a stub.

**Verdict: 51 of 53 blind-solved questions agree with their stored material; 2 numeric slips
found (both in mock solution/mark-scheme text, not in top-level answers); 2 freshness/copyright
near-matches found and cured by returned defects; 2 evidence-fidelity misstatements on the hub;
1 escaping nit. All platform hard rules otherwise honoured.**

---

## 1. Blind-solve results (53 new questions)

### 1.1 Fresh qbank items (39/39 agree)
Every stored answer recomputed and confirmed, including: smallest N = 3000 for 3/(n+1) < 0.001
(boundary 3/3000 = 0.001 fails strict, 3/3001 ≈ 0.0009997 passes); smallest N = 150 for
(4n+5)/(2n+1) → 2 at ε = 0.01 (3/301 ≈ 0.00997 < 0.01, 3/299 ≈ 0.01003 fails); sup{n/(n+1)} = 1
not attained; inf{(−1)ⁿ/n} = −1 attained at n = 1; inf{3 + 1/n} = 3 not attained; u_{n+1} = √(6+uₙ)
→ 3; Σ_{k≥1} 6(1/3)ᵏ = 3; sin(nπ/3) along 6k+1 → √3/2 ≈ 0.8660 and along 6k+4 → −√3/2;
(2n+cos n)/n → 2; divisibility poset on {1,2,3,4,6,9}: 15 ordered pairs (6 reflexive), 3 maximal
elements, no greatest (enumeration re-done by hand and in code; routes around register defect
MF-C01, whose {1,…,6} example has 14 pairs); contrapositive-equivalence truth table true in 4/4
rows; De Morgan 4/4; √5 irrationality, 3ⁿ ≥ 1+2n induction, subsequence-inheritance and
convergent-implies-bounded proofs all sound; S₄ = 15/16 = 0.9375.

### 1.2 Lesson-07 confidence check (4/4 agree)
Projection of (2,4,0) onto span{(1,0,1),(0,1,1)}: normal equations 2t₁+t₂=2, t₁+2t₂=4 → t=(0,2),
p=(0,2,2) (third coordinate 2), error (2,2,−2) ⊥ both spanning vectors, Pythagoras 20 = 8+12 ✓.
‖x‖² = 2 under the stated evaluation inner product ✓ (see §2 for the freshness defect on that
inner product's nodes). Axioms and U⊥-subspace proofs sound.

### 1.3 Final-exam-format mock (6 questions; 5 agree, 1 mismatch)
- A1 courier OLS: Σx=30, Σx²=220, Σy=150, Σxy=1040, det=200, β̂=(9, 3.5), fitted
  (16,23,30,37,44), residuals sum 0, prediction at 9 km = 40.5 ✓; H idempotent/symmetric algebra ✓.
- A2: critical points (±1,0); (1,0) local min f=−2, (−1,0) saddle f=2; Lagrange on xy with
  x²+y²=8: ±(2,2) λ=½ max 4, ±(2,−2) λ=−½ min −4 ✓.
- B3: |aₙ−2| = 3/(2n+1), smallest N = 150 at ε=0.01 ✓; squeeze limit 3 ✓.
- B4: peak-lemma two cases, BW assembly, sin(nπ/2) divergence via 4k+1 → 1 and 4k+3 → −1 ✓.
- B5: U = span{x,x²} ✓; ∫₀¹(x−½)dx = 0, ‖x−½‖² = 1/12 ✓; projection of (6,0,0): t=(2,2),
  p=(4,2,2), e=(2,−2,−2), 36 = 24+12 ✓.
- B6: identity a²_{n+1} = aₙ²+2+1/aₙ², induction 2n−1 ≤ aₙ² ≤ 3n ✓; **(d) MISMATCH** — from (b),
  a₁₀₀ ∈ [√199, √300] = [14.107…, 17.3205…]; the stored one-decimal bounds "14.1 ≤ a₁₀₀ ≤ 17.3"
  are invalid on the upper side (17.3 < √300 — an upper bound must round UP, to 17.4). Defect
  returned for both the mark scheme and the model solution.

### 1.4 Midterm-format mock (4 questions; 3 agree, 1 mismatch)
- Q1 (Section A, Newton for ∛5): fixed point x³ = 5 ✓, ∛5 = 1.709976 ✓; breakdown start
  −(5/2)^{1/3} ≈ −1.3572 ✓; the from-−4 orbit (−2.562500, −1.454516, −0.181885, 50.258212,
  33.506134, 22.338907, … settling at term 17 of 20) reproduced exactly ✓. **MISMATCH** in the
  from-2 orbit: true terms are 2.000000, 1.750000, **1.710884, 1.709976** (settled by the FOURTH
  term); the stored solution prints "1.711370, 1.709977, 1.709976 … settled by the fifth term".
  Also the mark scheme's illustrative from-−4 excerpt "−2.56, −1.45, −0.18, 33.5" reads as
  consecutive but skips 50.26. Defects returned for both strings.
- Q2 (three-box key puzzle): key in 1 → (T,T,T) excluded; in 2 → (F,T,F) consistent; in 3 →
  (F,F,F) excluded; box 2 ✓.
- Q3 (definitions battery, sum-law proof, decreasing+bounded-below → inf): all sound ✓.
- Q4: 2ⁿ ≥ n² from n=4 (fails at n=3: 8<9) ✓; ∏(1+k/n³) squeeze with Bernoulli bridge
  (1+1/n²)ⁿ ≤ n/(n−1) verified line by line ✓; AM–GM proof that (1+2/n)ⁿ strictly increases
  (n copies of 1+2/n plus one 1; AM = 1+2/(n+1)) ✓; limit e² ✓.

### 1.5 Conversions and teaching-section numerics (all agree)
Module test 14/14 (sup = 1; limit 2.5; perpetuity 5000; √1.08 ≈ 1.0392; rank 2; nullity 5;
larger eigenvalue 10; indefinite via D₂ = −5, eigenvalues 5/−1; stationary 0.75; Bayes 4/13 =
0.3077; risk-neutral 0.4). Base-module 5/5 (rank 2; eigenvalue 5; global minimum; 0.0415; 1000).
Qbank conversions sampled in full (rank 2; nullity 2; x=2; eigenvalue 7; det −6; two-step 0.76;
D₂ = 7; portfolio 0.0336; Bayes 19/118 = 0.1610; option 8.1633 with replication cross-check;
PCA share 71%). Lesson-04 café OLS: β̂ = (−20, 2.5), fitted (20,25,35,45,50), prediction 40 at
24 °C, trace(H) = 2 ✓; rotations R(30°)R(60°) = R(90°), R_z(90°)(1,2,3) = (−2,1,3) ✓. Lesson-03:
√(6+uₙ) orbit decimals reproduced exactly in python3; H₁₀₀₀₀ ≈ 9.79 ✓; ln(1.1) errors 0.00031 /
0.0047 ✓. Lesson-01 finite-poset maximal-element induction proof checked case by case — sound.
Hub Lagrange: x*=3, y*=6, λ*=3, f*=18; at budget 13, f = 169/8 = 21.125, Δ = 3.125 vs λ = 3 ✓.
Lesson-07: ODE subspace (e^{2x}, e^{−x} check out), kernel/range of D and of T(p) = (p(0),p(1))
(span{x−x²}), Cauchy–Schwarz derivation, parallelogram law, symmetric⊕skew split of [[1,4],[2,3]],
projection (5,1,1) → (4,2,2) with 27 = 24+3, Python snippet output — all verified.

## 2. Copyright / freshness audit (14 passages sampled) — **2 near-matches + 1 phrase**

Searched the full `mf-*` evidence set for each new item's numbers, story and distinctive phrases.

Clean: three-box key puzzle (real: three doors / dragon / freedom, different statement set,
different answer); ∏(1+k/n³) (real midterm: (1−1/n²)ⁿ); (1+2/n)ⁿ by AM–GM (real: (1+1/n)ⁿ by
rearrangement); Newton for ∛5 (real: Babylonian ½(x+2/x) and happy numbers); café and courier
datasets (no dataset overlap; resit's maths/physics marks avoided); a_{n+1} = aₙ + 1/aₙ (absent
from evidence); sin(nπ/3), sin(nπ/2) (real exam: cos(2nπ/3)); f″−f′−2f = 0 subspace (real exam:
f″+f = 0); symmetric⊕skew direct sum (real exam: even⊕odd functions); projection targets and
spans all differ from the sample final's (1,2,6) onto x+y+z=0; divisibility poset {1,2,3,4,6,9}
(real: {1,…,6} and {1,2,3,4}); open-tools etiquette box is a genuine paraphrase.

Near-matches (defects returned):
1. **Lesson-03 "A worked instance" used a₁ = 1, a_{n+1} = √(2+aₙ), limit 2** — this is the course
   notes' own worked recursion (notes ~line 2405 with its Python check), start value aside.
   Replaced with √(12+aₙ), limit 4 (same pedagogy, fresh numbers, distinct from the √(6+uₙ)
   already used twice).
2. **Lesson-07's evaluation inner product on nodes {−1, 0, 1} with the "show 1 ⊥ x, build the
   orthonormal basis" task** — the sample final's B2(b) uses the same nodes, the same pair {1, x}
   and the same task (platform omitted only the 1/3 factor), and the platform's practice Q3
   extends to P₂, the exam's exact space. Nodes changed to {−2, 0, 2} across the definition
   bullet, worked example, practice Q3 + solution, and confidence-check Q4 (answer 2 → 8;
   ‖x‖² = 8, e₂ = x/(2√2), projection of x² = 8/3, P₃ witness x³−4x).
3. Minor: lesson-07 reproduced the revision guide's phrase "mastering the definitions and
   results" verbatim in indirect speech; reworded.

## 3. Evidence-fidelity spot-checks (12 claims; 10 hold, 2 misstatements)

Verified against the evidence: revision-guide final format (3 h; A 35/2 Q/ChatGPT/45 min;
B 80/4 Q/no ChatGPT/2 h 15; last question problem-solving — `mf-revision-final.txt` lines 62–69);
midterm 2024 format (A 15 min, "internet access is with ChatGPT allowed", R/Python; B 45 min
closed-book; 9-mark door puzzle; 19-mark definitions/proofs battery; Bernoulli 5 + product
squeeze 16 + monotone 8); the citation rubric sentence ("may be used without proof provided you
state where you use them" — midterm 2024); 2023 final B1 = 30 marks with peak + "State and prove
the Bolzano-Weierstrass Theorem", B2 = 24 marks; resit B1 30/B2 24; sample B1 34/B2 33 (so
"24–33 marks per paper" for the vector-space chain holds); H idempotent+symmetric [4] inside the
A1 skeleton; revision guide lists §3.5 and §4.7 "Entire section" and omits §4.8 (Cauchy —
platform's "taught, not revision-listed" framing correct); syllabus "We shall use R, Python and
ChatGPT", 30% coursework & midterm / 70% final; week-1 slides contain the finite-poset
maximal-element theorem verbatim-in-content; Further Maths Catch-Up (complex numbers, matrix
multiplication) in the timetable; Abbott ranges 2.2.1–2.2.8 / 2.3.1–2.3.13 / 2.4.1–2.4.7 and
2.7.2(a) / 2.7.6; Issue_Register MF-C01 row matches the platform's routing.

Misstatements (defects returned, both on the hub):
1. The "you do not need to know what a continuous function is" remark is in the **2023-24
   delivered final** (B2(d), `mf-exam-final-2023.txt` line ~96), **not the sample final** as the
   hub's continuity note says (the alignment report's MF-19 citation carries the same slip; the
   platform must not inherit it).
2. The reading list claims the course maps onto MML "5.1–5.8" and that the final guidance points
   at "section 7.8". The timetable lists **5.1–5.3 and 5.7–5.8 only** (5.4–5.6 are not named),
   and the guide points at MML **Exercise 7.8** ("without delving into what a Lagrangian dual
   is"), not a section 7.8.

## 4. Mechanics

- **Schema:** jsc load gives 8 lessons / 99 questions (0 `choices`, 0 `type:'mc'`; 30 numeric,
  60 short, 9 derivation) / 26 flashcards; 3 problem sets (40/60 min, 115/180 min, 65/60 min);
  module test 14 questions, 0 MCQ — matches the fixer's claims exactly. Mark totals re-added:
  final mock 35+80 = 115 with every sub-part summing to its question total; midterm mock
  10+9+19+27 = 65; analysis share 40/99 = 40.4%.
- **No forbidden files touched:** `git status` shows no change to data/generated.js,
  data/assessments.js, data/coverage.js, docs/coverage-overrides.json, data/term-position.js,
  tools/ or js/. (The PS-wave files in the same working tree are outside this audit's scope.)
- **KaTeX:** only `$$…$$` and `\(…\)` delimiters in all new material; `&lt;`/`&gt;` escaping used
  throughout new HTML maths with **one** exception (hub Lagrange Step 3, "−4 < 0") — defect
  returned. Lesson-07 passes a strict tag-balance parse.
- **British English:** no Americanisms found in any added line (normalise/factorise/labelled/
  modelling throughout).
- **Mistake-pattern ids** used by new items all exist in data/mistake-patterns.js; `required`
  topic slugs match existing platform vocabulary.
- **Preservation:** diffs are additive or relabelling only; no teaching content deleted
  (MCQ explanations preserved as model answers verbatim).

## 5. Labels

All new material carries the "Ground-truth aligned, December 2026 … pending independent
verification" convention. Upgrades to "independently verified December 2026
(docs/gta/MF_VERIFICATION.md)" were returned as defects for the uniquely addressable labels
(both file headers, the mock block comment, both mock briefs, the lesson-07 provenance line).
The ~90 identical per-item inline tags "(Ground-truth aligned, December 2026 — authored in GTA
batch, pending independent verification.)" appear twice per item (model + explain) and cannot be
swapped by unique-match replacement; they are hereby verified (subject to the defects above
being applied), and the orchestrator may batch-replace that exact string centrally if desired.

## 6. Flags carried forward

- The 2024-25 final paper remains absent from the evidence bundle; the final mock's 115-mark
  shape is pinned to the 2024-25 revision guide and the 2023-24 delivered papers (B00: historical
  instructions "do not establish rules for a future assessment"). Re-verify on new evidence.
- FINENG-D02 respected: no notes cited by filename date anywhere in the new material.
- Cummings listed without exercise endorsement, as required.

*Verifier: GTA wave 2, December 2026. 51/53 blind agreement; defects returned to the orchestrator
for application; no platform file edited by the verifier except this report.*
