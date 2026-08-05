# Stage B — independent answer-key re-solve: Year 3, Derivatives and Structured Products

Scope: every embedded quiz on `content/year-3/derivatives-and-structured-products/`
(5 pages, 5 quiz blocks, 27 questions total).

Method: stems and `choices` were extracted to a scratchpad with `answer`, `explain`,
`pattern`/`patterns` stripped out; every question was solved from the stem alone
(`python3` for all quantitative items) before the stored key was read. Lesson prose was
consulted only *after* all 27 answers were fixed, and only to check figures quoted inside
`explain` strings. Read-only throughout; no file was edited and `tools/build.py` was not run.

Result: **27 of 27 agree. 0 disagreements.** One low-severity explanation-precision issue
is recorded at the end.

---

## lesson-01-forwards-futures-payoffs-parity.html
Quiz id `y3-derivatives-and-structured-products-l01-check`

| Q | My independent answer | Stored key | Verdict |
|---|---|---|---|
| 1 | `F = 340 e^{(0.042-0.018)(0.25)} = 340 e^{0.006} = 342.046132` → **342.05** | 342.05, tol 0.03 | agree |
| 2 | `p = c - S0 + Ke^{-rT} = 8.40 - 112 + 110 e^{-0.027} = 8.40 - 112 + 107.069707 = 3.469737` → **3.47** | 3.47, tol 0.03 | agree |
| 3 | Payoff `max(52-50,0) = 2.00`; profit `2.00 - 4.00 = -2.00` → **choice 0** | 0 | agree |
| 4 | `c - p = -1.80` vs `S0 - Ke^{-rT} = 48 - 49.502492 = -1.502492`; put side dear. Buy call (−1.50), write put (+3.30), short share (+48.00), lend 49.502492: net **0.297508** → **0.2975** | 0.2975, tol 0.002 | agree |
| 5 | Positive corr(rates, price) ⇒ daily futures gains reinvested at high rates, losses financed at low rates ⇒ futures > forward → **choice 0** | 0 | agree |

Checks: Q4 state-by-state verification reproduces zero at every terminal price
(`S_T=35`: `0-15+50-35=0`; `S_T=60`: `10-0+50-60=0`). Explain arithmetic verified:
`340e^{0.0105}=343.5888` (trap, stated 343.59); `8.40+112-107.0697=13.3303` (sign trap,
stated 13.33); futures/forward gap `104.613750-104.298661=+0.315089` ✓.
Patterns arrays: length 4, `null` at the keyed index, all ids resolve.
Tolerances exclude every named trap (343.59, 13.33 both far outside).

## lesson-02-binomial-pricing-american-dividends.html
Quiz id `y3-derivatives-and-structured-products-l02-check`

| Q | My independent answer | Stored key | Verdict |
|---|---|---|---|
| 1 | `q = (R-d)/(u-d) = 0.12/0.30 = 0.4000` | 0.4, tol 0.005 | agree |
| 2 | Payoffs 8 and 0; `c = (0.4·8)/1.02 = 3.2/1.02 = 3.137255` → **3.1373** | 3.1373, tol 0.005 | agree |
| 3 | Price = cost of replica; neither `Δ` nor `B` contains a real-world probability → **choice 0** | 0 | agree |
| 4 | CRR `u = e^{σ√Δt} = e^{0.30·0.5} = e^{0.15} = 1.161834` | 1.161834, tol 0.0005 | agree |
| 5 | Exercise test applied after the backward pass ⇒ root equals the European value exactly → **choice 0** | 0 | agree |

Checks: Q2 replication cross-check reproduces the same price
(`Δ = 8/15 = 0.5333`, `B = -0.5333·45/1.02 = -23.5294`, `0.5333·50 - 23.5294 = 3.1373`) ✓.
Q5 premium `9.236437 - 8.632526 = 0.603911` matches the explain ✓.
Undiscounted trap 3.2000 lies outside tol 0.005; `e^{σΔt}=1.077884` far outside tol 0.0005.
Patterns arrays valid.

## lesson-03-black-scholes-implied-vol-surface.html
Quiz id `y3-derivatives-and-structured-products-l03-check`

