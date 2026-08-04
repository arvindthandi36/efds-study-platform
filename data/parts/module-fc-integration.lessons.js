/* module-fc-integration.lessons.js — Stage A (batch A3) lesson registry
   addition for the "Integration and its applications" reference module.
   Appends the one new gap-fill lesson to the lessons array initialised by
   module-fc-integration.js; lessons 01-09 are untouched.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};

EFDS.moduleData["fc-integration"].lessons.push({
  id: "fc-integration-l10",
  title: "Unbounded integrands and failing expectations",
  url: "content/foundation-companion/integration/lesson-10-improper-type-ii-and-failures.html",
  type: "reinforcement", estMinutes: 60, difficulty: "foundation",
  required: [{ topic: "improper-integrals", level: 2 }],
  recommended: [],
  appliesTopics: ["improper-integrals", "probability", "quant-finance-applications"],
  domains: ["mathematics", "probability", "finance"],
  stretch: false,
  summary: "Type II improper integrals: one-sided limits at a singular endpoint, the endpoint p-test derived against its tail mirror, interior singularities and why integrating through one is void, comparison tests, the arcsine density normalised, and distributions whose mean does not exist — with quadrature that returns a finite number for a divergent integral."
});
