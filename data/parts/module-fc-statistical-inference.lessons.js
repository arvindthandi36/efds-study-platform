/* module-fc-statistical-inference.lessons.js — Stage A lesson registry for the
   "Statistical inference" module (fc-statistical-inference). Appends to the
   lessons array initialised by module-fc-statistical-inference.js.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};

EFDS.moduleData["fc-statistical-inference"].lessons.push({
  id: "fc-statistical-inference-l01",
  title: "Sampling distributions and the Central Limit Theorem",
  url: "content/foundation-companion/statistical-inference/lesson-01-sampling-distributions-clt.html",
  type: "reinforcement", estMinutes: 55, difficulty: "foundation",
  required: [{ topic: "probability", level: 3 }],
  recommended: [],
  appliesTopics: ["statistics", "probability"],
  domains: ["statistics"],
  stretch: false,
  summary: "Separate the population, the sample and the sampling distribution, derive the mean and standard error of the sample mean from the expectation and variance rules, then state and use the Law of Large Numbers and the Central Limit Theorem — including where the normal approximation for an average is safe and where heavy tails break it."
});

EFDS.moduleData["fc-statistical-inference"].lessons.push({
  id: "fc-statistical-inference-l02",
  title: "Estimators and their properties",
  url: "content/foundation-companion/statistical-inference/lesson-02-estimators-properties.html",
  type: "reinforcement", estMinutes: 55, difficulty: "foundation",
  required: [{ topic: "statistics", level: 1 }],
  recommended: [],
  appliesTopics: ["statistics"],
  domains: ["statistics"],
  stretch: false,
  summary: "Judge an estimator by bias, variance, mean squared error, consistency and efficiency — prove that the sample variance with divisor n−1 is unbiased, decompose MSE into variance plus squared bias, and see why a biased estimator with smaller variance can be the better choice."
});

EFDS.moduleData["fc-statistical-inference"].lessons.push({
  id: "fc-statistical-inference-l03",
  title: "Maximum likelihood",
  url: "content/foundation-companion/statistical-inference/lesson-03-maximum-likelihood.html",
  type: "reinforcement", estMinutes: 55, difficulty: "foundation",
  required: [{ topic: "statistics", level: 2 }],
  recommended: [],
  appliesTopics: ["statistics", "probability"],
  domains: ["statistics"],
  stretch: false,
  summary: "Build the likelihood function, maximise the log-likelihood for the Bernoulli, Poisson, exponential and normal families, use the invariance property, and read the asymptotic standard error of an MLE off the Fisher information — the recipe behind logistic regression, GARCH and almost every estimator you will meet later."
});

EFDS.moduleData["fc-statistical-inference"].lessons.push({
  id: "fc-statistical-inference-l04",
  title: "Confidence intervals",
  url: "content/foundation-companion/statistical-inference/lesson-04-confidence-intervals.html",
  type: "reinforcement", estMinutes: 55, difficulty: "foundation",
  required: [{ topic: "statistics", level: 2 }],
  recommended: [],
  appliesTopics: ["statistics"],
  domains: ["statistics"],
  stretch: false,
  summary: "Construct intervals from a pivotal quantity for a mean with known and unknown variance and for a proportion, interpret coverage as a property of the procedure rather than of one interval, and turn a required margin of error into a required sample size."
});

EFDS.moduleData["fc-statistical-inference"].lessons.push({
  id: "fc-statistical-inference-l05",
  title: "Hypothesis testing and power",
  url: "content/foundation-companion/statistical-inference/lesson-05-hypothesis-testing-power.html",
  type: "reinforcement", estMinutes: 55, difficulty: "foundation",
  required: [{ topic: "statistics", level: 2 }],
  recommended: [],
  appliesTopics: ["statistics"],
  domains: ["statistics"],
  stretch: false,
  summary: "Set up null and alternative hypotheses, build z- and t-tests and tests for a proportion, keep Type I and Type II errors straight, compute power against a stated alternative, and size a study so that it can actually detect the effect it is looking for."
});

EFDS.moduleData["fc-statistical-inference"].lessons.push({
  id: "fc-statistical-inference-l06",
  title: "P-values, their abuse, and the replication crisis",
  url: "content/foundation-companion/statistical-inference/lesson-06-p-values-abuse-replication.html",
  type: "reinforcement", estMinutes: 55, difficulty: "foundation",
  required: [{ topic: "statistics", level: 3 }],
  recommended: [],
  appliesTopics: ["statistics", "data-analysis"],
  domains: ["statistics"],
  stretch: false,
  summary: "Read a p-value correctly, compute the positive predictive value of a significant finding from prior plausibility and power, quantify multiple testing and the winner's curse, and connect p-hacking, publication bias and pre-registration to the failures of replication in economics and psychology."
});
