# Stage B — independent answer-key re-solve: Year 3, Investment & Portfolio Management

Scope: `content/year-3/investment-and-portfolio-management/` — 5 pages, 1 embedded quiz block each,
5 questions per quiz = **25 questions**.

Method: for every question the stem, `choices`, units/rounding and `tolerance` were extracted into a
stems-only dump with `answer`, `explain` and `patterns` stripped. Each question was solved from the
stem alone (numerics with `python3`) before the stored key was opened. Then: key comparison,
`explain` consistency check, tolerance-vs-trap-value check, and `patterns` structural check
(length == len(choices), `null` at keyed index, every id present in `data/mistake-patterns.js`).

Valid pattern ids in `data/mistake-patterns.js`: `sign-error`, `wrong-limits`,
`missing-chain-factor`, `deriv-integral-confusion`, `conditions-ignored`, `algebra-slip`,
`inequality-direction`, `notation-misread`, `probability-misinterpretation`, `code-syntax`,
`data-leakage`, `causal-misinterpretation`, `units-scaling`, `compounding-convention`.

---

## lesson-01-portfolio-mathematics-matrix-form.html
Quiz `y3-investment-and-portfolio-management-l01-check` — "Confidence check: portfolio moments,
diversification and the covariance matrix"

**Q1 (numeric).** σ_A=30%, σ_B=20%, ρ=0.4, equal weights; portfolio vol in %, 2 d.p.
My work: σ_p² = 0.25(0.09)+0.25(0.04)+2(0.25)(0.06)(0.4) = 0.0225+0.01+0.012 = 0.0445;
√0.0445 = 0.2109502 → **21.10%**. Stored `answer` 21.1, tol 0.02. **AGREE.**
Explain consistent. Tolerance 0.02 excludes both named traps (25.00 = vol average, 19.62 = cross
term undoubled, verified √0.0385 = 19.6214). Good.

**Q2 (mc).** Which statement about σ_p² = [wσ_A+(1−w)σ_B]² − 2w(1−w)σ_Aσ_B(1−ρ) is correct?
My answer: **index 0** — the subtracted term carries both (1−ρ) and w(1−w), so it vanishes at ρ=1
and at w∈{0,1}. Stored `answer` 0. **AGREE.**
Explain consistent (also correctly notes σ_Aσ_B is maximised at equal vols for fixed sum, killing
choice 2, and that the identity is algebraic so choice 3 fails).
`patterns`: length 4 == len(choices), `null` at index 0, ids `conditions-ignored`,
`notation-misread`, `conditions-ignored` all resolve. Good.

**Q3 (numeric).** w'Σw for w=(0.5,0.3,0.2), diag (0.04, 0.0225, 0.01), σ12=0.012, σ13=0, σ23=0.003;
6 d.p. My work: 0.010000 + 0.002025 + 0.000400 + 2(0.15)(0.012)=0.003600 + 0 +
2(0.06)(0.003)=0.000360 → **0.016385** (numpy `w@S@w` = 0.016385). Stored 0.016385, tol 5e-06.
**AGREE.** Explain checks: undoubled off-diagonals 0.014405 ✓, diagonal-only 0.012425 ✓,
√0.016385 = 0.1280039 ✓, weighted-average vol 0.5(0.2)+0.3(0.15)+0.2(0.1) = 0.165 ✓. Tolerance
5e-06 excludes both traps. Good.

