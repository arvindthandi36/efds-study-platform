/* projects-2.js — factor investing, portfolio optimisation, bond tool,
   options tool, volatility forecasting. Dataset URLs verified 2 August 2026
   (Ken French & Stooq & DMO via HTTP 200; FRED series pages fetched in-browser). */
window.EFDS = window.EFDS || {};
EFDS.projects = EFDS.projects || [];

EFDS.projects.push({
  id: 'factor-investing',
  title: 'Equity factor research',
  subjects: ['finance', 'quant-finance', 'econometrics', 'data-science'],
  difficulty: 'advanced', estHours: 25,
  blurb: 'Replicate the size and value effects on real factor data and confront the CAPM with them.',
  question: '<p>Do small-capitalisation and value stocks earn returns the CAPM cannot explain? Using the Fama–French research factors, measure the size and value premia over the longest available sample, test whether CAPM alphas on the SMB and HML portfolios are statistically distinguishable from zero, and assess how stable the premia are across decades.</p>',
  required: [{ topic: 'statistics', level: 3 }, { topic: 'linear-algebra', level: 3 }, { topic: 'data-analysis', level: 3 }],
  datasets: [
    { name: 'Kenneth French Data Library — research factors and portfolio sorts', url: 'https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html', note: 'Download “Fama/French 3 Factors” (monthly) and the “6 Portfolios Formed on Size and Book-to-Market” CSV files.' },
    { name: 'FRED — S&P 500 index level (SP500)', url: 'https://fred.stlouisfed.org/series/SP500', note: 'Optional market-benchmark cross-check for the recent decade.' }
  ],
  milestones: [
    'Load the monthly three-factor file; parse the header blocks carefully (the CSVs contain multiple tables) and convert percent returns to decimals.',
    'Plot cumulative log growth of £1 in Mkt-RF, SMB and HML; eyeball the eras where each premium appears and disappears.',
    'Compute annualised mean, volatility and Sharpe ratio for each factor over the full sample and by decade.',
    'Regress SMB and HML on the excess market return; report alphas with heteroskedasticity-robust standard errors and interpret the betas.',
    'Repeat on the 6 size/value-sorted portfolios: does the alpha pattern line up with the small-value corner?',
    'Sub-sample stability: split at 1963, 1993 and 2010; tabulate premia per era.',
    'Write a 1,500-word research note: what survives, what has faded, and the data-mining caveats.'
  ],
  maths: ['Log vs simple returns and compounding', 'Weighted portfolio arithmetic', 'Covariance and correlation matrices'],
  econometrics: ['OLS time-series regression', 'Robust (White) standard errors', 't-tests on alpha', 'Sub-sample stability analysis'],
  coding: ['pandas multi-table CSV parsing', 'Date indexing and resampling', 'statsmodels OLS with HC standard errors', 'Matplotlib cumulative-return charts'],
  deliverables: ['A reproducible notebook or script', 'A factor-summary table (mean/vol/Sharpe/alpha by era)', 'The research note with charts'],
  rubric: [
    { criterion: 'Data handling correctness (parsing, units, alignment)', weight: 25, desc: 'Percent/decimal conversions and date alignment are demonstrably correct; spot totals match the source file.' },
    { criterion: 'Statistical analysis', weight: 30, desc: 'Correct regressions, robust SEs, honest interpretation of alpha significance and economic size.' },
    { criterion: 'Economic interpretation', weight: 25, desc: 'Links results to the CAPM’s prediction and to the size/value literature without overclaiming.' },
    { criterion: 'Reproducibility & presentation', weight: 20, desc: 'One-command rerun; clear charts with labelled units; tidy repository.' }
  ],
  commonErrors: [
    'Treating the French files’ percent returns as decimals (inflates Sharpe ratios by 100×).',
    'Regressing raw SMB/HML levels instead of returns, or forgetting Mkt-RF is already an excess return.',
    'Reading statistical significance as economic size — a 20bp monthly alpha matters even at t = 1.8.',
    'Ignoring the multiple-comparisons problem when scanning many sorted portfolios for alpha.',
    'Survivorship worries do not apply to these research factors — claiming they do signals misunderstanding of the data construction.'
  ],
  robustness: ['Newey–West standard errors as an alternative to White', 'Rolling 10-year alpha estimates', 'Value-weighted vs equal-weighted sort comparison'],
  extensions: ['Add momentum (the Carhart factor) from the same library', 'Test a low-volatility sort', 'Out-of-sample: do post-publication premia shrink?'],
  interviewPoints: [
    'Why the CAPM predicts zero alpha for ANY portfolio, and what a persistent SMB/HML alpha therefore means.',
    'Risk-based vs mispricing explanations of the value premium — and why the distinction matters for whether it should persist.',
    'How you would decide a published factor is data-mined.'
  ],
  github: [
    'factor-research/',
    '├── README.md            (question, data sources, findings summary)',
    '├── data/                (raw French CSVs — gitignored, download script provided)',
    '├── src/get_data.py',
    '├── src/factors.py       (parsing + summary statistics)',
    '├── src/regressions.py',
    '├── notebooks/analysis.ipynb',
    '└── report/research_note.md'
  ]
});