| Q | My independent answer | Stored key | Verdict |
|---|---|---|---|
| 1 | `d1 = (-0.054067 + 0.030625)/0.176777 = -0.132609` → **-0.1326** | -0.1326, tol 0.002 | agree |
| 2 | `N(d2) = Q(S_T > K)`, risk-neutral exercise probability → **choice 0** | 0 | agree |
| 3 | `σ1 = 0.25 + (5.20 - 4.829138)/25.166278 = 0.25 + 0.014736 = 0.264736` → **0.2647** | 0.2647, tol 0.002 | agree |
| 4 | Floor `S0 - Ke^{-rT} = 152.40 - 101.744051 = 50.655949 > 50.60`; quote below the no-arbitrage floor, no implied vol exists → **choice 0** | 0 | agree |
| 5 | A non-flat smile falsifies the single-σ assumption without identifying the replacement → **choice 0** | 0 | agree |

Checks: my independently computed floor 50.655949 matches the 50.655950 in choice 0 and in
the explain ✓. The explain's `N(d1)=0.570384`, `N(d2)=0.480932` are the page's central worked
example (`S0=152.40, K=155, r=4.2%, σ=26%, T=0.75`): inverting the two normals gives
`d1=0.177352`, `d2=-0.047815`, difference `0.225167 = 0.26√0.75` ✓, so the explain's
"`d1-d2 = σ√T > 0`" claim is internally consistent. The units trap in Q3
(`0.370862/0.251663 = 1.4736`) is quoted correctly and lies far outside tol 0.002;
so does the `d2 = -0.3094` trap in Q1. Patterns arrays valid.

## lesson-04-greeks-delta-hedging.html
Quiz id `y3-derivatives-and-structured-products-l04-check`

| Q | My independent answer | Stored key | Verdict |
|---|---|---|---|
| 1 | `ν = Sφ(d1)√T = 100·0.390923·0.707107 = 27.642430` per unit; per point `/100 = 0.276424` → **0.2764** | 0.2764, tol 0.002 | agree |
| 2 | `½Γ(δS)² × (−10,000) = 0.5·(−221.14)·4 = −442.28` → **−442** | −442, tol 3 | agree |
| 3 | `Sσ√Δt = 100·0.25/√252 = 1.574852` → **1.5749** | 1.5749, tol 0.01 | agree |
| 4 | Discretisation error: mean ≈ 0, sd falling roughly as `1/√n`, never zero for finite n → **choice 1** | 1 | agree |
| 5 | `ν/Γ = S²σT`, so the ratio is maturity-dependent; one instrument cannot zero both → **choice 1** | 1 | agree |
| 6 | Hedging at realised vol replicates `c(0.35)`; shortfall is a time-0 quantity carried to expiry: `(8.007997 - 10.772399)e^{0.04·0.5} = -2.764402 × 1.020201 = -2.820247` → **−2.8202** | −2.8202, tol 0.01 | agree |

