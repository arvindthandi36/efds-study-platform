/* module-fc-algebra.lessons.js — Stage A lesson registry additions for
   "Algebra essentials" (fc-algebra).
   Appends to the lessons array initialised by module-fc-algebra.js.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};

EFDS.moduleData["fc-algebra"].lessons.push({
  id: "fc-algebra-l01",
  title: "Completing the square",
  url: "content/foundation-companion/algebra/lesson-01-completing-the-square.html",
  type: "reinforcement", estMinutes: 55, difficulty: "foundation",
  required: [{ topic: "algebra", level: 2 }],
  recommended: [],
  appliesTopics: ["algebra", "functions-graphs", "optimisation"],
  domains: ["mathematics"],
  stretch: false,
  summary: "Completing the square as a technique, the quadratic formula derived from it line by line, the discriminant classification argued rather than asserted, vertex form used to optimise without calculus, and the sum-of-squares completion that yields the least-squares estimator."
});

EFDS.moduleData["fc-algebra"].lessons.push({
  id: "fc-algebra-l02",
  title: "Polynomials: division, remainder and factor theorems",
  url: "content/foundation-companion/algebra/lesson-02-polynomials-factor-theorem.html",
  type: "extension", estMinutes: 55, difficulty: "foundation",
  required: [{ topic: "algebra", level: 2 }],
  recommended: [],
  appliesTopics: ["algebra", "partial-fractions", "curve-sketching"],
  domains: ["mathematics"],
  stretch: false,
  summary: "Polynomial long division laid out stage by stage, the division algorithm with its uniqueness argument, the remainder and factor theorems proved, the rational root theorem used to factorise cubics, and the partial-fraction and unique-IRR applications that depend on them."
});
