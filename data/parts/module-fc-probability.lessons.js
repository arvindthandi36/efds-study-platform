/* module-fc-probability.lessons.js — Stage A lesson registry additions for
   "Probability foundations" (fc-probability).
   Appends to the lessons array initialised by module-fc-probability.js.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};

EFDS.moduleData["fc-probability"].lessons.push({
  id: "fc-probability-l01",
  title: "Sample spaces, events, axioms and counting",
  url: "content/foundation-companion/probability/lesson-01-axioms-counting.html",
  type: "reinforcement", estMinutes: 55, difficulty: "foundation",
  required: [{ topic: "algebra", level: 3 }],
  recommended: [],
  appliesTopics: ["probability", "algebra"],
  domains: ["probability"],
  stretch: false,
  summary: "Build the sample-space language and the three axioms, derive the complement and inclusion–exclusion rules from them, and count with permutations and combinations built from the multiplication principle."
});

EFDS.moduleData["fc-probability"].lessons.push({
  id: "fc-probability-l02",
  title: "Conditional probability and independence",
  url: "content/foundation-companion/probability/lesson-02-conditional-independence.html",
  type: "reinforcement", estMinutes: 55, difficulty: "foundation",
  required: [{ topic: "probability", level: 1 }],
  recommended: [],
  appliesTopics: ["probability"],
  domains: ["probability"],
  stretch: false,
  summary: "Shrink the sample space to compute conditional probabilities, chain the multiplication rule along a tree for sampling without replacement, and test independence as a numerical condition rather than assuming it."
});

EFDS.moduleData["fc-probability"].lessons.push({
  id: "fc-probability-l03",
  title: "Bayes' rule and base rates",
  url: "content/foundation-companion/probability/lesson-03-bayes-base-rates.html",
  type: "reinforcement", estMinutes: 55, difficulty: "foundation",
  required: [{ topic: "probability", level: 2 }],
  recommended: [],
  appliesTopics: ["probability"],
  domains: ["probability"],
  stretch: false,
  summary: "Derive Bayes' rule from the two readings of the multiplication rule, expand the denominator by total probability, and use natural-frequency tables to see why an accurate screen still produces mostly false positives."
});

EFDS.moduleData["fc-probability"].lessons.push({
  id: "fc-probability-l04",
  title: "Discrete random variables and the binomial family",
  url: "content/foundation-companion/probability/lesson-04-discrete-random-variables.html",
  type: "reinforcement", estMinutes: 55, difficulty: "foundation",
  required: [{ topic: "probability", level: 2 }],
  recommended: [],
  appliesTopics: ["probability", "quant-finance-applications"],
  domains: ["probability"],
  stretch: false,
  summary: "Work a discrete random variable through its pmf and cdf, derive the mean and variance of the Bernoulli, binomial, geometric and Poisson families, prove the Poisson limit of the binomial, and price a year of default risk on a bond portfolio."
});

EFDS.moduleData["fc-probability"].lessons.push({
  id: "fc-probability-l05",
  title: "Expectation and variance: properties and proofs",
  url: "content/foundation-companion/probability/lesson-05-expectation-variance-proofs.html",
  type: "reinforcement", estMinutes: 55, difficulty: "foundation",
  required: [{ topic: "probability", level: 2 }],
  recommended: [],
  appliesTopics: ["probability", "quant-finance-applications"],
  domains: ["probability"],
  stretch: false,
  summary: "Prove linearity of expectation from the joint pmf, establish the law of the unconscious statistician and the variance identity, derive the variance of a sum with covariance, and apply it to portfolio variance, the minimum-variance weight and the optimal hedge ratio."
});

EFDS.moduleData["fc-probability"].lessons.push({
  id: "fc-probability-l06",
  title: "Simulation: probability in Python",
  url: "content/foundation-companion/probability/lesson-06-simulation-python.html",
  type: "application", estMinutes: 65, difficulty: "foundation",
  required: [{ topic: "python", level: 2 }, { topic: "probability", level: 2 }],
  recommended: [],
  appliesTopics: ["python", "probability", "data-analysis"],
  domains: ["probability", "programming"],
  stretch: false,
  summary: "Drive NumPy's random generator to estimate the birthday problem, a Bayes screen and a portfolio default count by Monte Carlo, derive and measure the standard error of a simulation estimate, and diagnose the seeding and sampling bugs that never raise an error."
});
