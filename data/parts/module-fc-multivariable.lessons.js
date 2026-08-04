/* module-fc-multivariable.lessons.js — Stage A lesson registry additions for
   the "Multivariable calculus and partial derivatives" module.
   The base part (module-fc-multivariable.js) already initialised
   EFDS.moduleData["fc-multivariable"]; this file only pushes new lessons.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};

EFDS.moduleData["fc-multivariable"].lessons.push({
  id: "fc-multivariable-l01",
  title: "Surfaces, contours and level curves",
  url: "content/foundation-companion/multivariable/lesson-01-surfaces-level-curves.html",
  type: "reinforcement", estMinutes: 50, difficulty: "foundation",
  required: [{ topic: "functions-graphs", level: 3 }],
  recommended: [],
  appliesTopics: ["multivariable-calculus", "functions-graphs"],
  domains: ["mathematics"],
  stretch: false,
  summary: "Read functions of two variables as surfaces and contour maps, identify indifference curves and isoquants as level curves, and infer steepness from contour spacing."
});

EFDS.moduleData["fc-multivariable"].lessons.push({
  id: "fc-multivariable-l02",
  title: "Partial derivatives from first principles",
  url: "content/foundation-companion/multivariable/lesson-02-partial-derivatives-first-principles.html",
  type: "reinforcement", estMinutes: 50, difficulty: "foundation",
  required: [{ topic: "differentiation", level: 3 }],
  recommended: [],
  appliesTopics: ["partial-derivatives", "multivariable-calculus"],
  domains: ["mathematics"],
  stretch: false,
  summary: "Compute a partial derivative straight from the limit definition, master the freeze-and-differentiate mechanics, and use Young's theorem on cross-partials as a built-in error detector."
});

EFDS.moduleData["fc-multivariable"].lessons.push({
  id: "fc-multivariable-l03",
  title: "The gradient and directional derivatives",
  url: "content/foundation-companion/multivariable/lesson-03-gradient-directional-derivatives.html",
  type: "reinforcement", estMinutes: 50, difficulty: "foundation",
  required: [{ topic: "multivariable-calculus", level: 1 }],
  recommended: [],
  appliesTopics: ["multivariable-calculus", "partial-derivatives"],
  domains: ["mathematics"],
  stretch: false,
  summary: "Assemble partials into the gradient, compute rates of change in any direction with the dot product, and prove that the gradient is the steepest-ascent direction perpendicular to level curves."
});

EFDS.moduleData["fc-multivariable"].lessons.push({
  id: "fc-multivariable-l04",
  title: "The multivariable chain rule",
  url: "content/foundation-companion/multivariable/lesson-04-multivariable-chain-rule.html",
  type: "reinforcement", estMinutes: 50, difficulty: "foundation",
  required: [{ topic: "multivariable-calculus", level: 2 }],
  recommended: [],
  appliesTopics: ["multivariable-calculus", "chain-rule", "partial-derivatives"],
  domains: ["mathematics"],
  stretch: false,
  summary: "Differentiate along paths and through two intermediate variables with one chain-rule term per route in the dependency tree, verifying every answer by direct substitution."
});

EFDS.moduleData["fc-multivariable"].lessons.push({
  id: "fc-multivariable-l05",
  title: "Stationary points and the second-order test",
  url: "content/foundation-companion/multivariable/lesson-05-stationary-points-second-order.html",
  type: "reinforcement", estMinutes: 50, difficulty: "foundation",
  required: [{ topic: "multivariable-calculus", level: 2 }],
  recommended: [],
  appliesTopics: ["multivariable-calculus", "optimisation", "partial-derivatives"],
  domains: ["mathematics"],
  stretch: false,
  summary: "Solve first-order-condition systems simultaneously, derive the Hessian determinant test from the second-order Taylor expansion, and classify minima, maxima and saddles with all three second partials."
});

EFDS.moduleData["fc-multivariable"].lessons.push({
  id: "fc-multivariable-l06",
  title: "Gradient descent and least squares in code",
  url: "content/foundation-companion/multivariable/lesson-06-gradient-descent-least-squares.html",
  type: "application", estMinutes: 60, difficulty: "foundation",
  required: [
    { topic: "python", level: 2 },
    { topic: "multivariable-calculus", level: 2 }
  ],
  recommended: [],
  appliesTopics: ["multivariable-calculus", "python", "data-analysis", "econometrics"],
  domains: ["mathematics", "programming"],
  stretch: false,
  summary: "Implement the gradient-descent loop in Python with a printed loss trajectory, check analytic partials against finite differences, and derive the OLS normal equations as first-order conditions of the sum of squared residuals."
});