EFDS.projects.push({
  id: 'portfolio-optimisation',
  title: 'Portfolio optimisation',
  subjects: ['quant-finance', 'finance', 'mathematics', 'programming'],
  difficulty: 'advanced', estHours: 22,
  blurb: 'Build the mean–variance frontier on real index data and test whether optimisation beats naive equal weight out of sample.',
  question: '<p>Given a small universe of index portfolios, how much does mean–variance optimisation actually improve on the 1/N rule once you estimate inputs from history and test out of sample? Construct the frontier, locate the global minimum-variance and tangency portfolios, and run an honest out-of-sample horse race.</p>',
  required: [{ topic: 'linear-algebra', level: 3 }, { topic: 'constrained-optimisation', level: 3 }, { topic: 'python', level: 3 }, { topic: 'probability', level: 3 }],
  datasets: [
    { name: 'Kenneth French Data Library — 10 Industry Portfolios (monthly)', url: 'https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html', note: 'Long, clean monthly return history for a 10-asset universe.' },
    { name: 'Stooq — daily index history as CSV', url: 'https://stooq.com/q/d/l/?s=%5Espx&i=d', note: 'CSV endpoint (here: S&P 500, symbol ^spx); swap symbols for other indices if you prefer a market-index universe. May require a browser (anti-bot verification) — download the CSV in a browser or fall back to the Ken French/FRED alternatives listed.' },
    { name: 'FRED — 10-year Treasury yield (DGS10)', url: 'https://fred.stlouisfed.org/series/DGS10', note: 'A defensible risk-free/rate context series for the tangency calculation.' }
  ],
  milestones: [
    'Load monthly returns for the 10-industry universe; verify units and date range.',
    'Estimate the mean vector and covariance matrix on an initial 20-year window; check the covariance matrix is positive definite (all eigenvalues > 0).',
    'Solve for the global minimum-variance portfolio with the closed form w = Σ⁻¹1 / (1ᵀΣ⁻¹1); verify weights sum to one.',
    'Trace the frontier by solving minimise wᵀΣw subject to wᵀμ = target, wᵀ1 = 1 (Lagrange or numerical); plot it with the individual assets.',
    'Compute the tangency portfolio for a stated risk-free rate; mark the capital market line.',
    'Out-of-sample: re-estimate inputs each year on a rolling window, hold GMV / tangency / equal-weight for the next year; compare Sharpe ratios and drawdowns over the full test period.',
    'Discuss estimation error: why does 1/N so often survive the comparison?'
  ],
  maths: ['Quadratic forms and positive definiteness', 'Lagrange multipliers with two constraints', 'Matrix inversion and the GMV closed form'],
  econometrics: ['Rolling estimation windows', 'Sharpe-ratio comparison with standard errors', 'Sensitivity of weights to input perturbation'],
  coding: ['NumPy linear algebra (solve, eigvalsh)', 'A frontier solver (closed-form or scipy.optimize)', 'A strict no-lookahead backtest loop', 'Weight and frontier visualisations'],
  deliverables: ['Frontier chart with GMV, tangency, assets and CML', 'Out-of-sample performance table', 'A 1,000-word findings memo on optimisation vs 1/N'],
  rubric: [
    { criterion: 'Mathematical correctness', weight: 30, desc: 'Closed-form GMV verified against the numerical optimiser; constraints hold to numerical tolerance.' },
    { criterion: 'Backtest hygiene', weight: 30, desc: 'No look-ahead: weights at time t use only data through t; costs at least discussed.' },
    { criterion: 'Analysis & honesty', weight: 25, desc: 'Estimation error confronted head-on; conclusions sized to the evidence.' },
    { criterion: 'Code quality & reproducibility', weight: 15, desc: 'Functions tested (weights sum, PSD check); single-command rerun.' }
  ],
  commonErrors: [
    'Estimating Σ and μ on the full sample and then “backtesting” on the same years — look-ahead in its purest form.',
    'Annualising monthly volatility with ×12 instead of ×√12.',
    'Letting the optimiser take extreme long–short positions and not noticing the covariance matrix is near-singular.',
    'Comparing strategies on mean return alone and ignoring risk and drawdown.',
    'Reporting weights to four decimal places as if the inputs supported that precision.'
  ],
  robustness: ['Shrink the covariance matrix (Ledoit–Wolf-style toward the diagonal) and re-run', 'No-short-sale constrained frontier comparison', 'Sub-period results (pre/post 2000)'],
  extensions: ['Add a risk-parity portfolio to the horse race', 'Bootstrap the difference in Sharpe ratios', 'Transaction-cost sensitivity analysis'],
  interviewPoints: [
    'Walking through the GMV closed form and what each symbol means.',
    'Why optimised portfolios often lose to 1/N out of sample (estimation error concentrates in the mean vector).',
    'What positive definiteness of Σ guarantees and how you would detect near-singularity.'
  ],
  github: [
    'portfolio-optimisation/',
    '├── README.md',
    '├── src/data.py          (French/Stooq loaders)',
    '├── src/frontier.py      (closed forms + numerical solver + PSD checks)',
    '├── src/backtest.py      (rolling out-of-sample loop)',
    '├── tests/test_frontier.py',
    '└── report/memo.md'
  ]
});

