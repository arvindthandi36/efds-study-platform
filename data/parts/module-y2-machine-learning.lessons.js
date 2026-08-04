/* module-y2-machine-learning.lessons.js — Stage A (batch A4) lesson registry
   additions for the "Machine Learning" module. Appends the five new lesson
   pages to the lessons array initialised by module-y2-machine-learning.js; the
   existing "y2-machine-learning-overview" entry is untouched and its id, url
   and gates are unchanged.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};

EFDS.moduleData["y2-machine-learning"].lessons.push({
  id: "y2-machine-learning-l01",
  title: "The learning problem and the bias–variance trade-off",
  url: "content/year-2/machine-learning/lesson-01-learning-problem-bias-variance.html",
  type: "application", estMinutes: 65, difficulty: "intermediate",
  required: [{ topic: "statistics", level: 3 }, { topic: "linear-algebra", level: 2 }],
  recommended: [],
  appliesTopics: ["statistics", "data-analysis", "probability"],
  domains: ["machine-learning", "data-science"],
  stretch: false,
  summary: "The conditional mean as the target of supervised learning, the bias–variance decomposition of expected squared prediction error derived in full, the cost of each fitted parameter, overfitting demonstrated on polynomials of rising degree, and the train/validation/test discipline that makes a reported error honest."
});

EFDS.moduleData["y2-machine-learning"].lessons.push({
  id: "y2-machine-learning-l02",
  title: "Penalised regression and cross-validation",
  url: "content/year-2/machine-learning/lesson-02-penalised-regression-cv.html",
  type: "application", estMinutes: 65, difficulty: "intermediate",
  required: [{ topic: "linear-algebra", level: 3 }, { topic: "statistics", level: 3 }],
  recommended: [],
  appliesTopics: ["linear-algebra", "statistics", "optimisation", "data-analysis"],
  domains: ["machine-learning", "data-science"],
  stretch: false,
  summary: "Ridge regression derived in closed form and read as a shrinkage of eigenvalues, the lasso's soft-thresholding solution and why its corners produce exact zeros, a collinear design shrunk by hand, cross-validation assembled fold by fold before any library call, and the one-standard-error rule."
});

EFDS.moduleData["y2-machine-learning"].lessons.push({
  id: "y2-machine-learning-l03",
  title: "Classification: logistic regression and honest evaluation",
  url: "content/year-2/machine-learning/lesson-03-classification-metrics.html",
  type: "application", estMinutes: 65, difficulty: "intermediate",
  required: [{ topic: "statistics", level: 3 }, { topic: "probability", level: 3 }],
  recommended: [],
  appliesTopics: ["statistics", "probability", "data-analysis"],
  domains: ["machine-learning", "data-science"],
  stretch: false,
  summary: "The logistic model derived from the log-odds and fitted by hand, coefficients read as odds ratios and marginal effects, the confusion-matrix family of metrics, ROC and precision–recall curves computed by hand, threshold choice treated as a decision problem with costs, and calibration checked separately from discrimination."
});

EFDS.moduleData["y2-machine-learning"].lessons.push({
  id: "y2-machine-learning-l04",
  title: "Trees, bagging, random forests and boosting",
  url: "content/year-2/machine-learning/lesson-04-trees-forests-boosting.html",
  type: "application", estMinutes: 65, difficulty: "intermediate",
  required: [{ topic: "statistics", level: 3 }, { topic: "data-analysis", level: 2 }],
  recommended: [],
  appliesTopics: ["statistics", "data-analysis", "python"],
  domains: ["machine-learning", "data-science"],
  stretch: false,
  summary: "Recursive binary splitting with a split chosen by hand under Gini, entropy and the variance criterion, cost-complexity pruning worked as a complete path, the bagging variance formula derived from the correlated-average algebra, out-of-bag error, the decorrelation role of mtry, gradient boosting as stagewise additive fitting, and the traps in feature importance."
});

EFDS.moduleData["y2-machine-learning"].lessons.push({
  id: "y2-machine-learning-l05",
  title: "Machine learning for economic analysis",
  url: "content/year-2/machine-learning/lesson-05-ml-for-economic-analysis.html",
  type: "application", estMinutes: 65, difficulty: "intermediate",
  required: [{ topic: "econometrics", level: 2 }, { topic: "statistics", level: 3 }],
  recommended: [],
  appliesTopics: ["econometrics", "statistics", "data-analysis", "python"],
  domains: ["machine-learning", "data-science"],
  stretch: false,
  summary: "The prediction-versus-inference distinction made precise, a confounded example in which the best-predicting model gives the worst policy answer, Frisch–Waugh–Lovell partialling out with machine-learning residualisers, double machine learning with cross-fitting demonstrated against a biased naive estimator, causal forests named for heterogeneity, and a responsible-practice checklist."
});
