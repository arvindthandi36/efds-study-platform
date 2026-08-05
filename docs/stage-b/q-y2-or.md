# Stage B — independent answer-key re-solve: Year 2 / Operations Research

Scope: all embedded quizzes under `content/year-2/operations-research/` (5 pages, 1 quiz each, 5 questions each = 25 questions).

Method: each stem + `choices` extracted to a masked dump with `answer`, `explain` and `patterns` stripped; solved from the stem alone (with `python3` for anything quantitative); only then compared against the stored key. Lesson prose was not consulted before answering.

READ-ONLY pass — no file in `content/` or `data/` was modified.

---

## lesson-01-formulating-linear-programs.html — `y2-operations-research-l01-check`

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | numeric | **42** — vertices (0,0)=0, (7,0)=35, (7,2)=41, (6,4)=42, (0,6)=18; max 42 at (6,4) | 42 (tol 0.01) | **agree** |
| 2 | mc | **[0]** convexity + linear objective = average at midpoint | 0 | **agree** |
| 3 | numeric | **34** — vertices (0,18)=54, (10,0)=40, (4,6)=34; min 34 at (4,6) | 34 (tol 0.01) | **agree** |
| 4 | mc | **[0]** `v = v⁺ − v⁻`, multiply the ≥ row by −1 so both coefficients *and* RHS flip: −3u−2v⁺+2v⁻ ≤ −12 | 0 | **agree** |
| 5 | mc | **[0]** an unbounded region does not imply an unbounded value | 0 | **agree** |

Explanations: all five recompute the keyed quantity correctly (Q1 explain's intermediate `(7,2) → 35+6 = 41` checks out; Q3 explain's `2x = 8 → (4,6)`, cost 34, checks out).
Tolerances: 0.01 on Q1 and Q3 — tight enough to exclude the near-miss traps (41 on Q1, 40 on Q3).
Patterns: Q2/Q4/Q5 each have `patterns` of length 4 = `len(choices)`, `null` at the keyed index 0, and all ids (`conditions-ignored`, `notation-misread`, `deriv-integral-confusion`, `sign-error`, `inequality-direction`) resolve in `data/mistake-patterns.js`.

**No defects on this page.**

---

## lesson-02-simplex-and-duality.html — `y2-operations-research-l02-check`

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | numeric | **1760** — at b₁=100 the optimum is (30,40) worth 1700; +6 units × shadow price 10 = 1760 (direct re-solve at b₁=106 gives (36,34) → 1080+680 = 1760) | 1760 (tol 0.01) | **agree** |
| 2 | mc | **[0]** slack-column entries of the objective row are cᴮᵀB⁻¹ = the dual/shadow prices | 0 | **agree** |
| 3 | numeric | **42** — strong duality: primal 5(6)+4(3) = 42 (dual (u₁,u₂)=(2,1) → 9(2)+24(1) = 42) | 42 (tol 0.01) | **agree** |
| 4 | mc | **[0]** slack > 0 ⇒ u₃ = 0; x₂ > 0 ⇒ its dual row is tight | 0 | **agree** |
| 5 | numeric | **40** — ratios 50/½ = 100, 20/½ = 40, 50/1 = 50; min = 40 | 40 (tol 0.001) | **agree** |

Explanations: consistent with the keys. Q1's `z* = 10b₁ + 700`, `x = b₁ − 70 = 36`, `y = 140 − b₁ = 34` all check out, as does its aside that at b₁ = 150 the value would sit at 2,100 (basis switches to (70,0)). Q3's dual solve (u₁+3u₂=5, u₁+2u₂=4 ⇒ u₂=1, u₁=2) is correct.
Tolerances: Q1 0.01 excludes the 1700 "forgot the ranging" trap; Q3 0.01 excludes the 9/24 "read the RHS as the value" traps; Q5 0.001 excludes the 50 and 100 wrong-row ratios.
Patterns: Q2/Q4 arrays length 4 with `null` at index 0; ids `notation-misread`, `conditions-ignored`, `sign-error` all resolve.

**No defects on this page.**

---

## lesson-03-integer-programming.html — `y2-operations-research-l03-check`

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | numeric | **33** — x₁ ≤ ⌊13/7⌋ = 1; (0,3) → 33, (1,1) → 32; optimum 33 | 33 (tol 0.01) | **agree** |
| 2 | mc | **[0]** the integer optimum switches which activity is used, so rounding cannot repair it | 0 | **agree** |
| 3 | mc | **[0]** `200y ≤ x ≤ 900y`, y binary — the only form that collapses both bounds at y = 0 | 0 | **agree** |
| 4 | numeric | **22** — ratios P2 2.333, P1 2.25, P3 = P4 = 2.0; take P2 (7) + P1 (9) + 3/5 of P3 (6) = 22 | 22 (tol 0.01) | **agree** |
| 5 | mc | **[0]** 0-1 feasibility is NP-complete, with the TU/practical caveats | 0 | **agree** |

Explanations: consistent. I re-checked Q4's two side claims independently — the true integer optimum is indeed 21 at {P2,P3,P4} (cost 3+5+2 = 10, NPV 7+10+4 = 21; the best alternatives are {P1,P2,P4} = 20 and {P1,P3} = 19), and the greedy whole-project set {P1,P2,P4} does cost 9 for NPV 20. Q1's distractor accounting (39 = relaxation 21×13/7, 32 = round-down-and-fill, 42 = infeasible (2,0) needing 14 of 13) is correct.
Tolerances: 0.01 on Q1 excludes 32/39/42; 0.01 on Q4 excludes both 21 (integer optimum) and 20 (greedy feasible set).
Patterns: length 4, `null` at index 0, ids `notation-misread`, `conditions-ignored`, `inequality-direction` all resolve.

