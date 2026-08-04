/* module-fc-optimisation.lessons.js — Stage A lesson registry additions for
   "Optimisation, unconstrained and constrained" (fc-optimisation).
   Appends to the lessons array initialised by module-fc-optimisation.js.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};

EFDS.moduleData["fc-optimisation"].lessons.push({
  id: "fc-optimisation-l01",
  title: "One-variable optimisation: the complete routine",
  url: "content/foundation-companion/optimisation/lesson-01-one-variable-routine.html",
  type: "reinforcement", estMinutes: 50, difficulty: "foundation",
  required: [{ topic: "optimisation", level: 1 }],
  recommended: [],
  appliesTopics: ["optimisation", "derivative-applications"],
  domains: ["mathematics"],
  stretch: false,
  summary: "Rebuild the one-variable routine — differentiate, solve, classify with the second derivative, sweep the endpoints, then state an honest global claim — and drill it on cost, revenue and enclosure problems."
});

EFDS.moduleData["fc-optimisation"].lessons.push({
  id: "fc-optimisation-l02",
  title: "Stationary points in several variables",
  url: "content/foundation-companion/optimisation/lesson-02-stationary-points-several-variables.html",
  type: "reinforcement", estMinutes: 50, difficulty: "foundation",
  required: [{ topic: "partial-derivatives", level: 2 }],
  recommended: [],
  appliesTopics: ["optimisation", "partial-derivatives", "multivariable-calculus"],
  domains: ["mathematics"],
  stretch: false,
  summary: "Find every stationary point of a multivariable function by solving the first-order conditions as a simultaneous system, with every-solution discipline and a three-variable profit example."
});

EFDS.moduleData["fc-optimisation"].lessons.push({
  id: "fc-optimisation-l03",
  title: "The Hessian test, derived",
  url: "content/foundation-companion/optimisation/lesson-03-hessian-test-derived.html",
  type: "reinforcement", estMinutes: 50, difficulty: "foundation",
  required: [{ topic: "partial-derivatives", level: 2 }],
  recommended: [],
  appliesTopics: ["optimisation", "partial-derivatives", "linear-algebra"],
  domains: ["mathematics"],
  stretch: false,
  summary: "Derive the discriminant test D = fxx fyy − fxy² from the second-order Taylor expansion by completing the square, dissect saddle points, and handle the inconclusive D = 0 branch by direct inspection."
});

EFDS.moduleData["fc-optimisation"].lessons.push({
  id: "fc-optimisation-l04",
  title: "Convexity, concavity and global optima",
  url: "content/foundation-companion/optimisation/lesson-04-convexity-global-optima.html",
  type: "reinforcement", estMinutes: 50, difficulty: "foundation",
  required: [{ topic: "optimisation", level: 2 }],
  recommended: [],
  appliesTopics: ["optimisation", "curve-sketching"],
  domains: ["mathematics"],
  stretch: false,
  summary: "Define convex and concave functions, prove that concavity turns a first-order condition into a global-optimality guarantee, and practise unbounded-direction arguments with a multi-product monopolist as the running example."
});

EFDS.moduleData["fc-optimisation"].lessons.push({
  id: "fc-optimisation-l05",
  title: "Lagrange multipliers: derivation and practice",
  url: "content/foundation-companion/optimisation/lesson-05-lagrange-multipliers.html",
  type: "reinforcement", estMinutes: 50, difficulty: "foundation",
  required: [{ topic: "constrained-optimisation", level: 1 }],
  recommended: [],
  appliesTopics: ["constrained-optimisation", "multivariable-calculus"],
  domains: ["mathematics"],
  stretch: false,
  summary: "Prove the Lagrange condition with the chain rule, respect the constraint qualification, work consumer-choice and cost-minimisation problems including a corner solution, and extend to two constraints with the multiplier read as a shadow price."
});

EFDS.moduleData["fc-optimisation"].lessons.push({
  id: "fc-optimisation-l06",
  title: "Numerical optimisation in Python",
  url: "content/foundation-companion/optimisation/lesson-06-numerical-optimisation-python.html",
  type: "application", estMinutes: 60, difficulty: "foundation",
  required: [{ topic: "python", level: 2 }, { topic: "optimisation", level: 2 }],
  recommended: [],
  appliesTopics: ["python", "optimisation", "constrained-optimisation"],
  domains: ["mathematics", "programming"],
  stretch: false,
  summary: "Implement gradient descent by hand and in Python, verify analytic optima numerically, then solve constrained problems with scipy.optimize.minimize and read the Lagrange multiplier from the solver."
});
