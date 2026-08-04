/* projects-1.js — applied economics/data projects (part file).
   Appends to the shared EFDS.projects container; concatenated into
   data/generated.js by tools/build.py. All dataset URLs verified live
   at time of writing. */
window.EFDS = window.EFDS || {};
EFDS.projects = EFDS.projects || [];

/* ------------------------------------------------------------------
   1. Inflation forecasting
   ------------------------------------------------------------------ */
EFDS.projects.push({
  id: "inflation-forecasting",
  title: "Inflation forecasting: can you beat the naive benchmark?",
  subjects: ["economics", "econometrics", "statistics", "data-science"],
  difficulty: "intermediate",
  estHours: 25,
  blurb: "Build an AR/ARIMA forecast of UK inflation and evaluate it honestly against the naive benchmark with a rolling origin.",
  question: "<p>The Bank of England, the Treasury and every rates desk in London care about where inflation is heading. Can an autoregressive model of UK CPIH inflation beat the naive forecast — next month's rate equals this month's — once both are evaluated out of sample with a rolling origin and no lookahead? If it can, by how much and at which horizons; if it cannot, what does that say about how much structure there is to exploit in the series?</p>",
  required: [
    { topic: "statistics", level: 3 },
    { topic: "data-analysis", level: 3 },
    { topic: "econometrics", level: 2 }
  ],
  datasets: [
    {
      name: "ONS — CPIH annual rate, all items (series L55O, dataset MM23)",
      url: "https://www.ons.gov.uk/economy/inflationandpriceindices/timeseries/l55o/mm23",
      note: "The headline target series: year-on-year CPIH inflation, monthly from January 1989. CSV and XLS downloads directly from the page."
    },
    {
      name: "ONS — CPI annual rate, all items (series D7G7, dataset MM23)",
      url: "https://www.ons.gov.uk/economy/inflationandpriceindices/timeseries/d7g7/mm23",
      note: "The CPI counterpart, monthly from January 1989; peaked at 11.1% in October 2022. Use as an alternative target for robustness."
    },
    {
      name: "ONS — CPI index level, all items, 2015=100 (series D7BT, dataset MM23)",
      url: "https://www.ons.gov.uk/economy/inflationandpriceindices/timeseries/d7bt/mm23",
      note: "The index level itself. Forecasting log-differences of the index and converting to an implied annual rate is a strong robustness check."
    }
  ],
  milestones: [
    "Download the CPIH annual-rate series (L55O) as CSV, parse the monthly observations into a pandas DataFrame with a proper DatetimeIndex, and plot the full history from January 1989 with recessions and the 2021–23 surge annotated by eye.",
    "Fix the evaluation design before touching any model: reserve roughly the final ten years as the evaluation period, keep everything earlier as the initial training window, and write the split dates into your config so they cannot drift.",
    "Implement the benchmarks first: the naive forecast \\(\\hat{y}_{t+h} = y_t\\) and a seasonal-naive forecast \\(\\hat{y}_{t+h} = y_{t+h-12}\\). These are the numbers to beat.",
    "Run an Augmented Dickey–Fuller test on the annual rate over the training window, inspect ACF/PACF plots, and choose the AR(p) or ARIMA(p,d,q) order by AIC computed on the training window only.",
    "Build the rolling-origin loop: at each month in the evaluation period, re-fit the model on data up to that month, forecast 1, 3 and 12 months ahead, and store forecasts and errors — never letting the model see anything beyond the origin.",
    "Compute MAE and RMSE by horizon for the model and both benchmarks, then test whether any accuracy difference is statistically distinguishable with a Diebold–Mariano test.",
    "Dissect where the model wins and loses: compare error behaviour in calm periods against the 2021–23 surge, and run Ljung–Box diagnostics on the residuals.",
    "Write a short report that states plainly whether the naive benchmark was beaten, at which horizons, by how much, and with what caveats (revisions, methodology breaks, structural change)."
  ],
  maths: [
    "AR(p) recursion \\(y_t = c + \\sum_{i=1}^{p} \\phi_i y_{t-i} + \\varepsilon_t\\) and the lag-operator notation for ARIMA",
    "Stationarity conditions for AR processes (roots of the characteristic polynomial)",
    "Loss functions: definitions of MAE and RMSE and why they can rank forecasts differently",
    "Information criteria (AIC, BIC) as penalised log-likelihood",
    "Log-differencing an index and converting a monthly change into an implied annual rate"
  ],
  econometrics: [
    "Augmented Dickey–Fuller unit-root test",
    "ARIMA estimation by maximum likelihood (statsmodels)",
    "Rolling-origin (walk-forward) out-of-sample evaluation",
    "Diebold–Mariano test for equal predictive accuracy",
    "Ljung–Box residual autocorrelation diagnostics"
  ],
  coding: [
    "pandas datetime indexing, resampling and CSV ingestion of ONS series",
    "statsmodels.tsa: ARIMA, adfuller, acf/pacf, and the Ljung–Box test",
    "A reusable walk-forward evaluation function, written once and tested, not copy-pasted per model",
    "matplotlib plots: forecast vs actual by horizon, error distributions, rolling MAE",
    "A requirements.txt and a single entry-point script so the whole study reruns end to end"
  ],
  deliverables: [
    "A tidy, documented data-loading script that pulls the ONS CSVs and produces one clean analysis table",
    "A notebook or report with the full evaluation: benchmark and model errors by horizon, Diebold–Mariano results, diagnostic plots",
    "An error-comparison table (MAE and RMSE at 1, 3 and 12 months for naive, seasonal naive and ARIMA)",
    "A written conclusion of at most two pages stating what beat what, when, and why you believe it"
  ],
  rubric: [
    { criterion: "Data handling", weight: 15, desc: "ONS series correctly parsed, dated and documented; transformations stated and reversible." },
    { criterion: "Model specification", weight: 20, desc: "Order selection done on training data only, with ACF/PACF and information criteria used and reported honestly." },
    { criterion: "Evaluation design", weight: 25, desc: "Rolling-origin loop with no lookahead of any kind; benchmarks implemented before the model; split fixed in advance." },
    { criterion: "Statistical inference", weight: 15, desc: "Diebold–Mariano applied and interpreted correctly; residual diagnostics run and discussed." },
    { criterion: "Code quality", weight: 10, desc: "Reproducible end to end from one script; functions rather than repeated cells; sensible naming." },
    { criterion: "Write-up", weight: 15, desc: "Honest, quantified conclusion with limitations; a reader could reproduce every number." }
  ],
  commonErrors: [
    "Choosing the ARIMA order using the full sample — including the evaluation period — which is lookahead even though no forecast explicitly used future data.",
    "Differencing the annual rate as if it were the index: the annual rate is already a year-on-year transformation, so blindly seasonal-differencing it again produces a series with no economic meaning.",
    "Comparing MAE across differently transformed targets (rate vs log-index) as if the numbers were on the same scale.",
    "Reporting that the model 'beats' the naive by a small margin without any test of whether the difference is distinguishable from noise.",
    "Fitting a scaler or transformation on the full sample before splitting — a quiet form of leakage that inflates apparent skill.",
    "Ignoring that ONS revises weights and methodology, so the series you download today is not the series a real-time forecaster would have seen."
  ],
  robustness: [
    "Expanding versus fixed-length rolling training window",
    "CPI (D7G7) versus CPIH (L55O) as the target series",
    "Sub-period evaluation: pre-2020 versus 2020 onwards, reported separately",
    "Forecast the log index (D7BT) and convert to an implied annual rate, then compare with forecasting the rate directly"
  ],
  extensions: [
    "Add exogenous regressors (ARX): the ONS unemployment rate or an energy-price proxy, with lags chosen on the training window",
    "Produce interval forecasts and evaluate their empirical coverage, not only point accuracy",
    "Combine forecasts (average of AR and naive) and test whether the combination beats both components",
    "Replicate the whole study on US CPI (the FRED series CPIAUCSL) and compare which country's inflation is more forecastable"
  ],
  interviewPoints: [
    "Why random-walk benchmarks are so hard to beat in macro forecasting, and what that implies about market efficiency in rates and inflation products",
    "The difference between in-sample fit and out-of-sample accuracy — the same distinction as backtest overfitting on a trading desk",
    "Unit roots, spurious regression, and why you tested stationarity before modelling",
    "How markets already trade inflation expectations (index-linked gilts, inflation swaps), so a forecaster's edge must beat what is priced, not merely beat naive",
    "What the 2021–23 surge — CPI peaking at 11.1% in October 2022 — says about structural breaks and model risk"
  ],
  github: [
    "├── data/  (raw + processed, gitignored)",
    "├── src/load_ons.py  (download and tidy the MM23 series)",
    "├── src/benchmarks.py  (naive and seasonal-naive forecasts)",
    "├── src/walk_forward.py  (rolling-origin evaluation loop)",
    "├── src/models.py  (ARIMA fitting and order selection)",
    "├── notebooks/analysis.ipynb  (diagnostics and figures)",
    "├── report/conclusions.md",
    "└── requirements.txt"
  ]
});

