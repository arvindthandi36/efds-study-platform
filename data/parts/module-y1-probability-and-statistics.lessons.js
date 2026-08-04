/* module-y1-probability-and-statistics.lessons.js — Stage A lesson registry for
   the Year 1 "Probability and Statistics" module (y1-probability-and-statistics).
   Appends to the lessons array initialised by
   module-y1-probability-and-statistics.js; the existing overview entry
   "y1-probability-and-statistics-overview" is left untouched.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};

EFDS.moduleData["y1-probability-and-statistics"].lessons.push({
  id: "y1-probability-and-statistics-l01",
  title: "Random variables and discrete distributions",
  url: "content/year-1/probability-and-statistics/lesson-01-random-variables-discrete.html",
  type: "reinforcement", estMinutes: 60, difficulty: "introductory",
  required: [{ topic: "probability", level: 2 }],
  recommended: [],
  appliesTopics: ["probability", "statistics"],
  domains: ["statistics", "probability"],
  stretch: false,
  summary: "Work with a discrete random variable through its probability mass function and cumulative distribution function, compute expectation and variance from the definitions, and derive the means and variances of the Bernoulli, binomial and Poisson families before applying them to default counts and event arrivals."
});

EFDS.moduleData["y1-probability-and-statistics"].lessons.push({
  id: "y1-probability-and-statistics-l02",
  title: "Continuous distributions and the normal",
  url: "content/year-1/probability-and-statistics/lesson-02-continuous-distributions-normal.html",
  type: "reinforcement", estMinutes: 60, difficulty: "introductory",
  required: [{ topic: "definite-integration", level: 2 }, { topic: "probability", level: 2 }],
  recommended: [],
  appliesTopics: ["probability", "definite-integration", "statistics"],
  domains: ["statistics", "probability"],
  stretch: false,
  summary: "Treat probabilities as areas under a density: find a normalising constant, integrate for probabilities, expectations and variances, work the uniform and exponential in full, then standardise the normal, read quantiles and use them for value-at-risk style thresholds."
});

EFDS.moduleData["y1-probability-and-statistics"].lessons.push({
  id: "y1-probability-and-statistics-l03",
  title: "Joint, marginal and conditional distributions",
  url: "content/year-1/probability-and-statistics/lesson-03-joint-conditional-total-expectation.html",
  type: "reinforcement", estMinutes: 60, difficulty: "introductory",
  required: [{ topic: "probability", level: 2 }],
  recommended: [],
  appliesTopics: ["probability", "statistics"],
  domains: ["statistics", "probability"],
  stretch: false,
  summary: "Handle two random variables at once — joint and marginal distributions, conditional distributions, covariance, correlation and independence — then prove the laws of total expectation and total variance and apply the variance of a sum to portfolio mean and variance."
});

EFDS.moduleData["y1-probability-and-statistics"].lessons.push({
  id: "y1-probability-and-statistics-l04",
  title: "Sampling distributions, the law of large numbers and the CLT",
  url: "content/year-1/probability-and-statistics/lesson-04-sampling-lln-clt.html",
  type: "reinforcement", estMinutes: 60, difficulty: "introductory",
  required: [{ topic: "statistics", level: 2 }],
  recommended: [],
  appliesTopics: ["statistics", "probability"],
  domains: ["statistics", "probability"],
  stretch: false,
  summary: "Prove that the sample mean has expectation mu and variance sigma-squared over n with the independence step displayed, prove Markov and Chebyshev and deduce the weak law of large numbers, state the Central Limit Theorem precisely with a moment-generating-function proof sketch, and stress-test both in a simulation lab where heavy tails and autocorrelation break them."
});

EFDS.moduleData["y1-probability-and-statistics"].lessons.push({
  id: "y1-probability-and-statistics-l05",
  title: "Estimation: bias, variance, MSE and maximum likelihood",
  url: "content/year-1/probability-and-statistics/lesson-05-estimation-mle.html",
  type: "application", estMinutes: 60, difficulty: "introductory",
  required: [{ topic: "statistics", level: 2 }],
  recommended: [],
  appliesTopics: ["statistics", "optimisation", "probability"],
  domains: ["statistics", "probability"],
  stretch: false,
  summary: "Grade an estimator by bias, variance and the proved mean-squared-error decomposition, contrast the method of moments with maximum likelihood, derive the MLEs of the Bernoulli, Poisson, exponential and normal families including the biased variance estimator and its correction, and apply the machinery to a loan book's default probability and to volatility estimated from returns."
});

EFDS.moduleData["y1-probability-and-statistics"].lessons.push({
  id: "y1-probability-and-statistics-l06",
  title: "From correlation to regression: OLS and the econometrics bridge",
  url: "content/year-1/probability-and-statistics/lesson-06-correlation-to-regression.html",
  type: "application", estMinutes: 60, difficulty: "introductory",
  required: [{ topic: "statistics", level: 3 }],
  recommended: [],
  appliesTopics: ["statistics", "econometrics", "data-analysis"],
  domains: ["statistics", "probability"],
  stretch: false,
  summary: "Read a sample correlation without being fooled by curvature, outliers, range restriction or aggregation, derive the least-squares slope and intercept from both normal equations, obtain R-squared from the ANOVA decomposition, list the classical assumptions and what each buys, test and interval a slope, and see a strongly significant coefficient estimate a causal effect of exactly zero."
});
