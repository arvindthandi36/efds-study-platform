/* projects-3.js — applied quant-finance projects: credit risk, VaR,
   strategy backtesting, news sentiment. Appended to EFDS.projects
   by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.projects = EFDS.projects || [];

/* ------------------------------------------------------------------
   Project: Credit-risk modelling
   ------------------------------------------------------------------ */
EFDS.projects.push({
  id: "credit-risk",
  title: "Credit-risk modelling: a probability-of-default scorecard",
  subjects: ["finance", "statistics", "econometrics", "machine-learning", "data-science"],
  difficulty: "intermediate",
  estHours: 25,
  blurb: "Build, calibrate and economically evaluate a logistic-regression probability-of-default model on real consumer-credit data.",
  question: "<p>A retail lender receives a stream of loan applications and must decide which to approve. Approving an applicant who later defaults costs the lender roughly five times as much as rejecting an applicant who would have repaid, so the decision threshold — not the model alone — drives profit. Build a logistic-regression probability-of-default model whose predicted probabilities are trustworthy enough to set that threshold, and quantify in expected-cost terms what each type of classification error is worth.</p>",
  required: [
    { topic: "statistics", level: 3 },
    { topic: "data-analysis", level: 3 },
    { topic: "python", level: 3 }
  ],
  datasets: [
    {
      name: "UCI Statlog (German Credit Data)",
      url: "https://archive.ics.uci.edu/dataset/144/statlog+german+credit+data",
      note: "1,000 loan applicants, 20 attributes, good/bad outcome label; the page documents the categorical attribute codes and the 5:1 misclassification cost matrix this project uses."
    },
    {
      name: "UCI Default of Credit Card Clients",
      url: "https://archive.ics.uci.edu/dataset/350/default+of+credit+card+clients",
      note: "30,000 Taiwanese card holders, 23 features, default label (CC BY 4.0) — the larger second dataset for checking that your pipeline generalises."
    }
  ],
  milestones: [
    "Download german.data, decode every categorical attribute code into readable labels using the page documentation, and assemble a tidy DataFrame with the good/bad outcome coded 0/1.",
    "Exploratory analysis: outcome rate overall and by key attributes (credit history, purpose, savings); note the class imbalance and write down, before modelling, which three variables you expect to matter most.",
    "Make one stratified train/test split with a fixed seed and lock the test set away; all exploration and tuning happens on the training portion only.",
    "Fit a small baseline logit on three interpretable features inside a scikit-learn Pipeline (encoding and scaling fitted on training data only); interpret each coefficient as an odds ratio.",
    "Fit the full model with all attributes; compare against the baseline with AUC and a likelihood-ratio test, and check coefficient signs against your pre-registered expectations.",
    "Assess calibration: split predicted default probabilities into deciles, plot mean predicted probability against observed default rate, and compute the Brier score.",
    "Confusion-matrix economics: over a grid of thresholds compute expected cost under the dataset's 5:1 cost matrix, plot cost against threshold, select the cost-minimising operating point, and contrast it with the naive 0.5 threshold.",
    "Re-run the identical pipeline on the Default of Credit Card Clients dataset and compare AUC, calibration and the chosen threshold across the two populations.",
    "Write the model card: data, method, performance, chosen threshold, limitations, and what you would monitor if the model went into production."
  ],
  maths: [
    "Logistic function and log-odds: \\(p = 1/(1 + e^{-x^{\\top}\\beta})\\)",
    "Maximum-likelihood estimation of Bernoulli outcomes",
    "Odds-ratio interpretation: a one-unit rise in \\(x_j\\) multiplies the odds by \\(e^{\\beta_j}\\)",
    "Expected-cost minimisation over the decision threshold",
    "Brier score as a mean squared error of predicted probabilities"
  ],
  econometrics: [
    "Logistic regression by maximum likelihood",
    "ROC curve, AUC and the Gini coefficient (2·AUC − 1)",
    "Calibration (reliability) curves and the Brier score",
    "Likelihood-ratio tests for nested specifications",
    "L2 regularisation and its effect on coefficient stability",
    "Stratified splitting and k-fold cross-validation"
  ],
  coding: [
    "Python with pandas and NumPy",
    "scikit-learn Pipeline and ColumnTransformer, with encoding and scaling fitted on training folds only",
    "matplotlib for ROC, calibration and cost-versus-threshold plots",
    "Fixed random seeds and a requirements.txt for reproducibility"
  ],
  deliverables: [
    "A reproducible repository that runs end-to-end from the raw download",
    "ROC and calibration figures with honest captions",
    "A threshold-versus-expected-cost table and the chosen operating point",
    "A two-page model card written for a non-technical credit officer"
  ],
  rubric: [
    { criterion: "Data preparation and leak-free pipeline", weight: 20, desc: "Categorical codes decoded correctly; all preprocessing fitted inside the training folds; test set untouched until the end." },
    { criterion: "Model correctness and interpretation", weight: 20, desc: "Logit fitted properly; coefficients read as odds ratios, not causal effects; baseline-versus-full comparison done with a named test." },
    { criterion: "Discrimination and calibration analysis", weight: 20, desc: "AUC reported with context; decile reliability curve produced and interpreted; Brier score computed and explained." },
    { criterion: "Confusion-matrix economics", weight: 20, desc: "Expected cost computed over a threshold grid under the 5:1 matrix; chosen threshold defended; comparison with the 0.5 default made explicit." },
    { criterion: "Reproducibility and write-up", weight: 20, desc: "One command reruns everything; the model card states limitations and monitoring plans, not only successes." }
  ],
  commonErrors: [
    "Fitting the scaler or encoder on the full dataset before splitting — information leaks from test to train and every later metric is flattered.",
    "Reporting accuracy on imbalanced classes: a model that approves everyone can look respectable on accuracy while losing the maximum possible amount on defaults.",
    "Treating a high AUC as proof the probabilities are usable — AUC measures ranking only, and an uncalibrated model can order applicants well while mispricing every loan.",
    "Reading coefficients causally ('this attribute reduces default risk') when the data are observational and the attributes are correlated.",
    "Tuning the approval threshold on the test set, then quoting test-set cost as an unbiased estimate of future performance.",
    "Letting one-hot encoding create perfect collinearity (the dummy-variable trap) and then over-interpreting the resulting coefficients."
  ],
  robustness: [
    "Re-estimate with 5-fold cross-validation and report the spread of AUC and Brier scores, not a single split.",
    "Bootstrap the training set and check the sign stability of the headline coefficients.",
    "Vary the misclassification cost ratio around 5:1 (say 3:1 to 8:1) and show how the optimal threshold moves.",
    "Repeat the full pipeline on the Taiwan credit-card dataset and compare conclusions across populations."
  ],
  extensions: [
    "Add a gradient-boosted benchmark and discuss why a lender might still deploy the logit: interpretability, monotonicity and regulatory review.",
    "Recalibrate scores with isotonic regression or Platt scaling and quantify the Brier-score improvement.",
    "Build a points-based scorecard using weight-of-evidence binning of the continuous attributes.",
    "Write a one-page discussion of reject inference: historical credit data describe past approvals, so what population does the model really score?"
  ],
  interviewPoints: [
    "Explain the difference between discrimination (AUC) and calibration (reliability), and why a lender pricing loans needs both.",
    "Defend your chosen threshold from the 5:1 cost matrix and describe how the answer changes as the cost ratio moves.",
    "Why accuracy is a misleading metric for imbalanced credit data, and what you report instead.",
    "What would happen to this model in a recession: population drift, and why banks monitor calibration through time.",
    "Where logistic regression sits in a modern bank next to machine-learning challenger models."
  ],
  github: [
    "credit-risk/",
    "├── README.md  (question, findings, how to reproduce)",
    "├── data/  (raw + processed, gitignored)",
    "├── notebooks/",
    "│   ├── 01-eda.ipynb",
    "│   └── 02-model-and-calibration.ipynb",
    "├── src/  (features.py, evaluate.py, thresholds.py)",
    "├── reports/figures/  (roc.png, calibration.png, cost-curve.png)",
    "└── requirements.txt"
  ]
});

