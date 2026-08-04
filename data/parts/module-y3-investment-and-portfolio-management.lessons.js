/* module-y3-investment-and-portfolio-management.lessons.js — Stage A (batch A5)
   lesson registry additions for the "Investment and Portfolio Management"
   module. Appends the five new lesson pages to the lessons array initialised by
   module-y3-investment-and-portfolio-management.js; the existing
   "y3-investment-and-portfolio-management-overview" entry is untouched and its
   id, url and gates are unchanged.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};

EFDS.moduleData["y3-investment-and-portfolio-management"].lessons.push({
  id: "y3-investment-and-portfolio-management-l01",
  title: "Portfolio mathematics in matrix form",
  url: "content/year-3/investment-and-portfolio-management/lesson-01-portfolio-mathematics-matrix-form.html",
  type: "application", estMinutes: 70, difficulty: "advanced",
  required: [
    { topic: "linear-algebra", level: 3 },
    { topic: "probability", level: 3 }
  ],
  recommended: [],
  appliesTopics: ["linear-algebra", "probability", "quant-finance-applications"],
  domains: ["quant-finance", "finance"],
  stretch: false,
  summary: "Portfolio expected return and variance written in weights-and-covariance notation, the two-asset variance formula derived and its correlation term read economically, N-asset diversification decomposed into average variance plus average covariance, portfolio beta and the covariance between two portfolios, and what a negative computed variance reveals about positive semi-definiteness."
});

EFDS.moduleData["y3-investment-and-portfolio-management"].lessons.push({
  id: "y3-investment-and-portfolio-management-l02",
  title: "The efficient frontier, minimum variance and the tangency portfolio",
  url: "content/year-3/investment-and-portfolio-management/lesson-02-efficient-frontier-tangency.html",
  type: "application", estMinutes: 70, difficulty: "advanced",
  required: [
    { topic: "constrained-optimisation", level: 3 },
    { topic: "linear-algebra", level: 3 }
  ],
  recommended: [],
  appliesTopics: ["constrained-optimisation", "linear-algebra", "optimisation", "quant-finance-applications"],
  domains: ["quant-finance", "finance"],
  stretch: false,
  summary: "The minimum-variance frontier derived by Lagrangian optimisation, the global minimum-variance and tangency weights in closed form, the frontier hyperbola and its efficient branch, the capital market line once a risk-free asset is added, and two-fund separation with its implications for how a portfolio is actually assembled."
});

EFDS.moduleData["y3-investment-and-portfolio-management"].lessons.push({
  id: "y3-investment-and-portfolio-management-l03",
  title: "CAPM, factor models and separating alpha from beta",
  url: "content/year-3/investment-and-portfolio-management/lesson-03-capm-factors-alpha-beta.html",
  type: "application", estMinutes: 70, difficulty: "advanced",
  required: [
    { topic: "statistics", level: 4 },
    { topic: "econometrics", level: 3 }
  ],
  recommended: [],
  appliesTopics: ["statistics", "econometrics", "quant-finance-applications"],
  domains: ["quant-finance", "finance"],
  stretch: false,
  summary: "The security market line and its consumption-based extension, multi-factor models of expected return, alpha as a regression intercept with a standard error and a t-statistic that scales as the square root of the sample length, and the joint-hypothesis problem that makes every test of market efficiency simultaneously a test of the pricing model."
});

EFDS.moduleData["y3-investment-and-portfolio-management"].lessons.push({
  id: "y3-investment-and-portfolio-management-l04",
  title: "Estimation error, shrinkage and the cost of trading",
  url: "content/year-3/investment-and-portfolio-management/lesson-04-estimation-error-shrinkage-costs.html",
  type: "application", estMinutes: 70, difficulty: "advanced",
  required: [
    { topic: "statistics", level: 4 },
    { topic: "linear-algebra", level: 3 }
  ],
  recommended: [],
  appliesTopics: ["statistics", "linear-algebra", "python", "quant-finance-applications"],
  domains: ["quant-finance", "finance"],
  stretch: false,
  summary: "Why mean-variance optimisation is an estimation-error maximiser, demonstrated by perturbing an estimated mean by a tenth of a standard error and tabulating a forty-point swing in the weights; the sampling error of a mean against that of a covariance; sample covariance matrices going ill-conditioned and then singular as N approaches T; Ledoit-Wolf and ridge shrinkage derived and raced against 1/N and the unconstrained optimum on simulated data; and turnover, transaction costs, the net-of-cost frontier, a break-even cost rate and a no-trade band."
});

EFDS.moduleData["y3-investment-and-portfolio-management"].lessons.push({
  id: "y3-investment-and-portfolio-management-l05",
  title: "Interest-rate risk, VaR, expected shortfall and performance measurement",
  url: "content/year-3/investment-and-portfolio-management/lesson-05-fixed-income-risk-var-attribution.html",
  type: "application", estMinutes: 70, difficulty: "advanced",
  required: [
    { topic: "differentiation", level: 3 },
    { topic: "statistics", level: 4 }
  ],
  recommended: [],
  appliesTopics: ["differentiation", "statistics", "python", "quant-finance-applications"],
  domains: ["quant-finance", "finance"],
  stretch: false,
  summary: "Duration and convexity derived as the first and second derivatives of the bond price in yield and compared against exact repricing for moves up to 300 basis points, portfolio duration and immunisation tested under parallel shifts and curve twists, Value at Risk by the parametric, historical and Monte Carlo routes reconciled on one portfolio, expected shortfall derived under normality with a worked subadditivity violation, fat tails and stress testing quantified, and Sharpe, Sortino and information ratios computed alongside a Brinson attribution."
});
