/* module-y1-mathematical-foundations.lessons.js — Stage A lesson registry
   additions for the Year 1 "Mathematical Foundations" module.
   Appends to the lessons array initialised by
   module-y1-mathematical-foundations.js (which keeps the module-overview
   entry). Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};

EFDS.moduleData["y1-mathematical-foundations"].lessons.push({
  id: "y1-mathematical-foundations-l01",
  title: "Logic, sets and the language of proof",
  url: "content/year-1/mathematical-foundations/lesson-01-logic-sets-proof.html",
  type: "reinforcement", estMinutes: 60, difficulty: "introductory",
  required: [{ topic: "algebra", level: 2 }],
  recommended: [],
  appliesTopics: ["algebra"],
  domains: ["mathematics"],
  stretch: false,
  summary: "Quantifiers, implication with its converse and contrapositive, set operations and identities, and the proof techniques — direct, contrapositive, contradiction, counterexample and induction — that set the standard of rigour for the whole module."
});

EFDS.moduleData["y1-mathematical-foundations"].lessons.push({
  id: "y1-mathematical-foundations-l02",
  title: "Number systems and the real line",
  url: "content/year-1/mathematical-foundations/lesson-02-number-systems-reals.html",
  type: "reinforcement", estMinutes: 60, difficulty: "introductory",
  required: [{ topic: "algebra", level: 3 }],
  recommended: [],
  appliesTopics: ["algebra", "limits"],
  domains: ["mathematics"],
  stretch: false,
  summary: "Naturals to reals: field and order axioms, rationals against irrationals with the irrationality of root 2 proved, bounds and suprema, and why completeness is the property that makes analysis possible."
});

EFDS.moduleData["y1-mathematical-foundations"].lessons.push({
  id: "y1-mathematical-foundations-l03",
  title: "Sequences, series, convergence and Taylor's Theorem",
  url: "content/year-1/mathematical-foundations/lesson-03-sequences-series-taylor.html",
  type: "reinforcement", estMinutes: 60, difficulty: "introductory",
  required: [{ topic: "sequences-series", level: 1 }],
  recommended: [],
  appliesTopics: ["sequences-series", "limits"],
  domains: ["mathematics", "finance"],
  stretch: false,
  summary: "The epsilon-N definition of a limit with the limit laws proved, monotone convergence, geometric and harmonic series with present values as the finance application, and Taylor's Theorem stated with an explicit remainder bound."
});

EFDS.moduleData["y1-mathematical-foundations"].lessons.push({
  id: "y1-mathematical-foundations-l04",
  title: "Matrices, elimination, independence and rank",
  url: "content/year-1/mathematical-foundations/lesson-04-matrices-elimination-rank.html",
  type: "reinforcement", estMinutes: 60, difficulty: "introductory",
  required: [{ topic: "linear-algebra", level: 2 }],
  recommended: [],
  appliesTopics: ["linear-algebra", "econometrics", "data-analysis"],
  domains: ["mathematics", "economics"],
  stretch: false,
  summary: "Matrix algebra and inverses, Gaussian elimination deciding existence and uniqueness from the pivot count, span, subspaces, basis and dimension, rank with a full proof that row rank equals column rank, rank-nullity, and perfect multicollinearity as rank deficiency in a regression design matrix."
});

EFDS.moduleData["y1-mathematical-foundations"].lessons.push({
  id: "y1-mathematical-foundations-l05",
  title: "Eigenvalues, diagonalisation and quadratic forms",
  url: "content/year-1/mathematical-foundations/lesson-05-eigenvalues-quadratic-forms.html",
  type: "reinforcement", estMinutes: 60, difficulty: "introductory",
  required: [{ topic: "linear-algebra", level: 3 }],
  recommended: [],
  appliesTopics: ["linear-algebra", "optimisation", "quant-finance-applications"],
  domains: ["mathematics", "finance"],
  stretch: false,
  summary: "Characteristic polynomials worked in two and three dimensions, diagonalisation and matrix powers applied to a credit-rating migration chain, proofs that symmetric matrices have real eigenvalues and orthogonal eigenvectors, definiteness tests for quadratic forms, and why a covariance matrix must be positive semi-definite."
});

EFDS.moduleData["y1-mathematical-foundations"].lessons.push({
  id: "y1-mathematical-foundations-l06",
  title: "Probability foundations and mathematical modelling",
  url: "content/year-1/mathematical-foundations/lesson-06-probability-modelling.html",
  type: "application", estMinutes: 60, difficulty: "introductory",
  required: [{ topic: "probability", level: 2 }],
  recommended: [],
  appliesTopics: ["probability", "quant-finance-applications", "optimisation"],
  domains: ["mathematics", "economics", "finance"],
  stretch: false,
  summary: "The probability axioms, counting, conditioning and Bayes at Year 1 depth, then three economics and finance questions translated end to end into mathematics — an auction reserve price, a credit-score threshold and an option payoff — with a reusable modelling protocol and a catalogue of how models fail."
});