EFDS.projects.push({
  id: 'bond-pricing-tool',
  title: 'Bond-pricing and duration tool',
  subjects: ['finance', 'quant-finance', 'programming', 'mathematics'],
  difficulty: 'intermediate', estHours: 15,
  blurb: 'A clean, tested bond calculator: price, yield, duration, convexity — validated against real gilt data.',
  question: '<p>Build a bond library a desk would trust: given coupon, maturity and yield it must return price, Macaulay and modified duration and convexity; given price it must solve for yield by Newton–Raphson. How well do duration and duration-plus-convexity approximations track true price changes for realistic yield moves?</p>',
  required: [{ topic: 'sequences-series', level: 3 }, { topic: 'differentiation', level: 3 }, { topic: 'python', level: 3 }],
  datasets: [
    { name: 'UK Debt Management Office — gilt market data', url: 'https://www.dmo.gov.uk/data/', note: 'Gilts in issue with coupons and maturities, for realistic test cases.' },
    { name: 'FRED — 10-year Treasury constant-maturity yield (DGS10)', url: 'https://fred.stlouisfed.org/series/DGS10', note: 'A yield series for scenario inputs.' }
  ],
  milestones: [
    'Write price(coupon, face, years, ytm, freq) from the discounted cash-flow sum; unit-test against hand-verified cases (e.g. the 2-year 5% coupon at 4% ytm = 101.89).',
    'Implement yield-from-price with Newton–Raphson using the analytic derivative (which is −price × modified duration × price-scale); handle non-convergence.',
    'Add Macaulay duration, modified duration and convexity from the cash-flow definitions.',
    'Validate: for a chosen gilt, perturb yields ±10bp/±50bp/±200bp; table true price change vs duration and duration+convexity approximations.',
    'Build a small CLI or notebook interface: input a bond, output the full analytics panel.',
    'Property tests: price decreases in yield; duration of a zero-coupon bond equals its maturity; convexity is positive.'
  ],
  maths: ['Geometric series (annuity form of the coupon leg)', 'First and second derivatives of price in yield', 'Taylor expansion for the approximation error story', 'Newton–Raphson iteration'],
  econometrics: ['None required — this is a pricing/numerics project'],
  coding: ['Clean function design with docstrings', 'pytest unit and property tests', 'Newton–Raphson with convergence guards', 'A results table generator'],
  deliverables: ['The tested library', 'The approximation-error table and chart', 'A short usage README'],
  rubric: [
    { criterion: 'Numerical correctness', weight: 35, desc: 'All hand-verified cases pass; solver converges on realistic inputs and fails loudly otherwise.' },
    { criterion: 'Testing', weight: 25, desc: 'Unit + property tests cover the invariants; CI-runnable.' },
    { criterion: 'Analysis of approximations', weight: 25, desc: 'Duration vs convexity error quantified and explained via Taylor terms.' },
    { criterion: 'Code quality', weight: 15, desc: 'Readable, documented, no magic numbers.' }
  ],
  commonErrors: [
    'Mixing annual coupon rates with semi-annual periods without halving the coupon and doubling the period count.',
    'Using Macaulay where modified duration belongs in the ΔP ≈ −D*·Δy approximation.',
    'Newton–Raphson from a poor starting point oscillating on high-coupon bonds — start at the coupon rate.',
    'Quoting yield moves in percent while computing with basis points (or vice versa).'
  ],
  robustness: ['Cross-check three bonds against an independent implementation (spreadsheet formulas)', 'Extreme-input behaviour (zero coupon, near-zero yield)', 'Semi-annual vs annual convention comparison'],
  extensions: ['Add clean vs dirty price with accrued interest', 'Bootstrap a mini zero curve from three gilts', 'Key-rate durations'],
  interviewPoints: [
    'Deriving duration as the yield-derivative of price, and why convexity always helps the bondholder.',
    'Explaining Newton–Raphson and when it fails.',
    'Why long-duration bonds hurt more when rates rise — with your table as evidence.'
  ],
  github: [
    'bond-tool/',
    '├── README.md',
    '├── src/bond.py          (price, yield, duration, convexity)',
    '├── src/solver.py        (Newton–Raphson)',
    '├── tests/test_bond.py   (hand-verified + property tests)',
    '└── analysis/approximation_error.ipynb'
  ]
});

