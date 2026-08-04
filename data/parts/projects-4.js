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
