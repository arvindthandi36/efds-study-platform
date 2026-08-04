/* AUTO-GENERATED: concatenation of data/parts/projects-*.js (tools/build.py). */
window.EFDS = window.EFDS || {};
EFDS.projects = EFDS.projects || [];

/* ---- projects-1.js ---- */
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

/* ---- projects-2.js ---- */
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

/* ---- projects-3.js ---- */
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

/* ---- projects-4.js ---- */
/* projects-4.js — applied econometrics and economics projects:
   difference-in-differences, regression discontinuity, inequality
   measurement, climate-and-finance. Appended to EFDS.projects by
   tools/build.py. All dataset URLs verified live on 2026-08-02. */
window.EFDS = window.EFDS || {};
EFDS.projects = EFDS.projects || [];

/* ------------------------------------------------------------------
   1. Difference-in-differences policy evaluation
   ------------------------------------------------------------------ */
EFDS.projects.push({
  id: "did-policy-evaluation",
  title: "Difference-in-differences policy evaluation",
  subjects: ["economics", "econometrics", "statistics", "data-science"],
  difficulty: "intermediate",
  estHours: 25,
  blurb: "Estimate the causal effect of a minimum-wage rise with the difference-in-differences design, working from the original Card–Krueger fast-food survey data.",
  question: "<p>On 1 April 1992 New Jersey raised its minimum wage from $4.25 to $5.05 an hour — a rise of about 18.8 per cent — while neighbouring Pennsylvania kept the federal rate. Did employment in fast-food restaurants fall, as the competitive labour-market model predicts?</p><p>Reproduce the Card–Krueger difference-in-differences comparison from the raw survey data, then interrogate the design: state the parallel-trends assumption precisely, present the strongest graphical evidence you can for or against it, and reach a defensible conclusion about what this study does and does not establish.</p>",
  required: [
    { topic: "econometrics", level: 3 },
    { topic: "statistics", level: 3 }
  ],
  datasets: [
    {
      name: "Card–Krueger New Jersey minimum-wage survey (David Card's data archive)",
      url: "https://davidcard.berkeley.edu/data_sets.html",
      note: "Download njmin.zip and its readme (the codebook). Fixed-width survey data on roughly 400 fast-food restaurants in New Jersey and eastern Pennsylvania, interviewed in Feb–Mar 1992 and again in Nov–Dec 1992."
    },
    {
      name: "ONS HI00: regional labour market headline indicators (UK)",
      url: "https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/employmentandemployeetypes/datasets/headlinelabourforcesurveyindicatorsforallregionshi00",
      note: "Monthly Labour Force Survey employment, unemployment and inactivity for UK countries and English regions (Excel download). Used for the UK event-study part, where a long pre-period makes a genuine parallel-trends plot possible."
    }
  ],
  milestones: [
    "Read the design section of Card and Krueger (1994, American Economic Review), then parse njmin.zip with the readme codebook into a tidy pandas DataFrame: one row per restaurant per survey wave, with named columns and documented units.",
    "Construct the outcome — full-time-equivalent employment (full-time staff plus managers plus half the part-time staff, following the paper) — and the treatment, state and wave indicators; tabulate missing outcomes and closed stores honestly.",
    "Produce descriptive evidence that the policy bites: the distribution of starting wages in New Jersey before and after the rise, alongside Pennsylvania, and cell means of employment by state and wave.",
    "Compute the 2-by-2 difference-in-differences estimate by hand from the four cell means, then reproduce the identical number from an OLS regression with a state-by-post interaction term; reconcile any discrepancy before moving on.",
    "Add controls (restaurant chain, company ownership) and compute heteroskedasticity-robust standard errors; write a paragraph on why clustering by state is uninformative with only two states, and what that means for inference here.",
    "Estimate the paper's continuous-treatment specification, using each store's wage gap (the proportional rise needed to reach the new minimum) as treatment intensity, as an internal-validity check on the binary comparison.",
    "Build the mandatory parallel-trends plot with the ONS HI00 data: pick a UK minimum-wage event (for example the National Living Wage introduction of April 2016), split regions into higher- and lower-exposure groups, and plot their employment rates for several years either side of the event, normalised at the event date; estimate the corresponding event-study (leads-and-lags) regression.",
    "Write a 6–10 page report: question, design, identifying assumptions, estimates with uncertainty, threats to validity, and a conclusion that states what the evidence supports without overclaiming."
  ],
  maths: [
    "Conditional expectations and the potential-outcomes notation for the DiD estimand",
    "Regression algebra: why the interaction coefficient equals the difference of differences",
    "Variance of estimators; what clustering does to standard-error formulas",
    "Percentage versus percentage-point changes when describing the wage rise"
  ],
  econometrics: [
    "Difference-in-differences: 2-by-2 table and regression forms",
    "Event-study (leads-and-lags) specification and parallel-trends diagnostics",
    "Heteroskedasticity-robust and cluster-robust standard errors, and the few-clusters problem",
    "Continuous-treatment (dose–response) DiD using the wage gap",
    "Attrition and missing-outcome handling in a two-wave panel"
  ],
  coding: [
    "Python with pandas, including fixed-width file parsing against a codebook",
    "statsmodels (or linearmodels) for OLS with robust standard errors",
    "matplotlib for the parallel-trends and event-study figures",
    "A single script or notebook that reruns the whole analysis from the raw downloads"
  ],
  deliverables: [
    "Cleaned analysis dataset with a data dictionary describing every constructed variable",
    "Reproducible notebook or script producing every table and figure from raw data",
    "The parallel-trends / event-study figure with a caption explaining what it can and cannot show",
    "A 6–10 page written report with the DiD estimates, robustness checks and an honest conclusion"
  ],
  rubric: [
    { criterion: "Data construction and cleaning", weight: 15, desc: "Fixed-width file parsed correctly against the codebook; FTE variable matches the paper's definition; attrition documented rather than silently dropped." },
    { criterion: "Research design and identification", weight: 20, desc: "The DiD estimand and the parallel-trends assumption are stated precisely in potential-outcomes language, with a candid discussion of what is untestable." },
    { criterion: "Parallel-trends and event-study evidence", weight: 20, desc: "The mandatory trends plot is correctly normalised, covers a genuine pre-period, and is interpreted without overreach; the event-study regression matches the plot." },
    { criterion: "Estimation and inference", weight: 20, desc: "Hand-computed and regression DiD agree exactly; standard errors are appropriate and their limitations with two states are discussed." },
    { criterion: "Robustness checks", weight: 10, desc: "Placebo tests and sensitivity analyses are implemented and reported, including results that are inconvenient." },
    { criterion: "Communication", weight: 15, desc: "The report reads as a piece of empirical research: motivated question, clear tables and figures, conclusions proportionate to the evidence." }
  ],
  commonErrors: [
    "Treating the two waves as a balanced panel without confronting stores that closed or refused the second interview — the employment outcome is missing for some stores, and how you treat closures changes the estimate.",
    "Parsing the fixed-width file with column positions one character off, silently corrupting several variables; validate your means against the descriptive statistics published in the paper before any regression.",
    "Reporting conventional OLS standard errors, or clustering on two states and trusting the output, and thereby overstating precision either way.",
    "Reading a statistically insignificant employment fall as proof that minimum wages never reduce employment — one study, one sector, one moderate rise.",
    "Drawing the trends plot only from the post-period, or normalising each series at different dates, so the figure cannot speak to the assumption it is meant to probe.",
    "Controlling for variables measured after the wage rise (for example meal prices), which are themselves outcomes and can absorb part of the effect."
  ],
  robustness: [
    "Re-estimate with alternative FTE weights for part-time staff (0.4 and 0.6 instead of 0.5) and show how the point estimate moves.",
    "Placebo test: estimate the same specification pretending Pennsylvania was treated, and on subgroups that were already paying above $5.05, where the treatment should have no bite.",
    "Leave-one-chain-out: drop each restaurant chain in turn and confirm no single chain drives the result.",
    "For the UK event study: vary the exposure split, the event window and the normalisation month, and add region-specific linear trends."
  ],
  extensions: [
    "Read Card and Krueger's 2000 re-analysis using payroll records, summarise how it differs from the survey data, and reconcile the two in one page.",
    "Implement a wild cluster bootstrap and compare its inference to the analytic standard errors, explaining why the two-cluster case is hostile territory for both.",
    "Build a synthetic-control comparison for the UK exercise, weighting untreated regions to match the treated group's pre-period.",
    "Simulate a staggered-adoption setting and demonstrate, in a short appendix, how two-way fixed effects can mislead when treatment effects vary over time."
  ],
  interviewPoints: [
    "State the parallel-trends assumption in one sentence and explain why no amount of pre-trend evidence can prove it — the assumption concerns an unobserved counterfactual.",
    "Explain what differencing twice buys you relative to a before–after comparison or a treated-versus-control cross-section, and what each of those simpler designs confounds.",
    "Discuss inference with few clusters: why the usual asymptotics fail and what practitioners do about it.",
    "Connect the design to quantitative finance: event studies around earnings or policy announcements use the same difference logic, with the market model playing the role of the control group.",
    "Explain how a monopsony model can rationalise employment not falling after a moderate minimum-wage rise, and what evidence would distinguish it from the competitive model."
  ],
  github: [
    "├── README.md  (question, data sources, how to reproduce)",
    "├── data/  (raw + processed, gitignored)",
    "├── src/",
    "│   ├── 01_parse_njmin.py",
    "│   ├── 02_build_fte.py",
    "│   ├── 03_did_estimates.py",
    "│   └── 04_uk_event_study.py",
    "├── figures/  (trends plot, event study, wage distributions)",
    "└── report/report.pdf"
  ]
});

