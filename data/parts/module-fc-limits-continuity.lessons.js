/* module-fc-limits-continuity.lessons.js — Stage A lesson registry additions for
   "Limits and continuity" (fc-limits-continuity).
   Appends to the lessons array initialised by module-fc-limits-continuity.js.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};

EFDS.moduleData["fc-limits-continuity"].lessons.push({
  id: "fc-limits-continuity-l01",
  title: "Continuity theorems and formal limit arguments",
  url: "content/foundation-companion/limits-continuity/lesson-01-continuity-theorems.html",
  type: "reinforcement", estMinutes: 55, difficulty: "foundation",
  required: [{ topic: "limits", level: 2 }, { topic: "continuity", level: 1 }],
  recommended: [],
  appliesTopics: ["limits", "continuity", "optimisation"],
  domains: ["mathematics"],
  stretch: false,
  summary: "The epsilon-delta definition used on a linear and a quadratic function and turned around to disprove a limit, one-sided limits and the existence criterion, the three classes of discontinuity, and the Intermediate and Extreme Value Theorems proof-sketched and stress-tested by counterexample, with market-clearing prices, an internal rate of return by bisection and the existence guarantee behind constrained optimisation."
});
