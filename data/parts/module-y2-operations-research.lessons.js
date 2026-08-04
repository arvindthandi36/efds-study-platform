/* module-y2-operations-research.lessons.js — Stage A (batch A4) lesson registry
   additions for the "Operations Research" module. Appends the five new lesson
   pages to the lessons array initialised by module-y2-operations-research.js;
   the existing "y2-operations-research-overview" entry is untouched and its id,
   url and gates are unchanged.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};

EFDS.moduleData["y2-operations-research"].lessons.push({
  id: "y2-operations-research-l01",
  title: "Formulating linear programs",
  url: "content/year-2/operations-research/lesson-01-formulating-linear-programs.html",
  type: "application", estMinutes: 65, difficulty: "intermediate",
  required: [{ topic: "linear-algebra", level: 2 }],
  recommended: [],
  appliesTopics: ["linear-algebra", "optimisation"],
  domains: ["mathematics", "quant-finance"],
  stretch: false,
  summary: "Turning a decision problem into a linear programme: naming decision variables and their units, writing the objective and every resource, requirement and definitional constraint, the standard modelling patterns for product mix, blending and portfolio allocation, and the convex-polyhedron geometry that puts an optimum at a vertex."
});

EFDS.moduleData["y2-operations-research"].lessons.push({
  id: "y2-operations-research-l02",
  title: "The simplex algorithm and duality",
  url: "content/year-2/operations-research/lesson-02-simplex-and-duality.html",
  type: "application", estMinutes: 65, difficulty: "intermediate",
  required: [{ topic: "linear-algebra", level: 3 }],
  recommended: [],
  appliesTopics: ["linear-algebra", "optimisation"],
  domains: ["mathematics", "quant-finance"],
  stretch: false,
  summary: "Slack variables and basic feasible solutions, the simplex tableau walked pivot by pivot with entering variable and ratio test shown at every step, the dual programme constructed from the primal, weak and strong duality, and complementary slackness read as shadow prices on the binding constraints."
});

EFDS.moduleData["y2-operations-research"].lessons.push({
  id: "y2-operations-research-l03",
  title: "Integer programming and branch-and-bound",
  url: "content/year-2/operations-research/lesson-03-integer-programming.html",
  type: "application", estMinutes: 65, difficulty: "intermediate",
  required: [{ topic: "optimisation", level: 2 }],
  recommended: [],
  appliesTopics: ["optimisation", "linear-algebra", "python"],
  domains: ["mathematics", "quant-finance"],
  stretch: false,
  summary: "Binary decision variables and big-M logical constraints, why rounding an LP relaxation can be infeasible or badly suboptimal, the relaxation bound that makes pruning valid, and a small binary knapsack solved by branch-and-bound with the search tree drawn node by node."
});

EFDS.moduleData["y2-operations-research"].lessons.push({
  id: "y2-operations-research-l04",
  title: "Nonlinear optimisation: Lagrange, KKT and convex duality",
  url: "content/year-2/operations-research/lesson-04-lagrange-kkt.html",
  type: "application", estMinutes: 65, difficulty: "intermediate",
  required: [{ topic: "constrained-optimisation", level: 2 }],
  recommended: [],
  appliesTopics: ["constrained-optimisation", "optimisation", "multivariable-calculus", "python"],
  domains: ["mathematics", "quant-finance"],
  stretch: false,
  summary: "From equality-constrained Lagrange to inequality constraints: the KKT conditions stated in full and motivated geometrically, constraint qualification with the standard cubic counterexample, sufficiency under convexity proved, a utility-maximisation corner solution, a three-asset minimum-variance portfolio under a no-short-selling ban with every multiplier priced, and KKT residuals verified numerically in scipy."
});

EFDS.moduleData["y2-operations-research"].lessons.push({
  id: "y2-operations-research-l05",
  title: "Dynamic programming and the Bellman equation",
  url: "content/year-2/operations-research/lesson-05-dynamic-programming-bellman.html",
  type: "application", estMinutes: 65, difficulty: "intermediate",
  required: [{ topic: "optimisation", level: 3 }],
  recommended: [],
  appliesTopics: ["optimisation", "probability", "python", "quant-finance-applications"],
  domains: ["mathematics", "quant-finance"],
  stretch: false,
  summary: "Sequential decisions solved backwards: the principle of optimality proved by exchange, the Bellman equation derived, a three-period consumption-saving problem tabulated by backward induction, finite-horizon MDPs with a stochastic inventory example, the contraction argument behind value iteration, the curse of dimensionality counted, and American-option exercise as backward induction."
});