/* ------------------------------------------------------------------
   2. Bank of England interest-rate analysis
   ------------------------------------------------------------------ */
EFDS.projects.push({
  id: "boe-rate-analysis",
  title: "Bank of England interest-rate analysis: decisions, gilt yields and the Taylor rule",
  subjects: ["economics", "finance", "statistics", "data-science"],
  difficulty: "introductory",
  estHours: 16,
  blurb: "Chart the history of Bank Rate, measure how gilt yields move around MPC decisions, and compare actual policy with a mechanical Taylor rule.",
  question: "<p>Since gaining operational independence in 1997, the Monetary Policy Committee has set Bank Rate to meet the Government's inflation target. How closely does a mechanical Taylor rule reproduce the MPC's actual decisions, and do gilt yields move more on announcement days than on ordinary days? Where the rule and the Committee diverge — the long spell near zero after 2009, or the rapid tightening from late 2021 — what explains the gap?</p>",
  required: [
    { topic: "data-analysis", level: 3 },
    { topic: "statistics", level: 2 }
  ],
  datasets: [
    {
      name: "Bank of England Database — Bank Rate history",
      url: "https://www.bankofengland.co.uk/boeapps/database/Bank-Rate.asp",
      note: "The official table of every Bank Rate change with its effective date — including the cut to 0.10% on 19 March 2020. Copy or scrape into a tidy CSV."
    },
    {
      name: "Bank of England — yield curves (daily UK government curve data)",
      url: "https://www.bankofengland.co.uk/statistics/yield-curves",
      note: "Downloadable archives of the Bank's estimated daily UK government yield curves; extract 2-year and 10-year spot yields for the event study."
    },
    {
      name: "Bank of England — monetary policy hub (MPC decisions and minutes)",
      url: "https://www.bankofengland.co.uk/monetary-policy",
      note: "Source for MPC decision dates, Monetary Policy Summaries and vote information used to build the decision-date table."
    },
    {
      name: "ONS — CPI annual rate (series D7G7, dataset MM23)",
      url: "https://www.ons.gov.uk/economy/inflationandpriceindices/timeseries/d7g7/mm23",
      note: "The inflation input to the Taylor rule; monthly from January 1989, CSV download."
    },
    {
      name: "ONS — unemployment rate, aged 16+, seasonally adjusted (series MGSX, dataset LMS)",
      url: "https://www.ons.gov.uk/employmentandlabourmarket/peoplenotinwork/unemployment/timeseries/mgsx/lms",
      note: "Activity-gap proxy for the Taylor rule: deviations of unemployment from a slow-moving trend stand in for the output gap."
    }
  ],
  milestones: [
    "Turn the Bank Rate change table into a tidy CSV of (effective date, new rate), forward-fill it into a daily series, and produce a step plot of policy from 1997 to the present with the main cycles labelled.",
    "Build a decision-date table from the Bank's monetary policy pages: date, decision (hike/cut/hold), size in basis points. Spot-check a sample of entries against the published summaries.",
    "Describe the policy record quantitatively: distribution of move sizes, average length of holds, and how hiking cycles compare with cutting cycles in speed and size.",
    "Download the daily yield-curve archives and extract 2-year and 10-year spot yields into one daily table aligned with your Bank Rate series.",
    "Run the event study: for each MPC decision date compute the change in each yield over a short window around the announcement, and compare average absolute changes on decision days with a matched sample of non-decision days using a two-sample t-test.",
    "Construct the Taylor rule \\(i_t = r^* + \\pi_t + 0.5(\\pi_t - \\pi^*) + 0.5\\,\\tilde{y}_t\\) with \\(\\pi^* = 2\\), a stated assumption for \\(r^*\\), and an unemployment-gap proxy for \\(\\tilde{y}_t\\); plot the rule-implied rate against actual Bank Rate.",
    "Interpret the divergences: the years pinned near the lower bound, quantitative easing operating alongside Bank Rate, and the 2021–23 tightening — what the rule misses and why.",
    "Write up the findings with every assumption (window lengths, \\(r^*\\), gap construction) stated and defended."
  ],
  maths: [
    "The Taylor rule as an affine function of the inflation gap and activity gap, and how its coefficients encode policy preferences",
    "Moving averages and slow trends for constructing the unemployment gap",
    "Mean, standard deviation and the two-sample t statistic",
    "Basis points, annualised rates and careful date arithmetic for event windows"
  ],
  econometrics: [
    "Event-study design: event windows, comparison samples, and what identifies an announcement effect",
    "Two-sample t-tests for differences in mean absolute yield changes",
    "Correlation and gap analysis between rule-implied and actual policy rates",
    "A reasoned discussion of why regressing the policy rate on inflation and activity suffers endogeneity, even though the mechanical rule comparison does not"
  ],
  coding: [
    "pandas date alignment: forward-filling step series, merging decision dates with daily yields (merge_asof)",
    "Reading the Bank's zipped multi-sheet spreadsheet archives programmatically",
    "matplotlib step plots and event-window bar charts",
    "One pipeline script from raw downloads to every figure in the write-up"
  ],
  deliverables: [
    "A tidy Bank Rate history CSV and a documented decision-date table",
    "An event-study notebook with yield-change distributions on decision versus non-decision days and the associated tests",
    "A Taylor-rule chart overlaying rule-implied and actual Bank Rate since 1997, with a residual (gap) panel",
    "A two-page written interpretation of when and why the MPC departed from the rule"
  ],
  rubric: [
    { criterion: "Data assembly", weight: 15, desc: "Bank Rate, decision dates and yields correctly sourced, dated and merged; effective dates handled properly." },
    { criterion: "Event-study design", weight: 25, desc: "Sensible windows, a fair comparison sample of non-decision days, and correct alignment of announcements to trading days." },
    { criterion: "Taylor-rule construction", weight: 20, desc: "Rule assembled with stated assumptions, correct signs, and a defensible activity-gap proxy." },
    { criterion: "Economic interpretation", weight: 20, desc: "Divergences explained with reference to the lower bound, QE and the inflation surge, not waved away." },
    { criterion: "Code quality", weight: 10, desc: "Reproducible pipeline; no hand-edited intermediate files." },
    { criterion: "Write-up", weight: 10, desc: "Assumptions explicit; claims sized by the evidence." }
  ],
  commonErrors: [
    "Forward-filling Bank Rate from the decision date rather than the effective date, so the daily series turns a day or more too early.",
    "Misaligning announcement timing with yield observations, so the measured 'reaction' uses a close that predates the announcement.",
    "Feeding the Taylor rule today's revised CPI figures as if a policymaker had them in real time.",
    "Treating every MPC decision as a surprise: most decisions are anticipated, so finding small average yield moves does not mean policy is irrelevant.",
    "Getting the sign of the unemployment gap wrong — unemployment above trend should push the rule-implied rate down, not up.",
    "Reading the rule-versus-actual gap as MPC error rather than as evidence about what the rule omits."
  ],
  robustness: [
    "Vary the event window (day of announcement only, versus one or two days after)",
    "Vary \\(r^*\\) across a stated range and show how the rule-implied path shifts",
    "Exclude the emergency cuts of 2008–09 and March 2020 and re-run the event study",
    "Use the 10-year yield in place of the 2-year and compare the strength of the announcement effect"
  ],
  extensions: [
    "Separate anticipated from unanticipated decisions using the change in the 2-year yield itself as a surprise proxy, and compare reactions",
    "Add interest-rate smoothing \\(i_t = \\rho\\, i_{t-1} + (1-\\rho)\\, i^{Taylor}_t\\) and fit \\(\\rho\\) to minimise the gap with actual policy",
    "Compare MPC vote splits (from the minutes) with the following meeting's decision",
    "Replicate the exercise for the US federal funds rate using FRED data and compare central banks"
  ],
  interviewPoints: [
    "Why short-maturity yields respond more than long-maturity yields to policy surprises, and what that says about transmission",
    "Anticipated versus unanticipated policy: why only surprises should move prices in an efficient market",
    "The zero lower bound and why Bank Rate alone understates the policy stance during QE years",
    "How a rates desk positions ahead of MPC dates, and what your event-study evidence implies about that risk",
    "Why estimating a policy rule by OLS is econometrically treacherous (policy responds to the economy and the economy responds to policy)"
  ],
  github: [
    "├── data/  (raw + processed, gitignored)",
    "├── src/bank_rate.py  (rate history to tidy daily series)",
    "├── src/decisions.py  (MPC decision-date table)",
    "├── src/yields.py  (yield-curve archive extraction)",
    "├── src/event_study.py",
    "├── src/taylor_rule.py",
    "├── notebooks/figures.ipynb",
    "└── report/interpretation.md"
  ]
});