EFDS.projects.push({
  id: 'options-pricing-tool',
  title: 'Options-pricing tool',
  subjects: ['quant-finance', 'probability', 'programming', 'mathematics'],
  difficulty: 'advanced', estHours: 20,
  blurb: 'Binomial trees converging to Black–Scholes, Greeks, and put–call parity checks — a pricing engine you fully understand.',
  question: '<p>Build an option-pricing engine from first principles: a binomial tree whose price provably converges to the Black–Scholes value as steps grow, Greeks by finite difference validated against closed forms, and put–call parity as an internal consistency test. Where does the binomial price sit after 10, 100, 1,000 steps, and how fast is convergence?</p>',
  required: [{ topic: 'probability', level: 4 }, { topic: 'python', level: 3 }, { topic: 'improper-integrals', level: 3 }],
  datasets: [
    { name: 'FRED — CBOE Volatility Index (VIXCLS)', url: 'https://fred.stlouisfed.org/series/VIXCLS', note: 'Realistic implied-volatility inputs for scenarios. (Series page in the verified FRED pattern; the model itself needs no market data.)' },
    { name: 'Stooq — underlying index history', url: 'https://stooq.com/q/d/l/?s=%5Espx&i=d', note: 'For computing a historical-volatility input to compare with VIX levels. May require a browser (anti-bot verification) — download the CSV in a browser or use the FRED series as a fallback.' }
  ],
  milestones: [
    'Implement the Cox–Ross–Rubinstein binomial tree for European calls and puts (u = e^{σ√Δt}, risk-neutral probability p = (e^{rΔt} − d)/(u − d)).',
    'Implement Black–Scholes closed forms using a high-accuracy normal CDF; verify a canonical case by hand (e.g. S=100, K=100, r=5%, σ=20%, T=1: call ≈ 10.4506).',
    'Convergence study: tree price vs steps N ∈ {10, 50, 100, 500, 1000}; plot the error against 1/N.',
    'Greeks: delta, gamma, vega by central finite differences; validate against the analytic delta N(d₁) and vega.',
    'Put–call parity: C − P = S − K e^{−rT} must hold to numerical tolerance in BOTH engines — make it an automated test.',
    'American puts on the tree: early-exercise premium vs the European price.',
    'Scenario notebook: price a realistic option using a VIX-style vol and current-style rates; discuss model limitations.'
  ],
  maths: ['Risk-neutral expectation as a discounted probability-weighted sum', 'The normal CDF as an integral (your improper-integrals work)', 'Convergence rates', 'Finite-difference derivatives'],
  econometrics: ['Historical volatility estimation from log returns'],
  coding: ['Vectorised tree construction in NumPy', 'pytest with parity and convergence tests', 'Error-vs-N log-log plotting'],
  deliverables: ['The engine with tests', 'Convergence and Greeks-validation charts', 'A limitations memo (constant vol, no dividends, discrete hedging)'],
  rubric: [
    { criterion: 'Correctness vs closed forms', weight: 35, desc: 'BS values match references to 4dp; tree converges with the expected pattern.' },
    { criterion: 'Internal consistency tests', weight: 25, desc: 'Parity and Greek validations automated, not eyeballed.' },
    { criterion: 'Understanding shown', weight: 25, desc: 'Risk-neutral logic and limitations explained in your own words.' },
    { criterion: 'Code quality', weight: 15, desc: 'Vectorised, documented, reproducible.' }
  ],
  commonErrors: [
    'Using the real-world drift μ instead of the risk-free rate in the risk-neutral probability.',
    'Off-by-one in tree indexing so the payoff layer uses N−1 steps.',
    'Vega quoted per 1% vol change in one place and per 1.00 change in another.',
    'Forgetting the discount factor on the final expectation.',
    'Testing parity only at the money — it must hold everywhere.'
  ],
  robustness: ['Deep in/out-of-the-money extremes', 'Very short and very long maturities', 'Put prices via parity vs direct computation'],
  extensions: ['Continuous dividend yield', 'Implied-volatility solver (Newton–Raphson on vega)', 'Monte Carlo pricer as a third engine cross-check'],
  interviewPoints: [
    'Explaining risk-neutral pricing without invoking measure theory.',
    'Why the binomial and BS prices agree in the limit (CLT on the tree’s log-price).',
    'What breaks Black–Scholes in practice — the smile as evidence.'
  ],
  github: [
    'options-engine/',
    '├── README.md',
    '├── src/binomial.py',
    '├── src/black_scholes.py',
    '├── src/greeks.py',
    '├── tests/test_parity.py  test_convergence.py  test_greeks.py',
    '└── analysis/convergence.ipynb'
  ]
});