Checks (all recomputed from scratch with `S=100, K=100, r=4%, σ=25%, T=0.5`):
`c(0.25) = 8.007997` ✓, `φ(d1) = 0.390923` ✓, `Γ = 0.022114` ✓, `c(0.35) = 10.772399` ✓,
`c(0.26) − c(0.25) = 0.276449` ✓ (matches the explain's revaluation check),
exact revaluation of Q2 = `−435.613` up and `−448.200` down ✓ (explain states −435.61 / −448.20),
Q3 revaluation at ±1.5749 gives `+0.000847 / −0.000758` ✓ (explain states +0.000844 / −0.000760).
Q5 stem is self-consistent: `ν/Γ = S²σT = 625` at three months, so `−8282 + 625×8.59 = −2913.25 ≈ −2914`,
and `2914/8282 = 35.18%` matches the explain's "35.2% survives" ✓.
Q6 tolerance 0.01 correctly **excludes** the classic trap −2.7644 (the un-compounded PV, 0.0558 away);
Q1 tolerance 0.002 excludes the 27.64 unit slip; Q2 tolerance 3 excludes +442.
Patterns arrays valid (`null` at index 1 for Q4 and Q5).

## lesson-05-spreads-exotics-structured-products.html
Quiz id `y3-derivatives-and-structured-products-l05-check`

| Q | My independent answer | Stored key | Verdict |
|---|---|---|---|
| 1 | Bond `100e^{-0.14} = 86.935824`; budget `100 − 86.935824 − 1.20 = 11.864176`; `P = 11.864176/17.052363 = 0.695750` → **69.57%** | 69.57, tol 0.15 | agree |
| 2 | Cost `86.935824 + 0.60×17.052363 = 97.167241`; margin `100 − 97.167241 = 2.832759` → **2.8328** | 2.8328, tol 0.02 | agree |
| 3 | Variance of the average ≈ `σ²T/3` ⇒ effectively `σ/√3` → **choice 1** | 1 | agree |
| 4 | In–out parity: `8.007997 − 1.091236 = 6.916761` | 6.916761, tol 0.005 | agree |
| 5 | Wrong control mean ⇒ bias `β ×` error, variance (hence reported s.e.) unchanged → **choice 1** | 1 | agree |
| 6 | `100 = (100+C)e^{-0.035} − 4.608100` ⇒ `100+C = 104.608100 e^{0.035} = 108.334210` ⇒ **8.3342** | 8.3342, tol 0.02 | agree |

Checks: Q6 back-substitution returns exactly 100.000000 ✓; the explain's decomposition
`100(e^{0.035}−1) = 3.561971` and `4.6081 e^{0.035} = 4.772239` both verified, and the trap
"forgetting to compound the put forward" = `3.561971 + 4.608100 = 8.170071` → 8.17 ✓
(outside tol 0.02). Q1's stated trap 76.61% verified (`13.064176/17.052363 = 0.766121`)
and outside tol 0.15. Q2's net-of-cost figure 1.632759 verified and outside tol 0.02.
Q4 ratio `6.916761/8.007997 = 86.37%` matches the explain ✓; the sign trap
(`8.007997 + 1.091236 = 9.099233`) is outside tol 0.005.
Q3 explain: `σ²T(n+1)(2n+1)/(6n²)` at `n=126, σ=0.25, T=0.5` gives sd `0.102669`
against `0.176777`, ratio `0.580786` vs `1/√3 = 0.577350` ✓; price drop
`(8.007997−4.554751)/8.007997 = 43.12%` ✓ (but see B-q-y3-deriv-001).
Q5 explain: error in stated control mean `4.406507 − 4.378450 = 0.028057`,
`β × 0.028057 = 1.029598 × 0.028057 = 0.028887` ✓, and `0.028887/0.000353 = 81.8 ≈ 82` s.e. ✓.
Patterns arrays valid.

---

## Structural audit (all 27 questions, scripted)

- Every `mc` question carries a `patterns` array; every `numeric` question carries a `tolerance`.
- Every `patterns` array has exactly `len(choices)` entries.
- Every `patterns` array has `null` at the keyed index and at no other index.
- Every pattern id used (`sign-error`, `notation-misread`, `conditions-ignored`,
  `probability-misinterpretation`, `causal-misinterpretation`, `compounding-convention`,
  `units-scaling`, `algebra-slip`, `code-syntax`) resolves in `data/mistake-patterns.js`.
- No tolerance in scope admits a documented trap value. The two most dangerous cases were
  checked explicitly and are safe: L04 Q6 (−2.8202, tol 0.01, trap −2.7644 excluded) and
  L01 Q2 (3.47, tol 0.03, trap 13.33 excluded).

## Findings

### B-q-y3-deriv-001 — low — explanation attributes the whole Asian discount to the volatility channel
`content/year-3/derivatives-and-structured-products/lesson-05-spreads-exotics-structured-products.html`,
quiz `y3-...-l05-check`, question 3, `explain`.

The sentence reads: "An option's value comes from dispersion, so cutting the effective
volatility from 25% to 14.43% cuts the price by 43.12%." The 43.12% is correct as a
statement about the two prices in the stem (`(8.007997 − 4.554751)/8.007997 = 0.431225`),
but it is not what the volatility reduction alone produces. Repricing the same
`S=100, K=100, r=4%, T=0.5` call at `σ = 0.25/√3 = 14.4338%` gives **5.095717**, i.e. a
36.4% fall, not 43.12%. The remaining fall comes from a second channel the sentence does
not mention: averaging also lowers the effective forward (the page's own L05 Q5 explain
quotes the continuous geometric-average closed form as 4.378450, well below 5.0957).

The keyed answer is unaffected — choice 1 is the correct and only defensible option, and the
`σ/√3` variance argument is the main reason for the gap. The defect is that a student who
tries to reproduce 43.12% from 14.43%, as every other explain on these five pages invites
them to do, cannot: they land on 5.0957 and 36.4%.

Suggested wording: "…cutting the effective volatility from 25% to 14.43% would on its own
take the price to 5.0958, a fall of 36.4%; the remaining fall to 4.554751 comes from the
average's lower effective forward, since the mean of the average is below the terminal
forward. Together they account for the 43.12% gap." Not obviously a one-token fix — it needs
an authoring decision about how much of the second channel to introduce at this point in the
course, so it is flagged rather than treated as mechanical.