/* ------------------------------------------------------------------
   3. UK housing-market analysis
   ------------------------------------------------------------------ */
EFDS.projects.push({
  id: "uk-housing",
  title: "UK housing: hedonic pricing and the affordability divide",
  subjects: ["economics", "econometrics", "statistics", "data-science"],
  difficulty: "intermediate",
  estHours: 22,
  blurb: "Use Land Registry transaction records to estimate hedonic price effects by region and measure how affordability has diverged across England and Wales.",
  question: "<p>Every property sale in England and Wales lodged with HM Land Registry is public data. How much of the variation in sale prices is explained by observable characteristics — property type, new build, tenure, region — and how have those premia moved over time? Measured against local earnings, where has housing become least affordable, and when did the divergence set in?</p>",
  required: [
    { topic: "data-analysis", level: 3 },
    { topic: "econometrics", level: 2 }
  ],
  datasets: [
    {
      name: "HM Land Registry — Price Paid Data downloads",
      url: "https://www.gov.uk/government/statistical-data-sets/price-paid-data-downloads",
      note: "Transaction-level sales for England and Wales from January 1995; the complete file is roughly 5 GB, but yearly CSVs are available and one or two years are enough here. Open Government Licence."
    },
    {
      name: "HM Land Registry — UK House Price Index reports and data",
      url: "https://www.gov.uk/government/collections/uk-house-price-index-reports",
      note: "The official mix-adjusted index for the UK nations and regions, with CSV downloads — the benchmark your own time-dummy index will be compared against."
    },
    {
      name: "ONS — house price to workplace-based earnings ratio",
      url: "https://www.ons.gov.uk/peoplepopulationandcommunity/housing/datasets/ratioofhousepricetoworkplacebasedearningslowerquartileandmedian",
      note: "Median and lower-quartile affordability ratios for England and Wales geographies, XLSX download — the ready-made earnings link for the affordability section."
    }
  ],
  milestones: [
    "Download one or two recent yearly Price Paid CSVs (not the 5 GB complete file), assign column names from the published column definitions, and document the transaction-category and record-status fields before any analysis.",
    "Clean with explicit, recorded rules: restrict to standard full-market-value sales, decide and document how extreme prices are treated (trimming or winsorising), and count what every filter removes.",
    "Explore: log-price distributions by property type (detached, semi-detached, terraced, flat) and by county; a table of medians that a reader can sanity-check against reported UK prices.",
    "Estimate the pooled hedonic regression \\(\\log P_i = \\alpha + \\beta' x_i + \\gamma_{region} + \\delta_{time} + \\varepsilon_i\\) with dummies for property type, new build, tenure (freehold/leasehold), region and month, using heteroskedasticity-robust standard errors.",
    "Interpret coefficients properly: report both the log-point estimate and the exact percentage effect \\(e^{\\beta} - 1\\), and show where the approximation breaks down for large effects.",
    "Re-estimate region by region and compare premia across regions — for instance how the detached-versus-flat premium differs between the North East and London.",
    "Bring in the ONS affordability ratios: chart median house-price-to-earnings over time for your chosen areas, and set the paths alongside your hedonic time dummies.",
    "Run the robustness suite and write up: what characteristics explain, what they cannot (no floor area in the data), and where affordability has moved furthest."
  ],
  maths: [
    "Logarithmic transforms and the exact percentage interpretation \\(e^{\\beta} - 1\\) of dummy coefficients",
    "Dummy-variable algebra: base categories, interpretation relative to the omitted group",
    "OLS in matrix form \\(\\hat{\\beta} = (X'X)^{-1}X'y\\) and what each dummy block contributes",
    "Quantiles, trimming and winsorisation for heavy-tailed price data"
  ],
  econometrics: [
    "Hedonic price regression with region and time fixed effects",
    "Heteroskedasticity-robust (HC) standard errors",
    "F-tests for the joint significance of groups of dummies",
    "Omitted-variable-bias reasoning: what the absence of floor area does to every coefficient",
    "Time-dummy price indices and how they differ from the official mix-adjusted UK HPI"
  ],
  coding: [
    "Chunked or Arrow-backed reading of large CSVs; categorical dtypes to keep memory sane",
    "statsmodels formula interface for regressions with many dummies",
    "Merging transaction data with ONS geography-level tables and auditing unmatched rows",
    "matplotlib comparison charts: premia by region, affordability ratios over time",
    "A cleaning script whose every filter is logged with row counts"
  ],
  deliverables: [
    "A documented cleaning script and a data dictionary for the fields used",
    "Regression tables for the pooled and region-level hedonic models, with robust standard errors and both coefficient interpretations",
    "An affordability chart pack: price-to-earnings ratios over time for selected areas against the national picture",
    "A written report connecting the hedonic estimates and affordability trends, including an honest omitted-variables section"
  ],
  rubric: [
    { criterion: "Data cleaning", weight: 20, desc: "Filters explicit and counted; category fields understood; extreme values handled by a stated rule." },
    { criterion: "Hedonic specification", weight: 25, desc: "Sensible dummies with correct base-category interpretation; robust errors; joint tests where appropriate." },
    { criterion: "Affordability analysis", weight: 15, desc: "ONS ratios correctly merged and charted; regional divergence quantified, not merely asserted." },
    { criterion: "Diagnostics and robustness", weight: 15, desc: "Trimming, time-granularity and comparison-with-HPI checks run and reported." },
    { criterion: "Code quality", weight: 10, desc: "Memory-conscious, reproducible pipeline from raw CSV to every table and figure." },
    { criterion: "Write-up", weight: 15, desc: "Claims sized by the evidence; the floor-area limitation addressed head on." }
  ],
  commonErrors: [
    "Reading a log-point coefficient of 0.5 as '50% higher' — the exact effect is \\(e^{0.5} - 1 \\approx 65\\%\\), and the gap widens with the coefficient.",
    "Forgetting that Price Paid Data records no floor area or condition, so the 'new build premium' partly reflects unmeasured size and quality — a live omitted-variables problem, not a footnote.",
    "Pooling additional-price-paid category records with standard sales without checking what the transaction-category field means.",
    "Letting London's volume and price level dominate pooled estimates, then describing the result as a national effect.",
    "Comparing nominal prices across decades with no time dummies or deflator.",
    "Merging on geographic names rather than codes and silently losing the rows that fail to match."
  ],
  robustness: [
    "Re-estimate excluding the top and bottom 1% of prices and compare coefficients",
    "Quarterly instead of monthly time dummies",
    "Compare your time-dummy price index against the official UK HPI path for the same region",
    "Estimate the leasehold effect on flats only, where leasehold is the norm, versus the whole sample"
  ],
  extensions: [
    "Build a repeat-sales index from properties that appear more than once in the data and compare it with your time-dummy index",
    "Quantile regressions: do type and tenure premia differ at the cheap and expensive ends of the market?",
    "Construct your own affordability ratio from PPD medians and ONS earnings data rather than the pre-computed ONS ratios",
    "Add coarse spatial structure (distance-to-London bands via county groupings) and test whether it absorbs part of the regional premia"
  ],
  interviewPoints: [
    "Hedonic regression as the workhorse behind official house-price indices and quality adjustment in inflation statistics",
    "Omitted-variable bias as the archetypal identification problem — sign the likely bias on the new-build coefficient and defend it",
    "Why a time-dummy index and a mix-adjusted index can tell different stories from the same transactions",
    "Why banks and risk teams model collateral values: LTV distributions, stressed haircuts and the housing exposure on a mortgage book",
    "The engineering trade-offs of working with a dataset too large to load carelessly"
  ],
  github: [
    "├── data/  (raw + processed, gitignored)",
    "├── src/clean_ppd.py  (filters logged with row counts)",
    "├── src/hedonic.py  (pooled and regional models)",
    "├── src/affordability.py  (ONS ratio merge and charts)",
    "├── src/index_compare.py  (time-dummy index vs UK HPI)",
    "├── notebooks/exploration.ipynb",
    "├── report/findings.md",
    "└── requirements.txt"
  ]
});

