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
