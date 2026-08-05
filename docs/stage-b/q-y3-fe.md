# Stage B — independent answer-key re-solve: Year 3, Financial Engineering & Stochastic Calculus

Scope: all embedded quizzes under `content/year-3/financial-engineering-and-stochastic-calculus/`
(5 pages, 1 quiz block each, 5 questions each = **25 questions**).

Method: for each question the stem, `choices`, units and `tolerance` were extracted into a blind
file with `answer`, `explain` and `pattern*` stripped. Every question was solved from the stem
alone (quantitative ones with `python3`), and only then compared with the stored key. Side-claims
inside each `explain` (trap values, cross-checks, quoted lesson numbers) were then re-derived
numerically. `patterns` arrays were validated programmatically for length, null-at-key and id
resolution against `data/mistake-patterns.js`. Numeric tolerance is applied absolutely
(`js/quiz.js:118`), so trap values were checked against absolute distance.

**Result: 25/25 agreement with the stored keys. 0 disagreements. 1 defect found (a mis-tagged
mistake pattern), 0 tolerance problems, 0 explanation/key inconsistencies.**

---

## lesson-01-no-arbitrage-replication-binomial.html
Quiz id `y3-financial-engineering-and-stochastic-calculus-l01-check`

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | numeric | Δ = (C_u−C_d)/(S_u−S_d) = (16−0)/(100−64) = 16/36 = **0.444444** | 0.4444 (tol 0.001) | **Agree** |
| 2 | numeric | u=1.25, d=0.80, q=(1.04−0.80)/(1.25−0.80)=0.24/0.45 = **0.533333** | 0.5333 (tol 0.001) | **Agree** |
| 3 | mc | **[2]** unchanged — Δ and B contain no probability | 2 | **Agree** |
| 4 | mc | R=1.25 > u=1.20 violates d<R<u ⇒ arbitrage (q=1.2, 1−q=−0.2) → **[1]** | 1 | **Agree** |
| 5 | numeric | Equity = call on assets, K=110; q=(1.03−0.80)/(1.25−0.80)=0.511111; E₀=0.511111×40/1.03 = **19.848975** | 19.85 (tol 0.02) | **Agree** |

Explanation checks (all reproduced exactly):
- Q1 bond leg B = −0.444444×64/1.04 = −27.350427 ✓; traps 0.16 (=16/100) and 1 lie outside tol.
- Q2 net-rate trap (0.04−0.80)/0.45 = −1.688889 ✓.
- Q3 SDF pairs (1.709402, 0.641026) at π=0.3 and (0.569801, 4.487179) at π=0.9, price 8.205128
  in every case — all four numbers reproduced and all match the lesson prose (lines 154–164, 272).
- Q5 debt = 120 − 19.848975 = 100.151025, and independently
  (0.511111×110 + 0.488889×96)/1.03 = 100.151025 ✓. Forward trap 120 − 110/1.03 = 13.2039 ✓,
  both traps outside tol 0.02.

## lesson-02-conditional-expectation-martingales.html
Quiz id `…-l02-check`

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | mc | Tower property for s ≤ t: E[E[X|F_t]|F_s] = E[X|F_s] → **[2]** | 2 | **Agree** |
| 2 | numeric | q=0.48; payoffs 32.25/3.50/0; (0.2304×32.25+0.4992×3.50)/1.0404 = **8.821223** | 8.8212 (tol 0.002) | **Agree** |
| 3 | mc | Previsibility — Δ_t must come outside the conditional expectation → **[3]** | 3 | **Agree** |
| 4 | numeric | (0.48×11.85 + 0.52×32.10)/1.02 = 22.380/1.02 = **21.941176** | 21.9412 (tol 0.005) | **Agree** |
| 5 | mc | The risk premium → **[1]** | 1 | **Agree** |

Explanation checks:
- Q1 E^Q[S₃|F₁] = 115×1.0404 = 119.646 (up), 90×1.0404 = 93.636 (down) ✓.
- Q2 intermediate values 16.960784 and 1.647059, and the single-discount trap 9.1776/1.02 = 8.997647,
  all reproduced; the trap is 0.176 from the key, far outside tol 0.002 ✓.
- Q4 the swapped-children trap 21.147059 reproduced ✓. Independent 3-step tree recomputation
  confirms the European put = 8.601162, American put = 9.136250, early-exercise premium = 0.535088,
  and that S=81 at date 2 is the **only** exercise node (intrinsic 24 > continuation 21.941176) —
  exactly as the explanation claims.
- Q5 E^P[S₃]/R³ = 100.000000 / 109.085589 / 121.195720 at p = 0.48 / 0.60 / 0.75 ✓.

## lesson-03-brownian-motion-quadratic-variation.html
Quiz id `…-l03-check`

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | numeric | W₄ ~ N(0,4), sd = 2; P = 1 − Φ(1) = **0.158655** | 0.1587 (tol 0.002) | **Agree** |
| 2 | numeric | 0.09+0.25+0.04+0.16 = **0.54** | 0.54 (tol 0.001) | **Agree** |
| 3 | mc | Squared increments sum to T, not 0 → **[1]** | 1 | **Agree** |
| 4 | numeric | 1.2 × √252 = 1.2 × 15.874508 = **19.0494 %** | 19.05 (tol 0.15) | **Agree** |
| 5 | mc | mean at 8%, median at μ−σ²/2 = 4.875%, P(S₂<S₀)=Φ(−0.27577)=0.391362 ≈ 39% → **[2]** | 2 | **Agree** |