**No defects on this page.**

---

## lesson-04-lagrange-kkt.html — `y2-operations-research-l04-check`

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | numeric | **1** — interior guess gives y = −0.125 (infeasible); at the corner (3,0), λ = Uₓ = 8−6 = 2 and μ_y = λ − U_y = 2 − 1 = 1 (confirmed by numeric solve: optimum (3, 0), U = 15) | 1 (tol 0.01) | **agree** |
| 2 | mc | **[0]** stationarity + primal feasibility + dual feasibility + complementary slackness | 0 | **agree** |
| 3 | numeric | **0.6** — (Σw)ᵢ = λ + μᵢ; assets 1,2 held ⇒ λ = 2.5; μ₃ = 3.1 − 2.5 = 0.6 | 0.6 (tol 0.005) | **agree** |
| 4 | mc | **[0]** KKT is sufficient for global optimality under convexity with no CQ needed in that direction | 0 | **agree** |
| 5 | mc | **[0]** slack ⇒ multiplier exactly zero, but the constraint cannot be deleted permanently | 0 | **agree** |

Tolerances: Q1 0.01 (excludes λ = 2); Q3 0.005 (excludes the 3.1 "quote the covariance" trap and 0).
Patterns: length 4, `null` at index 0, all ids resolve.

### Defect — `B-q-y2-or-001` (Q2 `explain`, wrong gradient value)

Q2's explanation ends: *"at the corner in question 1, \(\nabla U=(4,1)\neq\mathbf{0}\)"*.

Question 1's corner is (3, 0) and U(x,y) = 8x − x² + y − 3y², so
∇U(3,0) = (8 − 2·3, 1 − 6·0) = **(2, 1)**, not (4, 1).

It contradicts Q1's own explanation on the same page, which correctly states `λ = U_x(3,0) = 8 − 6 = 2`. The keyed answer [0] is unaffected (the point being made — that ∇U ≠ 0 at a constrained optimum — still holds), but the number a student would copy is wrong.

Fix: `\nabla U=(4,1)` → `\nabla U=(2,1)`.

---

## lesson-05-dynamic-programming-bellman.html — `y2-operations-research-l05-check`

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | numeric | **10** — V(C1)=3, V(C2)=2; V(B1)=min{2+3, 6+2}=5, V(B2)=min{9+3, 8+2}=10; V(A)=min{5+5, 3+10}=10 via A→B1→C1→D | 10 (tol 0.01) | **agree** |
| 2 | mc | **[0]** a sufficient statistic for the future — payoff and transition computable from state and action alone | 0 | **agree** |
| 3 | numeric | **50** — V = r + βV ⇒ V = 4/0.08 = 50 | 50 (tol 0.05) | **agree** |
| 4 | numeric | **73** — 20(0.9)ᵏ ≤ 0.01 ⇒ 0.9ᵏ ≤ 5×10⁻⁴ ⇒ k ≥ 72.142 ⇒ k = 73 (check: 0.009136 at 73, 0.010151 at 72) | 73 (tol 0.5) | **agree** |
| 5 | mc | **[0]** date-dependence of a finite-horizon policy: leftovers have continuation value in period 1, none in period 2 | 0 | **agree** |

Tolerances: Q1 0.01 excludes the greedy 13; Q3 0.05 excludes both 46 (β/(1−β) convention) and 3.68; Q4 0.5 admits only the integer 73 and excludes the 51 "forgot 1/(1−β)" trap (I verified 51 is what that error gives: ln(0.005)/ln(0.9) = 50.29 ⇒ 51).
Patterns: length 4, `null` at index 0, all ids resolve.

### Defect — `B-q-y2-or-002` (Q3 `explain`, distractor value does not match the mistake it names)

Q3's explanation says: *"Answering 4.32 computes only one extra period; answering 3.68 discounts the current payoff…"*

The second half is right (3.68 = 4 × 0.92). The first is not: valuing "only one extra period" gives 4 + 4(0.92) = **7.68**. The only reading that produces 4.32 is 4 + 4(1 − β) = 4 + 0.32, i.e. using 1 − β = 0.08 as the discount factor — a different mistake from the one the sentence names.

Grading is unaffected (tolerance 0.05 around 50 rejects 4.32, 7.68 and 3.68 alike); the defect is that the stated arithmetic is wrong.

Fix: `Answering 4.32 computes only one extra period` → `Answering 7.68 computes only one extra period`.

---

## Cross-cutting checks

- **Pattern audit (all 25 questions, scripted against `data/mistake-patterns.js`):** every `patterns` array has `len(patterns) == len(choices)`, `null` exactly at the keyed index, and every non-null id resolves to one of the 14 defined patterns. Numeric questions use the singular `pattern` key; all of those ids resolve too (`algebra-slip`, `inequality-direction`, `conditions-ignored`, `units-scaling`, `notation-misread`, `compounding-convention`). No problems found.
- **Tolerances:** all 12 numeric questions have tolerances tight enough that the trap value named in their own `explain` is graded wrong. No wide-tolerance defects.
- **Answer types:** all numeric `answer` values are numbers; all mc `answer` values are in-range integer indices.

## Summary

- 25 questions re-solved from the stem alone; **25 agreements, 0 disagreements** on the keyed answers.
- 2 defects found, both in `explain` prose, both low severity and not affecting grading: `B-q-y2-or-001` (lesson 04 Q2, ∇U = (4,1) should be (2,1)) and `B-q-y2-or-002` (lesson 05 Q3, 4.32 should be 7.68).