/* ------------------------------------------------------------------
   Project: Value-at-Risk engine
   ------------------------------------------------------------------ */
EFDS.projects.push({
  id: "var-engine",
  title: "Value-at-Risk engine with a Kupiec backtest",
  subjects: ["quant-finance", "probability", "statistics", "programming"],
  difficulty: "intermediate",
  estHours: 30,
  blurb: "Implement historical, parametric and Monte Carlo VaR with expected shortfall for a small equity portfolio, then backtest the exceptions with the Kupiec test.",
  question: "<p>A risk manager must report, every day, a one-day 99% Value-at-Risk figure for a small equity portfolio, and the model's exceptions — days when the realised loss exceeds the forecast — will be counted. Build an engine that produces historical, parametric and Monte Carlo VaR plus expected shortfall, then run a rolling backtest over the final year of data: did each method produce roughly the number of exceptions it promised, and does the Kupiec test agree?</p>",
  required: [
    { topic: "probability", level: 3 },
    { topic: "statistics", level: 3 },
    { topic: "python", level: 3 }
  ],
  datasets: [
    {
      name: "S&P 500 stock data (Kaggle, camnugent)",
      url: "https://www.kaggle.com/datasets/camnugent/sandp500",
      note: "Five years of daily prices for S&P 500 constituent stocks; pick four or five liquid tickers and fixed weights to form the portfolio. A free Kaggle account is needed to download."
    },
    {
      name: "Kenneth French Data Library",
      url: "https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html",
      note: "Daily factor and portfolio return files in CSV — an alternative returns source with decades of history if you prefer research portfolios to individual stocks."
    }
  ],
  milestones: [
    "Choose four or five liquid tickers and fixed portfolio weights; construct daily simple and log returns and reconcile the two so you can state exactly when the distinction matters.",
    "Historical simulation: compute one-day 99% VaR and expected shortfall as the empirical 1% quantile of portfolio returns and the mean loss beyond it, using a 250-day window; state your quantile-interpolation convention explicitly.",
    "Parametric (variance–covariance) VaR: estimate the covariance matrix, form portfolio volatility \\(\\sigma_p\\), and report \\(2.33\\,\\sigma_p\\) (the 99% normal quantile) net of the near-zero daily mean; document the normality assumption you are making.",
    "Monte Carlo VaR: draw 100,000 correlated return vectors using the Cholesky factor of the covariance matrix, form portfolio profit-and-loss, and read off the quantile and expected shortfall; confirm convergence towards the parametric answer as draws increase.",
    "Diagnostics: compute kurtosis and a Jarque–Bera test on portfolio returns; quantify how heavy the 1% tail is relative to the normal and predict which methods will understate risk.",
    "Rolling backtest: for each day in the final year, compute all three VaR forecasts using only data available the previous evening, and record whether the realised loss exceeded each forecast.",
    "Kupiec proportion-of-failures test per method: compare each exception count with the 1% target using the likelihood-ratio statistic against the 3.84 critical value of \\(\\chi^2_1\\); as a worked reference, 11 exceptions in 500 days gives LR ≈ 5.42 (reject) while 9 gives LR ≈ 2.61 (do not reject).",
    "Examine the exception days: how much worse than VaR were the realised losses, and which method's expected shortfall anticipated them best?",
    "Write a comparison memo: which method you would put into production, its known blind spots, and which volatility estimator (equal-weight window versus EWMA) you would pair with it."
  ],
  maths: [
    "Empirical quantiles and order statistics",
    "Normal quantiles: \\(z_{0.99} \\approx 2.33\\), \\(z_{0.95} \\approx 1.645\\)",
    "Covariance matrices and Cholesky factorisation for correlated simulation",
    "Expected shortfall \\(\\mathrm{ES}_{99} = \\mathbb{E}[\\,L \\mid L > \\mathrm{VaR}_{99}\\,]\\)",
    "Log versus simple returns, and square-root-of-time scaling with its i.i.d. caveat"
  ],
  econometrics: [
    "Historical simulation and empirical quantile estimation",
    "Variance–covariance (parametric) VaR estimation",
    "Monte Carlo simulation from a fitted multivariate distribution",
    "EWMA volatility (the RiskMetrics choice \\(\\lambda = 0.94\\)) versus equal-weighted windows",
    "Kupiec proportion-of-failures likelihood-ratio backtest against \\(\\chi^2_1\\)",
    "Jarque–Bera and kurtosis diagnostics for fat tails"
  ],
  coding: [
    "Python with pandas and NumPy, vectorised return and window calculations",
    "NumPy random Generator with Cholesky-based correlated draws and a fixed seed",
    "matplotlib for the rolling VaR band with exception days marked",
    "One function per VaR method behind a common interface, each covered by pytest unit tests",
    "A single configuration block for window length, confidence level and portfolio weights"
  ],
  deliverables: [
    "A VaR engine module exposing the three methods behind one interface",
    "A backtest report: rolling 99% VaR versus realised profit-and-loss with exceptions marked",
    "A Kupiec test table across methods and confidence levels",
    "A short memo comparing the methods and recommending one, with caveats"
  ],
  rubric: [
    { criterion: "Correct implementation of the three VaR methods", weight: 30, desc: "Consistent sign convention; correct quantiles; covariance and Cholesky used properly; Monte Carlo converges to the parametric benchmark under normality." },
    { criterion: "Expected shortfall", weight: 10, desc: "ES computed correctly for all three methods and interpreted as the conditional mean beyond VaR, not a synonym for it." },
    { criterion: "Rolling backtest and Kupiec test", weight: 25, desc: "Forecasts use only prior information; exceptions counted correctly; likelihood-ratio statistic computed and compared with 3.84 with a stated conclusion." },
    { criterion: "Tail diagnostics and method comparison", weight: 15, desc: "Fat tails quantified; predictions about which method understates risk made before the backtest and checked after it." },
    { criterion: "Code quality and tests", weight: 10, desc: "Vectorised, seeded, unit-tested; one configuration block controls the experiment." },
    { criterion: "Write-up", weight: 10, desc: "The memo gives a defensible recommendation and states the engine's blind spots honestly." }
  ],
  commonErrors: [
    "Sign confusion: quoting VaR as a negative return in some functions and a positive loss in others, so exceptions are counted against the wrong tail.",
    "Using the return of day t inside the window that forecasts VaR for day t — a one-day lookahead that materially flatters the backtest.",
    "Scaling one-day VaR by the square root of ten and treating the result as exact: the rule assumes i.i.d. returns and misstates multi-day risk when volatility clusters.",
    "Including the sample mean as a daily drift in the simulation: over one day it is statistically indistinguishable from zero and adds estimation noise, not information.",
    "Comparing raw exception counts with the expected number and stopping there — with 250 days at 99% you expect 2.5 exceptions, and observing 5 is not by itself evidence of failure (its Kupiec LR is below 3.84); the formal test is the point.",
    "Ignoring the quantile-interpolation convention: with 250 observations the 1% quantile falls between order statistics, and the interpolation choice moves VaR noticeably."
  ],
  robustness: [
    "Repeat the backtest with a 500-day window and at 95% confidence; check that conclusions are not artefacts of one configuration.",
    "Replace the normal with a Student-t distribution in the Monte Carlo and compare the tail estimates.",
    "Split the sample into calm and turbulent subperiods and re-run the Kupiec test in each.",
    "Swap equal-weighted volatility for EWMA and measure how quickly each VaR forecast responds after a volatility spike."
  ],
  extensions: [
    "Add the Christoffersen independence test so clustered exceptions are penalised, not only their total count.",
    "Implement filtered historical simulation: historical standardised residuals rescaled by current EWMA volatility.",
    "Fit a GARCH(1,1) model with an existing library and compare its exception record with your three methods.",
    "Add an FX or bond position to the portfolio and handle the additional risk factor honestly."
  ],
  interviewPoints: [
    "Why 99% VaR says nothing about how bad the worst 1% of days is, and how expected shortfall repairs that.",
    "VaR can fail sub-additivity while ES is coherent — sketch the classic two-position example that shows it.",
    "Why exceptions cluster in real markets and what that implies for the independence assumption behind the Kupiec test.",
    "The trade-off between responsive (EWMA, GARCH) and stable (long equal-weight window) volatility estimates — if you have used EWMA weighting in trend-following research, draw the parallel explicitly.",
    "How a regulator's backtesting mindset (counting exceptions) differs from a trading desk's risk mindset."
  ],
  github: [
    "var-engine/",
    "├── README.md  (question, methods, backtest verdict)",
    "├── data/  (raw + processed, gitignored)",
    "├── src/",
    "│   ├── returns.py  (portfolio construction)",
    "│   ├── var_methods.py  (historical, parametric, monte_carlo)",
    "│   └── backtest.py  (rolling forecasts, Kupiec)",
    "├── tests/  (test_var_methods.py, test_backtest.py)",
    "├── reports/figures/  (var-band.png, exceptions.png)",
    "└── requirements.txt"
  ]
});