/* ------------------------------------------------------------------
   2. Regression-discontinuity study
   ------------------------------------------------------------------ */
EFDS.projects.push({
  id: "rdd-study",
  title: "Regression-discontinuity study of incumbency advantage",
  subjects: ["econometrics", "statistics", "economics", "data-science"],
  difficulty: "advanced",
  estHours: 30,
  blurb: "Use close US House elections as a natural experiment to estimate the electoral advantage of incumbency with a sharp regression-discontinuity design.",
  question: "<p>A party that barely wins a US House seat and one that barely loses are, at the threshold, nearly identical — yet one now holds office. Following Lee's close-election design, does winning a seat causally improve the party's vote share in that district at the next election?</p><p>Estimate the discontinuity in next-election outcomes at a zero margin of victory, and defend the design with the two mandatory diagnostics: a bandwidth-sensitivity analysis and a McCrary-style density check on the running variable.</p>",
  required: [
    { topic: "econometrics", level: 3 },
    { topic: "statistics", level: 3 }
  ],
  datasets: [
    {
      name: "U.S. House 1976–2024, constituency-level returns (MIT Election Data and Science Lab)",
      url: "https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/IG0UN2",
      note: "District-level House election returns for every general election 1976–2024, CSV download, CC0 licence, hosted on the Harvard Dataverse."
    },
    {
      name: "MIT Election Lab data portal",
      url: "https://electionlab.mit.edu/data",
      note: "Landing page for all MEDSL datasets and their documentation; use it to find codebooks and companion files for the House returns."
    },
    {
      name: "Angrist Data Archive — Angrist–Lavy (1999) class-size study",
      url: "https://economics.mit.edu/people/faculty/josh-angrist/angrist-data-archive",
      note: "Replication data and programs for the Maimonides-rule class-size paper — the alternative threshold rule if you prefer a fuzzy-RDD education design, and the basis of the fuzzy-RDD extension."
    }
  ],
  milestones: [
    "Download the House returns and build a district-year file of two-party vote shares: resolve multiple candidates per party, write down an explicit rule for uncontested races, and document every filter you apply.",
    "Construct the running variable — the Democratic margin of victory at election t — and the outcomes: Democratic vote share and a victory indicator at election t+1 in the same district. Treat redistricting cycles (elections ending in 2) with care when linking t to t+1, and record how many links you lose.",
    "Draw the classic RDD figure: binned means of the t+1 outcome against the margin, with separate low-order polynomial fits either side of zero; choose bin widths deliberately and say why.",
    "Estimate the discontinuity by local linear regression with a triangular kernel at a range of hand-picked bandwidths, coding the estimator yourself once with numpy before touching any package.",
    "Re-estimate with a data-driven bandwidth and bias-corrected robust confidence intervals (the Calonico–Cattaneo–Titiunik procedure as implemented in the rdrobust package), and compare with your hand-rolled estimates.",
    "Mandatory bandwidth-sensitivity analysis: plot the point estimate and 95 per cent confidence band as a function of bandwidth, and state the range over which your conclusion survives.",
    "Mandatory McCrary-style density check: plot the density of the margin near zero and run a formal manipulation test (for example via the rddensity package); explain what sorting at the cutoff would do to the design.",
    "Placebo and balance tests: estimate discontinuities in predetermined covariates (for example the margin at t−1) and at fake cutoffs away from zero, where the design predicts nulls.",
    "Write up the study: define the estimand as a local average effect at the threshold, present the figure-first evidence, and be precise about external validity — close districts are not typical districts."
  ],
  maths: [
    "One-sided limits at the cutoff — the RDD estimand is a difference of two limits",
    "Local polynomial regression and kernel weighting",
    "Bias–variance trade-off in bandwidth choice",
    "Density estimation for the manipulation test"
  ],
  econometrics: [
    "Sharp regression-discontinuity identification and estimation",
    "Local linear regression with triangular kernel; data-driven bandwidth selection",
    "McCrary density (manipulation) test",
    "Covariate balance and placebo-cutoff falsification tests",
    "Robust bias-corrected inference for RDD"
  ],
  coding: [
    "pandas for panel construction and the t-to-t+1 district link, with assertion checks on merge counts",
    "numpy implementation of weighted local linear regression from first principles",
    "rdrobust and rddensity Python packages for benchmark estimates and the density test",
    "matplotlib binned-scatter and sensitivity figures"
  ],
  deliverables: [
    "A documented district-year analysis file with the linking rules stated in the README",
    "The RDD figure, the bandwidth-sensitivity plot and the density-check plot, publication quality",
    "A notebook comparing your hand-coded local linear estimator with rdrobust output",
    "A written study (8–12 pages) covering design, results, diagnostics and external validity"
  ],
  rubric: [
    { criterion: "Data preparation and running variable", weight: 15, desc: "Vote shares, margins and the t-to-t+1 link are constructed with explicit, defensible rules; redistricting handled and documented." },
    { criterion: "Graphical evidence", weight: 20, desc: "Binned RDD plot is correctly built, with sensible bins and fits, and shows the discontinuity claim transparently before any regression table." },
    { criterion: "Estimation", weight: 25, desc: "Local linear estimates are correct at multiple bandwidths; the hand-coded estimator matches package output; confidence intervals are the robust bias-corrected kind." },
    { criterion: "Validity diagnostics", weight: 20, desc: "The mandatory density check and bandwidth-sensitivity analysis are done properly, plus covariate balance and placebo cutoffs, with honest reporting." },
    { criterion: "Interpretation and limitations", weight: 10, desc: "The estimand is described as local to the threshold; extrapolation and external validity are discussed without overclaiming." },
    { criterion: "Write-up and reproducibility", weight: 10, desc: "One command reruns everything from raw data; the report is figure-led and precise." }
  ],
  commonErrors: [
    "Fitting high-order global polynomials to the whole support and reading off a spurious jump — the Gelman–Imbens critique; keep fits local and low-order.",
    "Mis-signing the margin for losing parties, or including ties and exact-zero margins without a stated rule, which corrupts the neighbourhood around the cutoff.",
    "Linking district t to t+1 across a redistricting boundary as if the electorate were unchanged, manufacturing false panel links every ten years.",
    "Choosing the bandwidth after looking at which one gives the most pleasing estimate — commit to a data-driven rule and show the whole sensitivity curve.",
    "Interpreting the estimate as the average incumbency advantage across all districts rather than the effect for districts at knife-edge elections.",
    "Skipping the density check on the grounds that election results look unmanipulable — recounts and legal challenges concentrate exactly in close races."
  ],
  robustness: [
    "Donut RDD: drop observations within a very small window of the cutoff (where recounts live) and re-estimate.",
    "Swap the triangular kernel for a uniform one and confirm the estimate is stable.",
    "Use the victory indicator at t+1 as an alternative outcome and check the sign and magnitude are coherent with the vote-share result.",
    "Estimate at placebo cutoffs (margins of ±5 and ±10 points) and report the expected nulls.",
    "Split by decade to see whether the discontinuity has changed over time."
  ],
  extensions: [
    "Fuzzy RDD: using the Angrist–Lavy class-size data, implement the Maimonides-rule design where the threshold shifts predicted rather than actual class size, and estimate by local IV.",
    "Local randomisation inference: treat a narrow window around the cutoff as a randomised experiment and compare with the continuity-based estimates.",
    "Heterogeneity: estimate separately for open-seat versus incumbent-contested races and interpret the difference.",
    "Automate a specification-curve appendix that reruns the headline estimate across every combination of kernel, bandwidth rule and donut radius."
  ],
  interviewPoints: [
    "Explain in plain language why a close election approximates a coin flip, and what continuity of potential outcomes at the cutoff means formally.",
    "Describe the bandwidth choice as a bias–variance trade-off and relate it to regularisation decisions you would face in any quant research role.",
    "Explain what the McCrary test detects, and give an example of sorting behaviour that would invalidate an RDD.",
    "Point to threshold rules in finance that create natural RDDs — index-inclusion cutoffs, credit-score lending thresholds, ratings boundaries — and what could be estimated at each.",
    "Discuss why an internally valid local estimate can still be the wrong number for a policy decision about all districts."
  ],
  github: [
    "├── README.md  (linking rules, estimand, how to reproduce)",
    "├── data/  (raw + processed, gitignored)",
    "├── src/",
    "│   ├── 01_build_panel.py",
    "│   ├── 02_local_linear.py  (hand-coded estimator)",
    "│   ├── 03_rdrobust_benchmarks.py",
    "│   └── 04_diagnostics.py  (density check, placebos)",
    "├── figures/  (rdd plot, bandwidth curve, density check)",
    "└── report/report.pdf"
  ]
});

