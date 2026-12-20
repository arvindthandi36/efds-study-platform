/* module-y1-mathematical-foundations.lessons.js — Stage A lesson registry
   additions for the Year 1 "Mathematical Foundations" module.
   Appends to the lessons array initialised by
   module-y1-mathematical-foundations.js (which keeps the module-overview
   entry). Concatenated into data/generated.js by tools/build.py.

   GTA batch, December 2026 (ground-truth alignment against the real
   BUSI40001 "Mathematics Foundations" delivered materials;
   independently verified December 2026 (docs/gta/MF_VERIFICATION.md)):
   - lesson-07 (vector spaces, inner products, projection) registered —
     serves the real course's Chapter 6 (weeks 8-9).
   - officialTopics added to every lesson, mapping to the real course's
     taught topics; lesson-06 carries none (enrichment).
   - lesson-06 relabelled stretch: the real course teaches no probability.
   - summaries updated for the sections added in the GTA batch
     (orderings in l01; subsequences/Bolzano-Weierstrass and the
     explore-conjecture-prove workflow in l03; OLS matrix form and
     rotations in l04; delivery framing in l05). */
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
  officialTopics: ["set-theory-and-logic", "orderings-posets-maximal-greatest"],
  summary: "Quantifiers, implication with its converse and contrapositive, set operations and identities, the proof techniques — direct, contrapositive, contradiction, counterexample and induction — that set the standard of rigour for the whole module, and (added in the GTA batch) partial and total orderings with posets, maximal versus greatest elements and the finite-poset maximal-element theorem, matching the real course's week-1 material."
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
  officialTopics: ["fields-and-ordered-fields", "sup-inf-and-least-upper-bound-property"],
  summary: "Naturals to reals: field and order axioms, rationals against irrationals with the irrationality of root 2 proved, bounds and suprema in the two-condition form, and the real course's definition of R as an ordered field with the least upper bound property — the property that makes analysis possible."
});

EFDS.moduleData["y1-mathematical-foundations"].lessons.push({
  id: "y1-mathematical-foundations-l03",
  title: "Sequences, series, convergence and Taylor's Theorem",
  url: "content/year-1/mathematical-foundations/lesson-03-sequences-series-taylor.html",
  type: "reinforcement", estMinutes: 75, difficulty: "introductory",
  required: [{ topic: "sequences-series", level: 1 }],
  recommended: [],
  appliesTopics: ["sequences-series", "limits"],
  domains: ["mathematics", "finance"],
  stretch: false,
  officialTopics: ["sequences-and-series", "subsequences-and-bolzano-weierstrass"],
  summary: "The epsilon-N definition of a limit with the Algebraic Limit Theorem and Sequence Squeeze Theorem proved under the real course's names, monotone convergence, the explore-conjecture-prove workflow the open-tools exam sections reward, subsequences and peaks up to a full proof of the Bolzano-Weierstrass Theorem, geometric and harmonic series with present values as the finance application, and Taylor's Theorem stated with an explicit remainder bound."
});

EFDS.moduleData["y1-mathematical-foundations"].lessons.push({
  id: "y1-mathematical-foundations-l04",
  title: "Matrices, elimination, independence and rank",
  url: "content/year-1/mathematical-foundations/lesson-04-matrices-elimination-rank.html",
  type: "reinforcement", estMinutes: 75, difficulty: "introductory",
  required: [{ topic: "linear-algebra", level: 2 }],
  recommended: [],
  appliesTopics: ["linear-algebra", "econometrics", "data-analysis"],
  domains: ["mathematics", "economics"],
  stretch: false,
  officialTopics: ["linear-systems-and-matrices", "rank", "rotations", "least-squares-matrix-form"],
  summary: "Matrix algebra and inverses, rotations in two and three dimensions, Gaussian elimination deciding existence and uniqueness from the pivot count, span, subspaces, basis and dimension, rank with a full proof that row rank equals column rank, rank-nullity, perfect multicollinearity as rank deficiency, and least squares in matrix form — the normal equations, the estimator and the hat matrix shown idempotent and symmetric, with a prediction computed in R and Python exactly as the real final's Section A asks."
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
  officialTopics: ["eigenvalues-light", "quadratic-forms-and-hessians"],
  summary: "Characteristic polynomials worked in two and three dimensions, diagonalisation and matrix powers applied to a credit-rating migration chain, proofs that symmetric matrices have real eigenvalues and orthogonal eigenvectors, definiteness tests for quadratic forms, and why a covariance matrix must be positive semi-definite. Examined core per the real course's delivery: basic eigenvalue computation and definiteness for Hessian classification; the diagonalisation and spectral material is enrichment."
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
  stretch: true,
  officialTopics: [],
  summary: "Enrichment — the real BUSI40001 teaches no probability; this lesson prepares Probability & Statistics and is not examined in this module. The probability axioms, counting, conditioning and Bayes at Year 1 depth, then three economics and finance questions translated end to end into mathematics — an auction reserve price, a credit-score threshold and an option payoff — with a reusable modelling protocol and a catalogue of how models fail."
});

EFDS.moduleData["y1-mathematical-foundations"].lessons.push({
  id: "y1-mathematical-foundations-l07",
  title: "Vector spaces, inner products and orthogonal projection",
  url: "content/year-1/mathematical-foundations/lesson-07-vector-spaces-inner-products-projection.html",
  type: "reinforcement", estMinutes: 75, difficulty: "introductory",
  required: [{ topic: "linear-algebra", level: 3 }],
  recommended: [],
  appliesTopics: ["linear-algebra", "econometrics", "optimisation"],
  domains: ["mathematics", "economics"],
  stretch: false,
  officialTopics: ["vector-spaces-inner-products-projection"],
  summary: "Ground-truth aligned, December 2026 — serves the real course's Chapter 6 (weeks 8-9), examined every delivered year in the final's closed-book Section B; authored in GTA batch, pending independent verification. Abstract vector spaces including polynomial and function spaces, the subspace test, kernel and range, inner products with Cauchy-Schwarz derived, orthonormal bases, the Projection Theorem via normal equations, direct sums, and the bridge from projection to least squares and the hat matrix."
});