/* ------------------------------------------------------------------
   Project: Trading-strategy backtest
   ------------------------------------------------------------------ */
EFDS.projects.push({
  id: "strategy-backtest",
  title: "Trading-strategy backtest: moving averages under honest conditions",
  subjects: ["quant-finance", "finance", "statistics", "data-science", "programming"],
  difficulty: "advanced",
  estHours: 35,
  blurb: "Backtest a moving-average trading rule under strict no-lookahead discipline with transaction costs, and stress-test the result against overfitting.",
  question: "<p>A colleague claims that a moving-average crossover rule on an equity index ETF 'beats the market'. Test the claim under strict no-lookahead discipline and realistic transaction costs, benchmarked against buy-and-hold. Then decide whether any observed outperformance survives out-of-sample validation and honest multiple-testing accounting — or whether the strategy is an artefact of parameter search.</p>",
  required: [
    { topic: "data-analysis", level: 4 },
    { topic: "statistics", level: 3 },
    { topic: "quant-finance-applications", level: 3 }
  ],
  datasets: [
    {
      name: "Huge Stock Market Dataset (Kaggle, Boris Marjanovic)",
      url: "https://www.kaggle.com/datasets/borismarjanovic/price-volume-data-for-all-us-stocks-etfs",
      note: "Full-history daily price and volume files for thousands of US stocks and ETFs (series end in 2017); a long index-ETF history such as SPY suits moving-average rules well."
    },
    {
      name: "Kenneth French Data Library",
      url: "https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html",
      note: "Daily market returns for the buy-and-hold benchmark, and the momentum factor for comparing your rule with the academic anomaly."
    },
    {
      name: "S&P 500 stock data (Kaggle, camnugent)",
      url: "https://www.kaggle.com/datasets/camnugent/sandp500",
      note: "Five-year constituent-level daily panel — the natural dataset for the cross-sectional momentum extension."
    }
  ],
  milestones: [
    "Write the hypothesis before touching data: instrument, rule family (for example a 50/200-day moving-average crossover), holding logic, cost assumption, evaluation metrics, and what result would make you abandon the idea.",
    "Load a long daily history for one index ETF; handle missing days, spot-check a handful of dates against a second source, and split off the final third of the sample as untouched out-of-sample data.",
    "Implement the rule vectorised: compute both moving averages, generate a long/flat position series, and lag it with .shift(1) so that today's position uses only yesterday's information; add an automated test that fails whenever a position depends on same-day data.",
    "Apply transaction costs as basis points charged on every change of position, and report turnover so the cost drag is auditable.",
    "On the training sample only, compute CAGR, annualised volatility, Sharpe ratio, maximum drawdown and time-in-market for the rule and for buy-and-hold, gross and net of costs.",
    "Sweep both window lengths over a grid and plot the in-sample Sharpe heatmap; describe its geography — a broad stable plateau or a single sharp spike, the signature of overfitting.",
    "Freeze the parameters chosen in-sample, run exactly once on the untouched out-of-sample third, and quantify the degradation between in-sample and out-of-sample performance.",
    "Inference: test whether the strategy's mean daily excess return over buy-and-hold differs from zero using Newey–West standard errors, and bootstrap a confidence interval for the Sharpe ratio.",
    "Deliver the verdict memo: net of costs and honest inference, is there evidence of an edge, and what further evidence would you demand before risking money?"
  ],
  maths: [
    "Geometric compounding and log returns",
    "Annualised Sharpe ratio \\(\\mathrm{SR} = \\sqrt{252}\\;\\bar{r}/\\hat{\\sigma}\\), and when the formula misleads",
    "Maximum drawdown as a functional of the running maximum",
    "Moving averages as linear filters on the price series",
    "Upward bias of the maximum over many searched variants (multiple comparisons)"
  ],
  econometrics: [
    "Hypothesis test on mean excess returns",
    "Newey–West heteroskedasticity- and autocorrelation-consistent standard errors",
    "Block bootstrap confidence intervals for the Sharpe ratio",
    "Walk-forward (rolling out-of-sample) validation",
    "Data-snooping awareness: adjusting the evidential bar for the number of variants searched"
  ],
  coding: [
    "Vectorised pandas backtest (positions, returns, costs) with no Python loop over days",
    "Explicit .shift(1) signal lagging plus an assertion test that detects lookahead",
    "Parameter-sweep grid with a Sharpe heatmap plot",
    "pytest tests on a toy price series where the correct profit-and-loss is hand-computable",
    "requirements.txt and a fixed data snapshot for reproducibility"
  ],
  deliverables: [
    "A vectorised backtester with tests demonstrating the absence of lookahead",
    "Equity curves for strategy and buy-and-hold, gross and net of costs",
    "The parameter-sweep heatmap with in-sample and out-of-sample results side by side",
    "A verdict memo answering the research question with effect sizes and uncertainty"
  ],
  rubric: [
    { criterion: "No-lookahead discipline", weight: 25, desc: "Signals lagged in code; an automated test proves it; the write-up explains the mechanism rather than asserting good intentions." },
    { criterion: "Transaction-cost modelling", weight: 10, desc: "Costs charged on every position change; turnover reported; gross and net results shown separately." },
    { criterion: "Performance statistics", weight: 15, desc: "CAGR, volatility, Sharpe, maximum drawdown and time-in-market computed correctly and reconciled against a hand calculation on a short window." },
    { criterion: "Overfitting and out-of-sample analysis", weight: 25, desc: "Heatmap interpreted honestly; out-of-sample data touched exactly once; in-sample versus out-of-sample degradation quantified." },
    { criterion: "Statistical inference", weight: 15, desc: "Newey–West test and bootstrap interval computed and interpreted; the number of searched variants acknowledged in the conclusion." },
    { criterion: "Write-up", weight: 10, desc: "A decision-quality memo: claim, evidence, uncertainty, and what would change the verdict." }
  ],
  commonErrors: [
    "Trading on the same closing price the signal was computed from — the lag must be enforced by code and covered by a test, not left to intention.",
    "Survivorship bias: testing the rule on assets selected because they exist and prospered today.",
    "Running dozens of parameter pairs, reporting the best, and quoting its in-sample Sharpe as though it were a single pre-registered test.",
    "Quoting results gross of costs; a fast-trading rule can lose its entire edge to a few basis points per trade.",
    "Annualising the Sharpe ratio with the square root of 252 on autocorrelated or overlapping returns, overstating it.",
    "Comparing total returns while ignoring that the rule is in cash part of the time — the fair comparison is risk-adjusted."
  ],
  robustness: [
    "Perturb both moving-average windows by a few days; a real effect should not vanish under small perturbations.",
    "Re-run the backtest at double and at half the assumed transaction cost.",
    "Test the identical rule on a second instrument, and on a placebo series of shuffled returns where any measured edge must be spurious.",
    "Walk-forward: re-choose parameters in each training window, trade them in the following window, and report only the stitched out-of-sample equity curve."
  ],
  extensions: [
    "Implement a cross-sectional momentum sort across many stocks and compare with the Ken French momentum factor.",
    "Add volatility targeting to the rule and examine whether risk-adjusted performance improves.",
    "Estimate capacity: at what assumed cost and slippage level does the edge disappear entirely?",
    "Apply a deflated-Sharpe or bootstrap reality-check procedure across the whole parameter grid rather than the single chosen point."
  ],
  interviewPoints: [
    "Walk through exactly how you proved there is no lookahead — interviewers probe this mechanically, line by line.",
    "Explain why the best in-sample Sharpe among many variants is biased upwards, and how walk-forward testing reduces the bias.",
    "What evidential bar you would demand from a searched strategy, and why the conventional t-statistic threshold of about 2 is too low after a search.",
    "How transaction costs and turnover interact — why a weaker slow signal can beat a stronger fast one net of costs.",
    "The economics of trend-following: who is on the other side of the trade, and why might the effect persist or decay?"
  ],
  github: [
    "strategy-backtest/",
    "├── README.md  (hypothesis, method, verdict)",
    "├── data/  (raw + snapshot, gitignored)",
    "├── src/",
    "│   ├── signals.py  (moving averages, lagged positions)",
    "│   ├── backtest.py  (returns, costs, stats)",
    "│   └── sweep.py  (parameter grid, walk-forward)",
    "├── tests/  (test_no_lookahead.py, test_toy_pnl.py)",
    "├── reports/figures/  (equity-curves.png, sharpe-heatmap.png)",
    "└── requirements.txt"
  ]
});