/* ------------------------------------------------------------------
   3. Economic inequality analysis
   ------------------------------------------------------------------ */
EFDS.projects.push({
  id: "inequality-analysis",
  title: "Economic inequality: Lorenz curves and Gini by numerical integration",
  subjects: ["economics", "mathematics", "data-science"],
  difficulty: "intermediate",
  estHours: 20,
  blurb: "Build Lorenz curves from World Inequality Database and ONS data and compute Gini coefficients yourself by numerical integration, then compare countries and decades.",
  question: "<p>How unequal are incomes in the UK, how has that changed over recent decades, and how does the UK compare with other economies? How much of the inequality in original incomes does the UK tax-and-benefit system remove?</p><p>Answer by constructing Lorenz curves from percentile share data and computing the Gini coefficient with your own numerical integrator, using \\(G = 1 - 2\\int_0^1 L(p)\\,dp\\), rather than taking any published index on trust.</p>",
  required: [
    { topic: "data-analysis", level: 3 },
    { topic: "definite-integration", level: 3 }
  ],
  datasets: [
    {
      name: "World Inequality Database (WID)",
      url: "https://wid.world/data/",
      note: "Percentile shares of income and wealth for most countries over long horizons; select indicators in the interface and download the series as CSV or Excel. Note which income concept each series uses (for example pre-tax national income among adults)."
    },
    {
      name: "ONS: household disposable income and inequality (effects of taxes and benefits)",
      url: "https://www.ons.gov.uk/peoplepopulationandcommunity/personalandhouseholdfinances/incomeandwealth/datasets/householddisposableincomeandinequality",
      note: "UK household incomes before and after taxes and benefits, with long-run inequality trends; Excel download, financial-year editions (latest FYE 2024). The published Gini series is your cross-check."
    }
  ],
  milestones: [
    "Download percentile income-share series for the UK and three or four comparison countries from WID (choose pre-tax and post-tax concepts where available), and the ONS effects-of-taxes-and-benefits tables; record the exact indicator codes and definitions in a data dictionary.",
    "Reshape everything to tidy long format — country, year, income concept, percentile bracket, share — and validate that shares within each country-year sum to one within rounding tolerance.",
    "Construct each Lorenz curve: cumulative population share \\(p\\) against cumulative income share \\(L(p)\\), sorted from poorest to richest, with the validation checks \\(L(0)=0\\), \\(L(1)=1\\) and \\(L\\) non-decreasing and convex.",
    "Write your own trapezium-rule integrator and test it on the known case \\(L(p)=p^2\\), for which \\(G = 1 - 2\\int_0^1 p^2\\,dp = 1 - \\tfrac{2}{3} = \\tfrac{1}{3}\\); with 10 000 equal subintervals your code should return 0.3333333, matching the exact value to at least seven decimal places.",
    "Compute Gini coefficients for every country-year from the Lorenz coordinates, then cross-check your UK values against the ONS-published Gini series and explain any gap in terms of definitions (income concept, equivalisation, household versus adult unit) rather than waving it away.",
    "Quantify redistribution: for the UK, compare the Gini of original income with the Gini after direct taxes and benefits in the same year, and plot the two series over time.",
    "Build the comparison figures: Lorenz curves for selected country-years on one set of axes; Gini time series by country; and complementary measures (top 1 per cent share, P90/P10) so the story does not rest on one number.",
    "Write a 5–8 page report explaining the maths, the definitional choices, the cross-country findings and the limits of single-number inequality summaries."
  ],
  maths: [
    "Definite integration: Gini as one minus twice the area under the Lorenz curve",
    "Trapezium rule, its error behaviour, and Simpson's rule as a refinement",
    "Convexity of the Lorenz curve and why the piecewise-linear approximation understates the true Gini",
    "Quantile functions: \\(L(p)\\) as a scaled integral of the income quantile function"
  ],
  econometrics: [
    "Inequality measurement: Gini, top shares, percentile ratios",
    "Interpolation from grouped (decile or percentile) data",
    "Reconciling different income concepts and equivalisation choices across sources",
    "Pre- versus post-redistribution comparisons over time and across countries"
  ],
  coding: [
    "pandas for reshaping multi-country percentile data into tidy form",
    "numpy implementation of trapezium and Simpson integrators, unit-tested against the analytic case",
    "matplotlib for Lorenz curves and time-series comparison figures",
    "Assertions that enforce the Lorenz-curve validity conditions on every country-year"
  ],
  deliverables: [
    "A tested integration module with the \\(L(p)=p^2\\) unit test included",
    "A tidy dataset of Lorenz coordinates and computed Gini values for all country-years, with data dictionary",
    "Comparison figures: Lorenz curves, Gini time series, top-share and percentile-ratio panels",
    "A 5–8 page report including the reconciliation of your UK Gini against the ONS published series"
  ],
  rubric: [
    { criterion: "Data assembly and definitions", weight: 15, desc: "Sources, indicator codes and income concepts are documented; shares validated; no mixing of incompatible definitions within a comparison." },
    { criterion: "Lorenz-curve construction", weight: 20, desc: "Curves satisfy the boundary, monotonicity and convexity checks; construction from cumulative shares is correct for every country-year." },
    { criterion: "Numerical integration and Gini", weight: 25, desc: "Integrator passes the analytic unit test; Gini values are correct; the grouped-data approximation and its direction of bias are understood and stated." },
    { criterion: "Comparative and redistribution analysis", weight: 15, desc: "Pre- versus post-tax comparison and cross-country findings are quantified, not eyeballed, and the ONS cross-check is reconciled." },
    { criterion: "Visualisation", weight: 10, desc: "Figures are honest, labelled, and designed for comparison — shared axes, consistent country colours, sources on every chart." },
    { criterion: "Interpretation and write-up", weight: 15, desc: "The report explains the maths accessibly, keeps definitional caveats attached to every claim, and resists single-number storytelling." }
  ],
  commonErrors: [
    "Mixing income concepts across sources — pre-tax national income from WID against equivalised disposable income from the ONS — and reporting the definitional gap as a substantive finding.",
    "Forgetting to sort incomes ascending before cumulating, which produces a curve above the 45-degree line and a negative Gini.",
    "Treating the Gini computed from decile data as exact: the piecewise-linear Lorenz curve lies above the true convex curve, so the trapezium-based Gini is a lower bound for the underlying distribution's Gini.",
    "Confusing a change from a Gini of 0.35 to 0.37 (two percentage points, roughly a 5.7 per cent relative rise) with a two per cent change.",
    "Comparing top-share series across countries with different population units (adults versus households, individuals versus tax units) without flagging it.",
    "Reading redistribution as caused solely by taxes and benefits while ignoring that pre-tax distributions themselves respond to the tax system."
  ],
  robustness: [
    "Recompute UK Gini from WID's finer percentile grid rather than deciles and measure how much the coarse-grid lower bound moves.",
    "Swap the trapezium rule for Simpson's rule and confirm the change is negligible relative to definitional differences.",
    "Reconcile your WID-derived UK series against the ONS-published Gini and report the wedge over time rather than a single year.",
    "Rerun the cross-country ranking using post-tax series only, to check the ranking is not an artefact of the pre-tax concept."
  ],
  extensions: [
    "Compute the Atkinson index for several inequality-aversion parameters — another definite integral over the distribution — and compare the country rankings it produces with the Gini's.",
    "Fit a Pareto tail to the top of the distribution and quantify how tail-interpolation assumptions move the top-1-per-cent share.",
    "Repeat the whole analysis for wealth instead of income and contrast the two Ginis for the same countries.",
    "Build a small animation or slider figure showing the UK Lorenz curve morphing across decades."
  ],
  interviewPoints: [
    "Explain the Gini coefficient to a non-specialist in two sentences, using the picture of the gap between the Lorenz curve and the line of equality.",
    "Explain why two countries with identical Ginis can have very different distributions, and which supplementary measures you would report.",
    "Connect the machinery to quantitative finance: the Lorenz curve is a scaled integral of the quantile function, and expected shortfall is likewise an integral of the quantile function over the tail — the same mathematics prices tail risk.",
    "Discuss the direction and size of the bias from computing a Gini on grouped data, and how you verified your integrator before trusting any result.",
    "Describe how definitional choices (income concept, equivalisation, unit) can move headline inequality more than genuine economic change."
  ],
  github: [
    "├── README.md  (indicator codes, definitions, how to reproduce)",
    "├── data/  (raw + processed, gitignored)",
    "├── src/",
    "│   ├── integrate.py  (trapezium + Simpson, with unit tests)",
    "│   ├── 01_tidy_wid_ons.py",
    "│   ├── 02_lorenz_gini.py",
    "│   └── 03_figures.py",
    "├── tests/test_integrate.py",
    "├── figures/",
    "└── report/report.pdf"
  ]
});