**Q4 (mc).** Optimiser reports variance −0.019. My answer: **index 1** — Σ is not PSD, so it is not
the covariance matrix of any random vector. Stored `answer` 1. **AGREE.** Explain consistent
(x'Σx ≥ 0 for *all* real x including short positions, so choice 2 is wrong).
`patterns`: length 4, `null` at index 1, ids `code-syntax`, `notation-misread`, `notation-misread`
all resolve. Good.

**Q5 (numeric).** Limit vol of equally weighted portfolio, avg vol 25%, avg pairwise ρ 0.16; % to
2 d.p. My work: σ_p² → ρ̄ σ̄² = 0.16(0.0625) = 0.01, σ_p → **10.00%**. Stored 10.0, tol 0.02.
**AGREE.** Explain checks: traps 4.00 (= ρ̄ × vol) and 1.00 (= variance read as vol) both stated
correctly and both outside tolerance; the N=100 figure verifies —
√(0.0625/100 + 0.99(0.01)) = 0.1025914 → 10.26%, i.e. 2.6% above the limit, exactly as claimed. Good.

**Page verdict: 5/5 agree, no defects.**

---

## lesson-02-efficient-frontier-tangency.html
Quiz `y3-investment-and-portfolio-management-l02-check` — "Confidence check: minimum variance, the
frontier and tangency"

**Q1 (numeric).** GMV weight on the 30% asset; σ_A=30%, σ_B=15%, ρ=0.25; decimal 3 d.p.
My work: σ_AB = 0.25(0.30)(0.15) = 0.01125; w_A = (0.0225 − 0.01125)/(0.09 + 0.0225 − 0.0225) =
0.01125/0.09 = **0.125**. Stored 0.125, tol 0.002. **AGREE.**
Explain checks: GMV variance at w=0.125 is 0.02109375, √ = 0.1452369 → 14.524% ✓ (and below the
15% asset, as claimed); inverse-vol trap 0.3333 ✓; complement trap 0.875 ✓. Both outside tol. Good.

**Q2 (mc).** Statement about Σ⁻¹1/(1'Σ⁻¹1). My answer: **index 0** — no μ required, and the FOC
Σw = λ1 makes every asset's covariance with the portfolio equal. Stored 0. **AGREE.**
Explain consistent (λ = σ²_GMV so every beta vs GMV is 1). `patterns`: length 4, `null` at 0, ids
`notation-misread`, `notation-misread`, `conditions-ignored` all resolve. Good.

**Q3 (numeric).** Tangency weight on A; μ_A=8%, σ_A=20%, μ_B=3%, σ_B=8%, ρ=0.1, r_f=2%; 3 d.p.
My work (solved Σ⁻¹(μ−r_f1) then normalised, numpy): w = (0.5476190, 0.4523810) → **0.548**.
Hand check: n_A = 0.06(0.0064) − 0.01(0.0016) = 0.000368; n_B = 0.01(0.04) − 0.06(0.0016) =
0.000304; 0.000368/0.000672 = 0.547619. Stored 0.548, tol 0.003. **AGREE.**
Explain consistent. Trap check: using **raw** returns rather than excess gives w_A = 0.3021
(verified numerically), far outside the 0.003 tolerance — the tolerance does not admit the trap.
Good.

**Q4 (numeric).** CAL: tangency μ=9%, σ=16%, r_f=3%, target σ=12%; % to 2 d.p.
My work: a = 0.12/0.16 = 0.75; μ = 3 + 0.75(6) = **7.50%**. Stored 7.5, tol 0.02. **AGREE.**
Explain consistent, gives the equivalent slope route (0.375 × 12 + 3 = 7.5) and names the 6.75%
trap (0.75 × 9, i.e. scaling the total return rather than the premium) — outside tolerance. Good.

**Q5 (mc).** Unconstrained tangency 345% gross / SR 0.449 vs long-only 100% / 0.401, 0.5pp forecast
change moving weights 27pp. My answer: **index 2** — the unconstrained solution is a leveraged bet
on forecast differences smaller than their own estimation error; constraints act as a regulariser.
Stored 2. **AGREE.** Explain consistent. `patterns`: length 4, `null` at index 2, ids
`conditions-ignored`, `code-syntax`, `conditions-ignored` all resolve. Good.

**Page verdict: 5/5 agree, no defects.**

---

## lesson-03-capm-factors-alpha-beta.html
Quiz `y3-investment-and-portfolio-management-l03-check` — "Confidence check: CAPM, factor models,
alpha and efficiency"

**Q1 (numeric).** CAPM alpha; r_f=3%, MRP=5.5%, β=1.30, realised 11%; pp to 2 d.p.
My work: required = 3 + 1.30(5.5) = 10.15; α = 11 − 10.15 = **0.85 pp**. Stored 0.85, tol 0.02.
**AGREE.** Explain consistent; named traps verified: 3.85 (= 11 − 7.15, forgetting r_f) and 2.50
(= 11 − 8.5, using β=1). Both outside tolerance. Good.

**Q2 (mc).** Four-factor DGP with zero alpha shows 6.29%/yr alpha on a market-only regression.
My answer: **index 1** — omitted-variable bias; the intercept absorbs omitted loadings × omitted
factor means. Stored 1. **AGREE.**
Explain arithmetic verified: 0.35(0.002343) + 0.45(0.004312) + 0.40(0.004945) = 0.00473845 ≈
0.004738 ✓, and the fitted monthly intercept 0.005244 × 12 = 0.06293 ≈ 6.29%/yr ✓ — internally
consistent with the stem and the choice text. `patterns`: length 4, `null` at 1, ids
`causal-misinterpretation`, `probability-misinterpretation`, `notation-misread` all resolve. Good.

**Q3 (numeric).** SE(β̂) ≈ σ_ε/(σ_m√T); σ_ε=6%/mo, σ_m=4.5%/mo, T=60; 3 d.p.
My work: 0.06/(0.045 × 7.7459667) = 0.06/0.3485685 = **0.172133 → 0.172**. Stored 0.172, tol 0.003.
**AGREE.** Explain consistent; its 95% band around β̂=1 is 1 ± 1.96(0.172133) = [0.663, 1.337],
matching the stated "0.66 to 1.34", and the "four times the data" claim is the correct √T scaling.
Trap of dropping √T gives 1.333 — far outside tolerance. Good.

**Q4 (numeric).** Event study, 3-day CAR 4.20%, daily residual sd 1.40%; t to 2 d.p.
My work: sd(CAR) = 1.40√3 = 2.424871; t = 4.20/2.424871 = **1.7320508 → 1.73**. Stored 1.73, tol
0.02. **AGREE.** Explain consistent and correctly names both traps: dividing by s alone → 3.00,
dividing by s·m → 1.00. Tolerance 0.02 admits neither. Good.

**Q5 (mc).** Past-price signal predicts returns after beta adjustment ⇒ "markets inefficient".
My answer: **index 1** — the joint-hypothesis problem. Stored 1. **AGREE.** Explain consistent
(also correctly disposes of choice 3: past prices are public, so weak/semi-strong form is at issue,
not strong form). `patterns`: length 4, `null` at 1, ids `causal-misinterpretation`,
`conditions-ignored`, `notation-misread` all resolve. Good.

**Page verdict: 5/5 agree, no defects.**

---

## lesson-04-estimation-error-shrinkage-costs.html
Quiz `y3-investment-and-portfolio-management-l04-check` — "Confidence check: estimation error,
shrinkage and trading costs"

**Q1 (numeric).** Tangency w₁ with e₁ revised to 6.5%, e₂=7%, σ₁²=σ₂²=225 %², σ₁₂=202.5 %²; 3 d.p.
My work: num = 6.5(225) − 7(202.5) = 1462.5 − 1417.5 = 45; den = 1462.5 + 1575 − 13.5(202.5) =
303.75; w₁ = 45/303.75 = **0.148148 → 0.148**. Cross-checked by solving Σ⁻¹e and normalising in
numpy: 0.1481481. Stored 0.148, tol 0.002. **AGREE.**
Explain checks: the e₁=6% case −67.5/292.5 = −0.230769 ✓ (numpy confirms); the 37.89 pp swing =
0.148148 − (−0.230769) = 0.378917 ✓; SE of the mean 15/√5 = 6.7082 pp and 0.5/6.7082 = 7.45%, so
"under 8% of one standard error" ✓.

**Q2 (mc).** Why does monthly-vs-annual sampling over the same span help covariance but not the mean?
My answer: **index 0** — SE of the mean is σ/√T in calendar time (only more years help), while the
relative error of a variance, √(2/(T−1)), is in the observation count. Stored 0. **AGREE.**
Explain consistent; its simulation ratio 2.0234/0.5794 = 3.4922 is correctly described as "3.49,
close to √12 = 3.46". `patterns`: length 4, `null` at 0, ids `notation-misread`,
`notation-misread`, `units-scaling` all resolve. Good.

**Q3 (numeric).** Condition number after shrinking [[400,380],[380,400]] toward mI, m = tr/N,
δ = 0.3; 2 d.p. My work: m = 400; shrunk matrix = 0.7Σ + 0.3(400)I = [[400,266],[266,400]];
eigenvalues 666 and 134 (numpy `eigvalsh` confirms); κ = 666/134 = **4.970149 → 4.97**.
Stored 4.97, tol 0.02. **AGREE.** Explain consistent; sample κ = 780/20 = 39 ✓ and the stated
"fall by a factor of 7.85" = 39/4.970149 = 7.8468 ✓. Traps 39 (no shrinkage) and 1 (δ=1) both far
outside tolerance; shrinking toward plain I instead of mI gives κ = 38.2, also outside. Good.

**Q4 (numeric).** Break-even proportional cost; A: 9.0% gross / 1200% turnover, B: 7.5% / 60%,
equal 12% vol; bp to 2 d.p. My work: equal vols ⇒ rank by net return, so
c* = (9.0 − 7.5)/(12.00 − 0.60) = 1.5/11.4 = 0.131579% = **13.16 bp**. Stored 13.16, tol 0.1.
**AGREE.** Explain consistent; its 20 bp cross-check verifies exactly (A nets 6.60% → SR 0.5500;
B nets 7.38% → SR 0.6150). Tolerance [13.06, 13.26] excludes the "divide by A's turnover only"
value of 12.50 bp. Good.

**Q5 (mc).** Backtest SR 0.7553 above the oracle bound 0.4889. My answer: **index 1** — nothing
feasible exceeds √(μ'Σ⁻¹μ)·√12, so future information has leaked into the estimation window.
Stored 1. **AGREE.** Explain consistent (correctly notes √12 *is* the right Sharpe annualisation,
killing choice 2, and that 40 years is a long sample, killing choice 3). `patterns`: length 4,
`null` at 1, ids `causal-misinterpretation`, `units-scaling`, `conditions-ignored` all resolve. Good.

**Page verdict: 5/5 agree, no defects.**

---

## lesson-05-fixed-income-risk-var-attribution.html
Quiz `y3-investment-and-portfolio-management-l05-check` — "Confidence check: duration, convexity,
VaR, expected shortfall and performance"

**Q1 (numeric).** ΔP/P ≈ −D*Δy + ½C(Δy)² for a +200 bp move; D* = 7.875864, C = 77.482001; % 2 d.p.
My work: −7.875864(0.02) = −0.15751728; ½(77.482001)(0.0004) = +0.01549640; sum = −0.14202088 →
**−14.20%**. Stored −14.2, tol 0.05. **AGREE.**
Explain checks: exact repricing at 6% = 5·a(10,6%) + 100/1.06¹⁰ = 92.639913 ✓ (I get 92.6399129),
giving −14.310290% ✓; second-order error 0.1082 pp vs first-order 1.4414 pp ✓; wrong-sign-convexity
trap −15.751729 − 1.549640 = −17.3014 ✓. Tolerance 0.05 excludes both traps and also excludes the
exact-repricing value −14.31 (which the stem does not ask for). Good.

**Q2 (mc).** Why does duration-only over-state the loss on a rise and under-state the gain on a fall?
My answer: **index 0** — P''(y) > 0 for positive cash flows, so P(y) is convex and its tangent lies
below the curve on both sides. Stored 0. **AGREE.** Explain consistent (and correctly rebuts
choice 3: a zero-coupon bond has convexity n(n+1)/(1+y)², not zero). `patterns`: length 4, `null`
at 0, ids `notation-misread`, `conditions-ignored`, `notation-misread` all resolve. Good.

**Q3 (numeric).** One-day 99% parametric VaR, £6m equities @1.20%/day, £4m bonds @0.35%/day,
ρ = −0.20, z = 2.326348; nearest pound. My work: σ_E = £72,000, σ_B = £14,000;
Var = 72,000² + 14,000² + 2(−0.2)(72,000)(14,000) = 4.9768 × 10⁹; σ = £70,546.4386;
VaR = 2.326348 × 70,546.4386 = £164,115.57 → **£164,116**. Stored 164116, tol 60. **AGREE.**
Explain consistent; its zero-correlation figure £170,634 checks out (I get 170,634.10) and the
"over-states the risk by 4.0%" ratio is 170,634.10/164,115.57 = 1.0397 ✓. The £170,634 and the
undiversified £200,066 both sit far outside the ±60 tolerance. Good.

**Q4 (numeric).** One-day 99% ES with ES = σφ(z)/(1−α), σ = £70,546.44, **φ(2.326348) = 0.026652**
as given in the stem; nearest pound. My work using exactly the stem's inputs:
70,546.44 × (0.026652/0.01) = 70,546.44 × 2.6652 = £188,020.37 → **£188,020**.
Stored 188021, tol 80. **AGREE within tolerance** (the £1 gap is a rounding artefact, see finding
`B-q-y3-ipm-001`): the stored key is what the *unrounded* φ(2.326348) = 0.02665213 produces
(70,546.44 × 2.6652134 = £188,021.32). Both values sit inside ±80, so no student is graded wrongly.
The `explain` states the multiplier as "0.026652/0.01 = 2.665214", which is a false arithmetic
identity — 0.026652/0.01 is 2.6652 exactly. See finding.
Trap check: the VaR value £164,116 (using z instead of the ES multiplier) is far outside ±80. Good.

**Q5 (mc).** Two independent 4%-default bonds; standalone VaR₉₅ = −2 each, portfolio VaR₉₅ = 98.
My answer: **index 1** — VaR is not subadditive and therefore not coherent. Stored 1. **AGREE.**
Explain arithmetic verified end to end: portfolio loss −4 w.p. 0.9216, 98 w.p. 0.0768, 200 w.p.
0.0016 ✓; cumulative 0.9216 < 0.95 ≤ 0.9984 puts VaR₉₅ at 98 ✓; violation 98 − (−4) = 102 ✓;
ES₉₅ per bond = (0.04·100 + 0.01·(−2))/0.05 = 79.60, sum 159.20 ✓; portfolio
ES₉₅ = (0.0016·200 + 0.0484·98)/0.05 = 101.264 ✓ — smaller, so ES does not violate subadditivity
here, correctly killing choice 3. `patterns`: length 4, `null` at 1, ids
`causal-misinterpretation`, `conditions-ignored`, `probability-misinterpretation` all resolve. Good.

**Page verdict: 5/5 agree; one low-severity `explain` inconsistency (Q4).**

---

## Structural sweep (all 25 questions, programmatic)

Every `mc` question: `len(patterns) == len(choices)`, exactly one `null`, that `null` at the keyed
index, and every non-null id present in `data/mistake-patterns.js`. Every `numeric` question carries
a `tolerance` and a singular `pattern` whose id resolves. **No structural failures.**
No second quiz block and no alternative quiz container exists on any of the five pages.

## Tolerance-vs-trap sweep

For each of the 15 numeric questions the classic trap value named in its own `explain` (plus, where
none was named, the trap I could construct) was checked against the stored `tolerance`. **No
tolerance admits a wrong method.** The tightest margins are L03 Q3 (0.172 ± 0.003; the nearest
non-trap variant, using √(T−2), is 0.1751 and falls just outside) and L04 Q4 (13.16 ± 0.10; the
"A's turnover only" error gives 12.50, outside).

---

## Findings

### B-q-y3-ipm-001 — low — `explain` multiplier inconsistent with the φ value the stem supplies
File: `content/year-3/investment-and-portfolio-management/lesson-05-fixed-income-risk-var-attribution.html`
Location: quiz `y3-investment-and-portfolio-management-l05-check`, question 4 (`answer: 188021`).

The stem instructs the student to use **φ(2.326348) = 0.026652**. That gives
ES = 70,546.44 × 0.026652/0.01 = 70,546.44 × 2.6652 = **£188,020.37**, i.e. **£188,020** to the
nearest pound. The stored key is **188021**, which is the value produced by the *unrounded*
φ(2.326348) = 0.02665213 (70,546.44 × 2.6652134 = £188,021.32).

The `explain` then writes: "The multiplier is φ(z)/(1−α) = 0.026652/0.01 = **2.665214**". As
written this is a false identity — 0.026652/0.01 = 2.6652, not 2.665214 — and it silently swaps in
a more precise φ than the stem hands the student. The knock-on figures in the same paragraph
(£188,021.37 and the ratio 1.145665) likewise come from the unrounded φ; the stem's own φ gives
£188,020.37 and 1.145658.

Grading impact: none — `tolerance: 80` comfortably contains both £188,020 and £188,021. The defect
is purely that a student who follows the stem's instruction exactly gets a number one pound below
the key and reads an explanation whose arithmetic does not reproduce from the stated inputs.

Proposed fix (either is sufficient, no answer-key change needed):
either quote the multiplier honestly, e.g. "φ(z)/(1−α) = 0.026652/0.01 = 2.6652 (2.665213 with φ
unrounded), so ES₉₉ = 70,546.44 × 2.665213 = £188,021.32"; or raise the stem's φ to
`0.02665213` so the prescribed inputs land on the stored key.

### B-q-y3-ipm-002 — low — numeric `pattern` tag does not match the error the question traps
File: `content/year-3/investment-and-portfolio-management/lesson-02-efficient-frontier-tangency.html`
Location: quiz `y3-investment-and-portfolio-management-l02-check`, question 3
(`"pattern": "compounding-convention"`).

The question is the two-asset tangency weight, and its own `explain` names the single error it is
designed to catch: "Using raw returns instead of excess returns is the standard error here … the
risk-free rate must be subtracted before, not after." Nothing about annual/periodic/continuous
compounding arises anywhere in the stem or the solution.

The tag drives the remediation engine: `compounding-convention` in `data/mistake-patterns.js`
carries the advice "State the compounding convention (annual, periodic, continuous) before writing
any discounting formula", which a student who forgot to subtract r_f will find unhelpful. Every
other numeric on the five pages is tagged coherently with its trap.

Proposed fix: retag as `units-scaling` (the closest existing id for a "subtract the right baseline"
slip) or `algebra-slip`. Answer, tolerance and `explain` all stay as they are.

---

## Summary

| Page | Questions | Agree | Disagree |
|---|---|---|---|
| lesson-01-portfolio-mathematics-matrix-form | 5 | 5 | 0 |
| lesson-02-efficient-frontier-tangency | 5 | 5 | 0 |
| lesson-03-capm-factors-alpha-beta | 5 | 5 | 0 |
| lesson-04-estimation-error-shrinkage-costs | 5 | 5 | 0 |
| lesson-05-fixed-income-risk-var-attribution | 5 | 5 | 0 |
| **Total** | **25** | **25** | **0** |

Independent re-solve reproduced all 25 stored keys. No answer key on these pages is wrong. Two
low-severity defects found, neither affecting grading: one `explain` whose stated arithmetic does
not reproduce from the stem's own inputs (L05 Q4), and one mistake-pattern tag that would route a
student to irrelevant remediation advice (L02 Q3).
