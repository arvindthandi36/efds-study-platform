/* module-y1-probability-and-statistics.lessons.js — Stage A lesson registry for
   the Year 1 "Probability and Statistics" module (y1-probability-and-statistics).
   Appends to the lessons array initialised by
   module-y1-probability-and-statistics.js; the existing overview entry
   "y1-probability-and-statistics-overview" is left untouched.
   Concatenated into data/generated.js by tools/build.py.
   December 2026 ground-truth-alignment batch: added officialTopics arrays
   mapping each lesson to the module's official topic checklist slugs (IDS
   convention), registered lesson 07 (hypothesis testing and confidence
   intervals, serving the real module's session 11), and annotated the
   enrichment content in l04/l05 summaries. Pending independent verification. */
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
  officialTopics: ["probability-distributions"],
  stretch: false,
  summary: "Work with a discrete random variable through its probability mass function and cumulative distribution function, compute expectation and variance from the definitions, and derive the means and variances of the Bernoulli, binomial and Poisson families before applying them to default counts and event arrivals. (The waiting-time section — geometric and negative binomial — is labelled enrichment beyond BUSI40002 as taught.)"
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
  officialTopics: ["probability-distributions"],
  stretch: false,
  summary: "Treat probabilities as areas under a density: find a normalising constant, integrate for probabilities, expectations and variances, work the uniform, exponential and Pareto (including when moments fail to exist) in full, then standardise the normal, read quantiles and use them for value-at-risk style thresholds."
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
  officialTopics: ["probability-distributions"],
  stretch: false,
  summary: "Handle two random variables at once — joint and marginal distributions, conditional distributions on non-rectangular supports, covariance, correlation and independence — then prove the laws of total expectation (the course's law of iterated expectations) and total variance and apply the variance of a sum to portfolio mean and variance."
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
  officialTopics: ["sampling-and-sampling-distributions", "central-limit-theorem"],
  stretch: false,
  summary: "Prove that the sample mean has expectation mu and variance sigma-squared over n with the independence step displayed, prove Markov and Chebyshev as the route to the weak law of large numbers (the inequalities themselves are enrichment beyond BUSI40002 as taught), state the Central Limit Theorem precisely with a moment-generating-function proof sketch, and stress-test both in a simulation lab where heavy tails and autocorrelation break them."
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
  officialTopics: ["point-estimation", "maximum-likelihood-estimation"],
  stretch: false,
  summary: "Grade an estimator by bias, variance and consistency — the course-core first half, with moment estimators and the n versus n-minus-one variance divisors — then the maximum-likelihood half: MLEs derived for four families, invariance and Fisher information, applied to a loan book's default probability and to volatility from returns. The MLE/Fisher/MSE-decomposition apparatus is enrichment beyond BUSI40002 as taught (syllabus: 'if time allows'; not examined in the 2024-25 evidence) — deprioritise for January exam revision; it points forward to Econometrics 1."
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
  officialTopics: ["correlation-analysis", "simple-linear-regression"],
  stretch: false,
  summary: "Read a sample correlation without being fooled by curvature, outliers, range restriction or aggregation, derive the least-squares slope and intercept from both normal equations, obtain R-squared from the ANOVA decomposition, state the three BUSI40002 regression assumptions (with the classical Gauss-Markov list kept as enrichment), test and interval a slope, and see a strongly significant coefficient estimate a causal effect of exactly zero."
});

EFDS.moduleData["y1-probability-and-statistics"].lessons.push({
  id: "y1-probability-and-statistics-l07",
  title: "Hypothesis testing and confidence intervals, the BUSI40002 way",
  url: "content/year-1/probability-and-statistics/lesson-07-hypothesis-testing-confidence-intervals.html",
  type: "application", estMinutes: 60, difficulty: "introductory",
  required: [{ topic: "statistics", level: 2 }],
  recommended: [{ topic: "probability", level: 2 }],
  appliesTopics: ["statistics", "probability"],
  domains: ["statistics", "probability"],
  officialTopics: ["principles-of-statistical-inference", "confidence-intervals", "hypothesis-testing"],
  stretch: false,
  summary: "Run complete hypothesis tests and build confidence intervals in the course's large-sample z-based dialect: null and alternative, Type I and II errors, the t-statistic against normal critical values 1.645/1.96/1.28, p-values, one- and two-sided tests, the two-means test, the interval-test duality, a ten-step test-writing workflow, and reading the exam's standard normal table including negative z. Sits with the real module's session 11 — study between lessons 4 and 6. (Ground-truth aligned, December 2026 — authored in GTA batch, pending independent verification.)"
});