/* ------------------------------------------------------------------
   4. Climate-risk and finance analysis
   ------------------------------------------------------------------ */
EFDS.projects.push({
  id: "climate-finance",
  title: "Climate risk and finance: emissions, the electricity transition and the carbon price",
  subjects: ["finance", "economics", "data-science", "statistics"],
  difficulty: "intermediate",
  estHours: 22,
  blurb: "Combine emissions and electricity-mix data with EU carbon-allowance prices to measure who is decarbonising and to analyse the carbon price with the statistical toolkit used on financial assets.",
  question: "<p>Which economies are decarbonising their electricity systems fastest, and is decarbonisation decoupled from growth or driven by it? And does the price of an EU emissions allowance — the cost of the right to emit one tonne of CO2 — behave statistically like a financial asset?</p><p>Build a country-year dataset from emissions and electricity-mix sources, measure decarbonisation rates, then subject the EU ETS price series to the standard diagnostics applied to equity returns.</p>",
  required: [
    { topic: "data-analysis", level: 3 },
    { topic: "statistics", level: 3 }
  ],
  datasets: [
    {
      name: "Our World in Data: CO2 and greenhouse gas emissions (owid/co2-data)",
      url: "https://github.com/owid/co2-data",
      note: "owid-co2-data.csv: one row per country-year with production- and consumption-based CO2, other greenhouse gases, energy and GDP; codebook in the repository; CSV/XLSX/JSON, CC BY."
    },
    {
      name: "Our World in Data: energy dataset (owid/energy-data)",
      url: "https://github.com/owid/energy-data",
      note: "owid-energy-data.csv: electricity generation and mix by source per country-year, built on Ember's yearly electricity data and the Energy Institute statistical review; codebook included."
    },
    {
      name: "ICAP Allowance Price Explorer",
      url: "https://icapcarbonaction.com/en/ets-prices",
      note: "Interactive explorer for allowance prices across the world's emissions trading systems, including the EU ETS; price series are downloadable from the tool."
    }
  ],
  milestones: [
    "Load owid-co2-data.csv and select roughly ten economies spanning income levels plus world aggregates; check every variable you use against the codebook and write its units (megatonnes CO2, tonnes per capita) into a data dictionary.",
    "Merge in the electricity-mix variables from owid-energy-data.csv on standardised country codes, asserting row counts before and after the merge and logging any country whose name fails to match.",
    "Describe the emissions landscape: total versus per-capita emissions, production- versus consumption-based emissions (who exports their footprint?), and GDP-per-capita against CO2-per-capita trajectories to assess decoupling.",
    "Measure the electricity transition: compute each country's fossil share of generation and its annualised rate of change over rolling ten-year windows, and rank economies by decarbonisation speed.",
    "Download the EU ETS allowance price series from the ICAP explorer; plot the price level, then construct log returns and plot those — and note why statistical analysis belongs on returns rather than the trending level.",
    "Run the asset-return diagnostics on carbon returns: summary moments including skewness and excess kurtosis, a QQ plot against the normal distribution, and autocorrelation functions of returns and squared returns to test for volatility clustering.",
    "Annotate the price history with documented policy milestones — for example the Market Stability Reserve beginning operation in January 2019 — as descriptive context, stating explicitly that annotation is not causal identification.",
    "Estimate a cross-country regression: does the initial fossil share of electricity predict the subsequent decade's change in emissions intensity? Use robust standard errors and interpret as association, listing the confounders that block a causal reading.",
    "Deliver a report plus a pipeline that rebuilds every figure from freshly downloaded data with one command."
  ],
  maths: [
    "Logarithms and log returns; why log differences approximate percentage changes",
    "Compound annual growth rates over rolling windows",
    "Moments of a distribution: mean, variance, skewness, kurtosis",
    "Correlation versus causation: what a cross-country regression can and cannot identify"
  ],
  econometrics: [
    "Stationarity awareness: analysing returns and differences rather than trending price levels",
    "Autocorrelation diagnostics on returns and squared returns (volatility clustering)",
    "Normality assessment via QQ plots and excess kurtosis",
    "Cross-sectional OLS with heteroskedasticity-robust standard errors",
    "The distinction between event annotation and a designed event study"
  ],
  coding: [
    "pandas pipeline reading the OWID CSVs directly from the repository, with cached local copies",
    "Merge hygiene: standardised ISO codes, row-count assertions, logged mismatches",
    "statsmodels for ACF computation and robust-error regression",
    "matplotlib for trajectory plots, QQ plot and annotated price chart"
  ],
  deliverables: [
    "A merged, documented country-year dataset covering emissions, GDP and electricity mix",
    "A decarbonisation ranking table with the method stated precisely enough to reproduce by hand",
    "The carbon-price analysis: level and return plots, moment table, QQ plot, ACF figures, annotated policy timeline",
    "A 6–10 page report separating description, association and speculation, plus the one-command pipeline"
  ],
  rubric: [
    { criterion: "Data pipeline and merging", weight: 20, desc: "Sources are pulled reproducibly; merges are asserted and logged; units and definitions from the codebooks are recorded and respected throughout." },
    { criterion: "Exploratory analysis and visualisation", weight: 15, desc: "Decoupling and transition figures are well-designed, correctly scaled (per-capita versus total) and honestly captioned." },
    { criterion: "Statistical analysis of the carbon price", weight: 25, desc: "Returns are constructed correctly; moments, QQ and ACF diagnostics are computed and interpreted against the stylised facts of asset returns." },
    { criterion: "Cross-country regression", weight: 15, desc: "Specification is sensible, standard errors robust, and the interpretation stays on the association side of the line with confounders named." },
    { criterion: "Interpretation and caveats", weight: 15, desc: "Policy annotation is kept distinct from causal claims; data limitations (coverage, revisions, consumption-based gaps) are surfaced." },
    { criterion: "Reproducibility and code quality", weight: 10, desc: "One command rebuilds everything; functions are small, named well and free of copy-paste blocks." }
  ],
  commonErrors: [
    "Regressing the carbon price level on time and reporting the trend coefficient's t-statistic — the level is non-stationary and the inference is meaningless; work with returns or differences.",
    "Merging on country names and silently losing rows to mismatches such as Czechia versus Czech Republic; merge on ISO codes and assert counts.",
    "Comparing production-based emissions for one country with consumption-based for another inside the same figure or claim.",
    "Mixing units — megatonnes against tonnes per capita, or shares in per cent against fractions — somewhere deep in the pipeline where no plot makes it visible.",
    "Reading the cross-country regression as the causal effect of energy policy, when income, industrial structure and geography confound the relationship.",
    "Treating OWID aggregate rows (continents, income groups) as countries and double-counting them in world totals."
  ],
  robustness: [
    "Repeat the decoupling and ranking analysis with consumption-based emissions and report where conclusions flip.",
    "Vary the rolling-window length (five, ten, fifteen years) for decarbonisation rates and check the ranking's stability.",
    "Exclude very small economies whose generation shares are noisy, and confirm the regression result survives.",
    "Split the carbon-return diagnostics into sub-periods (for example before and after 2019) and compare the moments and ACF patterns descriptively."
  ],
  extensions: [
    "Fit a GARCH(1,1) to carbon returns, compare its fitted volatility path with the squared-return ACF evidence, and discuss what it implies for risk management of allowance positions.",
    "Source a green and a conventional equity index, compute their relative performance, and examine its comovement with the carbon price — documenting the data provenance as carefully as the analysis.",
    "Construct a simple country-level transition-risk score from fossil share and decarbonisation speed, and validate it against emissions-intensity outcomes.",
    "Do the scenario arithmetic: given a stated emissions target and current trajectory, compute the required annual decarbonisation rate and compare it with the observed distribution across countries."
  ],
  interviewPoints: [
    "Explain why an emissions allowance behaves like a financial asset — it is storable and bankable, supply is policy-determined, and its price should reflect expectations of future scarcity.",
    "List the stylised facts of asset returns — fat tails, near-zero return autocorrelation, strong squared-return autocorrelation — and report which ones you found in the carbon price.",
    "Distinguish transition risk from physical climate risk and describe how each would enter a portfolio risk model.",
    "Explain why you analysed returns rather than price levels, in the language of stationarity.",
    "Make the case that merge hygiene and unit discipline are quant skills: a silent country-name mismatch is the same failure mode as a mismatched security identifier in a production system."
  ],
  github: [
    "├── README.md  (data sources, pipeline usage, findings summary)",
    "├── data/  (raw + processed, gitignored)",
    "├── src/",
    "│   ├── 01_download.py  (OWID CSVs + cached ICAP export)",
    "│   ├── 02_merge_panel.py",
    "│   ├── 03_transition_metrics.py",
    "│   ├── 04_carbon_diagnostics.py",
    "│   └── 05_regression.py",
    "├── figures/",
    "└── report/report.pdf"
  ]
});