Explanation checks:
- Q1 the variance-instead-of-sd trap 1 − Φ(0.5) = 0.308538 ✓, well outside tol.
- Q2 sd of the QV sum = T√(2/n) = √0.5 = 0.707107 and (1−0.54)/0.707107 = 0.65 sd ✓;
  first-variation trap 1.4 ✓.
- Q4 traps 302.4% (×252) and 22.926% (×√365) ✓, both outside tol 0.15.
- Q5 P(S₂ < S₀) = 0.391362 reproduced to 6 d.p. ✓.

## lesson-04-ito-lemma-black-scholes-pde.html
Quiz id `…-l04-check`

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | numeric | μ − ½σ² = 0.07 − 0.0288 = **0.0412** | 0.0412 (tol 0.0005) | **Agree** |
| 2 | mc | ΔW ~ √Δt so (ΔW)² ~ Δt → **[0]** | 0 | **Agree** |
| 3 | numeric | V = (Θ + ½σ²S²Γ + rSΔ)/r = (−7.141392 + 3.520725 + 4.418018)/0.05 = **15.947018** | 15.95 (tol 0.02) | **Agree** |
| 4 | mc | μ is absent from the BS PDE → **[2]** | 2 | **Agree** |
| 5 | mc | 0.4276/0.9338 = 0.4579 ≈ 1/√(252/52) = 0.4543 → **[0]** | 0 | **Agree** |

Explanation checks:
- Q3 the stated Greeks are mutually consistent: solving back gives S=110, K=100, r=0.05, σ=0.20,
  T=0.75, which reproduces Δ=0.803276380, Γ=0.014548451, Θ=−7.141391799 and the closed-form
  V = **15.947067** quoted in the explanation ✓. The 0.000049 gap against the PDE route is
  rounding in the quoted Greeks, comfortably inside tol 0.02; no wrong-method value (sign-flipped
  Θ → 301.6; dropped ½ → 86.36) is admitted.
- Q5 both ratios reproduced ✓.

## lesson-05-risk-neutral-valuation-monte-carlo.html
Quiz id `…-l05-check`

| Q | Type | My independent answer | Stored key | Verdict |
|---|---|---|---|---|
| 1 | numeric | q = (1.02−0.88)/(1.15−0.88) = 0.14/0.27 = **0.518519** | 0.518519 (tol 0.0005) | **Agree** |
| 2 | mc | ξ > 0 and E^P[ξ] = 1 → **[0]** | 0 | **Agree** |
| 3 | numeric | half-width ∝ N^{−1/2}; ×4 accuracy ⇒ ×16 paths = **4,000,000** | 4000000 (tol 1000) | **Agree** |
| 4 | numeric | residual variance = Var(X)(1−ρ²) ⇒ reduction factor 1/(1−0.81) = **5.263158** | 5.26 (tol 0.05) | **Agree** |
| 5 | mc | Discretisation bias, O(h), unaffected by path count → **[0]** | 0 | **Agree** |

Notes:
- Q1 inversion trap 0.27/0.14 = 1.928571 ✓.
- Q2 the quoted ξ_d = 1.214286 is the lesson's own worked example (S₀=80, u=1.20, d=0.85, R=1.03,
  p=0.6 ⇒ q=0.514286, ξ_d=0.485714/0.4=1.214286) — confirmed at lines 116 and 533 of the page ✓.
  The claim "under Q it is E^Q[1/ξ]=1 that holds" is correct.
- Q4 the stem's wording ("by what factor does it **reduce** the variance", with VARIANCE
  capitalised) is answered consistently by the key 5.26 and by the explanation, which explicitly
  names both near-misses: 0.19 (the remaining fraction, = 1−ρ²) and 2.294 (the standard-error
  factor, = 1/√0.19). Both lie outside tol 0.05, so the tolerance does not admit a wrong method.
  I flagged the wording as potentially ambiguous while solving blind, but the capitalisation plus
  the 2-d.p. instruction make 5.26 the intended and defensible reading; not reported as a defect.

---

## Structural validation (all 25 questions)

- Every `mc` question has a `patterns` array of the same length as `choices`, `null` at exactly the
  keyed index and non-null elsewhere.
- Every pattern id used (`algebra-slip`, `compounding-convention`, `conditions-ignored`,
  `inequality-direction`, `missing-chain-factor`, `notation-misread`,
  `probability-misinterpretation`, `units-scaling`, `wrong-limits`) resolves in
  `data/mistake-patterns.js`.
- Every `numeric` question carries a `pattern` string; all resolve. **One is mis-assigned — see
  B-q-y3-fe-001.**

## Findings

### B-q-y3-fe-001 — low — mis-tagged mistake pattern on L05 Q1
`content/year-3/financial-engineering-and-stochastic-calculus/lesson-05-risk-neutral-valuation-monte-carlo.html`,
quiz JSON, question 1 (`"pattern": "wrong-limits"`).

The question is the one-period risk-neutral probability q = (R−d)/(u−d); there is no integral in it.
`wrong-limits` is defined in `data/mistake-patterns.js` as *"Incorrect integration limits"*, with
advice *"When substituting, transform the limits at the same time as the variable"* and
`revisionTopics: ['substitution', 'definite-integration']`. The quiz engine counts pattern hits and
recommends targeted revision, so a learner who gets this wrong is routed to integration-by-
substitution revision for a binomial-pricing slip. The trap the question's own `explain` names —
inverting the fraction to 0.27/0.14 = 1.928571 — is an algebra/notation error, matching
`algebra-slip` (as used on the structurally identical L01 Q1) or `notation-misread`.

The answer key itself (0.518519) is correct; this is a metadata defect only.