/* ------------------------------------------------------------------
   Project: Financial-news sentiment analysis
   ------------------------------------------------------------------ */
EFDS.projects.push({
  id: "news-sentiment",
  title: "Financial-news sentiment and next-day returns",
  subjects: ["data-science", "finance", "statistics", "econometrics", "programming"],
  difficulty: "intermediate",
  estHours: 22,
  blurb: "Score daily financial news headlines with the Loughran–McDonald word lists and test honestly whether aggregate sentiment predicts next-day index returns.",
  question: "<p>Financial commentary insists that news drives markets, yet careful studies find the measurable next-day effect of headline sentiment is small at best. Score daily news headlines with the finance-specific Loughran–McDonald word lists and test whether aggregate sentiment predicts next-day index movements. A well-executed null result counts as success here: the deliverable is a credible estimate with uncertainty, not a positive finding.</p>",
  required: [
    { topic: "python", level: 3 },
    { topic: "data-analysis", level: 3 },
    { topic: "statistics", level: 3 }
  ],
  datasets: [
    {
      name: "Loughran–McDonald Master Dictionary",
      url: "https://sraf.nd.edu/loughranmcdonald-master-dictionary/",
      note: "Finance-specific word lists (negative, positive, uncertainty, litigious, strong and weak modal, constraining) in CSV/XLSX from Notre Dame's SRAF; free for academic research use."
    },
    {
      name: "Daily News for Stock Market Prediction (Kaggle, aaron7sun)",
      url: "https://www.kaggle.com/datasets/aaron7sun/stocknews",
      note: "Daily top news headlines from 2008–2016 paired with a Dow Jones up/down label — the main corpus for this study. A free Kaggle account is needed to download."
    },
    {
      name: "Sentiment Analysis for Financial News (Kaggle, ankurzing)",
      url: "https://www.kaggle.com/datasets/ankurzing/sentiment-analysis-for-financial-news",
      note: "Financial news sentences hand-labelled positive/neutral/negative (the Financial PhraseBank) — use it to validate your lexicon scorer before trusting it on headlines."
    }
  ],
  milestones: [
    "Download the Loughran–McDonald master dictionary and extract the positive and negative word lists into Python sets; record the dictionary version you used for reproducibility.",
    "Validate the scorer: score the labelled Financial PhraseBank sentences with a net-tone rule and report a confusion matrix against the human labels, so you know the lexicon's error rate before applying it to headlines.",
    "Build the corpus: load the daily headlines dataset, clean and tokenise each day's headlines, and compute a daily aggregate sentiment score such as \\((\\mathrm{pos} - \\mathrm{neg})/(\\mathrm{pos} + \\mathrm{neg})\\), plus a headline word count.",
    "Construct the return alignment: map each calendar day's news to the next trading day's index movement, documenting the weekend and holiday rule in one place, and assert in code that no return window precedes its news.",
    "Exploratory pass: plot the sentiment series, examine its autocorrelation, and inspect its behaviour around the major stress episodes inside the 2008–2016 sample.",
    "Main test: regress next-day returns (or the up/down label, via a linear probability model or logit) on today's sentiment with Newey–West standard errors; report the coefficient, its confidence interval and the fraction of variance explained — expect the effect, if any, to be small.",
    "Event sorts: compare average next-day outcomes after the most negative decile of sentiment days against the most positive decile, with a bootstrap interval on the difference.",
    "Robustness and honesty pass: run your pre-declared robustness list, count every specification you tried, and present results as a family rather than selecting the best.",
    "Write the study as a short research note: method, point estimates with uncertainty, why a null is credible here, and what a better-identified design would require."
  ],
  maths: [
    "Ratio-based sentiment scores such as \\((\\mathrm{pos} - \\mathrm{neg})/(\\mathrm{pos} + \\mathrm{neg})\\)",
    "Pearson and Spearman correlation",
    "Ordinary least squares with a lagged regressor",
    "Binomial reasoning about directional hit rates",
    "Standard-error inflation under autocorrelation — why Newey–West is needed"
  ],
  econometrics: [
    "OLS regression of next-day returns on lagged sentiment",
    "Newey–West heteroskedasticity- and autocorrelation-consistent standard errors",
    "Logit or linear probability model for the up/down label",
    "Decile event sorts with bootstrap intervals",
    "An out-of-sample split to guard against specification search"
  ],
  coding: [
    "Text cleaning and tokenisation in Python (regular expressions, lower-casing)",
    "Set-based lookups against the Loughran–McDonald word lists for speed",
    "pandas date alignment merging calendar-dated news onto trading days",
    "statsmodels OLS with Newey–West covariance",
    "matplotlib for time-series and event-sort figures"
  ],
  deliverables: [
    "A sentiment-scoring pipeline validated against the labelled sentences",
    "A merged daily dataset of sentiment scores and next-day outcomes",
    "Regression tables and event-sort figures with uncertainty",
    "A research note that reports effect sizes honestly, including null results"
  ],
  rubric: [
    { criterion: "Text pipeline and lexicon validation", weight: 20, desc: "Tokenisation is defensible; the scorer's error rate against the labelled sentences is measured and reported before use." },
    { criterion: "Timing alignment", weight: 20, desc: "The news-to-return mapping is documented, handles weekends and holidays, and is guarded by an in-code assertion." },
    { criterion: "Statistical analysis", weight: 25, desc: "Correct regression with Newey–West errors; event sorts with intervals; effect sizes stated in economic units, not only t-statistics." },
    { criterion: "Honest interpretation", weight: 20, desc: "All tried specifications reported; a null result is analysed for what it can and cannot rule out; no cherry-picking." },
    { criterion: "Code quality and reproducibility", weight: 15, desc: "One command reruns the study from raw downloads; dictionary version and seeds recorded." }
  ],
  commonErrors: [
    "Correlating same-day sentiment with same-day returns and calling it prediction — markets move the news as much as news moves markets; only sentiment knowable before the return window counts.",
    "Using a general-purpose sentiment lexicon: words such as 'liability', 'cost' or 'crude' are neutral in finance but score negative in generic lists — precisely the failure the Loughran–McDonald lists were built to fix.",
    "Normalising sentiment scores with full-sample statistics (mean and standard deviation over all dates) — a quiet form of lookahead.",
    "Running many variants across lexicons, lags and subsamples and reporting the one significant t-statistic without accounting for the search.",
    "Mismatching calendars: weekend and holiday news must map onto the next trading day, not be silently dropped or double-counted."
  ],
  robustness: [
    "Score with negative-word counts alone as well as the net ratio; conclusions should not hinge on the formula.",
    "Lag sensitivity: test next-day, two-day and weekly horizons and report all of them together.",
    "Exclude the 2008–09 crisis period and re-estimate on the calmer remainder.",
    "Placebo test: shuffle the sentiment dates and confirm the apparent effect disappears."
  ],
  extensions: [
    "Benchmark the lexicon against a small pretrained transformer sentiment model on the same labelled sentences.",
    "Build an uncertainty index from the Loughran–McDonald uncertainty list and relate it to realised volatility rather than returns.",
    "Study sentiment dispersion — disagreement across a single day's headlines — as a separate signal.",
    "Formalise one pre-registered specification, run it exactly once, and compare its verdict with your exploratory results."
  ],
  interviewPoints: [
    "Why finance-specific word lists outperform general sentiment lexicons on financial text.",
    "State your timing convention precisely: what was knowable at the close you trade at, and how the code enforces it.",
    "Why a clean null result is informative — and what effect size your test had the power to detect.",
    "If headline sentiment predicted returns strongly and publicly, why would you expect the effect to shrink? Connect the answer to market efficiency.",
    "What would change if this pipeline went live: source drift, feed latency, and the gap between historical and real-time data."
  ],
  github: [
    "news-sentiment/",
    "├── README.md  (question, method, findings incl. nulls)",
    "├── data/  (raw dictionary + corpora, gitignored)",
    "├── src/",
    "│   ├── lexicon.py  (load word lists, score text)",
    "│   ├── align.py  (news-to-trading-day mapping)",
    "│   └── analysis.py  (regressions, event sorts)",
    "├── tests/  (test_scoring.py, test_alignment.py)",
    "├── reports/figures/  (sentiment-series.png, event-sorts.png)",
    "└── requirements.txt"
  ]
});