EFDS.projects.push({
  id: 'volatility-forecasting',
  title: 'Volatility forecasting',
  subjects: ['quant-finance', 'statistics', 'econometrics', 'data-science'],
  difficulty: 'advanced', estHours: 20,
  blurb: 'EWMA vs rolling-window volatility on index returns, evaluated properly with QLIKE — not eyeballs.',
  question: '<p>How predictable is equity-index volatility one day ahead? Estimate rolling-window and EWMA (RiskMetrics λ = 0.94) volatility forecasts on daily index returns, evaluate them against squared-return proxies with QLIKE and MSE losses, and test whether the EWMA’s advantage is statistically meaningful.</p>',
  required: [{ topic: 'statistics', level: 4 }, { topic: 'data-analysis', level: 3 }, { topic: 'quant-finance-applications', level: 2 }],
  datasets: [
    { name: 'Stooq — S&P 500 daily history (CSV endpoint)', url: 'https://stooq.com/q/d/l/?s=%5Espx&i=d', note: 'Long daily history, no API key needed; may require a browser (anti-bot verification) — download the CSV in a browser or fall back to the FRED alternatives listed.' },
    { name: 'FRED — S&P 500 (SP500)', url: 'https://fred.stlouisfed.org/series/SP500', note: 'Alternative/cross-check source for the recent decade.' },
    { name: 'FRED — VIX (VIXCLS)', url: 'https://fred.stlouisfed.org/series/VIXCLS', note: 'An implied-vol benchmark to compare your statistical forecasts against.' }
  ],
  milestones: [
    'Compute daily log returns; document the volatility stylised facts you find (clustering, fat tails, leverage asymmetry).',
    'Implement rolling-window volatility (21 and 63 days) and EWMA with λ = 0.94; annualise consistently (×√252).',
    'Forecast one day ahead out of sample over at least 15 years; never let the forecast at t use returns after t−1.',
    'Evaluate with MSE and QLIKE against the squared-return proxy; explain why QLIKE is the better loss for variance forecasts.',
    'Diebold–Mariano-style test of the loss differential between models.',
    'Compare both to lagged VIX (rescaled): does the market’s implied forecast beat your statistical ones?',
    'Write up: which model wins, by how much, and where each fails (crisis vs calm).'
  ],
  maths: ['EWMA recursion σ²ₜ = λσ²ₜ₋₁ + (1−λ)r²ₜ₋₁', 'Annualisation with √252', 'Loss-function properties'],
  econometrics: ['Out-of-sample evaluation design', 'Noisy-proxy problem (squared returns as variance proxy)', 'Diebold–Mariano test with HAC variance', 'Stationarity considerations'],
  coding: ['pandas rolling/ewm with explicit shift(1) discipline', 'A loss-evaluation module', 'Regime-split reporting'],
  deliverables: ['Forecast series chart overlaying realised proxies', 'Loss table with the DM test', 'A 1,200-word findings note'],
  rubric: [
    { criterion: 'No-lookahead discipline', weight: 30, desc: 'Every forecast is strictly ex ante; the shift logic is visible and tested.' },
    { criterion: 'Evaluation rigour', weight: 30, desc: 'QLIKE correctly implemented; DM test with sensible variance estimator; proxy noise acknowledged.' },
    { criterion: 'Interpretation', weight: 25, desc: 'Results connected to volatility clustering; crisis behaviour examined separately.' },
    { criterion: 'Code & reproducibility', weight: 15, desc: 'Clean modules, one-command rerun.' }
  ],
  commonErrors: [
    'Using rₜ² (same day) in the EWMA update for σ²ₜ — a one-day lookahead that flatters every metric.',
    'Comparing variance forecasts with MSE only; MSE with a noisy proxy heavily rewards forecast smoothness.',
    'Annualising variance with ×252 but volatility also with ×252 instead of ×√252.',
    'Sample-period cherry-picking that excludes 2008 or 2020.',
    'Reading VIX (implied, risk-neutral, 30-day) as directly comparable to a 1-day statistical forecast without rescaling.'
  ],
  robustness: ['λ sensitivity (0.90–0.97)', 'A second index (e.g. FTSE via Stooq symbol ^ukx)', 'Sub-period loss tables (calm vs crisis)'],
  extensions: ['Add a GARCH(1,1) benchmark', 'Realised volatility from intraday data if obtainable', 'Volatility-targeting strategy using your best forecast'],
  interviewPoints: [
    'Explaining volatility clustering and why it makes vol forecastable when returns are not.',
    'Why QLIKE beats MSE for variance evaluation.',
    'The difference between implied and statistical volatility, and what the VIX comparison shows.'
  ],
  github: [
    'vol-forecasting/',
    '├── README.md',
    '├── src/data.py          (Stooq/FRED loaders)',
    '├── src/models.py        (rolling, EWMA)',
    '├── src/evaluate.py      (MSE, QLIKE, DM test)',
    '├── tests/test_no_lookahead.py',
    '└── report/findings.md'
  ]
});
