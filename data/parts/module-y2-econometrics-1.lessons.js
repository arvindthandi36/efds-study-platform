/* module-y2-econometrics-1.lessons.js — Stage A (batch A3) lesson registry
   addition for the "Econometrics 1" reference module. Appends the one new
   gap-fill lesson to the lessons array initialised by
   module-y2-econometrics-1.js; lessons 01-08 are untouched.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};

EFDS.moduleData["y2-econometrics-1"].lessons.push({
  id: "y2-econometrics-1-l09",
  title: "Matrix OLS and partialling out",
  url: "content/year-2/econometrics-1/lesson-09-matrix-ols-partialling-out.html",
  type: "reinforcement", estMinutes: 60, difficulty: "intermediate",
  required: [{ topic: "linear-algebra", level: 3 }, { topic: "econometrics", level: 2 }],
  recommended: [],
  appliesTopics: ["econometrics", "linear-algebra", "python"],
  domains: ["econometrics", "mathematics"],
  stretch: false,
  summary: "OLS in matrix form: the design matrix, normal equations derived by matrix calculus and by projection geometry, hat and residual-maker matrices with idempotence proved, Var(b) = sigma^2 (X'X)^-1 derived, and the Frisch-Waugh-Lovell theorem proved and verified numerically — the key to control variables, de-meaning, fixed effects and variance inflation."
});


/* ---------------------------------------------------------------- */
/* Causal-inference strand (fidelity repair, 6 August 2026).          */
/* Lessons 01-09 are the FOUNDATIONS strand and are untouched.        */
/* These seven serve the official BUSI50002 causal topics, which the  */
/* foundations strand did not teach. Provenance: official EFDS topics */
/* from the 2025-26 programme specification and handbook.             */
/* ---------------------------------------------------------------- */
EFDS.moduleData["y2-econometrics-1"].lessons.push({
  id: "y2-econometrics-1-l10",
  title: "Potential outcomes, treatment effects and randomised experiments",
  url: "content/year-2/econometrics-1/lesson-10-potential-outcomes-experiments.html",
  type: "core", estMinutes: 55, difficulty: "intermediate",
  required: [{ topic: "econometrics", level: 2 }, { topic: "statistics", level: 3 }],
  recommended: [],
  appliesTopics: ["econometrics", "statistics", "python"],
  domains: ["econometrics", "economics"],
  stretch: false,
  officialTopics: ["causality-and-selection-bias", "randomised-experiments"],
  summary: "The potential-outcomes framework made operational: the fundamental problem of causal inference, ATE, ATT and ATU defined and computed from a table where both potential outcomes are known, the exact decomposition of an observed gap into effect plus selection bias, why randomisation removes the bias term, the regression form of an experiment, robust and randomisation-based inference, covariate adjustment for precision, minimum detectable effects, and the ways real experiments break."
});
EFDS.moduleData["y2-econometrics-1"].lessons.push({
  id: "y2-econometrics-1-l11",
  title: "Natural experiments and difference-in-differences",
  url: "content/year-2/econometrics-1/lesson-11-natural-experiments-did.html",
  type: "core", estMinutes: 60, difficulty: "intermediate",
  required: [{ topic: "econometrics", level: 2 }, { topic: "statistics", level: 3 }],
  recommended: [],
  appliesTopics: ["econometrics", "statistics", "python"],
  domains: ["econometrics", "economics"],
  stretch: false,
  officialTopics: ["natural-experiments", "difference-in-differences"],
  summary: "What makes variation as good as random, the three naive comparisons and what each assumes, the two-by-two difference-in-differences estimator with its regression and graphical forms, parallel trends stated and tested, event-study specifications with pre-trends, why clustered standard errors are not optional (measured: 43.8% false rejections against a nominal 5%), triple differences, staggered adoption, and the full list of threats with their placebo tests."
});
EFDS.moduleData["y2-econometrics-1"].lessons.push({
  id: "y2-econometrics-1-l12",
  title: "Instrumental variables and 2SLS",
  url: "content/year-2/econometrics-1/lesson-12-instrumental-variables-2sls.html",
  type: "core", estMinutes: 60, difficulty: "intermediate",
  required: [{ topic: "econometrics", level: 2 }, { topic: "statistics", level: 3 }],
  recommended: [],
  appliesTopics: ["econometrics", "statistics", "python"],
  domains: ["econometrics", "economics"],
  stretch: false,
  officialTopics: ["instrumental-variables"],
  summary: "Endogeneity and its three sources, the three IV assumptions stated precisely, the Wald and covariance formulas derived, 2SLS in matrix form with correct standard errors, the compliers framework and why IV identifies a LATE rather than an ATE, weak instruments measured by simulation, over-identification testing, and how to judge an exclusion restriction you cannot test."
});
EFDS.moduleData["y2-econometrics-1"].lessons.push({
  id: "y2-econometrics-1-l13",
  title: "Matching and propensity scores",
  url: "content/year-2/econometrics-1/lesson-13-matching-propensity-scores.html",
  type: "core", estMinutes: 60, difficulty: "intermediate",
  required: [{ topic: "econometrics", level: 2 }, { topic: "statistics", level: 3 }],
  recommended: [],
  appliesTopics: ["econometrics", "statistics", "python"],
  domains: ["econometrics", "economics"],
  stretch: false,
  officialTopics: ["matching-methods"],
  summary: "Conditional independence and overlap stated precisely, subclassification worked through a table where the naive comparison is three times the truth, exact and nearest-neighbour matching, the Rosenbaum-Rubin propensity-score theorem with proof, inverse-probability weighting derived and computed by hand, balance diagnostics with standardised differences, common support and trimming, and a demonstration that every observables-based method fails together when a confounder is hidden."
});
EFDS.moduleData["y2-econometrics-1"].lessons.push({
  id: "y2-econometrics-1-l14",
  title: "Regression discontinuity designs",
  url: "content/year-2/econometrics-1/lesson-14-regression-discontinuity.html",
  type: "core", estMinutes: 55, difficulty: "intermediate",
  required: [{ topic: "econometrics", level: 2 }, { topic: "statistics", level: 3 }],
  recommended: [],
  appliesTopics: ["econometrics", "statistics", "python"],
  domains: ["econometrics", "economics"],
  stretch: false,
  officialTopics: ["regression-discontinuity"],
  summary: "Sharp and fuzzy regression discontinuity: the continuity assumption that replaces randomisation, the estimand as a local effect at the cutoff, local linear estimation worked by hand, bandwidth and polynomial choice measured by simulation, the fuzzy design as instrumental variables, and the manipulation, density and covariate-continuity checks that decide whether the design survives."
});
EFDS.moduleData["y2-econometrics-1"].lessons.push({
  id: "y2-econometrics-1-l15",
  title: "Panel data and fixed effects",
  url: "content/year-2/econometrics-1/lesson-15-panel-data-fixed-effects.html",
  type: "core", estMinutes: 60, difficulty: "intermediate",
  required: [{ topic: "econometrics", level: 2 }, { topic: "statistics", level: 3 }],
  recommended: [],
  appliesTopics: ["econometrics", "statistics", "python"],
  domains: ["econometrics", "economics"],
  stretch: false,
  officialTopics: ["panel-data-fixed-effects"],
  summary: "Unobserved heterogeneity and why pooled OLS can reverse a sign, the within transformation derived and computed by hand on a panel where pooled OLS gives -1 and fixed effects gives +2, the between and first-difference estimators, LSDV and Frisch-Waugh-Lovell, what fixed effects cannot fix, random effects and the Hausman logic, cluster-robust standard errors computed by hand, and difference-in-differences as two-way fixed effects."
});
EFDS.moduleData["y2-econometrics-1"].lessons.push({
  id: "y2-econometrics-1-l16",
  title: "Discrete choice: logit, probit and maximum likelihood",
  url: "content/year-2/econometrics-1/lesson-16-discrete-choice-mle.html",
  type: "core", estMinutes: 60, difficulty: "intermediate",
  required: [{ topic: "econometrics", level: 2 }, { topic: "statistics", level: 3 }],
  recommended: [],
  appliesTopics: ["econometrics", "statistics", "python"],
  domains: ["econometrics", "economics"],
  stretch: false,
  officialTopics: ["discrete-choice-models"],
  summary: "Binary and multinomial choice models built from the random-utility index: the linear probability model and its failures, logit and probit derived, maximum likelihood with score, information and Newton-Raphson worked by hand, coefficients versus marginal effects with APE and MEM computed, odds ratios and relative risk ratios, the logit-probit 1.6 rule, the likelihood-ratio test and pseudo-R-squared, multinomial logit and IIA."
});