/* ------------------------------------------------------------------
   4. Consumer-demand modelling
   ------------------------------------------------------------------ */
EFDS.projects.push({
  id: "consumer-demand",
  title: "Consumer demand: elasticities from transactions and Engel curves from surveys",
  subjects: ["economics", "econometrics", "mathematics", "data-science"],
  difficulty: "advanced",
  estHours: 28,
  blurb: "Estimate price and income elasticities of demand from real transaction and household-expenditure data, and connect the estimates back to the utility theory that predicts them.",
  question: "<p>Utility theory makes sharp predictions: a Cobb–Douglas consumer spends fixed budget shares and has own-price elasticity of exactly \\(-1\\). Using transaction records from a UK online retailer and ONS household-expenditure tables, how elastic is demand in practice, which categories behave as necessities or luxuries across the income distribution, and where does the theory visibly fail? And can you defend any of your estimates as demand elasticities rather than artefacts of how sellers set prices?</p>",
  required: [
    { topic: "econometrics", level: 3 },
    { topic: "optimisation", level: 3 }
  ],
  datasets: [
    {
      name: "UCI Machine Learning Repository — Online Retail II",
      url: "https://archive.ics.uci.edu/dataset/502/online+retail+ii",
      note: "Roughly 1.07 million transaction lines from a UK online gift retailer, December 2009 to December 2011, with Quantity and UnitPrice per line. CC BY 4.0; downloadable as XLSX or via the ucimlrepo package."
    },
    {
      name: "ONS — Family spending workbook 1: detailed expenditure and trends",
      url: "https://www.ons.gov.uk/peoplepopulationandcommunity/personalandhouseholdfinances/expenditure/datasets/familyspendingworkbook1detailedexpenditureandtrends",
      note: "Average weekly household expenditure by detailed category, including breakdowns by income decile; XLSX editions covering financial years ending 2001 to 2025. The raw material for Engel curves."
    },
    {
      name: "ONS — consumer price inflation item indices and price quotes",
      url: "https://www.ons.gov.uk/economy/inflationandpriceindices/datasets/consumerpriceindicescpiandretailpricesindexrpiitemindicesandpricequotes",
      note: "Item-level price-quote microdata underlying the CPI, monthly CSVs — supplementary material for studying real price variation for specific items."
    }
  ],
  milestones: [
    "Theory first, on paper: set up the Cobb–Douglas problem \\(\\max\\, x_1^{a} x_2^{1-a}\\) subject to \\(p_1 x_1 + p_2 x_2 = m\\), solve the Lagrangian line by line to get \\(x_1 = a m / p_1\\), and show the own-price elasticity is \\(-1\\), the income elasticity is \\(+1\\) and the budget share is the constant \\(a\\). These are the testable predictions.",
    "Clean Online Retail II with documented rules: remove cancellation invoices and negative quantities, drop zero prices, restrict to UK transactions, and aggregate to a product-by-week panel of total quantity and mean unit price.",
    "Define and record a product-selection rule (for example: observed in at least 40 weeks with several distinct price points) so the estimation sample is reproducible and its selection bias discussable.",
    "Estimate the log-log demand curve \\(\\log q_{it} = \\alpha_i + \\epsilon \\log p_{it} + u_{it}\\) product by product, then pooled with product fixed effects and standard errors clustered by product.",
    "Confront identification honestly: prices are set by the seller in response to demand conditions, so state the simultaneity problem, sign the likely bias, and explain what within-product variation does and does not fix.",
    "Build Engel curves from the Family Spending income-decile tables: budget shares by category across deciles, and the Working–Leser regression of share on log total expenditure to classify necessities and luxuries.",
    "Cross-examine theory against both datasets: which categories have roughly stable budget shares (Cobb–Douglas-like) and which do not; whether your transaction elasticities sit in a plausible range next to the survey patterns.",
    "Run the robustness suite, then write a report that separates three things ruthlessly: what the theory predicts, what the data show, and what your estimates can and cannot identify."
  ],
  maths: [
    "Constrained optimisation with a Lagrange multiplier, every first-order condition written out",
    "Elasticity as a logarithmic derivative \\(\\epsilon = \\frac{d \\log q}{d \\log p}\\) and why log-log regression slopes estimate it",
    "Cobb–Douglas demand \\(x_1 = a m / p_1\\): unit own-price elasticity, unit income elasticity, constant budget shares (all derived, all verified)",
    "The Working–Leser Engel-curve form: budget share linear in log total expenditure",
    "Weighted averages and aggregation from transaction lines to product-week totals"
  ],
  econometrics: [
    "Log-log OLS demand estimation, per product and pooled",
    "Product fixed effects (within estimator) and clustered standard errors",
    "Simultaneity and endogeneity of price: direction-of-bias analysis, not hand-waving",
    "Engel-curve estimation on grouped (decile-level) data and the sampling caveats of few observations",
    "Selection effects from restricting to products with rich price variation"
  ],
  coding: [
    "pandas ingestion of a million-row XLSX; groupby aggregation to a product-week panel",
    "openpyxl or pandas.read_excel across multi-sheet ONS workbooks with irregular headers",
    "statsmodels or linearmodels for fixed effects with clustered standard errors",
    "Log-log scatter plots per product with fitted lines; budget-share-by-decile charts",
    "A config-driven pipeline so every cleaning threshold is a named parameter, not a magic number"
  ],
  deliverables: [
    "A hand-written (scanned or typeset) Cobb–Douglas derivation with every step named",
    "A cleaned product-week panel plus the script and stated rules that produced it",
    "An elasticity table: per-product estimates, the pooled fixed-effects estimate, and clustered standard errors",
    "Engel-curve charts and Working–Leser estimates by category, with necessity/luxury classifications",
    "A report linking theory, estimates and identification caveats in at most four pages"
  ],
  rubric: [
    { criterion: "Theory link", weight: 15, desc: "Cobb–Douglas derivation complete and correct; predictions stated before estimation and revisited after." },
    { criterion: "Data construction", weight: 20, desc: "Cleaning rules explicit and counted; aggregation choices defended; selection rule reproducible." },
    { criterion: "Identification and specification", weight: 25, desc: "Simultaneity confronted with a signed-bias argument; fixed effects and clustering used and explained." },
    { criterion: "Interpretation of elasticities", weight: 15, desc: "Estimates read correctly, ranges sanity-checked, necessity/luxury classification defended." },
    { criterion: "Code quality", weight: 10, desc: "Parameterised, reproducible pipeline; no unexplained thresholds." },
    { criterion: "Write-up", weight: 15, desc: "Theory, evidence and limits of identification kept distinct and honest." }
  ],
  commonErrors: [
    "Reading the OLS slope as a causal demand elasticity when the seller sets prices in response to demand — simultaneity typically biases the estimate towards zero and can flip its sign.",
    "Handling zero-quantity weeks carelessly: dropping them and adding one inside the log give different answers, and the choice must be stated, not hidden.",
    "Leaving cancellations and returns (negative quantities) in the panel, which corrupts both totals and average prices.",
    "Attributing the retailer's November–December surge to price changes when it is seasonal gift demand.",
    "Forgetting that the ONS decile tables are averages over many households, so a regression across ten deciles has ten observations and the standard errors must be taken seriously.",
    "Mixing weekly survey expenditure with annualised income measures without converting units."
  ],
  robustness: [
    "Monthly instead of weekly aggregation of the transaction panel",
    "Exclude November and December and re-estimate the elasticities",
    "Vary the product-selection thresholds and show how the pooled estimate moves",
    "Winsorise extreme unit prices and compare",
    "Compare the pooled fixed-effects elasticity with the median of the per-product estimates"
  ],
  extensions: [
    "Attempt instrumenting price (lagged price or a cost-shifter proxy) with an honest discussion of why the exclusion restriction is questionable",
    "Estimate cross-price elasticities for a pair of plausibly substitutable products",
    "Fit a two-category budget-share system to the survey tables and test the Cobb–Douglas restriction of constant shares directly",
    "Use the ONS price-quote microdata to trace regional price variation for one item and discuss whether it offers cleaner identification"
  ],
  interviewPoints: [
    "The classic identification question: why OLS on price and quantity does not recover the demand curve, and what would",
    "Cobb–Douglas as a knife-edge special case — what constant budget shares imply and how the data reject them",
    "Elasticity thinking in practice: pricing, revenue optimisation, and why a firm facing \\(\\epsilon = -1\\) is revenue-indifferent to small price changes",
    "The bridge to quant finance: demand elasticity is the same object as price impact of order flow in market-microstructure models",
    "Engel's law as one of the oldest empirical regularities in economics and what your decile charts show about it"
  ],
  github: [
    "├── data/  (raw + processed, gitignored)",
    "├── theory/cobb_douglas_derivation.pdf",
    "├── src/clean_retail.py  (cancellations, returns, UK filter)",
    "├── src/panel.py  (product-week aggregation, selection rule)",
    "├── src/elasticities.py  (per-product and FE estimates)",
    "├── src/engel.py  (ONS workbook parsing, Working–Leser)",
    "├── notebooks/results.ipynb",
    "├── report/demand_report.md",
    "└── requirements.txt"
  ]
});
